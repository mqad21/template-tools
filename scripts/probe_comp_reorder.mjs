import https from 'https';
import { execFileSync } from 'child_process';

function getToken() {
  const out = execFileSync('reg', ['query', 'HKCU\\Environment', '/v', 'SSO_PEGAWAI_TOKEN'], { encoding: 'utf8' });
  const m = out.match(/SSO_PEGAWAI_TOKEN\s+REG_SZ\s+(\S+)/);
  return m ? m[1].trim() : '';
}

const token = getToken();
const templateId = '6397ceef-efc2-462a-9007-6998e341c308';
const sec1Id = '9bb8683f-f2a4-4a36-9bf8-c1c7943d7e6c';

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
        try { resolve({ status: res.statusCode, body: JSON.parse(d) }); }
        catch (e) { resolve({ status: res.statusCode, body: d.slice(0, 200) }); }
      });
    });
    req.write(data);
    req.end();
  });
}

const testEndpoints = [
  '/designer/api/component/move-component-position',
  '/designer/api/component/move-question-position',
  '/designer/api/component/change-position',
  '/designer/api/component/reorder',
  '/designer/api/component/reorder-component',
  '/designer/api/component/reorder-question',
  '/designer/api/component/update-position'
];

for (const ep of testEndpoints) {
  const res = await apiPost(ep, {
    templateId,
    sectionId: sec1Id,
    componentId: '7675924d-a706-4a71-bdc8-46f3e7859301',
    id: '7675924d-a706-4a71-bdc8-46f3e7859301',
    position: 2
  });
  console.log(ep, res.status, res.body);
}
