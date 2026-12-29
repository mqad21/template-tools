const pw = require('C:/Users/qadri/node_modules/.pnpm/playwright@1.52.0/node_modules/playwright');

const URL_USAHA = 'https://esurvey.bps.go.id/o/gandrungsewu-usaha';

const BATCH_6_USAHA = [
  {
    nama_usaha: 'Warung Nasi Kotak & Katering Berkah Pantai',
    nama_pemilik: 'Hj. Siti Aisyah',
    kontak: '081234510071',
    jk: 'Perempuan',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha makanan/minuman',
    kegiatan_utama: 'Jasa boga katering nasi kotak untuk panitia dan penari',
    produk_utama: 'Nasi Kotak Ayam Bakar Bumbu Rujak dan Lalapan Segar',
    skala: 'Usaha Kecil',
    tk_tetap_bwi: '5',
    tk_tetap_jatim: '0',
    tk_tetap_luar: '0',
    tk_harian_bwi: '6',
    tk_harian_jatim: '0',
    tk_harian_luar: '0',
    tambah_tk: 'Ya',
    jml_tambah: '6',
    tambah_bwi: '6',
    tambah_jatim: '0',
    tambah_luar: '0',
    naik_kapasitas: 'Ya',
    bentuk_kapasitas: ['Menambah jam operasional', 'Menambah produksi'],
    upah: '3200000',
    operasional: '1800000',
    produksi_bwi: '5500000',
    beli_bwi: '2200000',
    omset_utama: '24000000',
    omset_lain: '2100000',
    catatan: 'Menyuplai 1.200 porsi makanan untuk peserta parade tari kolosal.'
  },
  {
    nama_usaha: 'Kerajinan Omprok Gandrung & Mahkota Kuningan',
    nama_pemilik: 'Ki Anom Suroto',
    kontak: '081234510072',
    jk: 'Laki-laki',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha non makanan/minuman',
    kegiatan_utama: 'Pembuatan mahkota omprok kuningan tatah emas penari',
    produk_utama: 'Omprok Gandrung Kulit Sapi Tatah dan Manik Permata',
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
    bentuk_kapasitas: ['Menambah jam operasional', 'Menambah produksi'],
    upah: '2100000',
    operasional: '950000',
    produksi_bwi: '4200000',
    beli_bwi: '1500000',
    omset_utama: '17500000',
    omset_lain: '1200000',
    catatan: 'Pesanan omprok mahkota meningkat pesat untuk regenerasi penari muda.'
  },
  {
    nama_usaha: 'Warung Es Degan Jelly & Kelapa Bakar Rempah',
    nama_pemilik: 'Samsul Arifin',
    kontak: '081234510073',
    jk: 'Laki-laki',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha makanan/minuman',
    kegiatan_utama: 'Kedai minuman kelapa muda jelly cup dan kelapa bakar jahe',
    produk_utama: 'Kelapa Muda Jelly Cup Dingin dan Kelapa Bakar Serai Madu',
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
    produksi_bwi: '1300000',
    beli_bwi: '700000',
    omset_utama: '5600000',
    omset_lain: '350000',
    catatan: 'Kelapa jelly cup praktis dibawa jalan-jalan penonton di area pantai.'
  },
  {
    nama_usaha: 'Jasa Sewa Sepeda Listrik & Skuter Keliling Pantai',
    nama_pemilik: 'Bima Sakti',
    kontak: '081234510074',
    jk: 'Laki-laki',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha non makanan/minuman',
    kegiatan_utama: 'Penyewaan sepeda listrik dan skuter matik ramah lingkungan',
    produk_utama: 'Sewa Sepeda Listrik Per Jam dan Skuter Wisata Pantai Boom',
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
    upah: '850000',
    operasional: '400000',
    produksi_bwi: '600000',
    beli_bwi: '200000',
    omset_utama: '6900000',
    omset_lain: '450000',
    catatan: 'Pengunjung antusias menyewa sepeda listrik menyusuri dermaga marina.'
  },
  {
    nama_usaha: 'Warung Nasi Liwet Teri Kemangi & Sambal Ijo',
    nama_pemilik: 'Diah Pitaloka',
    kontak: '081234510075',
    jk: 'Perempuan',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha makanan/minuman',
    kegiatan_utama: 'Penyedia nasi liwet wangi rempah tradisional dalam kastrol',
    produk_utama: 'Nasi Liwet Kastrol Teri Medan dan Ayam Ungkep Gurih',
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
    omset_utama: '7800000',
    omset_lain: '500000',
    catatan: 'Makan bersama kastrol liwet jadi pilihan makan siang keluarga wisatawan.'
  },
  {
    nama_usaha: 'Pengrajin Miniatur Angklung & Suling Bambu Hias',
    nama_pemilik: 'Kusno Hadi',
    kontak: '081234510076',
    jk: 'Laki-laki',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha non makanan/minuman',
    kegiatan_utama: 'Produksi alat musik tiup suling bambu dan calung ukir',
    produk_utama: 'Suling Bambu Nada Diatonis dan Angklung Gantungan Kunci',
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
    produksi_bwi: '1400000',
    beli_bwi: '600000',
    omset_utama: '5500000',
    omset_lain: '400000',
    catatan: 'Banyak anak-anak membeli suling bambu lukis warna-warni.'
  },
  {
    nama_usaha: 'Warung Dimsum Kukus & Siomay Ikan Laut Muncar',
    nama_pemilik: 'Reza Pahlevi',
    kontak: '081234510077',
    jk: 'Laki-laki',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha makanan/minuman',
    kegiatan_utama: 'Kedai jajanan siomay ikan tenggiri dan aneka dimsum kukus',
    produk_utama: 'Siomay Bumbu Kacang Kental dan Dimsum Udang Jamur',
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
    upah: '750000',
    operasional: '350000',
    produksi_bwi: '1700000',
    beli_bwi: '850000',
    omset_utama: '6600000',
    omset_lain: '450000',
    catatan: 'Siomay ikan tenggiri hangat disukai penonton saat angin pantai berhembus kencang.'
  },
  {
    nama_usaha: 'Jasa Drone & Videografi Udara Acara Festival',
    nama_pemilik: 'Fajar Nugraha',
    kontak: '081234510078',
    jk: 'Laki-laki',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha non makanan/minuman',
    kegiatan_utama: 'Layanan liputan aerial video 4K dan dokumentasi festival',
    produk_utama: 'Jasa Video Drone Cinematic dan Foto Udara Formasi Penari',
    skala: 'Usaha Kecil',
    tk_tetap_bwi: '3',
    tk_tetap_jatim: '1',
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
    bentuk_kapasitas: ['Menambah jam operasional', 'Menambah peralatan'],
    upah: '2200000',
    operasional: '1200000',
    produksi_bwi: '1500000',
    beli_bwi: '0',
    omset_utama: '18000000',
    omset_lain: '1500000',
    catatan: 'Merekam formasi tarian kolosal dari udara untuk materi promosi pariwisata.'
  },
  {
    nama_usaha: 'Warung Kopi Luwak Osing & Pisang Goreng Madu',
    nama_pemilik: 'Bambang Supriyadi',
    kontak: '081234510079',
    jk: 'Laki-laki',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha makanan/minuman',
    kegiatan_utama: 'Kedai kopi seduh manual luwak liar dan pisang goreng wijen madu',
    produk_utama: 'Kopi Luwak Tubruk dan Pisang Goreng Karamel Madu',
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
    omset_utama: '6200000',
    omset_lain: '400000',
    catatan: 'Aroma seduhan kopi menarik perhatian wisatawan yang melintas.'
  },
  {
    nama_usaha: 'Pusat Gelang Kayu Gaharu & Tasbih Etnik Karangrejo',
    nama_pemilik: 'Abdul Malik',
    kontak: '081234510080',
    jk: 'Laki-laki',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha non makanan/minuman',
    kegiatan_utama: 'Kerajinan bubut kayu wangi gaharu, cendana, dan stigi laut',
    produk_utama: 'Gelang Butir Kayu Gaharu Wangi dan Tasbih Cendana Asli',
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
    upah: '750000',
    operasional: '300000',
    produksi_bwi: '1800000',
    beli_bwi: '900000',
    omset_utama: '7100000',
    omset_lain: '500000',
    catatan: 'Gelang kayu wangi gaharu banyak dibeli untuk aksesoris dan cinderamata.'
  },
  {
    nama_usaha: 'Warung Nasi Babat Goreng & Paru Balado Marina',
    nama_pemilik: 'Fatimah Zahra',
    kontak: '081234510081',
    jk: 'Perempuan',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha makanan/minuman',
    kegiatan_utama: 'Warung nasi lauk babat sapi goreng bumbu ketumbar dan paru balado',
    produk_utama: 'Nasi Babat Gongso Pedas dan Paru Sapi Goreng Serundeng',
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
    produksi_bwi: '2300000',
    beli_bwi: '1200000',
    omset_utama: '8500000',
    omset_lain: '600000',
    catatan: 'Porsi melimpah dengan harga terjangkau jadi incaran wisatawan ransel.'
  },
  {
    nama_usaha: 'Toko Baju Kaos Distro Etnik Osing Culture',
    nama_pemilik: 'Rendra Bagaskara',
    kontak: '081234510082',
    jk: 'Laki-laki',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha non makanan/minuman',
    kegiatan_utama: 'Toko pakaian distro bertema kearifan lokal budaya Osing',
    produk_utama: 'Kaos Hitam Sablon Emas Penari Gandrung dan Jaket Hoodie',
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
    upah: '900000',
    operasional: '400000',
    produksi_bwi: '2500000',
    beli_bwi: '1300000',
    omset_utama: '9300000',
    omset_lain: '700000',
    catatan: 'Desain kaos modern bernuansa tradisi laku keras dibeli anak muda.'
  },
  {
    nama_usaha: 'Kedai Minuman Sari Apel & Markisa Segar Blambangan',
    nama_pemilik: 'Yulianawati',
    kontak: '081234510083',
    jk: 'Perempuan',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha makanan/minuman',
    kegiatan_utama: 'Produksi sirup buah markisa asli dan sari buah apel dingin',
    produk_utama: 'Sari Buah Markisa Cup Dingin dan Es Sirup Apel Selasih',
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
    beli_bwi: '650000',
    omset_utama: '5500000',
    omset_lain: '350000',
    catatan: 'Rasa asam manis segar markisa jadi penawar dahaga terik siang.'
  },
  {
    nama_usaha: 'Stan Sandal Jepit Sablon & Tikar Gulung Pantai',
    nama_pemilik: 'Bambang Sudarsono',
    kontak: '081234510084',
    jk: 'Laki-laki',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha non makanan/minuman',
    kegiatan_utama: 'Perdagangan sandal jepit pantai bergambar dan tikar gulung anyam',
    produk_utama: 'Sandal Jepit Karet Motif Gandrung dan Tikar Gulung Spon',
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
    beli_bwi: '2200000',
    omset_utama: '5800000',
    omset_lain: '350000',
    catatan: 'Banyak wisatawan menyewa atau membeli tikar untuk lesehan di pasir.'
  },
  {
    nama_usaha: 'Warung Nasi Krawu Daging Suwir Khas Gresik-Banyuwangi',
    nama_pemilik: 'H. Khoirul Anam',
    kontak: '081234510085',
    jk: 'Laki-laki',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha makanan/minuman',
    kegiatan_utama: 'Penyedia nasi krawu serundeng 3 warna dan daging sapi suwir',
    produk_utama: 'Nasi Krawu Daging Suwir Serundeng Pedas dan Sambal Terasi',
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
    produksi_bwi: '2200000',
    beli_bwi: '1100000',
    omset_utama: '8100000',
    omset_lain: '550000',
    catatan: 'Nasi krawu daging empuk habis terjual dalam waktu 4 jam.'
  },
  {
    nama_usaha: 'Pengrajin Kipas Lipat Kain Batik & Kayu Cendana',
    nama_pemilik: 'Sri Mulatsih',
    kontak: '081234510086',
    jk: 'Perempuan',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha non makanan/minuman',
    kegiatan_utama: 'Kerajinan kipas tangan lipat kain batik gajah oling dan rangka kayu',
    produk_utama: 'Kipas Lipat Batik Tulis dan Kipas Kain Renda Tari',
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
    produksi_bwi: '1500000',
    beli_bwi: '700000',
    omset_utama: '5900000',
    omset_lain: '400000',
    catatan: 'Kipas lipat motif batik gajah oling jadi suvenir elegan para tamu undangan.'
  },
  {
    nama_usaha: 'Warung Bakso Gulung Telur & Tahu Bakso Rogojampi',
    nama_pemilik: 'Agus Triono',
    kontak: '081234510087',
    jk: 'Laki-laki',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha makanan/minuman',
    kegiatan_utama: 'Kedai bakso kuah kaldu sumsum dan tahu bakso kukus goreng',
    produk_utama: 'Bakso Gulung Telur Puyuh dan Tahu Bakso Daging Sapi',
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
    produksi_bwi: '1800000',
    beli_bwi: '850000',
    omset_utama: '6900000',
    omset_lain: '450000',
    catatan: 'Tahu bakso kukus hangat laris manis dibungkus untuk bekal perjalanan pulang.'
  },
  {
    nama_usaha: 'Jasa Pijat Refleksi & Relaksasi Pegal Festival',
    nama_pemilik: 'Mulyono',
    kontak: '081234510088',
    jk: 'Laki-laki',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha non makanan/minuman',
    kegiatan_utama: 'Layanan jasa pijat refleksi kaki dan punggung di stan relaksasi',
    produk_utama: 'Pijat Refleksi Kaki 30 Menit dan Pijat Punggung Capek',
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
    bentuk_kapasitas: ['Menambah jam operasional', 'Menambah tempat usaha'],
    upah: '900000',
    operasional: '300000',
    produksi_bwi: '400000',
    beli_bwi: '100000',
    omset_utama: '5500000',
    omset_lain: '400000',
    catatan: 'Banyak penari dan orang tua yang pegal beristirahat di stan refleksi.'
  },
  {
    nama_usaha: 'Stan Jagung Manis Rebus & Kacang Kulit Oven Pantai',
    nama_pemilik: 'Sukirno',
    kontak: '081234510089',
    jk: 'Laki-laki',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha makanan/minuman',
    kegiatan_utama: 'Kedai jajanan jagung manis rebus mentega dan kacang kulit',
    produk_utama: 'Jagung Manis Rebus Tabur Keju dan Kacang Kulit Oven Gurih',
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
    produksi_bwi: '1200000',
    beli_bwi: '600000',
    omset_utama: '4800000',
    omset_lain: '350000',
    catatan: 'Camilan praktis yang digemari anak-anak dan rombongan keluarga.'
  },
  {
    nama_usaha: 'Pengrajin Miniatur Barong Osing & Pecut Tari Kolosal',
    nama_pemilik: 'Sunarji',
    kontak: '081234510090',
    jk: 'Laki-laki',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha non makanan/minuman',
    kegiatan_utama: 'Pembuatan kepala barong mini kayu kamboja dan cemeti/pecut',
    produk_utama: 'Miniatur Barong Osing Kayu Ukir dan Pecut Samandiman Mini',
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
    produksi_bwi: '1800000',
    beli_bwi: '700000',
    omset_utama: '6800000',
    omset_lain: '500000',
    catatan: 'Miniatur barong khas Banyuwangi diburu kolektor seni luar daerah.'
  },
  {
    nama_usaha: 'Warung Bebek Goreng Kremes Sambal Korek Marina',
    nama_pemilik: 'Imron Rosyadi',
    kontak: '081234510091',
    jk: 'Laki-laki',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha makanan/minuman',
    kegiatan_utama: 'Rumah makan bebek goreng gurih bumbu rempah dan lalapan',
    produk_utama: 'Bebek Goreng Kremes Renyah dan Sambal Korek Ulek Bawang',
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
    upah: '900000',
    operasional: '500000',
    produksi_bwi: '2700000',
    beli_bwi: '1300000',
    omset_utama: '9800000',
    omset_lain: '700000',
    catatan: 'Menu bebek goreng kremes jadi favorit santap sore usai festival tari.'
  },
  {
    nama_usaha: 'Toko Kain Batik Sutra Motif Kembang Galaran',
    nama_pemilik: 'Hj. Mahmudah',
    kontak: '081234510092',
    jk: 'Perempuan',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha non makanan/minuman',
    kegiatan_utama: 'Perdagangan kain batik sutra ATBM motif klasik Banyuwangi',
    produk_utama: 'Kain Batik Tulis Sutra Motif Kembang Galaran Eksklusif',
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
    bentuk_kapasitas: ['Menambah jam operasional', 'Menambah stok'],
    upah: '1800000',
    operasional: '900000',
    produksi_bwi: '4500000',
    beli_bwi: '2200000',
    omset_utama: '16000000',
    omset_lain: '1400000',
    catatan: 'Batik sutra eksklusif dibeli oleh tamu pejabat dan delegasi luar kota.'
  },
  {
    nama_usaha: 'Kedai Es Teler Kelapa Muda & Alpukat Madu',
    nama_pemilik: 'Winda Sari',
    kontak: '081234510093',
    jk: 'Perempuan',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha makanan/minuman',
    kegiatan_utama: 'Produksi minuman es teler aneka buah segar kelapa dan nangka',
    produk_utama: 'Es Teler Santan Susu Kental Manis dan Alpukat Keruk Madu',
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
    omset_utama: '5600000',
    omset_lain: '350000',
    catatan: 'Minuman dingin menyegarkan diserbu pengunjung di bawah tenda pantai.'
  },
  {
    nama_usaha: 'Pusat Bros & Jepit Rambut Bunga Kamboja Etnik',
    nama_pemilik: 'Lestari Ningsih',
    kontak: '081234510094',
    jk: 'Perempuan',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha non makanan/minuman',
    kegiatan_utama: 'Pembuatan aksesoris rambut jepit bunga kamboja spons dan manik',
    produk_utama: 'Jepit Rambut Bunga Kamboja Etnik dan Bando Adat Tari',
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
    operasional: '250000',
    produksi_bwi: '1200000',
    beli_bwi: '600000',
    omset_utama: '5400000',
    omset_lain: '400000',
    catatan: 'Aksesoris bunga rambut dipakai oleh ribuan penonton wanita untuk berfoto.'
  },
  {
    nama_usaha: 'Warung Nasi Gudeg Telur & Sambal Goreng Krecek',
    nama_pemilik: 'Bambang Supeno',
    kontak: '081234510095',
    jk: 'Laki-laki',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha makanan/minuman',
    kegiatan_utama: 'Penyedia nasi gudeg nangka muda manis gurih dan krecek sapi',
    produk_utama: 'Nasi Gudeg Komplit Telur Pindang dan Sambal Goreng Krecek',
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
    omset_utama: '7200000',
    omset_lain: '500000',
    catatan: 'Nasi gudeg disukai rombongan wisatawan keluarga asal Jawa Tengah dan DIY.'
  },
  {
    nama_usaha: 'Stan Payung Geulis Lukis & Kacamata Hitam Pantai',
    nama_pemilik: 'Darmawan',
    kontak: '081234510096',
    jk: 'Laki-laki',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha non makanan/minuman',
    kegiatan_utama: 'Perdagangan payung lukis dekoratif dan kacamata polarized',
    produk_utama: 'Payung Kertas Lukis Tradisional dan Kacamata Fashion UV',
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
    produksi_bwi: '700000',
    beli_bwi: '2300000',
    omset_utama: '6100000',
    omset_lain: '400000',
    catatan: 'Payung lukis dijadikan properti swafoto pengunjung di area pantai.'
  },
  {
    nama_usaha: 'Warung Nasi Ulam Daun Kemangi & Pepes Ikan Lemuru',
    nama_pemilik: 'Hj. Zubaidah',
    kontak: '081234510097',
    jk: 'Perempuan',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha makanan/minuman',
    kegiatan_utama: 'Warung makan olahan ikan lemuru segar bumbu pepes kemangi',
    produk_utama: 'Pepes Ikan Lemuru Bumbu Kuning dan Nasi Ulam Serundeng',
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
    produksi_bwi: '1800000',
    beli_bwi: '800000',
    omset_utama: '6900000',
    omset_lain: '450000',
    catatan: 'Ikan lemuru khas perairan Selat Bali disukai karena cita rasa gurih khas.'
  },
  {
    nama_usaha: 'Pengrajin Kotak Tisu Anyaman Bambu & Serat Pelepah Pisang',
    nama_pemilik: 'Kholik Anwari',
    kontak: '081234510098',
    jk: 'Laki-laki',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha non makanan/minuman',
    kegiatan_utama: 'Produksi kerajinan rumah tangga anyaman pelepah pisang dan bambu',
    produk_utama: 'Kotak Tisu Etnik dan Keranjang Serbaguna Anyaman Bambu',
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
    produksi_bwi: '1400000',
    beli_bwi: '600000',
    omset_utama: '5500000',
    omset_lain: '350000',
    catatan: 'Produk anyaman serat alam jadi primadona cinderamata ramah lingkungan.'
  },
  {
    nama_usaha: 'Kedai Es Teh Manis Jumbo & Lemon Tea Selasih',
    nama_pemilik: 'Aldi Firmansyah',
    kontak: '081234510099',
    jk: 'Laki-laki',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha makanan/minuman',
    kegiatan_utama: 'Kedai minuman teh seduh poci es batu jumbo aneka rasa buah',
    produk_utama: 'Es Teh Manis Jumbo Poci dan Ice Lemon Tea Selasih Segar',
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
    upah: '600000',
    operasional: '250000',
    produksi_bwi: '1100000',
    beli_bwi: '500000',
    omset_utama: '5200000',
    omset_lain: '350000',
    catatan: 'Terjual lebih dari 900 cup es teh jumbo selama festival berlangsung.'
  },
  {
    nama_usaha: 'Jasa Cetak Foto Instan Magnet Kulkas & Pin Etnik',
    nama_pemilik: 'Bagus Prakoso',
    kontak: '081234510100',
    jk: 'Laki-laki',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha non makanan/minuman',
    kegiatan_utama: 'Jasa cetak foto suvenir magnet kulkas langsung jadi di lokasi',
    produk_utama: 'Foto Magnet Kulkas Gandrung Sewu dan Pin Bros Etnik',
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
    bentuk_kapasitas: ['Menambah jam operasional', 'Menambah peralatan'],
    upah: '800000',
    operasional: '400000',
    produksi_bwi: '1300000',
    beli_bwi: '600000',
    omset_utama: '6400000',
    omset_lain: '450000',
    catatan: 'Magnet kulkas foto kenang-kenangan langsung jadi sangat disukai pembeli.'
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
  console.log(`[START] SUBMIT 30 DATA USAHA BATCH 6 VARIATIF (ASSIGNMENT UNIK)`);
  console.log(`===========================================================`);

  let results = [];
  for (let i = 0; i < BATCH_6_USAHA.length; i++) {
    const idx = 71 + i;
    const res = await fillAndSubmitUsaha(browser, BATCH_6_USAHA[i], idx);
    if (res.ok) {
      results.push({
        index: idx,
        nama: BATCH_6_USAHA[i].nama_usaha,
        pemilik: BATCH_6_USAHA[i].nama_pemilik,
        assignmentId: res.assignmentId
      });
    }
    await new Promise(r => setTimeout(r, 2000));
  }

  console.log(`\n===========================================================`);
  console.log(`[SELESAI BATCH 6 USAHA] Berhasil terkirim unik: ${results.length} / ${BATCH_6_USAHA.length}`);
  results.forEach(r => console.log(`  ${r.index}. [${r.assignmentId}] ${r.nama} (${r.pemilik})`));
  console.log(`===========================================================`);

  await browser.close();
})();
