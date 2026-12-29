const fs = require('fs');

const t = JSON.parse(fs.readFileSync('templates/7bfda65f-c49a-4dbd-a0dd-6545a0c2b0b1/template.json', 'utf8'));
const v = JSON.parse(fs.readFileSync('templates/7bfda65f-c49a-4dbd-a0dd-6545a0c2b0b1/validation.json', 'utf8'));

console.log('=== PEMETAAN VALIDATION vs TEMPLATE USAHA ===');
v.testFunctions.forEach(tf => {
  const compKey = tf.dataKey;
  const calls = [];
  tf.validations.forEach(val => {
    const matches = val.test.matchAll(/getValue\(['"]([^'"]+)['"]\)/g);
    for (const m of matches) calls.push(m[1]);
  });
  console.log(`Komponen: "${compKey}" -> dipanggil di test: [${[...new Set(calls)].join(', ')}]`);
});
