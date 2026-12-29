const fs = require('fs');
const t = JSON.parse(fs.readFileSync('templates/ca1eaacf-e770-40ea-97ed-c92f46b42af1/template.json', 'utf8'));

function findComp(k) {
  let r = null;
  function walk(c) {
    if (!c || r) return;
    if (Array.isArray(c)) return c.forEach(walk);
    if (c.dataKey === k) r = c;
    if (c.components) walk(c.components);
  }
  walk(t.components);
  return r;
}

const si = findComp('sumber_informasi');
console.log('sumber_informasi options:', si.options.map(o => ({ v: o.value, l: o.label.replace(/<[^>]*>/g, '').trim() })));
