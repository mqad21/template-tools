const fs = require('fs');

const dir = 'templates/ca1eaacf-e770-40ea-97ed-c92f46b42af1';
const valPath = dir + '/validation.json';
const valJson = fs.existsSync(valPath)
  ? JSON.parse(fs.readFileSync(valPath, 'utf8'))
  : { description: "Gandrung Sewu Validation", dataKey: "survei_kunjungan_gandrung_sewu_2026", version: "1.0.0", testFunctions: [] };
const rulesByVar = JSON.parse(fs.readFileSync('rulesByVar_extracted.json', 'utf8'));

// Mapping Excel var to template dataKey
const varMap = {
  'R1': 'nama',
  'R2': 'jk',
  'R3': 'usia',
  'R4': 'pendidikan',
  'R5': 'aktivitas_utama',
  'R6': 'pekerjaan_utama',
  'R6_kategori': 'kategori_pekerjaan',
  'R7': 'peran_utama',
  'R7_lainnya': 'peran_utama_lainnya',
  'R8': 'asal_negara',
  'R9': 'provinsi',
  'R10': 'kabupaten',
  'R11': 'pintu_masuk',
  'R12': 'tujuan_perjalanan',
  'R12_lainnya': 'tujuan_perjalanan_lainnya',
  'R13_total': 'total_kelompok',
  'R13_hadir': 'total_hadir',
  'R14': 'rencana_pp',
  'R15': 'malam_perjalanan',
  'R16': 'tambah_tinggal',
  'R16_hari': 'tambah_tinggal_hari',
  'R17': 'akomodasi_utama',
  'R17_lainnya': 'akomodasi_utama_lainnya',
  'R18': 'angkutan',
  'R19': 'beli_paket_perjalanan',
  'R20': 'jenis_paket',
  'R20_lainnya': 'jenis_paket_lainnya',
  'R21': 'harga_paket',
  'R22': 'motivasi_utama',
  'R22_lainnya': 'motivasi_utama_lainnya',
  'R23': 'sumber_informasi',
  'R23_lainnya': 'sumber_informasi_lainnya',
  'R24': 'kegiatan_perjalanan',
  'R25': 'kesan_kunjungan',
  'R26': 'alasan_kesan',
  'R27': 'ikut_kembali',
  'R28': 'niat_mengajak',
  'R29': 'berbagi_pengalaman',
  'R30': 'p_akomodasi',
  'R31': 'p_mamin',
  'R32a': 'angkutan_udara',
  'R32b': 'angkutan_laut',
  'R32c': 'angkutan_air',
  'R32d': 'angkutan_kereta',
  'R32e': 'angkutan_umum',
  'R32f': 'angkutan_pribadi',
  'R32g': 'angkutan_sewa',
  'R32h': 'angkutan_total',
  'R33': 'cenderamata_head',
  'R33a': 'kerajinan',
  'R33b': 'mamin_khas',
  'R33c': 'pakaian',
  'R33d': 'kecantikan',
  'R33e': 'produk_khas',
  'R33f': 'total_cenderamata',
  'R34': 'p_belanja',
  'R35': 'p_hiburan',
  'R36': 'p_olahraga',
  'R37': 'p_kesehatan',
  'R38': 'p_pemandu',
  'R39': 'p_lainnya',
  'R_TotalA': 'total_pengeluaran',
  'R40': 'akomodasi_khusus',
  'R41': 'mamin_khusus',
  'R42a': 'kereta_event',
  'R42b': 'umum_event',
  'R42c': 'pribadi_event',
  'R42d': 'sewa_event',
  'R42e': 'total_trans_event',
  'R43a': 'kerajinan_event',
  'R43b': 'mamin_event',
  'R43c': 'pakaian_event',
  'R43d': 'kecantikan_event',
  'R43e': 'khas_event',
  'R43f': 'total_cenderamata_event',
  'R44': 'p_belanja_event',
  'R45': 'p_tiket_event',
  'R46': 'p_pemandu_event',
  'R47': 'p_lainnya_event',
  'R_TotalB': 'total_event',
  'R48': 'saran',
  'R48_ya': 'saran_isi'
};

function bi(id, en) {
  const i = (id || '').trim();
  const e = (en || i).trim();
  return `<span data-id="${i}" data-en="${e}">${i}</span>`;
}

// Convert rule condition into JS code
function compileTest(vName, dKey, r) {
  const cond = r.errCond.trim();

  // Helper JS snippets
  const getVal = `let val = getValue('${dKey}');`;
  const isBlank = `(val === null || val === undefined || (typeof val === 'string' && val.trim() === '') || (Array.isArray(val) && (val.length === 0 || !val[0]?.value)))`;
  const isFilled = `(!${isBlank})`;

  // Single choice / array helper
  const singleVal = (k) => `(function(){ let x = getValue('${k}'); return Array.isArray(x) ? (x[0]?.value || '') : (x || ''); })()`;
  const multiHas = (k, code) => `(function(){ let x = getValue('${k}'); if (!Array.isArray(x)) return false; return x.some(it => String(it.value || it) === '${code}'); })()`;
  const multiCount = (k) => `(function(){ let x = getValue('${k}'); return Array.isArray(x) ? x.filter(it => it.value !== undefined ? it.value : it).length : 0; })()`;
  const isIndo = `(function(){ let x = getValue('asal_negara'); let v = Array.isArray(x) ? (x[0]?.value || x[0]?.label || '') : (x || ''); return String(v).toUpperCase() === 'ID' || String(v).toLowerCase().includes('indonesia'); })()`;
  const isBanyuwangi = `(function(){ let x = getValue('kabupaten'); let v = Array.isArray(x) ? (x[0]?.label || x[0]?.value || '') : (x || ''); return String(v).toLowerCase().includes('banyuwangi') || String(v) === '3510'; })()`;
  const isJatim = `(function(){ let x = getValue('provinsi'); let v = Array.isArray(x) ? (x[0]?.label || x[0]?.value || '') : (x || ''); return String(v).toLowerCase().includes('jawa timur') || String(v) === '35'; })()`;

  // 1. BLANK CHECKS
  if (cond.match(/^Jika\s+[A-Za-z0-9_]+\s+(is\s+)?blank$/i)) {
    return `(function(){ ${getVal} return ${isBlank}; })()`;
  }

  // 2. Numeric range checks on own variable
  if (cond === 'Jika R3<10 tahun') {
    return `(function(){ ${getVal} if (${isBlank}) return false; return Number(val) < 10; })()`;
  }
  if (cond === 'Jika R3>98') {
    return `(function(){ ${getVal} if (${isBlank}) return false; return Number(val) > 98; })()`;
  }
  if (cond === 'Jika R13_total<1') {
    return `(function(){ ${getVal} if (${isBlank}) return false; return Number(val) < 1; })()`;
  }
  if (cond === 'Jika R13_total>20') {
    return `(function(){ ${getVal} if (${isBlank}) return false; return Number(val) > 20; })()`;
  }
  if (cond === 'Jika R13_total>100') {
    return `(function(){ ${getVal} if (${isBlank}) return false; return Number(val) > 100; })()`;
  }
  if (cond === 'Jika R13_hadir<1') {
    return `(function(){ ${getVal} if (${isBlank}) return false; return Number(val) < 1; })()`;
  }
  if (cond === 'Jika R13_hadir > R13_total') {
    return `(function(){ let h = getValue('total_hadir'); let t = getValue('total_kelompok'); if (!h || !t) return false; return Number(h) > Number(t); })()`;
  }
  if (cond === 'Jika R15<1') {
    return `(function(){ ${getVal} if (${isBlank}) return false; return Number(val) < 1; })()`;
  }
  if (cond === 'Jika R15>364') {
    return `(function(){ ${getVal} if (${isBlank}) return false; return Number(val) > 364; })()`;
  }
  if (cond === 'Jika R15>7') {
    return `(function(){ ${getVal} if (${isBlank}) return false; return Number(val) > 7; })()`;
  }
  if (cond === 'Jika R16_hari<1') {
    return `(function(){ ${getVal} if (${isBlank}) return false; return Number(val) < 1; })()`;
  }
  if (cond === 'Jika R16_hari>30') {
    return `(function(){ ${getVal} if (${isBlank}) return false; return Number(val) > 30; })()`;
  }
  if (cond === 'Jika R16_hari>7') {
    return `(function(){ ${getVal} if (${isBlank}) return false; return Number(val) > 7; })()`;
  }
  if (cond === 'Jika panjang R26 < 5 karakter') {
    return `(function(){ ${getVal} if (${isBlank}) return false; return String(val).trim().length < 5; })()`;
  }
  if (cond === 'Jika R_TotalA = 0') {
    return `(function(){ ${getVal} let r12 = ${singleVal('tujuan_perjalanan')}; if (r12 != 1) return false; return val === 0 || val === '0'; })()`;
  }
  if (cond === 'Jika R_TotalB = 0') {
    return `(function(){ ${getVal} let r12 = ${singleVal('tujuan_perjalanan')}; if (r12 == 1) return false; return val === 0 || val === '0'; })()`;
  }

  // R6 & R6_kategori
  if (cond === 'Jika R5 = 1 dan R6 blank') {
    return `(function(){ ${getVal} let r5 = ${singleVal('aktivitas_utama')}; return r5 == 1 && ${isBlank}; })()`;
  }
  if (cond === 'Jika R5 != 1 dan R6 terisi') {
    return `(function(){ ${getVal} let r5 = ${singleVal('aktivitas_utama')}; return r5 != 1 && ${isFilled}; })()`;
  }
  if (cond === 'Jika R5 = 1 dan R6_kategori blank') {
    return `(function(){ ${getVal} let r5 = ${singleVal('aktivitas_utama')}; return r5 == 1 && ${isBlank}; })()`;
  }
  if (cond === 'Jika R5 != 1 dan R6_kategori terisi') {
    return `(function(){ ${getVal} let r5 = ${singleVal('aktivitas_utama')}; return r5 != 1 && ${isFilled}; })()`;
  }

  // R7_lainnya
  if (cond === 'Jika R7 = 8 dan R7_lainnya is blank') {
    return `(function(){ ${getVal} let r7 = ${singleVal('peran_utama')}; return r7 == 8 && ${isBlank}; })()`;
  }
  if (cond === 'Jika R7 != 8 dan R7_lainnya terisi') {
    return `(function(){ ${getVal} let r7 = ${singleVal('peran_utama')}; return r7 != 8 && ${isFilled}; })()`;
  }

  // R9, R10, R11 (Indonesia / Non-Indonesia)
  if (cond === 'Jika R8 = Indonesia dan R9 blank') {
    return `(function(){ ${getVal} return ${isIndo} && ${isBlank}; })()`;
  }
  if (cond === 'Jika R8 != Indonesia dan R9 terisi') {
    return `(function(){ ${getVal} return !${isIndo} && ${isFilled}; })()`;
  }
  if (cond === 'Jika R8 = Indonesia dan R10 blank') {
    return `(function(){ ${getVal} return ${isIndo} && ${isBlank}; })()`;
  }
  if (cond === 'Jika R8 != Indonesia dan R10 terisi') {
    return `(function(){ ${getVal} return !${isIndo} && ${isFilled}; })()`;
  }
  if (cond === 'Jika R8 != Indonesia dan R11 blank') {
    return `(function(){ ${getVal} return !${isIndo} && ${isBlank}; })()`;
  }
  if (cond === 'Jika R8 = Indonesia dan R11 terisi') {
    return `(function(){ ${getVal} return ${isIndo} && ${isFilled}; })()`;
  }

  // R12_lainnya
  if (cond === 'Jika R12 = 5 dan R12_lainnya is blank') {
    return `(function(){ ${getVal} let r12 = ${singleVal('tujuan_perjalanan')}; return r12 == 5 && ${isBlank}; })()`;
  }
  if (cond === 'Jika R12 != 5 dan R12_lainnya terisi') {
    return `(function(){ ${getVal} let r12 = ${singleVal('tujuan_perjalanan')}; return r12 != 5 && ${isFilled}; })()`;
  }

  // R14 checks
  if (cond.includes('Jika R14 = 1 & R8 != Indonesia')) {
    return `(function(){ let r14 = ${singleVal('rencana_pp')}; return r14 == 1 && !${isIndo}; })()`;
  }
  if (cond.includes('Jika R14 = 1 & R9 != Jawa Timur')) {
    return `(function(){ let r14 = ${singleVal('rencana_pp')}; return r14 == 1 && ${isIndo} && !${isJatim}; })()`;
  }

  // R15
  if (cond === 'Jika R14 = 1 dan R15 blank') {
    return `(function(){ ${getVal} let r14 = ${singleVal('rencana_pp')}; return r14 == 1 && ${isBlank}; })()`;
  }
  if (cond === 'Jika R14 = 2 dan R15 terisi') {
    return `(function(){ ${getVal} let r14 = ${singleVal('rencana_pp')}; return r14 == 2 && ${isFilled}; })()`;
  }

  // R16
  if (cond.includes('Jika (R8 != Indonesia ATAU R10 != Kabupaten Banyuwangi) DAN R12 != 1 dan R16 blank')) {
    return `(function(){ ${getVal} let r12 = ${singleVal('tujuan_perjalanan')}; if (r12 == 1) return false; let condLoc = (!${isIndo}) || (!${isBanyuwangi}); return condLoc && ${isBlank}; })()`;
  }
  if (cond.includes('Jika (R8 = Indonesia DAN R10 = Kabupaten Banyuwangi) dan R16 terisi')) {
    return `(function(){ ${getVal} let condLoc = ${isIndo} && ${isBanyuwangi}; return condLoc && ${isFilled}; })()`;
  }
  if (cond === 'Jika R12 = 1 dan R16 terisi') {
    return `(function(){ ${getVal} let r12 = ${singleVal('tujuan_perjalanan')}; return r12 == 1 && ${isFilled}; })()`;
  }

  // R16_hari
  if (cond === 'Jika R16 = 2 dan R16_hari blank') {
    return `(function(){ ${getVal} let r16 = ${singleVal('tambah_tinggal')}; return r16 == 2 && ${isBlank}; })()`;
  }
  if (cond === 'Jika R16 = 1 dan R16_hari terisi') {
    return `(function(){ ${getVal} let r16 = ${singleVal('tambah_tinggal')}; return r16 == 1 && ${isFilled}; })()`;
  }

  // R17
  if (cond === 'Jika R19 = 1 dan R20 mencakup kode 2 dan R17 = 8') {
    return `(function(){ let r17 = ${singleVal('akomodasi_utama')}; let r19 = ${singleVal('beli_paket_perjalanan')}; let has2 = ${multiHas('jenis_paket', '2')}; return r19 == 1 && has2 && r17 == 8; })()`;
  }
  if (cond === 'Jika R14 = 1 dan R17 != 8') {
    return `(function(){ let r14 = ${singleVal('rencana_pp')}; let r17 = ${singleVal('akomodasi_utama')}; return r14 == 1 && r17 && r17 != 8; })()`;
  }

  // R20, R20_lainnya, R21
  if (cond === 'Jika R19 = 1 dan R20 blank') {
    return `(function(){ ${getVal} let r19 = ${singleVal('beli_paket_perjalanan')}; return r19 == 1 && ${isBlank}; })()`;
  }
  if (cond === 'Jika R20 hanya satu pilihan') {
    return `(function(){ let r19 = ${singleVal('beli_paket_perjalanan')}; if (r19 != 1) return false; let cnt = ${multiCount('jenis_paket')}; return cnt === 1; })()`;
  }
  if (cond === 'Jika R19 = 2 dan R20 terisi') {
    return `(function(){ ${getVal} let r19 = ${singleVal('beli_paket_perjalanan')}; return r19 == 2 && ${isFilled}; })()`;
  }
  if (cond === 'Jika R20 mencakup kode 6 dan R20_lainnya is blank') {
    return `(function(){ ${getVal} let has6 = ${multiHas('jenis_paket', '6')}; return has6 && ${isBlank}; })()`;
  }
  if (cond === 'Jika R20 tidak mencakup kode 6 dan R20_lainnya terisi') {
    return `(function(){ ${getVal} let has6 = ${multiHas('jenis_paket', '6')}; return (!has6) && ${isFilled}; })()`;
  }
  if (cond === 'Jika R19 = 1 dan R21 blank') {
    return `(function(){ ${getVal} let r19 = ${singleVal('beli_paket_perjalanan')}; return r19 == 1 && ${isBlank}; })()`;
  }
  if (cond === 'Jika R21 < 100000 atau R21 > 100000000') {
    return `(function(){ ${getVal} if (${isBlank}) return false; let n = Number(val); return n < 100000 || n > 100000000; })()`;
  }
  if (cond === 'Jika R19 = 2 dan R21 terisi') {
    return `(function(){ ${getVal} let r19 = ${singleVal('beli_paket_perjalanan')}; return r19 == 2 && ${isFilled}; })()`;
  }

  // R22_lainnya
  if (cond === 'Jika R22 = 6 dan R22_lainnya is blank') {
    return `(function(){ ${getVal} let r22 = ${singleVal('motivasi_utama')}; return r22 == 6 && ${isBlank}; })()`;
  }
  if (cond === 'Jika R22 != 6 dan R22_lainnya terisi') {
    return `(function(){ ${getVal} let r22 = ${singleVal('motivasi_utama')}; return r22 != 6 && ${isFilled}; })()`;
  }

  // R23_lainnya
  if (cond === 'Jika R23 = 8 dan R23_lainnya is blank') {
    return `(function(){ ${getVal} let r23 = ${singleVal('sumber_informasi')}; return r23 == 8 && ${isBlank}; })()`;
  }
  if (cond === 'Jika R23 != 8 dan R23_lainnya terisi') {
    return `(function(){ ${getVal} let r23 = ${singleVal('sumber_informasi')}; return r23 != 8 && ${isFilled}; })()`;
  }

  // R24
  if (cond.includes('Jika R24 mencakup kode 14 dan jumlah pilihan > 1')) {
    return `(function(){ let has14 = ${multiHas('kegiatan_perjalanan', '14')}; let cnt = ${multiCount('kegiatan_perjalanan')}; return has14 && cnt > 1; })()`;
  }

  // R30
  if (cond === 'Jika R12 = 1 dan R30 blank') {
    return `(function(){ ${getVal} let r12 = ${singleVal('tujuan_perjalanan')}; return r12 == 1 && ${isBlank}; })()`;
  }
  if (cond === 'Jika R30 != 0 DAN (R30 < 25000 atau R30 > 50000000)') {
    return `(function(){ ${getVal} if (${isBlank}) return false; let n = Number(val); return n !== 0 && (n < 25000 || n > 50000000); })()`;
  }
  if (cond.includes('Jika R17 = 1/2/3/4/5 DAN R30 = 0')) {
    return `(function(){ let r17 = ${singleVal('akomodasi_utama')}; let r30 = getValue('p_akomodasi'); let r19 = ${singleVal('beli_paket_perjalanan')}; let hasPaketAkom = ${multiHas('jenis_paket', '2')}; if (['1','2','3','4','5'].includes(String(r17)) && (r30 === 0 || r30 === '0')) { return r19 == 2 || !hasPaketAkom; } return false; })()`;
  }
  if (cond === 'Jika R12 != 1 dan R30 terisi') {
    return `(function(){ ${getVal} let r12 = ${singleVal('tujuan_perjalanan')}; return r12 != 1 && ${isFilled}; })()`;
  }

  // R31
  if (cond === 'Jika R12 = 1 dan R31 blank') {
    return `(function(){ ${getVal} let r12 = ${singleVal('tujuan_perjalanan')}; return r12 == 1 && ${isBlank}; })()`;
  }
  if (cond === 'Jika R31 != 0 DAN (R31 < 5000 atau R31 > 50000000)') {
    return `(function(){ ${getVal} if (${isBlank}) return false; let n = Number(val); return n !== 0 && (n < 5000 || n > 50000000); })()`;
  }
  if (cond === 'Jika R31 = 0 DAN (R19 = 2 ATAU R20 tidak mencakup kode 3)') {
    return `(function(){ let r31 = getValue('p_mamin'); let r12 = ${singleVal('tujuan_perjalanan')}; if (r12 != 1) return false; if (r31 === 0 || r31 === '0') { let r19 = ${singleVal('beli_paket_perjalanan')}; let has3 = ${multiHas('jenis_paket', '3')}; return r19 == 2 || !has3; } return false; })()`;
  }
  if (cond === 'Jika R12 != 1 dan R31 terisi') {
    return `(function(){ ${getVal} let r12 = ${singleVal('tujuan_perjalanan')}; return r12 != 1 && ${isFilled}; })()`;
  }

  // R32a - R32g helper
  const transMap = { 'R32a': 1, 'R32b': 2, 'R32c': 3, 'R32d': 4, 'R32e': 5, 'R32f': 6, 'R32g': 7 };
  if (transMap[vName]) {
    const code = transMap[vName];
    if (cond.includes('blank')) {
      return `(function(){ ${getVal} let r12 = ${singleVal('tujuan_perjalanan')}; let hasCode = ${multiHas('angkutan', String(code))}; return r12 == 1 && hasCode && ${isBlank}; })()`;
    }
    if (cond.includes('tidak mencakup kode') && cond.includes('terisi')) {
      return `(function(){ ${getVal} let hasCode = ${multiHas('angkutan', String(code))}; return (!hasCode) && ${isFilled}; })()`;
    }
    if (cond.includes('R12 != 1') && cond.includes('terisi')) {
      return `(function(){ ${getVal} let r12 = ${singleVal('tujuan_perjalanan')}; return r12 != 1 && ${isFilled}; })()`;
    }
    if (cond.includes('!= 0 DAN')) {
      const match = cond.match(/< (\d+) atau [^>]+> (\d+)/);
      if (match) {
        const min = Number(match[1]), max = Number(match[2]);
        return `(function(){ ${getVal} if (${isBlank}) return false; let n = Number(val); return n !== 0 && (n < ${min} || n > ${max}); })()`;
      }
    }
    if (cond.includes('= 0 DAN')) {
      return `(function(){ ${getVal} let r12 = ${singleVal('tujuan_perjalanan')}; if (r12 != 1) return false; if (val === 0 || val === '0') { let r19 = ${singleVal('beli_paket_perjalanan')}; let has1 = ${multiHas('jenis_paket', '1')}; return r19 == 2 || !has1; } return false; })()`;
    }
  }

  // R33
  if (vName === 'R33') {
    if (cond.includes('terisi')) {
      return `(function(){ ${getVal} let r12 = ${singleVal('tujuan_perjalanan')}; return r12 != 1 && ${isFilled}; })()`;
    }
  }

  // R33a - R33e
  if (vName.startsWith('R33') && vName !== 'R33' && vName !== 'R33f') {
    if (cond.includes('blank')) {
      return `(function(){ ${getVal} let r12 = ${singleVal('tujuan_perjalanan')}; return r12 == 1 && ${isBlank}; })()`;
    }
    if (cond.includes('!= 0 DAN')) {
      return `(function(){ ${getVal} if (${isBlank}) return false; let n = Number(val); return n !== 0 && (n < 1000 || n > 5000000); })()`;
    }
    if (cond.includes('terisi')) {
      return `(function(){ ${getVal} let r12 = ${singleVal('tujuan_perjalanan')}; return r12 != 1 && ${isFilled}; })()`;
    }
  }

  // R34 - R39
  if (['R34', 'R35', 'R36', 'R37', 'R38', 'R39'].includes(vName)) {
    if (cond.includes('blank')) {
      return `(function(){ ${getVal} let r12 = ${singleVal('tujuan_perjalanan')}; return r12 == 1 && ${isBlank}; })()`;
    }
    if (cond.includes('terisi')) {
      return `(function(){ ${getVal} let r12 = ${singleVal('tujuan_perjalanan')}; return r12 != 1 && ${isFilled}; })()`;
    }
    if (cond.includes('!= 0 DAN') || cond.includes('> 50000000')) {
      const match = cond.match(/< (\d+) atau [^>]+> (\d+)/);
      if (match) {
        const min = Number(match[1]), max = Number(match[2]);
        return `(function(){ ${getVal} if (${isBlank}) return false; let n = Number(val); return n !== 0 && (n < ${min} || n > ${max}); })()`;
      }
      if (cond.includes('> 50000000')) {
        return `(function(){ ${getVal} if (${isBlank}) return false; return Number(val) > 50000000; })()`;
      }
    }
  }

  // R40 (Akomodasi event)
  if (vName === 'R40') {
    if (cond.includes('blank')) {
      return `(function(){ ${getVal} let r12 = ${singleVal('tujuan_perjalanan')}; let r16 = ${singleVal('tambah_tinggal')}; return r12 != 1 && r16 == 2 && ${isBlank}; })()`;
    }
    if (cond.includes('!= 0 DAN')) {
      return `(function(){ ${getVal} if (${isBlank}) return false; let n = Number(val); return n !== 0 && (n < 25000 || n > 50000000); })()`;
    }
    if (cond.includes('terisi')) {
      return `(function(){ ${getVal} let r12 = ${singleVal('tujuan_perjalanan')}; let r16 = ${singleVal('tambah_tinggal')}; return (r12 == 1 || r16 != 2) && ${isFilled}; })()`;
    }
    if (cond.includes('R17 = 1/2/3/4/5') || cond.includes('akomodasi berbayar')) {
      return `(function(){ let r17 = ${singleVal('akomodasi_utama')}; let r40 = getValue('akomodasi_khusus'); let r19 = ${singleVal('beli_paket_perjalanan')}; let hasPaketAkom = ${multiHas('jenis_paket', '2')}; if (['1','2','3','4','5'].includes(String(r17)) && (r40 === 0 || r40 === '0')) { return r19 == 2 || !hasPaketAkom; } return false; })()`;
    }
  }

  // R41 (Mamin event)
  if (vName === 'R41') {
    if (cond.includes('blank')) {
      return `(function(){ ${getVal} let r12 = ${singleVal('tujuan_perjalanan')}; return r12 != 1 && ${isBlank}; })()`;
    }
    if (cond.includes('!= 0 DAN')) {
      return `(function(){ ${getVal} if (${isBlank}) return false; let n = Number(val); return n !== 0 && (n < 5000 || n > 50000000); })()`;
    }
    if (cond.includes('= 0 DAN')) {
      return `(function(){ let r41 = getValue('mamin_khusus'); let r12 = ${singleVal('tujuan_perjalanan')}; if (r12 == 1) return false; if (r41 === 0 || r41 === '0') { let r19 = ${singleVal('beli_paket_perjalanan')}; let has3 = ${multiHas('jenis_paket', '3')}; return r19 == 2 || !has3; } return false; })()`;
    }
    if (cond.includes('terisi')) {
      return `(function(){ ${getVal} let r12 = ${singleVal('tujuan_perjalanan')}; return r12 == 1 && ${isFilled}; })()`;
    }
  }

  // R42a - R42d (Transport event: 42a:4, 42b:5, 42c:6, 42d:7)
  const eventTransMap = { 'R42a': 4, 'R42b': 5, 'R42c': 6, 'R42d': 7 };
  if (eventTransMap[vName]) {
    const code = eventTransMap[vName];
    if (cond.includes('blank')) {
      return `(function(){ ${getVal} let r12 = ${singleVal('tujuan_perjalanan')}; let hasCode = ${multiHas('angkutan', String(code))}; return r12 != 1 && hasCode && ${isBlank}; })()`;
    }
    if (cond.includes('tidak mencakup kode') && cond.includes('terisi')) {
      return `(function(){ ${getVal} let hasCode = ${multiHas('angkutan', String(code))}; return (!hasCode) && ${isFilled}; })()`;
    }
    if (cond.includes('R12 = 1') && cond.includes('terisi')) {
      return `(function(){ ${getVal} let r12 = ${singleVal('tujuan_perjalanan')}; return r12 == 1 && ${isFilled}; })()`;
    }
    if (cond.includes('!= 0 DAN')) {
      const match = cond.match(/< (\d+) atau [^>]+> (\d+)/);
      if (match) {
        const min = Number(match[1]), max = Number(match[2]);
        return `(function(){ ${getVal} if (${isBlank}) return false; let n = Number(val); return n !== 0 && (n < ${min} || n > ${max}); })()`;
      }
    }
    if (cond.includes('= 0 DAN')) {
      return `(function(){ ${getVal} let r12 = ${singleVal('tujuan_perjalanan')}; if (r12 == 1) return false; if (val === 0 || val === '0') { let r19 = ${singleVal('beli_paket_perjalanan')}; let has1 = ${multiHas('jenis_paket', '1')}; return r19 == 2 || !has1; } return false; })()`;
    }
  }

  // R43a - R43e (Cenderamata event)
  if (vName.startsWith('R43') && vName !== 'R43' && vName !== 'R43f') {
    if (cond.includes('blank')) {
      return `(function(){ ${getVal} let r12 = ${singleVal('tujuan_perjalanan')}; return r12 != 1 && ${isBlank}; })()`;
    }
    if (cond.includes('!= 0 DAN')) {
      return `(function(){ ${getVal} if (${isBlank}) return false; let n = Number(val); return n !== 0 && (n < 1000 || n > 5000000); })()`;
    }
    if (cond.includes('terisi')) {
      return `(function(){ ${getVal} let r12 = ${singleVal('tujuan_perjalanan')}; return r12 == 1 && ${isFilled}; })()`;
    }
  }

  // R44 - R47 (Event expenses)
  if (['R44', 'R45', 'R46', 'R47'].includes(vName)) {
    if (cond.includes('blank')) {
      return `(function(){ ${getVal} let r12 = ${singleVal('tujuan_perjalanan')}; return r12 != 1 && ${isBlank}; })()`;
    }
    if (cond.includes('terisi')) {
      return `(function(){ ${getVal} let r12 = ${singleVal('tujuan_perjalanan')}; return r12 == 1 && ${isFilled}; })()`;
    }
    if (cond.includes('!= 0 DAN') || cond.includes('> 50000000')) {
      const match = cond.match(/< (\d+) atau [^>]+> (\d+)/);
      if (match) {
        const min = Number(match[1]), max = Number(match[2]);
        return `(function(){ ${getVal} if (${isBlank}) return false; let n = Number(val); return n !== 0 && (n < ${min} || n > ${max}); })()`;
      }
      if (cond.includes('> 50000000')) {
        return `(function(){ ${getVal} if (${isBlank}) return false; return Number(val) > 50000000; })()`;
      }
    }
  }

  // R48 & R48_ya
  if (cond === 'Jika R48 blank') {
    return `(function(){ ${getVal} return ${isBlank}; })()`;
  }
  if (cond === 'Jika R48 = 2 dan R48_ya is blank') {
    return `(function(){ ${getVal} let r48 = ${singleVal('saran')}; return r48 == 2 && ${isBlank}; })()`;
  }
  if (cond === 'Jika R48 = 1 dan R48_ya terisi') {
    return `(function(){ ${getVal} let r48 = ${singleVal('saran')}; return r48 == 1 && ${isFilled}; })()`;
  }

  // Default fallback for any remaining condition
  console.warn(`Unmatched condition for [${vName}]: "${cond}"`);
  return `(function(){ ${getVal} return false; })()`;
}

// Build validation functions list
const testFunctions = [];
let totalRulesCompiled = 0;

for (let vName in rulesByVar) {
  if (vName === 'website') continue;
  const dKey = varMap[vName];
  if (!dKey) {
    console.warn('Unknown variable name:', vName);
    continue;
  }

  const varRules = rulesByVar[vName];
  const validations = [];

  varRules.forEach(r => {
    const testCode = compileTest(vName, dKey, r);
    const msg = bi(r.errMsgI, r.errMsgE);
    validations.push({
      test: testCode,
      message: msg,
      type: r.errType,
      errorMessage: msg
    });
    totalRulesCompiled++;
  });

  testFunctions.push({
    dataKey: dKey,
    componentValidation: [dKey],
    validations: validations
  });
}

console.log('Total testFunctions:', testFunctions.length);
console.log('Total rules compiled:', totalRulesCompiled);

valJson.testFunctions = testFunctions;
fs.writeFileSync(valPath, JSON.stringify(valJson, null, 2));
console.log('Saved validation.json successfully!');
