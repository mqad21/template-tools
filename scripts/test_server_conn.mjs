import https from 'https';
import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';

function getToken() {
  try {
    const out = execFileSync('reg', ['query', 'HKCU\\Environment', '/v', 'SSO_PEGAWAI_TOKEN'], { encoding: 'utf8', stdio: ['pipe', 'pipe', 'ignore'] });
    const m = out.match(/SSO_PEGAWAI_TOKEN\s+REG_SZ\s+(\S+)/);
    if (m && m[1]) return m[1].trim();
  } catch (e) {}

  if (process.env.SSO_PEGAWAI_TOKEN) return process.env.SSO_PEGAWAI_TOKEN;

  const envFiles = [
    'D:/shared/template-tools/.env',
    'C:/Users/mqad2/AppData/Local/hermes/.env',
    'D:/fasih-sso/.env'
  ];
  for (const ef of envFiles) {
    if (fs.existsSync(ef)) {
      const txt = fs.readFileSync(ef, 'utf8');
      const m = txt.match(/SSO_PEGAWAI_TOKEN=(?:Bearer\s+)?([^\r\n"']+)/);
      if (m && m[1]) return m[1].trim();
    }
  }
  return '';
}

const token = getToken();
console.log('Token present:', Boolean(token), 'Length:', token.length);

if (!token) {
  console.log('No token found!');
  process.exit(1);
}

const templateId = '6397ceef-efc2-462a-9007-6998e341c308';
const url = `https://fasih-survey.bps.go.id/designer/api/section/list-section-by-template/${templateId}`;

const req = https.get(url, {
  headers: {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
    'Authorization': `Bearer ${token}`,
    'Accept': 'application/json, text/plain, */*',
    'X-Requested-With': 'XMLHttpRequest'
  }
}, (res) => {
  console.log('Status Code:', res.statusCode);
  console.log('Headers:', res.headers);
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    try {
      const parsed = JSON.parse(data);
      console.log('Response is JSON. Length or keys:', Array.isArray(parsed) ? `Array length ${parsed.length}` : Object.keys(parsed));
      if (Array.isArray(parsed) && parsed.length > 0) {
        console.log('First 3 sections:', parsed.slice(0, 3).map(s => ({ id: s.id, name: s.name, position: s.position })));
      }
    } catch (e) {
      console.log('Raw response (first 200 chars):', data.slice(0, 200));
    }
  });
});

req.on('error', (err) => {
  console.error('Request error:', err.message);
});
