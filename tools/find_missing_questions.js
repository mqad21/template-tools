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
    await page.waitForTimeout(300);
    await page.$eval(`#${dataKey} button`, b => b.click());
    await page.waitForTimeout(600);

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
        await new Promise(r => setTimeout(r, 50));
      }
      return null;
    }, keyword);

    await page.waitForTimeout(700);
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
    await page.waitForTimeout(150);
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
      await page.waitForTimeout(150);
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
        await page.waitForTimeout(150);
      }
    }
    return true;
  }

  async function goNext() {
    const nextBtn = await page.$('#fasih-form-nav-next-button');
    if (nextBtn && await nextBtn.isVisible()) {
      await nextBtn.click();
      await page.waitForTimeout(700);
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
  await fillInput('pekerjaan_utama', 'Staf Administrasi');
  await pickRadio('kategori_pekerjaan', '4');
  await pickRadio('peran_utama', '1');
  await page.waitForTimeout(1000);
  await pickDropdown('asal_negara', 'Indonesia');
  await page.waitForTimeout(1200);
  await pickDropdown('provinsi_tinggal', 'Jawa Timur');
  await page.waitForTimeout(1200);
  await pickDropdown('kabupaten_tinggal', 'Banyuwangi');
  await page.waitForTimeout(800);
  await goNext();

  await pickDropdown('tujuan_utama_perjalanan', 'Gandrung Sewu');
  await fillInput('total_anggota_rombongan', '2');
  await fillInput('jumlah_hadir_event', '2');
  await pickRadio('perjalanan_pulang_pergi', '2');
  await fillInput('lama_malam_perjalanan', '2');
  await pickRadio('akomodasi_utama', '2');
  await pickCheckbox('angkutan_digunakan', ['4', '5']);
  await pickRadio('beli_paket_wisata', '2');
  await page.waitForTimeout(500);
  await goNext();

  await pickRadio('motivasi_utama', '1');
  await pickRadio('sumber_informasi', '1');
  const cbKegiatan = await page.$('#kegiatan_selama_perjalanan [role="checkbox"]');
  if (cbKegiatan) await cbKegiatan.click();
  await pickRadio('kesan_kunjungan', '1');
  await fillInput('alasan_kesan', 'Acara Gandrung Sewu sangat megah dan teratur.');
  await pickRadio('niat_ikut_kembali', '1');
  await pickRadio('niat_mengajak_orang', '1');
  await pickRadio('berbagi_pengalaman_medsos', '1');
  await page.waitForTimeout(500);
  await goNext();

  await fillInput('pengeluaran_akomodasi', '750000');
  await fillInput('pengeluaran_makan_minum', '450000');
  await fillInput('biaya_angkutan_udara', '0');
  await fillInput('biaya_angkutan_laut', '0');
  await fillInput('biaya_angkutan_penyeberangan', '0');
  await fillInput('biaya_angkutan_kereta', '320000');
  await fillInput('biaya_angkutan_umum', '100000');
  await fillInput('biaya_angkutan_pribadi', '0');
  await fillInput('biaya_angkutan_sewa', '0');
  await fillInput('biaya_kerajinan_seni', '150000');
  await fillInput('biaya_kuliner_khas', '250000');
  await fillInput('biaya_pakaian_tekstil', '300000');
  await fillInput('biaya_produk_kecantikan', '0');
  await fillInput('biaya_produk_khas', '100000');
  await fillInput('pengeluaran_belanja', '150000');
  await fillInput('pengeluaran_hiburan_rekreasi', '100000');
  await fillInput('pengeluaran_olahraga', '0');
  await fillInput('pengeluaran_kesehatan_kecantikan', '0');
  await fillInput('pengeluaran_pemandu_wisata', '0');
  await fillInput('pengeluaran_biaya_lainnya', '50000');
  await page.waitForTimeout(500);
  await goNext();

  await pickRadio('memiliki_saran_perbaikan', '2');
  await fillInput('uraian_saran_perbaikan', 'Perbanyak kantong parkir resmi dan armada shuttle.');
  await fillInput('nomor_kontak_responden', '081234567801');
  await page.waitForTimeout(500);
  await goNext();

  await fillInput('catatan_petugas_survei', 'Responden sangat ramah dan antusias.');
  await page.waitForTimeout(500);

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

  const reviewList = await page.evaluate(() => {
    const dialog = document.querySelector('div[role="dialog"]');
    if (!dialog) return 'No dialog';
    return dialog.innerText;
  });
  console.log('Tinjau Jawaban content:\n', reviewList);

  await browser.close();
})();
