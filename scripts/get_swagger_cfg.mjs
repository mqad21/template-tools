import https from 'https';
import { execFileSync } from 'child_process';

function getToken() {
  const out = execFileSync('reg', ['query', 'HKCU\\Environment', '/v', 'SSO_PEGAWAI_TOKEN'], { encoding: 'utf8' });
  const m = out.match(/SSO_PEGAWAI_TOKEN\s+REG_SZ\s+(\S+)/);
  return m ? m[1].trim() : '';
}

const token = getToken();

function get(path) {
  return new Promise((resolve) => {
    https.get(`https://fasih-survey.bps.go.id${path}`, {
      headers: {
        'User-Agent': 'Mozilla/5.0',
        'Authorization': `Bearer ${token}`
      }
    }, (res) => {
      let d = '';
      res.on('data', c => d += c);
      res.on('end', () => resolve({ path, status: res.statusCode, body: d.slice(0, 300) }));
    });
  });
}

console.log(await get('/api-docs/swagger-config'));
console.log(await get('/designer/api-docs/swagger-config'));
