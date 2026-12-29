const fs = require('fs');
const t = JSON.parse(fs.readFileSync('templates/7bfda65f-c49a-4dbd-a0dd-6545a0c2b0b1/template.json', 'utf8'));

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

const check = [
  'jenis_kelamin_pemilik',
  'provinsi_lokasi_usaha',
  'kabupaten_lokasi_usaha',
  'jenis_kegiatan_usaha',
  'skala_kategori_usaha',
  'penambahan_tenaga_kerja',
  'peningkatan_kapasitas_usaha'
];

check.forEach(k => {
  const c = findComp(k);
  console.log(`\n=== ${k} ===`);
  console.log('comp dataKey:', c?.dataKey);
  console.log('comp name:', c?.name);
  console.log('comp validations:', c?.validations?.map(v => v.test));
});
