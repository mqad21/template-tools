const keyMap = {
  // Pengantar
  "judul_survei": "judul_survei",
  "salam_pembuka": "salam_pembuka",
  "teks_pengantar": "teks_pengantar",
  "css_pengantar": "css_pengantar",

  // Bagian A: Pengenalan Tempat
  "header_pengenalan_tempat": "header_pengenalan_tempat",
  "r1": "kecamatan",
  "r2": "desa_kelurahan",
  "r3": "jarak_lokasi_event",
  "r4": "lama_tinggal",
  "css_pengenalan_tempat": "css_pengenalan_tempat",

  // Bagian B: Profil Rumah Tangga
  "header_profil_rt": "header_profil_rt",
  "r5": "jumlah_art",
  "divider_b2": "divider_anggota_rt",
  "r6": "no_urut_art",
  "r7": "nama_art",
  "r8": "jenis_kelamin_art",
  "r9": "hubungan_krt",
  "r10": "umur_art",
  "r11": "pendidikan_tertinggi",
  "r12": "pekerjaan_utama",
  "r12_lainnya": "pekerjaan_utama_lainnya",
  "r13": "keterlibatan_gandrung",
  "r14": "periode_keterlibatan",
  "divider_b3_b4": "divider_karakteristik_rt",
  "r15": "status_tempat_tinggal",
  "r15_lainnya": "status_tinggal_lainnya",
  "r16": "pendapatan_per_bulan",
  "css_profil_rt": "css_profil_rt",

  // Bagian C: Keterlibatan terhadap Event
  "header_keterlibatan_event": "header_keterlibatan_event",
  "r17": "mengetahui_event",
  "r18": "sumber_informasi",
  "r19": "bentuk_keterlibatan",
  "r20": "rasa_bangga",
  "r21": "mengajak_kerabat",
  "r22": "perluas_relasi",
  "r23": "perbandingan_penonton",
  "r24": "kualitas_pelaksanaan",
  "r25": "dampak_lingkungan",
  "r25_alasan": "alasan_tidak_berdampak",
  "r26": "usulan_perbaikan",
  "css_keterlibatan_event": "css_keterlibatan_event",

  // Bagian D: Dampak Ekonomi Rumah Tangga
  "header_dampak_ekonomi": "header_dampak_ekonomi",
  "r27": "tambahan_pendapatan",
  "divider_d2": "divider_pekerja_event",
  "r28": "nama_pekerja",
  "r29": "lokasi_bekerja",
  "r30": "jenis_pekerjaan",
  "r31": "deskripsi_pekerjaan",
  "r32": "jam_kerja_harian",
  "r33": "ikut_pelatihan",
  "r33_ya": "nama_pelatihan",
  "r34": "upah_pekerja",
  "r35": "upah_ditinggalkan",
  "r36": "alasan_beralih_pekerjaan",
  "divider_d3": "divider_usaha_event",
  "r37": "nama_pengusaha",
  "r38": "lapangan_usaha",
  "r38_makmin": "usaha_makanan_minuman",
  "r38_souvenir": "usaha_souvenir",
  "r38_parkir": "luas_tempat_parkir",
  "r38_kendaraan": "jumlah_sewa_kendaraan",
  "r38_rumah": "jumlah_sewa_kamar",
  "r38_rumah_satuan": "satuan_sewa_kamar",
  "r38_perlengkapan": "sewa_perlengkapan",
  "r38_jasa": "jasa_wisata_hiburan",
  "r38_lainnya": "lapangan_usaha_lainnya",
  "r39": "lokasi_usaha",
  "r40": "jam_operasional_usaha",
  "r41": "periode_kegiatan_usaha",
  "r42": "omzet_usaha_event",
  "r43": "pengeluaran_usaha_event",
  "r44": "omzet_ditinggalkan",
  "r45": "alasan_beralih_usaha",
  "r46": "jumlah_pekerja_saat_ini",
  "r47": "penambahan_pekerja",
  "r47_jml": "jumlah_pekerja_tambahan",
  "divider_d_lanjutan": "divider_dampak_biaya",
  "r48": "perbandingan_omzet",
  "r49": "biaya_tambahan",
  "r49_nilai": "nilai_biaya_tambahan",
  "r50": "dorongan_usaha_baru",
  "r50_alasan": "alasan_usaha_baru",
  "r51": "kenaikan_harga_barang",
  "r52": "komoditas_kenaikan_harga",
  "r53": "tambahan_pengeluaran_harga",
  "r53_satuan": "satuan_tambahan_pengeluaran",
  "r54": "dampak_ekonomi_keseluruhan",
  "r54_alasan": "alasan_dampak_ekonomi",
  "css_dampak_ekonomi": "css_dampak_ekonomi",

  // Bagian E: Catatan
  "header_catatan": "header_catatan",
  "catatan_pencacah": "catatan_petugas",
  "css_catatan_seksi": "css_catatan_seksi"
};

// Verifikasi aturan:
// 1. Tidak dimulai dengan angka
// 2. snake_case lower
// 3. Unik
const seen = new Set();
let hasError = false;

for (const [oldK, newK] of Object.entries(keyMap)) {
  if (/^[0-9]/.test(newK)) {
    console.error(`ERROR: ${newK} starts with a number!`);
    hasError = true;
  }
  if (!/^[a-z0-9_]+$/.test(newK)) {
    console.error(`ERROR: ${newK} is not valid snake_case lower!`);
    hasError = true;
  }
  if (seen.has(newK)) {
    console.error(`ERROR: Duplicate key ${newK}!`);
    hasError = true;
  }
  seen.add(newK);
}

if (!hasError) {
  console.log(`Validation SUCCESS: ${seen.size} unique keys, all snake_case lower, none start with digits.`);
}

module.exports = keyMap;
