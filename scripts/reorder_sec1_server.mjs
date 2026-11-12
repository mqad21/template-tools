import https from 'https';
import { execFileSync } from 'child_process';
import fs from 'fs';

function getToken() {
  const out = execFileSync('reg', ['query', 'HKCU\\Environment', '/v', 'SSO_PEGAWAI_TOKEN'], { encoding: 'utf8' });
  const m = out.match(/SSO_PEGAWAI_TOKEN\s+REG_SZ\s+(\S+)/);
  return m ? m[1].trim() : '';
}

const token = getToken();
const templateId = '6397ceef-efc2-462a-9007-6998e341c308';
const sec1Id = '9bb8683f-f2a4-4a36-9bf8-c1c7943d7e6c';

function apiGet(endpoint) {
  return new Promise((resolve) => {
    https.get(`https://fasih-survey.bps.go.id${endpoint}`, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
        'Authorization': `Bearer ${token}`,
        'Accept': 'application/json, text/plain, */*',
        'X-Requested-With': 'XMLHttpRequest'
      }
    }, (res) => {
      let d = '';
      res.on('data', chunk => d += chunk);
      res.on('end', () => {
        try { resolve(JSON.parse(d)); }
        catch (e) { resolve({ status: res.statusCode, body: d.slice(0, 300) }); }
      });
    });
  });
}

function apiPost(endpoint, body) {
  return new Promise((resolve) => {
    const data = JSON.stringify(body);
    const req = https.request(`https://fasih-survey.bps.go.id${endpoint}`, {
      method: 'POST',
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
        'Accept': 'application/json, text/plain, */*',
        'X-Requested-With': 'XMLHttpRequest',
        'Content-Length': Buffer.byteLength(data)
      }
    }, (res) => {
      let d = '';
      res.on('data', chunk => d += chunk);
      res.on('end', () => {
        try { resolve(JSON.parse(d)); }
        catch (e) { resolve({ status: res.statusCode, body: d.slice(0, 300) }); }
      });
    });
    req.write(data);
    req.end();
  });
}

async function run() {
  console.log('=== 1. Fetching Server Sec 1 Components ===');
  const serverRes = await apiGet(`/designer/api/component/list-component-by-section/${sec1Id}`);
  const serverComps = serverRes.data || [];
  console.log(`Server Sec 1 has ${serverComps.length} components.`);

  const serverMap = new Map();
  for (const c of serverComps) {
    serverMap.set(c.dataKey, c);
  }

  // Desired canonical sequence:
  const desiredKeys = [
    'header_sec_pengenalan_tempat',
    'jenis_kuesioner',
    'kode_kuesioner',
    'css_sec_pengenalan_tempat',
    'group_wilayah_tempat',
    'provinsi',
    'kabupaten_kota',
    'kecamatan',
    'kelurahan_desa',
    'nama_sls',
    'nomor_bangunan',
    'nomor_urut_usaha',
    'group_nama_alamat_usaha',
    'nama_usaha',
    'nama_komersial',
    'alamat_usaha',
    'rt_usaha',
    'rw_usaha',
    'kodepos_usaha',
    'kode_telepon_usaha',
    'telepon_usaha',
    'ekstensi_telepon_usaha',
    'hp_usaha',
    'email_usaha',
    'website_usaha',
    'idsbr_prelist',
    'nib_usaha',
    'lokasi_kawasan_usaha'
  ];

  console.log(`\n=== 2. Updating Positions for ${desiredKeys.length} components ===`);
  const localTpl = JSON.parse(fs.readFileSync('D:/shared/template-tools/templates/6397ceef-efc2-462a-9007-6998e341c308/template.json', 'utf8'));
  const localComps = localTpl.components[0][1].components[0];
  const localMap = new Map();
  for (const lc of localComps) {
    localMap.set(lc.dataKey, lc);
  }

  for (let pos = 0; pos < desiredKeys.length; pos++) {
    const k = desiredKeys[pos];
    const serverComp = serverMap.get(k);
    const localComp = localMap.get(k);

    if (!serverComp) {
      console.warn(`WARNING: Server component not found for ${k}`);
      continue;
    }

    const payload = {
      templateId,
      sectionId: sec1Id,
      id: serverComp.id,
      position: pos,
      questionTypeId: serverComp.questionTypeId || localComp?.type,
      ...(localComp || serverComp)
    };
    payload.id = serverComp.id;
    payload.position = pos;

    const res = await apiPost('/designer/api/component/save-question', payload);
    console.log(`[${pos}] ${k}: success=${res.success}, pos=${res.data?.position}`);
    await new Promise(r => setTimeout(r, 120));
  }

  console.log('\n=== 3. Ensuring Canonical Section Order ===');
  const secListRes = await apiGet(`/designer/api/section/list-section-by-template/${templateId}`);
  const sections = secListRes.data || [];
  const canonicalSecKeys = [
    'blok_kunjungan',
    'sec_pengenalan_tempat',
    'sec_karakteristik_umum_usaha',
    'sec_karakteristik_khusus_usaha',
    'sec_beban_pengeluaran_keuangan',
    'sec_pendapatan_keuangan',
    'sec_neraca_keuangan',
    'sec_tenaga_kerja',
    'sec_digitalisasi',
    'sec_inovasi_pengembangan',
    'sec_ekonomi_lingkungan',
    'sec_ekonomi_syariah',
    'sec_catatan_lapangan',
    'sec_keterangan_petugas_responden'
  ];

  for (let pos = 0; pos < canonicalSecKeys.length; pos++) {
    const k = canonicalSecKeys[pos];
    const s = sections.find(x => x.dataKey === k);
    if (s && s.position !== pos) {
      console.log(`Moving section ${k}: ${s.position} -> ${pos}`);
      await apiPost('/designer/api/section/move-section-position', {
        templateId,
        sectionId: s.id,
        position: pos
      });
      await new Promise(r => setTimeout(r, 150));
    }
  }

  console.log('\n=== 4. Triggering Compile ===');
  const compRes = await apiGet(`/designer/api/template/compile-template/${templateId}`);
  console.log('Compile result:', JSON.stringify(compRes, null, 2));

  if (compRes.success) {
    console.log('\n=== 5. Pulling Fresh Develop File ===');
    const devRes = await apiGet(`/designer/api/template/develop/file/${templateId}`);
    const freshData = devRes.components ? devRes : devRes.data;
    if (freshData) {
      const paths = [
        'C:/Users/qadri/Projects/template-tools/templates/6397ceef-efc2-462a-9007-6998e341c308/template.json',
        'D:/shared/template-tools/templates/6397ceef-efc2-462a-9007-6998e341c308/template.json',
        'D:/shared/template-tools/apps/web/public/test_template.json'
      ];
      for (const p of paths) {
        fs.writeFileSync(p, JSON.stringify(freshData, null, 2), 'utf8');
        console.log(`Saved fresh compiled template to: ${p}`);
      }
    }
  }

  console.log('\n=== DONE ===');
}

run().catch(console.error);
