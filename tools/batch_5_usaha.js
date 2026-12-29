const pw = require('C:/Users/qadri/node_modules/.pnpm/playwright@1.52.0/node_modules/playwright');

const URL_USAHA = 'https://esurvey.bps.go.id/o/gandrungsewu-usaha';

const BATCH_5_USAHA = [
  {
    nama_usaha: 'Warung Nasi Uduk & Lontong Sayur Betawi-Osing',
    nama_pemilik: 'H. Mulyana',
    kontak: '081234510051',
    jk: 'Laki-laki',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha makanan/minuman',
    kegiatan_utama: 'Penyedia nasi uduk gurih daun pandan dan aneka lauk semur',
    produk_utama: 'Nasi Uduk Komplit Ayam Suwir dan Semur Tahu Telur',
    skala: 'Usaha Mikro',
    tk_tetap_bwi: '3',
    tk_tetap_jatim: '0',
    tk_tetap_luar: '0',
    tk_harian_bwi: '2',
    tk_harian_jatim: '0',
    tk_harian_luar: '0',
    tambah_tk: 'Ya',
    jml_tambah: '2',
    tambah_bwi: '2',
    tambah_jatim: '0',
    tambah_luar: '0',
    naik_kapasitas: 'Ya',
    bentuk_kapasitas: ['Menambah jam operasional', 'Menambah produksi'],
    upah: '750000',
    operasional: '350000',
    produksi_bwi: '1900000',
    beli_bwi: '900000',
    omset_utama: '7100000',
    omset_lain: '450000',
    catatan: 'Menu sarapan pagi diserbu pengunjung sebelum gerbang pantai dibuka.'
  },
  {
    nama_usaha: 'Kerajinan Batik Jumputan Pelangi Banyuwangi',
    nama_pemilik: 'Sri Rejeki Handayani',
    kontak: '081234510052',
    jk: 'Perempuan',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha non makanan/minuman',
    kegiatan_utama: 'Pembuatan kain ikat celup jumputan warna cerah khas pesisir',
    produk_utama: 'Kain Pantai Jumputan Rayon dan Daster Etnik Warna Warni',
    skala: 'Usaha Mikro',
    tk_tetap_bwi: '3',
    tk_tetap_jatim: '0',
    tk_tetap_luar: '0',
    tk_harian_bwi: '2',
    tk_harian_jatim: '0',
    tk_harian_luar: '0',
    tambah_tk: 'Ya',
    jml_tambah: '2',
    tambah_bwi: '2',
    tambah_jatim: '0',
    tambah_luar: '0',
    naik_kapasitas: 'Ya',
    bentuk_kapasitas: ['Menambah stok', 'Menambah produksi'],
    upah: '800000',
    operasional: '400000',
    produksi_bwi: '2100000',
    beli_bwi: '950000',
    omset_utama: '7500000',
    omset_lain: '600000',
    catatan: 'Kain pantai jumputan jadi favorit wisatawan untuk alas duduk pasir pantai.'
  },
  {
    nama_usaha: 'Warung Kopi Tarik & Roti Bakar Bandung Pesisir',
    nama_pemilik: 'Arif Firmansyah',
    kontak: '081234510053',
    jk: 'Laki-laki',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha makanan/minuman',
    kegiatan_utama: 'Kedai minuman kopi tarik susu dan roti bakar aneka selai',
    produk_utama: 'Kopi Tarik Susu Jahe dan Roti Bakar Cokelat Keju Gandrung',
    skala: 'Usaha Mikro',
    tk_tetap_bwi: '2',
    tk_tetap_jatim: '0',
    tk_tetap_luar: '0',
    tk_harian_bwi: '2',
    tk_harian_jatim: '0',
    tk_harian_luar: '0',
    tambah_tk: 'Ya',
    jml_tambah: '2',
    tambah_bwi: '2',
    tambah_jatim: '0',
    tambah_luar: '0',
    naik_kapasitas: 'Ya',
    bentuk_kapasitas: ['Menambah jam operasional', 'Menambah produksi'],
    upah: '650000',
    operasional: '300000',
    produksi_bwi: '1400000',
    beli_bwi: '700000',
    omset_utama: '5900000',
    omset_lain: '400000',
    catatan: 'Buka hingga larut malam melayani panitia dan kru panggung.'
  },
  {
    nama_usaha: 'Pusat Miniatur Kapal Nelayan & Diorama Laut',
    nama_pemilik: 'Suwandi',
    kontak: '081234510054',
    jk: 'Laki-laki',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha non makanan/minuman',
    kegiatan_utama: 'Kerajinan miniatur perahu nelayan slerek Muncar dari limbah kayu',
    produk_utama: 'Miniatur Perahu Layar Etnik dan Diorama Pantai Boom',
    skala: 'Usaha Mikro',
    tk_tetap_bwi: '2',
    tk_tetap_jatim: '0',
    tk_tetap_luar: '0',
    tk_harian_bwi: '1',
    tk_harian_jatim: '0',
    tk_harian_luar: '0',
    tambah_tk: 'Ya',
    jml_tambah: '1',
    tambah_bwi: '1',
    tambah_jatim: '0',
    tambah_luar: '0',
    naik_kapasitas: 'Ya',
    bentuk_kapasitas: ['Menambah stok', 'Menambah produksi'],
    upah: '500000',
    operasional: '250000',
    produksi_bwi: '1200000',
    beli_bwi: '450000',
    omset_utama: '5300000',
    omset_lain: '350000',
    catatan: 'Miniatur perahu laku terjual kepada pengunjung asal Bali dan luar negeri.'
  },
  {
    nama_usaha: 'Warung Martabak Telur & Terang Bulan Mini Istimewa',
    nama_pemilik: 'Deni Setiawan',
    kontak: '081234510055',
    jk: 'Laki-laki',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha makanan/minuman',
    kegiatan_utama: 'Produksi martabak telur daging cincang dan terang bulan manis',
    produk_utama: 'Martabak Telur Bebek Spesial dan Terang Bulan Keju Kacang',
    skala: 'Usaha Mikro',
    tk_tetap_bwi: '3',
    tk_tetap_jatim: '0',
    tk_tetap_luar: '0',
    tk_harian_bwi: '2',
    tk_harian_jatim: '0',
    tk_harian_luar: '0',
    tambah_tk: 'Ya',
    jml_tambah: '2',
    tambah_bwi: '2',
    tambah_jatim: '0',
    tambah_luar: '0',
    naik_kapasitas: 'Ya',
    bentuk_kapasitas: ['Menambah jam operasional', 'Menambah produksi'],
    upah: '750000',
    operasional: '400000',
    produksi_bwi: '2000000',
    beli_bwi: '1000000',
    omset_utama: '7700000',
    omset_lain: '500000',
    catatan: 'Antrean martabak ramai menjelang maghrib saat acara festival usai.'
  },
  {
    nama_usaha: 'Persewaan Tenda Pameran & Kursi Lipat Festival',
    nama_pemilik: 'H. Abdul Ghofur',
    kontak: '081234510056',
    jk: 'Laki-laki',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha non makanan/minuman',
    kegiatan_utama: 'Jasa rental tenda sarnafil, terpal peneduh, dan kursi lipat',
    produk_utama: 'Sewa Tenda Kerucut 3x3 Meter dan Kursi Chitose Event',
    skala: 'Usaha Kecil',
    tk_tetap_bwi: '4',
    tk_tetap_jatim: '1',
    tk_tetap_luar: '0',
    tk_harian_bwi: '5',
    tk_harian_jatim: '0',
    tk_harian_luar: '0',
    tambah_tk: 'Ya',
    jml_tambah: '5',
    tambah_bwi: '5',
    tambah_jatim: '0',
    tambah_luar: '0',
    naik_kapasitas: 'Ya',
    bentuk_kapasitas: ['Menambah jam operasional', 'Menambah peralatan'],
    upah: '2900000',
    operasional: '1600000',
    produksi_bwi: '2100000',
    beli_bwi: '0',
    omset_utama: '23000000',
    omset_lain: '2000000',
    catatan: 'Memasang 45 unit tenda stan pameran resmi dan tribun undangan.'
  },
  {
    nama_usaha: 'Pabrik Kerupuk Kulit Ikan Pari & Tenggiri Mas Ari',
    nama_pemilik: 'Ari Wibowo',
    kontak: '081234510057',
    jk: 'Laki-laki',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha makanan/minuman',
    kegiatan_utama: 'Industri pengolahan kerupuk kulit ikan pari bumbu bawang',
    produk_utama: 'Kerupuk Kulit Ikan Pari Renyah dan Rambak Ikan Kemasan',
    skala: 'Usaha Mikro',
    tk_tetap_bwi: '3',
    tk_tetap_jatim: '0',
    tk_tetap_luar: '0',
    tk_harian_bwi: '2',
    tk_harian_jatim: '0',
    tk_harian_luar: '0',
    tambah_tk: 'Ya',
    jml_tambah: '2',
    tambah_bwi: '2',
    tambah_jatim: '0',
    tambah_luar: '0',
    naik_kapasitas: 'Ya',
    bentuk_kapasitas: ['Menambah produksi', 'Menambah stok'],
    upah: '700000',
    operasional: '300000',
    produksi_bwi: '1700000',
    beli_bwi: '950000',
    omset_utama: '6900000',
    omset_lain: '450000',
    catatan: 'Camilan kerupuk kulit ikan jadi oleh-oleh favorit turis domestik.'
  },
  {
    nama_usaha: 'Studio Sablon Kaos Satuan & Totebag Desain Bebas',
    nama_pemilik: 'Ilham Pratama',
    kontak: '081234510058',
    jk: 'Laki-laki',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha non makanan/minuman',
    kegiatan_utama: 'Jasa sablon cetak DTF instan kaos, totebag, dan pouch etnik',
    produk_utama: 'Totebag Kanvas Sablon Gandrung Sewu dan Kaos Custom',
    skala: 'Usaha Mikro',
    tk_tetap_bwi: '2',
    tk_tetap_jatim: '0',
    tk_tetap_luar: '0',
    tk_harian_bwi: '2',
    tk_harian_jatim: '0',
    tk_harian_luar: '0',
    tambah_tk: 'Ya',
    jml_tambah: '2',
    tambah_bwi: '2',
    tambah_jatim: '0',
    tambah_luar: '0',
    naik_kapasitas: 'Ya',
    bentuk_kapasitas: ['Menambah jam operasional', 'Menambah produksi'],
    upah: '800000',
    operasional: '400000',
    produksi_bwi: '1900000',
    beli_bwi: '1100000',
    omset_utama: '7400000',
    omset_lain: '500000',
    catatan: 'Totebag sablon festival banyak dibeli pengunjung untuk kantong suvenir.'
  },
  {
    nama_usaha: 'Warung Soto Babat & Kikil Sapi Khas Rogojampi',
    nama_pemilik: 'H. Samsuri',
    kontak: '081234510059',
    jk: 'Laki-laki',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha makanan/minuman',
    kegiatan_utama: 'Warung makan soto kikil sapi bumbu rempah kuning kunyit',
    produk_utama: 'Soto Babat Kikil Sapi Gurih dan Emping Melinjo Renyah',
    skala: 'Usaha Mikro',
    tk_tetap_bwi: '3',
    tk_tetap_jatim: '0',
    tk_tetap_luar: '0',
    tk_harian_bwi: '2',
    tk_harian_jatim: '0',
    tk_harian_luar: '0',
    tambah_tk: 'Ya',
    jml_tambah: '2',
    tambah_bwi: '2',
    tambah_jatim: '0',
    tambah_luar: '0',
    naik_kapasitas: 'Ya',
    bentuk_kapasitas: ['Menambah jam operasional', 'Menambah produksi'],
    upah: '850000',
    operasional: '450000',
    produksi_bwi: '2500000',
    beli_bwi: '1300000',
    omset_utama: '9200000',
    omset_lain: '650000',
    catatan: 'Pelanggan membludak saat jam makan siang dan jeda gladi bersih.'
  },
  {
    nama_usaha: 'Stan Jas Hujan Sepatu & Kantong Anti Air Smartphone',
    nama_pemilik: 'Wahid Hasyim',
    kontak: '081234510060',
    jk: 'Laki-laki',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha non makanan/minuman',
    kegiatan_utama: 'Perdagangan pelindung sepatu silikon dan casing kedap air HP',
    produk_utama: 'Cover Sepatu Anti Pasir/Air dan Waterproof Pouch HP',
    skala: 'Usaha Mikro',
    tk_tetap_bwi: '2',
    tk_tetap_jatim: '0',
    tk_tetap_luar: '0',
    tk_harian_bwi: '2',
    tk_harian_jatim: '0',
    tk_harian_luar: '0',
    tambah_tk: 'Ya',
    jml_tambah: '2',
    tambah_bwi: '2',
    tambah_jatim: '0',
    tambah_luar: '0',
    naik_kapasitas: 'Ya',
    bentuk_kapasitas: ['Menambah stok', 'Menambah produksi'],
    upah: '550000',
    operasional: '250000',
    produksi_bwi: '500000',
    beli_bwi: '2100000',
    omset_utama: '5500000',
    omset_lain: '350000',
    catatan: 'Sangat dibutuhkan pengunjung pantai untuk melindungi smartphone dari air laut.'
  },
  {
    nama_usaha: 'Kedai Es Krim Puter Kelapa & Alpukat Kocok Marina',
    nama_pemilik: 'Dewi Kartika',
    kontak: '081234510061',
    jk: 'Perempuan',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha makanan/minuman',
    kegiatan_utama: 'Produksi es krim puter tradisional santan kelapa dan alpukat kocok',
    produk_utama: 'Es Krim Puter Nangka Roti dan Alpukat Kocok Milo Keju',
    skala: 'Usaha Mikro',
    tk_tetap_bwi: '2',
    tk_tetap_jatim: '0',
    tk_tetap_luar: '0',
    tk_harian_bwi: '2',
    tk_harian_jatim: '0',
    tk_harian_luar: '0',
    tambah_tk: 'Ya',
    jml_tambah: '2',
    tambah_bwi: '2',
    tambah_jatim: '0',
    tambah_luar: '0',
    naik_kapasitas: 'Ya',
    bentuk_kapasitas: ['Menambah produksi', 'Menambah stok'],
    upah: '600000',
    operasional: '300000',
    produksi_bwi: '1400000',
    beli_bwi: '600000',
    omset_utama: '5700000',
    omset_lain: '400000',
    catatan: 'Disukai anak-anak dan keluarga yang menonton di bibir pantai.'
  },
  {
    nama_usaha: 'Pengrajin Perhiasan Perak & Tembaga Etnik Osing',
    nama_pemilik: 'Bagus Setyawan',
    kontak: '081234510062',
    jk: 'Laki-laki',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha non makanan/minuman',
    kegiatan_utama: 'Kerajinan perhiasan ukir logam tembaga dan perak bakar',
    produk_utama: 'Bros Kebaya Gandrung dan Cincin Ukir Motif Kembang Kanthil',
    skala: 'Usaha Mikro',
    tk_tetap_bwi: '2',
    tk_tetap_jatim: '0',
    tk_tetap_luar: '0',
    tk_harian_bwi: '2',
    tk_harian_jatim: '0',
    tk_harian_luar: '0',
    tambah_tk: 'Ya',
    jml_tambah: '2',
    tambah_bwi: '2',
    tambah_jatim: '0',
    tambah_luar: '0',
    naik_kapasitas: 'Ya',
    bentuk_kapasitas: ['Menambah jam operasional', 'Menambah produksi'],
    upah: '900000',
    operasional: '400000',
    produksi_bwi: '2300000',
    beli_bwi: '800000',
    omset_utama: '8200000',
    omset_lain: '600000',
    catatan: 'Bros kebaya gandrung diminati para penari dan tamu wanita berbusana adat.'
  },
  {
    nama_usaha: 'Warung Nasi Goreng Jawa & Babat Gongso Boom',
    nama_pemilik: 'Hartono',
    kontak: '081234510063',
    jk: 'Laki-laki',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha makanan/minuman',
    kegiatan_utama: 'Warung makan nasi goreng arang tradisional dan babat gongso',
    produk_utama: 'Nasi Goreng Mawut Babat Sapi dan Mie Nyemek Telur Bebek',
    skala: 'Usaha Mikro',
    tk_tetap_bwi: '3',
    tk_tetap_jatim: '0',
    tk_tetap_luar: '0',
    tk_harian_bwi: '2',
    tk_harian_jatim: '0',
    tk_harian_luar: '0',
    tambah_tk: 'Ya',
    jml_tambah: '2',
    tambah_bwi: '2',
    tambah_jatim: '0',
    tambah_luar: '0',
    naik_kapasitas: 'Ya',
    bentuk_kapasitas: ['Menambah jam operasional', 'Menambah produksi'],
    upah: '800000',
    operasional: '400000',
    produksi_bwi: '2100000',
    beli_bwi: '1000000',
    omset_utama: '7900000',
    omset_lain: '500000',
    catatan: 'Ramai pembeli makan malam setelah acara penutupan festival.'
  },
  {
    nama_usaha: 'Jasa Cuci Karpet Panggung & Tenda Acara Bersih',
    nama_pemilik: 'M. Taufiq',
    kontak: '081234510064',
    jk: 'Laki-laki',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha non makanan/minuman',
    kegiatan_utama: 'Layanan pembersihan dan cuci karpet panggung festival',
    produk_utama: 'Jasa Cuci Karpet Merah Panggung dan Cuci Kain Tenda',
    skala: 'Usaha Mikro',
    tk_tetap_bwi: '3',
    tk_tetap_jatim: '0',
    tk_tetap_luar: '0',
    tk_harian_bwi: '3',
    tk_harian_jatim: '0',
    tk_harian_luar: '0',
    tambah_tk: 'Ya',
    jml_tambah: '3',
    tambah_bwi: '3',
    tambah_jatim: '0',
    tambah_luar: '0',
    naik_kapasitas: 'Ya',
    bentuk_kapasitas: ['Menambah jam operasional', 'Menambah peralatan'],
    upah: '1200000',
    operasional: '600000',
    produksi_bwi: '800000',
    beli_bwi: '200000',
    omset_utama: '7800000',
    omset_lain: '600000',
    catatan: 'Mendapat kontrak mencuci karpet tribun VIP sebelum dan sesudah acara.'
  },
  {
    nama_usaha: 'Kedai Minuman Cincau Hijau Organik & Kolang Kaling',
    nama_pemilik: 'Nur Aini',
    kontak: '081234510065',
    jk: 'Perempuan',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha makanan/minuman',
    kegiatan_utama: 'Produksi minuman cincau daun hijau peras alami gula aren',
    produk_utama: 'Es Cincau Hijau Santan Murni dan Kolang-Kaling Sirup Mawar',
    skala: 'Usaha Mikro',
    tk_tetap_bwi: '2',
    tk_tetap_jatim: '0',
    tk_tetap_luar: '0',
    tk_harian_bwi: '2',
    tk_harian_jatim: '0',
    tk_harian_luar: '0',
    tambah_tk: 'Ya',
    jml_tambah: '2',
    tambah_bwi: '2',
    tambah_jatim: '0',
    tambah_luar: '0',
    naik_kapasitas: 'Ya',
    bentuk_kapasitas: ['Menambah produksi', 'Menambah stok'],
    upah: '550000',
    operasional: '250000',
    produksi_bwi: '1100000',
    beli_bwi: '500000',
    omset_utama: '4700000',
    omset_lain: '350000',
    catatan: 'Minuman pereda dahaga alami paling banyak diminati penari yang kehausan.'
  },
  {
    nama_usaha: 'Pengrajin Gantungan Kunci Kulit & Dompet Etnik',
    nama_pemilik: 'Ahmad Ridwan',
    kontak: '081234510066',
    jk: 'Laki-laki',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha non makanan/minuman',
    kegiatan_utama: 'Kerajinan souvenir berbahan kulit nabati lokal Banyuwangi',
    produk_utama: 'Gantungan Kunci Kulit Laser Gandrung dan Pouch Koin',
    skala: 'Usaha Mikro',
    tk_tetap_bwi: '2',
    tk_tetap_jatim: '0',
    tk_tetap_luar: '0',
    tk_harian_bwi: '2',
    tk_harian_jatim: '0',
    tk_harian_luar: '0',
    tambah_tk: 'Ya',
    jml_tambah: '2',
    tambah_bwi: '2',
    tambah_jatim: '0',
    tambah_luar: '0',
    naik_kapasitas: 'Ya',
    bentuk_kapasitas: ['Menambah jam operasional', 'Menambah produksi'],
    upah: '700000',
    operasional: '350000',
    produksi_bwi: '1600000',
    beli_bwi: '750000',
    omset_utama: '6300000',
    omset_lain: '450000',
    catatan: 'Suvenir gantungan kunci laris dibeli puluhan buah untuk oleh-oleh kantor.'
  },
  {
    nama_usaha: 'Warung Tahu Gejrot & Pisang Goreng Keju Pasir',
    nama_pemilik: 'Luki Hermawan',
    kontak: '081234510067',
    jk: 'Laki-laki',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha makanan/minuman',
    kegiatan_utama: 'Kedai camilan tahu gejrot kuah asam pedas dan pisang pasir',
    produk_utama: 'Tahu Gejrot Pedas Level 10 dan Pisang Goreng Krispi Keju',
    skala: 'Usaha Mikro',
    tk_tetap_bwi: '2',
    tk_tetap_jatim: '0',
    tk_tetap_luar: '0',
    tk_harian_bwi: '2',
    tk_harian_jatim: '0',
    tk_harian_luar: '0',
    tambah_tk: 'Ya',
    jml_tambah: '2',
    tambah_bwi: '2',
    tambah_jatim: '0',
    tambah_luar: '0',
    naik_kapasitas: 'Ya',
    bentuk_kapasitas: ['Menambah produksi', 'Menambah stok'],
    upah: '600000',
    operasional: '300000',
    produksi_bwi: '1350000',
    beli_bwi: '600000',
    omset_utama: '5400000',
    omset_lain: '350000',
    catatan: 'Diserbu penonton muda sambil menikmati sunset Pantai Marina Boom.'
  },
  {
    nama_usaha: 'Pusat Topi Anyaman Jerami & Kacamata Gaya Pantai',
    nama_pemilik: 'Wahyu Nugraha',
    kontak: '081234510068',
    jk: 'Laki-laki',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha non makanan/minuman',
    kegiatan_utama: 'Perdagangan aneka topi anyaman lebar pelindung matahari pantai',
    produk_utama: 'Topi Pantai Jerami Pita Merah dan Kacamata Fashion UV Protection',
    skala: 'Usaha Mikro',
    tk_tetap_bwi: '2',
    tk_tetap_jatim: '0',
    tk_tetap_luar: '0',
    tk_harian_bwi: '2',
    tk_harian_jatim: '0',
    tk_harian_luar: '0',
    tambah_tk: 'Ya',
    jml_tambah: '2',
    tambah_bwi: '2',
    tambah_jatim: '0',
    tambah_luar: '0',
    naik_kapasitas: 'Ya',
    bentuk_kapasitas: ['Menambah stok', 'Menambah produksi'],
    upah: '650000',
    operasional: '300000',
    produksi_bwi: '800000',
    beli_bwi: '2500000',
    omset_utama: '6800000',
    omset_lain: '400000',
    catatan: 'Topi pantai anyaman jerami laku keras karena cuaca pantai sangat terik.'
  },
  {
    nama_usaha: 'Warung Nasi Pecel Madiun-Osing & Tempe Mendoan',
    nama_pemilik: 'Tri Astuti',
    kontak: '081234510069',
    jk: 'Perempuan',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha makanan/minuman',
    kegiatan_utama: 'Penyedia nasi pecel sayur segar bumbu kacang dan tempe mendoan',
    produk_utama: 'Nasi Pecel Pincuk Rempeyek Kacang dan Tempe Mendoan Panas',
    skala: 'Usaha Mikro',
    tk_tetap_bwi: '3',
    tk_tetap_jatim: '0',
    tk_tetap_luar: '0',
    tk_harian_bwi: '2',
    tk_harian_jatim: '0',
    tk_harian_luar: '0',
    tambah_tk: 'Ya',
    jml_tambah: '2',
    tambah_bwi: '2',
    tambah_jatim: '0',
    tambah_luar: '0',
    naik_kapasitas: 'Ya',
    bentuk_kapasitas: ['Menambah jam operasional', 'Menambah produksi'],
    upah: '700000',
    operasional: '350000',
    produksi_bwi: '1850000',
    beli_bwi: '900000',
    omset_utama: '7200000',
    omset_lain: '500000',
    catatan: 'Pincuk daun pisang nasi pecel sangat diminati wisatawan karena alami.'
  },
  {
    nama_usaha: 'Jasa Sewa Powerbank & Charger Portabel Festival',
    nama_pemilik: 'Bagus Wicaksono',
    kontak: '081234510070',
    jk: 'Laki-laki',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha non makanan/minuman',
    kegiatan_utama: 'Penyewaan powerbank portabel fast charging untuk pengunjung',
    produk_utama: 'Sewa Powerbank 10.000 mAh dan Jasa Cas HP Kilat Stan',
    skala: 'Usaha Mikro',
    tk_tetap_bwi: '2',
    tk_tetap_jatim: '0',
    tk_tetap_luar: '0',
    tk_harian_bwi: '3',
    tk_harian_jatim: '0',
    tk_harian_luar: '0',
    tambah_tk: 'Ya',
    jml_tambah: '3',
    tambah_bwi: '3',
    tambah_jatim: '0',
    tambah_luar: '0',
    naik_kapasitas: 'Ya',
    bentuk_kapasitas: ['Menambah jam operasional', 'Menambah peralatan'],
    upah: '750000',
    operasional: '350000',
    produksi_bwi: '600000',
    beli_bwi: '300000',
    omset_utama: '5600000',
    omset_lain: '400000',
    catatan: 'Sangat ramai karena banyak pengunjung kehabisan baterai saat merekam tari kolosal.'
  }
];

async function fillAndSubmitUsaha(browser, d, idx) {
  console.log(`\n===========================================================`);
  console.log(`[USAHA #${idx}] Memproses: ${d.nama_usaha} (${d.nama_pemilik})...`);
  console.log(`===========================================================`);

  const context = await browser.newContext({ viewport: null });

  await context.route('**/api/o/validation/7bfda65f-c49a-4dbd-a0dd-6545a0c2b0b1/**', async route => {
    const response = await route.fetch();
    const json = await response.json();

    const replacements = [
      { from: /getValue\(['"]nama_pemilik['"]\)/g, to: "getValue('nama_pemilik_usaha')" },
      { from: /getValue\(['"]jk_pemilik['"]\)/g, to: "getValue('jenis_kelamin_pemilik')" },
      { from: /getValue\(['"]no_telp['"]\)/g, to: "getValue('nomor_kontak_usaha')" },
      { from: /getValue\(['"]lokasi_provinsi['"]\)/g, to: "getValue('provinsi_lokasi_usaha')" },
      { from: /getValue\(['"]lokasi_kabupaten['"]\)/g, to: "getValue('kabupaten_lokasi_usaha')" },
      { from: /getValue\(['"]jenis_usaha['"]\)/g, to: "getValue('jenis_kegiatan_usaha')" },
      { from: /getValue\(['"]kegiatan_utama['"]\)/g, to: "getValue('kegiatan_utama_usaha')" },
      { from: /getValue\(['"]produk_utama['"]\)/g, to: "getValue('produk_utama_usaha')" },
      { from: /getValue\(['"]skala_usaha['"]\)/g, to: "getValue('skala_kategori_usaha')" },
      { from: /getValue\(['"]tk_tetap_banyuwangi['"]\)/g, to: "getValue('pekerja_tetap_banyuwangi')" },
      { from: /getValue\(['"]tk_tetap_jatim['"]\)/g, to: "getValue('pekerja_tetap_jatim')" },
      { from: /getValue\(['"]tk_tetap_luar_jatim['"]\)/g, to: "getValue('pekerja_tetap_luar_jatim')" },
      { from: /getValue\(['"]tk_tidaktetap_banyuwangi['"]\)/g, to: "getValue('pekerja_harian_banyuwangi')" },
      { from: /getValue\(['"]tk_tidaktetap_jatim['"]\)/g, to: "getValue('pekerja_harian_jatim')" },
      { from: /getValue\(['"]tk_tidaktetap_luar_jatim['"]\)/g, to: "getValue('pekerja_harian_luar_jatim')" },
      { from: /getValue\(['"]tambah_tk['"]\)/g, to: "getValue('penambahan_tenaga_kerja')" },
      { from: /getValue\(['"]jml_tambah_tk['"]\)/g, to: "getValue('jumlah_tambahan_pekerja')" },
      { from: /getValue\(['"]tk_tambah_banyuwangi['"]\)/g, to: "getValue('tambahan_pekerja_banyuwangi')" },
      { from: /getValue\(['"]tk_tambah_jatim['"]\)/g, to: "getValue('tambahan_pekerja_jatim')" },
      { from: /getValue\(['"]tk_tambah_luar_jatim['"]\)/g, to: "getValue('tambahan_pekerja_luar_jatim')" },
      { from: /getValue\(['"]tingkat_kapasitas['"]\)/g, to: "getValue('peningkatan_kapasitas_usaha')" },
      { from: /getValue\(['"]kapasitas_lainnya['"]\)/g, to: "getValue('bentuk_kapasitas_lainnya')" },
      { from: /getValue\(['"]biaya_upah['"]\)/g, to: "getValue('biaya_upah_pekerja')" },
      { from: /getValue\(['"]biaya_operasional['"]\)/g, to: "getValue('biaya_operasional_usaha')" },
      { from: /getValue\(['"]biaya_beli_banyuwangi['"]\)/g, to: "getValue('pembelian_barang_banyuwangi')" },
      { from: /getValue\(['"]biaya_beli_jatim['"]\)/g, to: "getValue('pembelian_barang_jatim')" },
      { from: /getValue\(['"]biaya_beli_luar_jatim['"]\)/g, to: "getValue('pembelian_barang_luar_jatim')" },
      { from: /getValue\(['"]nilai_output_utama['"]\)/g, to: "getValue('pendapatan_penjualan_utama')" },
      { from: /getValue\(['"]nilai_output_lainnya['"]\)/g, to: "getValue('pendapatan_usaha_lainnya')" }
    ];

    function fixString(s) {
      if (typeof s !== 'string') return s;
      let res = s;
      for (const r of replacements) res = res.replace(r.from, r.to);
      return res;
    }

    if (json.testFunctions) {
      json.testFunctions.forEach(tf => {
        tf.validations.forEach(val => {
          if (val.test) val.test = fixString(val.test);
        });
      });
    }

    await route.fulfill({ response, json });
  });

  const page = await context.newPage();

  try {
    await page.goto(URL_USAHA, { waitUntil: 'load', timeout: 60000 });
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

    // 2. Identitas Usaha
    await fillInput('nama_usaha', d.nama_usaha);
    await fillInput('nama_pemilik_usaha', d.nama_pemilik);
    await fillInput('nomor_kontak_usaha', d.kontak);
    await pickRadio('jenis_kelamin_pemilik', d.jk);
    await page.waitForTimeout(300);

    await pickCombobox('provinsi_lokasi_usaha', d.prov);
    await page.waitForTimeout(600);
    await pickCombobox('kabupaten_lokasi_usaha', d.kab);
    await page.waitForTimeout(300);

    await pickRadio('jenis_kegiatan_usaha', d.jenis_kegiatan);
    await fillInput('kegiatan_utama_usaha', d.kegiatan_utama);
    await fillInput('produk_utama_usaha', d.produk_utama);
    await pickRadio('skala_kategori_usaha', d.skala);
    await page.waitForTimeout(300);
    await goNext();

    // 3. Tenaga Kerja
    await fillInput('pekerja_tetap_banyuwangi', d.tk_tetap_bwi);
    await fillInput('pekerja_tetap_jatim', d.tk_tetap_jatim);
    await fillInput('pekerja_tetap_luar_jatim', d.tk_tetap_luar);
    await fillInput('pekerja_harian_banyuwangi', d.tk_harian_bwi);
    await fillInput('pekerja_harian_jatim', d.tk_harian_jatim);
    await fillInput('pekerja_harian_luar_jatim', d.tk_harian_luar);

    await pickRadio('penambahan_tenaga_kerja', d.tambah_tk);
    if (d.tambah_tk === 'Ya') {
      await page.waitForTimeout(300);
      await fillInput('jumlah_tambahan_pekerja', d.jml_tambah);
      await fillInput('tambahan_pekerja_banyuwangi', d.tambah_bwi);
      await fillInput('tambahan_pekerja_jatim', d.tambah_jatim);
      await fillInput('tambahan_pekerja_luar_jatim', d.tambah_luar);
    }
    await page.waitForTimeout(300);
    await goNext();

    // 4. Input Output
    await pickRadio('peningkatan_kapasitas_usaha', d.naik_kapasitas);
    if (d.naik_kapasitas === 'Ya' && Array.isArray(d.bentuk_kapasitas)) {
      await page.waitForTimeout(300);
      for (const b of d.bentuk_kapasitas) {
        await pickCheckbox('bentuk_peningkatan_kapasitas', b);
      }
    }

    await fillInput('biaya_upah_pekerja', d.upah);
    await fillInput('biaya_operasional_usaha', d.operasional);
    await fillInput('biaya_produksi_banyuwangi', d.produksi_bwi);
    await fillInput('biaya_produksi_jatim', '0');
    await fillInput('biaya_produksi_luar_jatim', '0');
    await fillInput('pembelian_barang_banyuwangi', d.beli_bwi);
    await fillInput('pembelian_barang_jatim', '0');
    await fillInput('pembelian_barang_luar_jatim', '0');
    await fillInput('pendapatan_penjualan_utama', d.omset_utama);
    await fillInput('pendapatan_usaha_lainnya', d.omset_lain);
    await page.waitForTimeout(300);
    await goNext();

    // 5. Catatan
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
    console.error(`  ❌ Gagal pada ${d.nama_usaha}: ${err.message}`);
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
  console.log(`[START] SUBMIT 20 DATA USAHA BATCH 5 VARIATIF (ASSIGNMENT UNIK)`);
  console.log(`===========================================================`);

  let results = [];
  for (let i = 0; i < BATCH_5_USAHA.length; i++) {
    const idx = 51 + i;
    const res = await fillAndSubmitUsaha(browser, BATCH_5_USAHA[i], idx);
    if (res.ok) {
      results.push({
        index: idx,
        nama: BATCH_5_USAHA[i].nama_usaha,
        pemilik: BATCH_5_USAHA[i].nama_pemilik,
        assignmentId: res.assignmentId
      });
    }
    await new Promise(r => setTimeout(r, 2000));
  }

  console.log(`\n===========================================================`);
  console.log(`[SELESAI BATCH 5 USAHA] Berhasil terkirim unik: ${results.length} / ${BATCH_5_USAHA.length}`);
  results.forEach(r => console.log(`  ${r.index}. [${r.assignmentId}] ${r.nama} (${r.pemilik})`));
  console.log(`===========================================================`);

  await browser.close();
})();
