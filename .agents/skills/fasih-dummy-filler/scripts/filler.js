#!/usr/bin/env node

/**
 * FASIH Automated Questionnaire Dummy Filler & QA Tester
 * 
 * Penggunaan:
 *   node .agents/skills/fasih-dummy-filler/scripts/filler.js --url "https://..." --template "<templateId>"
 * 
 * Flags opsional:
 *   --headless       : Jalankan browser tanpa GUI (default: false / headed)
 *   --auto-submit    : Submit otomatis saat kuesioner sudah clean (default: false)
 *   --delay <ms>     : Jeda antar pengisian komponen dalam ms (default: 250)
 */

const fs = require('fs');
const path = require('path');

// Resolve Playwright
let playwright;
try {
  playwright = require('playwright');
} catch (e) {
  try {
    playwright = require('playwright-core');
  } catch (err) {
    const candidates = [
      path.resolve(__dirname, '../../../../node_modules/playwright'),
      'C:/Users/mqad2/AppData/Local/nodejs/node_modules/playwright',
      'C:/Users/qadri/node_modules/.pnpm/playwright@1.52.0/node_modules/playwright'
    ];
    for (const c of candidates) {
      if (fs.existsSync(c)) {
        try { playwright = require(c); break; } catch (x) {}
      }
    }
    if (!playwright) {
      console.error('[FATAL] Playwright tidak ditemukan. Jalankan: pnpm add -D playwright');
      process.exit(1);
    }
  }
}

// Parse Argumen CLI
function parseArgs() {
  const args = process.argv.slice(2);
  const options = {
    url: '',
    templateId: '',
    headless: false,
    autoSubmit: false,
    delay: 250
  };

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === '--url' && args[i + 1]) {
      options.url = args[++i];
    } else if (arg === '--template' && args[i + 1]) {
      options.templateId = args[++i];
    } else if (arg === '--headless') {
      options.headless = true;
    } else if (arg === '--auto-submit') {
      options.autoSubmit = true;
    } else if (arg === '--delay' && args[i + 1]) {
      options.delay = parseInt(args[++i], 10);
    }
  }

  // Infer templateId dari URL jika belum ditentukan
  if (!options.templateId && options.url) {
    const urlParts = options.url.split('/').filter(Boolean);
    const lastPart = urlParts[urlParts.length - 1];
    if (/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(lastPart)) {
      options.templateId = lastPart;
    }
  }

  return options;
}

// Muat metadata template & validation lokal
function loadLocalMetadata(templateId) {
  if (!templateId) return { template: null, validation: null };

  const projectRoot = path.resolve(__dirname, '../../../..');
  const templateDir = path.join(projectRoot, 'templates', templateId);
  const templatePath = path.join(templateDir, 'template.json');
  const validationPath = path.join(templateDir, 'validation.json');

  let template = null;
  let validation = null;

  if (fs.existsSync(templatePath)) {
    try {
      template = JSON.parse(fs.readFileSync(templatePath, 'utf8'));
      console.log(`[INFO] Metadata template lokal dimuat: ${template.title?.replace(/<[^>]*>/g, '') || templateId}`);
    } catch (e) {
      console.warn(`[WARN] Gagal membaca template.json: ${e.message}`);
    }
  }

  if (fs.existsSync(validationPath)) {
    try {
      validation = JSON.parse(fs.readFileSync(validationPath, 'utf8'));
      console.log(`[INFO] Aturan validasi lokal dimuat: ${validation.testFunctions?.length || 0} fungsi uji.`);
    } catch (e) {
      console.warn(`[WARN] Gagal membaca validation.json: ${e.message}`);
    }
  }

  return { template, validation };
}

// Buat peta komponen dari template.json
function buildComponentMap(components) {
  const map = new Map();
  function traverse(comps) {
    if (!comps) return;
    const list = Array.isArray(comps) ? comps : [comps];
    for (const item of list) {
      if (!item) continue;
      if (Array.isArray(item)) {
        traverse(item);
        continue;
      }
      if (item.dataKey) {
        map.set(item.dataKey, item);
      }
      if (item.components) {
        traverse(item.components);
      }
    }
  }
  traverse(components);
  return map;
}

// Basis data nilai cerdas adaptif per nama dataKey & konteks
const PREFERRED_VALUES = {
  nama_responden: 'Budi Santoso',
  jenis_kelamin: '1', // Laki-laki
  usia_responden: '28',
  pendidikan_tertinggi: '4', // SMA/SMK
  aktivitas_utama: '1', // Bekerja
  pekerjaan_utama: 'Staf Administrasi',
  kategori_pekerjaan: '4', // Staf Administrasi
  peran_utama: '1', // Pengunjung Pribadi
  asal_negara: 'Indonesia',
  provinsi_tinggal: 'Jawa Timur',
  kabupaten_tinggal: 'Banyuwangi',
  tujuan_utama_perjalanan: '1', // Gandrung Sewu
  total_anggota_rombongan: '2',
  jumlah_hadir_event: '2',
  perjalanan_pulang_pergi: '2', // Menginap
  lama_malam_perjalanan: '2',
  akomodasi_utama: '2', // Hotel Bintang 1/2/3
  angkutan_digunakan: ['4', '5'], // Kereta api & angkutan umum
  beli_paket_wisata: '2', // Tidak
  motivasi_utama: '1',
  sumber_informasi: '1',
  kegiatan_selama_perjalanan: ['04'],
  kesan_kunjungan: '1',
  alasan_kesan: 'Acara Gandrung Sewu sangat megah, tarian kolosal luar biasa indah dan tertata rapi.',
  niat_ikut_kembali: '1',
  niat_mengajak_orang: '1',
  berbagi_pengalaman_medsos: '1',
  pengeluaran_akomodasi: '600000',
  pengeluaran_makan_minum: '400000',
  biaya_angkutan_kereta: '300000',
  biaya_angkutan_umum: '100000',
  biaya_kerajinan_seni: '150000',
  biaya_kuliner_khas: '200000',
  biaya_pakaian_tekstil: '250000',
  biaya_produk_kecantikan: '0',
  biaya_produk_khas: '100000',
  pengeluaran_belanja: '100000',
  pengeluaran_hiburan_rekreasi: '100000',
  pengeluaran_olahraga: '0',
  pengeluaran_kesehatan_kecantikan: '0',
  pengeluaran_pemandu_wisata: '0',
  pengeluaran_biaya_lainnya: '50000',
  memiliki_saran_perbaikan: '1', // Tidak
  nomor_kontak_responden: '081234567890',
  catatan_petugas_survei: 'Responden sangat ramah dan kooperatif.'
};

// Generator nilai dummy berdasarkan tipe & konteks rincian
function generateDummyValue(component) {
  const type = component.type;
  const label = (component.label || '').toLowerCase();
  const dataKey = (component.dataKey || '').toLowerCase();

  // Cek predefined preferensi jika ada
  if (PREFERRED_VALUES[component.dataKey] !== undefined) {
    return PREFERRED_VALUES[component.dataKey];
  }

  // 1. Dropdown Select / Radio ber-opsi statis
  if (component.options && component.options.length > 0) {
    const nonOpen = component.options.filter(o => !o.open);
    const chosen = nonOpen.length > 0 ? nonOpen[0] : component.options[0];
    return chosen.value !== undefined ? String(chosen.value) : '1';
  }

  // 2. Angka & Finansial (Number: 28, Decimal: 38, Currency: 20)
  if (type === 28 || type === 38 || type === 20) {
    let min = component.rangeInput?.min !== undefined ? Number(component.rangeInput.min) : 0;
    let max = component.rangeInput?.max !== undefined ? Number(component.rangeInput.max) : 100000;
    
    if (min < 0) min = 0;
    if (max > 100000000) max = 10000000;

    let val = Math.max(min, 1);
    if (type === 20) { // Currency
      val = Math.max(min || 100000, 100000);
      return String(val);
    } else if (type === 38) { // Decimal
      val = (val + 0.5).toFixed(component.decimalLength || 2);
      return String(val);
    }
    return String(val);
  }

  // 3. Masking (24)
  if (type === 24) {
    const format = component.maskingFormat || '9999';
    return format.replace(/9/g, '1').replace(/A/gi, 'A');
  }

  // 4. Tanggal & Waktu (Date: 11, DateTime: 12, Time: 13, Month: 14, Year: 10, Week: 15)
  if (type === 11) return '2026-03-15';
  if (type === 12) return '2026-03-15T09:30:00';
  if (type === 13) return '09:30:00';
  if (type === 14) return '2026-03';
  if (type === 10) return '2026';
  if (type === 15) return '2026-W12';

  // 5. Text (25) & TextArea (30)
  if (type === 25 || type === 30) {
    let text = 'Contoh Isian Dummy';
    if (dataKey.includes('nama') || label.includes('nama')) text = 'Budi Santoso';
    else if (dataKey.includes('pekerjaan') || label.includes('pekerjaan')) text = 'Staf Administrasi';
    else if (dataKey.includes('alamat') || label.includes('alamat')) text = 'Jl. Merdeka No. 45';
    else if (dataKey.includes('prov') || label.includes('provinsi')) text = '35';
    else if (dataKey.includes('kab') || label.includes('kabupaten')) text = '3510';
    else if (dataKey.includes('kec') || label.includes('kecamatan')) text = '010';
    else if (dataKey.includes('desa') || label.includes('kelurahan')) text = '001';
    else if (dataKey.includes('telp') || dataKey.includes('hp') || dataKey.includes('kontak')) text = '081234567890';
    else if (dataKey.includes('email') || label.includes('email')) text = 'survey_test@example.com';
    else if (dataKey.includes('nik') || label.includes('nik')) text = '3273012345670001';
    else if (dataKey.includes('npwp') || label.includes('npwp')) text = '012345678901000';
    else if (dataKey.includes('alasan') || dataKey.includes('uraian') || dataKey.includes('saran') || dataKey.includes('catatan')) {
      text = 'Acara berlangsung sangat baik, pelayanan tertata rapi, dan responden sangat kooperatif.';
    }

    if (component.isCapital) {
      text = text.toUpperCase();
    }
    return text;
  }

  // 6. Email (31)
  if (type === 31) return 'survey_test@example.com';

  // 7. Url (19)
  if (type === 19) return 'https://esurvey.bps.go.id';

  return '1';
}

async function main() {
  const options = parseArgs();

  if (!options.url) {
    console.error(`
Penggunaan:
  node .agents/skills/fasih-dummy-filler/scripts/filler.js --url "<production_or_preview_url>" [opsi]

Opsi:
  --template <id>    ID UUID Template (misal: ca1eaacf-e770-40ea-97ed-c92f46b42af1)
  --headless         Jalankan tanpa window browser (default: false)
  --auto-submit      Kirim kuesioner jika daftar galat sudah 0 (clean)
  --delay <ms>       Jeda antar input dalam milidetik (default: 250)
`);
    process.exit(1);
  }

  console.log(`===========================================================`);
  console.log(`[START] Menjalankan FASIH Questionnaire Filler`);
  console.log(`  URL Target : ${options.url}`);
  console.log(`  Template ID: ${options.templateId || '(akan di-detect otomatis)'}`);
  console.log(`  Mode GUI   : ${options.headless ? 'Headless' : 'Headed (Tampil)'}`);
  console.log(`===========================================================\n`);

  const { template, validation } = loadLocalMetadata(options.templateId);
  const componentMap = template ? buildComponentMap(template.components) : new Map();

  const browser = await playwright.chromium.launch({
    headless: options.headless,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage']
  });

  const context = await browser.newContext({
    viewport: { width: 1366, height: 768 },
    permissions: ['geolocation'],
    geolocation: { latitude: -8.219233, longitude: 114.369226 } // Default koordinat Banyuwangi
  });

  const page = await context.newPage();

  try {
    console.log(`[INFO] Membuka URL target...`);
    await page.goto(options.url, { waitUntil: 'networkidle', timeout: 60000 });
    await page.waitForSelector('#fasih-form', { timeout: 30000 });
    console.log(`[SUCCESS] Kontainer #fasih-form terdeteksi!\n`);

    // Helper pilih dropdown Kobalte Popover / Virtual List
    async function pickDropdown(dataKey, preferredKeyword) {
      const holder = await page.$(`#${dataKey}`);
      if (!holder) return false;

      const btn = await holder.$('button[aria-haspopup="dialog"], button[aria-haspopup="listbox"], button');
      if (!btn) return false;

      const btnText = await btn.textContent().catch(() => '');
      if (btnText && !btnText.includes('Pilih') && !btnText.includes('Select') && btnText.trim().length > 2) {
        return true; // Sudah terisi
      }

      await btn.click().catch(() => {});
      await page.waitForTimeout(400);

      const picked = await page.evaluate(async (kw) => {
        const dialog = document.querySelector('[role="dialog"]');
        if (!dialog) return null;
        const scrollable = dialog.querySelector('.tw\\:overflow-auto, .tw\\:overflow-y-auto') || dialog;

        for (let i = 0; i < 70; i++) {
          const items = Array.from(dialog.querySelectorAll('li, [role="option"], [data-key]'));
          let target = null;
          if (kw) {
            target = items.find(el => el.innerText.toLowerCase().includes(kw.toLowerCase()));
          }
          if (!target && items.length > 0) {
            target = items[0];
          }
          if (target) {
            target.click();
            return { key: target.getAttribute('data-key'), text: target.innerText.trim() };
          }
          scrollable.scrollTop += 260;
          await new Promise(r => setTimeout(r, 60));
        }
        return null;
      }, preferredKeyword);

      await page.waitForTimeout(500);
      if (picked) {
        console.log(`    [SELECT] #${dataKey} -> Terpilih: ${picked.text} (key: ${picked.key})`);
        return true;
      } else {
        await page.keyboard.press('Escape').catch(() => {});
        return false;
      }
    }

    // Loop seksi / blok form
    let sectionCount = 0;
    const maxSections = 30;

    while (sectionCount < maxSections) {
      sectionCount++;
      await page.waitForTimeout(600);

      const navLabel = await page.$eval('#fasih-form-nav-label', el => el.textContent.trim()).catch(() => `Seksi ${sectionCount}`);
      console.log(`-----------------------------------------------------------`);
      console.log(`>>> [SEKSI ${sectionCount}] ${navLabel} <<<`);
      console.log(`-----------------------------------------------------------`);

      // Dapatkan semua ID komponen aktif di seksi saat ini
      const activeDataKeys = await page.evaluate(() => {
        const elements = Array.from(document.querySelectorAll('#fasih-form div[id]'));
        const validKeys = [];
        const ignoredPrefixes = ['cl-', 'dialog-', 'form-control-', 'collapsible-', 'fasih-form', 'radiogroup-', 'textfield-'];
        const ignoredIds = ['root', 'FormGear-loader', 'Modal-Loader', 'FormGear-divSave', 'FormGear-root', 'f5_cspm'];

        elements.forEach(el => {
          const id = el.id;
          if (!id) return;
          if (ignoredPrefixes.some(p => id.startsWith(p))) return;
          if (ignoredIds.includes(id)) return;

          const rect = el.getBoundingClientRect();
          if (rect.width > 0 && rect.height > 0) {
            validKeys.push(id);
          }
        });
        return [...new Set(validKeys)];
      });

      for (const dataKey of activeDataKeys) {
        const holder = await page.$(`#${dataKey}`);
        if (!holder) continue;

        const isVisible = await holder.isVisible().catch(() => false);
        if (!isVisible) continue;

        const metaComp = componentMap.get(dataKey) || {};
        const compType = metaComp.type;
        const predefined = PREFERRED_VALUES[dataKey];

        // 1. Dropdown Select / Lookup (Type 27)
        const selectBtn = await holder.$('button[aria-haspopup="dialog"], button[aria-haspopup="listbox"]');
        if (selectBtn) {
          let preferred = predefined;
          if (!preferred) {
            if (dataKey.includes('negara')) preferred = 'Indonesia';
            else if (dataKey.includes('prov')) preferred = 'Jawa Timur';
            else if (dataKey.includes('kab')) preferred = 'Banyuwangi';
            else if (dataKey.includes('tujuan')) preferred = '1';
          }

          await pickDropdown(dataKey, preferred);
          await page.waitForTimeout(options.delay);
          continue;
        }

        // 2. Radio Group (Type 26)
        const radios = await holder.$$('[role="radio"]');
        if (radios.length > 0) {
          const isChecked = await holder.$('[role="radio"][data-checked]');
          if (!isChecked) {
            let targetRadio = null;
            if (predefined !== undefined) {
              targetRadio = await holder.$(`[role="radio"][value="${predefined}"]`) || await holder.$(`label:has-text("${predefined}")`);
            }
            if (!targetRadio) targetRadio = radios[0];

            await targetRadio.click().catch(() => {});
            console.log(`    [RADIO] #${dataKey} -> nilai: ${predefined || 'opsi-pertama'}`);
            await page.waitForTimeout(options.delay);
          }
          continue;
        }

        // 3. Checkbox Group (Type 29)
        const checkboxes = await holder.$$('[role="checkbox"]');
        if (checkboxes.length > 0) {
          const isChecked = await holder.$('[role="checkbox"][data-checked]');
          if (!isChecked) {
            if (Array.isArray(predefined)) {
              for (const v of predefined) {
                let cb = await holder.$(`[role="checkbox"][value="${v}"]`) || await holder.$(`label:has-text("${v}")`);
                if (cb) await cb.click().catch(() => {});
              }
              console.log(`    [CHECKBOX] #${dataKey} -> nilai: [${predefined.join(', ')}]`);
            } else {
              await checkboxes[0].click().catch(() => {});
              console.log(`    [CHECKBOX] #${dataKey} -> opsi pertama`);
            }
            await page.waitForTimeout(options.delay);
          }
          continue;
        }

        // 4. Unit Input (Type 37)
        const unitNumberInput = await holder.$('input[type="text"]');
        const unitSelectBtn = await holder.$('button[aria-haspopup="dialog"], button[aria-haspopup="listbox"]');
        if (unitNumberInput && unitSelectBtn) {
          console.log(`    [UNIT] #${dataKey} -> Mengisi Angka dan Satuan Unit`);
          await unitNumberInput.click().catch(() => {});
          await unitNumberInput.fill('100').catch(() => {});
          await page.keyboard.press('Tab').catch(() => {});
          await unitSelectBtn.click().catch(() => {});
          await page.waitForTimeout(300);
          const firstOpt = await page.$('[role="dialog"] [role="option"], [role="listbox"] [role="option"]');
          if (firstOpt) await firstOpt.click().catch(() => {});
          await page.waitForTimeout(options.delay);
          continue;
        }

        // 5. GPS Location (Type 33)
        const gpsBtn = await holder.$('button:has-text("Ambil Lokasi"), button:has-text("Get Location")');
        if (gpsBtn) {
          console.log(`    [GPS] #${dataKey} -> Mengambil Koordinat Lokasi`);
          await gpsBtn.click().catch(() => {});
          await page.waitForTimeout(400);
          await page.evaluate(() => {
            const btns = Array.from(document.querySelectorAll('button'));
            const yesBtn = btns.find(b => b.innerText.trim() === 'Ya' || b.innerText.trim() === 'Yes' || b.innerText.trim() === 'Konfirmasi');
            if (yesBtn) yesBtn.click();
          });
          await page.waitForTimeout(options.delay);
          continue;
        }

        // 6. Signature (Type 36)
        const canvas = await holder.$('canvas');
        if (canvas) {
          console.log(`    [SIGN] #${dataKey} -> Menggambar Tanda Tangan Dummy`);
          const box = await canvas.boundingBox();
          if (box) {
            await page.mouse.move(box.x + 30, box.y + 30);
            await page.mouse.down();
            await page.mouse.move(box.x + 80, box.y + 60);
            await page.mouse.move(box.x + 130, box.y + 40);
            await page.mouse.up();
          }
          const saveSignBtn = await holder.$('button:has-text("Simpan"), button:has-text("Save")');
          if (saveSignBtn) await saveSignBtn.click().catch(() => {});
          await page.waitForTimeout(options.delay);
          continue;
        }

        // 7. Input Teks / Angka / TextArea
        const textInput = await holder.$('input[type="text"], input:not([type]), textarea');
        if (textInput) {
          const isReadOnly = await textInput.getAttribute('readonly');
          const isDisabled = await textInput.getAttribute('disabled');
          if (isReadOnly !== null || isDisabled !== null) continue;

          const currentVal = await textInput.inputValue().catch(() => '');
          if (!currentVal) {
            const dummyVal = generateDummyValue(metaComp);
            console.log(`    [INPUT] #${dataKey} -> "${dummyVal}"`);
            await textInput.click().catch(() => {});
            await textInput.fill(String(dummyVal)).catch(() => {});
            await page.keyboard.press('Tab').catch(() => {});
            await page.waitForTimeout(options.delay);
          }
          continue;
        }
      }

      // Cek tombol Berikutnya
      const nextBtn = await page.$('#fasih-form-nav-next-button');
      const isNextVisible = nextBtn ? await nextBtn.evaluate(el => {
        const rect = el.getBoundingClientRect();
        const style = window.getComputedStyle(el);
        return style.visibility !== 'hidden' && style.display !== 'none' && rect.width > 0 && rect.height > 0;
      }).catch(() => false) : false;

      if (isNextVisible) {
        console.log(`  [NAVIGASI] Pindah ke seksi berikutnya...\n`);
        await nextBtn.click();
        await page.waitForTimeout(500);
      } else {
        console.log(`  [INFO] Sudah mencapai seksi terakhir kuesioner.\n`);
        break;
      }
    }

    // Verifikasi Kelayakan (Clean Check)
    console.log(`===========================================================`);
    console.log(`[VERIFIKASI] Memeriksa Ringkasan Kuesioner (Clean Check)...`);
    console.log(`===========================================================`);

    // Buka modal Kirim / Ringkasan di header
    await page.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('button'));
      const kirimBtn = buttons.find(b => b.innerText.trim() === 'Kirim' || b.innerText.trim() === 'Submit');
      if (kirimBtn) kirimBtn.click();
    });

    await page.waitForSelector('div[role="dialog"]', { timeout: 10000 });
    await page.waitForTimeout(1000);

    const summaryData = await page.evaluate(() => {
      const dialog = document.querySelector('div[role="dialog"]');
      if (!dialog) return { errorCount: -1, cards: [] };

      const cards = Array.from(dialog.querySelectorAll('.tw\\:grid-cols-2 button, .tw\\:grid button')).map(b => {
        const countEl = b.querySelector('.tw\\:text-xl, .tw\\:text-2xl, strong, b');
        const countText = countEl ? countEl.textContent.trim() : '';
        const lines = b.innerText.split('\n').map(s => s.trim()).filter(Boolean);
        const label = lines.find(l => ['GALAT', 'ERROR', 'PERINGATAN', 'WARNING', 'CATATAN', 'REMARK', 'KOSONG', 'BLANK'].some(k => l.toUpperCase().includes(k))) || lines[1] || '';
        const finalCount = countText || lines.find(l => /^\d+$/.test(l)) || '0';
        return { count: finalCount, label: label.toUpperCase() };
      });

      const errorCard = cards.find(c => c.label.includes('GALAT') || c.label.includes('ERROR'));
      const errorCount = errorCard ? parseInt(errorCard.count, 10) : 0;

      const submitBtn = Array.from(dialog.querySelectorAll('button')).find(b => b.innerText.trim() === 'Kirim');
      const isSubmitDisabled = submitBtn ? submitBtn.disabled : true;

      return { cards, errorCount, isSubmitDisabled };
    });

    console.log('Hasil Ringkasan Kuesioner:');
    summaryData.cards.forEach(c => console.log(`  - ${c.label}: ${c.count}`));

    if (summaryData.errorCount > 0) {
      console.warn(`\n[WARNING] Kuesioner memiliki ${summaryData.errorCount} Galat! Membuka tabel daftar error...`);
      const galatBtn = await page.$('div[role="dialog"] button:has-text("GALAT"), div[role="dialog"] button:has-text("Galat")');
      if (galatBtn) {
        await galatBtn.click();
        await page.waitForTimeout(800);
        const errorList = await page.evaluate(() => {
          const rows = Array.from(document.querySelectorAll('tbody tr'));
          return rows.map(r => {
            const cells = Array.from(r.querySelectorAll('td')).map(td => td.innerText.trim());
            return { no: cells[0], rincian: cells[1]?.replace(/\n+/g, ' | ') };
          });
        });
        console.table(errorList);
      }
    } else {
      console.log(`\n🎉 [100% CLEAN]: 0 Galat! Seluruh rincian kuesioner bersih tanpa error.`);
      console.log(`   Status Tombol Kirim: ${summaryData.isSubmitDisabled ? 'Terkunci (Disabled)' : 'Aktif (Enabled)'}`);

      if (options.autoSubmit) {
        console.log(`\n[SUBMIT] Menjalankan pengiriman kuesioner...`);
        const submitDialogBtn = await page.$('div[role="dialog"] button:has-text("Kirim")');
        if (submitDialogBtn && !summaryData.isSubmitDisabled) {
          await submitDialogBtn.click();
          await page.waitForTimeout(600);

          console.log(`[KONFIRMASI] Mengklik konfirmasi "Ya"...`);
          await page.evaluate(() => {
            const dialogs = document.querySelectorAll('div[role="dialog"]');
            const activeDialog = dialogs[dialogs.length - 1];
            if (activeDialog) {
              const buttons = Array.from(activeDialog.querySelectorAll('button'));
              const yesBtn = buttons.find(b => b.innerText.trim() === 'Ya' || b.innerText.trim() === 'Konfirmasi' || b.innerText.trim() === 'Yes');
              if (yesBtn) yesBtn.click();
            }
          });

          await page.waitForTimeout(3000);
          console.log(`\n✅ [FINAL RESULT]: Kuesioner Berhasil Disubmit ke Server BPS!`);
        }
      } else {
        console.log(`[INFO] Mode auto-submit nonaktif. Gunakan flag '--auto-submit' untuk submit otomatis.`);
      }
    }

    if (!options.headless) {
      console.log(`\nBrowser tetap terbuka untuk inspeksi visual. Tekan Ctrl+C di terminal jika sudah selesai.`);
      await new Promise(() => {});
    }
  } catch (error) {
    console.error(`\n[ERROR]: ${error.message}`);
  } finally {
    if (options.headless) {
      await browser.close();
    }
  }
}

main();
