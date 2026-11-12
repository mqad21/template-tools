import https from 'https';
import { execFileSync } from 'child_process';

function getToken() {
  const out = execFileSync('reg', ['query', 'HKCU\\Environment', '/v', 'SSO_PEGAWAI_TOKEN'], { encoding: 'utf8', stdio: ['pipe', 'pipe', 'ignore'] });
  const m = out.match(/SSO_PEGAWAI_TOKEN\s+REG_SZ\s+(\S+)/);
  return m ? m[1].trim() : '';
}

const token = getToken();

function apiGet(endpoint) {
  return new Promise((resolve, reject) => {
    const url = `https://fasih-survey.bps.go.id${endpoint}`;
    https.get(url, {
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
        try {
          resolve(JSON.parse(d));
        } catch (e) {
          reject(new Error(`Failed to parse: ${d.slice(0, 200)}`));
        }
      });
    }).on('error', reject);
  });
}

// Section 1: BLOK I : PENGENALAN TEMPAT
const sec1Id = '9bb8683f-f2a4-4a36-9bf8-c1c7943d7e6c';
const sec1Res = await apiGet(`/designer/api/component/list-component-by-section/${sec1Id}`);

console.log('Sec 1 Success:', sec1Res.success);
const comps = sec1Res.data || [];
console.log(`Total components in Section 1 on server: ${comps.length}`);

for (const c of comps) {
  if (['provinsi', 'kabupaten_kota', 'kecamatan', 'kelurahan_desa', 'nama_sls', 'idsbr_usaha', 'idsbr_prelist'].includes(c.dataKey)) {
    console.log(`- comp id: ${c.id}, dataKey: ${c.dataKey}, type: ${c.type}, required: ${c.required}, presetMaster: ${c.presetMaster}, disableInput: ${c.disableInput}`);
  }
}

// Also check Section 0 for idsbr_prelist
const sec0Id = 'a28a67cf-544c-4c2a-9f08-f618dc9e0259';
const sec0Res = await apiGet(`/designer/api/component/list-component-by-section/${sec0Id}`);
console.log('Sec 0 Success:', sec0Res.success);
const comps0 = sec0Res.data || [];
for (const c of comps0) {
  if (c.dataKey && c.dataKey.includes('idsbr')) {
    console.log(`Sec 0 - comp id: ${c.id}, dataKey: ${c.dataKey}, type: ${c.type}`);
  }
}
