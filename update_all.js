const fs = require('fs');
const xlsx = require('xlsx');

const dir = 'templates/ca1eaacf-e770-40ea-97ed-c92f46b42af1';
const tplPath = dir + '/template.json';
const valPath = dir + '/validation.json';
const fIndo = dir + '/Metadata dan Rule Validasi Pengunjung Gandrung Sewu FINAL REV 4.xlsx';
const fEng = dir + '/[ENGLISH] Metadata dan Rule Validasi Pengunjung Gandrung Sewu FINAL REV2.xlsx';

const wbI = xlsx.readFile(fIndo);
const wbE = xlsx.readFile(fEng);
const rowsI = xlsx.utils.sheet_to_json(wbI.Sheets[wbI.SheetNames[0]], { header: 1 });
const rowsE = xlsx.utils.sheet_to_json(wbE.Sheets[wbE.SheetNames[0]], { header: 1 });

// Helper to format localized spans
function bi(id, en) {
  const i = (id || '').trim();
  const e = (en || i).trim();
  return `<span data-id="${i}" data-en="${e}">${i}</span>`;
}

function biQ(no, id, en) {
  const i = (id || '').trim();
  const e = (en || i).trim();
  return `<span class="q-num">${no}</span> - <span data-id="${i}" data-en="${e}">${i}</span>`;
}

// 1. EXTRACT ALL RULES FROM EXCEL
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
  'R32': 'angkutan_header',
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
  'R42': 'transport_event_head',
  'R42a': 'kereta_event',
  'R42b': 'umum_event',
  'R42c': 'pribadi_event',
  'R42d': 'sewa_event',
  'R42e': 'total_trans_event',
  'R43': 'cenderamata_event_head',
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
  'R48_ya': 'saran_isi',
  'R49': 'no_hp',
  'R_Catatan': 'catatan'
};

const rulesByVar = {};
let currentVar = '';
for (let i = 3; i < rowsI.length; i++) {
  const rI = rowsI[i] || [];
  const rE = rowsE[i] || [];
  if (rI[3]) currentVar = String(rI[3]).trim();
  const vName = currentVar;
  if (!vName || vName === 'website') continue;

  const errCond = rI[18] ? String(rI[18]).trim() : '';
  if (!errCond) continue;

  if (!rulesByVar[vName]) rulesByVar[vName] = [];
  rulesByVar[vName].push({
    vName,
    errNo: rI[17],
    errCond,
    errMsgI: rI[19] ? String(rI[19]).trim() : '',
    errMsgE: rE[19] ? String(rE[19]).trim() : '',
    errType: (rI[20] && String(rI[20]).trim().toLowerCase() === 'warning') ? 1 : 2
  });
}

// Function to compile test code from condition
function compileTest(vName, dKey, r) {
  const cond = r.errCond.trim();

  const getVal = `let val = getValue('${dKey}');`;
  const isBlank = `(val === null || val === undefined || (typeof val === 'string' && val.trim() === '') || (Array.isArray(val) && (val.length === 0 || !val[0]?.value)))`;
  const isFilled = `(!${isBlank})`;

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

  // 2. Numeric range checks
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

  // R9, R10, R11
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

  // R14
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

  // R32a - R32g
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

  console.warn(`Unmatched condition for [${vName}]: "${cond}"`);
  return `(function(){ ${getVal} return false; })()`;
}

// 2. BUILD VALIDATION.JSON testFunctions & map of validations by dataKey
const testFunctions = [];
const compValidationsByDataKey = {};
let totalRulesCompiled = 0;

for (let vName in rulesByVar) {
  const dKey = varMap[vName];
  if (!dKey) {
    console.warn('Unknown variable name in rules:', vName);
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

  compValidationsByDataKey[dKey] = validations;

  testFunctions.push({
    dataKey: dKey,
    componentValidation: [dKey],
    validations: validations
  });
}

console.log('Total testFunctions:', testFunctions.length);
console.log('Total rules compiled:', totalRulesCompiled);

// Write validation.json
const valJson = fs.existsSync(valPath)
  ? JSON.parse(fs.readFileSync(valPath, 'utf8'))
  : { description: "Gandrung Sewu Validation", dataKey: "survei_kunjungan_gandrung_sewu_2026", version: "1.0.0", testFunctions: [] };
valJson.testFunctions = testFunctions;
fs.writeFileSync(valPath, JSON.stringify(valJson, null, 2));
console.log('Saved validation.json successfully!');

// 3. UPDATE TEMPLATE.JSON
const tpl = JSON.parse(fs.readFileSync(tplPath, 'utf8'));

// Helper dictionary for setting min, max, minLength, maxLength, required
const metaConstraints = {
  nama: { required: true },
  jk: { required: true },
  usia: { min: 0, max: 98, maxLength: 2, required: true },
  pendidikan: { required: true },
  aktivitas_utama: { required: true },
  pekerjaan_utama: { required: true },
  kategori_pekerjaan: { required: true },
  peran_utama: { required: true },
  peran_utama_lainnya: { required: true },
  asal_negara: { required: true },
  provinsi: { required: true },
  kabupaten: { required: true },
  pintu_masuk: { required: true },
  tujuan_perjalanan: { required: true },
  tujuan_perjalanan_lainnya: { required: true },
  total_kelompok: { min: 1, max: 100, maxLength: 3, required: true },
  total_hadir: { min: 1, max: 100, maxLength: 3, required: true },
  rencana_pp: { required: true },
  malam_perjalanan: { min: 1, max: 364, maxLength: 3, required: true },
  tambah_tinggal: { required: true },
  tambah_tinggal_hari: { min: 1, max: 30, maxLength: 2, required: true },
  akomodasi_utama: { required: true },
  akomodasi_utama_lainnya: { required: true },
  angkutan: { required: true },
  beli_paket_perjalanan: { required: true },
  jenis_paket: { required: true },
  jenis_paket_lainnya: { required: true },
  harga_paket: { min: 100000, max: 100000000, maxLength: 9, required: true },
  motivasi_utama: { required: true },
  motivasi_utama_lainnya: { required: true },
  sumber_informasi: { required: true },
  sumber_informasi_lainnya: { required: true },
  kegiatan_perjalanan: { required: true },
  kesan_kunjungan: { required: true },
  alasan_kesan: { minLength: 5, maxLength: 100, required: true },
  ikut_kembali: { required: true },
  niat_mengajak: { required: true },
  berbagi_pengalaman: { required: true },
  p_akomodasi: { min: 0, max: 50000000, maxLength: 8, required: true },
  p_mamin: { min: 0, max: 50000000, maxLength: 8, required: true },
  angkutan_udara: { min: 0, max: 25000000, maxLength: 8, required: true },
  angkutan_laut: { min: 0, max: 15000000, maxLength: 8, required: true },
  angkutan_air: { min: 0, max: 10000000, maxLength: 8, required: true },
  angkutan_kereta: { min: 0, max: 5000000, maxLength: 8, required: true },
  angkutan_umum: { min: 0, max: 4000000, maxLength: 8, required: true },
  angkutan_pribadi: { min: 0, max: 10000000, maxLength: 8, required: true },
  angkutan_sewa: { min: 0, max: 10000000, maxLength: 8, required: true },
  angkutan_total: { maxLength: 9, required: false },
  kerajinan: { min: 0, max: 5000000, maxLength: 7, required: true },
  mamin_khas: { min: 0, max: 5000000, maxLength: 7, required: true },
  pakaian: { min: 0, max: 5000000, maxLength: 7, required: true },
  kecantikan: { min: 0, max: 5000000, maxLength: 7, required: true },
  produk_khas: { min: 0, max: 5000000, maxLength: 7, required: true },
  total_cenderamata: { maxLength: 9, required: false },
  p_belanja: { min: 0, max: 4000000, maxLength: 7, required: true },
  p_hiburan: { min: 0, max: 5000000, maxLength: 7, required: true },
  p_olahraga: { min: 0, max: 100000000, maxLength: 9, required: true },
  p_kesehatan: { min: 0, max: 100000000, maxLength: 9, required: true },
  p_pemandu: { min: 0, max: 5000000, maxLength: 7, required: true },
  p_lainnya: { min: 0, max: 50000000, maxLength: 8, required: true },
  total_pengeluaran: { maxLength: 9, required: false },
  akomodasi_khusus: { min: 0, max: 50000000, maxLength: 8, required: true },
  mamin_khusus: { min: 0, max: 50000000, maxLength: 8, required: true },
  kereta_event: { min: 0, max: 5000000, maxLength: 8, required: true },
  umum_event: { min: 0, max: 4000000, maxLength: 8, required: true },
  pribadi_event: { min: 0, max: 10000000, maxLength: 8, required: true },
  sewa_event: { min: 0, max: 10000000, maxLength: 8, required: true },
  total_trans_event: { maxLength: 9, required: false },
  kerajinan_event: { min: 0, max: 5000000, maxLength: 7, required: true },
  mamin_event: { min: 0, max: 5000000, maxLength: 7, required: true },
  pakaian_event: { min: 0, max: 5000000, maxLength: 7, required: true },
  kecantikan_event: { min: 0, max: 5000000, maxLength: 7, required: true },
  khas_event: { min: 0, max: 5000000, maxLength: 7, required: true },
  total_cenderamata_event: { maxLength: 9, required: false },
  p_belanja_event: { min: 0, max: 4000000, maxLength: 7, required: true },
  p_tiket_event: { min: 0, max: 5000000, maxLength: 7, required: true },
  p_pemandu_event: { min: 0, max: 5000000, maxLength: 7, required: true },
  p_lainnya_event: { min: 0, max: 50000000, maxLength: 8, required: true },
  total_event: { maxLength: 9, required: false },
  saran: { required: true },
  saran_isi: { required: true },
  no_hp: { required: false },
  catatan: { required: false }
};

// SECTION 1 RECONSTRUCTION
const sec1 = tpl.components[0][1];
const c1Arr = sec1.components[0];
const c1Map = {};
c1Arr.forEach(c => { c1Map[c.dataKey] = c; });

// Update existing items in Section 1
c1Map['nama'].label = biQ('1', 'Nama', 'Name');
c1Map['jk'].label = biQ('2', 'Jenis Kelamin', 'Sex');
c1Map['jk'].options = [
  { label: bi('(1) Laki-laki', '(1) Male'), value: '1', open: false, description: '' },
  { label: bi('(2) Perempuan', '(2) Female'), value: '2', open: false, description: '' }
];
c1Map['usia'].label = biQ('3', 'Usia (Berdasarkan ulang tahun terakhir)', 'Age (As of your last birthday)');

// New R4
const compPendidikan = {
  dataKey: 'pendidikan',
  label: biQ('4', 'Jenjang Pendidikan Tertinggi yang ditamatkan (Berdasarkan ijazah pendidikan terakhir)', 'Highest Level of Education Completed (Based on your highest educational certificate)'),
  type: 26,
  required: true,
  options: [
    { label: bi('(1) Tidak/belum Sekolah/ Tidak Tamat SD/MI', '(1) No formal education / Primary school incomplete'), value: '1', open: false, description: '' },
    { label: bi('(2) SD/MI', '(2) Primary school / Islamic primary school'), value: '2', open: false, description: '' },
    { label: bi('(3) SMP/MTs', '(3) Junior high school / Islamic junior high school'), value: '3', open: false, description: '' },
    { label: bi('(4) SMA/MA/SMK', '(4) Senior high school / Vocational high school'), value: '4', open: false, description: '' },
    { label: bi('(5) D1/D2/D3', '(5) Diploma (D1/D2/D3)'), value: '5', open: false, description: '' },
    { label: bi('(6) D4/S1', '(6) Bachelor\'s degree (D4/S1)'), value: '6', open: false, description: '' },
    { label: bi('(7) S2/S3', '(7) Master\'s / Doctorate (S2/S3)'), value: '7', open: false, description: '' }
  ]
};

// New R5
const compAktivitas = {
  dataKey: 'aktivitas_utama',
  label: biQ('5', 'Apa aktivitas utama Anda? (pilih salah satu yang utama)', 'What is your main activity? (select one)'),
  type: 26,
  required: true,
  options: [
    { label: bi('(1) Bekerja', '(1) Working / Employed'), value: '1', open: false, description: '' },
    { label: bi('(2) Mengurus Rumah Tangga', '(2) Housekeeping / Homemaker'), value: '2', open: false, description: '' },
    { label: bi('(3) Pelajar/Mahasiswa', '(3) Student'), value: '3', open: false, description: '' },
    { label: bi('(4) Pensiunan', '(4) Retired'), value: '4', open: false, description: '' },
    { label: bi('(5) Tidak Bekerja', '(5) Unemployed / Not working'), value: '5', open: false, description: '' }
  ]
};

// New R6
const compPekerjaan = {
  dataKey: 'pekerjaan_utama',
  label: biQ('6', 'Apa pekerjaan utama/jabatan Anda?', 'What is your main occupation/job position?'),
  description: bi(
    'Contoh kasus untuk ASN:\n- Manajer, yaitu Deputi, Direktur\n- Profesional, yaitu Dosen, Guru, Statistisi\n- Teknisi, yaitu Pengawas perbatasan, Petugas pemeriksa paspor, Petugas imigrasi, Petugas bea cukai',
    'Examples for civil servants:\n- Manager, e.g. deputy or director\n- Professional, e.g. lecturer, teacher, statistician\n- Technician, e.g. border inspector, passport examiner, immigration officer, customs officer'
  ),
  type: 25,
  required: true,
  enableCondition: "getValue('aktivitas_utama') == 1"
};

// New R6_kategori
const compKategoriPekerjaan = {
  dataKey: 'kategori_pekerjaan',
  label: biQ('6.a', 'Kategori Pekerjaan Utama (otomatis muncul sesuai digit pertama isian responden)', 'Main Occupation Category (automatically displayed based on the first digit of the respondent’s entry)'),
  type: 26,
  required: true,
  enableCondition: "getValue('aktivitas_utama') == 1",
  options: [
    { label: bi('(0) TNI dan Polri', '(0) Armed Forces and Police'), value: '10', open: false, description: '' },
    { label: bi('(1) Pimpinan / Manajer', '(1) Managers / Executives'), value: '1', open: false, description: '' },
    { label: bi('(2) Tenaga Profesional', '(2) Professionals'), value: '2', open: false, description: '' },
    { label: bi('(3) Teknisi / Asisten Profesional', '(3) Technicians and Associate Professionals'), value: '3', open: false, description: '' },
    { label: bi('(4) Staf Administrasi / Tata Usaha', '(4) Clerical Support Workers'), value: '4', open: false, description: '' },
    { label: bi('(5) Pekerja Jasa dan Penjualan', '(5) Service and Sales Workers'), value: '5', open: false, description: '' },
    { label: bi('(6) Pekerja Pertanian, Perkebunan, Kehutanan, dan Perikanan', '(6) Skilled Agricultural, Forestry and Fishery Workers'), value: '6', open: false, description: '' },
    { label: bi('(7) Pekerja Produksi / Kerajinan', '(7) Craft and Related Trades Workers'), value: '7', open: false, description: '' },
    { label: bi('(8) Operator Mesin / Pengemudi', '(8) Plant and Machine Operators and Assemblers'), value: '8', open: false, description: '' },
    { label: bi('(9) Buruh / Pekerja Kasar', '(9) Elementary Occupations'), value: '9', open: false, description: '' }
  ]
};

// R7
c1Map['peran_utama'].label = biQ('7', 'Apa peran utama Anda dalam Gandrung Sewu? (pilih salah satu yang utama)', 'What is your main role at Gandrung Sewu? (select one)');
c1Map['peran_utama'].options = [
  { label: bi('(1) Pengunjung umum', '(1) General visitor'), value: '1', open: false, description: '' },
  { label: bi('(2) Pengunjung khusus (tamu undangan)', '(2) Special visitor (invited guest)'), value: '2', open: false, description: '' },
  { label: bi('(3) Penari Gandrung', '(3) Gandrung dancer'), value: '3', open: false, description: '' },
  { label: bi('(4) Pengisi acara lain (contoh: keroncong, band, dll)', '(4) Other performer (e.g. kroncong, band, etc.)'), value: '4', open: false, description: '' },
  { label: bi('(5) Pendamping penari/pendamping pengisi acara lain', '(5) Companion of dancer / performer'), value: '5', open: false, description: '' },
  { label: bi('(6) Panitia atau kru (termasuk relawan)', '(6) Committee or crew member (including volunteers)'), value: '6', open: false, description: '' },
  { label: bi('(7) Pemilik atau pekerja tenant', '(7) Tenant owner or worker'), value: '7', open: false, description: '' },
  { label: bi('(8) Lainnya, sebutkan ………….', '(8) Other, specify...'), value: '8', open: false, description: '' }
];

// New R7_lainnya
const compPeranLainnya = {
  dataKey: 'peran_utama_lainnya',
  label: biQ('7.a', 'Sebutkan peran utama lainnya', 'Specify other main role'),
  type: 25,
  required: true,
  enableCondition: "getValue('peran_utama') == 8"
};

// R8 - R11
c1Map['asal_negara'].label = biQ('8', 'Asal Negara', 'Country of Origin');
c1Map['provinsi'].label = biQ('9', 'Provinsi tempat tinggal (ditanyakan hanya jika R.8 = Indonesia)', 'Province of residence (Ask only if Q8 = Indonesia)');
c1Map['kabupaten'].label = biQ('10', 'Kabupaten/Kota tempat tinggal:', 'Regency/City of residence:');
c1Map['pintu_masuk'].label = biQ('11', 'Pintu masuk kedatangan di Indonesia (ditanyakan hanya jika R.8 != Indonesia)', 'Port of entry to Indonesia (Ask only if Q8 != Indonesia)');

// Build new section 1 array
sec1.components[0] = [
  c1Map['bagian1_head'],
  c1Map['nama'],
  c1Map['jk'],
  c1Map['usia'],
  compPendidikan,
  compAktivitas,
  compPekerjaan,
  compKategoriPekerjaan,
  c1Map['peran_utama'],
  compPeranLainnya,
  c1Map['asal_negara'],
  c1Map['provinsi'],
  c1Map['kabupaten'],
  c1Map['pintu_masuk'],
  c1Map['css_karakteriksti']
];

// SECTION 2 (bagian2)
const sec2 = tpl.components[0][2];
const c2Arr = sec2.components[0];
const c2Map = {};
c2Arr.forEach(c => { c2Map[c.dataKey] = c; });

c2Map['tujuan_perjalanan'].label = biQ('12', 'Apa tujuan utama perjalanan Anda kali ini? (pilih salah satu yang utama)', 'What is the main purpose of your trip to Banyuwangi this time? (select one)');
c2Map['tujuan_perjalanan_lainnya'].label = biQ('12.a', 'Sebutkan tujuan perjalanan lainnya', 'Specify other main purpose of your trip');
c2Map['q10_divider'].label = `<div class="q-group-header"><div class="q-group-title"><span class="q-num">13</span> <span data-id="Berapa orang dalam kelompok perjalanan Anda, termasuk Anda?" data-en="How many people are in your travel party, including yourself?">Berapa orang dalam kelompok perjalanan Anda, termasuk Anda?</span></div></div>`;
c2Map['total_kelompok'].label = biQ('13.a', 'Total: ____ orang', 'Total: ____ people');
c2Map['total_hadir'].label = biQ('13.b', 'Yang menghadiri event Gandrung Sewu: ____ orang', 'Number attending the Gandrung Sewu event: ____ people');
c2Map['rencana_pp'].label = biQ('14', 'Pada kunjungan ke Gandrung Sewu, apakah Anda berencana melakukan perjalanan Pulang-Pergi pada hari yang sama?', 'For your visit to Gandrung Sewu, do you plan to travel to the event and return home on the same day?');
c2Map['malam_perjalanan'].label = biQ('15', 'Berapa malam Anda berencana melakukan perjalanan?', 'How many nights do you plan to spend on this trip?');
c2Map['tambah_tinggal'].label = biQ('16', 'Apakah Anda menambah lama tinggal di Banyuwangi khusus karena Gandrung Sewu?', 'Are you extending your stay in Banyuwangi specifically because of Gandrung Sewu?');
c2Map['tambah_tinggal_hari'].label = biQ('16.a', 'Berapa hari tambahan lama tinggal di Banyuwangi khusus karena Gandrung Sewu?', 'How many additional days are you extending your stay in Banyuwangi?');
c2Map['akomodasi_utama'].label = biQ('17', 'Selama melakukan kunjungan ke Gandrung Sewu, apa akomodasi utama (paling lama) yang Anda gunakan?', 'During your visit to Gandrung Sewu, what was your main accommodation (the type used for the longest period)?');
c2Map['akomodasi_utama_lainnya'].label = biQ('17.a', 'Sebutkan jenis akomodasi lainnya', 'Specify other type of accommodation');
c2Map['angkutan'].label = biQ('18', 'Angkutan apa saja yang Anda gunakan menuju Event Gandrung Sewu? (dapat dipilih lebih dari satu)', 'What modes of transport did you use to get to the Gandrung Sewu event? (select all that apply)');
c2Map['beli_paket_perjalanan'].label = biQ('19', 'Apakah dalam kunjungan ke Gandrung Sewu membeli paket perjalanan/liburan/tour?', 'Did you purchase a travel/holiday/tour package for your visit to Gandrung Sewu?');
c2Map['jenis_paket'].label = biQ('20', 'Paket perjalanan/liburan/tour yang digunakan saat melakukan kunjungan ke Gandrung Sewu (paling sedikit dua pilihan)', 'What was included in the travel/holiday/tour package used for your visit to Gandrung Sewu? (select at least two)');
c2Map['jenis_paket_lainnya'].label = biQ('20.a', 'Sebutkan jenis paket lainnya', 'Specify other package items');
c2Map['harga_paket'].label = biQ('21', 'Berapa harga paket perjalanan/liburan/tour yang Anda beli per orang? (rupiah)', 'What was the price of the travel/holiday/tour package per person? (IDR)');

// SECTION 3 (bagian3)
const sec3 = tpl.components[0][3];
const c3Arr = sec3.components[0];
const c3Map = {};
c3Arr.forEach(c => { c3Map[c.dataKey] = c; });

c3Map['motivasi_utama'].label = biQ('22', 'Apa alasan/motivasi utama Anda menghadiri Event Gandrung Sewu? (pilih salah satu yang utama)', 'What was your main reason/motivation for attending the Gandrung Sewu event? (select one)');
c3Map['motivasi_utama_lainnya'].label = biQ('22.a', 'Sebutkan alasan/motivasi lainnya', 'Specify other reason/motivation');
c3Map['sumber_informasi'].label = biQ('23', 'Dari mana Anda mengetahui informasi mengenai Event Gandrung Sewu? (pilih salah satu)', 'Where did you hear about the Gandrung Sewu event? (select one)');
c3Map['sumber_informasi_lainnya'].label = biQ('23.a', 'Sebutkan sumber informasi lainnya', 'Specify other source of information');
c3Map['kegiatan_perjalanan'].label = biQ('24', 'Kegiatan apa saja yang Anda lakukan pada perjalanan ini? (dapat dipilih lebih dari satu)', 'What activities did you engage in during this trip? (select all that apply)');
c3Map['kesan_kunjungan'].label = biQ('25', 'Apa kesan Anda terhadap kunjungan ke Gandrung Sewu?', 'What was your overall impression of your visit to Gandrung Sewu?');
c3Map['alasan_kesan'].label = biQ('26', 'Apa alasan Anda memiliki kesan tersebut?', 'What is the reason for your impression?');
c3Map['ikut_kembali'].label = biQ('27', 'Apakah Anda berniat untuk mengikuti kembali event Gandrung Sewu di masa yang akan datang?', 'Do you intend to attend the Gandrung Sewu event again in the future?');
c3Map['niat_mengajak'].label = biQ('28', 'Apakah Anda berniat mengajak saudara, rekan, atau kolega untuk menghadiri Gandrung Sewu pada penyelenggaraan berikutnya?', 'Do you intend to invite relatives, friends, or colleagues to attend the next Gandrung Sewu event?');
c3Map['berbagi_pengalaman'].label = biQ('29', 'Apakah Anda berencana membagikan pengalaman Anda menghadiri Gandrung Sewu melalui media sosial?', 'Do you plan to share your experience of attending Gandrung Sewu on social media?');

// SECTION 4 (bagian4)
const sec4 = tpl.components[0][4];
const c4Arr = sec4.components[0];
const c4Map = {};
c4Arr.forEach(c => { c4Map[c.dataKey] = c; });

c4Map['p_akomodasi'].label = biQ('30', 'Akomodasi/Penginapan', 'Accommodation');
c4Map['p_mamin'].label = biQ('31', 'Makanan/Minuman', 'Food and beverages');
c4Map['transportasi'].label = `<div class="q-group-header"><div class="q-group-title"><span class="q-num">32</span> <span data-id="Transportasi/Angkutan" data-en="Transportation">Transportasi/Angkutan</span></div></div>`;
c4Map['angkutan_udara'].label = biQ('32.a', 'Angkutan udara', 'Air transport');
c4Map['angkutan_laut'].label = biQ('32.b', 'Angkutan laut', 'Sea transport');
c4Map['angkutan_air'].label = biQ('32.c', 'Angkutan sungai, danau, dan penyeberangan', 'River, lake, and ferry transport');
c4Map['angkutan_kereta'].label = biQ('32.d', 'Angkutan darat – kereta api/listrik', 'Land transport – rail/electric rail');
c4Map['angkutan_umum'].label = biQ('32.e', 'Angkutan darat – umum/online', 'Land transport – public/online services');
c4Map['angkutan_pribadi'].label = biQ('32.f', 'Angkutan darat – pribadi (isikan pengeluaran pembelian BBM dan biaya Tol)', 'Land transport – private vehicle (enter fuel and toll expenses)');
c4Map['angkutan_sewa'].label = biQ('32.g', 'Angkutan darat – sewa tanpa sopir', 'Land transport – rental vehicle without a driver');
c4Map['angkutan_total'].label = biQ('32.h', 'Total Transportasi/Angkutan', 'Total transportation expenses');

c4Map['cenderamata_head'].label = `<div class="q-group-header"><div class="q-group-title"><span class="q-num">33</span> <span data-id="Cendera mata/Oleh-oleh/Buah Tangan" data-en="Souvenirs/gifts">Cendera mata/Oleh-oleh/Buah Tangan</span></div></div>`;
c4Map['kerajinan'].label = biQ('33.a', 'Kerajinan dan produk seni', 'Handicrafts and art products');
c4Map['mamin_khas'].label = biQ('33.b', 'Makanan dan minuman khas', 'Local specialty foods and beverages');
c4Map['pakaian'].label = biQ('33.c', 'Pakaian, fesyen, dan tekstil', 'Clothing, fashion, and textiles');
c4Map['kecantikan'].label = biQ('33.d', 'Produk kecantikan dan perawatan berbahan lokal', 'Beauty and personal-care products made from local ingredients');
c4Map['produk_khas'].label = biQ('33.e', 'Produk khas lainnya', 'Other local specialty products');
c4Map['total_cenderamata'].label = biQ('33.f', 'Total Cendera mata/Oleh-oleh/Buah Tangan', 'Total souvenir and gift expenses');

c4Map['p_belanja'].label = biQ('34', 'Belanja (Tidak untuk Dijual Kembali)', 'Shopping (Not for Resale)');
c4Map['p_hiburan'].label = biQ('35', 'Hiburan/Rekreasi', 'Entertainment/Recreation');
c4Map['p_olahraga'].label = biQ('36', 'Olahraga', 'Sports');
c4Map['p_kesehatan'].label = biQ('37', 'Kesehatan/Kecantikan', 'Health/Beauty');
c4Map['p_pemandu'].label = biQ('38', 'Pemandu Wisata/Tour Guide', 'Tour Guide');
c4Map['p_lainnya'].label = biQ('39', 'Biaya Lainnya', 'Other expenses');
c4Map['total_pengeluaran'].label = `<div class="q-group-header" style="border-left: 5px solid #2563eb;"><div class="q-group-title"><span data-id="Total Pengeluaran Selama Perjalanan" data-en="Total Trip Expenditure">Total Pengeluaran Selama Perjalanan</span></div></div>`;

c4Map['akomodasi_khusus'].label = biQ('40', 'Akomodasi/Penginapan tambahan khusus untuk event Gandrung Sewu', 'Additional accommodation/lodging specifically for the Gandrung Sewu event');
c4Map['mamin_khusus'].label = biQ('41', 'Makanan/Minuman selama event Gandrung Sewu', 'Food and beverages during the Gandrung Sewu event');
c4Map['tranport_p'].label = `<div class="q-group-header"><div class="q-group-title"><span class="q-num">42</span> <span data-id="Transportasi/Angkutan" data-en="Transportation">Transportasi/Angkutan</span></div></div>`;
c4Map['kereta_event'].label = biQ('42.a', 'Angkutan darat – kereta api/listrik', 'Land transport – rail/electric rail');
c4Map['umum_event'].label = biQ('42.b', 'Angkutan darat – umum/online', 'Land transport – public/online services');
c4Map['pribadi_event'].label = biQ('42.c', 'Angkutan darat – pribadi (isikan pengeluaran pembelian BBM dan biaya Tol)', 'Land transport – private vehicle (enter fuel and toll expenses)');
c4Map['sewa_event'].label = biQ('42.d', 'Angkutan darat – sewa tanpa sopir', 'Land transport – rental vehicle without a driver');
c4Map['total_trans_event'].label = biQ('42.e', 'Total Transportasi/Angkutan', 'Total transportation expenses');

c4Map['cenderamata2'].label = `<div class="q-group-header"><div class="q-group-title"><span class="q-num">43</span> <span data-id="Cendera mata/Oleh-oleh/Buah Tangan" data-en="Souvenirs/gifts">Cendera mata/Oleh-oleh/Buah Tangan</span></div></div>`;
c4Map['kerajinan_event'].label = biQ('43.a', 'Kerajinan dan produk seni', 'Handicrafts and art products');
c4Map['mamin_event'].label = biQ('43.b', 'Makanan dan minuman khas', 'Local specialty foods and beverages');
c4Map['pakaian_event'].label = biQ('43.c', 'Pakaian, fesyen, dan tekstil', 'Clothing, fashion, and textiles');
c4Map['kecantikan_event'].label = biQ('43.d', 'Produk kecantikan dan perawatan berbahan lokal', 'Beauty and personal-care products made from local ingredients');
c4Map['khas_event'].label = biQ('43.e', 'Produk khas lainnya', 'Other local specialty products');
c4Map['total_cenderamata_event'].label = biQ('43.f', 'Total Cendera mata/Oleh-oleh/Buah Tangan', 'Total souvenir and gift expenses');

c4Map['p_belanja_event'].label = biQ('44', 'Belanja (Tidak untuk Dijual Kembali) di event Gandrung Sewu', 'Shopping (Not for Resale) at the Gandrung Sewu event');
c4Map['p_tiket_event'].label = biQ('45', 'Tiket Masuk event Gandrung Sewu', 'Admission ticket to the Gandrung Sewu event');
c4Map['p_pemandu_event'].label = biQ('46', 'Pemandu Wisata/Tour Guide untuk event Gandrung Sewu', 'Tour Guide for the Gandrung Sewu event');
c4Map['p_lainnya_event'].label = biQ('47', 'Biaya Lainnya terkait event Gandrung Sewu', 'Other expenses related to the Gandrung Sewu event');
c4Map['total_event'].label = `<div class="q-group-header" style="border-left: 5px solid #2563eb;"><div class="q-group-title"><span data-id="Total Pengeluaran Khusus Event Gandrung Sewu" data-en="Total Expenditure Specific to Gandrung Sewu Event">Total Pengeluaran Khusus Event Gandrung Sewu</span></div></div>`;

// SECTION 5 (bagian5)
const sec5 = tpl.components[0][5];
const c5Arr = sec5.components[0];
const c5Map = {};
c5Arr.forEach(c => { c5Map[c.dataKey] = c; });

const compSaran = {
  dataKey: 'saran',
  label: biQ('48', 'Apakah Anda memiliki saran untuk meningkatkan kualitas penyelenggaraan Gandrung Sewu pada masa mendatang?', 'Do you have any suggestions to improve future editions of Gandrung Sewu?'),
  type: 26,
  required: true,
  options: [
    { label: bi('(1) Tidak', '(1) No'), value: '1', open: false, description: '' },
    { label: bi('(2) Ya', '(2) Yes'), value: '2', open: false, description: '' }
  ]
};

const compSaranIsi = {
  dataKey: 'saran_isi',
  label: biQ('48.a', 'Tuliskan saran Anda', 'Please enter your suggestion'),
  type: 30,
  required: true,
  enableCondition: "getValue('saran') == 2"
};

c5Map['no_hp'].label = biQ('49', 'Nomor HP responden (opsional)', 'Respondent mobile number (optional)');

sec5.components[0] = [
  c5Map['saran_head'],
  compSaran,
  compSaranIsi,
  c5Map['no_hp'],
  c5Map['css_bagian5']
];

// SECTION 6 (catatan_seksi)
const sec6 = tpl.components[0][6];
sec6.components[0][1].label = bi('Catatan', 'Notes');

// WALK ALL COMPONENTS AND APPLY METADATA CONSTRAINTS & VALIDATIONS
function walkAndApply(items) {
  if (!items) return;
  items.forEach(c => {
    if (Array.isArray(c)) walkAndApply(c);
    else if (c && typeof c === 'object') {
      const key = c.dataKey;
      if (metaConstraints[key]) {
        const mc = metaConstraints[key];
        if (mc.min !== undefined) c.min = mc.min;
        if (mc.max !== undefined) c.max = mc.max;
        if (mc.minLength !== undefined) c.minLength = mc.minLength;
        if (mc.maxLength !== undefined) c.maxLength = mc.maxLength;
        if (mc.required !== undefined) c.required = mc.required;
      }
      if (compValidationsByDataKey[key]) {
        c.validations = compValidationsByDataKey[key];
      }
      if (c.components) walkAndApply(c.components);
    }
  });
}

walkAndApply(tpl.components);

// Save updated template.json
fs.writeFileSync(tplPath, JSON.stringify(tpl, null, 2));
console.log('Saved template.json successfully!');
