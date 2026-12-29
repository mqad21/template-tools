const fs = require('fs');
const v = JSON.parse(fs.readFileSync('templates/7bfda65f-c49a-4dbd-a0dd-6545a0c2b0b1/validation.json', 'utf8'));

const targetKeys = [
  'jenis_kelamin_pemilik',
  'provinsi_lokasi_usaha',
  'kabupaten_lokasi_usaha',
  'jenis_kegiatan_usaha',
  'skala_kategori_usaha',
  'penambahan_tenaga_kerja',
  'peningkatan_kapasitas_usaha'
];

targetKeys.forEach(k => {
  const tf = v.testFunctions.find(x => x.dataKey === k);
  console.log(`\n=== ${k} ===`);
  if (tf) {
    tf.validations.forEach(val => {
      console.log('msg:', val.message?.replace(/<[^>]*>/g, '').trim());
      console.log('test:', val.test);
    });
  } else {
    console.log('not found in testFunctions');
  }
});
