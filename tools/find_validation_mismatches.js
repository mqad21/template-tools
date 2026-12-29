const fs = require('fs');

const t = JSON.parse(fs.readFileSync('templates/7bfda65f-c49a-4dbd-a0dd-6545a0c2b0b1/template.json', 'utf8'));
const v = JSON.parse(fs.readFileSync('templates/7bfda65f-c49a-4dbd-a0dd-6545a0c2b0b1/validation.json', 'utf8'));

// Kumpulkan semua dataKey di template
const compKeys = new Set();
function walk(c) {
  if (!c) return;
  if (Array.isArray(c)) return c.forEach(walk);
  if (c.dataKey) compKeys.add(c.dataKey);
  if (c.components) walk(c.components);
}
walk(t.components);

// Kumpulkan semua getValue('...') di validation
const getValues = new Set();
v.testFunctions.forEach(tf => {
  tf.validations.forEach(val => {
    const matches = val.test.matchAll(/getValue\(['"]([^'"]+)['"]\)/g);
    for (const m of matches) {
      getValues.add(m[1]);
    }
  });
});

console.log('=== MISMATCH GETVALUE VS DATAKEY PADA USAHA ===');
const mismatches = [];
for (const k of getValues) {
  if (!compKeys.has(k)) {
    mismatches.push(k);
  }
}
console.log('Variabel yang dipanggil getValue tapi TIDAK ADA di dataKey template:', mismatches);
