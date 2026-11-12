import https from 'https';
import { execFileSync } from 'child_process';

function getToken() {
  const out = execFileSync('reg', ['query', 'HKCU\\Environment', '/v', 'SSO_PEGAWAI_TOKEN'], { encoding: 'utf8', stdio: ['pipe', 'pipe', 'ignore'] });
  const m = out.match(/SSO_PEGAWAI_TOKEN\s+REG_SZ\s+(\S+)/);
  return m ? m[1].trim() : '';
}

const token = getToken();

function apiGet(endpoint) {
  return new Promise((resolve, reject) => {
    const url = `https://fasih-survey.bps.go.id${endpoint}`;
    https.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
        'Authorization': `Bearer ${token}`,
        'Accept': 'application/json, text/plain, */*',
        'X-Requested-With': 'XMLHttpRequest'
      }
    }, (res) => {
      let d = '';
      res.on('data', chunk => d += chunk);
      res.on('end', () => {
        try {
          resolve(JSON.parse(d));
        } catch (e) {
          resolve({ status: res.statusCode, body: d.slice(0, 300) });
        }
      });
    }).on('error', reject);
  });
}

const compId = '6f875dc1-f86c-465b-962e-eac9501df059'; // provinsi
console.log('Trying /get-component/:', await apiGet(`/designer/api/component/get-component/${compId}`));
console.log('Trying /detail-component/:', await apiGet(`/designer/api/component/detail-component/${compId}`));
console.log('Trying /get-question/:', await apiGet(`/designer/api/component/get-question/${compId}`));
console.log('Trying /find-component/:', await apiGet(`/designer/api/component/find-component/${compId}`));
