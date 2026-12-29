const fs = require('fs');
const t = JSON.parse(fs.readFileSync('templates/02253659-12a6-4889-b66a-ac4e9c218d4d/template.json', 'utf8'));
const sections = Array.isArray(t.components[0]) ? t.components[0] : t.components;

console.log('Total sections:', sections.length);
sections.forEach((s, idx) => {
  const comps = Array.isArray(s.components[0]) ? s.components[0] : s.components;
  console.log('\nSeksi ' + idx + ': ' + s.dataKey + ' (' + comps.length + ' komponen)');
  comps.forEach(c => {
    let extra = '';
    if (c.type === 2) {
      const childs = Array.isArray(c.components && c.components[0]) ? c.components[0] : (c.components || []);
      extra = ' [NESTED tabular=' + c.tabular + ' sourceQ=' + c.sourceQuestion + ' children=' + childs.length + ']';
    } else if (c.type === 4) {
      extra = ' [VAR]';
    }
    console.log('  - ' + c.dataKey + ' (type ' + c.type + ')' + extra);
    if (c.components && c.type === 2) {
      const childs = Array.isArray(c.components && c.components[0]) ? c.components[0] : c.components;
      childs.forEach(ch => {
        console.log('      * ' + ch.dataKey + ' (type ' + ch.type + ')');
      });
    }
  });
});

console.log('\n--- Cek Option yang masih ada angka kurung (\\d+) ---');
let dirtyCount = 0;
function walkOptions(c) {
  if (Array.isArray(c)) { c.forEach(walkOptions); return; }
  if (!c) return;
  if (c.options && c.options.length) {
    c.options.forEach(o => {
      const lbl = o.label || '';
      if (/^\s*\(\d+\)/.test(lbl.replace(/<[^>]+>/g, '').trim())) {
        console.log('DIRTY OPTION:', c.dataKey, lbl);
        dirtyCount++;
      }
    });
  }
  if (c.components) walkOptions(c.components);
}
walkOptions(sections);
console.log('Total dirty options remaining:', dirtyCount);
