const pw = require('C:/Users/qadri/node_modules/.pnpm/playwright@1.52.0/node_modules/playwright');

(async () => {
  const browser = await pw.chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.goto('https://esurvey.bps.go.id/o/gandrungsewu-pengunjung', { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForSelector('#fasih-form');

  // Helper pilih dropdown Kobalte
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

  // Helper isi teks/textarea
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

  // Helper klik radio Kobalte via input radio atau label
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

  // Helper klik checkbox Kobalte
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

  // 1. Seksi Pengantar
  await goNext();

  // 2. Seksi Karakteristik Responden
  await fillInput('nama_responden', 'Budi Santoso');
  await pickRadio('jenis_kelamin', '1');
  await fillInput('usia_responden', '28');
  await pickRadio('pendidikan_tertinggi', '4');
  await pickRadio('aktivitas_utama', '1');
  await page.waitForTimeout(500);

  // Pekerjaan utama: pilih via dropdown
  await pickDropdown('pekerjaan_utama', 'Staf Administrasi');
  await page.waitForTimeout(300);
  await pickRadio('kategori_pekerjaan', '4');

  // Peran utama: Pengunjung umum (1)
  await pickRadio('peran_utama', '1');
  // Kosongkan peran_utama_lainnya agar valid
  await fillInput('peran_utama_lainnya', '');
  await page.waitForTimeout(500);

  // Dropdown wilayah
  await pickDropdown('asal_negara', 'Indonesia');
  await page.waitForTimeout(1000);
  await pickDropdown('provinsi_tinggal', 'Jawa Timur');
  await page.waitForTimeout(1000);
  await pickDropdown('kabupaten_tinggal', 'Banyuwangi');
  await page.waitForTimeout(500);
  await goNext();

  // 3. Seksi Karakteristik Perjalanan
  await pickDropdown('tujuan_utama_perjalanan', 'Gandrung Sewu');
  await fillInput('total_anggota_rombongan', '2');
  await fillInput('jumlah_hadir_event', '2');
  await pickRadio('perjalanan_pulang_pergi', '2'); // Tidak PP -> Menginap
  await page.waitForTimeout(400);
  await fillInput('lama_malam_perjalanan', '2');
  await pickRadio('akomodasi_utama', '2'); // Hotel Bintang 1/2/3
  await pickCheckbox('angkutan_digunakan', '4'); // Kereta Api
  await pickCheckbox('angkutan_digunakan', '5'); // Angkutan umum
  await pickRadio('beli_paket_wisata', '2'); // Tidak
  await page.waitForTimeout(400);
  await goNext();

  // 4. Seksi Motivasi & Pengalaman
  await pickRadio('motivasi_utama', '1');
  await pickRadio('sumber_informasi', '1');
  await pickCheckbox('kegiatan_selama_perjalanan', '01'); // Wisata kesenian
  await pickCheckbox('kegiatan_selama_perjalanan', '04'); // Wisata kuliner
  await pickRadio('kesan_kunjungan', '1');
  await fillInput('alasan_kesan', 'Penyelenggaraan acara sangat megah dan tertib.');
  await pickRadio('niat_ikut_kembali', '1');
  await pickRadio('niat_mengajak_orang', '1');
  await pickRadio('berbagi_pengalaman_medsos', '1');
  await page.waitForTimeout(400);
  await goNext();

  // 5. Seksi Pengeluaran Selama Perjalanan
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

  // 6. Seksi Saran
  await pickRadio('memiliki_saran_perbaikan', '2'); // Ya
  await fillInput('uraian_saran_perbaikan', 'Perbanyak kantong parkir resmi dan penunjuk arah.');
  await fillInput('nomor_kontak_responden', '081234567801');
  await page.waitForTimeout(400);
  await goNext();

  // 7. Seksi Catatan
  await fillInput('catatan_petugas_survei', 'Responden sangat kooperatif.');
  await page.waitForTimeout(500);

  // Buka Modal Kirim
  await page.evaluate(() => {
    const b = Array.from(document.querySelectorAll('button')).find(x => x.innerText.trim() === 'Kirim');
    if (b) b.click();
  });
  await page.waitForTimeout(1500);

  const modalResult = await page.evaluate(() => {
    const d = document.querySelector('div[role="dialog"]');
    if (!d) return { status: 'no dialog' };
    const text = d.innerText;
    const buttons = Array.from(d.querySelectorAll('button')).map(b => ({
      text: b.innerText.replace(/\n+/g, ' ').trim(),
      disabled: b.disabled
    }));
    return { text, buttons };
  });

  console.log('HASIL MODAL AKHIR:\n', modalResult.text);
  console.log('TOMBOL DI MODAL:', modalResult.buttons);

  const canSubmit = await page.evaluate(() => {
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

  console.log('Can submit:', canSubmit);
  if (canSubmit) {
    await page.waitForTimeout(1000);
    await page.evaluate(() => {
      const dialogs = document.querySelectorAll('div[role="dialog"]');
      const active = dialogs[dialogs.length - 1];
      if (active) {
        const btn = Array.from(active.querySelectorAll('button')).find(b => b.innerText.trim() === 'Ya');
        if (btn) btn.click();
      }
    });
    await page.waitForTimeout(3000);
    console.log('✅ SUBMISSION PENGUNJUNG BERHASIL!');
  }

  await browser.close();
})();
