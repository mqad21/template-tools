const fs = require('fs');
const path = require('path');

const templatePath = path.join(__dirname, '..', 'templates', 'ca1eaacf-e770-40ea-97ed-c92f46b42af1', 'template.json');
const validationPath = path.join(__dirname, '..', 'templates', 'ca1eaacf-e770-40ea-97ed-c92f46b42af1', 'validation.json');

const t = JSON.parse(fs.readFileSync(templatePath, 'utf8'));
const v = JSON.parse(fs.readFileSync(validationPath, 'utf8'));

const keyMap = {
  // Section 0: Pengantar
  "judul_head": "judul_survei",
  "greetings": "salam_pembuka",
  "pengantar_text": "teks_pengantar",
  "css_pengantar": "css_pengantar",

  // Section 1: Karakteristik Responden
  "bagian1_head": "header_identitas_responden",
  "nama": "nama_responden",
  "jk": "jenis_kelamin",
  "usia": "usia_responden",
  "pendidikan": "pendidikan_tertinggi",
  "aktivitas_utama": "aktivitas_utama",
  "pekerjaan_utama": "pekerjaan_utama",
  "kategori_pekerjaan": "kategori_pekerjaan",
  "peran_utama": "peran_utama",
  "peran_utama_lainnya": "peran_utama_lainnya",
  "asal_negara": "asal_negara",
  "provinsi": "provinsi_tinggal",
  "kabupaten": "kabupaten_tinggal",
  "pintu_masuk": "pintu_masuk_indonesia",
  "css_karakteriksti": "css_karakteriksti",

  // Section 2: Karakteristik Perjalanan
  "bagian2_head": "header_karakteristik_perjalanan",
  "tujuan_perjalanan": "tujuan_utama_perjalanan",
  "tujuan_perjalanan_lainnya": "tujuan_perjalanan_lainnya",
  "q10_divider": "rombongan_perjalanan",
  "total_kelompok": "total_anggota_rombongan",
  "total_hadir": "jumlah_hadir_event",
  "rencana_pp": "perjalanan_pulang_pergi",
  "malam_perjalanan": "lama_malam_perjalanan",
  "tambah_tinggal": "tambah_lama_tinggal",
  "tambah_tinggal_hari": "hari_tambahan_tinggal",
  "akomodasi_utama": "akomodasi_utama",
  "akomodasi_utama_lainnya": "akomodasi_utama_lainnya",
  "angkutan": "angkutan_digunakan",
  "petunjuk_angkutan": "petunjuk_angkutan_utama",
  "beli_paket_perjalanan": "beli_paket_wisata",
  "jenis_paket": "jenis_paket_wisata",
  "jenis_paket_lainnya": "jenis_paket_lainnya",
  "harga_paket": "harga_paket_wisata",
  "css_bagian2": "css_bagian2",
  "css_survei": "css_survei",
  "cssket_survei": "cssket_survei",
  "sorot2": "sorot2",

  // Section 3: Motivasi dan Pengalaman
  "bagian3_head": "header_motivasi_pengalaman",
  "motivasi_utama": "motivasi_utama",
  "motivasi_utama_lainnya": "motivasi_utama_lainnya",
  "sumber_informasi": "sumber_informasi",
  "sumber_informasi_lainnya": "sumber_informasi_lainnya",
  "kegiatan_perjalanan": "kegiatan_selama_perjalanan",
  "petunjuk_kegiatan": "petunjuk_rincian_kegiatan",
  "kesan_kunjungan": "kesan_kunjungan",
  "petunjuk_kesan": "petunjuk_rincian_kesan",
  "alasan_kesan": "alasan_kesan",
  "ikut_kembali": "niat_ikut_kembali",
  "niat_mengajak": "niat_mengajak_orang",
  "berbagi_pengalaman": "berbagi_pengalaman_medsos",
  "css_bagian3": "css_bagian3",
  "sorot3": "sorot3",
  "css_survei2": "css_survei2",
  "cssket_survei2": "cssket_survei2",

  // Section 4: Pengeluaran Selama Perjalanan & Pengeluaran Khusus Event
  "bagian4_head": "header_pengeluaran_perjalanan",
  "keterangan_pengeluaran": "petunjuk_pengeluaran_perjalanan",
  "pengeluaran_head": "judul_pengeluaran_perjalanan",
  "p_akomodasi": "pengeluaran_akomodasi",
  "p_mamin": "pengeluaran_makan_minum",
  "transportasi": "header_transportasi",
  "angkutan_udara": "biaya_angkutan_udara",
  "angkutan_laut": "biaya_angkutan_laut",
  "angkutan_air": "biaya_angkutan_penyeberangan",
  "angkutan_kereta": "biaya_angkutan_kereta",
  "angkutan_umum": "biaya_angkutan_umum",
  "angkutan_pribadi": "biaya_angkutan_pribadi",
  "angkutan_sewa": "biaya_angkutan_sewa",
  "angkutan_total": "total_biaya_transportasi",
  "cenderamata_head": "header_cenderamata",
  "kerajinan": "biaya_kerajinan_seni",
  "mamin_khas": "biaya_kuliner_khas",
  "pakaian": "biaya_pakaian_tekstil",
  "kecantikan": "biaya_produk_kecantikan",
  "produk_khas": "biaya_produk_khas",
  "total_cenderamata": "total_biaya_cenderamata",
  "p_belanja": "pengeluaran_belanja",
  "p_hiburan": "pengeluaran_hiburan_rekreasi",
  "p_olahraga": "pengeluaran_olahraga",
  "p_kesehatan": "pengeluaran_kesehatan_kecantikan",
  "p_pemandu": "pengeluaran_pemandu_wisata",
  "p_lainnya": "pengeluaran_biaya_lainnya",
  "total_pengeluaran": "total_pengeluaran_perjalanan",
  "pengeluaran_head2": "header_pengeluaran_event",
  "ket_pengeluaran": "petunjuk_pengeluaran_event",
  "akomodasi_khusus": "akomodasi_khusus_event",
  "mamin_khusus": "konsumsi_khusus_event",
  "tranport_p": "header_transportasi_event",
  "kereta_event": "kereta_khusus_event",
  "umum_event": "angkutan_umum_event",
  "pribadi_event": "kendaraan_pribadi_event",
  "sewa_event": "kendaraan_sewa_event",
  "total_trans_event": "total_transportasi_event",
  "cenderamata2": "header_cenderamata_event",
  "kerajinan_event": "kerajinan_seni_event",
  "mamin_event": "kuliner_khas_event",
  "pakaian_event": "pakaian_tekstil_event",
  "kecantikan_event": "produk_kecantikan_event",
  "khas_event": "produk_khas_event",
  "total_cenderamata_event": "total_cenderamata_event",
  "p_belanja_event": "belanja_khusus_event",
  "p_tiket_event": "tiket_masuk_event",
  "p_pemandu_event": "pemandu_wisata_event",
  "p_lainnya_event": "biaya_lainnya_event",
  "total_event": "total_pengeluaran_event",
  "css_bagian4": "css_bagian4",
  "sorot4": "sorot4",

  // Section 5: Saran
  "saran_head": "header_saran_responden",
  "saran": "memiliki_saran_perbaikan",
  "saran_isi": "uraian_saran_perbaikan",
  "no_hp": "nomor_kontak_responden",
  "css_bagian5": "css_bagian5",

  // Section 6: Catatan
  "catatan_head": "header_catatan_survei",
  "catatan": "catatan_petugas_survei",
  "css_catatan_seksi": "css_catatan_seksi"
};

const sortedKeys = Object.keys(keyMap).sort((a, b) => b.length - a.length);

function replaceKeysInString(str) {
  if (!str || typeof str !== 'string') return str;
  let res = str;

  if (res.includes('$greetings')) {
    res = res.replace(/\$greetings\b/g, '$' + keyMap['greetings']);
  }

  for (const oldK of sortedKeys) {
    const newK = keyMap[oldK];
    if (oldK === newK) continue;

    const quoteRegex = new RegExp("(['\"])(" + oldK + ")(['\"])", "g");
    res = res.replace(quoteRegex, `$1${newK}$3`);
  }
  return res;
}

// 1. Migrate template.json
let updatedComps = 0;
t.components[0].forEach((s) => {
  (s.components[0] || []).forEach((c) => {
    const oldK = c.dataKey;
    if (keyMap[oldK]) {
      c.dataKey = keyMap[oldK];
      updatedComps++;
    }

    if (Array.isArray(c.componentEnable)) {
      c.componentEnable = c.componentEnable.map(k => keyMap[k] || k);
    }

    if (Array.isArray(c.componentVar)) {
      c.componentVar = c.componentVar.map(k => keyMap[k] || k);
    }

    if (c.enableCondition) {
      c.enableCondition = replaceKeysInString(c.enableCondition);
    }

    if (c.expression) {
      c.expression = replaceKeysInString(c.expression);
    }

    if (c.label && c.label.includes('$greetings')) {
      c.label = c.label.replace(/\$greetings\b/g, '$' + keyMap['greetings']);
    }

    if (Array.isArray(c.validation)) {
      c.validation.forEach(vObj => {
        if (vObj.test) vObj.test = replaceKeysInString(vObj.test);
      });
    }

    if (Array.isArray(c.validations)) {
      c.validations.forEach(vObj => {
        if (vObj.test) vObj.test = replaceKeysInString(vObj.test);
      });
    }
  });
});

console.log(`Updated ${updatedComps} components in template.json.`);

// 2. Migrate validation.json
let updatedTestFuncs = 0;
if (Array.isArray(v.testFunctions)) {
  v.testFunctions.forEach(tf => {
    if (keyMap[tf.dataKey]) {
      tf.dataKey = keyMap[tf.dataKey];
      updatedTestFuncs++;
    }

    if (Array.isArray(tf.componentValidation)) {
      tf.componentValidation = tf.componentValidation.map(k => keyMap[k] || k);
    }

    if (Array.isArray(tf.validations)) {
      tf.validations.forEach(vObj => {
        if (vObj.test) {
          vObj.test = replaceKeysInString(vObj.test);
        }
      });
    }
  });
}

console.log(`Updated ${updatedTestFuncs} testFunctions in validation.json.`);

fs.writeFileSync(templatePath, JSON.stringify(t, null, 2), 'utf8');
fs.writeFileSync(validationPath, JSON.stringify(v, null, 2), 'utf8');
console.log('Successfully saved template.json and validation.json!');
