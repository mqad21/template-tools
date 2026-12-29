const pw = require('C:/Users/qadri/node_modules/.pnpm/playwright@1.52.0/node_modules/playwright');

(async () => {
  const browser = await pw.chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.goto('https://esurvey.bps.go.id/o/gandrungsewu-pengunjung', { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForSelector('#fasih-form');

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
  await fillInput('nama_responden', 'Budi Santoso');
  await pickRadio('jenis_kelamin', 'Laki-laki');
  await fillInput('usia_responden', '28');
  await pickRadio('pendidikan_tertinggi', 'SMA/MA/SMK');
  await pickRadio('aktivitas_utama', 'Bekerja');
  await page.waitForTimeout(400);

  await pickCombobox('pekerjaan_utama', 'Staf Administrasi');
  await page.waitForTimeout(200);
  await pickRadio('kategori_pekerjaan', 'Staf');

  await pickRadio('peran_utama', 'Pengisi acara lain');

  await page.waitForTimeout(800);
  await pickCombobox('asal_negara', 'Indonesia');
  await page.waitForTimeout(1000);
  await pickCombobox('provinsi_tinggal', 'Jawa Timur');
  await page.waitForTimeout(1000);
  await pickCombobox('kabupaten_tinggal', 'Banyuwangi');
  await page.waitForTimeout(400);
  await goNext();

  // 3. Perjalanan
  await pickDropdown('tujuan_utama_perjalanan', 'Gandrung Sewu');
  await fillInput('total_anggota_rombongan', '2');
  await fillInput('jumlah_hadir_event', '2');
  await pickRadio('perjalanan_pulang_pergi', 'Tidak');
  await page.waitForTimeout(300);
  await fillInput('lama_malam_perjalanan', '2');
  await pickRadio('akomodasi_utama', 'Hotel Bintang 1/2/3');
  await pickCheckbox('angkutan_digunakan', 'Kereta Api');
  await pickCheckbox('angkutan_digunakan', 'Angkutan umum');
  await pickRadio('beli_paket_wisata', 'Tidak');
  await page.waitForTimeout(300);
  await goNext();

  // 4. Motivasi
  await pickRadio('motivasi_utama', 'Menikmati pertunjukan Gandrung Sewu');
  await pickRadio('sumber_informasi', 'Media Sosial');
  await pickCheckbox('kegiatan_selama_perjalanan', 'Wisata kesenian');
  await pickCheckbox('kegiatan_selama_perjalanan', 'Wisata kuliner');
  await pickRadio('kesan_kunjungan', 'Positif');
  await fillInput('alasan_kesan', 'Pertunjukan tari kolosal sangat memukau dan tertata rapi.');
  await pickRadio('niat_ikut_kembali', 'Ya');
  await pickRadio('niat_mengajak_orang', 'Ya');
  await pickRadio('berbagi_pengalaman_medsos', 'Ya');
  await page.waitForTimeout(300);
  await goNext();

  // 5. Pengeluaran
  await fillInput('pengeluaran_akomodasi', '700000');
  await fillInput('pengeluaran_makan_minum', '450000');
  await fillInput('biaya_angkutan_udara', '0');
  await fillInput('biaya_angkutan_laut', '0');
  await fillInput('biaya_angkutan_penyeberangan', '0');
  await fillInput('biaya_angkutan_kereta', '300000');
  await fillInput('biaya_angkutan_umum', '100000');
  await fillInput('biaya_angkutan_pribadi', '0');
  await fillInput('biaya_angkutan_sewa', '0');
  await fillInput('biaya_kerajinan_seni', '150000');
  await fillInput('biaya_kuliner_khas', '200000');
  await fillInput('biaya_pakaian_tekstil', '250000');
  await fillInput('biaya_produk_kecantikan', '0');
  await fillInput('biaya_produk_khas', '100000');
  await fillInput('pengeluaran_belanja', '150000');
  await fillInput('pengeluaran_hiburan_rekreasi', '100000');
  await fillInput('pengeluaran_olahraga', '0');
  await fillInput('pengeluaran_kesehatan_kecantikan', '0');
  await fillInput('pengeluaran_pemandu_wisata', '0');
  await fillInput('pengeluaran_biaya_lainnya', '50000');
  await page.waitForTimeout(300);
  await goNext();

  // 6. Saran
  await pickRadio('memiliki_saran_perbaikan', 'Ya');
  await fillInput('uraian_saran_perbaikan', 'Perbanyak kantong parkir resmi dan armada shuttle.');
  await fillInput('nomor_kontak_responden', '081234567801');
  await page.waitForTimeout(300);
  await goNext();

  // 7. Catatan
  await fillInput('catatan_petugas_survei', 'Responden sangat ramah dan antusias.');
  await page.waitForTimeout(400);

  // Buka Modal Kirim
  await page.evaluate(() => {
    const b = Array.from(document.querySelectorAll('button')).find(x => x.innerText.trim() === 'Kirim');
    if (b) b.click();
  });
  await page.waitForTimeout(1500);

  // Klik Tinjau Jawaban
  await page.evaluate(() => {
    const b = Array.from(document.querySelectorAll('div[role="dialog"] button')).find(x => x.innerText.includes('Tinjau Jawaban'));
    if (b) b.click();
  });
  await page.waitForTimeout(1500);

  const missingOne = await page.evaluate(() => {
    const d = document.querySelector('div[role="dialog"]');
    return d ? d.innerText : 'null';
  });

  console.log('PERTANYAAN YANG MASIH KOSONG:\n', missingOne);
  await browser.close();
})();
