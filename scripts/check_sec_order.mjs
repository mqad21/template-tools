import https from 'https';
import { execFileSync } from 'child_process';

function getToken() {
  const out = execFileSync('reg', ['query', 'HKCU\\Environment', '/v', 'SSO_PEGAWAI_TOKEN'], { encoding: 'utf8' });
  const m = out.match(/SSO_PEGAWAI_TOKEN\s+REG_SZ\s+(\S+)/);
  return m ? m[1].trim() : '';
}

const token = getToken();
const templateId = '6397ceef-efc2-462a-9007-6998e341c308';

https.get(`https://fasih-survey.bps.go.id/designer/api/section/list-section-by-template/${templateId}`, {
  headers: {
    'User-Agent': 'Mozilla/5.0',
    'Authorization': `Bearer ${token}`,
    'Accept': 'application/json'
  }
}, (res) => {
  let d = '';
  res.on('data', c => d += c);
  res.on('end', () => {
    const list = JSON.parse(d).data || [];
    list.sort((a,b) => a.position - b.position).forEach(s => {
      console.log(s.position, s.dataKey, s.id);
    });
  });
});
