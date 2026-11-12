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
        catch (e) { resolve({ status: res.statusCode, body: d.slice(0, 300) }); }
      });
    });
    req.write(data);
    req.end();
  });
}

// Let's get detail of kode_telepon_usaha
const compId = 'a322c3b4-25dd-4930-a6f1-756845404032';

const payload = {
  id: compId,
  templateId,
  sectionId: sec1Id,
  dataKey: 'kode_telepon_usaha',
  label: 'Kode Telepon',
  questionTypeId: 25,
  position: 19
};

console.log('Sending payload:', payload);
const res = await apiPost('/designer/api/component/save-question', payload);
console.log('Result:', JSON.stringify(res, null, 2));
