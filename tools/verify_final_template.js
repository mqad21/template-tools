const fs = require('fs');
const path = require('path');

const tmplPath = path.resolve(__dirname, '../templates/02253659-12a6-4889-b66a-ac4e9c218d4d/template.json');
const valPath = path.resolve(__dirname, '../templates/02253659-12a6-4889-b66a-ac4e9c218d4d/validation.json');

const tmpl = JSON.parse(fs.readFileSync(tmplPath, 'utf8'));
const val = JSON.parse(fs.readFileSync(valPath, 'utf8'));

const sections = Array.isArray(tmpl.components[0]) ? tmpl.components[0] : tmpl.components;

console.log('=== VERIFIKASI AKHIR TEMPLATE FASIH ===');
console.log('Total seksi:', sections.length);

let totalComps = 0;
const invalidKeys = [];
const allKeys = new Set();
const duplicates = [];

sections.forEach((sec, sIdx) => {
  const comps = Array.isArray(sec.components[0]) ? sec.components[0] : sec.components;
  totalComps += comps.length;
  console.log(`[${sIdx}] ${sec.dataKey} (${comps.length} komponen)`);

  comps.forEach(c => {
    const k = c.dataKey;
    if (!k || /^[0-9]/.test(k) || !/^[a-z0-9_]+$/.test(k)) {
      invalidKeys.push({ key: k, label: (c.label || '').slice(0, 30) });
    }
    if (allKeys.has(k)) {
      duplicates.push(k);
    }
    allKeys.add(k);
  });
});

console.log('Total komponen:', totalComps);
console.log('Semua dataKey unik:', duplicates.length === 0);
console.log('Semua dataKey valid snake_case tanpa angka depan:', invalidKeys.length === 0);
if (invalidKeys.length > 0) {
  console.log('Invalid keys:', invalidKeys);
}

console.log('\n=== STATUS VALIDATION.JSON ===');
console.log('Total rule sets:', val.testFunctions ? val.testFunctions.length : 0);
let totalValRules = 0;
if (val.testFunctions) {
  val.testFunctions.forEach(tf => {
    totalValRules += (tf.validations || []).length;
  });
}
console.log('Total aturan validasi:', totalValRules);
