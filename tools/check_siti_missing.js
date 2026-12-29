const pw = require('C:/Users/qadri/node_modules/.pnpm/playwright@1.52.0/node_modules/playwright');

// Inspect missing di responden 2
const d = {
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
};

(async () => {
  const browser = await pw.chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.goto('https://esurvey.bps.go.id/o/gandrungsewu-pengunjung', { waitUntil: 'networkidle' });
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
  await fillInput('nama_responden', d.nama);
  await pickRadio('jenis_kelamin', d.jk);
  await fillInput('usia_responden', d.usia);
  await pickRadio('pendidikan_tertinggi', d.pendidikan);
  await pickRadio('aktivitas_utama', 'Bekerja');
  await page.waitForTimeout(400);

  await pickCombobox('pekerjaan_utama', d.pekerjaan_kw);
  await page.waitForTimeout(200);
  await pickRadio('kategori_pekerjaan', d.kategori_kerja);

  await pickRadio('peran_utama', 'Lainnya');
  await page.waitForTimeout(300);
  await fillInput('peran_utama_lainnya', d.peran_lainnya);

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
  await fillInput('biaya_angkutan_udara', '0');
  await fillInput('biaya_angkutan_laut', '0');
  await fillInput('biaya_angkutan_penyeberangan', '0');
  await fillInput('biaya_angkutan_kereta', d.kereta_rp || '0');
  await fillInput('biaya_angkutan_umum', d.angkot_rp || '0');
  await fillInput('biaya_angkutan_pribadi', '0');
  await fillInput('biaya_angkutan_sewa', '0');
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

  // Klik Tinjau Jawaban
  await page.evaluate(() => {
    const b = Array.from(document.querySelectorAll('div[role="dialog"] button')).find(x => x.innerText.includes('Tinjau Jawaban'));
    if (b) b.click();
  });
  await page.waitForTimeout(1500);

  const reviewText = await page.evaluate(() => {
    const d = document.querySelector('div[role="dialog"]');
    return d ? d.innerText : 'null';
  });
  console.log('REVIEW MISSING SITI NURHALIZA:\n', reviewText);

  await browser.close();
})();
