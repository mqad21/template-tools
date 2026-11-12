const https = require('https');
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

function getToken() {
  // 1. Try Windows Registry (HKCU\Environment\SSO_PEGAWAI_TOKEN)
  try {
    const out = execFileSync('reg', ['query', 'HKCU\\Environment', '/v', 'SSO_PEGAWAI_TOKEN'], {
      encoding: 'utf8',
      stdio: ['pipe', 'pipe', 'ignore']
    });
    const m = out.match(/SSO_PEGAWAI_TOKEN\s+REG_SZ\s+(\S+)/);
    if (m && m[1]) return m[1].trim();
  } catch (e) {}

  // 2. Check process.env
  if (process.env.SSO_PEGAWAI_TOKEN) return process.env.SSO_PEGAWAI_TOKEN.trim();
  if (process.env.BEARER_TOKEN) return process.env.BEARER_TOKEN.trim();

  // 3. Check .env files in project root or parent
  const envCandidates = [
    path.resolve(__dirname, '../../.env'),
    path.resolve(__dirname, '../../../.env'),
    'D:/shared/.env'
  ];

  for (const envPath of envCandidates) {
    if (fs.existsSync(envPath)) {
      try {
        const content = fs.readFileSync(envPath, 'utf8');
        const m = content.match(/(?:SSO_PEGAWAI_TOKEN|BEARER_TOKEN)=([^\r\n]+)/);
        if (m && m[1]) return m[1].trim().replace(/^["']|["']$/g, '');
      } catch (e) {}
    }
  }

  return '';
}

function request(method, endpoint, body = null) {
  const token = getToken();
  if (!token) {
    return Promise.reject(new Error('SSO token not found! Run "fasih-sso pegawai" in terminal or set SSO_PEGAWAI_TOKEN.'));
  }

  return new Promise((resolve, reject) => {
    const headers = {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
      'Authorization': `Bearer ${token}`,
      'Accept': 'application/json, text/plain, */*',
      'X-Requested-With': 'XMLHttpRequest'
    };

    let data = null;
    if (body) {
      data = typeof body === 'string' ? body : JSON.stringify(body);
      headers['Content-Type'] = 'application/json';
      headers['Content-Length'] = Buffer.byteLength(data);
    }

    const options = {
      hostname: 'fasih-survey.bps.go.id',
      port: 443,
      path: endpoint,
      method: method,
      headers: headers
    };

    const req = https.request(options, (res) => {
      let raw = '';
      res.on('data', chunk => raw += chunk);
      res.on('end', () => {
        try {
          const json = JSON.parse(raw);
          resolve(json);
        } catch (e) {
          if (res.statusCode >= 200 && res.statusCode < 300) {
            resolve({ success: true, status: res.statusCode, body: raw });
          } else {
            resolve({ success: false, status: res.statusCode, error: raw.slice(0, 300) });
          }
        }
      });
    });

    req.on('error', reject);
    if (data) req.write(data);
    req.end();
  });
}

const api = {
  getToken,
  get: (endpoint) => request('GET', endpoint),
  post: (endpoint, body) => request('POST', endpoint, body),

  // FASIH Endpoints
  listSections: (templateId) =>
    request('GET', `/designer/api/section/list-section-by-template/${templateId}`),

  listComponents: (sectionId) =>
    request('GET', `/designer/api/component/list-component-by-section/${sectionId}`),

  getDevelopFile: (templateId) =>
    request('GET', `/designer/api/template/develop/file/${templateId}`),

  compileTemplate: (templateId) =>
    request('GET', `/designer/api/template/compile-template/${templateId}`),

  saveQuestion: (payload) =>
    request('POST', '/designer/api/component/save-question', payload),

  moveSectionPosition: (templateId, sectionId, position) =>
    request('POST', '/designer/api/section/move-section-position', {
      templateId,
      sectionId,
      position
    }),

  saveSection: (payload) =>
    request('POST', '/designer/api/section/save-section', payload)
};

module.exports = api;
