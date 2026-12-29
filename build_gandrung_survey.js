const fs = require('fs');
const xlsx = require('xlsx');

const dir = 'templates/ca1eaacf-e770-40ea-97ed-c92f46b42af1';
const fIndo = dir + '/Metadata dan Rule Validasi Pengunjung Gandrung Sewu FINAL REV 4.xlsx';
const fEng = dir + '/[ENGLISH] Metadata dan Rule Validasi Pengunjung Gandrung Sewu FINAL REV2.xlsx';

const wbI = xlsx.readFile(fIndo);
const rowsI = xlsx.utils.sheet_to_json(wbI.Sheets[wbI.SheetNames[0]], { header: 1 });

const wbE = xlsx.readFile(fEng);
const rowsE = xlsx.utils.sheet_to_json(wbE.Sheets[wbE.SheetNames[0]], { header: 1 });

// Load current template
const tpl = JSON.parse(fs.readFileSync(dir + '/template.json', 'utf8'));

// Map of Excel varName to template dataKey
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
  'R48_ya': 'saran_isi',
  'R49': 'no_hp',
  'R_Catatan': 'catatan'
};

// Extract metadata and rules from Excel
const metaByVar = {};
const rulesByVar = {};

for (let i = 3; i < rowsI.length; i++) {
  const rI = rowsI[i] || [];
  const rE = rowsE[i] || [];
  const varName = rI[3];
  if (varName && !metaByVar[varName]) {
    metaByVar[varName] = {
      qNo: rI[0],
      labelID: rI[1],
      labelEN: rE[1],
      type: rI[6],
      req: rI[5],
      optID: rI[7],
      optEN: rE[7],
      min: rI[8],
      max: rI[9],
      maxLen: rI[10]
    };
  }
}

let curVar = '';
for (let i = 3; i < rowsI.length; i++) {
  const rI = rowsI[i] || [];
  const rE = rowsE[i] || [];
  if (rI[3]) curVar = rI[3];

  const errNo = rI[17];
  const errCond = rI[18];
  const errMsgI = rI[19];
  const errMsgE = rE[19];
  const errType = rI[20];

  if (errCond || errMsgI || errNo) {
    if (!rulesByVar[curVar]) rulesByVar[curVar] = [];
    rulesByVar[curVar].push({
      errNo,
      errCond,
      errMsgI,
      errMsgE,
      errType: (errType && errType.toLowerCase().includes('warning')) ? 1 : 2
    });
  }
}

console.log('Parsed variables count:', Object.keys(metaByVar).length);
console.log('Variables with rules count:', Object.keys(rulesByVar).length);

// Helper to make bilingual label
function makeBilingual(idText, enText, qNum) {
  const idClean = (idText || '').trim();
  const enClean = (enText || idClean).trim();
  if (qNum) {
    return `<span class="q-num">${qNum}</span> - <span data-id="${idClean}" data-en="${enClean}">${idClean}</span>`;
  }
  return `<span data-id="${idClean}" data-en="${enClean}">${idClean}</span>`;
}

// Inspect current Section 1
const sec1 = tpl.components[0]['1'];
const c1 = sec1.components[0];
console.log('Existing Section 1 keys:', Object.keys(c1));

fs.writeFileSync('metaByVar_extracted.json', JSON.stringify(metaByVar, null, 2));
fs.writeFileSync('rulesByVar_extracted.json', JSON.stringify(rulesByVar, null, 2));
