const pw = require('C:/Users/qadri/node_modules/.pnpm/playwright@1.52.0/node_modules/playwright');

(async () => {
  const browser = await pw.chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.goto('https://esurvey.bps.go.id/o/gandrungsewu-pengunjung', { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForSelector('#fasih-form');

  async function pickDropdown(dataKey, keyword) {
    const holder = await page.$(`#${dataKey}`);
    if (!holder) return false;
    await page.$eval(`#${dataKey}`, el => el.scrollIntoView({ block: 'center' }));
    await page.waitForTimeout(250);
    await page.$eval(`#${dataKey} button`, b => b.click());
    await page.waitForTimeout(500);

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

    await page.waitForTimeout(500);
    return !!picked;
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
    const clicked = await page.evaluate(({ key, val }) => {
      const el = document.querySelector(`#${key}`);
      if (!el) return false;
      const input = el.querySelector(`input[type="radio"][value="${val}"]`);
      if (input) {
        input.click();
        input.dispatchEvent(new Event('change', { bubbles: true }));
        return true;
      }
      const labels = Array.from(el.querySelectorAll('label'));
      const lbl = labels.find(l => l.innerText.includes(`(${val})`) || l.innerText.includes(val));
      if (lbl) {
        lbl.click();
        return true;
      }
      return false;
    }, { key: dataKey, val: value });
    await page.waitForTimeout(200);
    return clicked;
  }

  async function pickCheckbox(dataKey, value) {
    const holder = await page.$(`#${dataKey}`);
    if (!holder) return false;
    await page.$eval(`#${dataKey}`, el => el.scrollIntoView({ block: 'center' }));
    const clicked = await page.evaluate(({ key, val }) => {
      const el = document.querySelector(`#${key}`);
      if (!el) return false;
      const input = el.querySelector(`input[type="checkbox"][value="${val}"]`);
      if (input) {
        input.click();
        input.dispatchEvent(new Event('change', { bubbles: true }));
        return true;
      }
      const labels = Array.from(el.querySelectorAll('label'));
      const lbl = labels.find(l => l.innerText.includes(`(${val})`) || l.innerText.includes(val));
      if (lbl) {
        lbl.click();
        return true;
      }
      return false;
    }, { key: dataKey, val: value });
    await page.waitForTimeout(200);
    return clicked;
  }

  async function goNext() {
    const nextBtn = await page.$('#fasih-form-nav-next-button');
    if (nextBtn && await nextBtn.isVisible()) {
      await nextBtn.click();
      await page.waitForTimeout(600);
      return true;
    }
    return false;
  }

  await goNext();

  await fillInput('nama_responden', 'Budi Santoso');
  await pickRadio('jenis_kelamin', '1');
  await fillInput('usia_responden', '28');
  await pickRadio('pendidikan_tertinggi', '4');
  await pickRadio('aktivitas_utama', '1');
  await page.waitForTimeout(500);

  await pickDropdown('pekerjaan_utama', 'Staf Administrasi');
  await page.waitForTimeout(300);
  await pickRadio('kategori_pekerjaan', '4');

  await pickRadio('peran_utama', '1');
  await fillInput('peran_utama_lainnya', '');
  await page.waitForTimeout(500);

  await pickDropdown('asal_negara', 'Indonesia');
  await page.waitForTimeout(1000);
  await pickDropdown('provinsi_tinggal', 'Jawa Timur');
  await page.waitForTimeout(1000);
  await pickDropdown('kabupaten_tinggal', 'Banyuwangi');
  await page.waitForTimeout(500);
  await goNext();

  await pickDropdown('tujuan_utama_perjalanan', 'Gandrung Sewu');
  await fillInput('total_anggota_rombongan', '2');
  await fillInput('jumlah_hadir_event', '2');
  await pickRadio('perjalanan_pulang_pergi', '2');
  await page.waitForTimeout(400);
  await fillInput('lama_malam_perjalanan', '2');
  await pickRadio('akomodasi_utama', '2');
  await pickCheckbox('angkutan_digunakan', '4');
  await pickCheckbox('angkutan_digunakan', '5');
  await pickRadio('beli_paket_wisata', '2');
  await page.waitForTimeout(400);
  await goNext();

  await pickRadio('motivasi_utama', '1');
  await pickRadio('sumber_informasi', '1');
  await pickCheckbox('kegiatan_selama_perjalanan', '01');
  await pickCheckbox('kegiatan_selama_perjalanan', '04');
  await pickRadio('kesan_kunjungan', '1');
  await fillInput('alasan_kesan', 'Penyelenggaraan acara sangat megah dan tertib.');
  await pickRadio('niat_ikut_kembali', '1');
  await pickRadio('niat_mengajak_orang', '1');
  await pickRadio('berbagi_pengalaman_medsos', '1');
  await page.waitForTimeout(400);
  await goNext();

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
  await page.waitForTimeout(400);
  await goNext();

  await pickRadio('memiliki_saran_perbaikan', '2');
  await fillInput('uraian_saran_perbaikan', 'Perbanyak kantong parkir resmi dan penunjuk arah.');
  await fillInput('nomor_kontak_responden', '081234567801');
  await page.waitForTimeout(400);
  await goNext();

  await fillInput('catatan_petugas_survei', 'Responden sangat kooperatif.');
  await page.waitForTimeout(500);

  // Buka Modal Kirim
  await page.evaluate(() => {
    const b = Array.from(document.querySelectorAll('button')).find(x => x.innerText.trim() === 'Kirim');
    if (b) b.click();
  });
  await page.waitForTimeout(1500);

  // Buka Tinjau Jawaban
  await page.evaluate(() => {
    const b = Array.from(document.querySelectorAll('div[role="dialog"] button')).find(x => x.innerText.includes('Tinjau Jawaban'));
    if (b) b.click();
  });
  await page.waitForTimeout(1500);

  const reviewText = await page.evaluate(() => {
    const d = document.querySelector('div[role="dialog"]');
    return d ? d.innerText : 'null';
  });
  console.log('DAFTAR EXACT 4 PERTANYAAN KOSONG:\n', reviewText);

  await browser.close();
})();
