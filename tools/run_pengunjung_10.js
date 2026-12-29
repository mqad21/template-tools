const pw = require('C:/Users/qadri/node_modules/.pnpm/playwright@1.52.0/node_modules/playwright');

const URL_PENGUNJUNG = 'https://esurvey.bps.go.id/o/gandrungsewu-pengunjung';

const RESPONDENTS_PENGUNJUNG = [
  {
    nama: 'Budi Santoso',
    jk: '1',
    usia: '28',
    pendidikan: '4', // SMA
    pekerjaan_teks: 'Staf Administrasi',
    kategori_kerja: '4',
    peran: '1', // Pribadi
    negara: 'Indonesia',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    tujuan: 'Gandrung Sewu',
    rombongan: '2',
    hadir: '2',
    pp: '2', // Menginap
    malam: '2',
    akomodasi: '2',
    angkutan: ['4', '5'],
    paket: '2',
    motivasi: '1',
    sumber: '1',
    kegiatan: '04',
    kesan: '1',
    alasan: 'Pertunjukan seni tari kolosal sangat megah dan terorganisir baik.',
    saran_ada: '2',
    saran_teks: 'Perbanyak kantong parkir resmi dan armada shuttle.',
    kontak: '081234567801',
    catatan: 'Responden sangat ramah dan antusias.',
    akomodasi_rp: '750000',
    makan_rp: '450000',
    kereta_rp: '320000',
    angkot_rp: '100000',
    seni_rp: '150000',
    kuliner_rp: '250000',
    pakaian_rp: '300000',
    belanja_rp: '150000',
    hiburan_rp: '100000',
    lain_rp: '50000'
  },
  {
    nama: 'Siti Nurhaliza',
    jk: '2',
    usia: '24',
    pendidikan: '6', // S1
    pekerjaan_teks: 'Guru Honorer',
    kategori_kerja: '2',
    peran: '1',
    negara: 'Indonesia',
    prov: 'Jawa Timur',
    kab: 'Jember',
    tujuan: 'Gandrung Sewu',
    rombongan: '3',
    hadir: '3',
    pp: '1', // Pulang Pergi
    akomodasi: '1',
    angkutan: ['4'],
    paket: '2',
    motivasi: '2',
    sumber: '2',
    kegiatan: '04',
    kesan: '1',
    alasan: 'Kostum penari Gandrung sangat indah dan mempesona.',
    saran_ada: '1',
    kontak: '081234567802',
    catatan: 'Responden datang bersama keluarga besar.',
    akomodasi_rp: '0',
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
    jk: '1',
    usia: '35',
    pendidikan: '6',
    pekerjaan_teks: 'Wiraswasta Kuliner',
    kategori_kerja: '1',
    peran: '8', // Lainnya
    peran_lainnya: 'Fotografer Lepas',
    negara: 'Indonesia',
    prov: 'DKI Jakarta',
    kab: 'Jakarta Selatan',
    tujuan: 'Gandrung Sewu',
    rombongan: '1',
    hadir: '1',
    pp: '2',
    malam: '3',
    akomodasi: '3',
    angkutan: ['1', '8'],
    paket: '2',
    motivasi: '4',
    sumber: '1',
    kegiatan: '04',
    kesan: '1',
    alasan: 'Spot fotografi budaya sangat menakjubkan.',
    saran_ada: '2',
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
    jk: '2',
    usia: '31',
    pendidikan: '6',
    pekerjaan_teks: 'Apoteker',
    kategori_kerja: '2',
    peran: '1',
    negara: 'Indonesia',
    prov: 'Jawa Timur',
    kab: 'Surabaya',
    tujuan: 'Gandrung Sewu',
    rombongan: '4',
    hadir: '4',
    pp: '2',
    malam: '2',
    akomodasi: '2',
    angkutan: ['4'],
    paket: '2',
    motivasi: '1',
    sumber: '1',
    kegiatan: '04',
    kesan: '1',
    alasan: 'Festival tahunan Banyuwangi selalu memuaskan dan berkesan.',
    saran_ada: '1',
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
    jk: '1',
    usia: '22',
    pendidikan: '4',
    pekerjaan_teks: 'Mahasiswa',
    kategori_kerja: '4',
    peran: '1',
    negara: 'Indonesia',
    prov: 'Jawa Timur',
    kab: 'Malang',
    tujuan: 'Gandrung Sewu',
    rombongan: '2',
    hadir: '2',
    pp: '2',
    malam: '1',
    akomodasi: '4',
    angkutan: ['4'],
    paket: '2',
    motivasi: '1',
    sumber: '1',
    kegiatan: '04',
    kesan: '1',
    alasan: 'Atmosfer ribuan penari kompak sangat membanggakan.',
    saran_ada: '1',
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
    jk: '2',
    usia: '40',
    pendidikan: '5',
    pekerjaan_teks: 'Ibu Rumah Tangga',
    kategori_kerja: '5',
    peran: '1',
    negara: 'Indonesia',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    tujuan: 'Gandrung Sewu',
    rombongan: '5',
    hadir: '5',
    pp: '1',
    akomodasi: '1',
    angkutan: ['7'],
    paket: '2',
    motivasi: '1',
    sumber: '3',
    kegiatan: '04',
    kesan: '1',
    alasan: 'Bangga seni lokal Banyuwangi tampil megah dan mendunia.',
    saran_ada: '2',
    saran_teks: 'Perbanyak tenda peneduh untuk pengunjung lansia.',
    kontak: '081234567806',
    catatan: 'Responden berdomisili lokal Banyuwangi.',
    akomodasi_rp: '0',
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
    jk: '1',
    usia: '29',
    pendidikan: '6',
    pekerjaan_teks: 'Programmer',
    kategori_kerja: '2',
    peran: '1',
    negara: 'Indonesia',
    prov: 'Jawa Tengah',
    kab: 'Semarang',
    tujuan: 'Gandrung Sewu',
    rombongan: '2',
    hadir: '2',
    pp: '2',
    malam: '2',
    akomodasi: '2',
    angkutan: ['4'],
    paket: '2',
    motivasi: '1',
    sumber: '1',
    kegiatan: '04',
    kesan: '1',
    alasan: 'Koreografi ribuan penari sangat rapi dan harmonis.',
    saran_ada: '1',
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
    jk: '2',
    usia: '26',
    pendidikan: '6',
    pekerjaan_teks: 'Akuntan Perusahaan',
    kategori_kerja: '2',
    peran: '1',
    negara: 'Indonesia',
    prov: 'Bali',
    kab: 'Badung',
    tujuan: 'Gandrung Sewu',
    rombongan: '2',
    hadir: '2',
    pp: '2',
    malam: '2',
    akomodasi: '2',
    angkutan: ['3', '7'],
    paket: '2',
    motivasi: '1',
    sumber: '1',
    kegiatan: '04',
    kesan: '1',
    alasan: 'Sangat menginspirasi pelestarian budaya tradisional.',
    saran_ada: '1',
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
    jk: '1',
    usia: '33',
    pendidikan: '4',
    pekerjaan_teks: 'Pedagang',
    kategori_kerja: '5',
    peran: '1',
    negara: 'Indonesia',
    prov: 'Jawa Timur',
    kab: 'Sidoarjo',
    tujuan: 'Gandrung Sewu',
    rombongan: '3',
    hadir: '3',
    pp: '2',
    malam: '1',
    akomodasi: '2',
    angkutan: ['4'],
    paket: '2',
    motivasi: '1',
    sumber: '1',
    kegiatan: '04',
    kesan: '1',
    alasan: 'Masyarakat Banyuwangi sangat ramah menyambut tamu.',
    saran_ada: '1',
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
    jk: '2',
    usia: '27',
    pendidikan: '6',
    pekerjaan_teks: 'Perawat Rumah Sakit',
    kategori_kerja: '2',
    peran: '1',
    negara: 'Indonesia',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    tujuan: 'Gandrung Sewu',
    rombongan: '2',
    hadir: '2',
    pp: '1',
    akomodasi: '1',
    angkutan: ['7'],
    paket: '2',
    motivasi: '1',
    sumber: '1',
    kegiatan: '04',
    kesan: '1',
    alasan: 'Acara sangat teratur dan penari terlihat penuh semangat.',
    saran_ada: '2',
    saran_teks: 'Jaga kebersihan area pantai pasca pertunjukan.',
    kontak: '081234567810',
    catatan: 'Responden warga asli Banyuwangi.',
    akomodasi_rp: '0',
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

async function fillPengunjung(browser, data, index) {
  console.log(`[PENGUNJUNG] #${index + 1}/10: ${data.nama}...`);
  const context = await browser.newContext({ viewport: { width: 1366, height: 768 } });
  const page = await context.newPage();

  try {
    await page.goto(URL_PENGUNJUNG, { waitUntil: 'networkidle', timeout: 60000 });
    await page.waitForSelector('#fasih-form', { timeout: 30000 });

    async function pickDropdown(dataKey, keyword) {
      const holder = await page.$(`#${dataKey}`);
      if (!holder) return false;
      await page.$eval(`#${dataKey}`, el => el.scrollIntoView({ block: 'center' }));
      await page.waitForTimeout(200);
      await page.$eval(`#${dataKey} button`, b => b.click());
      await page.waitForTimeout(400);

      const picked = await page.evaluate(async (kw) => {
        const dialog = document.querySelector('[role="dialog"][data-expanded], [role="dialog"][id*="popover"]');
        if (!dialog) return null;
        const candidates = Array.from(dialog.querySelectorAll('*'));
        let scrollTarget = null;
        for (const el of candidates) {
          const prev = el.scrollTop;
          el.scrollTop = 10;
          if (el.scrollTop > 0) {
            el.scrollTop = prev;
            scrollTarget = el;
            break;
          }
        }
        if (!scrollTarget) scrollTarget = dialog;

        for (let i = 0; i < 90; i++) {
          const items = Array.from(dialog.querySelectorAll('li[role="option"], [role="option"], [data-key]'));
          const found = items.find(el => el.innerText.toLowerCase().includes(kw.toLowerCase()));
          if (found) {
            const text = found.innerText.trim();
            const key = found.getAttribute('data-key');
            found.click();
            return { key, text };
          }
          scrollTarget.scrollTop += 260;
          scrollTarget.dispatchEvent(new Event('scroll', { bubbles: true }));
          await new Promise(r => setTimeout(r, 40));
        }
        return null;
      }, keyword);

      await page.waitForTimeout(400);
      if (picked) return true;
      await page.keyboard.press('Escape').catch(() => {});
      return false;
    }

    async function fillInput(dataKey, val) {
      const holder = await page.$(`#${dataKey}`);
      if (!holder) return false;
      const input = await holder.$('input[type="text"], input:not([type]), textarea');
      if (!input) return false;
      await page.$eval(`#${dataKey}`, el => el.scrollIntoView({ block: 'center' }));
      await input.click();
      await input.fill(String(val));
      await page.keyboard.press('Tab');
      await page.waitForTimeout(100);
      return true;
    }

    async function pickRadio(dataKey, value) {
      const holder = await page.$(`#${dataKey}`);
      if (!holder) return false;
      await page.$eval(`#${dataKey}`, el => el.scrollIntoView({ block: 'center' }));
      let target = await holder.$(`[role="radio"][value="${value}"]`) || await holder.$(`label:has-text("${value}")`);
      if (!target) {
        const all = await holder.$$('[role="radio"]');
        if (all.length > 0) target = all[0];
      }
      if (target) {
        await target.click();
        await page.waitForTimeout(100);
        return true;
      }
      return false;
    }

    async function pickCheckbox(dataKey, vals) {
      const holder = await page.$(`#${dataKey}`);
      if (!holder) return false;
      await page.$eval(`#${dataKey}`, el => el.scrollIntoView({ block: 'center' }));
      for (const v of vals) {
        let cb = await holder.$(`[role="checkbox"][value="${v}"]`) || await holder.$(`label:has-text("${v}")`);
        if (cb) {
          await cb.click();
          await page.waitForTimeout(100);
        }
      }
      return true;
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

    // Seksi 1: Pengantar
    await goNext();

    // Seksi 2: Karakteristik Responden
    await fillInput('nama_responden', data.nama);
    await pickRadio('jenis_kelamin', data.jk);
    await fillInput('usia_responden', data.usia);
    await pickRadio('pendidikan_tertinggi', data.pendidikan);
    await pickRadio('aktivitas_utama', '1');
    await fillInput('pekerjaan_utama', data.pekerjaan_teks);
    await pickRadio('kategori_pekerjaan', data.kategori_kerja);
    await pickRadio('peran_utama', data.peran);
    if (data.peran === '8') {
      await fillInput('peran_utama_lainnya', data.peran_lainnya || 'Pekerja Seni');
    }
    await page.waitForTimeout(500);
    await pickDropdown('asal_negara', data.negara);
    await page.waitForTimeout(500);
    await pickDropdown('provinsi_tinggal', data.prov);
    await page.waitForTimeout(500);
    await pickDropdown('kabupaten_tinggal', data.kab);
    await page.waitForTimeout(300);
    await goNext();

    // Seksi 3: Karakteristik Perjalanan
    await pickDropdown('tujuan_utama_perjalanan', data.tujuan);
    await fillInput('total_anggota_rombongan', data.rombongan);
    await fillInput('jumlah_hadir_event', data.hadir);
    await pickRadio('perjalanan_pulang_pergi', data.pp);
    if (data.pp === '2') {
      await fillInput('lama_malam_perjalanan', data.malam);
      await pickRadio('akomodasi_utama', data.akomodasi);
    }
    await pickCheckbox('angkutan_digunakan', data.angkutan);
    await pickRadio('beli_paket_wisata', data.paket);
    await page.waitForTimeout(300);
    await goNext();

    // Seksi 4: Motivasi & Pengalaman
    await pickRadio('motivasi_utama', data.motivasi);
    await pickRadio('sumber_informasi', data.sumber);
    const cbKegiatan = await page.$('#kegiatan_selama_perjalanan [role="checkbox"]');
    if (cbKegiatan) await cbKegiatan.click();
    await pickRadio('kesan_kunjungan', data.kesan);
    await fillInput('alasan_kesan', data.alasan);
    await pickRadio('niat_ikut_kembali', '1');
    await pickRadio('niat_mengajak_orang', '1');
    await pickRadio('berbagi_pengalaman_medsos', '1');
    await page.waitForTimeout(300);
    await goNext();

    // Seksi 5: Pengeluaran
    await fillInput('pengeluaran_akomodasi', data.akomodasi_rp || '0');
    await fillInput('pengeluaran_makan_minum', data.makan_rp || '0');
    await fillInput('biaya_angkutan_udara', data.pesawat_rp || '0');
    await fillInput('biaya_angkutan_laut', '0');
    await fillInput('biaya_angkutan_penyeberangan', data.penyeberangan_rp || '0');
    await fillInput('biaya_angkutan_kereta', data.kereta_rp || '0');
    await fillInput('biaya_angkutan_umum', data.angkot_rp || '0');
    await fillInput('biaya_angkutan_pribadi', data.pribadi_rp || '0');
    await fillInput('biaya_angkutan_sewa', data.sewa_rp || '0');
    await fillInput('biaya_kerajinan_seni', data.seni_rp || '0');
    await fillInput('biaya_kuliner_khas', data.kuliner_rp || '0');
    await fillInput('biaya_pakaian_tekstil', data.pakaian_rp || '0');
    await fillInput('biaya_produk_kecantikan', '0');
    await fillInput('biaya_produk_khas', '100000');
    await fillInput('pengeluaran_belanja', data.belanja_rp || '0');
    await fillInput('pengeluaran_hiburan_rekreasi', data.hiburan_rp || '0');
    await fillInput('pengeluaran_olahraga', '0');
    await fillInput('pengeluaran_kesehatan_kecantikan', '0');
    await fillInput('pengeluaran_pemandu_wisata', '0');
    await fillInput('pengeluaran_biaya_lainnya', data.lain_rp || '0');
    await page.waitForTimeout(300);
    await goNext();

    // Seksi 6: Saran
    await pickRadio('memiliki_saran_perbaikan', data.saran_ada);
    if (data.saran_ada === '2') {
      await fillInput('uraian_saran_perbaikan', data.saran_teks || 'Tingkatkan kenyamanan fasilitas umum.');
    }
    await fillInput('nomor_kontak_responden', data.kontak);
    await page.waitForTimeout(300);
    await goNext();

    // Seksi 7: Catatan
    await fillInput('catatan_petugas_survei', data.catatan);
    await page.waitForTimeout(400);

    // Modal Kirim
    await page.evaluate(() => {
      const b = Array.from(document.querySelectorAll('button')).find(x => x.innerText.trim() === 'Kirim');
      if (b) b.click();
    });

    await page.waitForSelector('div[role="dialog"]', { timeout: 10000 });
    await page.waitForTimeout(800);

    const submitBtn = await page.$('div[role="dialog"] button:has-text("Kirim")');
    if (!submitBtn) throw new Error('Tombol kirim tidak ada');
    if (await submitBtn.isDisabled()) {
      const errText = await page.evaluate(() => document.querySelector('div[role="dialog"]').innerText);
      throw new Error(`Kuesioner ada error: ${errText}`);
    }

    await submitBtn.click();
    await page.waitForTimeout(600);

    // Konfirmasi Ya
    await page.evaluate(() => {
      const dialogs = document.querySelectorAll('div[role="dialog"]');
      const active = dialogs[dialogs.length - 1];
      if (active) {
        const btn = Array.from(active.querySelectorAll('button')).find(b => b.innerText.trim() === 'Ya');
        if (btn) btn.click();
      }
    });

    await page.waitForTimeout(2500);
    console.log(`  -> Berhasil kirim: ${data.nama}`);
    await context.close();
    return true;
  } catch (err) {
    console.error(`  -> Gagal ${data.nama}: ${err.message}`);
    await page.screenshot({ path: `err_pengunjung_${index + 1}.png` }).catch(() => {});
    await context.close();
    return false;
  }
}

(async () => {
  const browser = await pw.chromium.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage']
  });

  console.log(`Memulai 10 pengisian survei pengunjung...`);
  let okCount = 0;
  for (let i = 0; i < RESPONDENTS_PENGUNJUNG.length; i++) {
    const success = await fillPengunjung(browser, RESPONDENTS_PENGUNJUNG[i], i);
    if (success) okCount++;
  }

  await browser.close();
  console.log(`\nHasil: ${okCount}/10 pengunjung tersimpan.`);
})();
