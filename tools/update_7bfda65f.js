const fs = require('fs');
const path = require('path');
const { saveSection, listSections } = require('./core/api');

const templateId = '7bfda65f-c49a-4dbd-a0dd-6545a0c2b0b1';
const tmplPath = path.resolve(__dirname, `../templates/${templateId}/template.json`);

const valTrans = {
  "Harap isi nama usaha": {
    id: "Harap isi nama usaha",
    en: "Please enter business name"
  },
  "Harap isi nama pemilik/pengelola": {
    id: "Harap isi nama pemilik/pengelola",
    en: "Please enter owner/manager name"
  },
  "Harap isi jenis kelamin pemilik/pengelola": {
    id: "Harap isi jenis kelamin pemilik/pengelola",
    en: "Please select owner/manager gender"
  },
  "Harap isi provinsi lokasi usaha selain di kawasan event Gandrung Sewu": {
    id: "Harap isi provinsi lokasi usaha selain di kawasan event Gandrung Sewu",
    en: "Please select province of business location outside Gandrung Sewu event area"
  },
  "Harap isi kabupaten/kota lokasi usaha selain di kawasan event Gandrung Sewu": {
    id: "Harap isi kabupaten/kota lokasi usaha selain di kawasan event Gandrung Sewu",
    en: "Please select regency/city of business location outside Gandrung Sewu event area"
  },
  "Harap isi jenis usaha": {
    id: "Harap isi jenis usaha",
    en: "Please select business type"
  },
  "Harap isi jenis usaha lainnya": {
    id: "Harap isi jenis usaha lainnya",
    en: "Please specify other business type"
  },
  "R6_lainnya tidak perlu diisi (pertanyaan dilompati). Kosongkan isian": {
    id: "R6_lainnya tidak perlu diisi (pertanyaan dilompati). Kosongkan isian",
    en: "R6_others does not need to be filled (question skipped). Leave blank"
  },
  "Harap isi kegiatan utama (pendapatan terbesar) usaha ini": {
    id: "Harap isi kegiatan utama (pendapatan terbesar) usaha ini",
    en: "Please enter main business activity (highest revenue)"
  },
  "Harap isi produk utama yang dijual": {
    id: "Harap isi produk utama yang dijual",
    en: "Please enter main products sold"
  },
  "Harap isi skala usaha": {
    id: "Harap isi skala usaha",
    en: "Please select business scale"
  },
  "Harap isi jumlah tenaga kerja tetap dari banyuwangi": {
    id: "Harap isi jumlah tenaga kerja tetap dari banyuwangi",
    en: "Please enter number of permanent workers from Banyuwangi"
  },
  "Harap isi jumlah tenaga kerja tetap di luar banyuwangi (di jawa timur)": {
    id: "Harap isi jumlah tenaga kerja tetap di luar banyuwangi (di jawa timur)",
    en: "Please enter number of permanent workers outside Banyuwangi (in East Java)"
  },
  "Harap isi jumlah tenaga kerja tetap di luar jawa timur": {
    id: "Harap isi jumlah tenaga kerja tetap di luar jawa timur",
    en: "Please enter number of permanent workers outside East Java"
  },
  "Cek kembali isian. Apakah benar tidak ada tenaga kerja tetap (termasuk pemilik yang terlibat aktif)?": {
    id: "Cek kembali isian. Apakah benar tidak ada tenaga kerja tetap (termasuk pemilik yang terlibat aktif)?",
    en: "Please verify entry. Are there really no permanent workers (including actively involved owner)?"
  },
  "Harap isi jumlah tenaga kerja tidak tetap/harian dari banyuwangi": {
    id: "Harap isi jumlah tenaga kerja tidak tetap/harian dari banyuwangi",
    en: "Please enter number of non-permanent/daily workers from Banyuwangi"
  },
  "Harap isi jumlah tenaga kerja tidak tetap/harian di luar banyuwangi (di jawa timur)": {
    id: "Harap isi jumlah tenaga kerja tidak tetap/harian di luar banyuwangi (di jawa timur)",
    en: "Please enter number of non-permanent/daily workers outside Banyuwangi (in East Java)"
  },
  "Harap isi jumlah tenaga kerja tidak tetap/harian di luar jawa timur": {
    id: "Harap isi jumlah tenaga kerja tidak tetap/harian di luar jawa timur",
    en: "Please enter number of non-permanent/daily workers outside East Java"
  },
  "Harap isi apakah menambah tenaga kerja terkait Event Gandrung Sewu": {
    id: "Harap isi apakah menambah tenaga kerja terkait Event Gandrung Sewu",
    en: "Please select whether additional workers were hired for the Gandrung Sewu Event"
  },
  "Harap isi jumlah tambahan pekerja untuk event Gandrung Sewu": {
    id: "Harap isi jumlah tambahan pekerja untuk event Gandrung Sewu",
    en: "Please enter number of additional workers for the Gandrung Sewu event"
  },
  "Jumlah tambahan pekerja minimal 1 orang": {
    id: "Jumlah tambahan pekerja minimal 1 orang",
    en: "Number of additional workers must be at least 1 person"
  },
  "R11 tidak perlu diisi (pertanyaan dilompati). Kosongkan isian": {
    id: "R11 tidak perlu diisi (pertanyaan dilompati). Kosongkan isian",
    en: "R11 does not need to be filled (question skipped). Leave blank"
  },
  "Harap isi jumlah tenaga kerja tambahan asal banyuwangi": {
    id: "Harap isi jumlah tenaga kerja tambahan asal banyuwangi",
    en: "Please enter number of additional workers from Banyuwangi"
  },
  "R12a tidak perlu diisi (pertanyaan dilompati). Kosongkan isian": {
    id: "R12a tidak perlu diisi (pertanyaan dilompati). Kosongkan isian",
    en: "R12a does not need to be filled (question skipped). Leave blank"
  },
  "Harap isi jumlah tenaga kerja tambahan asal jawa timur (selain banyuwangi)": {
    id: "Harap isi jumlah tenaga kerja tambahan asal jawa timur (selain banyuwangi)",
    en: "Please enter number of additional workers from East Java (outside Banyuwangi)"
  },
  "R12b tidak perlu diisi (pertanyaan dilompati). Kosongkan isian": {
    id: "R12b tidak perlu diisi (pertanyaan dilompati). Kosongkan isian",
    en: "R12b does not need to be filled (question skipped). Leave blank"
  },
  "Harap isi jumlah tenaga kerja tambahan asal di luar jawa timur": {
    id: "Harap isi jumlah tenaga kerja tambahan asal di luar jawa timur",
    en: "Please enter number of additional workers from outside East Java"
  },
  "R12c tidak perlu diisi (pertanyaan dilompati). Kosongkan isian": {
    id: "R12c tidak perlu diisi (pertanyaan dilompati). Kosongkan isian",
    en: "R12c does not need to be filled (question skipped). Leave blank"
  },
  "Total tenaga kerja tambahan (R12d) harus sama dengan jumlah tambahan pekerja pada R11": {
    id: "Total tenaga kerja tambahan (R12d) harus sama dengan jumlah tambahan pekerja pada R11",
    en: "Total additional workers (R12d) must equal additional workers count in R11"
  },
  "Harap isi apakah usaha meningkatkan kapasitas terkait event Gandrung Sewu": {
    id: "Harap isi apakah usaha meningkatkan kapasitas terkait event Gandrung Sewu",
    en: "Please select whether business increased capacity for the Gandrung Sewu event"
  },
  "Harap isi bentuk peningkatan kapasitas": {
    id: "Harap isi bentuk peningkatan kapasitas",
    en: "Please select form of capacity increase"
  },
  "R14 tidak perlu diisi (pertanyaan dilompati). Kosongkan isian": {
    id: "R14 tidak perlu diisi (pertanyaan dilompati). Kosongkan isian",
    en: "R14 does not need to be filled (question skipped). Leave blank"
  },
  "Harap isi bentuk peningkatan kapasitas lainnya": {
    id: "Harap isi bentuk peningkatan kapasitas lainnya",
    en: "Please specify other form of capacity increase"
  },
  "R14_lainnya tidak perlu diisi (pertanyaan dilompati). Kosongkan isian": {
    id: "R14_lainnya tidak perlu diisi (pertanyaan dilompati). Kosongkan isian",
    en: "R14_others does not need to be filled (question skipped). Leave blank"
  },
  "Harap isi pengeluaran upah/gaji terkait Event Gandrung Sewu": {
    id: "Harap isi pengeluaran upah/gaji terkait Event Gandrung Sewu",
    en: "Please enter wage/salary expenditures related to the Gandrung Sewu Event"
  },
  "Harap isi pengeluaran biaya operasional terkait Event Gandrung Sewu": {
    id: "Harap isi pengeluaran biaya operasional terkait Event Gandrung Sewu",
    en: "Please enter operational expenditures related to the Gandrung Sewu Event"
  },
  "Harap isi pengeluaran biaya produksi dari banyuwangi": {
    id: "Harap isi pengeluaran biaya produksi dari banyuwangi",
    en: "Please enter production cost from Banyuwangi"
  },
  "Harap isi pengeluaran biaya produksi di luar banyuwangi (di jawa timur)": {
    id: "Harap isi pengeluaran biaya produksi di luar banyuwangi (di jawa timur)",
    en: "Please enter production cost outside Banyuwangi (in East Java)"
  },
  "Harap isi pengeluaran biaya produksi di luar jawa timur": {
    id: "Harap isi pengeluaran biaya produksi di luar jawa timur",
    en: "Please enter production cost outside East Java"
  },
  "Harap isi pengeluaran biaya pembelian barang yg dijual dari banyuwangi": {
    id: "Harap isi pengeluaran biaya pembelian barang yg dijual dari banyuwangi",
    en: "Please enter purchase cost of goods sold from Banyuwangi"
  },
  "Harap isi pengeluaran biaya pembelian barang yg dijual di luar banyuwangi (di jawa timur)": {
    id: "Harap isi pengeluaran biaya pembelian barang yg dijual di luar banyuwangi (di jawa timur)",
    en: "Please enter purchase cost of goods sold outside Banyuwangi (in East Java)"
  },
  "Harap isi pengeluaran biaya pembelian barang yg dijual di luar jawa timur": {
    id: "Harap isi pengeluaran biaya pembelian barang yg dijual di luar jawa timur",
    en: "Please enter purchase cost of goods sold outside East Java"
  },
  "Harap isi nilai produksi/penjualan/pendapatan barang dan jasa": {
    id: "Harap isi nilai produksi/penjualan/pendapatan barang dan jasa",
    en: "Please enter production/sales/revenue value of goods and services"
  },
  "Cek kembali isian. Apakah benar total pendapatan terkait Event Gandrung Sewu Rp 0?": {
    id: "Cek kembali isian. Apakah benar total pendapatan terkait Event Gandrung Sewu Rp 0?",
    en: "Please verify entry. Is total revenue related to Gandrung Sewu Event really IDR 0?"
  },
  "Harap isi pendapatan lainnya yang dihasilkan": {
    id: "Harap isi pendapatan lainnya yang dihasilkan",
    en: "Please enter other revenue generated"
  }
};

async function main() {
  console.log(`Loading template: ${tmplPath}`);
  const tmpl = JSON.parse(fs.readFileSync(tmplPath, 'utf8'));

  // Backup current template
  const backupDir = path.resolve(__dirname, `../templates/${templateId}/backup`);
  if (!fs.existsSync(backupDir)) fs.mkdirSync(backupDir, { recursive: true });
  fs.writeFileSync(
    path.join(backupDir, `template_before_tasks_${new Date().toISOString().replace(/[:.]/g, '-')}.json`),
    JSON.stringify(tmpl, null, 2)
  );

  // 1. Check & convert all validation messages
  let valCount = 0;
  function updateVal(comp) {
    if (comp.validations && Array.isArray(comp.validations)) {
      comp.validations.forEach(v => {
        const msg = v.errorMessage || v.message;
        if (msg && valTrans[msg]) {
          const trans = valTrans[msg];
          const spanMsg = `<span data-id="${trans.id}" data-en="${trans.en}">${trans.id}</span>`;
          if (v.errorMessage !== undefined) v.errorMessage = spanMsg;
          if (v.message !== undefined) v.message = spanMsg;
          valCount++;
        }
      });
    }
    if (comp.validation && Array.isArray(comp.validation)) {
      comp.validation.forEach(v => {
        const msg = v.errorMessage || v.message;
        if (msg && valTrans[msg]) {
          const trans = valTrans[msg];
          const spanMsg = `<span data-id="${trans.id}" data-en="${trans.en}">${trans.id}</span>`;
          if (v.errorMessage !== undefined) v.errorMessage = spanMsg;
          if (v.message !== undefined) v.message = spanMsg;
          valCount++;
        }
      });
    }
    if (comp.components) {
      comp.components.flat().forEach(updateVal);
    }
  }

  const sections = (tmpl.components || []).flat().filter(c => c.type === 1);
  sections.forEach(s => {
    (s.components || []).flat().forEach(updateVal);
  });
  console.log(`[Task 1] Converted validation rule messages to i18n: ${valCount}`);

  // 2. Move catatan question to its own section
  const inputSec = sections.find(s => s.dataKey === 'input_output');
  let catatanComp = null;
  if (inputSec && inputSec.components) {
    const remainingRows = [];
    inputSec.components.forEach(row => {
      const r = (Array.isArray(row) ? row : [row]).filter(c => {
        if (c.dataKey === 'catatan') {
          catatanComp = c;
          return false;
        }
        return true;
      });
      if (r.length > 0) remainingRows.push(r);
    });
    inputSec.components = remainingRows;
    console.log(`[Task 2] Extracted catatan component from input_output: ${!!catatanComp}`);
  }

  let catatanSec = sections.find(s => s.dataKey === 'catatan_seksi');
  if (!catatanSec) {
    catatanSec = {
      label: `<span data-id="CATATAN" data-en="NOTES">CATATAN</span>`,
      dataKey: "catatan_seksi",
      description: `<span data-id="CATATAN" data-en="NOTES">CATATAN</span>`,
      type: 1,
      components: [
        [
          {
            label: `<style class="q-css">.q-num { font-family: monospace; font-size: 0.85em; font-weight: 400; opacity: 0.85; }div:has(> style.q-css) { display: none !important; }</style>`,
            type: 3,
            dataKey: "css_catatan_seksi",
            required: false
          },
          {
            label: `<div class="gandrung-banner">
  <div class="gandrung-banner-header">
    <div class="gandrung-banner-badge">IV</div>
    <div class="gandrung-banner-info">
      <div class="gandrung-banner-sub"><span data-id="CATATAN" data-en="NOTES">CATATAN</span></div>
      <div class="gandrung-banner-title"><span data-id="SECTION IV: CATATAN" data-en="SECTION IV: NOTES">SECTION IV: CATATAN</span></div>
    </div>
  </div>
  <div class="gandrung-banner-gold"></div>
</div>`,
            type: 3,
            dataKey: "catatan_head",
            required: false
          },
          catatanComp || {
            label: `<span data-id="Catatan" data-en="Notes">Catatan</span>`,
            type: 30,
            dataKey: "catatan",
            required: false,
            disablePaste: false,
            tabular: false,
            encrypted: false,
            enableRemark: false,
            presetMaster: false,
            disableInput: false,
            disableInitial: false,
            isCapital: false,
            isEditable: false,
            isEditableList: true
          }
        ]
      ]
    };

    if (Array.isArray(tmpl.components[0])) {
      tmpl.components[0].push(catatanSec);
    } else {
      tmpl.components.push([catatanSec]);
    }
    console.log('[Task 2] Created new section catatan_seksi with catatan question.');
  }

  // 3. Update Block -> Section in section headers
  let bannerCount = 0;
  const allSections = (tmpl.components || []).flat().filter(c => c.type === 1);
  allSections.forEach(s => {
    (s.components || []).flat().forEach(c => {
      if (c.label && typeof c.label === 'string') {
        const hasBlock = c.label.includes('BLOK ') || c.label.includes('BLOCK ');
        if (hasBlock) {
          c.label = c.label
            .replace(/data-id="BLOK ([I|V|X]+):/g, 'data-id="SECTION $1:')
            .replace(/data-en="BLOCK ([I|V|X]+):/g, 'data-en="SECTION $1:')
            .replace(/>BLOK ([I|V|X]+):/g, '>SECTION $1:');
          bannerCount++;
          console.log(`[Task 3] Updated banner header in component [${c.dataKey}]`);
        }
      }
    });
  });
  console.log(`[Task 3] Total banner headers updated: ${bannerCount}`);

  // 4. Update greeting in pengantar_text for robust multi-language runtime support
  const pengantarSec = allSections.find(s => s.dataKey === 'pengantar');
  if (pengantarSec) {
    const pText = (pengantarSec.components || []).flat().find(c => c.dataKey === 'pengantar_text');
    if (pText) {
      pText.label = `<style>
:root { --se-primary: #DC2626; --se-primary-soft: #FEF2F2; --se-success: #22C55E; --se-bg: #FFFFFF; --se-border: #FCA5A5; --se-text: #374151; --se-muted: #6B7280; }
html.dark { --se-bg: #1F2937; --se-border: #FCA5A5; --se-text: #F3F4F6; --se-muted: #D1D5DB; --se-primary-soft: #FEF2F2; }
.se-card { max-width: 820px; margin: 8px auto 8px; background: var(--se-bg); border: 2px solid var(--se-border); border-radius: 12px; box-shadow: none; overflow: hidden; font-family: system-ui, -apple-system, sans-serif; }
.se-content { padding: 20px; }
.se-intro-text p { margin: 0; color: var(--se-text); line-height: 1.6; font-size: 13px; }
@media(max-width: 768px) { .se-content { padding: 13px; } }
</style>
<div class="se-card">
    <div class="se-content">
        <div class="se-intro-text">
            <p style="text-align: justify;">
                <span id="txt_greeting_time" data-id="Selamat pagi/siang/sore/malam" data-en="Good morning/afternoon/evening">Selamat pagi/siang/sore/malam</span>, <span data-id="Bapak/Ibu" data-en="Sir/Madam">Bapak/Ibu</span>. <span data-id="Kami sedang melaksanakan Survei Usaha Event Gandrung Sewu 2026, hasil kolaborasi Badan Pusat Statistik (BPS), InJourney, dan Pemerintah Kabupaten Banyuwangi. Survei ini bertujuan untuk memperoleh data statistik guna menghitung dampak ekonomi penyelenggaraan event Gandrung Sewu pada sektor usaha/tenant." data-en="We are conducting the 2026 Gandrung Sewu Event Business Survey, a collaboration between BPS-Statistics Indonesia, InJourney, and Banyuwangi Regency Government. This survey aims to obtain statistical data to calculate the economic impact of the Gandrung Sewu event on the business/vendor sector.">Kami sedang melaksanakan Survei Usaha Event Gandrung Sewu 2026, hasil kolaborasi Badan Pusat Statistik (BPS), InJourney, dan Pemerintah Kabupaten Banyuwangi. Survei ini bertujuan untuk memperoleh data statistik guna menghitung dampak ekonomi penyelenggaraan event Gandrung Sewu pada sektor usaha/tenant.</span>
            </p>
            <img src="x" style="display:none;" onerror="(()=>{ try { const updateGreeting = () => { const h = new Date().getHours(); let idT = 'Selamat malam', enT = 'Good evening'; if (h >= 4 && h < 11) { idT = 'Selamat pagi'; enT = 'Good morning'; } else if (h >= 11 && h < 15) { idT = 'Selamat siang'; enT = 'Good afternoon'; } else if (h >= 15 && h < 18) { idT = 'Selamat sore'; enT = 'Good afternoon'; } const el = document.getElementById('txt_greeting_time'); if (el) { el.setAttribute('data-id', idT); el.setAttribute('data-en', enT); const loc = (window.localStorage && (localStorage.getItem('locale') || localStorage.getItem('i18nextLng') || localStorage.getItem('lang') || localStorage.getItem('fasih_locale'))) || document.documentElement.lang || navigator.language || 'id'; const isEn = String(loc).toLowerCase().startsWith('en') || (window.me && window.me.config && window.me.config.locale === 'en'); el.textContent = isEn ? enT : idT; } }; updateGreeting(); if (!window.__greetingObserverAttached) { window.__greetingObserverAttached = true; const obs = new MutationObserver(updateGreeting); obs.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] }); window.addEventListener('storage', updateGreeting); document.addEventListener('click', () => setTimeout(updateGreeting, 100)); } } catch(e) {} this.remove(); })()" />
            <br>
            <p style="text-align: justify;">
                <span data-id="Informasi yang Bapak/Ibu berikan akan dijaga kerahasiaannya dan digunakan untuk kepentingan statistik. Hasil survei akan disajikan secara agregat dan tidak mengungkapkan identitas maupun jawaban individu." data-en="The information you provide will be kept strictly confidential and used solely for statistical purposes. The survey results will be presented in aggregate form without disclosing individual identities or responses.">Informasi yang Bapak/Ibu berikan akan dijaga kerahasiaannya dan digunakan untuk kepentingan statistik. Hasil survei akan disajikan secara agregat dan tidak mengungkapkan identitas maupun jawaban individu.</span>
            </p>
            <br>
            <p style="text-align: justify;">
                <span data-id="Kami mohon kesediaan Bapak/Ibu untuk menjawab pertanyaan sesuai kondisi yang sebenarnya. Terima kasih atas waktu dan partisipasi Bapak/Ibu." data-en="We kindly ask for your willingness to answer questions according to actual conditions. Thank you for your time and participation.">Kami mohon kesediaan Bapak/Ibu untuk menjawab pertanyaan sesuai kondisi yang sebenarnya. Terima kasih atas waktu dan partisipasi Bapak/Ibu.</span>
            </p>
        </div>
    </div>
</div>`;
      console.log('[Task 4] Updated pengantar_text greeting narrative with dynamic i18n support.');
    }
  }

  // Save modified local template
  fs.writeFileSync(tmplPath, JSON.stringify(tmpl, null, 2), 'utf8');
  console.log('\nSaved updated local template.json successfully.');

  // Create catatan_seksi on server if not exists
  console.log('\nChecking server sections...');
  const serverSecRes = await listSections(templateId);
  const serverSecs = (serverSecRes && serverSecRes.data) || [];
  const existingCatatan = serverSecs.find(s => s.dataKey === 'catatan_seksi');

  if (!existingCatatan) {
    console.log('Registering new section catatan_seksi on FASIH server...');
    const newSecRes = await saveSection({
      name: `<span data-id="CATATAN" data-en="NOTES">CATATAN</span>`,
      dataKey: 'catatan_seksi',
      description: `<span data-id="CATATAN" data-en="NOTES">CATATAN</span>`,
      templateId: templateId,
      reffTemplateId: templateId,
      sectionType: 1,
      type: 1,
      position: 4
    });
    console.log('Server saveSection result:', newSecRes);
  } else {
    console.log(`catatan_seksi already registered on server with UUID ${existingCatatan.id}`);
  }
}

main().catch(err => {
  console.error('Error executing update:', err);
  process.exit(1);
});
