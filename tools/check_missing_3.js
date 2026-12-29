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

['pekerjaan_utama', 'peran_utama', 'peran_utama_lainnya', 'kegiatan_selama_perjalanan'].forEach(k => {
  const c = findComp(k);
  console.log(`=== ${k} ===`);
  console.log('type:', c?.type, 'required:', c?.required);
  console.log('enableCondition:', c?.enableCondition);
  console.log('options:', c?.options?.map(o => ({ v: o.value, l: o.label?.replace(/<[^>]*>/g, '').trim() })));
  console.log('validations:', c?.validations?.map(v => v.test));
});
