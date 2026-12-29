const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const tmplPath = path.join(__dirname, '..', 'templates/ca1eaacf-e770-40ea-97ed-c92f46b42af1/template.json');
const valPath = path.join(__dirname, '..', 'templates/ca1eaacf-e770-40ea-97ed-c92f46b42af1/validation.json');

const tmpl = JSON.parse(fs.readFileSync(tmplPath, 'utf8'));

// Helper buat FASIH validation item
function makeValItem(dataKey, expression, errorMessage, type = 2) {
  return {
    id: crypto.randomUUID(),
    dataKey,
    componentValidation: null,
    validations: [],
    isDeleted: false,
    expression,
    type, // 2: Error, 1: Warning
    errorMessage,
    status: null
  };
}

// Cari section bagian2
let b2 = null;
for (const s of tmpl.components.flat()) {
  if (s.dataKey === 'bagian2') {
    b2 = s;
    break;
  }
}

if (!b2) {
  console.error('Section bagian2 tidak ditemukan!');
  process.exit(1);
}

const comps = b2.components.flat();
const compMap = {};
comps.forEach(c => compMap[c.dataKey] = c);

// ==========================================
// 1. Rincian 9: tujuan_perjalanan (Select - 27)
// ==========================================
if (compMap['tujuan_perjalanan']) {
  const c = compMap['tujuan_perjalanan'];
  c.required = true;
  c.validation = [
    makeValItem(
      'tujuan_perjalanan',
      "(function(){ let val = getValue('tujuan_perjalanan'); return !val || (Array.isArray(val) && (val.length === 0 || !val[0]?.value)); })()",
      "Tujuan utama perjalanan ke Banyuwangi (Rincian 9) wajib dipilih",
      2
    ),
    makeValItem(
      'tujuan_perjalanan',
      "(function(){ let val = getValue('tujuan_perjalanan'); let opt = Array.isArray(val) ? val[0] : val; if (opt?.value != '5') return false; let desc = opt?.description ?? opt?.labelOther ?? ''; return !desc || String(desc).trim() === ''; })()",
      "Untuk tujuan perjalanan 'Lainnya' (Rincian 9 kode 5), keterangan lainnya wajib diisi",
      2
    )
  ];
  c.validations = c.validation;
}

// ==========================================
// 2. Rincian 10.a: total_kelompok (Number - 28)
// ==========================================
if (compMap['total_kelompok']) {
  const c = compMap['total_kelompok'];
  c.required = true;
  c.validation = [
    makeValItem(
      'total_kelompok',
      "(function(){ let val = getValue('total_kelompok'); return val === null || val === undefined || val === '' || isNaN(val); })()",
      "Jumlah orang dalam kelompok perjalanan (Rincian 10.a) wajib diisi",
      2
    ),
    makeValItem(
      'total_kelompok',
      "(function(){ let val = getValue('total_kelompok'); if (val === null || val === undefined || val === '') return false; return Number(val) < 1; })()",
      "Jumlah orang dalam kelompok perjalanan (Rincian 10.a) minimal 1 orang (termasuk responden)",
      2
    ),
    makeValItem(
      'total_kelompok',
      "(function(){ let val = getValue('total_kelompok'); if (val === null || val === undefined || val === '') return false; return Number(val) > 50; })()",
      "Jumlah anggota kelompok perjalanan lebih dari 50 orang, mohon pastikan kembali kebenaran datanya",
      1
    )
  ];
  c.validations = c.validation;
}

// ==========================================
// 3. Rincian 10.b: total_hadir (Number - 28)
// ==========================================
if (compMap['total_hadir']) {
  const c = compMap['total_hadir'];
  c.required = true;
  c.validation = [
    makeValItem(
      'total_hadir',
      "(function(){ let val = getValue('total_hadir'); return val === null || val === undefined || val === '' || isNaN(val); })()",
      "Jumlah orang yang menghadiri event Gandrung Sewu (Rincian 10.b) wajib diisi",
      2
    ),
    makeValItem(
      'total_hadir',
      "(function(){ let val = getValue('total_hadir'); if (val === null || val === undefined || val === '') return false; return Number(val) < 1; })()",
      "Jumlah orang yang menghadiri event (Rincian 10.b) minimal 1 orang",
      2
    ),
    makeValItem(
      'total_hadir',
      "(function(){ let hadir = getValue('total_hadir'); let total = getValue('total_kelompok'); if (hadir === null || hadir === undefined || hadir === '' || total === null || total === undefined || total === '') return false; return Number(hadir) > Number(total); })()",
      "Jumlah orang yang menghadiri event (Rincian 10.b) tidak boleh lebih banyak dari jumlah anggota kelompok perjalanan (Rincian 10.a)",
      2
    )
  ];
  c.validations = c.validation;
}

// ==========================================
// 4. Rincian 11: rencana_pp (Radio - 26)
// ==========================================
if (compMap['rencana_pp']) {
  const c = compMap['rencana_pp'];
  c.required = true;
  c.validation = [
    makeValItem(
      'rencana_pp',
      "(function(){ let val = getValue('rencana_pp'); return !val || (Array.isArray(val) && (val.length === 0 || !val[0]?.value)); })()",
      "Rencana perjalanan pulang-pergi pada hari yang sama (Rincian 11) wajib dipilih",
      2
    )
  ];
  c.validations = c.validation;
}

// ==========================================
// 5. Rincian 12: malam_perjalanan (Number - 28)
// ==========================================
if (compMap['malam_perjalanan']) {
  const c = compMap['malam_perjalanan'];
  // Ditanyakan jika R.11 = 2 (Tidak PP pada hari yang sama / menginap)
  c.enableCondition = "let pp = getValue('rencana_pp');\n(Array.isArray(pp) ? pp[0]?.value : pp) == '2'";
  c.componentEnable = ['rencana_pp'];
  c.required = true;
  c.validation = [
    makeValItem(
      'malam_perjalanan',
      "(function(){ let pp = getValue('rencana_pp'); let ppVal = Array.isArray(pp) ? pp[0]?.value : pp; if (ppVal != '2') return false; let val = getValue('malam_perjalanan'); return val === null || val === undefined || val === '' || isNaN(val); })()",
      "Jumlah malam perjalanan (Rincian 12) wajib diisi untuk responden yang tidak pulang-pergi di hari yang sama (R.11 = 2)",
      2
    ),
    makeValItem(
      'malam_perjalanan',
      "(function(){ let pp = getValue('rencana_pp'); let ppVal = Array.isArray(pp) ? pp[0]?.value : pp; if (ppVal != '2') return false; let val = getValue('malam_perjalanan'); if (val === null || val === undefined || val === '') return false; return Number(val) < 1; })()",
      "Jumlah malam perjalanan (Rincian 12) minimal 1 malam",
      2
    ),
    makeValItem(
      'malam_perjalanan',
      "(function(){ let val = getValue('malam_perjalanan'); if (val === null || val === undefined || val === '') return false; return Number(val) > 30; })()",
      "Jumlah malam perjalanan lebih dari 30 malam, mohon pastikan kembali kebenaran datanya",
      1
    )
  ];
  c.validations = c.validation;
}

// ==========================================
// 6. Rincian 13: tambah_tinggal (Radio - 26)
// (Ditanyakan hanya jika R.5 != Indonesia atau R.7 != Kabupaten Banyuwangi dan R.9 != 1)
// Kalau dijawab kode 2, maka isikan jumlah hari nya
// ==========================================
if (compMap['tambah_tinggal']) {
  const c = compMap['tambah_tinggal'];
  c.required = true;
  // Perbarui opsi kode 2 agar ada placeholder & label hari
  c.options = [
    {
      label: "<span data-id=\"(1) Tidak\" data-en=\"(1) No\">(1) Tidak</span>",
      description: "",
      value: "1",
      open: false
    },
    {
      label: "<span data-id=\"(2) Ya, tambahan ... hari\" data-en=\"(2) Yes, additional ... days\">(2) Ya, tambahan ... hari</span>",
      description: "Jumlah hari",
      value: "2",
      open: true
    }
  ];

  // Enable condition: R.5 != Indonesia (360) ATAU R.7 != Banyuwangi (3510) DAN R.9 != 1 (bukan Gandrung Sewu)
  c.enableCondition = "let neg = getValue('asal_negara');\nlet isIndo = Array.isArray(neg) ? neg[0]?.value === '360' : neg === '360';\nlet kab = getValue('kabupaten');\nlet isBanyuwangi = isIndo && (Array.isArray(kab) ? kab[0]?.value === '3510' : kab === '3510');\nlet tuj = getValue('tujuan_perjalanan');\nlet tujVal = Array.isArray(tuj) ? tuj[0]?.value : (tuj?.value || tuj);\n\n(!isBanyuwangi) && tujVal && tujVal != '1'";
  c.componentEnable = ['asal_negara', 'kabupaten', 'tujuan_perjalanan'];

  c.validation = [
    makeValItem(
      'tambah_tinggal',
      "(function(){\n  let neg = getValue('asal_negara');\n  let isIndo = Array.isArray(neg) ? neg[0]?.value === '360' : neg === '360';\n  let kab = getValue('kabupaten');\n  let isBanyuwangi = isIndo && (Array.isArray(kab) ? kab[0]?.value === '3510' : kab === '3510');\n  let tuj = getValue('tujuan_perjalanan');\n  let tujVal = Array.isArray(tuj) ? tuj[0]?.value : (tuj?.value || tuj);\n  let isEligible = (!isBanyuwangi) && tujVal && tujVal != '1';\n  if (!isEligible) return false;\n  let val = getValue('tambah_tinggal');\n  return !val || (Array.isArray(val) && (val.length === 0 || !val[0]?.value));\n})()",
      "Pertanyaan 13 (menambah lama tinggal di Banyuwangi khusus karena Gandrung Sewu) wajib dipilih",
      2
    ),
    makeValItem(
      'tambah_tinggal',
      "(function(){\n  let val = getValue('tambah_tinggal');\n  let opt = Array.isArray(val) ? val[0] : val;\n  if (opt?.value != '2') return false;\n  let desc = opt?.description ?? opt?.labelOther ?? '';\n  if (desc === '' || desc === null || desc === undefined) return true;\n  let num = Number(desc);\n  return isNaN(num) || num < 1;\n})()",
      "Untuk jawaban '(2) Ya, tambahan', jumlah hari tambahan wajib diisi dengan angka minimal 1 hari",
      2
    ),
    makeValItem(
      'tambah_tinggal',
      "(function(){\n  let val = getValue('tambah_tinggal');\n  let opt = Array.isArray(val) ? val[0] : val;\n  if (opt?.value != '2') return false;\n  let desc = opt?.description ?? opt?.labelOther ?? '';\n  let hari = Number(desc);\n  let malam = getValue('malam_perjalanan');\n  if (isNaN(hari) || malam === null || malam === undefined || malam === '' || isNaN(malam)) return false;\n  return hari > Number(malam);\n})()",
      "Jumlah hari tambahan tinggal melebihi total malam perjalanan di Rincian 12, mohon pastikan kembali",
      1
    )
  ];
  c.validations = c.validation;
}

// ==========================================
// 7. Rincian 14: akomodasi_utama (Radio - 26)
// ==========================================
if (compMap['akomodasi_utama']) {
  const c = compMap['akomodasi_utama'];
  c.required = true;
  c.validation = [
    makeValItem(
      'akomodasi_utama',
      "(function(){ let val = getValue('akomodasi_utama'); return !val || (Array.isArray(val) && (val.length === 0 || !val[0]?.value)); })()",
      "Akomodasi utama yang digunakan (Rincian 14) wajib dipilih",
      2
    ),
    makeValItem(
      'akomodasi_utama',
      "(function(){ let pp = getValue('rencana_pp'); let ppVal = Array.isArray(pp) ? pp[0]?.value : pp; if (ppVal != '1') return false; let ako = getValue('akomodasi_utama'); let akoVal = Array.isArray(ako) ? ako[0]?.value : ako; return akoVal && akoVal != '8'; })()",
      "Responden berencana pulang-pergi pada hari yang sama (R.11 = 1), mohon pastikan apakah benar menggunakan akomodasi bermalam di Rincian 14",
      1
    ),
    makeValItem(
      'akomodasi_utama',
      "(function(){ let pp = getValue('rencana_pp'); let ppVal = Array.isArray(pp) ? pp[0]?.value : pp; if (ppVal != '2') return false; let ako = getValue('akomodasi_utama'); let akoVal = Array.isArray(ako) ? ako[0]?.value : ako; return akoVal == '8'; })()",
      "Responden tidak melakukan perjalanan pulang-pergi (R.11 = 2), mohon pastikan kembali pilihan tidak menggunakan akomodasi di Rincian 14",
      1
    )
  ];
  c.validations = c.validation;
}

// ==========================================
// 8. Rincian 15: angkutan (Radio/Pilihan - 26)
// ==========================================
if (compMap['angkutan']) {
  const c = compMap['angkutan'];
  c.required = true;
  c.validation = [
    makeValItem(
      'angkutan',
      "(function(){ let val = getValue('angkutan'); return !val || (Array.isArray(val) && (val.length === 0 || !val[0]?.value)); })()",
      "Jenis angkutan yang digunakan menuju Event Gandrung Sewu (Rincian 15) wajib dipilih",
      2
    )
  ];
  c.validations = c.validation;
}

// ==========================================
// 9. Rincian 16: beli_paket_perjalanan (Radio - 26)
// ==========================================
if (compMap['beli_paket_perjalanan']) {
  const c = compMap['beli_paket_perjalanan'];
  c.required = true;
  c.validation = [
    makeValItem(
      'beli_paket_perjalanan',
      "(function(){ let val = getValue('beli_paket_perjalanan'); return !val || (Array.isArray(val) && (val.length === 0 || !val[0]?.value)); })()",
      "Keterangan pembelian paket perjalanan/liburan/tour (Rincian 16) wajib dipilih",
      2
    )
  ];
  c.validations = c.validation;
}

// ==========================================
// 10. Rincian 17: jenis_paket (Checkbox - 29)
// Ditanyakan jika R.16 = 1 (Ya beli paket)
// Paling sedikit dua pilihan
// ==========================================
if (compMap['jenis_paket']) {
  const c = compMap['jenis_paket'];
  c.enableCondition = "let pkt = getValue('beli_paket_perjalanan');\n(Array.isArray(pkt) ? pkt[0]?.value : pkt) == '1'";
  c.componentEnable = ['beli_paket_perjalanan'];
  c.required = true;
  c.validation = [
    makeValItem(
      'jenis_paket',
      "(function(){\n  let pkt = getValue('beli_paket_perjalanan');\n  let isYa = Array.isArray(pkt) ? pkt[0]?.value == '1' : pkt == '1';\n  if (!isYa) return false;\n  let val = getValue('jenis_paket');\n  if (!val) return true;\n  let selected = Array.isArray(val) ? val.filter(x => x && (x.value !== undefined ? x.value : x)) : [val];\n  return selected.length < 2;\n})()",
      "Paket perjalanan yang digunakan (Rincian 17) wajib dipilih paling sedikit 2 (dua) komponen pilihan",
      2
    ),
    makeValItem(
      'jenis_paket',
      "(function(){\n  let pkt = getValue('beli_paket_perjalanan');\n  let isYa = Array.isArray(pkt) ? pkt[0]?.value == '1' : pkt == '1';\n  if (!isYa) return false;\n  let val = getValue('jenis_paket');\n  if (!val || !Array.isArray(val)) return false;\n  let opt6 = val.find(x => x && (x.value == '6' || x == '6'));\n  if (!opt6) return false;\n  let desc = opt6.description ?? opt6.labelOther ?? '';\n  return !desc || String(desc).trim() === '';\n})()",
      "Untuk komponen paket perjalanan 'Lainnya' (Rincian 17 kode 6), keterangan lainnya wajib diisi",
      2
    )
  ];
  c.validations = c.validation;
}

// ==========================================
// 11. Rincian 18: harga_paket (Currency - 20)
// Ditanyakan jika R.16 = 1 (Ya beli paket)
// ==========================================
if (compMap['harga_paket']) {
  const c = compMap['harga_paket'];
  c.enableCondition = "let pkt = getValue('beli_paket_perjalanan');\n(Array.isArray(pkt) ? pkt[0]?.value : pkt) == '1'";
  c.componentEnable = ['beli_paket_perjalanan'];
  c.required = true;
  c.validation = [
    makeValItem(
      'harga_paket',
      "(function(){\n  let pkt = getValue('beli_paket_perjalanan');\n  let isYa = Array.isArray(pkt) ? pkt[0]?.value == '1' : pkt == '1';\n  if (!isYa) return false;\n  let val = getValue('harga_paket');\n  return val === null || val === undefined || val === '' || isNaN(val);\n})()",
      "Harga paket perjalanan per orang (Rincian 18) wajib diisi untuk responden yang membeli paket",
      2
    ),
    makeValItem(
      'harga_paket',
      "(function(){\n  let pkt = getValue('beli_paket_perjalanan');\n  let isYa = Array.isArray(pkt) ? pkt[0]?.value == '1' : pkt == '1';\n  if (!isYa) return false;\n  let val = getValue('harga_paket');\n  if (val === null || val === undefined || val === '') return false;\n  return Number(val) <= 0;\n})()",
      "Harga paket perjalanan per orang (Rincian 18) harus lebih besar dari Rp 0",
      2
    ),
    makeValItem(
      'harga_paket',
      "(function(){\n  let val = getValue('harga_paket');\n  if (val === null || val === undefined || val === '') return false;\n  return Number(val) > 50000000;\n})()",
      "Harga paket perjalanan per orang melebihi Rp 50.000.000, mohon pastikan kembali kebenaran datanya",
      1
    )
  ];
  c.validations = c.validation;
}

// Simpan template.json
fs.writeFileSync(tmplPath, JSON.stringify(tmpl, null, 2), 'utf8');
console.log('template.json berhasil diperbarui untuk Bagian 2!');

// Perbarui validation.json
const testFunctions = [];
['tujuan_perjalanan', 'total_kelompok', 'total_hadir', 'rencana_pp', 'malam_perjalanan', 'tambah_tinggal', 'akomodasi_utama', 'angkutan', 'beli_paket_perjalanan', 'jenis_paket', 'harga_paket'].forEach(k => {
  const comp = compMap[k];
  if (comp && comp.validation && comp.validation.length > 0) {
    testFunctions.push({
      dataKey: k,
      componentValidation: [k],
      validations: comp.validation.map(v => ({
        test: v.expression,
        message: v.errorMessage,
        type: v.type
      }))
    });
  }
});

const validationConfig = {
  description: "Aturan Validasi Kuesioner Gandrung Sewu - Bagian 2 (Karakteristik Perjalanan)",
  dataKey: "gandrung_sewu_pengunjung",
  version: "1.0.0",
  testFunctions
};

fs.writeFileSync(valPath, JSON.stringify(validationConfig, null, 2), 'utf8');
console.log('validation.json berhasil diperbarui dengan ' + testFunctions.length + ' rules!');
