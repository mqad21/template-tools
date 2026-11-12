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
  return new Promise((resolve, reject) => {
    const url = new URL(`https://fasih-survey.bps.go.id${endpoint}`);
    const data = JSON.stringify(body);
    const req = https.request(url, {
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
        try {
          resolve({ status: res.statusCode, body: JSON.parse(d) });
        } catch (e) {
          resolve({ status: res.statusCode, body: d.slice(0, 300) });
        }
      });
    });
    req.on('error', reject);
    req.write(data);
    req.end();
  });
}

// Let's read the local template.json component for provinsi
const tpl = JSON.parse(fs.readFileSync('C:/Users/qadri/Projects/template-tools/templates/6397ceef-efc2-462a-9007-6998e341c308/template.json', 'utf8'));
const sec1 = tpl.components[0][1];
const provComp = sec1.components[0].find(c => c.dataKey === 'provinsi');

console.log('provComp keys:', Object.keys(provComp));

// Let's test sending with templateId and sectionId
const testPayload = {
  templateId,
  sectionId: sec1Id,
  ...provComp
};

console.log('Testing save-question with templateId and sectionId:');
const res = await apiPost('/designer/api/component/save-question', testPayload);
console.log('Result:', JSON.stringify(res, null, 2));
