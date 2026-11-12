import https from 'https';
import { execFileSync } from 'child_process';

function getToken() {
  try {
    const out = execFileSync('reg', ['query', 'HKCU\\Environment', '/v', 'SSO_PEGAWAI_TOKEN'], { encoding: 'utf8' });
    const m = out.match(/SSO_PEGAWAI_TOKEN\s+REG_SZ\s+(\S+)/);
    return m ? m[1].trim() : '';
  } catch (e) {
    return '';
  }
}

const token = getToken();
const templateId = '6397ceef-efc2-462a-9007-6998e341c308';

https.get(`https://fasih-survey.bps.go.id/designer/api/template/develop/file-validation/${templateId}`, {
  headers: {
    'User-Agent': 'Mozilla/5.0',
    'Authorization': `Bearer ${token}`,
    'Accept': 'application/json'
  }
}, (res) => {
  let d = '';
  res.on('data', c => d += c);
  res.on('end', () => {
    try {
      console.log('Status:', res.statusCode);
      console.log('Body:', d.slice(0, 500));
    } catch (e) {
      console.error(e, d.slice(0, 300));
    }
  });
});
