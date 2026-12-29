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

const kat = findComp('kategori_pekerjaan');
console.log('kategori_pekerjaan options:', kat.options.map(o => ({ value: o.value, label: o.label.replace(/<[^>]*>/g, '').trim() })));
console.log('kategori_pekerjaan validations:', kat.validations?.map(v => v.test));
