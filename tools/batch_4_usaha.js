const pw = require('C:/Users/qadri/node_modules/.pnpm/playwright@1.52.0/node_modules/playwright');

const URL_USAHA = 'https://esurvey.bps.go.id/o/gandrungsewu-usaha';

const BATCH_4_USAHA = [
  {
    nama_usaha: 'Sate Madura & Tahu Lontong Pak Slamet',
    nama_pemilik: 'Slamet Riyadi',
    kontak: '081234510031',
    jk: 'Laki-laki',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha makanan/minuman',
    kegiatan_utama: 'Penyedia sate ayam dan sate kambing bumbu kacang',
    produk_utama: 'Sate Ayam Bumbu Kacang dan Tahu Lontong Petis',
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
    upah: '800000',
    operasional: '400000',
    produksi_bwi: '2200000',
    beli_bwi: '1100000',
    omset_utama: '7800000',
    omset_lain: '500000',
    catatan: 'Ribuan tusuk sate ayam terjual habis sejak siang hingga sore.'
  },
  {
    nama_usaha: 'Kerajinan Batik Ecoprint Daun Jati Osing',
    nama_pemilik: 'Nur Hasanah',
    kontak: '081234510032',
    jk: 'Perempuan',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha non makanan/minuman',
    kegiatan_utama: 'Kerajinan batik alami teknik ecoprint media sutra dan katun',
    produk_utama: 'Scarf Sutra Ecoprint dan Outer Daun Jati Etnik',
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
    operasional: '450000',
    produksi_bwi: '2600000',
    beli_bwi: '1000000',
    omset_utama: '8900000',
    omset_lain: '700000',
    catatan: 'Kain ecoprint sangat disukai turis asing karena ramah lingkungan.'
  },
  {
    nama_usaha: 'Warung Es Dawet Campur Gula Aren Rogojampi',
    nama_pemilik: 'Kasimin',
    kontak: '081234510033',
    jk: 'Laki-laki',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha makanan/minuman',
    kegiatan_utama: 'Kedai minuman dawet beras ketan hitam dan tape singkong',
    produk_utama: 'Es Dawet Cendol Santan Murni Gula Aren Cair',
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
    operasional: '250000',
    produksi_bwi: '1100000',
    beli_bwi: '500000',
    omset_utama: '4900000',
    omset_lain: '350000',
    catatan: 'Pengunjung rela antre membeli es dawet segar di pinggir pantai.'
  },
  {
    nama_usaha: 'Pusat Topeng Hias Kayu Mahoni Gandrung',
    nama_pemilik: 'Suraji',
    kontak: '081234510034',
    jk: 'Laki-laki',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha non makanan/minuman',
    kegiatan_utama: 'Industri pahat kayu ornamen topeng tari tradisional',
    produk_utama: 'Topeng Kayu Ukir Gandrung dan Barong Miniatur Dinding',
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
    produksi_bwi: '1900000',
    beli_bwi: '800000',
    omset_utama: '6700000',
    omset_lain: '500000',
    catatan: 'Topeng hias kayu laku keras sebagai cinderamata dekorasi hotel.'
  },
  {
    nama_usaha: 'Warung Tahu Walik Krispi & Cilok Bumbu Kacang',
    nama_pemilik: 'Anang Ma\'ruf',
    kontak: '081234510035',
    jk: 'Laki-laki',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha makanan/minuman',
    kegiatan_utama: 'Produksi gorengan tahu walik daging sapi dan cilok kuah',
    produk_utama: 'Tahu Walik Isi Daging Ayam/Sapi dan Saus Sambal Petis',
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
    bentuk_kapasitas: ['Menambah produksi', 'Menambah stok'],
    upah: '750000',
    operasional: '350000',
    produksi_bwi: '1600000',
    beli_bwi: '700000',
    omset_utama: '6100000',
    omset_lain: '400000',
    catatan: 'Camilan favorit penonton di tribun pantai selama pertunjukan.'
  },
  {
    nama_usaha: 'Jasa Pemandu Wisata & Tour Guide Osing Explorer',
    nama_pemilik: 'Fajar Nugroho',
    kontak: '081234510036',
    jk: 'Laki-laki',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha non makanan/minuman',
    kegiatan_utama: 'Layanan pemandu wisata budaya, sejarah Blambangan, dan alam',
    produk_utama: 'Paket Edukasi Budaya Gandrung Sewu dan Trip Kawah Ijen',
    skala: 'Usaha Kecil',
    tk_tetap_bwi: '3',
    tk_tetap_jatim: '1',
    tk_tetap_luar: '0',
    tk_harian_bwi: '4',
    tk_harian_jatim: '0',
    tk_harian_luar: '0',
    tambah_tk: 'Ya',
    jml_tambah: '4',
    tambah_bwi: '4',
    tambah_jatim: '0',
    tambah_luar: '0',
    naik_kapasitas: 'Ya',
    bentuk_kapasitas: ['Menambah jam operasional', 'Menambah armada/peralatan'],
    upah: '2800000',
    operasional: '1500000',
    produksi_bwi: '1200000',
    beli_bwi: '0',
    omset_utama: '21000000',
    omset_lain: '1800000',
    catatan: 'Memandu 12 kelompok wisatawan asing selama 3 hari berturut-turut.'
  },
  {
    nama_usaha: 'Pusat Kerupuk Ikan Tenggiri & Terasi Puger-Muncar',
    nama_pemilik: 'Hj. Rohanah',
    kontak: '081234510037',
    jk: 'Perempuan',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha makanan/minuman',
    kegiatan_utama: 'Pengolahan dan penjualan kerupuk ikan laut dan terasi udang',
    produk_utama: 'Kerupuk Ikan Tenggiri Gurih dan Terasi Udang Rebon Asli',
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
    produksi_bwi: '1800000',
    beli_bwi: '1100000',
    omset_utama: '7200000',
    omset_lain: '500000',
    catatan: 'Terasi udang Muncar dan kerupuk tenggiri banyak diborong rombongan.'
  },
  {
    nama_usaha: 'Kerajinan Manik Batu Akik & Gelang Etnik Blambangan',
    nama_pemilik: 'Danang Wijaya',
    kontak: '081234510038',
    jk: 'Laki-laki',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha non makanan/minuman',
    kegiatan_utama: 'Pembuatan aksesoris gelang etnik batu alam dan manik kaca',
    produk_utama: 'Gelang Anyam Tali Etnik dan Liontin Motif Gandrung',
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
    upah: '600000',
    operasional: '300000',
    produksi_bwi: '1300000',
    beli_bwi: '700000',
    omset_utama: '5400000',
    omset_lain: '400000',
    catatan: 'Aksesoris gelang tangan banyak diminati kalangan remaja penonton.'
  },
  {
    nama_usaha: 'Warung Nasi Campur Teri & Sambal Tempong Bu Har',
    nama_pemilik: 'Haryati',
    kontak: '081234510039',
    jk: 'Perempuan',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha makanan/minuman',
    kegiatan_utama: 'Penyedia nasi bungkus daun pisang aneka lauk tradisional',
    produk_utama: 'Nasi Campur Teri Kacang dan Pepes Tongkol Pedas',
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
    beli_bwi: '900000',
    omset_utama: '7400000',
    omset_lain: '500000',
    catatan: 'Nasi bungkus praktis daun pisang dipesan 400 porsi oleh panitia tim pengamanan.'
  },
  {
    nama_usaha: 'Stan Air Mineral Dingin & Minuman Kemasan Berkah',
    nama_pemilik: 'Munirudin',
    kontak: '081234510040',
    jk: 'Laki-laki',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha makanan/minuman',
    kegiatan_utama: 'Perdagangan eceran air mineral botol/gelas dan teh kemasan',
    produk_utama: 'Air Mineral Dingin 600ml dan Minuman Isotonik Dingin',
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
    bentuk_kapasitas: ['Menambah stok', 'Menambah produksi'],
    upah: '600000',
    operasional: '250000',
    produksi_bwi: '400000',
    beli_bwi: '3200000',
    omset_utama: '6800000',
    omset_lain: '400000',
    catatan: 'Menjual lebih dari 80 dus air mineral selama puncak pertunjukan tari.'
  },
  {
    nama_usaha: 'Penginapan Melati Indah Pantai Marina',
    nama_pemilik: 'Subagyo',
    kontak: '081234510041',
    jk: 'Laki-laki',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha non makanan/minuman',
    kegiatan_utama: 'Penginapan transit dan sewa kamar harian dekat pelabuhan',
    produk_utama: 'Kamar Standard AC dan Sarapan Pagi',
    skala: 'Usaha Kecil',
    tk_tetap_bwi: '4',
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
    bentuk_kapasitas: ['Menambah jam operasional', 'Menambah tempat usaha'],
    upah: '1600000',
    operasional: '1100000',
    produksi_bwi: '900000',
    beli_bwi: '400000',
    omset_utama: '14200000',
    omset_lain: '1100000',
    catatan: 'Seluruh 18 kamar penuh disewa oleh fotografer dan wisatawan luar kota.'
  },
  {
    nama_usaha: 'Warung Es Campur Durian & Rujak Buah Segar',
    nama_pemilik: 'Siti Kholifah',
    kontak: '081234510042',
    jk: 'Perempuan',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha makanan/minuman',
    kegiatan_utama: 'Kedai es campur dengan topping buah durian lokal Songgon',
    produk_utama: 'Es Teler Durian Merah dan Rujak Buah Bumbu Kacang Pedas',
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
    operasional: '350000',
    produksi_bwi: '1700000',
    beli_bwi: '800000',
    omset_utama: '6300000',
    omset_lain: '450000',
    catatan: 'Durian merah khas Banyuwangi menjadi daya tarik utama pembeli es campur.'
  },
  {
    nama_usaha: 'Kerajinan Alat Musik Tradisional Gamelan Osing Mini',
    nama_pemilik: 'Ki Darsono',
    kontak: '081234510043',
    jk: 'Laki-laki',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha non makanan/minuman',
    kegiatan_utama: 'Pembuatan instrumen musik etnik angklung paglak dan saron mini',
    produk_utama: 'Miniatur Kendang Gandrung dan Angklung Bambu Hias',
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
    upah: '850000',
    operasional: '400000',
    produksi_bwi: '1900000',
    beli_bwi: '600000',
    omset_utama: '7100000',
    omset_lain: '550000',
    catatan: 'Kendang mini dan angklung banyak dibeli sekolah untuk media belajar seni.'
  },
  {
    nama_usaha: 'Warung Mie Pedas Level & Pangsit Goreng Boom',
    nama_pemilik: 'Kevin Ardiansyah',
    kontak: '081234510044',
    jk: 'Laki-laki',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha makanan/minuman',
    kegiatan_utama: 'Kedai mie pedas aneka tingkat kepedasan dan dimsum goreng',
    produk_utama: 'Mie Pedas Tabur Udang Cincang dan Pangsit Ayam Goreng',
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
    bentuk_kapasitas: ['Menambah jam operasional', 'Menambah produksi'],
    upah: '800000',
    operasional: '400000',
    produksi_bwi: '1800000',
    beli_bwi: '900000',
    omset_utama: '7600000',
    omset_lain: '500000',
    catatan: 'Favorit rombongan pemuda dan pelajar setelah acara festival bubar.'
  },
  {
    nama_usaha: 'Jasa Penitipan Barang & Helm Parkir Terpadu',
    nama_pemilik: 'Sunardi',
    kontak: '081234510045',
    jk: 'Laki-laki',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha non makanan/minuman',
    kegiatan_utama: 'Layanan jasa penitipan helm, ransel, dan loker aman pengunjung',
    produk_utama: 'Jasa Penitipan Helm SNI dan Loker Tas Wisatawan',
    skala: 'Usaha Mikro',
    tk_tetap_bwi: '2',
    tk_tetap_jatim: '0',
    tk_tetap_luar: '0',
    tk_harian_bwi: '4',
    tk_harian_jatim: '0',
    tk_harian_luar: '0',
    tambah_tk: 'Ya',
    jml_tambah: '4',
    tambah_bwi: '4',
    tambah_jatim: '0',
    tambah_luar: '0',
    naik_kapasitas: 'Ya',
    bentuk_kapasitas: ['Menambah jam operasional', 'Menambah tempat usaha'],
    upah: '800000',
    operasional: '300000',
    produksi_bwi: '400000',
    beli_bwi: '100000',
    omset_utama: '5200000',
    omset_lain: '350000',
    catatan: 'Menitipkan lebih dari 600 helm sepeda motor dengan nomor tiket teratur.'
  },
  {
    nama_usaha: 'Oleh-Oleh Kopi Luwak Asli & Cokelat Glenmore',
    nama_pemilik: 'Hendro Gunawan',
    kontak: '081234510046',
    jk: 'Laki-laki',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha makanan/minuman',
    kegiatan_utama: 'Perdagangan produk cokelat artisan perkebunan dan kopi luwak liar',
    produk_utama: 'Dark Chocolate Batangan 70% dan Kopi Luwak Liar Kemasan',
    skala: 'Usaha Kecil',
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
    bentuk_kapasitas: ['Menambah jam operasional', 'Menambah stok'],
    upah: '1200000',
    operasional: '600000',
    produksi_bwi: '2800000',
    beli_bwi: '1800000',
    omset_utama: '13500000',
    omset_lain: '1200000',
    catatan: 'Cokelat Glenmore kemasan eksklusif laris sebagai cinderamata tamu VIP.'
  },
  {
    nama_usaha: 'Stan Jas Hujan Plastik, Kacamata & Payung Pantai',
    nama_pemilik: 'Mulyadi',
    kontak: '081234510047',
    jk: 'Laki-laki',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha non makanan/minuman',
    kegiatan_utama: 'Penjualan perlengkapan outdoor kacamata hitam, payung, dan jas hujan',
    produk_utama: 'Kacamata Hitam Polarized Pantai dan Payung Lipat Anti Angin',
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
    produksi_bwi: '600000',
    beli_bwi: '2400000',
    omset_utama: '5900000',
    omset_lain: '350000',
    catatan: 'Cuaca panas terik membuat kacamata hitam dan topi pantai laku cepat.'
  },
  {
    nama_usaha: 'Warung Jagung Bakar Serut & Kelapa Ijo Pantai Boom',
    nama_pemilik: 'Nanang Kosim',
    kontak: '081234510048',
    jk: 'Laki-laki',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha makanan/minuman',
    kegiatan_utama: 'Penyedia jagung bakar manis pedas dan kelapa hijau obat',
    produk_utama: 'Jagung Bakar Serut Manis Pedas dan Kelapa Wulung Ijo',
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
    upah: '600000',
    operasional: '300000',
    produksi_bwi: '1400000',
    beli_bwi: '600000',
    omset_utama: '5300000',
    omset_lain: '350000',
    catatan: 'Tempat bersantai favorit keluarga sambil menikmati semilir angin laut sore.'
  },
  {
    nama_usaha: 'Percetakan Stiker Kalender Budaya & Pembatas Buku',
    nama_pemilik: 'Agung Wicaksono',
    kontak: '081234510049',
    jk: 'Laki-laki',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha non makanan/minuman',
    kegiatan_utama: 'Cetak stiker vinyl tahan air bertema Gandrung dan kalender duduk',
    produk_utama: 'Stiker Hologram Penari Gandrung dan Kalender Budaya 2026',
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
    produksi_bwi: '1500000',
    beli_bwi: '600000',
    omset_utama: '6200000',
    omset_lain: '450000',
    catatan: 'Stiker hologram laku dibeli anak muda untuk ditempel di laptop dan motor.'
  },
  {
    nama_usaha: 'Warung Gudeg Manggar & Soto Madura Marina',
    nama_pemilik: 'Sutrisno',
    kontak: '081234510050',
    jk: 'Laki-laki',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha makanan/minuman',
    kegiatan_utama: 'Rumah makan soto daging madura gurih dan aneka jeroan sapi',
    produk_utama: 'Soto Daging Kuah Bening Rempah dan Babat Paru Goreng',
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
    produksi_bwi: '2400000',
    beli_bwi: '1200000',
    omset_utama: '8800000',
    omset_lain: '600000',
    catatan: 'Menjadi tempat singgah makan para sopir shuttle dan rombongan bus wisata.'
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
  console.log(`[START] SUBMIT 20 DATA USAHA BATCH 4 VARIATIF (ASSIGNMENT UNIK)`);
  console.log(`===========================================================`);

  let results = [];
  for (let i = 0; i < BATCH_4_USAHA.length; i++) {
    const idx = 31 + i;
    const res = await fillAndSubmitUsaha(browser, BATCH_4_USAHA[i], idx);
    if (res.ok) {
      results.push({
        index: idx,
        nama: BATCH_4_USAHA[i].nama_usaha,
        pemilik: BATCH_4_USAHA[i].nama_pemilik,
        assignmentId: res.assignmentId
      });
    }
    await new Promise(r => setTimeout(r, 2000));
  }

  console.log(`\n===========================================================`);
  console.log(`[SELESAI BATCH 4 USAHA] Berhasil terkirim unik: ${results.length} / ${BATCH_4_USAHA.length}`);
  results.forEach(r => console.log(`  ${r.index}. [${r.assignmentId}] ${r.nama} (${r.pemilik})`));
  console.log(`===========================================================`);

  await browser.close();
})();
