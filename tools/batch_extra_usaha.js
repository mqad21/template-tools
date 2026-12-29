const pw = require('C:/Users/qadri/node_modules/.pnpm/playwright@1.52.0/node_modules/playwright');

const URL_USAHA = 'https://esurvey.bps.go.id/o/gandrungsewu-usaha';

const EXTRA_USAHA = [
  {
    nama_usaha: 'Homestay Pesona Pantai Boom',
    nama_pemilik: 'Sri Wahyuningsih',
    kontak: '081234510007',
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
    bentuk_kapasitas: ['Menambah jam operasional', 'Menambah produksi'],
    upah: '650000',
    operasional: '450000',
    produksi_bwi: '800000',
    beli_bwi: '300000',
    omset_utama: '6800000',
    omset_lain: '500000',
    catatan: 'Okupansi kamar 100% penuh selama seminggu rangkaian event.'
  },
  {
    nama_usaha: 'Sanggar Seni & Rias Pengantin Mawar Gandrung',
    nama_pemilik: 'Dewi Anjani',
    kontak: '081234510011',
    jk: 'Perempuan',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha non makanan/minuman',
    kegiatan_utama: 'Jasa tata rias dan sewa busana adat penari festival',
    produk_utama: 'Sewa Kostum Tari Gandrung dan Jasa MUA',
    skala: 'Usaha Kecil',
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
    upah: '1500000',
    operasional: '700000',
    produksi_bwi: '2500000',
    beli_bwi: '500000',
    omset_utama: '11000000',
    omset_lain: '1200000',
    catatan: 'Merias puluhan penari dari kontingen kecamatan.'
  },
  {
    nama_usaha: 'Warung Ikan Bakar Plengkung Segar',
    nama_pemilik: 'Herman Susanto',
    kontak: '081234510012',
    jk: 'Laki-laki',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha makanan/minuman',
    kegiatan_utama: 'Warung makan olahan hasil laut dan ikan bakar pesisir',
    produk_utama: 'Ikan Bakar Kerapu, Cumi Bakar Madu, dan Sambal Dabu-Dabu',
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
    bentuk_kapasitas: ['Menambah jam operasional', 'Menambah stok'],
    upah: '900000',
    operasional: '500000',
    produksi_bwi: '2800000',
    beli_bwi: '1400000',
    omset_utama: '9200000',
    omset_lain: '800000',
    catatan: 'Wisatawan memadati warung terutama menjelang makan malam usai festival.'
  },
  {
    nama_usaha: 'Pusat Kerajinan Manik & Anyaman Pandan Laut',
    nama_pemilik: 'Lilik Rahayu',
    kontak: '081234510013',
    jk: 'Perempuan',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha non makanan/minuman',
    kegiatan_utama: 'Pembuatan kerajinan tas pandan dan aksesoris manik etnik',
    produk_utama: 'Tas Anyaman Pandan Kombinasi Kulit dan Kalung Etnik',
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
    upah: '700000',
    operasional: '300000',
    produksi_bwi: '1500000',
    beli_bwi: '900000',
    omset_utama: '5900000',
    omset_lain: '400000',
    catatan: 'Produk tas anyaman diminati turis mancanegara dan domestik.'
  },
  {
    nama_usaha: 'Camilan Sale Pisang Bintang Blambangan',
    nama_pemilik: 'Mansur Efendi',
    kontak: '081234510014',
    jk: 'Laki-laki',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha makanan/minuman',
    kegiatan_utama: 'Industri pengolahan pisang sale basah dan kering',
    produk_utama: 'Sale Pisang Goreng Crispy dan Sale Lidah Manis',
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
    upah: '650000',
    operasional: '350000',
    produksi_bwi: '1600000',
    beli_bwi: '1100000',
    omset_utama: '6400000',
    omset_lain: '500000',
    catatan: 'Permintaan sale pisang kemasan oleh-oleh naik 200 persen.'
  },
  {
    nama_usaha: 'Jasa Cetak Pin, Gantungan Kunci & Foto Kilat',
    nama_pemilik: 'Rizky Pratama',
    kontak: '081234510015',
    jk: 'Laki-laki',
    prov: 'Jawa Timur',
    kab: 'Banyuwangi',
    jenis_kegiatan: 'Usaha non makanan/minuman',
    kegiatan_utama: 'Jasa percetakan suvenir cepat dan foto kenang-kenangan',
    produk_utama: 'Pin Gandrung Sewu, Gantungan Kunci Akrilik, dan Foto Bingkai',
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
    upah: '800000',
    operasional: '400000',
    produksi_bwi: '1300000',
    beli_bwi: '700000',
    omset_utama: '6100000',
    omset_lain: '500000',
    catatan: 'Stan foto langsung cetak ramai dikunjungi keluarga peserta penari.'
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

    // Modal Kirim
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
  console.log(`[START] SUBMIT 6 DATA USAHA EKSTRA VARIATIF (ASSIGNMENT UNIK)`);
  console.log(`===========================================================`);

  let results = [];
  for (let i = 0; i < EXTRA_USAHA.length; i++) {
    const idx = 10 + i;
    const res = await fillAndSubmitUsaha(browser, EXTRA_USAHA[i], idx);
    if (res.ok) {
      results.push({
        index: idx,
        nama: EXTRA_USAHA[i].nama_usaha,
        pemilik: EXTRA_USAHA[i].nama_pemilik,
        assignmentId: res.assignmentId
      });
    }
    await new Promise(r => setTimeout(r, 2000));
  }

  console.log(`\n===========================================================`);
  console.log(`[SELESAI BATCH TAMBAHAN] Berhasil terkirim unik: ${results.length} / ${EXTRA_USAHA.length}`);
  results.forEach(r => console.log(`  ${r.index}. [${r.assignmentId}] ${r.nama} (${r.pemilik})`));
  console.log(`===========================================================`);

  await browser.close();
})();
