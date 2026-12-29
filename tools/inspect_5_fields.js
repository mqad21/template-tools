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

const checkKeys = [
  'pekerjaan_utama',
  'peran_utama_lainnya',
  'perjalanan_pulang_pergi',
  'motivasi_utama',
  'kesan_kunjungan'
];

checkKeys.forEach(k => {
  const c = findComp(k);
  console.log(`\n=== ${k} ===`);
  console.log('type:', c?.type);
  console.log('required:', c?.required);
  console.log('enableCondition:', c?.enableCondition);
  if (c?.options) {
    console.log('options:', c.options.map(o => ({ value: o.value, label: o.label?.replace(/<[^>]*>/g, '').trim() })));
  }
  if (c?.validations) {
    console.log('validations:', c.validations.map(v => v.test));
  }
});
