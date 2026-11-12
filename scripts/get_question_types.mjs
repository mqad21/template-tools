import https from 'https';
import { execFileSync } from 'child_process';

function getToken() {
  const out = execFileSync('reg', ['query', 'HKCU\\Environment', '/v', 'SSO_PEGAWAI_TOKEN'], { encoding: 'utf8' });
  const m = out.match(/SSO_PEGAWAI_TOKEN\s+REG_SZ\s+(\S+)/);
  return m ? m[1].trim() : '';
}

const token = getToken();

https.get('https://fasih-survey.bps.go.id/designer/api/question-type/list-question-type', {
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
      const list = JSON.parse(d).data || [];
      console.log('Total question types on server:', list.length);
      list.forEach(qt => console.log(qt.id, qt.name, qt.code || qt.description));
    } catch (e) {
      console.error(e, d.slice(0, 300));
    }
  });
});
