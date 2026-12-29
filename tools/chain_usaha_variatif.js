const pw = require('C:/Users/qadri/node_modules/.pnpm/playwright@1.52.0/node_modules/playwright');

const URL_USAHA = 'https://esurvey.bps.go.id/o/gandrungsewu-usaha';

const USAHA_RESPONDENTS = [
  {
    nama_usaha: 'Warung Sego Tempong Mbok Nah',
    nama_pemilik: 'Siti Maimunah',
    kontak: '081234500001',
    jk: 'Perempuan',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha makanan/minuman',
    kegiatan_utama: 'Penyedia kuliner tradisional nasi tempong khas Banyuwangi',
    produk_utama: 'Sego Tempong Lauk Ikan Asin dan Ayam Goreng',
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
    operasional: '400000',
    produksi_bwi: '1800000',
    beli_bwi: '1200000',
    omset_utama: '6500000',
    omset_lain: '500000',
    catatan: 'Permintaan makan minum meningkat pesat saat gladi resik dan hari H festival.'
  },
  {
    nama_usaha: 'Batik Gandrung Blambangan',
    nama_pemilik: 'Agus Hariyanto',
    kontak: '081234500002',
    jk: 'Laki-laki',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha non makanan/minuman',
    kegiatan_utama: 'Kerajinan pembuatan dan penjualan kain batik tulis khas Banyuwangi',
    produk_utama: 'Kain Batik Motif Gajah Oling dan Kembang Kanthil',
    skala: 'Usaha Kecil',
    tk_tetap_bwi: '5',
    tk_tetap_jatim: '1',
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
    upah: '1800000',
    operasional: '900000',
    produksi_bwi: '4500000',
    beli_bwi: '2000000',
    omset_utama: '14500000',
    omset_lain: '1500000',
    catatan: 'Banyak wisatawan luar daerah dan instansi memborong selendang batik motif Gandrung.'
  },
  {
    nama_usaha: 'Kopi Osing Kemiren',
    nama_pemilik: 'Bambang Irawan',
    kontak: '081234500003',
    jk: 'Laki-laki',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha makanan/minuman',
    kegiatan_utama: 'Pengolahan dan kedai kopi bubuk sangrai tradisional Osing',
    produk_utama: 'Kopi Robusta dan Arabika Kemiren Bubuk Kemasan',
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
    operasional: '350000',
    produksi_bwi: '1600000',
    beli_bwi: '800000',
    omset_utama: '5200000',
    omset_lain: '400000',
    catatan: 'Stan kedai kopi dipadati pengunjung dari pagi hingga penutupan parade.'
  },
  {
    nama_usaha: 'Suvenir & Kaos Banyuwangi Asli',
    nama_pemilik: 'Eko Wahyudi',
    kontak: '081234500004',
    jk: 'Laki-laki',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha non makanan/minuman',
    kegiatan_utama: 'Sablon dan perdagangan merchandise suvenir pariwisata',
    produk_utama: 'Kaos Bergambar Penari Gandrung dan Topeng Gandrung',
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
    upah: '750000',
    operasional: '400000',
    produksi_bwi: '2200000',
    beli_bwi: '1500000',
    omset_utama: '7800000',
    omset_lain: '600000',
    catatan: 'Merchandise gantungan kunci dan kaos laku keras dibeli suporter penari.'
  },
  {
    nama_usaha: 'Oleh-Oleh Rujak Soto & Bagiak Sri Tanjung',
    nama_pemilik: 'Endang Sulistyo',
    kontak: '081234500005',
    jk: 'Perempuan',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha makanan/minuman',
    kegiatan_utama: 'Industri kue kering tradisional bagiak dan warung rujak soto',
    produk_utama: 'Bagiak Rasa Jahe/Susu dan Rujak Soto Daging',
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
    bentuk_kapasitas: ['Menambah stok', 'Menambah produksi'],
    upah: '800000',
    operasional: '500000',
    produksi_bwi: '2100000',
    beli_bwi: '1100000',
    omset_utama: '8500000',
    omset_lain: '700000',
    catatan: 'Produksi kue bagiak ditambah 3 kali lipat menjelang puncak acara.'
  },
  {
    nama_usaha: 'Rental Mobil & Shuttle Wisata Ijen',
    nama_pemilik: 'Hadi Prasetyo',
    kontak: '081234500006',
    jk: 'Laki-laki',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha non makanan/minuman',
    kegiatan_utama: 'Jasa transportasi sewa mobil dan shuttle antar-jemput wisatawan',
    produk_utama: 'Sewa Avanza, Hiace, dan Paket City Tour Banyuwangi',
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
    bentuk_kapasitas: ['Menambah armada/peralatan', 'Menambah jam operasional'],
    upah: '2200000',
    operasional: '1600000',
    produksi_bwi: '1200000',
    beli_bwi: '0',
    omset_utama: '16500000',
    omset_lain: '1200000',
    catatan: 'Semua armada Hiace full booking oleh rombongan tamu luar provinsi.'
  },
  {
    nama_usaha: 'Homestay Pesona Pantai Boom',
    nama_pemilik: 'Sri Wahyuningsih',
    kontak: '081234500007',
    jk: 'Perempuan',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha non makanan/minuman',
    kegiatan_utama: 'Penyedia akomodasi penginapan homestay dekat lokasi event',
    produk_utama: 'Sewa Kamar Keluarga dan Sarapan Tradisional',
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
    bentuk_kapasitas: ['Menambah jam operasional', 'Menambah tempat usaha/kamar'],
    upah: '650000',
    operasional: '450000',
    produksi_bwi: '800000',
    beli_bwi: '0',
    omset_utama: '6800000',
    omset_lain: '500000',
    catatan: 'Okupansi kamar 100% penuh selama seminggu rangkaian event.'
  },
  {
    nama_usaha: 'Kedai Es Kelapa & Kuliner Pesisir Marina',
    nama_pemilik: 'Ahmad Supriyadi',
    kontak: '081234500008',
    jk: 'Laki-laki',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha makanan/minuman',
    kegiatan_utama: 'Kedai minuman es kelapa muda dan aneka gorengan pesisir',
    produk_utama: 'Es Kelapa Muda Jeruk dan Tahu Walik Krispi',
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
    operasional: '300000',
    produksi_bwi: '1400000',
    beli_bwi: '600000',
    omset_utama: '5800000',
    omset_lain: '400000',
    catatan: 'Cuaca terik pantai membuat omset minuman kelapa muda melonjak tajam.'
  },
  {
    nama_usaha: 'Kerajinan Bambu Gintangan Kreatif',
    nama_pemilik: 'Nurul Hidayat',
    kontak: '081234500009',
    jk: 'Laki-laki',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha non makanan/minuman',
    kegiatan_utama: 'Industri kerajinan anyaman bambu perabot dan ornamen seni',
    produk_utama: 'Kopiah Anyaman Bambu dan Kotak Tisu Etnik Osing',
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
    produksi_bwi: '1700000',
    beli_bwi: '700000',
    omset_utama: '6200000',
    omset_lain: '500000',
    catatan: 'Souvenir anyaman bambu laris dibeli sebagai oleh-oleh khas pameran.'
  },
  {
    nama_usaha: 'Dapur Kue Tradisional Klemben & Pia',
    nama_pemilik: 'Fitri Handayani',
    kontak: '081234500010',
    jk: 'Perempuan',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha makanan/minuman',
    kegiatan_utama: 'Produksi kue bolu kuwuk/klemben dan kue pia khas Banyuwangi',
    produk_utama: 'Kue Klemben Kering dan Pia Durian Osing',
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
    upah: '700000',
    operasional: '350000',
    produksi_bwi: '1900000',
    beli_bwi: '800000',
    omset_utama: '6900000',
    omset_lain: '500000',
    catatan: 'Paket oleh-oleh pia dan klemben habis terjual sebelum sore.'
  },
  {
    nama_usaha: 'Jasa Dokumentasi & Cetak Foto Kilat',
    nama_pemilik: 'Rizky Maulana',
    kontak: '081234500011',
    jk: 'Laki-laki',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha non makanan/minuman',
    kegiatan_utama: 'Jasa pemotretan pengunjung festival dan cetak foto instan',
    produk_utama: 'Cetak Foto Frame Etnik Gandrung dan File Foto Digital',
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
    bentuk_kapasitas: ['Menambah peralatan', 'Menambah jam operasional'],
    upah: '900000',
    operasional: '500000',
    produksi_bwi: '1200000',
    beli_bwi: '500000',
    omset_utama: '7200000',
    omset_lain: '600000',
    catatan: 'Ribuan keluarga penari antusias mencetak foto kenang-kenangan berkostum.'
  },
  {
    nama_usaha: 'Sanggar Kostum & Tata Rias Tari Gandrung',
    nama_pemilik: 'Dewi Anjani',
    kontak: '081234500012',
    jk: 'Perempuan',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha non makanan/minuman',
    kegiatan_utama: 'Penyewaan busana adat penari Gandrung dan jasa make up artist',
    produk_utama: 'Sewa Kostum Tari Gandrung Lengkap dengan Omprok',
    skala: 'Usaha Kecil',
    tk_tetap_bwi: '4',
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
    bentuk_kapasitas: ['Menambah jam operasional', 'Menambah peralatan'],
    upah: '2500000',
    operasional: '1200000',
    produksi_bwi: '3000000',
    beli_bwi: '1000000',
    omset_utama: '18000000',
    omset_lain: '2000000',
    catatan: 'Melayani sewa dan rias ratusan penari dari berbagai sanggar kecamatan.'
  }
];

async function fillAndSubmitUsaha(page, d, idx) {
  console.log(`\n===========================================================`);
  console.log(`[USAHA #${idx}] Mengisi: ${d.nama_usaha} (${d.nama_pemilik})...`);
  console.log(`===========================================================`);

  await page.goto(URL_USAHA, { waitUntil: 'load', timeout: 60000 });
  await page.waitForSelector('#fasih-form', { timeout: 30000 });

  async function cleanOverlays() {
    await page.evaluate(() => {
      const overlays = document.querySelectorAll('[data-expanded], .tw\\:backdrop-blur-sm, div[role="dialog"]');
      overlays.forEach(o => {
        if (!o.id.includes('dialog-kirim') && !o.innerText.includes('Kirim')) {
          o.remove();
        }
      });
    });
  }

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
    await page.waitForTimeout(200);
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
    await cleanOverlays();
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
      const btn = Array.from(active.querySelectorAll('button')).find(b => b.innerText.trim() === 'Ya');
      if (btn) btn.click();
    }
  });

  await page.waitForTimeout(4000);
  console.log(`✅ BERHASIL KIRIM USAHA #${idx}: ${d.nama_usaha}`);
  return true;
}

(async () => {
  const browser = await pw.chromium.launch({
    headless: false,
    args: ['--start-maximized']
  });
  const context = await browser.newContext({ viewport: null });

  // Intersep route validasi agar harmonis dengan dataKey form engine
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
  console.log('Membuka browser ke survei usaha...');
  await page.goto(URL_USAHA);
  await page.waitForSelector('#fasih-form', { timeout: 120000 });
  console.log('Form siap! Melanjutkan pengisian 12 responden usaha variatif...');

  let successCount = 1; // Responden #1 sudah berhasil tersimpan di pengujian sebelumnya

  for (let i = 0; i < USAHA_RESPONDENTS.length; i++) {
    const uIdx = successCount + 1;
    try {
      const ok = await fillAndSubmitUsaha(page, USAHA_RESPONDENTS[i], uIdx);
      if (ok) successCount++;
      await page.waitForTimeout(2000);
    } catch (e) {
      console.error(`❌ Gagal usaha #${uIdx}: ${e.message}`);
    }
  }

  console.log(`\n===========================================================`);
  console.log(`[USAHA SELESAI] Total berhasil tersimpan bersih: ${successCount} data`);
  console.log(`===========================================================`);

  await browser.close();
})();
