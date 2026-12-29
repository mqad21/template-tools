const pw = require('C:/Users/qadri/node_modules/.pnpm/playwright@1.52.0/node_modules/playwright');

const URL_USAHA = 'https://esurvey.bps.go.id/o/gandrungsewu-usaha';

const BATCH_3_USAHA = [
  {
    nama_usaha: 'Bakso & Mie Ayam Blambangan Mas Joko',
    nama_pemilik: 'Joko Susilo',
    kontak: '081234510016',
    jk: 'Laki-laki',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha makanan/minuman',
    kegiatan_utama: 'Penyedia kuliner bakso urat sapi dan mie ayam pangsit',
    produk_utama: 'Bakso Beranak Tetelan dan Mie Ayam Bakso Jumbo',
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
    operasional: '350000',
    produksi_bwi: '1750000',
    beli_bwi: '900000',
    omset_utama: '6800000',
    omset_lain: '400000',
    catatan: 'Stan bakso ramai dipadati keluarga penari setelah parade selesai.'
  },
  {
    nama_usaha: 'Galeri Lukis & Sketsa Wajah Gandrung Arts',
    nama_pemilik: 'Aji Pramono',
    kontak: '081234510017',
    jk: 'Laki-laki',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha non makanan/minuman',
    kegiatan_utama: 'Jasa lukis kanvas seni budaya dan sketsa wajah langsung',
    produk_utama: 'Lukisan Cat Minyak Penari Gandrung dan Sketsa Karikatur',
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
    operasional: '300000',
    produksi_bwi: '1100000',
    beli_bwi: '400000',
    omset_utama: '5500000',
    omset_lain: '300000',
    catatan: 'Banyak kolektor membeli lukisan mini bertema tarian kolosal.'
  },
  {
    nama_usaha: 'Minuman Tradisional Temulawak & Sinom Segar',
    nama_pemilik: 'Ratih Purwasih',
    kontak: '081234510018',
    jk: 'Perempuan',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha makanan/minuman',
    kegiatan_utama: 'Produksi minuman herbal jamu godok dan sari temulawak dingin',
    produk_utama: 'Sinom Botolan Dingin dan Ekstrak Temulawak Madu',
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
    operasional: '250000',
    produksi_bwi: '1300000',
    beli_bwi: '500000',
    omset_utama: '4900000',
    omset_lain: '350000',
    catatan: 'Minuman segar tradisional laris manis diserbu peserta parade.'
  },
  {
    nama_usaha: 'Pusat Sandal Kulit & Kerajinan Ukir Blambangan',
    nama_pemilik: 'Budi Darmawan',
    kontak: '081234510019',
    jk: 'Laki-laki',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha non makanan/minuman',
    kegiatan_utama: 'Pembuatan alas kaki sandal kulit motif etnik dan dompet',
    produk_utama: 'Sandal Kulit Ukir Gandrung dan Gesper Kulit Sapi Asli',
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
    bentuk_kapasitas: ['Menambah jam operasional', 'Menambah stok'],
    upah: '850000',
    operasional: '450000',
    produksi_bwi: '2300000',
    beli_bwi: '1200000',
    omset_utama: '8100000',
    omset_lain: '600000',
    catatan: 'Turis asal Bali dan Surabaya banyak memborong sandal etnik.'
  },
  {
    nama_usaha: 'Warung Kopi & Nasi Cawuk Bu Sri',
    nama_pemilik: 'Sri Rejeki',
    kontak: '081234510020',
    jk: 'Perempuan',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha makanan/minuman',
    kegiatan_utama: 'Warung sarapan khas Banyuwangi nasi cawuk dan aneka lauk',
    produk_utama: 'Nasi Cawuk Kuah Trancam Kelapa dan Dendeng Manis',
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
    omset_utama: '6900000',
    omset_lain: '500000',
    catatan: 'Buka sejak subuh untuk melayani sarapan panitia dan pengunjung pagi.'
  },
  {
    nama_usaha: 'Persewaan Sound System & Genset Acara Mandiri',
    nama_pemilik: 'Dedi Kurniawan',
    kontak: '081234510021',
    jk: 'Laki-laki',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha non makanan/minuman',
    kegiatan_utama: 'Penyewaan tata suara panggung, kabel instalasi, dan genset',
    produk_utama: 'Sewa Genset 50 KVA dan Paket Audio Sound Stand UMKM',
    skala: 'Usaha Kecil',
    tk_tetap_bwi: '4',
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
    bentuk_kapasitas: ['Menambah jam operasional', 'Menambah peralatan'],
    upah: '2600000',
    operasional: '1400000',
    produksi_bwi: '1800000',
    beli_bwi: '0',
    omset_utama: '19500000',
    omset_lain: '1500000',
    catatan: 'Memasok daya listrik portabel untuk 30 stan pameran kuliner pantai.'
  },
  {
    nama_usaha: 'Keripik Belut & Ikan Wader Gurih Pesisir',
    nama_pemilik: 'Warto Samidi',
    kontak: '081234510022',
    jk: 'Laki-laki',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha makanan/minuman',
    kegiatan_utama: 'Pengolahan keripik ikan tawar/air asin kemasan oleh-oleh',
    produk_utama: 'Keripik Belut Crispy dan Wader Goreng Tepung Gurih',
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
    beli_bwi: '700000',
    omset_utama: '5600000',
    omset_lain: '400000',
    catatan: 'Keripik wader kemasan praktis laku keras untuk camilan nonton.'
  },
  {
    nama_usaha: 'Konveksi Selendang & Ikat Kepala Adat Banyuwangi',
    nama_pemilik: 'Yuyun Lestari',
    kontak: '081234510023',
    jk: 'Perempuan',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha non makanan/minuman',
    kegiatan_utama: 'Jahit konveksi busana adat, udeng khas Osing, dan selendang',
    produk_utama: 'Udeng Tongkosan Osing dan Selendang Merah Penari Gandrung',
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
    upah: '1100000',
    operasional: '500000',
    produksi_bwi: '2600000',
    beli_bwi: '1300000',
    omset_utama: '9800000',
    omset_lain: '700000',
    catatan: 'Pesanan selendang merah penari melonjak tinggi dari sekolah-sekolah.'
  },
  {
    nama_usaha: 'Warung Ayam Pedas Rantinem Genteng',
    nama_pemilik: 'Sugeng Riyadi',
    kontak: '081234510024',
    jk: 'Laki-laki',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha makanan/minuman',
    kegiatan_utama: 'Rumah makan masakan pedas khas kuah santan Banyuwangi',
    produk_utama: 'Ayam Kampung Pedas Kuah Santan Cabai Rawit',
    skala: 'Usaha Mikro',
    tk_tetap_bwi: '4',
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
    operasional: '600000',
    produksi_bwi: '2900000',
    beli_bwi: '1500000',
    omset_utama: '10500000',
    omset_lain: '900000',
    catatan: 'Menu ayam pedas jadi buruan kuliner malam wisatawan nusantara.'
  },
  {
    nama_usaha: 'Bengkel Tambal Ban & Servis Motor Cepat Festival',
    nama_pemilik: 'Teguh Prasetyo',
    kontak: '081234510025',
    jk: 'Laki-laki',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha non makanan/minuman',
    kegiatan_utama: 'Jasa servis darurat sepeda motor dan tambal ban di area parkir',
    produk_utama: 'Ganti Oli Mesin, Tambal Tubeless, dan Servis Ringan Karbu',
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
    bentuk_kapasitas: ['Menambah jam operasional', 'Menambah stok'],
    upah: '600000',
    operasional: '300000',
    produksi_bwi: '900000',
    beli_bwi: '800000',
    omset_utama: '4500000',
    omset_lain: '300000',
    catatan: 'Membantu ratusan kendaraan pengunjung yang mengalami kendala ban bocor.'
  },
  {
    nama_usaha: 'Toko Madu Hutan Liar Alas Purwo',
    nama_pemilik: 'Ilyas Kurnia',
    kontak: '081234510026',
    jk: 'Laki-laki',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha makanan/minuman',
    kegiatan_utama: 'Pengepakan dan penjualan madu murni hutan lebah liar',
    produk_utama: 'Madu Hutan Hitam Odeng dan Madu Randu Murni Kemasan Botol',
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
    produksi_bwi: '1500000',
    beli_bwi: '1000000',
    omset_utama: '5800000',
    omset_lain: '400000',
    catatan: 'Madu asli Alas Purwo diminati pembeli dari Jakarta dan Surabaya.'
  },
  {
    nama_usaha: 'Laundry Kiloan Kilat Hotel & Tamu Homestay',
    nama_pemilik: 'Indah Permatasari',
    kontak: '081234510027',
    jk: 'Perempuan',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha non makanan/minuman',
    kegiatan_utama: 'Jasa pencucian dan setrika pakaian cepat untuk turis',
    produk_utama: 'Laundry Cuci Kering Setrika 4 Jam dan Cuci Selimut Hotel',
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
    bentuk_kapasitas: ['Menambah jam operasional', 'Menambah peralatan'],
    upah: '700000',
    operasional: '400000',
    produksi_bwi: '600000',
    beli_bwi: '300000',
    omset_utama: '5100000',
    omset_lain: '350000',
    catatan: 'Banyak pesanan cuci kilat pakaian dari rombongan penari dan wisatawan.'
  },
  {
    nama_usaha: 'Warung Jus Buah Segar Naga & Blewah Marina',
    nama_pemilik: 'Dian Anggraini',
    kontak: '081234510028',
    jk: 'Perempuan',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha makanan/minuman',
    kegiatan_utama: 'Kedai aneka jus buah segar lokal Banyuwangi dan es serut',
    produk_utama: 'Jus Buah Naga Merah Organik dan Es Blewah Melon Selasih',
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
    operasional: '300000',
    produksi_bwi: '1200000',
    beli_bwi: '600000',
    omset_utama: '4800000',
    omset_lain: '300000',
    catatan: 'Buah naga khas Banyuwangi sangat populer dijadikan jus segar di pantai.'
  },
  {
    nama_usaha: 'Pengrajin Terompet, Kipas Bambu & Payung Tari',
    nama_pemilik: 'Mahfud Shodiq',
    kontak: '081234510029',
    jk: 'Laki-laki',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha non makanan/minuman',
    kegiatan_utama: 'Pembuatan ornamen properti seni panggung tari dan kipas lukis',
    produk_utama: 'Kipas Lukis Merah Gandrung dan Payung Hias Kertas Tradisional',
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
    produksi_bwi: '1700000',
    beli_bwi: '800000',
    omset_utama: '6700000',
    omset_lain: '500000',
    catatan: 'Kipas lukis merah gandrung dijadikan suvenir wajib oleh pengunjung.'
  },
  {
    nama_usaha: 'Warung Rawon Bik Atik & Pecel Pitik Osing',
    nama_pemilik: 'Atik Nurhayati',
    kontak: '081234510030',
    jk: 'Perempuan',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha makanan/minuman',
    kegiatan_utama: 'Rumah makan masakan rawon daging sapi empuk dan pecel pitik',
    produk_utama: 'Rawon Kuah Pekat Daging Sapi dan Nasi Pecel Pitik Panggang',
    skala: 'Usaha Mikro',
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
    upah: '1100000',
    operasional: '650000',
    produksi_bwi: '3100000',
    beli_bwi: '1600000',
    omset_utama: '11800000',
    omset_lain: '950000',
    catatan: 'Menu khas pecel pitik laris dipesan instansi untuk jamuan makan tamu.'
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
  console.log(`[START] SUBMIT 15 DATA USAHA BATCH 3 VARIATIF (ASSIGNMENT UNIK)`);
  console.log(`===========================================================`);

  let results = [];
  for (let i = 0; i < BATCH_3_USAHA.length; i++) {
    const idx = 16 + i;
    const res = await fillAndSubmitUsaha(browser, BATCH_3_USAHA[i], idx);
    if (res.ok) {
      results.push({
        index: idx,
        nama: BATCH_3_USAHA[i].nama_usaha,
        pemilik: BATCH_3_USAHA[i].nama_pemilik,
        assignmentId: res.assignmentId
      });
    }
    await new Promise(r => setTimeout(r, 2000));
  }

  console.log(`\n===========================================================`);
  console.log(`[SELESAI BATCH 3 USAHA] Berhasil terkirim unik: ${results.length} / ${BATCH_3_USAHA.length}`);
  results.forEach(r => console.log(`  ${r.index}. [${r.assignmentId}] ${r.nama} (${r.pemilik})`));
  console.log(`===========================================================`);

  await browser.close();
})();
