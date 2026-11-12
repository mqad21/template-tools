import https from 'https';
import { execFileSync } from 'child_process';

function getToken() {
  const out = execFileSync('reg', ['query', 'HKCU\\Environment', '/v', 'SSO_PEGAWAI_TOKEN'], { encoding: 'utf8' });
  const m = out.match(/SSO_PEGAWAI_TOKEN\s+REG_SZ\s+(\S+)/);
  return m ? m[1].trim() : '';
}

const token = getToken();
const templateId = '6397ceef-efc2-462a-9007-6998e341c308';
const corruptSecId = '0186862e-342d-4110-9f9a-514e54768306';
const corruptCompId = '00446033-105a-4b95-b39c-5561d26dcd7c';

function apiGet(endpoint) {
  return new Promise((resolve) => {
    https.get(`https://fasih-survey.bps.go.id${endpoint}`, {
      headers: {
        'User-Agent': 'Mozilla/5.0',
        'Authorization': `Bearer ${token}`,
        'Accept': 'application/json'
      }
    }, (res) => {
      let d = '';
      res.on('data', chunk => d += chunk);
      res.on('end', () => {
        try { resolve(JSON.parse(d)); }
        catch (e) { resolve({ status: res.statusCode, body: d.slice(0, 300) }); }
      });
    });
  });
}

function apiPost(endpoint, body) {
  return new Promise((resolve) => {
    const data = JSON.stringify(body);
    const req = https.request(`https://fasih-survey.bps.go.id${endpoint}`, {
      method: 'POST',
      headers: {
        'User-Agent': 'Mozilla/5.0',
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
        try { resolve(JSON.parse(d)); }
        catch (e) { resolve({ status: res.statusCode, body: d.slice(0, 300) }); }
      });
    });
    req.write(data);
    req.end();
  });
}

async function fix() {
  const secList = await apiGet(`/designer/api/section/list-section-by-template/${templateId}`);
  const sec = (secList.data || []).find(s => s.id === corruptSecId);
  console.log('Corrupt section is:', sec?.dataKey, sec?.name, sec?.id);

  console.log('Deleting ghost question:', corruptCompId);
  const delRes = await apiPost('/designer/api/component/save-question', {
    id: corruptCompId,
    templateId,
    sectionId: corruptSecId,
    isDeleted: true
  });
  console.log('Delete result:', delRes);

  console.log('\nRetrying server compile...');
  const compRes = await apiGet(`/designer/api/template/compile-template/${templateId}`);
  console.log('Compile result:', JSON.stringify(compRes, null, 2));

  if (compRes.success) {
    console.log('\nPulling fresh template.json...');
    const developFileRes = await apiGet(`/designer/api/template/develop/file/${templateId}`);
    if (developFileRes && (developFileRes.components || developFileRes.data)) {
      const freshData = developFileRes.components ? developFileRes : developFileRes.data;
      const paths = [
        'C:/Users/qadri/Projects/template-tools/templates/6397ceef-efc2-462a-9007-6998e341c308/template.json',
        'D:/shared/template-tools/templates/6397ceef-efc2-462a-9007-6998e341c308/template.json',
        'D:/shared/template-tools/apps/web/public/test_template.json'
      ];
      for (const p of paths) {
        fs.writeFileSync(p, JSON.stringify(freshData, null, 2), 'utf8');
        console.log(`Saved fresh compiled template to: ${p}`);
      }
    }
  }
}

fix().catch(console.error);
