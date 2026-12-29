const pw = require('C:/Users/qadri/node_modules/.pnpm/playwright@1.52.0/node_modules/playwright');

const URL_USAHA = 'https://esurvey.bps.go.id/o/gandrungsewu-usaha';

(async () => {
  const browser = await pw.chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.goto(URL_USAHA, { waitUntil: 'networkidle', timeout: 60000 });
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

  // 2. Identitas Usaha
  await fillInput('nama_usaha', 'Warung Kuliner Gandrung');
  await fillInput('nama_pemilik_usaha', 'Siti Rahmawati');
  await fillInput('nomor_kontak_usaha', '081234567811');
  await pickRadio('jenis_kelamin_pemilik', 'Perempuan');

  await page.waitForTimeout(600);
  await pickCombobox('provinsi_lokasi_usaha', 'Jawa Timur');
  await page.waitForTimeout(800);
  await pickCombobox('kabupaten_lokasi_usaha', 'Banyuwangi');
  await page.waitForTimeout(400);

  await pickRadio('jenis_kegiatan_usaha', 'Usaha makanan/minuman');
  await fillInput('kegiatan_utama_usaha', 'Penyedia makanan dan minuman khas Banyuwangi');
  await fillInput('produk_utama_usaha', 'Sego Tempong dan Rujak Soto');
  await pickRadio('skala_kategori_usaha', 'Usaha Mikro');
  await page.waitForTimeout(400);
  await goNext();

  // 3. Tenaga Kerja
  await fillInput('pekerja_tetap_banyuwangi', '3');
  await fillInput('pekerja_tetap_jatim', '0');
  await fillInput('pekerja_tetap_luar_jatim', '0');
  await fillInput('pekerja_harian_banyuwangi', '2');
  await fillInput('pekerja_harian_jatim', '0');
  await fillInput('pekerja_harian_luar_jatim', '0');

  await pickRadio('penambahan_tenaga_kerja', 'Ya');
  await page.waitForTimeout(400);
  await fillInput('jumlah_tambahan_pekerja', '2');
  await fillInput('tambahan_pekerja_banyuwangi', '2');
  await fillInput('tambahan_pekerja_jatim', '0');
  await fillInput('tambahan_pekerja_luar_jatim', '0');
  await page.waitForTimeout(400);
  await goNext();

  // 4. Input Output Produksi
  await pickRadio('peningkatan_kapasitas_usaha', 'Ya');
  await page.waitForTimeout(400);
  await pickCheckbox('bentuk_peningkatan_kapasitas', 'Menambah produksi');
  await pickCheckbox('bentuk_peningkatan_kapasitas', 'Menambah stok');

  await fillInput('biaya_upah_pekerja', '600000');
  await fillInput('biaya_operasional_usaha', '400000');
  await fillInput('biaya_produksi_banyuwangi', '1500000');
  await fillInput('biaya_produksi_jatim', '0');
  await fillInput('biaya_produksi_luar_jatim', '0');
  await fillInput('pembelian_barang_banyuwangi', '1000000');
  await fillInput('pembelian_barang_jatim', '0');
  await fillInput('pembelian_barang_luar_jatim', '0');
  await fillInput('pendapatan_penjualan_utama', '5500000');
  await fillInput('pendapatan_usaha_lainnya', '500000');
  await page.waitForTimeout(400);
  await goNext();

  // 5. Catatan
  await fillInput('catatan_petugas_survei', 'Usaha berjalan ramai dan omset meningkat selama event.');
  await page.waitForTimeout(500);

  // Modal Kirim
  await page.evaluate(() => {
    const b = Array.from(document.querySelectorAll('button')).find(x => x.innerText.trim() === 'Kirim');
    if (b) b.click();
  });
  await page.waitForTimeout(1500);

  // Tinjau Jawaban
  await page.evaluate(() => {
    const b = Array.from(document.querySelectorAll('div[role="dialog"] button')).find(x => x.innerText.includes('Tinjau Jawaban'));
    if (b) b.click();
  });
  await page.waitForTimeout(1500);

  const reviewList = await page.evaluate(() => {
    const d = document.querySelector('div[role="dialog"]');
    return d ? d.innerText : 'null';
  });

  console.log('7 PERTANYAAN KOSONG USAHA:\n', reviewList);
  await browser.close();
})();
