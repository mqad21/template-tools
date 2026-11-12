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
    try {
      const parsed = JSON.parse(d);
      for (const c of parsed.data || []) {
        if (['provinsi', 'kabupaten_kota', 'idsbr_prelist', 'telepon_usaha'].includes(c.dataKey)) {
          console.log(c.dataKey, JSON.stringify(c, null, 2));
        }
      }
    } catch (e) {
      console.error(e, d.slice(0, 300));
    }
  });
});
