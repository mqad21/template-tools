const https = require('https');

https.get('https://esurvey.bps.go.id/assets/OpenForm.96c74f68.js', (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    console.log('Total length of OpenForm JS:', data.length);
    // Cari endpoint POST atau submit
    const matches = data.match(/(?:post|api\/[a-zA-Z0-9_\-\/]+|submit|assignment)[^"']{0,60}/gi) || [];
    console.log('Sample matched keywords:');
    const unique = [...new Set(matches)].slice(0, 30);
    console.log(unique);
    
    // Cari bagian yang mengirim data
    const submitSnippets = data.match(/save|submit|assignment_id/gi);
    console.log('Occurrences of save/submit/assignment_id:', submitSnippets?.length);
    
    // Cari fetch / axios call di OpenForm
    const apiCalls = data.match(/\/api\/[a-zA-Z0-9_\-\/]+/g) || [];
    console.log('Unique API paths:', [...new Set(apiCalls)]);
  });
}).on('error', err => console.error(err));
