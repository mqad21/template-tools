import https from 'https';
import { execFileSync } from 'child_process';
import fs from 'fs';

function getToken() {
  const out = execFileSync('reg', ['query', 'HKCU\\Environment', '/v', 'SSO_PEGAWAI_TOKEN'], { encoding: 'utf8', stdio: ['pipe', 'pipe', 'ignore'] });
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
        try { resolve(JSON.parse(d)); }
        catch { resolve({ status: res.statusCode, body: d.slice(0, 200) }); }
      });
    });
    req.write(data);
    req.end();
  });
}

const tpl = JSON.parse(fs.readFileSync('C:/Users/qadri/Projects/template-tools/templates/6397ceef-efc2-462a-9007-6998e341c308/template.json', 'utf8'));
const provComp = tpl.components[0][1].components[0].find(c => c.dataKey === 'provinsi');

// Update original provinsi comp (id: 6f875dc1-f86c-465b-962e-eac9501df059, position: 4)
const payload = {
  id: '6f875dc1-f86c-465b-962e-eac9501df059',
  position: 4,
  templateId,
  sectionId: sec1Id,
  ...provComp
};

console.log('Sending update to original provinsi...');
const res = await apiPost('/designer/api/component/save-question', payload);
console.log('Update result:', res.success, res.data?.id, 'position:', res.data?.position);

// Now what about deleting 5e91a89a-a053-408f-95df-8bf43b31fd8a?
// What if delete is `POST /designer/api/component/delete-question`?
console.log('Testing delete-question:');
console.log(await apiPost('/designer/api/component/delete-question', { id: '5e91a89a-a053-408f-95df-8bf43b31fd8a' }));
console.log(await apiPost('/designer/api/component/delete-question/5e91a89a-a053-408f-95df-8bf43b31fd8a', {}));
