const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const TEMPLATE_ID = 'ca1eaacf-e770-40ea-97ed-c92f46b42af1';
const tmplPath = path.join(__dirname, '..', 'templates', TEMPLATE_ID, 'template.json');
const valPath = path.join(__dirname, '..', 'templates', TEMPLATE_ID, 'validation.json');

const tmpl = JSON.parse(fs.readFileSync(tmplPath, 'utf8'));

// Backup terlebih dahulu
const backupDir = path.join(__dirname, '..', 'templates', TEMPLATE_ID, 'backup');
if (!fs.existsSync(backupDir)) fs.mkdirSync(backupDir, { recursive: true });
const ts = new Date().toISOString().replace(/[:.]/g, '-');
fs.copyFileSync(tmplPath, path.join(backupDir, `template_pre_all_validations_${ts}.json`));

function makeValItem(dataKey, expression, errorMessage, type = 2) {
  return {
    id: crypto.randomUUID(),
    dataKey,
    componentValidation: [dataKey],
    validations: [],
    isDeleted: false,
    expression,
    type, // 2: Error, 1: Warning
    errorMessage,
    status: null
  };
}

const secMap = {};
const compMap = {};
for (const s of (tmpl.components || []).flat()) {
  if (!s || !s.dataKey) continue;
  secMap[s.dataKey] = s;
  for (const c of (s.components || []).flat()) {
    if (c && c.dataKey) {
      compMap[c.dataKey] = c;
    }
  }
}

function setRules(dataKey, rules, modifier) {
  const c = compMap[dataKey];
  if (!c) {
    console.warn(`Komponen tidak ditemukan: ${dataKey}`);
    return;
  }
  const items = rules.map(r => makeValItem(dataKey, r.expression, r.errorMessage, r.type || 2));
  c.validation = items;
  c.validations = items;
  if (modifier) modifier(c);
}

// ============================================================================
// BAGIAN 1: KARAKTERISTIK RESPONDEN (R.1 - R.8)
// ============================================================================

// R.1: nama
setRules('nama', [
  {
    expression: "(function(){ let val = getValue('nama'); return !val || String(val).trim() === ''; })()",
    errorMessage: 'Nama responden (Rincian 1) wajib diisi',
    type: 2
  },
  {
    expression: "(function(){ let val = getValue('nama'); if (!val) return false; return String(val).trim().length < 2; })()",
    errorMessage: 'Nama responden (Rincian 1) minimal terdiri dari 2 karakter',
    type: 2
  }
], c => {
  c.required = true;
});

// R.2: jk
setRules('jk', [
  {
    expression: "(function(){ let val = getValue('jk'); return !val || (Array.isArray(val) && (val.length === 0 || !val[0]?.value)); })()",
    errorMessage: 'Jenis kelamin responden (Rincian 2) wajib dipilih',
    type: 2
  }
], c => {
  c.required = true;
});

// R.3: usia
setRules('usia', [
  {
    expression: "(function(){ let val = getValue('usia'); return val === null || val === undefined || val === '' || isNaN(val); })()",
    errorMessage: 'Usia responden (Rincian 3) wajib diisi',
    type: 2
  },
  {
    expression: "(function(){ let val = getValue('usia'); if (val === null || val === undefined || val === '' || isNaN(val)) return false; let n = Number(val); return n < 5 || n > 100; })()",
    errorMessage: 'Usia responden (Rincian 3) harus berada pada rentang 5 hingga 100 tahun',
    type: 2
  },
  {
    expression: "(function(){ let val = getValue('usia'); if (val === null || val === undefined || val === '' || isNaN(val)) return false; let n = Number(val); return (n >= 5 && n < 12) || (n > 85 && n <= 100); })()",
    errorMessage: 'Usia responden di bawah 12 tahun atau di atas 85 tahun, mohon pastikan kembali kebenaran datanya',
    type: 1
  }
], c => {
  c.required = true;
});

// R.4: peran_utama
setRules('peran_utama', [
  {
    expression: "(function(){ let val = getValue('peran_utama'); return !val || (Array.isArray(val) && (val.length === 0 || !val[0]?.value)); })()",
    errorMessage: 'Peran utama dalam Gandrung Sewu (Rincian 4) wajib dipilih',
    type: 2
  },
  {
    expression: "(function(){ let val = getValue('peran_utama'); let opt = Array.isArray(val) ? val[0] : val; if (opt?.value != '8') return false; let desc = opt?.description ?? opt?.labelOther ?? ''; return !desc || String(desc).trim() === ''; })()",
    errorMessage: "Untuk peran utama '(8) Lainnya, sebutkan' (Rincian 4), keterangan peran lainnya wajib diisi",
    type: 2
  }
], c => {
  c.required = true;
  if (Array.isArray(c.options)) {
    const opt8 = c.options.find(o => o.value == '8');
    if (opt8) {
      opt8.open = true;
      opt8.description = opt8.description || 'Sebutkan peran lainnya';
    }
  }
});

// R.5: asal_negara
setRules('asal_negara', [
  {
    expression: "(function(){ let val = getValue('asal_negara'); return !val || (Array.isArray(val) && (val.length === 0 || !val[0]?.value)); })()",
    errorMessage: 'Asal negara tempat tinggal (Rincian 5) wajib dipilih',
    type: 2
  }
], c => {
  c.required = true;
});

// R.6: provinsi (jika R.5 == '360' Indonesia)
setRules('provinsi', [
  {
    expression: "(function(){ let neg = getValue('asal_negara'); let isIndo = Array.isArray(neg) ? neg[0]?.value == '360' : neg == '360'; if (!isIndo) return false; let val = getValue('provinsi'); return !val || (Array.isArray(val) && (val.length === 0 || !val[0]?.value)); })()",
    errorMessage: 'Provinsi tempat tinggal (Rincian 6) wajib dipilih untuk responden asal Indonesia',
    type: 2
  }
], c => {
  c.required = true;
  c.enableCondition = "let neg = getValue('asal_negara');\n\nneg?.[0]?.value == '360'";
  c.componentEnable = ['asal_negara'];
});

// R.7: kabupaten (jika R.5 == '360' Indonesia)
setRules('kabupaten', [
  {
    expression: "(function(){ let neg = getValue('asal_negara'); let isIndo = Array.isArray(neg) ? neg[0]?.value == '360' : neg == '360'; if (!isIndo) return false; let val = getValue('kabupaten'); return !val || (Array.isArray(val) && (val.length === 0 || !val[0]?.value)); })()",
    errorMessage: 'Kabupaten/Kota tempat tinggal (Rincian 7) wajib dipilih untuk responden asal Indonesia',
    type: 2
  }
], c => {
  c.required = true;
  c.enableCondition = "let neg = getValue('asal_negara');\n\nneg?.[0]?.value == '360'";
  c.componentEnable = ['asal_negara'];
});

// R.8: pintu_masuk (jika R.5 != '360' Luar Negeri)
setRules('pintu_masuk', [
  {
    expression: "(function(){ let neg = getValue('asal_negara'); let negVal = Array.isArray(neg) ? neg[0]?.value : neg; if (!negVal || negVal == '360') return false; let val = getValue('pintu_masuk'); return !val || (Array.isArray(val) && (val.length === 0 || !val[0]?.value)); })()",
    errorMessage: 'Pintu masuk kedatangan di Indonesia (Rincian 8) wajib dipilih untuk wisatawan mancanegara',
    type: 2
  }
], c => {
  c.required = true;
  c.enableCondition = "let neg = getValue('asal_negara');\n\nneg?.[0]?.value && neg?.[0]?.value !== '360'";
  c.componentEnable = ['asal_negara'];
});

// ============================================================================
// BAGIAN 2: KARAKTERISTIK PERJALANAN (R.9 - R.18)
// ============================================================================

// R.9: tujuan_perjalanan
setRules('tujuan_perjalanan', [
  {
    expression: "(function(){ let val = getValue('tujuan_perjalanan'); return !val || (Array.isArray(val) && (val.length === 0 || !val[0]?.value)); })()",
    errorMessage: 'Tujuan utama perjalanan ke Banyuwangi (Rincian 9) wajib dipilih',
    type: 2
  }
], c => {
  c.required = true;
  if (Array.isArray(c.options)) {
    const opt5 = c.options.find(o => o.value == '5');
    if (opt5) {
      opt5.open = false;
      opt5.description = '';
    }
  }
});

// R.9.a: tujuan_perjalanan_lainnya
if (compMap['tujuan_perjalanan_lainnya']) {
  setRules('tujuan_perjalanan_lainnya', [
    {
      expression: "(function(){ let tuj = getValue('tujuan_perjalanan'); let tujVal = Array.isArray(tuj) ? tuj[0]?.value : (tuj?.value || tuj); if (tujVal != '5') return false; let val = getValue('tujuan_perjalanan_lainnya'); return !val || String(val).trim() === ''; })()",
      errorMessage: "Untuk tujuan perjalanan '(5) Lainnya' (Rincian 9.a), keterangan tujuan perjalanan lainnya wajib diisi",
      type: 2
    },
    {
      expression: "(function(){ let tuj = getValue('tujuan_perjalanan'); let tujVal = Array.isArray(tuj) ? tuj[0]?.value : (tuj?.value || tuj); if (tujVal != '5') return false; let val = getValue('tujuan_perjalanan_lainnya'); if (!val) return false; return String(val).trim().length < 3; })()",
      errorMessage: 'Keterangan tujuan perjalanan lainnya (Rincian 9.a) minimal terdiri dari 3 karakter',
      type: 2
    }
  ], c => {
    c.required = true;
    c.enableCondition = "let tuj = getValue('tujuan_perjalanan');\n(Array.isArray(tuj) ? tuj[0]?.value : (tuj?.value || tuj)) == '5'";
    c.componentEnable = ['tujuan_perjalanan'];
  });
}

// R.10.a: total_kelompok
setRules('total_kelompok', [
  {
    expression: "(function(){ let val = getValue('total_kelompok'); return val === null || val === undefined || val === '' || isNaN(val); })()",
    errorMessage: 'Jumlah orang dalam kelompok perjalanan (Rincian 10.a) wajib diisi',
    type: 2
  },
  {
    expression: "(function(){ let val = getValue('total_kelompok'); if (val === null || val === undefined || val === '') return false; return Number(val) < 1; })()",
    errorMessage: 'Jumlah orang dalam kelompok perjalanan (Rincian 10.a) minimal 1 orang (termasuk responden)',
    type: 2
  },
  {
    expression: "(function(){ let val = getValue('total_kelompok'); if (val === null || val === undefined || val === '') return false; return Number(val) > 50; })()",
    errorMessage: 'Jumlah anggota kelompok perjalanan lebih dari 50 orang, mohon pastikan kembali kebenaran datanya',
    type: 1
  }
], c => {
  c.required = true;
});

// R.10.b: total_hadir
setRules('total_hadir', [
  {
    expression: "(function(){ let val = getValue('total_hadir'); return val === null || val === undefined || val === '' || isNaN(val); })()",
    errorMessage: 'Jumlah orang yang menghadiri event Gandrung Sewu (Rincian 10.b) wajib diisi',
    type: 2
  },
  {
    expression: "(function(){ let val = getValue('total_hadir'); if (val === null || val === undefined || val === '') return false; return Number(val) < 1; })()",
    errorMessage: 'Jumlah orang yang menghadiri event (Rincian 10.b) minimal 1 orang',
    type: 2
  },
  {
    expression: "(function(){ let hadir = getValue('total_hadir'); let total = getValue('total_kelompok'); if (hadir === null || hadir === undefined || hadir === '' || total === null || total === undefined || total === '') return false; return Number(hadir) > Number(total); })()",
    errorMessage: 'Jumlah orang yang menghadiri event (Rincian 10.b) tidak boleh lebih banyak dari jumlah anggota kelompok perjalanan (Rincian 10.a)',
    type: 2
  }
], c => {
  c.required = true;
});

// R.11: rencana_pp
setRules('rencana_pp', [
  {
    expression: "(function(){ let val = getValue('rencana_pp'); return !val || (Array.isArray(val) && (val.length === 0 || !val[0]?.value)); })()",
    errorMessage: 'Rencana perjalanan pulang-pergi pada hari yang sama (Rincian 11) wajib dipilih',
    type: 2
  }
], c => {
  c.required = true;
});

// R.12: malam_perjalanan
setRules('malam_perjalanan', [
  {
    expression: "(function(){ let pp = getValue('rencana_pp'); let ppVal = Array.isArray(pp) ? pp[0]?.value : pp; if (ppVal != '2') return false; let val = getValue('malam_perjalanan'); return val === null || val === undefined || val === '' || isNaN(val); })()",
    errorMessage: 'Jumlah malam perjalanan (Rincian 12) wajib diisi untuk responden yang tidak pulang-pergi di hari yang sama (R.11 = 2)',
    type: 2
  },
  {
    expression: "(function(){ let pp = getValue('rencana_pp'); let ppVal = Array.isArray(pp) ? pp[0]?.value : pp; if (ppVal != '2') return false; let val = getValue('malam_perjalanan'); if (val === null || val === undefined || val === '') return false; return Number(val) < 1; })()",
    errorMessage: 'Jumlah malam perjalanan (Rincian 12) minimal 1 malam',
    type: 2
  },
  {
    expression: "(function(){ let val = getValue('malam_perjalanan'); if (val === null || val === undefined || val === '') return false; return Number(val) > 30; })()",
    errorMessage: 'Jumlah malam perjalanan lebih dari 30 malam, mohon pastikan kembali kebenaran datanya',
    type: 1
  }
], c => {
  c.required = true;
  c.enableCondition = "let pp = getValue('rencana_pp');\n(Array.isArray(pp) ? pp[0]?.value : pp) == '2'";
  c.componentEnable = ['rencana_pp'];
});

// R.13: tambah_tinggal
setRules('tambah_tinggal', [
  {
    expression: "(function(){\n  let neg = getValue('asal_negara');\n  let isIndo = Array.isArray(neg) ? neg[0]?.value === '360' : neg === '360';\n  let kab = getValue('kabupaten');\n  let isBanyuwangi = isIndo && (Array.isArray(kab) ? kab[0]?.value === '3510' : kab === '3510');\n  let tuj = getValue('tujuan_perjalanan');\n  let tujVal = Array.isArray(tuj) ? tuj[0]?.value : (tuj?.value || tuj);\n  let isEligible = (!isBanyuwangi) && tujVal && tujVal != '1';\n  if (!isEligible) return false;\n  let val = getValue('tambah_tinggal');\n  return !val || (Array.isArray(val) && (val.length === 0 || !val[0]?.value));\n})()",
    errorMessage: 'Pertanyaan 13 (menambah lama tinggal di Banyuwangi khusus karena Gandrung Sewu) wajib dipilih',
    type: 2
  }
], c => {
  c.required = true;
  c.enableCondition = "let neg = getValue('asal_negara');\nlet isIndo = Array.isArray(neg) ? neg[0]?.value === '360' : neg === '360';\nlet kab = getValue('kabupaten');\nlet isBanyuwangi = isIndo && (Array.isArray(kab) ? kab[0]?.value === '3510' : kab === '3510');\nlet tuj = getValue('tujuan_perjalanan');\nlet tujVal = Array.isArray(tuj) ? tuj[0]?.value : (tuj?.value || tuj);\n\n(!isBanyuwangi) && tujVal && tujVal != '1'";
  c.componentEnable = ['asal_negara', 'kabupaten', 'tujuan_perjalanan'];
  c.options = [
    {
      label: '<span data-id="(1) Tidak" data-en="(1) No">(1) Tidak</span>',
      description: '',
      value: '1',
      open: false
    },
    {
      label: '<span data-id="(2) Ya" data-en="(2) Yes">(2) Ya</span>',
      description: '',
      value: '2',
      open: false
    }
  ];
});

// R.13.a: tambah_tinggal_hari
if (compMap['tambah_tinggal_hari']) {
  setRules('tambah_tinggal_hari', [
    {
      expression: "(function(){\n  let val = getValue('tambah_tinggal');\n  let opt = Array.isArray(val) ? val[0] : val;\n  if ((opt?.value ?? opt) != '2') return false;\n  let hari = getValue('tambah_tinggal_hari');\n  if (hari === '' || hari === null || hari === undefined) return true;\n  let num = Number(hari);\n  return isNaN(num) || num < 1;\n})()",
      errorMessage: "Untuk jawaban '(2) Ya' pada Rincian 13, jumlah hari tambahan (Rincian 13.a) wajib diisi dengan angka minimal 1 hari",
      type: 2
    },
    {
      expression: "(function(){\n  let val = getValue('tambah_tinggal');\n  let opt = Array.isArray(val) ? val[0] : val;\n  if ((opt?.value ?? opt) != '2') return false;\n  let hari = Number(getValue('tambah_tinggal_hari'));\n  let malam = getValue('malam_perjalanan');\n  if (isNaN(hari) || malam === null || malam === undefined || malam === '' || isNaN(malam)) return false;\n  return hari > Number(malam);\n})()",
      errorMessage: 'Jumlah hari tambahan tinggal (Rincian 13.a) melebihi total malam perjalanan di Rincian 12, mohon pastikan kembali',
      type: 1
    }
  ], c => {
    c.required = true;
    c.enableCondition = "let tt = getValue('tambah_tinggal');\n(Array.isArray(tt) ? tt[0]?.value : (tt?.value || tt)) == '2'";
    c.componentEnable = ['tambah_tinggal'];
  });
}

// R.14: akomodasi_utama
setRules('akomodasi_utama', [
  {
    expression: "(function(){ let val = getValue('akomodasi_utama'); return !val || (Array.isArray(val) && (val.length === 0 || !val[0]?.value)); })()",
    errorMessage: 'Akomodasi utama yang digunakan (Rincian 14) wajib dipilih',
    type: 2
  },
  {
    expression: "(function(){ let pp = getValue('rencana_pp'); let ppVal = Array.isArray(pp) ? pp[0]?.value : pp; if (ppVal != '1') return false; let ako = getValue('akomodasi_utama'); let akoVal = Array.isArray(ako) ? ako[0]?.value : ako; return akoVal && akoVal != '8'; })()",
    errorMessage: 'Responden berencana pulang-pergi pada hari yang sama (R.11 = 1), mohon pastikan apakah benar menggunakan akomodasi bermalam di Rincian 14',
    type: 1
  },
  {
    expression: "(function(){ let pp = getValue('rencana_pp'); let ppVal = Array.isArray(pp) ? pp[0]?.value : pp; if (ppVal != '2') return false; let ako = getValue('akomodasi_utama'); let akoVal = Array.isArray(ako) ? ako[0]?.value : ako; return akoVal == '8'; })()",
    errorMessage: 'Responden tidak melakukan perjalanan pulang-pergi (R.11 = 2), mohon pastikan kembali pilihan tidak menggunakan akomodasi di Rincian 14',
    type: 1
  }
], c => {
  c.required = true;
});

// R.15: angkutan
setRules('angkutan', [
  {
    expression: "(function(){ let val = getValue('angkutan'); return !val || (Array.isArray(val) && (val.length === 0 || !val.some(x => x && (x.value !== undefined ? x.value : x)))); })()",
    errorMessage: 'Jenis angkutan yang digunakan menuju Event Gandrung Sewu (Rincian 15) wajib dipilih',
    type: 2
  }
], c => {
  c.required = true;
});

// R.16: beli_paket_perjalanan
setRules('beli_paket_perjalanan', [
  {
    expression: "(function(){ let val = getValue('beli_paket_perjalanan'); return !val || (Array.isArray(val) && (val.length === 0 || !val[0]?.value)); })()",
    errorMessage: 'Keterangan pembelian paket perjalanan/liburan/tour (Rincian 16) wajib dipilih',
    type: 2
  }
], c => {
  c.required = true;
});

// R.17: jenis_paket
setRules('jenis_paket', [
  {
    expression: "(function(){\n  let pkt = getValue('beli_paket_perjalanan');\n  let isYa = Array.isArray(pkt) ? pkt[0]?.value == '1' : pkt == '1';\n  if (!isYa) return false;\n  let val = getValue('jenis_paket');\n  if (!val) return true;\n  let selected = Array.isArray(val) ? val.filter(x => x && (x.value !== undefined ? x.value : x)) : [val];\n  return selected.length < 2;\n})()",
    errorMessage: 'Paket perjalanan yang digunakan (Rincian 17) wajib dipilih paling sedikit 2 (dua) komponen pilihan',
    type: 2
  }
], c => {
  c.required = true;
  c.enableCondition = "let pkt = getValue('beli_paket_perjalanan');\n(Array.isArray(pkt) ? pkt[0]?.value : pkt) == '1'";
  c.componentEnable = ['beli_paket_perjalanan'];
  if (Array.isArray(c.options)) {
    const opt6 = c.options.find(o => o.value == '6');
    if (opt6) {
      opt6.open = false;
      opt6.description = '';
    }
  }
});

// R.17.a: jenis_paket_lainnya
if (compMap['jenis_paket_lainnya']) {
  setRules('jenis_paket_lainnya', [
    {
      expression: "(function(){\n  let pkt = getValue('beli_paket_perjalanan');\n  let isYa = Array.isArray(pkt) ? pkt[0]?.value == '1' : pkt == '1';\n  if (!isYa) return false;\n  let val = getValue('jenis_paket');\n  if (!val || !Array.isArray(val)) return false;\n  let opt6 = val.find(x => x && (x.value == '6' || x == '6'));\n  if (!opt6) return false;\n  let desc = getValue('jenis_paket_lainnya');\n  return !desc || String(desc).trim() === '';\n})()",
      errorMessage: "Untuk komponen paket perjalanan 'Lainnya' (Rincian 17 kode 6), paket lainnya (Rincian 17.a) wajib diisi",
      type: 2
    }
  ], c => {
    c.required = true;
    c.enableCondition = "let jp = getValue('jenis_paket');\nArray.isArray(jp) ? jp.some(x => (x?.value ?? x) == '6') : (jp?.value ?? jp) == '6'";
    c.componentEnable = ['jenis_paket'];
  });
}

// R.18: harga_paket
setRules('harga_paket', [
  {
    expression: "(function(){\n  let pkt = getValue('beli_paket_perjalanan');\n  let isYa = Array.isArray(pkt) ? pkt[0]?.value == '1' : pkt == '1';\n  if (!isYa) return false;\n  let val = getValue('harga_paket');\n  return val === null || val === undefined || val === '' || isNaN(val);\n})()",
    errorMessage: 'Harga paket perjalanan per orang (Rincian 18) wajib diisi untuk responden yang membeli paket',
    type: 2
  },
  {
    expression: "(function(){\n  let pkt = getValue('beli_paket_perjalanan');\n  let isYa = Array.isArray(pkt) ? pkt[0]?.value == '1' : pkt == '1';\n  if (!isYa) return false;\n  let val = getValue('harga_paket');\n  if (val === null || val === undefined || val === '') return false;\n  return Number(val) <= 0;\n})()",
    errorMessage: 'Harga paket perjalanan per orang (Rincian 18) harus lebih besar dari Rp 0',
    type: 2
  },
  {
    expression: "(function(){\n  let val = getValue('harga_paket');\n  if (val === null || val === undefined || val === '') return false;\n  return Number(val) > 50000000;\n})()",
    errorMessage: 'Harga paket perjalanan per orang melebihi Rp 50.000.000, mohon pastikan kembali kebenaran datanya',
    type: 1
  }
], c => {
  c.required = true;
  c.enableCondition = "let pkt = getValue('beli_paket_perjalanan');\n(Array.isArray(pkt) ? pkt[0]?.value : pkt) == '1'";
  c.componentEnable = ['beli_paket_perjalanan'];
});

// ============================================================================
// BAGIAN 3: MOTIVASI DAN PENGALAMAN (R.19 - R.26)
// ============================================================================

// R.19: motivasi_utama
setRules('motivasi_utama', [
  {
    expression: "(function(){ let val = getValue('motivasi_utama'); return !val || (Array.isArray(val) && (val.length === 0 || !val[0]?.value)); })()",
    errorMessage: 'Alasan/motivasi utama menghadiri Event Gandrung Sewu (Rincian 19) wajib dipilih',
    type: 2
  }
], c => {
  c.required = true;
  if (Array.isArray(c.options)) {
    const opt6 = c.options.find(o => o.value == '6');
    if (opt6) {
      opt6.open = false;
      opt6.description = '';
    }
  }
});

// R.19.a: motivasi_utama_lainnya
if (compMap['motivasi_utama_lainnya']) {
  setRules('motivasi_utama_lainnya', [
    {
      expression: "(function(){ let val = getValue('motivasi_utama'); let opt = Array.isArray(val) ? val[0] : val; if ((opt?.value ?? opt) != '6') return false; let desc = getValue('motivasi_utama_lainnya'); return !desc || String(desc).trim() === ''; })()",
      errorMessage: "Untuk motivasi utama '(6) Alasan lainnya' (Rincian 19), alasan/motivasi lainnya (Rincian 19.a) wajib diisi",
      type: 2
    }
  ], c => {
    c.required = true;
    c.enableCondition = "let mot = getValue('motivasi_utama');\n(Array.isArray(mot) ? mot[0]?.value : (mot?.value || mot)) == '6'";
    c.componentEnable = ['motivasi_utama'];
  });
}

// R.20: sumber_informasi
setRules('sumber_informasi', [
  {
    expression: "(function(){ let val = getValue('sumber_informasi'); return !val || (Array.isArray(val) && (val.length === 0 || !val[0]?.value)); })()",
    errorMessage: 'Sumber informasi mengenai Event Gandrung Sewu (Rincian 20) wajib dipilih',
    type: 2
  }
], c => {
  c.required = true;
  if (Array.isArray(c.options)) {
    const opt8 = c.options.find(o => o.value == '8');
    if (opt8) {
      opt8.open = false;
      opt8.description = '';
    }
  }
});

// R.20.a: sumber_informasi_lainnya
if (compMap['sumber_informasi_lainnya']) {
  setRules('sumber_informasi_lainnya', [
    {
      expression: "(function(){ let val = getValue('sumber_informasi'); let opt = Array.isArray(val) ? val[0] : val; if ((opt?.value ?? opt) != '8') return false; let desc = getValue('sumber_informasi_lainnya'); return !desc || String(desc).trim() === ''; })()",
      errorMessage: "Untuk sumber informasi '(8) Lainnya' (Rincian 20), sumber informasi lainnya (Rincian 20.a) wajib diisi",
      type: 2
    }
  ], c => {
    c.required = true;
    c.enableCondition = "let inf = getValue('sumber_informasi');\n(Array.isArray(inf) ? inf[0]?.value : (inf?.value || inf)) == '8'";
    c.componentEnable = ['sumber_informasi'];
  });
}

// R.21: kegiatan_perjalanan (Checkbox 01..14)
setRules('kegiatan_perjalanan', [
  {
    expression: "(function(){ let val = getValue('kegiatan_perjalanan'); if (!val) return true; let selected = Array.isArray(val) ? val.filter(x => x && (x.value !== undefined ? x.value : x)) : [val]; return selected.length === 0; })()",
    errorMessage: 'Kegiatan yang dilakukan pada perjalanan ini (Rincian 21) wajib dipilih minimal 1 pilihan',
    type: 2
  },
  {
    expression: "(function(){ let val = getValue('kegiatan_perjalanan'); if (!val || !Array.isArray(val)) return false; let codes = val.map(x => String(x?.value ?? x)).filter(Boolean); return codes.includes('14') && codes.length > 1; })()",
    errorMessage: "Pilihan '(14) Tidak melakukan satu pun kegiatan di atas' pada Rincian 21 tidak boleh dipilih bersamaan dengan kegiatan wisata lainnya (kode 1 s.d. 13)",
    type: 2
  }
], c => {
  c.required = true;
});

// R.22: kesan_kunjungan
setRules('kesan_kunjungan', [
  {
    expression: "(function(){ let val = getValue('kesan_kunjungan'); return !val || (Array.isArray(val) && (val.length === 0 || !val[0]?.value)); })()",
    errorMessage: 'Kesan terhadap kunjungan ke Gandrung Sewu (Rincian 22) wajib dipilih',
    type: 2
  }
], c => {
  c.required = true;
});

// R.23: alasan_kesan
setRules('alasan_kesan', [
  {
    expression: "(function(){ let val = getValue('alasan_kesan'); return !val || String(val).trim() === ''; })()",
    errorMessage: 'Alasan memiliki kesan terhadap kunjungan (Rincian 23) wajib diisi',
    type: 2
  },
  {
    expression: "(function(){ let val = getValue('alasan_kesan'); if (!val) return false; return String(val).trim().length < 3; })()",
    errorMessage: 'Alasan kesan kunjungan (Rincian 23) minimal terdiri dari 3 karakter',
    type: 2
  }
], c => {
  c.required = true;
});

// R.24: ikut_kembali
setRules('ikut_kembali', [
  {
    expression: "(function(){ let val = getValue('ikut_kembali'); return !val || (Array.isArray(val) && (val.length === 0 || !val[0]?.value)); })()",
    errorMessage: 'Niat untuk mengikuti kembali event Gandrung Sewu (Rincian 24) wajib dipilih',
    type: 2
  }
], c => {
  c.required = true;
});

// R.25: niat_mengajak (Di kuesioner: jika R.24 = 2 atau 3 lanjut R.26, namun bisa tetap aktif atau wajib diisi jika R.24 = 1)
setRules('niat_mengajak', [
  {
    expression: "(function(){ let r24 = getValue('ikut_kembali'); let v24 = Array.isArray(r24) ? r24[0]?.value : r24; if (v24 != '1') return false; let val = getValue('niat_mengajak'); return !val || (Array.isArray(val) && (val.length === 0 || !val[0]?.value)); })()",
    errorMessage: 'Niat mengajak saudara/rekan/kolega (Rincian 25) wajib dipilih',
    type: 2
  }
], c => {
  c.required = true;
  c.enableCondition = "let v = getValue('ikut_kembali');\n(Array.isArray(v) ? v[0]?.value : v) == '1'";
  c.componentEnable = ['ikut_kembali'];
});

// R.26: berbagi_pengalaman
setRules('berbagi_pengalaman', [
  {
    expression: "(function(){ let val = getValue('berbagi_pengalaman'); return !val || (Array.isArray(val) && (val.length === 0 || !val[0]?.value)); })()",
    errorMessage: 'Rencana membagikan pengalaman melalui media sosial (Rincian 26) wajib dipilih',
    type: 2
  }
], c => {
  c.required = true;
});

// ============================================================================
// BAGIAN 4: PENGELUARAN SELAMA PERJALANAN (KHUSUS R.9 == 1 GANDRUNG SEWU)
// ============================================================================

if (secMap['bagian4']) {
  secMap['bagian4'].enableCondition = "let tuj = getValue('tujuan_perjalanan');\n(Array.isArray(tuj) ? tuj[0]?.value : (tuj?.value || tuj)) == '1'";
  secMap['bagian4'].componentEnable = ['tujuan_perjalanan'];
}

const IS_B4_EXPR = "let tuj = getValue('tujuan_perjalanan'); let isB4 = (Array.isArray(tuj) ? tuj[0]?.value : (tuj?.value || tuj)) == '1';";

function makeCurrencyRulesB4(dataKey, labelName, extraRules = []) {
  return [
    {
      expression: `(function(){ ${IS_B4_EXPR} if (!isB4) return false; let val = getValue('${dataKey}'); return val === null || val === undefined || val === '' || isNaN(val); })()`,
      errorMessage: `Pengeluaran ${labelName} wajib diisi (jika tidak ada pengeluaran, isikan 0)`,
      type: 2
    },
    {
      expression: `(function(){ ${IS_B4_EXPR} if (!isB4) return false; let val = getValue('${dataKey}'); if (val === null || val === undefined || val === '' || isNaN(val)) return false; return Number(val) < 0; })()`,
      errorMessage: `Pengeluaran ${labelName} tidak boleh bernilai negatif`,
      type: 2
    },
    ...extraRules
  ];
}

// R.27: p_akomodasi
setRules('p_akomodasi', makeCurrencyRulesB4('p_akomodasi', 'Akomodasi/Penginapan (Rincian 27)', [
  {
    expression: `(function(){ ${IS_B4_EXPR} if (!isB4) return false; let ako = getValue('akomodasi_utama'); let akoVal = Array.isArray(ako) ? ako[0]?.value : ako; if (akoVal != '8') return false; let val = Number(getValue('p_akomodasi') || 0); return val > 0; })()`,
    errorMessage: 'Pada Rincian 14 terpilih Tidak menggunakan akomodasi (kode 8), namun biaya Akomodasi (Rincian 27) terisi > Rp 0. Mohon pastikan kembali',
    type: 1
  },
  {
    expression: `(function(){ ${IS_B4_EXPR} if (!isB4) return false; let ako = getValue('akomodasi_utama'); let akoVal = Array.isArray(ako) ? ako[0]?.value : ako; if (!['1','2','3','4','5'].includes(String(akoVal))) return false; let pkt = getValue('jenis_paket'); let hasPktAko = Array.isArray(pkt) && pkt.some(x => (x?.value ?? x) == '2'); if (hasPktAko) return false; let val = getValue('p_akomodasi'); if (val === null || val === undefined || val === '') return false; return Number(val) === 0; })()`,
    errorMessage: 'Responden menggunakan akomodasi berbayar (Rincian 14 kode 1-5) di luar paket wisata, mohon pastikan apakah pengeluaran Akomodasi (Rincian 27) benar Rp 0',
    type: 1
  }
]), c => {
  c.required = true;
});

// R.28: p_mamin
setRules('p_mamin', makeCurrencyRulesB4('p_mamin', 'Makanan/Minuman (Rincian 28)'), c => {
  c.required = true;
});

// R.29.a - R.29.g: Transportasi sesuai pilihan pada R.15 (angkutan)
const b4TransportItems = [
  { key: 'angkutan_udara', code: '1', label: 'Angkutan udara (Rincian 29.a)' },
  { key: 'angkutan_laut', code: '2', label: 'Angkutan laut (Rincian 29.b)' },
  { key: 'angkutan_air', code: '3', label: 'Angkutan sungai, danau, dan penyeberangan (Rincian 29.c)' },
  { key: 'angkutan_kereta', code: '4', label: 'Angkutan darat kereta api/listrik (Rincian 29.d)' },
  { key: 'angkutan_umum', code: '5', label: 'Angkutan darat umum/online (Rincian 29.e)' },
  { key: 'angkutan_pribadi', code: '6', label: 'Angkutan darat pribadi (Rincian 29.f)' },
  { key: 'angkutan_sewa', code: '7', label: 'Angkutan darat sewa tanpa sopir (Rincian 29.g)' }
];

b4TransportItems.forEach(({ key, code, label }) => {
  const enCond = `let ang = getValue('angkutan');\nArray.isArray(ang) ? ang.some(x => (x?.value ?? x) == '${code}') : (ang?.value ?? ang) == '${code}'`;
  const checkActive = `${IS_B4_EXPR} let ang = getValue('angkutan'); let hasAng = Array.isArray(ang) ? ang.some(x => (x?.value ?? x) == '${code}') : (ang?.value ?? ang) == '${code}'; if (!isB4 || !hasAng) return false;`;
  setRules(key, [
    {
      expression: `(function(){ ${checkActive} let val = getValue('${key}'); return val === null || val === undefined || val === '' || isNaN(val); })()`,
      errorMessage: `Pengeluaran ${label} wajib diisi sesuai moda angkutan yang dipilih pada Rincian 15 (jika tidak ada biaya di luar paket, isikan 0)`,
      type: 2
    },
    {
      expression: `(function(){ ${checkActive} let val = getValue('${key}'); if (val === null || val === undefined || val === '' || isNaN(val)) return false; return Number(val) < 0; })()`,
      errorMessage: `Pengeluaran ${label} tidak boleh bernilai negatif`,
      type: 2
    }
  ], c => {
    c.required = true;
    c.enableCondition = enCond;
    c.componentEnable = ['angkutan'];
  });
});

// R.29.h: angkutan_total (Variable type 4)
if (compMap['angkutan_total']) {
  const c = compMap['angkutan_total'];
  c.expression = "['angkutan_udara','angkutan_laut','angkutan_air','angkutan_kereta','angkutan_umum','angkutan_pribadi','angkutan_sewa'].reduce((acc, k) => acc + (Number(getValue(k)) || 0), 0)";
  c.componentVar = ['angkutan_udara', 'angkutan_laut', 'angkutan_air', 'angkutan_kereta', 'angkutan_umum', 'angkutan_pribadi', 'angkutan_sewa'];
  c.render = true;
  c.renderType = 1;
}

// R.30.a - R.30.e: Cenderamata
const b4SouvenirItems = [
  { key: 'kerajinan', label: 'Kerajinan dan produk seni (Rincian 30.a)' },
  { key: 'mamin_khas', label: 'Makanan dan minuman khas (Rincian 30.b)' },
  { key: 'pakaian', label: 'Pakaian, fesyen, dan tekstil (Rincian 30.c)' },
  { key: 'kecantikan', label: 'Produk kecantikan dan perawatan berbahan lokal (Rincian 30.d)' },
  { key: 'produk_khas', label: 'Produk khas lainnya (Rincian 30.e)' }
];

b4SouvenirItems.forEach(({ key, label }) => {
  setRules(key, makeCurrencyRulesB4(key, label), c => {
    c.required = true;
  });
});

// R.30.f: total_cenderamatan (Variable type 4)
if (compMap['total_cenderamatan']) {
  const c = compMap['total_cenderamatan'];
  c.expression = "['kerajinan','mamin_khas','pakaian','kecantikan','produk_khas'].reduce((acc, k) => acc + (Number(getValue(k)) || 0), 0)";
  c.componentVar = ['kerajinan', 'mamin_khas', 'pakaian', 'kecantikan', 'produk_khas'];
  c.render = true;
  c.renderType = 1;
}

// R.31 - R.36: Pengeluaran lainnya
const b4OtherItems = [
  { key: 'p_belanja', label: 'Belanja Tidak untuk Dijual Kembali (Rincian 31)' },
  { key: 'p_hiburan', label: 'Hiburan/Rekreasi (Rincian 32)' },
  { key: 'p_olahraga', label: 'Olahraga (Rincian 33)' },
  { key: 'p_kesehatan', label: 'Kesehatan/Kecantikan (Rincian 34)' },
  { key: 'p_pemandu', label: 'Pemandu Wisata/Tour Guide (Rincian 35)' },
  { key: 'p_lainnya', label: 'Biaya Lainnya (Rincian 36)' }
];

b4OtherItems.forEach(({ key, label }) => {
  setRules(key, makeCurrencyRulesB4(key, label), c => {
    c.required = true;
  });
});

// Total Pengeluaran Selama Perjalanan (total_pengeluaran - Variable type 4)
setRules('total_pengeluaran', [
  {
    expression: `(function(){ ${IS_B4_EXPR} if (!isB4) return false; let tot = Number(getValue('total_pengeluaran') || 0); return tot <= 0; })()`,
    errorMessage: 'Total Pengeluaran Selama Perjalanan bernilai Rp 0, mohon pastikan kembali apakah responden benar-benar tidak mengeluarkan biaya sama sekali',
    type: 1
  }
], c => {
  c.expression = "['harga_paket','p_akomodasi','p_mamin','angkutan_total','total_cenderamatan','p_belanja','p_hiburan','p_olahraga','p_kesehatan','p_pemandu','p_lainnya'].reduce((acc, k) => acc + (Number(getValue(k)) || 0), 0)";
  c.componentVar = ['harga_paket', 'p_akomodasi', 'p_mamin', 'angkutan_total', 'total_cenderamatan', 'p_belanja', 'p_hiburan', 'p_olahraga', 'p_kesehatan', 'p_pemandu', 'p_lainnya'];
  c.render = true;
  c.renderType = 1;
});

// ============================================================================
// BAGIAN 4 (LANJUTAN): PENGELUARAN KHUSUS EVENT (JIKA R.9 != 1)
// ============================================================================

if (secMap['bagian4_head2']) {
  secMap['bagian4_head2'].enableCondition = "let tuj = getValue('tujuan_perjalanan');\nlet v = Array.isArray(tuj) ? tuj[0]?.value : (tuj?.value || tuj);\nBoolean(v && v != '1')";
  secMap['bagian4_head2'].componentEnable = ['tujuan_perjalanan'];
}

const IS_B4_EVENT_EXPR = "let tuj = getValue('tujuan_perjalanan'); let tujVal = Array.isArray(tuj) ? tuj[0]?.value : (tuj?.value || tuj); let isB4Event = Boolean(tujVal && tujVal != '1');";

function makeCurrencyRulesB4Event(dataKey, labelName, extraRules = []) {
  return [
    {
      expression: `(function(){ ${IS_B4_EVENT_EXPR} if (!isB4Event) return false; let val = getValue('${dataKey}'); return val === null || val === undefined || val === '' || isNaN(val); })()`,
      errorMessage: `Pengeluaran ${labelName} wajib diisi (jika tidak ada pengeluaran, isikan 0)`,
      type: 2
    },
    {
      expression: `(function(){ ${IS_B4_EVENT_EXPR} if (!isB4Event) return false; let val = getValue('${dataKey}'); if (val === null || val === undefined || val === '' || isNaN(val)) return false; return Number(val) < 0; })()`,
      errorMessage: `Pengeluaran ${labelName} tidak boleh bernilai negatif`,
      type: 2
    },
    ...extraRules
  ];
}

// R.37: akomodasi_khusus (ditanyakan hanya jika R.13 == 2)
setRules('akomodasi_khusus', [
  {
    expression: `(function(){ ${IS_B4_EVENT_EXPR} if (!isB4Event) return false; let t13 = getValue('tambah_tinggal'); let v13 = Array.isArray(t13) ? t13[0]?.value : (t13?.value || t13); if (v13 != '2') return false; let val = getValue('akomodasi_khusus'); return val === null || val === undefined || val === '' || isNaN(val); })()`,
    errorMessage: 'Pengeluaran Akomodasi/Penginapan tambahan khusus event Gandrung Sewu (Rincian 37) wajib diisi untuk responden yang menambah lama tinggal (R.13 = 2)',
    type: 2
  },
  {
    expression: `(function(){ ${IS_B4_EVENT_EXPR} if (!isB4Event) return false; let val = getValue('akomodasi_khusus'); if (val === null || val === undefined || val === '' || isNaN(val)) return false; return Number(val) < 0; })()`,
    errorMessage: 'Pengeluaran Akomodasi/Penginapan tambahan (Rincian 37) tidak boleh bernilai negatif',
    type: 2
  }
], c => {
  c.required = true;
  c.enableCondition = "let t = getValue('tambah_tinggal');\n(Array.isArray(t) ? t[0]?.value : (t?.value || t)) == '2'";
  c.componentEnable = ['tambah_tinggal'];
});

// R.38: mamin_khusus
setRules('mamin_khusus', makeCurrencyRulesB4Event('mamin_khusus', 'Makanan/Minuman selama event Gandrung Sewu (Rincian 38)'), c => {
  c.required = true;
});

// R.39.a - R.39.d: Transportasi khusus event sesuai pilihan R.15 (kode 4, 5, 6, 7)
const b4EventTransportItems = [
  { key: 'kereta_event', code: '4', label: 'Angkutan darat kereta api/listrik (Rincian 39.a)' },
  { key: 'umum_event', code: '5', label: 'Angkutan darat umum/online (Rincian 39.b)' },
  { key: 'pribadi_event', code: '6', label: 'Angkutan darat pribadi (Rincian 39.c)' },
  { key: 'sewa_event', code: '7', label: 'Angkutan darat sewa tanpa sopir (Rincian 39.d)' }
];

b4EventTransportItems.forEach(({ key, code, label }) => {
  const enCond = `let ang = getValue('angkutan');\nArray.isArray(ang) ? ang.some(x => (x?.value ?? x) == '${code}') : (ang?.value ?? ang) == '${code}'`;
  const checkActive = `${IS_B4_EVENT_EXPR} let ang = getValue('angkutan'); let hasAng = Array.isArray(ang) ? ang.some(x => (x?.value ?? x) == '${code}') : (ang?.value ?? ang) == '${code}'; if (!isB4Event || !hasAng) return false;`;
  setRules(key, [
    {
      expression: `(function(){ ${checkActive} let val = getValue('${key}'); return val === null || val === undefined || val === '' || isNaN(val); })()`,
      errorMessage: `Pengeluaran ${label} wajib diisi sesuai moda angkutan yang dipilih pada Rincian 15 (jika tidak ada biaya di luar paket, isikan 0)`,
      type: 2
    },
    {
      expression: `(function(){ ${checkActive} let val = getValue('${key}'); if (val === null || val === undefined || val === '' || isNaN(val)) return false; return Number(val) < 0; })()`,
      errorMessage: `Pengeluaran ${label} tidak boleh bernilai negatif`,
      type: 2
    }
  ], c => {
    c.required = true;
    c.enableCondition = enCond;
    c.componentEnable = ['angkutan'];
  });
});

// R.39.e: total_trans_event (Variable type 4)
if (compMap['total_trans_event']) {
  const c = compMap['total_trans_event'];
  c.expression = "['kereta_event','umum_event','pribadi_event','sewa_event'].reduce((acc, k) => acc + (Number(getValue(k)) || 0), 0)";
  c.componentVar = ['kereta_event', 'umum_event', 'pribadi_event', 'sewa_event'];
  c.render = true;
  c.renderType = 1;
}

// R.40.a - R.40.e: Cenderamata khusus event
const b4EventSouvenirItems = [
  { key: 'kerajinan_event', label: 'Kerajinan dan produk seni (Rincian 40.a)' },
  { key: 'mamin_event', label: 'Makanan dan minuman khas (Rincian 40.b)' },
  { key: 'pakaian_event', label: 'Pakaian, fesyen, dan tekstil (Rincian 40.c)' },
  { key: 'kecantikan_event', label: 'Produk kecantikan dan perawatan berbahan lokal (Rincian 40.d)' },
  { key: 'khas_event', label: 'Produk khas lainnya (Rincian 40.e)' }
];

b4EventSouvenirItems.forEach(({ key, label }) => {
  setRules(key, makeCurrencyRulesB4Event(key, label), c => {
    c.required = true;
  });
});

// R.40.f: total_cenderamata_event (Variable type 4)
if (compMap['total_cenderamata_event']) {
  const c = compMap['total_cenderamata_event'];
  c.expression = "['kerajinan_event','mamin_event','pakaian_event','kecantikan_event','khas_event'].reduce((acc, k) => acc + (Number(getValue(k)) || 0), 0)";
  c.componentVar = ['kerajinan_event', 'mamin_event', 'pakaian_event', 'kecantikan_event', 'khas_event'];
  c.render = true;
  c.renderType = 1;
}

// R.41 - R.44: Pengeluaran khusus event lainnya
const b4EventOtherItems = [
  { key: 'p_belanja_event', label: 'Belanja Tidak untuk Dijual Kembali di event Gandrung Sewu (Rincian 41)' },
  { key: 'p_tiket_event', label: 'Tiket Masuk event Gandrung Sewu (Rincian 42)' },
  { key: 'p_pemandu_event', label: 'Pemandu Wisata/Tour Guide untuk event Gandrung Sewu (Rincian 43)' },
  { key: 'p_lainnya_event', label: 'Biaya Lainnya terkait event Gandrung Sewu (Rincian 44)' }
];

b4EventOtherItems.forEach(({ key, label }) => {
  setRules(key, makeCurrencyRulesB4Event(key, label), c => {
    c.required = true;
  });
});

// Total Pengeluaran Khusus Event (total_event - Variable type 4)
setRules('total_event', [
  {
    expression: `(function(){ ${IS_B4_EVENT_EXPR} if (!isB4Event) return false; let tot = Number(getValue('total_event') || 0); return tot <= 0; })()`,
    errorMessage: 'Total Pengeluaran Khusus Event Gandrung Sewu bernilai Rp 0, mohon pastikan kembali apakah responden benar-benar tidak mengeluarkan biaya sama sekali',
    type: 1
  }
], c => {
  c.expression = "['harga_paket','akomodasi_khusus','mamin_khusus','total_trans_event','total_cenderamata_event','p_belanja_event','p_tiket_event','p_pemandu_event','p_lainnya_event'].reduce((acc, k) => acc + (Number(getValue(k)) || 0), 0)";
  c.componentVar = ['harga_paket', 'akomodasi_khusus', 'mamin_khusus', 'total_trans_event', 'total_cenderamata_event', 'p_belanja_event', 'p_tiket_event', 'p_pemandu_event', 'p_lainnya_event'];
  c.render = true;
  c.renderType = 1;
});

// ============================================================================
// BAGIAN 5: SARAN DAN CATATAN (R.45 - R.46 + Catatan)
// ============================================================================

// R.45: saran
setRules('saran', [
  {
    expression: "(function(){ let val = getValue('saran'); return !val || String(val).trim() === ''; })()",
    errorMessage: "Saran untuk peningkatan penyelenggaraan Gandrung Sewu (Rincian 45) wajib diisi (tuliskan 'Tidak ada' jika responden tidak memiliki saran)",
    type: 2
  }
], c => {
  c.required = true;
});

// R.46: no_hp (opsional, validasi format jika diisi)
setRules('no_hp', [
  {
    expression: "(function(){ let val = getValue('no_hp'); if (!val || String(val).trim() === '') return false; let clean = String(val).trim().replace(/[\\s-]/g, ''); return !/^[+]?[0-9]{8,15}$/.test(clean); })()",
    errorMessage: 'Format Nomor HP responden (Rincian 46) tidak valid (gunakan 8 s.d. 15 digit angka)',
    type: 2
  }
], c => {
  c.required = false;
});

// Simpan template.json
fs.writeFileSync(tmplPath, JSON.stringify(tmpl, null, 2), 'utf8');
console.log('template.json berhasil diperbarui untuk seluruh Bagian (Blok I s.d. Blok V)!');

// Bangun validation.json lengkap dari seluruh komponen di template.json
const testFunctions = [];
for (const s of (tmpl.components || []).flat()) {
  for (const c of (s.components || []).flat()) {
    const vals = c.validation || c.validations || [];
    if (vals.length > 0) {
      testFunctions.push({
        dataKey: c.dataKey,
        componentValidation: [c.dataKey],
        validations: vals.map(v => ({
          test: v.expression || v.test,
          message: v.errorMessage || v.message,
          type: v.type || 2
        }))
      });
    }
  }
}

const validationConfig = {
  description: 'Aturan Validasi Kuesioner Survei Kunjungan Gandrung Sewu 2026 (Blok I s.d. Blok V)',
  dataKey: tmpl.dataKey || 'gandrung_sewu_pengunjung',
  version: tmpl.validationVersion || '0.0.0',
  testFunctions
};

fs.writeFileSync(valPath, JSON.stringify(validationConfig, null, 2), 'utf8');
console.log(`validation.json berhasil diperbarui dengan ${testFunctions.length} komponen tervalidasi!`);
