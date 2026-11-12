import https from 'https';
import { execFileSync } from 'child_process';

function getToken() {
  const out = execFileSync('reg', ['query', 'HKCU\\Environment', '/v', 'SSO_PEGAWAI_TOKEN'], { encoding: 'utf8' });
  const m = out.match(/SSO_PEGAWAI_TOKEN\s+REG_SZ\s+(\S+)/);
  return m ? m[1].trim() : '';
}

const token = getToken();
const sec1Id = '9bb8683f-f2a4-4a36-9bf8-c1c7943d7e6c';

https.get(`https://fasih-survey.bps.go.id/designer/api/component/list-component-by-section/${sec1Id}`, {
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
    console.log('Server Sec 1 components count:', list.length);
    list.sort((a,b) => a.position - b.position).forEach(c => {
      console.log(c.position, c.dataKey, c.id, c.questionTypeId);
    });
  });
});
