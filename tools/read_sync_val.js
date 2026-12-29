const fs = require('fs');
const code = fs.readFileSync('tools/sync_all_validations_server.js', 'utf8');
console.log('sync_all_validations_server:\n', code.slice(0, 800));
