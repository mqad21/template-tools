import https from 'https';
import { execFileSync } from 'child_process';

function getToken() {
  const out = execFileSync('reg', ['query', 'HKCU\\Environment', '/v', 'SSO_PEGAWAI_TOKEN'], { encoding: 'utf8' });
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
        try { resolve({ status: res.statusCode, body: JSON.parse(d) }); }
        catch (e) { resolve({ status: res.statusCode, body: d.slice(0, 200) }); }
      });
    });
    req.write(data);
    req.end();
  });
}

console.log('Testing template endpoints:');
console.log('create-version:', await apiPost('/designer/api/template/create-version', { templateId: '6397ceef-efc2-462a-9007-6998e341c308' }));
console.log('draft-template:', await apiPost('/designer/api/template/draft-template', { templateId: '6397ceef-efc2-462a-9007-6998e341c308' }));
console.log('update-status:', await apiPost('/designer/api/template/update-status', { templateId: '6397ceef-efc2-462a-9007-6998e341c308' }));
