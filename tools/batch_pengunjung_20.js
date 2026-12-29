const pw = require('C:/Users/qadri/node_modules/.pnpm/playwright@1.52.0/node_modules/playwright');

const URL_PENGUNJUNG = 'https://esurvey.bps.go.id/o/gandrungsewu-pengunjung';

const PENGUNJUNG_BATCH = [
  {
    nama: 'Bayu Saputra',
    jk: 'Laki-laki',
    usia: '27',
    pendidikan: 'D4/S1',
    pekerjaan_kw: 'Staf Administrasi',
    kategori_kerja: 'Staf',
    peran_lainnya: 'Wisatawan Penggemar Budaya',
    negara: 'Indonesia',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    tujuan: 'Gandrung Sewu',
    rombongan: '2',
    hadir: '2',
    pp: 'Tidak',
    malam: '2',
    akomodasi: 'Hotel Bintang 1/2/3',
    angkutan: ['Kereta Api'],
    paket: 'Tidak',
    motivasi: 'Menikmati pertunjukan Gandrung Sewu',
    sumber: 'Media sosial',
    kegiatan: ['Wisata kesenian', 'Wisata kuliner'],
    kesan: 'Positif',
    alasan: 'Tarian kolosal penari Gandrung sangat megah dan rapi.',
    saran_ada: 'Ya',
    saran_teks: 'Perbanyak kantong parkir resmi dan armada shuttle.',
    kontak: '081234520001',
    catatan: 'Responden sangat antusias menyaksikan rangkaian festival.',
    akomodasi_rp: '750000',
    makan_rp: '450000',
    kereta_rp: '300000',
    angkot_rp: '100000',
    seni_rp: '150000',
    kuliner_rp: '200000',
    pakaian_rp: '250000',
    belanja_rp: '150000',
    hiburan_rp: '100000',
    lain_rp: '50000'
  },
  {
    nama: 'Nabila Putri Anugrah',
    jk: 'Perempuan',
    usia: '23',
    pendidikan: 'D4/S1',
    pekerjaan_kw: 'Staf Administrasi',
    kategori_kerja: 'Staf',
    peran_lainnya: 'Penonton Tari Kolosal',
    negara: 'Indonesia',
    prov: 'Jawa Timur',
    kab: 'Jember',
    tujuan: 'Gandrung Sewu',
    rombongan: '3',
    hadir: '3',
    pp: 'Tidak',
    malam: '1',
    akomodasi: 'Hotel Bintang 1/2/3',
    angkutan: ['Kereta Api'],
    paket: 'Tidak',
    motivasi: 'Mengenal budaya Banyuwangi',
    sumber: 'Media sosial',
    kegiatan: ['Wisata kesenian', 'Wisata kuliner'],
    kesan: 'Positif',
    alasan: 'Kostum dan formasi penari sangat indah memukau.',
    saran_ada: 'Ya',
    saran_teks: 'Sediakan lebih banyak tempat sampah di tepi pantai.',
    kontak: '081234520002',
    catatan: 'Responden datang bersama teman kuliah.',
    akomodasi_rp: '400000',
    makan_rp: '350000',
    kereta_rp: '150000',
    angkot_rp: '50000',
    seni_rp: '100000',
    kuliner_rp: '180000',
    pakaian_rp: '200000',
    belanja_rp: '100000',
    hiburan_rp: '50000',
    lain_rp: '20000'
  },
  {
    nama: 'Dimas Prasetyo Nugroho',
    jk: 'Laki-laki',
    usia: '30',
    pendidikan: 'D4/S1',
    pekerjaan_kw: 'Staf Administrasi',
    kategori_kerja: 'Staf',
    peran_lainnya: 'Fotografer Lepas Budaya',
    negara: 'Indonesia',
    prov: 'DKI Jakarta',
    kab: 'Jakarta Selatan',
    tujuan: 'Gandrung Sewu',
    rombongan: '1',
    hadir: '1',
    pp: 'Tidak',
    malam: '3',
    akomodasi: 'Hotel Bintang 4/5',
    angkutan: ['Kereta Api'],
    paket: 'Tidak',
    motivasi: 'Keperluan pekerjaan',
    sumber: 'Media sosial',
    kegiatan: ['Wisata kesenian', 'Wisata bahari'],
    kesan: 'Positif',
    alasan: 'Spot fotografi tarian kolosal sangat spektakuler.',
    saran_ada: 'Ya',
    saran_teks: 'Sediakan tribun khusus peliput dan fotografer.',
    kontak: '081234520003',
    catatan: 'Wawancara berlangsung di area tenda media.',
    akomodasi_rp: '2100000',
    makan_rp: '900000',
    kereta_rp: '600000',
    angkot_rp: '150000',
    seni_rp: '500000',
    kuliner_rp: '400000',
    pakaian_rp: '600000',
    belanja_rp: '300000',
    hiburan_rp: '200000',
    lain_rp: '100000'
  },
  {
    nama: 'Citra Kirana Wulandari',
    jk: 'Perempuan',
    usia: '28',
    pendidikan: 'D4/S1',
    pekerjaan_kw: 'Staf Administrasi',
    kategori_kerja: 'Staf',
    peran_lainnya: 'Wisatawan Domestik',
    negara: 'Indonesia',
    prov: 'Jawa Timur',
    kab: 'Surabaya',
    tujuan: 'Gandrung Sewu',
    rombongan: '4',
    hadir: '4',
    pp: 'Tidak',
    malam: '2',
    akomodasi: 'Hotel Bintang 1/2/3',
    angkutan: ['Kereta Api'],
    paket: 'Tidak',
    motivasi: 'Menikmati pertunjukan Gandrung Sewu',
    sumber: 'Media sosial',
    kegiatan: ['Wisata kesenian', 'Wisata kuliner'],
    kesan: 'Positif',
    alasan: 'Pertunjukan tari tepi pantai sangat berkesan dan tertib.',
    saran_ada: 'Ya',
    saran_teks: 'Perbanyak petunjuk rute menuju kantong parkir.',
    kontak: '081234520004',
    catatan: 'Responden datang bersama keluarga besar.',
    akomodasi_rp: '1200000',
    makan_rp: '800000',
    kereta_rp: '600000',
    angkot_rp: '150000',
    seni_rp: '300000',
    kuliner_rp: '500000',
    pakaian_rp: '400000',
    belanja_rp: '200000',
    hiburan_rp: '150000',
    lain_rp: '50000'
  },
  {
    nama: 'Fahri Ramadhan',
    jk: 'Laki-laki',
    usia: '21',
    pendidikan: 'SMA/MA/SMK',
    pekerjaan_kw: 'Staf Administrasi',
    kategori_kerja: 'Staf',
    peran_lainnya: 'Pengunjung Pagelaran Tari',
    negara: 'Indonesia',
    prov: 'Jawa Timur',
    kab: 'Malang',
    tujuan: 'Gandrung Sewu',
    rombongan: '2',
    hadir: '2',
    pp: 'Tidak',
    malam: '1',
    akomodasi: 'Pondok Wisata',
    angkutan: ['Kereta Api'],
    paket: 'Tidak',
    motivasi: 'Menikmati pertunjukan Gandrung Sewu',
    sumber: 'Media sosial',
    kegiatan: ['Wisata kesenian', 'Wisata bahari'],
    kesan: 'Positif',
    alasan: 'Atmosfer ribuan penari kompak sangat membanggakan.',
    saran_ada: 'Ya',
    saran_teks: 'Tambah armada shuttle bus dari stasiun kereta.',
    kontak: '081234520005',
    catatan: 'Responden datang memakai kereta api Probowangi.',
    akomodasi_rp: '250000',
    makan_rp: '200000',
    kereta_rp: '180000',
    angkot_rp: '60000',
    seni_rp: '80000',
    kuliner_rp: '120000',
    pakaian_rp: '150000',
    belanja_rp: '50000',
    hiburan_rp: '50000',
    lain_rp: '20000'
  },
  {
    nama: 'Nurul Hidayati',
    jk: 'Perempuan',
    usia: '38',
    pendidikan: 'D1/D2/D3',
    pekerjaan_kw: 'Staf Administrasi',
    kategori_kerja: 'Staf',
    peran_lainnya: 'Pengunjung Rekreasi Budaya',
    negara: 'Indonesia',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    tujuan: 'Gandrung Sewu',
    rombongan: '5',
    hadir: '5',
    pp: 'Tidak',
    malam: '1',
    akomodasi: 'Hotel Bintang 1/2/3',
    angkutan: ['Kereta Api'],
    paket: 'Tidak',
    motivasi: 'Menikmati pertunjukan Gandrung Sewu',
    sumber: 'Media sosial',
    kegiatan: ['Wisata kesenian', 'Wisata kuliner'],
    kesan: 'Positif',
    alasan: 'Bangga seni lokal Banyuwangi tampil megah dan mendunia.',
    saran_ada: 'Ya',
    saran_teks: 'Perbanyak tenda peneduh untuk pengunjung lansia.',
    kontak: '081234520006',
    catatan: 'Responden berdomisili lokal Banyuwangi.',
    akomodasi_rp: '300000',
    makan_rp: '400000',
    kereta_rp: '100000',
    angkot_rp: '50000',
    seni_rp: '150000',
    kuliner_rp: '250000',
    pakaian_rp: '200000',
    belanja_rp: '100000',
    hiburan_rp: '50000',
    lain_rp: '30000'
  },
  {
    nama: 'Rizki Kurniawan',
    jk: 'Laki-laki',
    usia: '29',
    pendidikan: 'D4/S1',
    pekerjaan_kw: 'Staf Administrasi',
    kategori_kerja: 'Staf',
    peran_lainnya: 'Pengamat Seni Nusantara',
    negara: 'Indonesia',
    prov: 'Jawa Tengah',
    kab: 'Semarang',
    tujuan: 'Gandrung Sewu',
    rombongan: '2',
    hadir: '2',
    pp: 'Tidak',
    malam: '2',
    akomodasi: 'Hotel Bintang 1/2/3',
    angkutan: ['Kereta Api'],
    paket: 'Tidak',
    motivasi: 'Menikmati pertunjukan Gandrung Sewu',
    sumber: 'Media sosial',
    kegiatan: ['Wisata kesenian', 'Wisata kuliner'],
    kesan: 'Positif',
    alasan: 'Koreografi ribuan penari sangat rapi dan harmonis.',
    saran_ada: 'Ya',
    saran_teks: 'Pertahankan ketertiban acara di masa mendatang.',
    kontak: '081234520007',
    catatan: 'Responden pertama kali berkunjung ke Banyuwangi.',
    akomodasi_rp: '800000',
    makan_rp: '500000',
    kereta_rp: '550000',
    angkot_rp: '120000',
    seni_rp: '200000',
    kuliner_rp: '300000',
    pakaian_rp: '250000',
    belanja_rp: '150000',
    hiburan_rp: '100000',
    lain_rp: '40000'
  },
  {
    nama: 'Gita Savitri Dewi',
    jk: 'Perempuan',
    usia: '26',
    pendidikan: 'D4/S1',
    pekerjaan_kw: 'Staf Administrasi',
    kategori_kerja: 'Staf',
    peran_lainnya: 'Pecinta Tari Tradisional',
    negara: 'Indonesia',
    prov: 'Bali',
    kab: 'Badung',
    tujuan: 'Gandrung Sewu',
    rombongan: '2',
    hadir: '2',
    pp: 'Tidak',
    malam: '2',
    akomodasi: 'Hotel Bintang 1/2/3',
    angkutan: ['Kereta Api'],
    paket: 'Tidak',
    motivasi: 'Menikmati pertunjukan Gandrung Sewu',
    sumber: 'Media sosial',
    kegiatan: ['Wisata kesenian', 'Wisata bahari'],
    kesan: 'Positif',
    alasan: 'Sangat menginspirasi pelestarian budaya tradisional.',
    saran_ada: 'Ya',
    saran_teks: 'Perbanyak papan informasi bilingual di pintu masuk.',
    kontak: '081234520008',
    catatan: 'Menyeberang lewat pelabuhan Ketapang naik kapal feri.',
    akomodasi_rp: '700000',
    makan_rp: '450000',
    kereta_rp: '200000',
    angkot_rp: '100000',
    seni_rp: '250000',
    kuliner_rp: '350000',
    pakaian_rp: '300000',
    belanja_rp: '150000',
    hiburan_rp: '80000',
    lain_rp: '50000'
  },
  {
    nama: 'Bagus Triyono',
    jk: 'Laki-laki',
    usia: '34',
    pendidikan: 'SMA/MA/SMK',
    pekerjaan_kw: 'Staf Administrasi',
    kategori_kerja: 'Staf',
    peran_lainnya: 'Penonton Festival Gandrung',
    negara: 'Indonesia',
    prov: 'Jawa Timur',
    kab: 'Sidoarjo',
    tujuan: 'Gandrung Sewu',
    rombongan: '3',
    hadir: '3',
    pp: 'Tidak',
    malam: '1',
    akomodasi: 'Hotel Bintang 1/2/3',
    angkutan: ['Kereta Api'],
    paket: 'Tidak',
    motivasi: 'Menikmati pertunjukan Gandrung Sewu',
    sumber: 'Media sosial',
    kegiatan: ['Wisata kesenian', 'Wisata kuliner'],
    kesan: 'Positif',
    alasan: 'Masyarakat Banyuwangi sangat ramah menyambut tamu.',
    saran_ada: 'Ya',
    saran_teks: 'Pengaturan arus keluar lokasi dibuat lebih bertahap.',
    kontak: '081234520009',
    catatan: 'Wawancara berjalan singkat dan komunikatif.',
    akomodasi_rp: '500000',
    makan_rp: '400000',
    kereta_rp: '420000',
    angkot_rp: '80000',
    seni_rp: '150000',
    kuliner_rp: '200000',
    pakaian_rp: '200000',
    belanja_rp: '100000',
    hiburan_rp: '60000',
    lain_rp: '30000'
  },
  {
    nama: 'Larasati Prameswari',
    jk: 'Perempuan',
    usia: '25',
    pendidikan: 'D4/S1',
    pekerjaan_kw: 'Staf Administrasi',
    kategori_kerja: 'Staf',
    peran_lainnya: 'Pengunjung Event Tahunan',
    negara: 'Indonesia',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    tujuan: 'Gandrung Sewu',
    rombongan: '2',
    hadir: '2',
    pp: 'Tidak',
    malam: '1',
    akomodasi: 'Hotel Bintang 1/2/3',
    angkutan: ['Kereta Api'],
    paket: 'Tidak',
    motivasi: 'Menikmati pertunjukan Gandrung Sewu',
    sumber: 'Media sosial',
    kegiatan: ['Wisata kesenian', 'Wisata kuliner'],
    kesan: 'Positif',
    alasan: 'Acara sangat teratur dan penari terlihat penuh semangat.',
    saran_ada: 'Ya',
    saran_teks: 'Jaga kebersihan area pantai pasca pertunjukan.',
    kontak: '081234520010',
    catatan: 'Responden warga asli Banyuwangi.',
    akomodasi_rp: '250000',
    makan_rp: '250000',
    kereta_rp: '100000',
    angkot_rp: '50000',
    seni_rp: '120000',
    kuliner_rp: '180000',
    pakaian_rp: '200000',
    belanja_rp: '80000',
    hiburan_rp: '50000',
    lain_rp: '20000'
  },
  {
    nama: 'Arif Hidayatulloh',
    jk: 'Laki-laki',
    usia: '32',
    pendidikan: 'D4/S1',
    pekerjaan_kw: 'Staf Administrasi',
    kategori_kerja: 'Staf',
    peran_lainnya: 'Penikmat Musik Tradisional',
    negara: 'Indonesia',
    prov: 'Jawa Timur',
    kab: 'Kediri',
    tujuan: 'Gandrung Sewu',
    rombongan: '2',
    hadir: '2',
    pp: 'Tidak',
    malam: '2',
    akomodasi: 'Hotel Bintang 1/2/3',
    angkutan: ['Kereta Api'],
    paket: 'Tidak',
    motivasi: 'Menikmati pertunjukan Gandrung Sewu',
    sumber: 'Media sosial',
    kegiatan: ['Wisata kesenian', 'Wisata kuliner'],
    kesan: 'Positif',
    alasan: 'Iringan gamelan Osing berpadu deburan ombak luar biasa syahdu.',
    saran_ada: 'Ya',
    saran_teks: 'Tambah fasilitas toilet portabel di sekitar area penonton.',
    kontak: '081234520011',
    catatan: 'Sangat menyukai alunan musik gending Gandrung.',
    akomodasi_rp: '850000',
    makan_rp: '450000',
    kereta_rp: '380000',
    angkot_rp: '90000',
    seni_rp: '180000',
    kuliner_rp: '220000',
    pakaian_rp: '260000',
    belanja_rp: '140000',
    hiburan_rp: '90000',
    lain_rp: '40000'
  },
  {
    nama: 'Vina Panduwinata Putri',
    jk: 'Perempuan',
    usia: '29',
    pendidikan: 'D4/S1',
    pekerjaan_kw: 'Staf Administrasi',
    kategori_kerja: 'Staf',
    peran_lainnya: 'Wisatawan Penggemar Budaya',
    negara: 'Indonesia',
    prov: 'DI Yogyakarta',
    kab: 'Sleman',
    tujuan: 'Gandrung Sewu',
    rombongan: '3',
    hadir: '3',
    pp: 'Tidak',
    malam: '2',
    akomodasi: 'Hotel Bintang 1/2/3',
    angkutan: ['Kereta Api'],
    paket: 'Tidak',
    motivasi: 'Mengenal budaya Banyuwangi',
    sumber: 'Media sosial',
    kegiatan: ['Wisata kesenian', 'Wisata bahari'],
    kesan: 'Positif',
    alasan: 'Koreografi ribuan penari kompak dengan formasi dinamis.',
    saran_ada: 'Ya',
    saran_teks: 'Perjelas zonasi tempat duduk penonton agar tertib.',
    kontak: '081234520012',
    catatan: 'Datang khusus dari Yogyakarta naik kereta Sritanjung.',
    akomodasi_rp: '900000',
    makan_rp: '550000',
    kereta_rp: '450000',
    angkot_rp: '120000',
    seni_rp: '250000',
    kuliner_rp: '300000',
    pakaian_rp: '350000',
    belanja_rp: '180000',
    hiburan_rp: '100000',
    lain_rp: '60000'
  },
  {
    nama: 'Wahyu Triyono',
    jk: 'Laki-laki',
    usia: '36',
    pendidikan: 'SMA/MA/SMK',
    pekerjaan_kw: 'Staf Administrasi',
    kategori_kerja: 'Staf',
    peran_lainnya: 'Pengunjung Pagelaran Kolosal',
    negara: 'Indonesia',
    prov: 'Jawa Timur',
    kab: 'Pasuruan',
    tujuan: 'Gandrung Sewu',
    rombongan: '4',
    hadir: '4',
    pp: 'Tidak',
    malam: '1',
    akomodasi: 'Hotel Bintang 1/2/3',
    angkutan: ['Kereta Api'],
    paket: 'Tidak',
    motivasi: 'Menikmati pertunjukan Gandrung Sewu',
    sumber: 'Media sosial',
    kegiatan: ['Wisata kesenian', 'Wisata kuliner'],
    kesan: 'Positif',
    alasan: 'Festival sangat megah dan membawa dampak positif bagi UMKM.',
    saran_ada: 'Ya',
    saran_teks: 'Sediakan pos informasi kesehatan yang lebih merata.',
    kontak: '081234520013',
    catatan: 'Mengapresiasi kebersihan area setelah acara usai.',
    akomodasi_rp: '600000',
    makan_rp: '450000',
    kereta_rp: '320000',
    angkot_rp: '80000',
    seni_rp: '160000',
    kuliner_rp: '240000',
    pakaian_rp: '220000',
    belanja_rp: '130000',
    hiburan_rp: '70000',
    lain_rp: '35000'
  },
  {
    nama: 'Tiara Andini Sari',
    jk: 'Perempuan',
    usia: '22',
    pendidikan: 'SMA/MA/SMK',
    pekerjaan_kw: 'Staf Administrasi',
    kategori_kerja: 'Staf',
    peran_lainnya: 'Penonton Tari Tradisional',
    negara: 'Indonesia',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    tujuan: 'Gandrung Sewu',
    rombongan: '2',
    hadir: '2',
    pp: 'Tidak',
    malam: '1',
    akomodasi: 'Hotel Bintang 1/2/3',
    angkutan: ['Kereta Api'],
    paket: 'Tidak',
    motivasi: 'Menikmati pertunjukan Gandrung Sewu',
    sumber: 'Media sosial',
    kegiatan: ['Wisata kesenian', 'Wisata kuliner'],
    kesan: 'Positif',
    alasan: 'Senang bisa menyaksikan ribuan penari tampil serentak di pantai.',
    saran_ada: 'Ya',
    saran_teks: 'Perbanyak kantong air bersih untuk membasuh tangan.',
    kontak: '081234520014',
    catatan: 'Warga lokal Genteng Banyuwangi.',
    akomodasi_rp: '250000',
    makan_rp: '220000',
    kereta_rp: '90000',
    angkot_rp: '40000',
    seni_rp: '110000',
    kuliner_rp: '160000',
    pakaian_rp: '180000',
    belanja_rp: '70000',
    hiburan_rp: '40000',
    lain_rp: '20000'
  },
  {
    nama: 'Dodi Firmansyah',
    jk: 'Laki-laki',
    usia: '31',
    pendidikan: 'D4/S1',
    pekerjaan_kw: 'Staf Administrasi',
    kategori_kerja: 'Staf',
    peran_lainnya: 'Wisatawan Pecinta Budaya',
    negara: 'Indonesia',
    prov: 'Jawa Barat',
    kab: 'Bandung',
    tujuan: 'Gandrung Sewu',
    rombongan: '2',
    hadir: '2',
    pp: 'Tidak',
    malam: '3',
    akomodasi: 'Hotel Bintang 4/5',
    angkutan: ['Kereta Api'],
    paket: 'Tidak',
    motivasi: 'Mengenal budaya Banyuwangi',
    sumber: 'Media sosial',
    kegiatan: ['Wisata kesenian', 'Wisata bahari'],
    kesan: 'Positif',
    alasan: 'Atraksi budaya kolosal terbaik dengan latar Selat Bali nan indah.',
    saran_ada: 'Ya',
    saran_teks: 'Perbanyak penerangan jalan menuju pintu keluar pasca acara.',
    kontak: '081234520015',
    catatan: 'Wisatawan asal Bandung yang sangat terkesan.',
    akomodasi_rp: '1800000',
    makan_rp: '850000',
    kereta_rp: '750000',
    angkot_rp: '160000',
    seni_rp: '400000',
    kuliner_rp: '350000',
    pakaian_rp: '450000',
    belanja_rp: '250000',
    hiburan_rp: '150000',
    lain_rp: '80000'
  },
  {
    nama: 'Mega Utami Putri',
    jk: 'Perempuan',
    usia: '27',
    pendidikan: 'D4/S1',
    pekerjaan_kw: 'Staf Administrasi',
    kategori_kerja: 'Staf',
    peran_lainnya: 'Pengunjung Pagelaran Kolosal',
    negara: 'Indonesia',
    prov: 'Jawa Timur',
    kab: 'Surabaya',
    tujuan: 'Gandrung Sewu',
    rombongan: '3',
    hadir: '3',
    pp: 'Tidak',
    malam: '2',
    akomodasi: 'Hotel Bintang 1/2/3',
    angkutan: ['Kereta Api'],
    paket: 'Tidak',
    motivasi: 'Menikmati pertunjukan Gandrung Sewu',
    sumber: 'Media sosial',
    kegiatan: ['Wisata kesenian', 'Wisata kuliner'],
    kesan: 'Positif',
    alasan: 'Penyelenggaraan sangat tertib dan tertata apik.',
    saran_ada: 'Ya',
    saran_teks: 'Perbanyak loket masuk untuk memecah antrean.',
    kontak: '081234520016',
    catatan: 'Mengapresiasi keramahan petugas di lokasi.',
    akomodasi_rp: '950000',
    makan_rp: '500000',
    kereta_rp: '420000',
    angkot_rp: '110000',
    seni_rp: '220000',
    kuliner_rp: '280000',
    pakaian_rp: '300000',
    belanja_rp: '160000',
    hiburan_rp: '90000',
    lain_rp: '45000'
  },
  {
    nama: 'Rahmat Santoso',
    jk: 'Laki-laki',
    usia: '42',
    pendidikan: 'SMA/MA/SMK',
    pekerjaan_kw: 'Staf Administrasi',
    kategori_kerja: 'Staf',
    peran_lainnya: 'Penonton Acara Budaya',
    negara: 'Indonesia',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    tujuan: 'Gandrung Sewu',
    rombongan: '4',
    hadir: '4',
    pp: 'Tidak',
    malam: '1',
    akomodasi: 'Hotel Bintang 1/2/3',
    angkutan: ['Kereta Api'],
    paket: 'Tidak',
    motivasi: 'Menikmati pertunjukan Gandrung Sewu',
    sumber: 'Media sosial',
    kegiatan: ['Wisata kesenian', 'Wisata kuliner'],
    kesan: 'Positif',
    alasan: 'Tarian kolosal Gandrung Sewu semakin berkelas tiap tahunnya.',
    saran_ada: 'Ya',
    saran_teks: 'Pertahankan kualitas penyelenggaraan di tahun depan.',
    kontak: '081234520017',
    catatan: 'Rutin menonton Gandrung Sewu setiap tahun.',
    akomodasi_rp: '450000',
    makan_rp: '380000',
    kereta_rp: '120000',
    angkot_rp: '60000',
    seni_rp: '170000',
    kuliner_rp: '230000',
    pakaian_rp: '210000',
    belanja_rp: '120000',
    hiburan_rp: '60000',
    lain_rp: '30000'
  },
  {
    nama: 'Siti Aminah',
    jk: 'Perempuan',
    usia: '33',
    pendidikan: 'D4/S1',
    pekerjaan_kw: 'Staf Administrasi',
    kategori_kerja: 'Staf',
    peran_lainnya: 'Wisatawan Penikmat Budaya',
    negara: 'Indonesia',
    prov: 'Jawa Tengah',
    kab: 'Solo',
    tujuan: 'Gandrung Sewu',
    rombongan: '2',
    hadir: '2',
    pp: 'Tidak',
    malam: '2',
    akomodasi: 'Hotel Bintang 1/2/3',
    angkutan: ['Kereta Api'],
    paket: 'Tidak',
    motivasi: 'Mengenal budaya Banyuwangi',
    sumber: 'Media sosial',
    kegiatan: ['Wisata kesenian', 'Wisata kuliner'],
    kesan: 'Positif',
    alasan: 'Seni tari Banyuwangi memiliki daya pikat magis yang mempesona.',
    saran_ada: 'Ya',
    saran_teks: 'Perbanyak tempat duduk berbayar bagi penonton yang ingin nyaman.',
    kontak: '081234520018',
    catatan: 'Penikmat seni tari tradisional nusantara.',
    akomodasi_rp: '800000',
    makan_rp: '480000',
    kereta_rp: '520000',
    angkot_rp: '100000',
    seni_rp: '210000',
    kuliner_rp: '260000',
    pakaian_rp: '270000',
    belanja_rp: '140000',
    hiburan_rp: '80000',
    lain_rp: '40000'
  },
  {
    nama: 'Eko Sulistyo Utomo',
    jk: 'Laki-laki',
    usia: '28',
    pendidikan: 'D4/S1',
    pekerjaan_kw: 'Staf Administrasi',
    kategori_kerja: 'Staf',
    peran_lainnya: 'Pengunjung Festival Kesenian',
    negara: 'Indonesia',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    tujuan: 'Gandrung Sewu',
    rombongan: '2',
    hadir: '2',
    pp: 'Tidak',
    malam: '1',
    akomodasi: 'Hotel Bintang 1/2/3',
    angkutan: ['Kereta Api'],
    paket: 'Tidak',
    motivasi: 'Menikmati pertunjukan Gandrung Sewu',
    sumber: 'Media sosial',
    kegiatan: ['Wisata kesenian', 'Wisata kuliner'],
    kesan: 'Positif',
    alasan: 'Kostum omprok dan kain batik penari sangat menawan.',
    saran_ada: 'Ya',
    saran_teks: 'Penataan stan UMKM di sekitar pantai dibuat lebih rapi.',
    kontak: '081234520019',
    catatan: 'Mengajak kerabat dari luar kota untuk menonton.',
    akomodasi_rp: '350000',
    makan_rp: '300000',
    kereta_rp: '100000',
    angkot_rp: '50000',
    seni_rp: '130000',
    kuliner_rp: '190000',
    pakaian_rp: '200000',
    belanja_rp: '90000',
    hiburan_rp: '50000',
    lain_rp: '25000'
  },
  {
    nama: 'Anisa Rahmawati',
    jk: 'Perempuan',
    usia: '24',
    pendidikan: 'D4/S1',
    pekerjaan_kw: 'Staf Administrasi',
    kategori_kerja: 'Staf',
    peran_lainnya: 'Penonton Tari Tradisional',
    negara: 'Indonesia',
    prov: 'Bali',
    kab: 'Denpasar',
    tujuan: 'Gandrung Sewu',
    rombongan: '3',
    hadir: '3',
    pp: 'Tidak',
    malam: '2',
    akomodasi: 'Hotel Bintang 1/2/3',
    angkutan: ['Kereta Api'],
    paket: 'Tidak',
    motivasi: 'Menikmati pertunjukan Gandrung Sewu',
    sumber: 'Media sosial',
    kegiatan: ['Wisata kesenian', 'Wisata bahari'],
    kesan: 'Positif',
    alasan: 'Festival budaya terbaik di Jawa Timur dengan pesona pantai eksotis.',
    saran_ada: 'Ya',
    saran_teks: 'Sediakan shuttle bus khusus penyeberangan Ketapang.',
    kontak: '081234520020',
    catatan: 'Sangat puas dengan penyelenggaraan acara tahun ini.',
    akomodasi_rp: '750000',
    makan_rp: '460000',
    kereta_rp: '250000',
    angkot_rp: '90000',
    seni_rp: '230000',
    kuliner_rp: '320000',
    pakaian_rp: '280000',
    belanja_rp: '140000',
    hiburan_rp: '75000',
    lain_rp: '45000'
  }
];

async function fillAndSubmitSinglePengunjung(browser, d, idx) {
  console.log(`\n===========================================================`);
  console.log(`[PENGUNJUNG #${idx}] Memproses: ${d.nama}...`);
  console.log(`===========================================================`);

  const context = await browser.newContext({ viewport: null });
  const page = await context.newPage();

  try {
    await page.goto(URL_PENGUNJUNG, { waitUntil: 'load', timeout: 60000 });
    await page.waitForSelector('#fasih-form', { timeout: 120000 });

    async function pickCombobox(holderId, keyword) {
      const holder = await page.$(`#${holderId}`);
      if (!holder) return false;
      await holder.scrollIntoViewIfNeeded();
      await page.waitForTimeout(150);
      const ta = await holder.$('textarea, input[type="text"]');
      if (!ta) return false;
      await ta.click();
      await ta.fill(keyword);
      await page.waitForTimeout(600);

      const picked = await page.evaluate(async (kw) => {
        const dialog = document.querySelector('[role="dialog"][data-expanded], [role="dialog"][id*="popover"], [role="listbox"]');
        if (!dialog) return null;
        const items = Array.from(dialog.querySelectorAll('li, [role="option"], [data-key]'));
        const found = items.find(el => el.innerText.toLowerCase().includes(kw.toLowerCase()));
        if (found) {
          const text = found.innerText.trim();
          const key = found.getAttribute('data-key');
          found.click();
          return { key, text };
        }
        return null;
      }, keyword);

      await page.waitForTimeout(800);
      await page.keyboard.press('Escape').catch(() => {});
      return picked;
    }

    async function pickDropdown(holderId, keyword) {
      const holder = await page.$(`#${holderId}`);
      if (!holder) return false;
      await holder.scrollIntoViewIfNeeded();
      await page.waitForTimeout(150);
      const btn = await holder.$('button');
      if (!btn) return false;
      await btn.click();
      await page.waitForTimeout(400);

      const picked = await page.evaluate(async (kw) => {
        const dialog = document.querySelector('[role="dialog"][data-expanded], [role="dialog"][id*="popover"], [role="listbox"]');
        if (!dialog) return null;
        const scrollable = dialog.querySelector('.tw\\:overflow-auto, .tw\\:overflow-y-auto') || dialog;

        for (let i = 0; i < 90; i++) {
          const items = Array.from(dialog.querySelectorAll('li, [role="option"], [data-key]'));
          const found = items.find(el => el.innerText.toLowerCase().includes(kw.toLowerCase()));
          if (found) {
            const text = found.innerText.trim();
            const key = found.getAttribute('data-key');
            found.click();
            return { key, text };
          }
          scrollable.scrollTop += 260;
          scrollable.dispatchEvent(new Event('scroll', { bubbles: true }));
          await new Promise(r => setTimeout(r, 40));
        }
        return null;
      }, keyword);

      await page.waitForTimeout(600);
      await page.keyboard.press('Escape').catch(() => {});
      return picked;
    }

    async function fillInput(dataKey, val) {
      const holder = await page.$(`#${dataKey}`);
      if (!holder) return false;
      const input = await holder.$('input[type="text"], input:not([type]), textarea');
      if (!input) return false;
      await holder.scrollIntoViewIfNeeded();
      await input.click();
      await input.fill(String(val));
      await page.keyboard.press('Tab');
      await page.waitForTimeout(80);
      return true;
    }

    async function pickRadio(dataKey, labelText) {
      const holder = await page.$(`#${dataKey}`);
      if (!holder) return false;
      await holder.scrollIntoViewIfNeeded();
      const clicked = await page.evaluate(({ key, txt }) => {
        const h = document.querySelector(`#${key}`);
        if (!h) return false;
        const labels = Array.from(h.querySelectorAll('label'));
        const found = labels.find(l => l.innerText.toLowerCase().includes(txt.toLowerCase()));
        if (found) {
          found.click();
          return true;
        }
        return false;
      }, { key: dataKey, txt: labelText });
      await page.waitForTimeout(100);
      return clicked;
    }

    async function pickCheckbox(dataKey, labelText) {
      const holder = await page.$(`#${dataKey}`);
      if (!holder) return false;
      await holder.scrollIntoViewIfNeeded();
      const clicked = await page.evaluate(({ key, txt }) => {
        const h = document.querySelector(`#${key}`);
        if (!h) return false;
        const labels = Array.from(h.querySelectorAll('label'));
        const found = labels.find(l => l.innerText.toLowerCase().includes(txt.toLowerCase()));
        if (found) {
          found.click();
          return true;
        }
        return false;
      }, { key: dataKey, txt: labelText });
      await page.waitForTimeout(100);
      return clicked;
    }

    async function goNext() {
      const nextBtn = await page.$('#fasih-form-nav-next-button');
      if (nextBtn && await nextBtn.isVisible()) {
        await nextBtn.click({ force: true });
        await page.waitForTimeout(600);
        return true;
      }
      return false;
    }

    // 1. Pengantar
    await goNext();

    // 2. Karakteristik
    await fillInput('nama_responden', d.nama);
    await pickRadio('jenis_kelamin', d.jk);
    await fillInput('usia_responden', d.usia);
    await pickRadio('pendidikan_tertinggi', d.pendidikan);
    await pickRadio('aktivitas_utama', 'Bekerja');
    await page.waitForTimeout(300);

    await pickCombobox('pekerjaan_utama', d.pekerjaan_kw);
    await page.waitForTimeout(200);
    await pickRadio('kategori_pekerjaan', d.kategori_kerja);

    await pickRadio('peran_utama', 'Lainnya');
    await page.waitForTimeout(300);
    await fillInput('peran_utama_lainnya', d.peran_lainnya);

    await page.waitForTimeout(600);
    await pickCombobox('asal_negara', d.negara);
    await page.waitForTimeout(800);
    await pickCombobox('provinsi_tinggal', d.prov);
    await page.waitForTimeout(800);
    await pickCombobox('kabupaten_tinggal', d.kab);
    await page.waitForTimeout(300);
    await goNext();

    // 3. Perjalanan
    await pickDropdown('tujuan_utama_perjalanan', d.tujuan);
    await fillInput('total_anggota_rombongan', d.rombongan);
    await fillInput('jumlah_hadir_event', d.hadir);
    await pickRadio('perjalanan_pulang_pergi', d.pp);
    if (d.pp === 'Tidak') {
      await page.waitForTimeout(300);
      await fillInput('lama_malam_perjalanan', d.malam);
      await pickRadio('akomodasi_utama', d.akomodasi);
    }
    for (const a of d.angkutan) {
      await pickCheckbox('angkutan_digunakan', a);
    }
    await pickRadio('beli_paket_wisata', d.paket);
    await page.waitForTimeout(300);
    await goNext();

    // 4. Motivasi
    await pickRadio('motivasi_utama', d.motivasi);
    await pickRadio('sumber_informasi', d.sumber);
    for (const k of d.kegiatan) {
      await pickCheckbox('kegiatan_selama_perjalanan', k);
    }
    await pickRadio('kesan_kunjungan', d.kesan);
    await fillInput('alasan_kesan', d.alasan);
    await pickRadio('niat_ikut_kembali', 'Ya');
    await pickRadio('niat_mengajak_orang', 'Ya');
    await pickRadio('berbagi_pengalaman_medsos', 'Ya');
    await page.waitForTimeout(300);
    await goNext();

    // 5. Pengeluaran
    await fillInput('pengeluaran_akomodasi', d.akomodasi_rp || '0');
    await fillInput('pengeluaran_makan_minum', d.makan_rp || '0');
    await fillInput('biaya_angkutan_udara', '0');
    await fillInput('biaya_angkutan_laut', '0');
    await fillInput('biaya_angkutan_penyeberangan', '0');
    await fillInput('biaya_angkutan_kereta', d.kereta_rp || '0');
    await fillInput('biaya_angkutan_umum', d.angkot_rp || '0');
    await fillInput('biaya_angkutan_pribadi', '0');
    await fillInput('biaya_angkutan_sewa', '0');
    await fillInput('biaya_kerajinan_seni', d.seni_rp || '0');
    await fillInput('biaya_kuliner_khas', d.kuliner_rp || '0');
    await fillInput('biaya_pakaian_tekstil', d.pakaian_rp || '0');
    await fillInput('biaya_produk_kecantikan', '0');
    await fillInput('biaya_produk_khas', '100000');
    await fillInput('pengeluaran_belanja', d.belanja_rp || '0');
    await fillInput('pengeluaran_hiburan_rekreasi', d.hiburan_rp || '0');
    await fillInput('pengeluaran_olahraga', '0');
    await fillInput('pengeluaran_kesehatan_kecantikan', '0');
    await fillInput('pengeluaran_pemandu_wisata', '0');
    await fillInput('pengeluaran_biaya_lainnya', d.lain_rp || '0');
    await page.waitForTimeout(300);
    await goNext();

    // 6. Saran
    await pickRadio('memiliki_saran_perbaikan', d.saran_ada);
    if (d.saran_ada === 'Ya') {
      await fillInput('uraian_saran_perbaikan', d.saran_teks || 'Tingkatkan kenyamanan fasilitas umum.');
    }
    await fillInput('nomor_kontak_responden', d.kontak);
    await page.waitForTimeout(300);
    await goNext();

    // 7. Catatan
    await fillInput('catatan_petugas_survei', d.catatan);
    await page.waitForTimeout(400);

    // Buka Modal Kirim
    await page.evaluate(() => {
      const b = Array.from(document.querySelectorAll('button')).find(x => x.innerText.trim() === 'Kirim');
      if (b) b.click();
    });
    await page.waitForTimeout(1500);

    const submitClicked = await page.evaluate(() => {
      const d = document.querySelector('div[role="dialog"]');
      if (!d) return false;
      const btns = Array.from(d.querySelectorAll('button'));
      const kirim = btns.find(b => b.innerText.trim() === 'Kirim');
      if (kirim && !kirim.disabled) {
        kirim.click();
        return true;
      }
      return false;
    });

    if (!submitClicked) {
      const errText = await page.evaluate(() => document.querySelector('div[role="dialog"]')?.innerText);
      throw new Error(`Modal belum clean: ${errText?.replace(/\n+/g, ' ')}`);
    }

    await page.waitForTimeout(1000);

    // Konfirmasi Ya
    await page.evaluate(() => {
      const dialogs = document.querySelectorAll('div[role="dialog"]');
      const active = dialogs[dialogs.length - 1];
      if (active) {
        const btn = Array.from(active.querySelectorAll('button')).find(b => b.innerText.trim() === 'Ya' || b.innerText.trim() === 'Konfirmasi');
        if (btn) btn.click();
      }
    });

    console.log('  Menunggu konfirmasi submit dan redirect server...');
    await page.waitForURL('**/post/**', { timeout: 30000 });
    const finalUrl = page.url();
    const match = finalUrl.match(/\/post\/([a-f0-9\-]+)/i);
    const submittedAssignmentId = match ? match[1] : 'unknown';

    console.log(`  🎉 SUBMIT SUKSES! Assignment ID baru: ${submittedAssignmentId}`);
    console.log(`  URL Post: ${finalUrl}`);

    await context.close();
    return { ok: true, assignmentId: submittedAssignmentId };
  } catch (err) {
    console.error(`  ❌ Gagal pada ${d.nama}: ${err.message}`);
    await context.close();
    return { ok: false, error: err.message };
  }
}

(async () => {
  const browser = await pw.chromium.launch({
    headless: false,
    args: ['--start-maximized']
  });

  console.log(`===========================================================`);
  console.log(`[START] SUBMIT 20 DATA PENGUNJUNG VARIATIF (ASSIGNMENT UNIK)`);
  console.log(`===========================================================`);

  let results = [];
  for (let i = 0; i < PENGUNJUNG_BATCH.length; i++) {
    const idx = 1 + i;
    const res = await fillAndSubmitSinglePengunjung(browser, PENGUNJUNG_BATCH[i], idx);
    if (res.ok) {
      results.push({
        index: idx,
        nama: PENGUNJUNG_BATCH[i].nama,
        assignmentId: res.assignmentId
      });
    }
    await new Promise(r => setTimeout(r, 2000));
  }

  console.log(`\n===========================================================`);
  console.log(`[SELESAI BATCH PENGUNJUNG] Berhasil terkirim unik: ${results.length} / ${PENGUNJUNG_BATCH.length}`);
  results.forEach(r => console.log(`  ${r.index}. [${r.assignmentId}] ${r.nama}`));
  console.log(`===========================================================`);

  await browser.close();
})();
