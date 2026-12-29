const https = require('https');

https.get('https://esurvey.bps.go.id/assets/OpenForm.96c74f68.js', (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    // Cari konteks sekitar submit
    const idx = data.indexOf('/api/s3/o/submit/');
    if (idx !== -1) {
      console.log('Snippet submit:\n', data.slice(Math.max(0, idx - 400), idx + 600));
    }
    
    // Cari assignment_status_id dan redirect
    const idxRedirect = data.indexOf('submit data berhasil');
    if (idxRedirect !== -1) {
      console.log('\nSnippet submit berhasil:\n', data.slice(Math.max(0, idxRedirect - 200), idxRedirect + 400));
    }
  });
});
