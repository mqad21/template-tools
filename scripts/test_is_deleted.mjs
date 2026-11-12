import https from 'https';
import { execFileSync } from 'child_process';

function getToken() {
  const out = execFileSync('reg', ['query', 'HKCU\\Environment', '/v', 'SSO_PEGAWAI_TOKEN'], { encoding: 'utf8', stdio: ['pipe', 'pipe', 'ignore'] });
  const m = out.match(/SSO_PEGAWAI_TOKEN\s+REG_SZ\s+(\S+)/);
  return m ? m[1].trim() : '';
}

const token = getToken();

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
        catch { resolve({ status: res.statusCode, body: d.slice(0, 200) }); }
      });
    });
    req.write(data);
    req.end();
  });
}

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
      res.on('end', () => resolve(JSON.parse(d)));
    });
  });
}

const templateId = '6397ceef-efc2-462a-9007-6998e341c308';
const sec1Id = '9bb8683f-f2a4-4a36-9bf8-c1c7943d7e6c';
const dupId = '5e91a89a-a053-408f-95df-8bf43b31fd8a';

console.log('Sending isDeleted: true to save-question...');
const res = await apiPost('/designer/api/component/save-question', {
  id: dupId,
  templateId,
  sectionId: sec1Id,
  isDeleted: true
});
console.log('Result:', res);

const sec1Res = await apiGet(`/designer/api/component/list-component-by-section/${sec1Id}`);
const provComps = sec1Res.data.filter(c => c.dataKey === 'provinsi');
console.log('provinsi comps currently on server:', provComps.map(c => ({ id: c.id, position: c.position })));
