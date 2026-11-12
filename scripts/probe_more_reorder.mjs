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
const qId = 'a322c3b4-25dd-4930-a6f1-756845404032';

function apiPost(endpoint, body) {
  return new Promise((resolve) => {
    const data = JSON.stringify(body);
    const req = https.request(`https://fasih-survey.bps.go.id${endpoint}`, {
      method: 'POST',
      headers: {
        'User-Agent': 'Mozilla/5.0',
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
        'Accept': 'application/json'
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

const endpoints = [
  // Section-based question reordering
  '/designer/api/section/move-question-position',
  '/designer/api/section/move-component-position',
  '/designer/api/section/reorder-question',
  '/designer/api/section/reorder-component',
  // Component endpoints
  '/designer/api/component/move-position',
  '/designer/api/component/move-question',
  '/designer/api/component/move-component',
  '/designer/api/component/update-position',
  '/designer/api/component/change-position',
  '/designer/api/component/swap-position',
  '/designer/api/component/sort',
  '/designer/api/component/reorder'
];

for (const ep of endpoints) {
  const p = { templateId, sectionId: sec1Id, questionId: qId, componentId: qId, id: qId, position: 19 };
  const res = await apiPost(ep, p);
  console.log(ep, res.status, res.body?.errorCode, res.body?.message);
}
