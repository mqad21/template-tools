const fs = require('fs');
const t = JSON.parse(fs.readFileSync('templates/7bfda65f-c49a-4dbd-a0dd-6545a0c2b0b1/template.json', 'utf8'));

console.log('List semua komponen di template usaha:');
function walk(c) {
  if (!c) return;
  if (Array.isArray(c)) return c.forEach(walk);
  if (c.dataKey && c.type !== 3 && c.type !== 1) {
    console.log(`dataKey: "${c.dataKey}" | label: "${c.label?.replace(/<[^>]*>/g, '').trim().slice(0, 40)}" | name: "${c.name || ''}"`);
  }
  if (c.components) walk(c.components);
}
walk(t.components);
