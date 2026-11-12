import https from 'https';
import { execFileSync } from 'child_process';

function getToken() {
  const out = execFileSync('reg', ['query', 'HKCU\\Environment', '/v', 'SSO_PEGAWAI_TOKEN'], { encoding: 'utf8', stdio: ['pipe', 'pipe', 'ignore'] });
  const m = out.match(/SSO_PEGAWAI_TOKEN\s+REG_SZ\s+(\S+)/);
  return m ? m[1].trim() : '';
}

const token = getToken();
const dupId = '5e91a89a-a053-408f-95df-8bf43b31fd8a';

function apiReq(method, path, body = null) {
  return new Promise((resolve) => {
    const data = body ? JSON.stringify(body) : '';
    const req = https.request(`https://fasih-survey.bps.go.id${path}`, {
      method,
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
        } catch {
          resolve({ status: res.statusCode, body: d.slice(0, 200) });
        }
      });
    });
    req.on('error', (e) => resolve({ error: e.message }));
    if (body) req.write(data);
    req.end();
  });
}

console.log('DELETE /designer/api/component/delete/' + dupId, await apiReq('DELETE', `/designer/api/component/delete/${dupId}`));
console.log('POST /designer/api/component/delete/' + dupId, await apiReq('POST', `/designer/api/component/delete/${dupId}`));
console.log('GET /designer/api/component/delete/' + dupId, await apiReq('GET', `/designer/api/component/delete/${dupId}`));
console.log('POST /designer/api/component/remove/' + dupId, await apiReq('POST', `/designer/api/component/remove/${dupId}`));
