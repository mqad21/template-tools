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

const sec1Id = '9bb8683f-f2a4-4a36-9bf8-c1c7943d7e6c';
const sec1Res = await apiGet(`/designer/api/component/list-component-by-section/${sec1Id}`);
const c = sec1Res.data.find(x => x.dataKey === 'provinsi');
console.log('provinsi comp on server:', JSON.stringify(c, null, 2));

const idsbr = sec1Res.data.find(x => x.dataKey === 'idsbr_usaha');
console.log('idsbr comp on server:', JSON.stringify(idsbr, null, 2));
