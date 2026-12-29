const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const TEMPLATE_ID = 'ca1eaacf-e770-40ea-97ed-c92f46b42af1';
const tmplPath = path.join(__dirname, '..', 'templates', TEMPLATE_ID, 'template.json');
const valPath = path.join(__dirname, '..', 'templates', TEMPLATE_ID, 'validation.json');

const tmpl = JSON.parse(fs.readFileSync(tmplPath, 'utf8'));

// Backup
const backupDir = path.join(__dirname, '..', 'templates', TEMPLATE_ID, 'backup');
if (!fs.existsSync(backupDir)) fs.mkdirSync(backupDir, { recursive: true });
const ts = new Date().toISOString().replace(/[:.]/g, '-');
fs.copyFileSync(tmplPath, path.join(backupDir, `template_pre_b4_validations_${ts}.json`));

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
// BAGIAN 4: PENGELUARAN SELAMA PERJALANAN (KHUSUS R.9 == 1 GANDRUNG SEWU)
// ============================================================================

if (secMap['bagian4']) {
  secMap['bagian4'].enableCondition = "let tuj = getValue('tujuan_perjalanan');\n(Array.isArray(tuj) ? tuj[0]?.value : (tuj?.value || tuj)) == '1'";
  secMap['bagian4'].componentEnable = ['tujuan_perjalanan'];
}

const IS_B4_EXPR = "let tuj = getValue('tujuan_perjalanan'); let isB4 = (Array.isArray(tuj) ? tuj[0]?.value : (tuj?.value || tuj)) == '1';";

function makeCurrencyRulesB4(dataKey, labelName, maxReasonable = 25000000, extraRules = []) {
  return [
    {
      expression: `(function(){ ${IS_B4_EXPR} if (!isB4) return false; let val = getValue('${dataKey}'); return val === null || val === undefined || String(val).trim() === ''; })()`,
      errorMessage: `Pengeluaran ${labelName} wajib diisi (jika tidak ada pengeluaran, isikan 0)`,
      type: 2
    },
    {
      expression: `(function(){ ${IS_B4_EXPR} if (!isB4) return false; let val = getValue('${dataKey}'); if (val === null || val === undefined || String(val).trim() === '') return false; let num = Number(String(val).replace(/[^0-9.-]/g, '')); return isNaN(num) || num < 0; })()`,
      errorMessage: `Pengeluaran ${labelName} tidak boleh bernilai negatif`,
      type: 2
    },
    {
      expression: `(function(){ ${IS_B4_EXPR} if (!isB4) return false; let val = getValue('${dataKey}'); if (val === null || val === undefined || String(val).trim() === '') return false; let num = Number(String(val).replace(/[^0-9.-]/g, '')); return num > ${maxReasonable}; })()`,
      errorMessage: `Pengeluaran ${labelName} melebihi Rp ${maxReasonable.toLocaleString('id-ID')} per orang, mohon pastikan kembali kebenaran datanya`,
      type: 1
    },
    ...extraRules
  ];
}

// R.27: p_akomodasi
setRules('p_akomodasi', makeCurrencyRulesB4('p_akomodasi', 'Akomodasi/Penginapan (Rincian 27)', 30000000, [
  {
    // Jika R.14 == '8' (Tidak menginap / langsung pulang), p_akomodasi > 0
    expression: `(function(){ ${IS_B4_EXPR} if (!isB4) return false; let ako = getValue('akomodasi_utama'); let akoVal = Array.isArray(ako) ? ako[0]?.value : (ako?.value || ako); if (akoVal != '8') return false; let val = Number(String(getValue('p_akomodasi') || 0).replace(/[^0-9]/g, '')); return val > 0; })()`,
    errorMessage: 'Pada Rincian 14 responden memilih Tidak menginap (kode 8), namun biaya Akomodasi (Rincian 27) terisi > Rp 0. Mohon pastikan kembali',
    type: 1
  },
  {
    // Jika R.14 in ['6', '7'] (Rumah dinas / Rumah teman/keluarga - bebas biaya), p_akomodasi > 0
    expression: `(function(){ ${IS_B4_EXPR} if (!isB4) return false; let ako = getValue('akomodasi_utama'); let akoVal = Array.isArray(ako) ? ako[0]?.value : (ako?.value || ako); if (akoVal != '6' && akoVal != '7') return false; let val = Number(String(getValue('p_akomodasi') || 0).replace(/[^0-9]/g, '')); return val > 0; })()`,
    errorMessage: 'Pada Rincian 14 responden menginap di Rumah Dinas/Teman/Keluarga (bebas biaya), mohon pastikan apakah biaya Akomodasi (Rincian 27) benar > Rp 0',
    type: 1
  },
  {
    // Jika R.14 in ['1','2','3','4','5'] (komersial berbayar), bukan paket wisata akomodasi, p_akomodasi == 0
    expression: `(function(){ ${IS_B4_EXPR} if (!isB4) return false; let ako = getValue('akomodasi_utama'); let akoVal = Array.isArray(ako) ? ako[0]?.value : (ako?.value || ako); if (!['1','2','3','4','5'].includes(String(akoVal))) return false; let pkt = getValue('jenis_paket'); let hasPktAko = Array.isArray(pkt) && pkt.some(x => (x?.value ?? x) == '2'); if (hasPktAko) return false; let val = getValue('p_akomodasi'); if (val === null || val === undefined || String(val).trim() === '') return false; let num = Number(String(val).replace(/[^0-9]/g, '')); return num === 0; })()`,
    errorMessage: 'Responden memilih akomodasi komersial berbayar (Rincian 14 kode 1-5) di luar paket wisata, mohon pastikan apakah biaya Akomodasi (Rincian 27) benar Rp 0',
    type: 1
  }
]), c => {
  c.required = true;
});

// R.28: p_mamin
setRules('p_mamin', makeCurrencyRulesB4('p_mamin', 'Makanan/Minuman (Rincian 28)', 15000000, [
  {
    // Jika tidak ambil paket makan dan p_mamin == 0
    expression: `(function(){ ${IS_B4_EXPR} if (!isB4) return false; let pkt = getValue('jenis_paket'); let hasPktMamin = Array.isArray(pkt) && pkt.some(x => (x?.value ?? x) == '4'); if (hasPktMamin) return false; let val = getValue('p_mamin'); if (val === null || val === undefined || String(val).trim() === '') return false; let num = Number(String(val).replace(/[^0-9]/g, '')); return num === 0; })()`,
    errorMessage: 'Pengeluaran Makanan/Minuman (Rincian 28) terisi Rp 0 di luar paket wisata, mohon pastikan apakah responden benar-benar tidak mengeluarkan biaya makan/minum (termasuk yang dibayarkan pihak lain)',
    type: 1
  }
]), c => {
  c.required = true;
});

// R.29.a - R.29.g: Transportasi sesuai pilihan pada R.15 (angkutan)
const b4TransportItems = [
  { key: 'angkutan_udara', code: '1', label: 'Angkutan udara (Rincian 29.a)', max: 30000000 },
  { key: 'angkutan_laut', code: '2', label: 'Angkutan laut (Rincian 29.b)', max: 15000000 },
  { key: 'angkutan_air', code: '3', label: 'Angkutan sungai, danau, dan penyeberangan (Rincian 29.c)', max: 10000000 },
  { key: 'angkutan_kereta', code: '4', label: 'Angkutan darat – kereta api/listrik (Rincian 29.d)', max: 15000000 },
  { key: 'angkutan_umum', code: '5', label: 'Angkutan darat – umum/online (Rincian 29.e)', max: 20000000 },
  { key: 'angkutan_pribadi', code: '6', label: 'Angkutan darat – pribadi (BBM & tol) (Rincian 29.f)', max: 20000000 },
  { key: 'angkutan_sewa', code: '7', label: 'Angkutan darat – sewa tanpa sopir (Rincian 29.g)', max: 25000000 }
];

b4TransportItems.forEach(({ key, code, label, max }) => {
  const enCond = `let ang = getValue('angkutan');\nArray.isArray(ang) ? ang.some(x => (x?.value ?? x) == '${code}') : (ang?.value ?? ang) == '${code}'`;
  const checkActive = `${IS_B4_EXPR} let ang = getValue('angkutan'); let hasAng = Array.isArray(ang) ? ang.some(x => (x?.value ?? x) == '${code}') : (ang?.value ?? ang) == '${code}'; if (!isB4 || !hasAng) return false;`;
  
  const extraTransportRules = [];
  // Untuk angkutan pribadi (6) dan sewa (7), jika dipilih tapi 0 rupiah di luar paket transportasi, beri konfirmasi
  if (code === '6' || code === '7') {
    extraTransportRules.push({
      expression: `(function(){ ${checkActive} let pkt = getValue('jenis_paket'); let hasPktTrans = Array.isArray(pkt) && pkt.some(x => ['1','3'].includes(String(x?.value ?? x))); if (hasPktTrans) return false; let val = getValue('${key}'); if (val === null || val === undefined || String(val).trim() === '') return false; let num = Number(String(val).replace(/[^0-9]/g, '')); return num === 0; })()`,
      errorMessage: `Moda ${label} dipilih pada Rincian 15 di luar paket wisata, mohon pastikan apakah pengeluaran benar Rp 0`,
      type: 1
    });
  }

  setRules(key, [
    {
      expression: `(function(){ ${checkActive} let val = getValue('${key}'); return val === null || val === undefined || String(val).trim() === ''; })()`,
      errorMessage: `Pengeluaran ${label} wajib diisi sesuai moda angkutan yang dipilih pada Rincian 15 (jika tidak ada biaya di luar paket, isikan 0)`,
      type: 2
    },
    {
      expression: `(function(){ ${checkActive} let val = getValue('${key}'); if (val === null || val === undefined || String(val).trim() === '') return false; let num = Number(String(val).replace(/[^0-9.-]/g, '')); return isNaN(num) || num < 0; })()`,
      errorMessage: `Pengeluaran ${label} tidak boleh bernilai negatif`,
      type: 2
    },
    {
      expression: `(function(){ ${checkActive} let val = getValue('${key}'); if (val === null || val === undefined || String(val).trim() === '') return false; let num = Number(String(val).replace(/[^0-9.-]/g, '')); return num > ${max}; })()`,
      errorMessage: `Pengeluaran ${label} melebihi Rp ${max.toLocaleString('id-ID')} per orang, mohon pastikan kembali kebenaran datanya`,
      type: 1
    },
    ...extraTransportRules
  ], c => {
    c.required = true;
    c.enableCondition = enCond;
    c.componentEnable = ['angkutan'];
  });
});

// R.29.h: angkutan_total (Variable type 4)
if (compMap['angkutan_total']) {
  const c = compMap['angkutan_total'];
  c.expression = "['angkutan_udara','angkutan_laut','angkutan_air','angkutan_kereta','angkutan_umum','angkutan_pribadi','angkutan_sewa'].reduce((acc, k) => acc + (Number(String(getValue(k)||0).replace(/[^0-9]/g, '')) || 0), 0)";
  c.componentVar = ['angkutan_udara', 'angkutan_laut', 'angkutan_air', 'angkutan_kereta', 'angkutan_umum', 'angkutan_pribadi', 'angkutan_sewa'];
  c.render = true;
  c.renderType = 1;
}

// R.30.a - R.30.e: Cenderamata
const b4SouvenirItems = [
  { key: 'kerajinan', label: 'Kerajinan dan produk seni (Rincian 30.a)', max: 20000000 },
  { key: 'mamin_khas', label: 'Makanan dan minuman khas (Rincian 30.b)', max: 15000000 },
  { key: 'pakaian', label: 'Pakaian, fesyen, dan tekstil (Rincian 30.c)', max: 20000000 },
  { key: 'kecantikan', label: 'Produk kecantikan dan perawatan berbahan lokal (Rincian 30.d)', max: 15000000 },
  { key: 'produk_khas', label: 'Produk khas lainnya (Rincian 30.e)', max: 15000000 }
];

b4SouvenirItems.forEach(({ key, label, max }) => {
  setRules(key, makeCurrencyRulesB4(key, label, max), c => {
    c.required = true;
  });
});

// R.30.f: total_cenderamatan (Variable type 4)
if (compMap['total_cenderamatan']) {
  const c = compMap['total_cenderamatan'];
  c.expression = "['kerajinan','mamin_khas','pakaian','kecantikan','produk_khas'].reduce((acc, k) => acc + (Number(String(getValue(k)||0).replace(/[^0-9]/g, '')) || 0), 0)";
  c.componentVar = ['kerajinan', 'mamin_khas', 'pakaian', 'kecantikan', 'produk_khas'];
  c.render = true;
  c.renderType = 1;
}

// R.31 - R.36: Pengeluaran lainnya
const b4OtherItems = [
  { key: 'p_belanja', label: 'Belanja Tidak untuk Dijual Kembali (Rincian 31)', max: 20000000, extra: [] },
  { key: 'p_hiburan', label: 'Hiburan/Rekreasi (Rincian 32)', max: 20000000, extra: [] },
  { key: 'p_olahraga', label: 'Olahraga (Rincian 33)', max: 15000000, extra: [] },
  { key: 'p_kesehatan', label: 'Kesehatan/Kecantikan (Rincian 34)', max: 15000000, extra: [] },
  {
    key: 'p_pemandu',
    label: 'Pemandu Wisata/Tour Guide (Rincian 35)',
    max: 10000000,
    extra: [
      {
        expression: `(function(){ ${IS_B4_EXPR} if (!isB4) return false; let pkt = getValue('jenis_paket'); let hasPktGuide = Array.isArray(pkt) && pkt.some(x => (x?.value ?? x) == '6'); if (!hasPktGuide) return false; let num = Number(String(getValue('p_pemandu') || 0).replace(/[^0-9]/g, '')); return num > 3000000; })()`,
        errorMessage: 'Paket wisata pada Rincian 17 sudah mencakup Pemandu Wisata, mohon pastikan apakah biaya Pemandu Wisata (Rincian 35) di luar paket benar > Rp 3.000.000',
        type: 1
      }
    ]
  },
  { key: 'p_lainnya', label: 'Biaya Lainnya (Rincian 36)', max: 20000000, extra: [] }
];

b4OtherItems.forEach(({ key, label, max, extra }) => {
  setRules(key, makeCurrencyRulesB4(key, label, max, extra), c => {
    c.required = true;
  });
});

// Total Pengeluaran Selama Perjalanan (total_pengeluaran - Variable type 4)
setRules('total_pengeluaran', [
  {
    expression: `(function(){ ${IS_B4_EXPR} if (!isB4) return false; let tot = ['harga_paket','p_akomodasi','p_mamin','angkutan_udara','angkutan_laut','angkutan_air','angkutan_kereta','angkutan_umum','angkutan_pribadi','angkutan_sewa','kerajinan','mamin_khas','pakaian','kecantikan','produk_khas','p_belanja','p_hiburan','p_olahraga','p_kesehatan','p_pemandu','p_lainnya'].reduce((acc, k) => acc + (Number(String(getValue(k)||0).replace(/[^0-9]/g, '')) || 0), 0); return tot === 0; })()`,
    errorMessage: 'Total Pengeluaran Selama Perjalanan bernilai Rp 0, mohon pastikan kembali apakah responden benar-benar tidak mengeluarkan biaya apapun selama perjalanan',
    type: 1
  }
], c => {
  c.expression = "'Rp ' + (['harga_paket','p_akomodasi','p_mamin','angkutan_udara','angkutan_laut','angkutan_air','angkutan_kereta','angkutan_umum','angkutan_pribadi','angkutan_sewa','kerajinan','mamin_khas','pakaian','kecantikan','produk_khas','p_belanja','p_hiburan','p_olahraga','p_kesehatan','p_pemandu','p_lainnya'].reduce((acc, k) => acc + (Number(String(getValue(k)||0).replace(/[^0-9]/g, '')) || 0), 0)).toLocaleString('id-ID')";
  c.componentVar = ['harga_paket', 'p_akomodasi', 'p_mamin', 'angkutan_udara', 'angkutan_laut', 'angkutan_air', 'angkutan_kereta', 'angkutan_umum', 'angkutan_pribadi', 'angkutan_sewa', 'kerajinan', 'mamin_khas', 'pakaian', 'kecantikan', 'produk_khas', 'p_belanja', 'p_hiburan', 'p_olahraga', 'p_kesehatan', 'p_pemandu', 'p_lainnya'];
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

function makeCurrencyRulesB4Event(dataKey, labelName, maxReasonable = 20000000, extraRules = []) {
  return [
    {
      expression: `(function(){ ${IS_B4_EVENT_EXPR} if (!isB4Event) return false; let val = getValue('${dataKey}'); return val === null || val === undefined || String(val).trim() === ''; })()`,
      errorMessage: `Pengeluaran ${labelName} wajib diisi (jika tidak ada pengeluaran, isikan 0)`,
      type: 2
    },
    {
      expression: `(function(){ ${IS_B4_EVENT_EXPR} if (!isB4Event) return false; let val = getValue('${dataKey}'); if (val === null || val === undefined || String(val).trim() === '') return false; let num = Number(String(val).replace(/[^0-9.-]/g, '')); return isNaN(num) || num < 0; })()`,
      errorMessage: `Pengeluaran ${labelName} tidak boleh bernilai negatif`,
      type: 2
    },
    {
      expression: `(function(){ ${IS_B4_EVENT_EXPR} if (!isB4Event) return false; let val = getValue('${dataKey}'); if (val === null || val === undefined || String(val).trim() === '') return false; let num = Number(String(val).replace(/[^0-9.-]/g, '')); return num > ${maxReasonable}; })()`,
      errorMessage: `Pengeluaran ${labelName} melebihi Rp ${maxReasonable.toLocaleString('id-ID')} per orang, mohon pastikan kembali kebenaran datanya`,
      type: 1
    },
    ...extraRules
  ];
}

// R.37: akomodasi_khusus (ditanyakan hanya jika R.13 == 2)
setRules('akomodasi_khusus', [
  {
    expression: `(function(){ ${IS_B4_EVENT_EXPR} if (!isB4Event) return false; let t13 = getValue('tambah_tinggal'); let v13 = Array.isArray(t13) ? t13[0]?.value : (t13?.value || t13); if (v13 != '2') return false; let val = getValue('akomodasi_khusus'); return val === null || val === undefined || String(val).trim() === ''; })()`,
    errorMessage: 'Pengeluaran Akomodasi/Penginapan tambahan khusus event Gandrung Sewu (Rincian 37) wajib diisi untuk responden yang menambah lama tinggal (R.13 = 2)',
    type: 2
  },
  {
    expression: `(function(){ ${IS_B4_EVENT_EXPR} if (!isB4Event) return false; let val = getValue('akomodasi_khusus'); if (val === null || val === undefined || String(val).trim() === '') return false; let num = Number(String(val).replace(/[^0-9.-]/g, '')); return isNaN(num) || num < 0; })()`,
    errorMessage: 'Pengeluaran Akomodasi/Penginapan tambahan (Rincian 37) tidak boleh bernilai negatif',
    type: 2
  },
  {
    expression: `(function(){ ${IS_B4_EVENT_EXPR} if (!isB4Event) return false; let val = getValue('akomodasi_khusus'); if (val === null || val === undefined || String(val).trim() === '') return false; let num = Number(String(val).replace(/[^0-9.-]/g, '')); return num > 25000000; })()`,
    errorMessage: 'Pengeluaran Akomodasi/Penginapan tambahan (Rincian 37) melebihi Rp 25.000.000 per orang, mohon pastikan kembali kebenaran datanya',
    type: 1
  },
  {
    // Jika menambah lama tinggal (R.13 = 2) dan menginap di hotel/homestay berbayar (R.14 kode 1-5), tapi biaya tambahan akomodasi == 0
    expression: `(function(){ ${IS_B4_EVENT_EXPR} if (!isB4Event) return false; let t13 = getValue('tambah_tinggal'); let v13 = Array.isArray(t13) ? t13[0]?.value : (t13?.value || t13); if (v13 != '2') return false; let ako = getValue('akomodasi_utama'); let akoVal = Array.isArray(ako) ? ako[0]?.value : (ako?.value || ako); if (!['1','2','3','4','5'].includes(String(akoVal))) return false; let val = getValue('akomodasi_khusus'); if (val === null || val === undefined || String(val).trim() === '') return false; let num = Number(String(val).replace(/[^0-9]/g, '')); return num === 0; })()`,
    errorMessage: 'Responden menambah hari tinggal (Rincian 13 kode 2) dan menggunakan akomodasi berbayar (Rincian 14 kode 1-5), mohon pastikan apakah biaya tambahan akomodasi (Rincian 37) benar Rp 0',
    type: 1
  }
], c => {
  c.required = true;
  c.enableCondition = "let t = getValue('tambah_tinggal');\n(Array.isArray(t) ? t[0]?.value : (t?.value || t)) == '2'";
  c.componentEnable = ['tambah_tinggal'];
});

// R.38: mamin_khusus
setRules('mamin_khusus', makeCurrencyRulesB4Event('mamin_khusus', 'Makanan/Minuman selama event Gandrung Sewu (Rincian 38)', 10000000, [
  {
    expression: `(function(){ ${IS_B4_EVENT_EXPR} if (!isB4Event) return false; let val = getValue('mamin_khusus'); if (val === null || val === undefined || String(val).trim() === '') return false; let num = Number(String(val).replace(/[^0-9]/g, '')); return num === 0; })()`,
    errorMessage: 'Pengeluaran Makanan/Minuman selama event (Rincian 38) terisi Rp 0, mohon pastikan apakah responden benar-benar tidak mengeluarkan biaya konsumsi selama menghadiri event',
    type: 1
  }
]), c => {
  c.required = true;
});

// R.39.a - R.39.d: Transportasi khusus event sesuai pilihan R.15 (kode 4, 5, 6, 7)
const b4EventTransportItems = [
  { key: 'kereta_event', code: '4', label: 'Angkutan darat – kereta api/listrik (Rincian 39.a)', max: 10000000 },
  { key: 'umum_event', code: '5', label: 'Angkutan darat – umum/online (Rincian 39.b)', max: 10000000 },
  { key: 'pribadi_event', code: '6', label: 'Angkutan darat – pribadi (BBM & tol) (Rincian 39.c)', max: 15000000 },
  { key: 'sewa_event', code: '7', label: 'Angkutan darat – sewa tanpa sopir (Rincian 39.d)', max: 15000000 }
];

b4EventTransportItems.forEach(({ key, code, label, max }) => {
  const enCond = `let ang = getValue('angkutan');\nArray.isArray(ang) ? ang.some(x => (x?.value ?? x) == '${code}') : (ang?.value ?? ang) == '${code}'`;
  const checkActive = `${IS_B4_EVENT_EXPR} let ang = getValue('angkutan'); let hasAng = Array.isArray(ang) ? ang.some(x => (x?.value ?? x) == '${code}') : (ang?.value ?? ang) == '${code}'; if (!isB4Event || !hasAng) return false;`;
  
  setRules(key, [
    {
      expression: `(function(){ ${checkActive} let val = getValue('${key}'); return val === null || val === undefined || String(val).trim() === ''; })()`,
      errorMessage: `Pengeluaran ${label} wajib diisi sesuai moda angkutan yang dipilih pada Rincian 15 (jika tidak ada biaya khusus event, isikan 0)`,
      type: 2
    },
    {
      expression: `(function(){ ${checkActive} let val = getValue('${key}'); if (val === null || val === undefined || String(val).trim() === '') return false; let num = Number(String(val).replace(/[^0-9.-]/g, '')); return isNaN(num) || num < 0; })()`,
      errorMessage: `Pengeluaran ${label} tidak boleh bernilai negatif`,
      type: 2
    },
    {
      expression: `(function(){ ${checkActive} let val = getValue('${key}'); if (val === null || val === undefined || String(val).trim() === '') return false; let num = Number(String(val).replace(/[^0-9.-]/g, '')); return num > ${max}; })()`,
      errorMessage: `Pengeluaran ${label} melebihi Rp ${max.toLocaleString('id-ID')} per orang, mohon pastikan kembali kebenaran datanya`,
      type: 1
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
  c.expression = "['kereta_event','umum_event','pribadi_event','sewa_event'].reduce((acc, k) => acc + (Number(String(getValue(k)||0).replace(/[^0-9]/g, '')) || 0), 0)";
  c.componentVar = ['kereta_event', 'umum_event', 'pribadi_event', 'sewa_event'];
  c.render = true;
  c.renderType = 1;
}

// R.40.a - R.40.e: Cenderamata khusus event
const b4EventSouvenirItems = [
  { key: 'kerajinan_event', label: 'Kerajinan dan produk seni di event (Rincian 40.a)', max: 15000000 },
  { key: 'mamin_event', label: 'Makanan dan minuman khas di event (Rincian 40.b)', max: 10000000 },
  { key: 'pakaian_event', label: 'Pakaian, fesyen, tekstil di event (Rincian 40.c)', max: 15000000 },
  { key: 'kecantikan_event', label: 'Produk kecantikan berbahan lokal di event (Rincian 40.d)', max: 10000000 },
  { key: 'khas_event', label: 'Produk khas lainnya di event (Rincian 40.e)', max: 10000000 }
];

b4EventSouvenirItems.forEach(({ key, label, max }) => {
  setRules(key, makeCurrencyRulesB4Event(key, label, max), c => {
    c.required = true;
  });
});

// R.40.f: total_cenderamata_event (Variable type 4)
if (compMap['total_cenderamata_event']) {
  const c = compMap['total_cenderamata_event'];
  c.expression = "['kerajinan_event','mamin_event','pakaian_event','kecantikan_event','khas_event'].reduce((acc, k) => acc + (Number(String(getValue(k)||0).replace(/[^0-9]/g, '')) || 0), 0)";
  c.componentVar = ['kerajinan_event', 'mamin_event', 'pakaian_event', 'kecantikan_event', 'khas_event'];
  c.render = true;
  c.renderType = 1;
}

// R.41 - R.44: Pengeluaran khusus event lainnya
const b4EventOtherItems = [
  { key: 'p_belanja_event', label: 'Belanja di event Gandrung Sewu (Rincian 41)', max: 15000000, extra: [] },
  {
    key: 'p_tiket_event',
    label: 'Tiket Masuk event Gandrung Sewu (Rincian 42)',
    max: 10000000,
    extra: [
      {
        // Jika peran utama tamu undangan / pengisi acara / penari (R.4 in 2,3,4,5) tapi mengisi tiket > 0
        expression: `(function(){ ${IS_B4_EVENT_EXPR} if (!isB4Event) return false; let peran = getValue('peran_utama'); let pVal = Array.isArray(peran) ? peran[0]?.value : (peran?.value || peran); if (!['2','3','4','5'].includes(String(pVal))) return false; let num = Number(String(getValue('p_tiket_event') || 0).replace(/[^0-9]/g, '')); return num > 0; })()`,
        errorMessage: 'Responden merupakan tamu undangan/pengisi acara/penari (Rincian 4), mohon pastikan apakah benar ada pembelian tiket masuk event Gandrung Sewu',
        type: 1
      }
    ]
  },
  { key: 'p_pemandu_event', label: 'Pemandu Wisata/Tour Guide untuk event (Rincian 43)', max: 10000000, extra: [] },
  { key: 'p_lainnya_event', label: 'Biaya Lainnya terkait event Gandrung Sewu (Rincian 44)', max: 15000000, extra: [] }
];

b4EventOtherItems.forEach(({ key, label, max, extra }) => {
  setRules(key, makeCurrencyRulesB4Event(key, label, max, extra), c => {
    c.required = true;
  });
});

// Total Pengeluaran Khusus Event (total_event - Variable type 4)
setRules('total_event', [
  {
    expression: `(function(){ ${IS_B4_EVENT_EXPR} if (!isB4Event) return false; let tot = ['harga_paket','akomodasi_khusus','mamin_khusus','kereta_event','umum_event','pribadi_event','sewa_event','kerajinan_event','mamin_event','pakaian_event','kecantikan_event','khas_event','p_belanja_event','p_tiket_event','p_pemandu_event','p_lainnya_event'].reduce((acc, k) => acc + (Number(String(getValue(k)||0).replace(/[^0-9]/g, '')) || 0), 0); return tot === 0; })()`,
    errorMessage: 'Total Pengeluaran Khusus Event Gandrung Sewu bernilai Rp 0, mohon pastikan kembali apakah responden benar-benar tidak mengeluarkan biaya apapun untuk event Gandrung Sewu',
    type: 1
  }
], c => {
  c.expression = "'Rp ' + (['harga_paket','akomodasi_khusus','mamin_khusus','kereta_event','umum_event','pribadi_event','sewa_event','kerajinan_event','mamin_event','pakaian_event','kecantikan_event','khas_event','p_belanja_event','p_tiket_event','p_pemandu_event','p_lainnya_event'].reduce((acc, k) => acc + (Number(String(getValue(k)||0).replace(/[^0-9]/g, '')) || 0), 0)).toLocaleString('id-ID')";
  c.componentVar = ['harga_paket', 'akomodasi_khusus', 'mamin_khusus', 'kereta_event', 'umum_event', 'pribadi_event', 'sewa_event', 'kerajinan_event', 'mamin_event', 'pakaian_event', 'kecantikan_event', 'khas_event', 'p_belanja_event', 'p_tiket_event', 'p_pemandu_event', 'p_lainnya_event'];
  c.render = true;
  c.renderType = 1;
});

// Simpan template.json
fs.writeFileSync(tmplPath, JSON.stringify(tmpl, null, 2), 'utf8');
console.log('template.json Bagian 4 & 4 (Lanjutan) berhasil diperbarui!');

// Update validation.json untuk seluruh testFunctions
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
  description: 'Aturan Validasi Kuesioner Survei Kunjungan Gandrung Sewu 2026',
  dataKey: tmpl.dataKey || 'gandrung_sewu_pengunjung',
  version: tmpl.validationVersion || '0.0.0',
  testFunctions
};

fs.writeFileSync(valPath, JSON.stringify(validationConfig, null, 2), 'utf8');
console.log(`validation.json berhasil diperbarui dengan ${testFunctions.length} komponen tervalidasi!`);
