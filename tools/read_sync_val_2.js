const fs = require('fs');
const lines = fs.readFileSync('tools/sync_all_validations_server.js', 'utf8').split('\n');
console.log(lines.slice(25, 80).join('\n'));
