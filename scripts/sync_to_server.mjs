import https from 'https';
import fs from 'fs';
import { execFileSync } from 'child_process';

function getToken() {
  const out = execFileSync('reg', ['query', 'HKCU\\Environment', '/v', 'SSO_PEGAWAI_TOKEN'], { encoding: 'utf8', stdio: ['pipe', 'pipe', 'ignore'] });
  const m = out.match(/SSO_PEGAWAI_TOKEN\s+REG_SZ\s+(\S+)/);
  return m ? m[1].trim() : '';
}

const token = getToken();
const templateId = '6397ceef-efc2-462a-9007-6998e341c308';
const sec0Id = 'a28a67cf-544c-4c2a-9f08-f618dc9e0259';
const sec1Id = '9bb8683f-f2a4-4a36-9bf8-c1c7943d7e6c';

function apiGet(endpoint) {
  return new Promise((resolve, reject) => {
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
    }).on('error', reject);
  });
}

function apiPost(endpoint, body) {
  return new Promise((resolve, reject) => {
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
    req.on('error', reject);
    req.write(data);
    req.end();
  });
}

async function main() {
  console.log('=== 1. Checking Section 0 Components (Delete old idsbr_prelist) ===');
  const sec0Res = await apiGet(`/designer/api/component/list-component-by-section/${sec0Id}`);
  const oldPrelist = (sec0Res.data || []).find(c => c.dataKey === 'idsbr_prelist');
  if (oldPrelist) {
    console.log(`Found old idsbr_prelist in Sec 0 (id: ${oldPrelist.id}). Deleting...`);
    const delRes = await apiPost('/designer/api/component/save-question', {
      id: oldPrelist.id,
      templateId,
      sectionId: sec0Id,
      isDeleted: true
    });
    console.log('Delete result:', delRes.success);
  } else {
    console.log('Old idsbr_prelist not present in Sec 0.');
  }

  console.log('\n=== 2. Checking Section 1 Components (Updating 101-105 + 109) ===');
  const sec1Res = await apiGet(`/designer/api/component/list-component-by-section/${sec1Id}`);
  const sec1Comps = sec1Res.data || [];

  // Read local template.json to get full component configurations
  const localTpl = JSON.parse(fs.readFileSync('C:/Users/qadri/Projects/template-tools/templates/6397ceef-efc2-462a-9007-6998e341c308/template.json', 'utf8'));
  const localSec1 = localTpl.components[0][1];
  const localCompsList = localSec1.components[0];

  const updateTargets = [
    { dataKey: 'provinsi', localKey: 'provinsi' },
    { dataKey: 'kabupaten_kota', localKey: 'kabupaten_kota' },
    { dataKey: 'kecamatan', localKey: 'kecamatan' },
    { dataKey: 'kelurahan_desa', localKey: 'kelurahan_desa' },
    { dataKey: 'nama_sls', localKey: 'nama_sls' },
    { dataKey: 'idsbr_usaha', localKey: 'idsbr_prelist', changeDataKey: 'idsbr_prelist' }
  ];

  for (const target of updateTargets) {
    let serverComp = sec1Comps.find(c => c.dataKey === target.dataKey);
    if (!serverComp && target.changeDataKey) {
      serverComp = sec1Comps.find(c => c.dataKey === target.changeDataKey);
    }
    const localComp = localCompsList.find(c => c.dataKey === target.localKey);

    if (serverComp && localComp) {
      console.log(`Updating ${serverComp.dataKey} (id: ${serverComp.id}, pos: ${serverComp.position})...`);
      const payload = {
        id: serverComp.id,
        position: serverComp.position,
        templateId,
        sectionId: sec1Id,
        ...localComp,
        dataKey: target.changeDataKey || localComp.dataKey,
        presetMaster: true,
        disableInput: true,
        required: false
      };
      const upRes = await apiPost('/designer/api/component/save-question', payload);
      console.log(`-> Result for ${payload.dataKey}: success=${upRes.success}, id=${upRes.data?.id}`);
    } else {
      console.warn(`Could not match comp for ${target.dataKey}`);
    }
  }

  console.log('\n=== 3. Ensuring Section Order (0 to 13) ===');
  const secListRes = await apiGet(`/designer/api/section/list-section-by-template/${templateId}`);
  const sections = secListRes.data || [];
  // Sort by expected canonical order
  const canonicalKeys = [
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

  for (let pos = 0; pos < canonicalKeys.length; pos++) {
    const k = canonicalKeys[pos];
    const s = sections.find(x => x.dataKey === k);
    if (s && s.position !== pos) {
      console.log(`Fixing position for ${k}: ${s.position} -> ${pos}`);
      await apiPost('/designer/api/section/move-section-position', {
        templateId,
        sectionId: s.id,
        position: pos
      });
      await new Promise(r => setTimeout(r, 150));
    }
  }

  console.log('\n=== 4. Triggering Server Compilation ===');
  console.log('GET /designer/api/template/compile-template/' + templateId);
  const compileRes = await apiGet(`/designer/api/template/compile-template/${templateId}`);
  console.log('Compile result:', JSON.stringify(compileRes, null, 2));

  console.log('\n=== 5. Pulling Compiled Template from Server ===');
  const developFileRes = await apiGet(`/designer/api/template/develop/file/${templateId}`);
  if (developFileRes && (developFileRes.components || developFileRes.data)) {
    const freshData = developFileRes.components ? developFileRes : developFileRes.data;
    const paths = [
      'C:/Users/qadri/Projects/template-tools/templates/6397ceef-efc2-462a-9007-6998e341c308/template.json',
      'D:/shared/template-tools/templates/6397ceef-efc2-462a-9007-6998e341c308/template.json'
    ];
    for (const p of paths) {
      fs.writeFileSync(p, JSON.stringify(freshData, null, 2), 'utf8');
      console.log(`Saved fresh compiled template to: ${p}`);
    }
  } else {
    console.warn('Develop file structure unexpected:', typeof developFileRes);
  }

  console.log('\n=== SYNC FINISHED SUCCESSFULLY ===');
}

main().catch(console.error);
