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
const compId = 'a322c3b4-25dd-4930-a6f1-756845404032'; // kode_telepon_usaha (pos 26)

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

const candidates = [
  { templateId, sectionId: sec1Id, id: compId, position: 19 },
  { templateId, sectionId: sec1Id, componentId: compId, position: 19 },
  { templateId, sectionId: sec1Id, questionId: compId, position: 19 },
  { sectionId: sec1Id, id: compId, position: 19 },
  { sectionId: sec1Id, componentId: compId, position: 19 },
  { id: compId, position: 19 },
  { componentId: compId, position: 19 },
  { id: compId, from: 26, to: 19 },
  { templateId, sectionId: sec1Id, from: 26, to: 19 },
  { templateId, sectionId: sec1Id, sourceIndex: 26, destinationIndex: 19 },
  { templateId, sectionId: sec1Id, oldPosition: 26, newPosition: 19 },
  { templateId, sectionId: sec1Id, id: compId, targetPosition: 19 }
];

for (const c of candidates) {
  const res = await apiPost('/designer/api/component/move-component-position', c);
  console.log(JSON.stringify(c), res.status, res.body?.success, res.body?.message);
}
