const fs = require('fs');
const path = require('path');

const valPath = path.resolve(__dirname, '../templates/7bfda65f-c49a-4dbd-a0dd-6545a0c2b0b1/validation.json');
const tmplPath = path.resolve(__dirname, '../templates/7bfda65f-c49a-4dbd-a0dd-6545a0c2b0b1/template.json');

const val = JSON.parse(fs.readFileSync(valPath, 'utf8'));
const tmpl = JSON.parse(fs.readFileSync(tmplPath, 'utf8'));

// Build translation map from template.json components
const map = {};
const sections = (tmpl.components || []).flat().filter(c => c.type === 1);
sections.forEach(s => {
  (s.components || []).flat().forEach(c => {
    (c.validations || c.validation || []).forEach(v => {
      const msg = v.errorMessage || v.message;
      if (msg && typeof msg === 'string' && msg.includes('data-id=')) {
        const idMatch = msg.match(/data-id="([^"]+)"/);
        if (idMatch) {
          map[idMatch[1]] = msg;
        }
      }
    });
  });
});

console.log('Map entries:', Object.keys(map).length);

let updated = 0;
(val.testFunctions || []).forEach(tf => {
  (tf.validations || []).forEach(v => {
    const raw = v.message || v.errorMessage;
    if (raw && map[raw]) {
      v.message = map[raw];
      v.errorMessage = map[raw];
      updated++;
    }
  });
});

fs.writeFileSync(valPath, JSON.stringify(val, null, 2), 'utf8');
console.log(`Updated ${updated} rules in validation.json`);
