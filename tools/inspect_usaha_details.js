const fs = require('fs');

const t = JSON.parse(fs.readFileSync('templates/7bfda65f-c49a-4dbd-a0dd-6545a0c2b0b1/template.json', 'utf8'));
const v = JSON.parse(fs.readFileSync('templates/7bfda65f-c49a-4dbd-a0dd-6545a0c2b0b1/validation.json', 'utf8'));

console.log('=== KOMPONEN USAHA ===');
function walk(c) {
  if (!c) return;
  if (Array.isArray(c)) return c.forEach(walk);
  if (c.dataKey && c.type !== 3 && c.type !== 1 && c.type !== 4) {
    let opts = '';
    if (c.options) opts = ` | opts: [${c.options.map(o => `${o.value}:${o.label?.replace(/<[^>]*>/g, '').trim()}`).join(', ')}]`;
    console.log(`- ${c.dataKey} (type ${c.type})${opts}`);
  }
  if (c.components) walk(c.components);
}
walk(t.components);

console.log('\n=== VALIDASI USAHA ===');
v.testFunctions.forEach(tf => {
  console.log(`[${tf.dataKey}]`);
  tf.validations.forEach(val => {
    console.log(`  msg: ${val.message?.replace(/<[^>]*>/g, '').trim()}`);
    console.log(`  test: ${val.test}`);
  });
});
