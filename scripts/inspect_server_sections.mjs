import https from 'https';
import fs from 'fs';
import { execFileSync } from 'child_process';

function getToken() {
  const out = execFileSync('reg', ['query', 'HKCU\\Environment', '/v', 'SSO_PEGAWAI_TOKEN'], { encoding: 'utf8', stdio: ['pipe', 'pipe', 'ignore'] });
  const m = out.match(/SSO_PEGAWAI_TOKEN\s+REG_SZ\s+(\S+)/);
  return m ? m[1].trim() : '';
}

const token = getToken();
const templateId = '6397ceef-efc2-462a-9007-6998e341c308';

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
          reject(new Error(`Failed to parse: ${d.slice(0, 200)}`));
        }
      });
    }).on('error', reject);
  });
}

const res = await apiGet(`/designer/api/section/list-section-by-template/${templateId}`);
console.log('Success:', res.success);
const sections = res.data || [];
console.log(`Total sections on server: ${sections.length}`);
for (const s of sections) {
  console.log(`- id: ${s.id}, name: ${s.name}, position: ${s.position}`);
}
