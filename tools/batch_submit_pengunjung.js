const pw = require('C:/Users/qadri/node_modules/.pnpm/playwright@1.52.0/node_modules/playwright');

const URL_PENGUNJUNG = 'https://esurvey.bps.go.id/o/gandrungsewu-pengunjung';

const RESPONDENTS_PENGUNJUNG = [
  {
    nama: 'Budi Santoso',
    jk: 'Laki-laki',
    usia: '28',
    pendidikan: 'SMA/MA/SMK',
    pekerjaan_kw: 'Staf Administrasi',
    kategori_kerja: 'Staf',
    peran_lainnya: 'Fotografer Komunitas',
    negara: 'Indonesia',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    tujuan: 'Gandrung Sewu',
    rombongan: '2',
    hadir: '2',
    pp: 'Tidak',
    malam: '2',
    akomodasi: 'Hotel Bintang 1/2/3',
    angkutan: ['Kereta Api', 'Angkutan umum'],
    paket: 'Tidak',
    motivasi: 'Menikmati pertunjukan Gandrung Sewu',
    sumber: 'Media Sosial',
    kegiatan: ['Wisata kesenian', 'Wisata kuliner'],
    kesan: 'Positif',
    alasan: 'Pertunjukan tari kolosal sangat memukau dan tertata rapi.',
    saran_ada: 'Ya',
    saran_teks: 'Perbanyak kantong parkir resmi dan armada shuttle.',
    kontak: '081234567801',
    catatan: 'Responden sangat ramah dan antusias.',
    akomodasi_rp: '700000',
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
    nama: 'Siti Nurhaliza',
    jk: 'Perempuan',
    usia: '24',
    pendidikan: 'D4/S1',
    pekerjaan_kw: 'Tenaga Profesional',
    kategori_kerja: 'Tenaga Profesional',
    peran_lainnya: 'Penonton Festival Budaya',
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
    sumber: 'Keluarga/Teman',
    kegiatan: ['Wisata kesenian', 'Wisata kuliner'],
    kesan: 'Positif',
    alasan: 'Kostum penari Gandrung sangat indah dan mempesona.',
    saran_ada: 'Tidak',
    kontak: '081234567802',
    catatan: 'Responden datang bersama keluarga besar.',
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
    nama: 'Agus Setiawan',
    jk: 'Laki-laki',
    usia: '35',
    pendidikan: 'D4/S1',
    pekerjaan_kw: 'Tenaga Profesional',
    kategori_kerja: 'Tenaga Profesional',
    peran_lainnya: 'Fotografer Lepas',
    negara: 'Indonesia',
    prov: 'DKI Jakarta',
    kab: 'Jakarta Selatan',
    tujuan: 'Gandrung Sewu',
    rombongan: '1',
    hadir: '1',
    pp: 'Tidak',
    malam: '3',
    akomodasi: 'Hotel Bintang 4/5',
    angkutan: ['Pesawat', 'Mobil Sewaan'],
    paket: 'Tidak',
    motivasi: 'Keperluan pekerjaan',
    sumber: 'Media Sosial',
    kegiatan: ['Wisata kesenian', 'Wisata kuliner'],
    kesan: 'Positif',
    alasan: 'Spot fotografi budaya sangat menakjubkan.',
    saran_ada: 'Ya',
    saran_teks: 'Sediakan tribun khusus peliput dan fotografer.',
    kontak: '081234567803',
    catatan: 'Wawancara lancar di area media.',
    akomodasi_rp: '2100000',
    makan_rp: '900000',
    pesawat_rp: '2400000',
    sewa_rp: '1200000',
    seni_rp: '500000',
    kuliner_rp: '400000',
    pakaian_rp: '600000',
    belanja_rp: '300000',
    hiburan_rp: '200000',
    lain_rp: '100000'
  },
  {
    nama: 'Dewi Lestari',
    jk: 'Perempuan',
    usia: '31',
    pendidikan: 'D4/S1',
    pekerjaan_kw: 'Tenaga Profesional',
    kategori_kerja: 'Tenaga Profesional',
    peran_lainnya: 'Wisatawan Domestik Mandiri',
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
    sumber: 'Media Sosial',
    kegiatan: ['Wisata kesenian', 'Wisata kuliner'],
    kesan: 'Positif',
    alasan: 'Festival tahunan Banyuwangi selalu memuaskan dan berkesan.',
    saran_ada: 'Tidak',
    kontak: '081234567804',
    catatan: 'Responden mengapresiasi kebersihan pantai.',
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
    nama: 'Rian Pratama',
    jk: 'Laki-laki',
    usia: '22',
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
    sumber: 'Media Sosial',
    kegiatan: ['Wisata kesenian', 'Wisata bahari'],
    kesan: 'Positif',
    alasan: 'Atmosfer ribuan penari kompak sangat membanggakan.',
    saran_ada: 'Tidak',
    kontak: '081234567805',
    catatan: 'Responden datang memakai kereta api.',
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
    nama: 'Tri Wahyuni',
    jk: 'Perempuan',
    usia: '40',
    pendidikan: 'D1/D2/D3',
    pekerjaan_kw: 'Pekerja Jasa dan Penjualan',
    kategori_kerja: 'Pekerja Jasa',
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
    angkutan: ['Mobil Pribadi'],
    paket: 'Tidak',
    motivasi: 'Menikmati pertunjukan Gandrung Sewu',
    sumber: 'Keluarga/Teman',
    kegiatan: ['Wisata kesenian', 'Wisata kuliner'],
    kesan: 'Positif',
    alasan: 'Bangga seni lokal Banyuwangi tampil megah dan mendunia.',
    saran_ada: 'Ya',
    saran_teks: 'Perbanyak tenda peneduh untuk pengunjung lansia.',
    kontak: '081234567806',
    catatan: 'Responden berdomisili lokal Banyuwangi.',
    akomodasi_rp: '300000',
    makan_rp: '400000',
    pribadi_rp: '100000',
    seni_rp: '150000',
    kuliner_rp: '250000',
    pakaian_rp: '200000',
    belanja_rp: '100000',
    hiburan_rp: '50000',
    lain_rp: '30000'
  },
  {
    nama: 'Hendra Kusuma',
    jk: 'Laki-laki',
    usia: '29',
    pendidikan: 'D4/S1',
    pekerjaan_kw: 'Tenaga Profesional',
    kategori_kerja: 'Tenaga Profesional',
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
    sumber: 'Media Sosial',
    kegiatan: ['Wisata kesenian', 'Wisata kuliner'],
    kesan: 'Positif',
    alasan: 'Koreografi ribuan penari sangat rapi dan harmonis.',
    saran_ada: 'Tidak',
    kontak: '081234567807',
    catatan: 'Responden pertama kali ke Banyuwangi.',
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
    nama: 'Maya Indah',
    jk: 'Perempuan',
    usia: '26',
    pendidikan: 'D4/S1',
    pekerjaan_kw: 'Tenaga Profesional',
    kategori_kerja: 'Tenaga Profesional',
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
    angkutan: ['Kapal Penyeberangan', 'Mobil Pribadi'],
    paket: 'Tidak',
    motivasi: 'Menikmati pertunjukan Gandrung Sewu',
    sumber: 'Media Sosial',
    kegiatan: ['Wisata kesenian', 'Wisata bahari'],
    kesan: 'Positif',
    alasan: 'Sangat menginspirasi pelestarian budaya tradisional.',
    saran_ada: 'Tidak',
    kontak: '081234567808',
    catatan: 'Menyeberang lewat pelabuhan Ketapang.',
    akomodasi_rp: '700000',
    makan_rp: '450000',
    penyeberangan_rp: '160000',
    pribadi_rp: '300000',
    seni_rp: '250000',
    kuliner_rp: '350000',
    pakaian_rp: '300000',
    belanja_rp: '150000',
    hiburan_rp: '80000',
    lain_rp: '50000'
  },
  {
    nama: 'Ahmad Fauzi',
    jk: 'Laki-laki',
    usia: '33',
    pendidikan: 'SMA/MA/SMK',
    pekerjaan_kw: 'Pekerja Jasa dan Penjualan',
    kategori_kerja: 'Pekerja Jasa',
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
    sumber: 'Media Sosial',
    kegiatan: ['Wisata kesenian', 'Wisata kuliner'],
    kesan: 'Positif',
    alasan: 'Masyarakat Banyuwangi sangat ramah menyambut tamu.',
    saran_ada: 'Tidak',
    kontak: '081234567809',
    catatan: 'Wawancara berjalan singkat dan lugas.',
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
    nama: 'Rina Marlina',
    jk: 'Perempuan',
    usia: '27',
    pendidikan: 'D4/S1',
    pekerjaan_kw: 'Tenaga Profesional',
    kategori_kerja: 'Tenaga Profesional',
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
    angkutan: ['Sepeda Motor'],
    paket: 'Tidak',
    motivasi: 'Menikmati pertunjukan Gandrung Sewu',
    sumber: 'Media Sosial',
    kegiatan: ['Wisata kesenian', 'Wisata kuliner'],
    kesan: 'Positif',
    alasan: 'Acara sangat teratur dan penari terlihat penuh semangat.',
    saran_ada: 'Ya',
    saran_teks: 'Jaga kebersihan area pantai pasca pertunjukan.',
    kontak: '081234567810',
    catatan: 'Responden warga asli Banyuwangi.',
    akomodasi_rp: '250000',
    makan_rp: '250000',
    pribadi_rp: '60000',
    seni_rp: '120000',
    kuliner_rp: '180000',
    pakaian_rp: '200000',
    belanja_rp: '80000',
    hiburan_rp: '50000',
    lain_rp: '20000'
  }
];

async function submitSinglePengunjung(browser, d, index) {
  console.log(`[PENGUNJUNG] #${index + 1}/10: ${d.nama}...`);
  const context = await browser.newContext({ viewport: { width: 1366, height: 768 } });
  const page = await context.newPage();

  try {
    await page.goto(URL_PENGUNJUNG, { waitUntil: 'networkidle', timeout: 60000 });
    await page.waitForSelector('#fasih-form', { timeout: 30000 });

    async function pickCombobox(holderId, keyword) {
      const holder = await page.$(`#${holderId}`);
      if (!holder) return false;
      await holder.scrollIntoViewIfNeeded();
      await page.waitForTimeout(150);
      const ta = await holder.$('textarea, input[type="text"]');
      if (!ta) return false;
      await ta.click();
      await ta.fill(keyword);
      await page.waitForTimeout(500);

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

      await page.waitForTimeout(700);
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
        const dialog = document.querySelector('[role="dialog"][data-expanded], [role="dialog"][id*="popover"]');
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
      const lbl = await holder.$(`label:has-text("${labelText}")`);
      if (lbl) {
        await lbl.click();
        await page.waitForTimeout(100);
        return true;
      }
      return false;
    }

    async function pickCheckbox(dataKey, labelText) {
      const holder = await page.$(`#${dataKey}`);
      if (!holder) return false;
      await holder.scrollIntoViewIfNeeded();
      const lbl = await holder.$(`label:has-text("${labelText}")`);
      if (lbl) {
        await lbl.click();
        await page.waitForTimeout(100);
        return true;
      }
      return false;
    }

    async function goNext() {
      const nextBtn = await page.$('#fasih-form-nav-next-button');
      if (nextBtn && await nextBtn.isVisible()) {
        await nextBtn.click();
        await page.waitForTimeout(500);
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
    await page.waitForTimeout(400);

    await pickCombobox('pekerjaan_utama', d.pekerjaan_kw);
    await page.waitForTimeout(200);
    await pickRadio('kategori_pekerjaan', d.kategori_kerja);

    // Wajib pilih Lainnya agar 7.a relevan & terpenuhi
    await pickRadio('peran_utama', 'Lainnya');
    await page.waitForTimeout(300);
    await fillInput('peran_utama_lainnya', d.peran_lainnya || 'Pengunjung Acara Budaya');

    await page.waitForTimeout(800);
    await pickCombobox('asal_negara', d.negara);
    await page.waitForTimeout(1000);
    await pickCombobox('provinsi_tinggal', d.prov);
    await page.waitForTimeout(1000);
    await pickCombobox('kabupaten_tinggal', d.kab);
    await page.waitForTimeout(400);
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
    await fillInput('biaya_angkutan_udara', d.pesawat_rp || '0');
    await fillInput('biaya_angkutan_laut', '0');
    await fillInput('biaya_angkutan_penyeberangan', d.penyeberangan_rp || '0');
    await fillInput('biaya_angkutan_kereta', d.kereta_rp || '0');
    await fillInput('biaya_angkutan_umum', d.angkot_rp || '0');
    await fillInput('biaya_angkutan_pribadi', d.pribadi_rp || '0');
    await fillInput('biaya_angkutan_sewa', d.sewa_rp || '0');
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

    // Klik Kirim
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
      throw new Error(`Kuesioner belum clean: ${errText}`);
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

    await page.waitForTimeout(3500);
    console.log(`  ✅ Berhasil kirim: ${d.nama}`);
    await context.close();
    return true;
  } catch (err) {
    console.error(`  ❌ Gagal ${d.nama}: ${err.message}`);
    await context.close();
    return false;
  }
}

(async () => {
  const browser = await pw.chromium.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage']
  });

  console.log(`=== MULAI PENGISIAN 10 DUMMY PENGUNJUNG ===`);
  let ok = 0;
  for (let i = 0; i < RESPONDENTS_PENGUNJUNG.length; i++) {
    const success = await submitSinglePengunjung(browser, RESPONDENTS_PENGUNJUNG[i], i);
    if (success) ok++;
    await new Promise(r => setTimeout(r, 1000));
  }

  await browser.close();
  console.log(`\n=== HASIL AKHIR PENGUNJUNG: ${ok}/10 BERHASIL SUBMIT ===`);
})();
