const fs = require('fs');
const path = require('path');

const TEMPLATE_ID = 'ca1eaacf-e770-40ea-97ed-c92f46b42af1';
const tmplPath = path.join(__dirname, '..', 'templates', TEMPLATE_ID, 'template.json');
const valPath = path.join(__dirname, '..', 'templates', TEMPLATE_ID, 'validation.json');

const tmpl = JSON.parse(fs.readFileSync(tmplPath, 'utf8'));

// 1. PERBAIKI PENGANTAR_TEXT (Sapaan default Indonesia & Petunjuk multilanguage)
const secPengantar = (tmpl.components || []).flat().find(s => s.dataKey === 'pengantar');
if (secPengantar) {
  const pt = (secPengantar.components || []).flat().find(c => c.dataKey === 'pengantar_text');
  if (pt) {
    pt.label = `<style>
:root { --se-primary: #DC2626; --se-primary-soft: #FEF2F2; --se-success: #22C55E; --se-bg: #FFFFFF; --se-border: #FCA5A5; --se-text: #374151; --se-muted: #6B7280; }
html.dark { --se-bg: #1F2937; --se-border: #FCA5A5; --se-text: #F3F4F6; --se-muted: #D1D5DB; --se-primary-soft: #FEF2F2; }
.se-card { max-width: 820px; margin: 8px auto 8px; background: var(--se-bg); border: 2px solid var(--se-border); border-radius: 12px; box-shadow: none; overflow: hidden; font-family: system-ui, -apple-system, sans-serif; }
.se-content { padding: 20px; }
.se-intro-text p { margin: 0; color: var(--se-text); line-height: 1.6; font-size: 13px; }
.se-intro-hint { margin-top: 18px; padding: 12px 14px; background: #fef2f2; border: 1px dashed #f87171; border-radius: 8px; display: flex; align-items: center; gap: 10px; color: #991b1b; font-size: 13px; }
html.dark .se-intro-hint { background: #450a0a !important; border-color: #991b1b !important; color: #fecdd3 !important; }
@media(max-width: 768px) { .se-content { padding: 13px; } }
</style>
<div class="se-card">
    <div class="se-content">
        <div class="se-intro-text">
            <p style="text-align: justify;">
                <span id="txt_greeting_time" data-id="Selamat pagi/siang/sore/malam" data-en="Good morning/afternoon/evening">Selamat pagi/siang/sore/malam</span>, <span data-id="Bapak/Ibu" data-en="Sir/Madam">Bapak/Ibu</span>. <span data-id="Kami sedang melaksanakan Survei Kunjungan Gandrung Sewu 2026, hasil kolaborasi Badan Pusat Statistik (BPS), InJourney, dan Pemerintah Kabupaten Banyuwangi. Survei ini bertujuan untuk memperoleh data statistik guna menghitung dampak penyelenggaraan event Gandrung Sewu terhadap perekonomian." data-en="We are conducting the 2026 Gandrung Sewu Visitor Survey, a collaboration between BPS-Statistics Indonesia, InJourney, and Banyuwangi Regency Government. This survey aims to obtain statistical data to calculate the economic impact of the Gandrung Sewu event on the economy.">Kami sedang melaksanakan Survei Kunjungan Gandrung Sewu 2026, hasil kolaborasi Badan Pusat Statistik (BPS), InJourney, dan Pemerintah Kabupaten Banyuwangi. Survei ini bertujuan untuk memperoleh data statistik guna menghitung dampak penyelenggaraan event Gandrung Sewu terhadap perekonomian.</span>
            </p>
            <img src="x" style="display:none;" onerror="(()=>{ try { const updateGreeting = () => { const h = new Date().getHours(); let idT = 'Selamat malam', enT = 'Good evening'; if (h >= 4 && h < 11) { idT = 'Selamat pagi'; enT = 'Good morning'; } else if (h >= 11 && h < 15) { idT = 'Selamat siang'; enT = 'Good afternoon'; } else if (h >= 15 && h < 18) { idT = 'Selamat sore'; enT = 'Good afternoon'; } const el = document.getElementById('txt_greeting_time'); if (el) { el.setAttribute('data-id', idT); el.setAttribute('data-en', enT); const checkIsEn = () => { if (window.me && window.me.config && window.me.config.locale) { return window.me.config.locale === 'en'; } if (window.localStorage) { const loc = localStorage.getItem('fasih_locale') || localStorage.getItem('locale') || localStorage.getItem('lang'); if (loc === 'en') return true; if (loc === 'id' || loc === 'in') return false; } const sample = document.querySelector('.badge-rahasia span[data-id][data-en]') || document.querySelector('[data-id][data-en]'); if (sample) { const enV = (sample.getAttribute('data-en') || '').trim(); const idV = (sample.getAttribute('data-id') || '').trim(); const cur = (sample.textContent || '').trim(); if (enV && idV && enV !== idV) { if (cur === enV) return true; if (cur === idV) return false; } } return false; }; const isEn = checkIsEn(); el.textContent = isEn ? enT : idT; } }; updateGreeting(); if (!window.__gandrungGreetingObserverAttached) { window.__gandrungGreetingObserverAttached = true; const obs = new MutationObserver(updateGreeting); obs.observe(document.body, { childList: true, subtree: true, characterData: true }); window.addEventListener('storage', updateGreeting); document.addEventListener('click', () => setTimeout(updateGreeting, 80)); } } catch(e) {} this.remove(); })()" />
            <br>
            <p style="text-align: justify;">
                <span data-id="Informasi yang Bapak/Ibu berikan akan dijaga kerahasiaannya dan digunakan untuk kepentingan statistik. Hasil survei akan disajikan secara agregat dan tidak mengungkapkan identitas maupun jawaban individu." data-en="The information you provide will be kept strictly confidential and used solely for statistical purposes. The survey results will be presented in aggregate form without disclosing individual identities or responses.">Informasi yang Bapak/Ibu berikan akan dijaga kerahasiaannya dan digunakan untuk kepentingan statistik. Hasil survei akan disajikan secara agregat dan tidak mengungkapkan identitas maupun jawaban individu.</span>
            </p>
            <br>
            <p style="text-align: justify;">
                <span data-id="Kami mohon kesediaan Bapak/Ibu untuk menjawab beberapa pertanyaan sesuai kondisi yang sebenarnya. Terima kasih atas waktu dan partisipasi Bapak/Ibu." data-en="We kindly ask for your willingness to answer several questions according to actual conditions. Thank you for your time and participation.">Kami mohon kesediaan Bapak/Ibu untuk menjawab beberapa pertanyaan sesuai kondisi yang sebenarnya. Terima kasih atas waktu dan partisipasi Bapak/Ibu.</span>
            </p>
            <div class="se-intro-hint">
                <svg style="width: 20px; height: 20px; flex-shrink: 0;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <circle cx="12" cy="12" r="10"></circle>
                    <line x1="12" y1="16" x2="12" y2="12"></line>
                    <line x1="12" y1="8" x2="12.01" y2="8"></line>
                </svg>
                <div>
                    <span data-id="Petunjuk: Silakan klik tombol " data-en="Instruction: Please click the ">Petunjuk: Silakan klik tombol </span><strong><span data-id="Berikutnya" data-en="Next">Berikutnya</span></strong><span data-id=" di bawah untuk melanjutkan ke pertanyaan BAGIAN 1." data-en=" button below to proceed to SECTION 1 questions."> di bawah untuk melanjutkan ke pertanyaan BAGIAN 1.</span>
                </div>
            </div>
        </div>
    </div>
</div>`;
  }
}

// 2. KAMUS MULTILANGUAGE UNTUK SEMUA PESAN VALIDASI (ID -> EN)
const translationMap = {
  // Bagian 1
  'Nama responden (Rincian 1) wajib diisi': 'Respondent name (Item 1) is required',
  'Nama responden (Rincian 1) minimal terdiri dari 2 karakter': 'Respondent name (Item 1) must be at least 2 characters',
  'Jenis kelamin responden (Rincian 2) wajib dipilih': 'Respondent gender (Item 2) is required',
  'Usia responden (Rincian 3) wajib diisi': 'Respondent age (Item 3) is required',
  'Usia responden (Rincian 3) harus berada pada rentang 5 hingga 100 tahun': 'Respondent age (Item 3) must be between 5 and 100 years',
  'Usia responden di bawah 12 tahun atau di atas 85 tahun, mohon pastikan kembali kebenaran datanya': 'Respondent age is under 12 or over 85, please verify data accuracy',
  'Peran utama dalam Gandrung Sewu (Rincian 4) wajib dipilih': 'Main role in Gandrung Sewu (Item 4) is required',
  'Sebutkan peran lainnya pada Rincian 4': 'Please specify other role in Item 4',
  'Asal Negara (Rincian 5) wajib dipilih': 'Country of origin (Item 5) is required',
  'Provinsi tempat tinggal (Rincian 6) wajib dipilih untuk WNI': 'Province of residence (Item 6) is required for Indonesian citizens',
  'Kabupaten/Kota tempat tinggal (Rincian 7) wajib dipilih untuk WNI': 'Regency/City of residence (Item 7) is required for Indonesian citizens',
  'Pintu masuk kedatangan di Indonesia (Rincian 8) wajib dipilih untuk Wisman': 'Port of entry in Indonesia (Item 8) is required for foreign visitors',

  // Bagian 2
  'Tujuan utama perjalanan (Rincian 9) wajib dipilih': 'Main purpose of trip (Item 9) is required',
  'Sebutkan tujuan utama lainnya pada Rincian 9': 'Please specify other main purpose in Item 9',
  'Jumlah orang dalam kelompok perjalanan (Rincian 10.a) wajib diisi minimal 1 orang': 'Number of people in travel group (Item 10.a) must be at least 1 person',
  'Jumlah orang dalam kelompok perjalanan (Rincian 10.a) tidak boleh bernilai negatif': 'Number of people in travel group (Item 10.a) cannot be negative',
  'Jumlah orang dalam kelompok melebihi 100 orang, mohon pastikan kembali kebenaran datanya': 'Travel group exceeds 100 people, please verify data accuracy',
  'Jumlah yang menghadiri event (Rincian 10.b) wajib diisi': 'Number of people attending event (Item 10.b) is required',
  'Jumlah yang menghadiri event (Rincian 10.b) tidak boleh bernilai negatif': 'Number of people attending event (Item 10.b) cannot be negative',
  'Jumlah yang menghadiri event (Rincian 10.b) tidak boleh melebihi total anggota kelompok perjalanan (Rincian 10.a)': 'Attendees (Item 10.b) cannot exceed total travel group (Item 10.a)',
  'Responden menyatakan tujuan utama adalah Gandrung Sewu (Rincian 9 kode 1), namun jumlah yang menghadiri event (Rincian 10.b) bernilai 0': 'Main purpose is Gandrung Sewu (Item 9 code 1), but attendees (Item 10.b) is 0',
  'Rencana perjalanan pulang pergi (Rincian 11) wajib dipilih': 'Round-trip travel plan (Item 11) is required',
  'Lama perjalanan/menginap (Rincian 12) wajib diisi minimal 1 malam': 'Length of stay (Item 12) must be at least 1 night',
  'Lama perjalanan (Rincian 12) melebihi 60 malam, mohon pastikan kembali kebenaran datanya': 'Length of stay (Item 12) exceeds 60 nights, please verify data accuracy',
  'Pertanyaan apakah menambah hari tinggal khusus event (Rincian 13) wajib dipilih': 'Question regarding extending stay for event (Item 13) is required',
  'Akomodasi utama (Rincian 14) wajib dipilih': 'Main accommodation (Item 14) is required',
  'Sebutkan akomodasi lainnya pada Rincian 14': 'Please specify other accommodation in Item 14',
  'Moda angkutan utama (Rincian 15) wajib dipilih minimal satu moda': 'Main transport mode (Item 15) requires at least one selection',
  'Sebutkan moda angkutan darat umum/online lainnya pada Rincian 15.e': 'Please specify other public/online transport in Item 15.e',
  'Sebutkan moda angkutan lainnya pada Rincian 15.h': 'Please specify other transport in Item 15.h',
  'Pertanyaan pembelian paket wisata (Rincian 16) wajib dipilih': 'Package tour purchase (Item 16) is required',
  'Komponen paket perjalanan (Rincian 17) wajib dipilih minimal satu komponen jika membeli paket wisata': 'Package tour components (Item 17) required if purchasing a tour package',
  'Harga paket wisata per orang (Rincian 18) wajib diisi jika membeli paket wisata': 'Package tour price per person (Item 18) is required if purchasing package',
  'Harga paket wisata per orang (Rincian 18) tidak boleh bernilai 0 atau negatif': 'Package tour price per person (Item 18) cannot be 0 or negative',
  'Harga paket wisata melebihi Rp 50.000.000 per orang, mohon pastikan kembali kebenaran datanya': 'Package tour price exceeds IDR 50,000,000 per person, please verify data accuracy',
  'Harga paket wisata per orang di bawah Rp 50.000, mohon pastikan kembali kewajaran nilainya': 'Package tour price under IDR 50,000 per person, please verify reasonableness',

  // Bagian 3
  'Sumber informasi event Gandrung Sewu (Rincian 19) wajib dipilih minimal satu': 'Information source on Gandrung Sewu (Item 19) requires at least one selection',
  'Sebutkan sumber informasi lainnya pada Rincian 19': 'Please specify other information source in Item 19',
  'Pertanyaan seberapa sering menyaksikan event (Rincian 20) wajib dipilih': 'Attendance frequency (Item 20) is required',
  'Pertanyaan apakah event menjadi alasan utama ke Banyuwangi (Rincian 21) wajib dipilih': 'Question if event was main reason to visit Banyuwangi (Item 21) is required',
  'Responden menyatakan tujuan utama perjalanan ke Banyuwangi adalah Gandrung Sewu (Rincian 9 kode 1), namun pada Rincian 21 menjawab Tidak': 'Respondent stated main trip purpose is Gandrung Sewu (Item 9 code 1), but answered No in Item 21',
  'Pertanyaan apakah tertarik berkunjung kembali ke Gandrung Sewu (Rincian 22) wajib dipilih': 'Interest in visiting Gandrung Sewu again (Item 22) is required',
  'Pertanyaan apakah bersedia merekomendasikan event Gandrung Sewu (Rincian 23) wajib dipilih': 'Willingness to recommend Gandrung Sewu event (Item 23) is required',
  'Tingkat kepuasan terhadap penyelenggaraan event Gandrung Sewu (Rincian 24) wajib dipilih': 'Satisfaction level with Gandrung Sewu event (Item 24) is required',
  'Pertanyaan apakah mengunjungi destinasi wisata lain di Banyuwangi (Rincian 25) wajib dipilih': 'Visiting other destinations in Banyuwangi (Item 25) is required',
  'Destinasi wisata lain yang dikunjungi (Rincian 26) wajib dipilih minimal satu jika menjawab Ya pada Rincian 25': 'Other visited destinations (Item 26) requires at least one selection if answered Yes in Item 25',
  'Sebutkan destinasi wisata lainnya yang dikunjungi pada Rincian 26': 'Please specify other visited destination in Item 26',

  // Bagian 4: Pengeluaran Selama Perjalanan
  'Pengeluaran Akomodasi/Penginapan (Rincian 27) wajib diisi (jika tidak ada pengeluaran, isikan 0)': 'Accommodation expense (Item 27) is required (fill 0 if none)',
  'Pengeluaran Akomodasi/Penginapan (Rincian 27) tidak boleh bernilai negatif': 'Accommodation expense (Item 27) cannot be negative',
  'Pengeluaran Akomodasi/Penginapan (Rincian 27) melebihi Rp 30.000.000 per orang, mohon pastikan kembali kebenaran datanya': 'Accommodation expense (Item 27) exceeds IDR 30,000,000 per person, please verify data accuracy',
  'Pada Rincian 14 responden memilih Tidak menginap (kode 8), namun biaya Akomodasi (Rincian 27) terisi > Rp 0. Mohon pastikan kembali': 'In Item 14 respondent chose No overnight stay (code 8), but accommodation expense (Item 27) is > IDR 0. Please verify',
  'Pada Rincian 14 responden menginap di Rumah Dinas/Teman/Keluarga (bebas biaya), mohon pastikan apakah biaya Akomodasi (Rincian 27) benar > Rp 0': 'In Item 14 respondent stayed at official/friend/relative residence (free), please verify if accommodation expense (Item 27) is > IDR 0',
  'Responden memilih akomodasi komersial berbayar (Rincian 14 kode 1-5) di luar paket wisata, mohon pastikan apakah biaya Akomodasi (Rincian 27) benar Rp 0': 'Respondent selected commercial paid accommodation (Item 14 code 1-5) outside package, please verify if accommodation expense (Item 27) is IDR 0',

  'Pengeluaran Makanan/Minuman (Rincian 28) wajib diisi (jika tidak ada pengeluaran, isikan 0)': 'Food & beverage expense (Item 28) is required (fill 0 if none)',
  'Pengeluaran Makanan/Minuman (Rincian 28) tidak boleh bernilai negatif': 'Food & beverage expense (Item 28) cannot be negative',
  'Pengeluaran Makanan/Minuman (Rincian 28) melebihi Rp 15.000.000 per orang, mohon pastikan kembali kebenaran datanya': 'Food & beverage expense (Item 28) exceeds IDR 15,000,000 per person, please verify data accuracy',
  'Pengeluaran Makanan/Minuman (Rincian 28) terisi Rp 0 di luar paket wisata, mohon pastikan apakah responden benar-benar tidak mengeluarkan biaya makan/minum (termasuk yang dibayarkan pihak lain)': 'Food & beverage expense (Item 28) is IDR 0 outside package, please verify if respondent had no food/drink expense',

  'Pengeluaran Angkutan udara (Rincian 29.a) wajib diisi sesuai moda angkutan yang dipilih pada Rincian 15 (jika tidak ada biaya di luar paket, isikan 0)': 'Air transport expense (Item 29.a) is required according to Item 15 (fill 0 if none outside package)',
  'Pengeluaran Angkutan udara (Rincian 29.a) tidak boleh bernilai negatif': 'Air transport expense (Item 29.a) cannot be negative',
  'Pengeluaran Angkutan udara (Rincian 29.a) melebihi Rp 30.000.000 per orang, mohon pastikan kembali kebenaran datanya': 'Air transport expense (Item 29.a) exceeds IDR 30,000,000 per person, please verify data accuracy',

  'Pengeluaran Angkutan laut (Rincian 29.b) wajib diisi sesuai moda angkutan yang dipilih pada Rincian 15 (jika tidak ada biaya di luar paket, isikan 0)': 'Sea transport expense (Item 29.b) is required according to Item 15 (fill 0 if none outside package)',
  'Pengeluaran Angkutan laut (Rincian 29.b) tidak boleh bernilai negatif': 'Sea transport expense (Item 29.b) cannot be negative',
  'Pengeluaran Angkutan laut (Rincian 29.b) melebihi Rp 15.000.000 per orang, mohon pastikan kembali kebenaran datanya': 'Sea transport expense (Item 29.b) exceeds IDR 15,000,000 per person, please verify data accuracy',

  'Pengeluaran Angkutan sungai, danau, dan penyeberangan (Rincian 29.c) wajib diisi sesuai moda angkutan yang dipilih pada Rincian 15 (jika tidak ada biaya di luar paket, isikan 0)': 'River/lake/ferry transport expense (Item 29.c) is required according to Item 15 (fill 0 if none)',
  'Pengeluaran Angkutan sungai, danau, dan penyeberangan (Rincian 29.c) tidak boleh bernilai negatif': 'River/lake/ferry transport expense (Item 29.c) cannot be negative',
  'Pengeluaran Angkutan sungai, danau, dan penyeberangan (Rincian 29.c) melebihi Rp 10.000.000 per orang, mohon pastikan kembali kebenaran datanya': 'River/lake/ferry transport expense (Item 29.c) exceeds IDR 10,000,000 per person, please verify data accuracy',

  'Pengeluaran Angkutan darat – kereta api/listrik (Rincian 29.d) wajib diisi sesuai moda angkutan yang dipilih pada Rincian 15 (jika tidak ada biaya di luar paket, isikan 0)': 'Train/rail transport expense (Item 29.d) is required according to Item 15 (fill 0 if none)',
  'Pengeluaran Angkutan darat – kereta api/listrik (Rincian 29.d) tidak boleh bernilai negatif': 'Train/rail transport expense (Item 29.d) cannot be negative',
  'Pengeluaran Angkutan darat – kereta api/listrik (Rincian 29.d) melebihi Rp 15.000.000 per orang, mohon pastikan kembali kebenaran datanya': 'Train/rail transport expense (Item 29.d) exceeds IDR 15,000,000 per person, please verify data accuracy',

  'Pengeluaran Angkutan darat – umum/online (Rincian 29.e) wajib diisi sesuai moda angkutan yang dipilih pada Rincian 15 (jika tidak ada biaya di luar paket, isikan 0)': 'Public/online transport expense (Item 29.e) is required according to Item 15 (fill 0 if none)',
  'Pengeluaran Angkutan darat – umum/online (Rincian 29.e) tidak boleh bernilai negatif': 'Public/online transport expense (Item 29.e) cannot be negative',
  'Pengeluaran Angkutan darat – umum/online (Rincian 29.e) melebihi Rp 20.000.000 per orang, mohon pastikan kembali kebenaran datanya': 'Public/online transport expense (Item 29.e) exceeds IDR 20,000,000 per person, please verify data accuracy',

  'Pengeluaran Angkutan darat – pribadi (BBM & tol) (Rincian 29.f) wajib diisi sesuai moda angkutan yang dipilih pada Rincian 15 (jika tidak ada biaya di luar paket, isikan 0)': 'Private vehicle expense (fuel & toll) (Item 29.f) is required according to Item 15 (fill 0 if none)',
  'Pengeluaran Angkutan darat – pribadi (BBM & tol) (Rincian 29.f) tidak boleh bernilai negatif': 'Private vehicle expense (fuel & toll) (Item 29.f) cannot be negative',
  'Pengeluaran Angkutan darat – pribadi (BBM & tol) (Rincian 29.f) melebihi Rp 20.000.000 per orang, mohon pastikan kembali kebenaran datanya': 'Private vehicle expense (fuel & toll) (Item 29.f) exceeds IDR 20,000,000 per person, please verify data accuracy',
  'Moda Angkutan darat – pribadi (BBM & tol) (Rincian 29.f) dipilih pada Rincian 15 di luar paket wisata, mohon pastikan apakah pengeluaran benar Rp 0': 'Private vehicle chosen in Item 15 outside package, please verify if expense is IDR 0',

  'Pengeluaran Angkutan darat – sewa tanpa sopir (Rincian 29.g) wajib diisi sesuai moda angkutan yang dipilih pada Rincian 15 (jika tidak ada biaya di luar paket, isikan 0)': 'Self-drive rental expense (Item 29.g) is required according to Item 15 (fill 0 if none)',
  'Pengeluaran Angkutan darat – sewa tanpa sopir (Rincian 29.g) tidak boleh bernilai negatif': 'Self-drive rental expense (Item 29.g) cannot be negative',
  'Pengeluaran Angkutan darat – sewa tanpa sopir (Rincian 29.g) melebihi Rp 25.000.000 per orang, mohon pastikan kembali kebenaran datanya': 'Self-drive rental expense (Item 29.g) exceeds IDR 25,000,000 per person, please verify data accuracy',
  'Moda Angkutan darat – sewa tanpa sopir (Rincian 29.g) dipilih pada Rincian 15 di luar paket wisata, mohon pastikan apakah pengeluaran benar Rp 0': 'Self-drive rental chosen in Item 15 outside package, please verify if expense is IDR 0',

  'Pengeluaran Kerajinan dan produk seni (Rincian 30.a) wajib diisi (jika tidak ada pengeluaran, isikan 0)': 'Handicrafts & art products expense (Item 30.a) is required (fill 0 if none)',
  'Pengeluaran Kerajinan dan produk seni (Rincian 30.a) tidak boleh bernilai negatif': 'Handicrafts & art products expense (Item 30.a) cannot be negative',
  'Pengeluaran Kerajinan dan produk seni (Rincian 30.a) melebihi Rp 20.000.000 per orang, mohon pastikan kembali kebenaran datanya': 'Handicrafts & art products expense (Item 30.a) exceeds IDR 20,000,000 per person, please verify data accuracy',

  'Pengeluaran Makanan dan minuman khas (Rincian 30.b) wajib diisi (jika tidak ada pengeluaran, isikan 0)': 'Specialty food & beverage expense (Item 30.b) is required (fill 0 if none)',
  'Pengeluaran Makanan dan minuman khas (Rincian 30.b) tidak boleh bernilai negatif': 'Specialty food & beverage expense (Item 30.b) cannot be negative',
  'Pengeluaran Makanan dan minuman khas (Rincian 30.b) melebihi Rp 15.000.000 per orang, mohon pastikan kembali kebenaran datanya': 'Specialty food & beverage expense (Item 30.b) exceeds IDR 15,000,000 per person, please verify data accuracy',

  'Pengeluaran Pakaian, fesyen, dan tekstil (Rincian 30.c) wajib diisi (jika tidak ada pengeluaran, isikan 0)': 'Clothing, fashion & textile expense (Item 30.c) is required (fill 0 if none)',
  'Pengeluaran Pakaian, fesyen, dan tekstil (Rincian 30.c) tidak boleh bernilai negatif': 'Clothing, fashion & textile expense (Item 30.c) cannot be negative',
  'Pengeluaran Pakaian, fesyen, dan tekstil (Rincian 30.c) melebihi Rp 20.000.000 per orang, mohon pastikan kembali kebenaran datanya': 'Clothing, fashion & textile expense (Item 30.c) exceeds IDR 20,000,000 per person, please verify data accuracy',

  'Pengeluaran Produk kecantikan dan perawatan berbahan lokal (Rincian 30.d) wajib diisi (jika tidak ada pengeluaran, isikan 0)': 'Local beauty & skincare products expense (Item 30.d) is required (fill 0 if none)',
  'Pengeluaran Produk kecantikan dan perawatan berbahan lokal (Rincian 30.d) tidak boleh bernilai negatif': 'Local beauty & skincare products expense (Item 30.d) cannot be negative',
  'Pengeluaran Produk kecantikan dan perawatan berbahan lokal (Rincian 30.d) melebihi Rp 15.000.000 per orang, mohon pastikan kembali kebenaran datanya': 'Local beauty & skincare products expense (Item 30.d) exceeds IDR 15,000,000 per person, please verify data accuracy',

  'Pengeluaran Produk khas lainnya (Rincian 30.e) wajib diisi (jika tidak ada pengeluaran, isikan 0)': 'Other specialty souvenirs expense (Item 30.e) is required (fill 0 if none)',
  'Pengeluaran Produk khas lainnya (Rincian 30.e) tidak boleh bernilai negatif': 'Other specialty souvenirs expense (Item 30.e) cannot be negative',
  'Pengeluaran Produk khas lainnya (Rincian 30.e) melebihi Rp 15.000.000 per orang, mohon pastikan kembali kebenaran datanya': 'Other specialty souvenirs expense (Item 30.e) exceeds IDR 15,000,000 per person, please verify data accuracy',

  'Pengeluaran Belanja Tidak untuk Dijual Kembali (Rincian 31) wajib diisi (jika tidak ada pengeluaran, isikan 0)': 'Shopping expense (not for resale) (Item 31) is required (fill 0 if none)',
  'Pengeluaran Belanja Tidak untuk Dijual Kembali (Rincian 31) tidak boleh bernilai negatif': 'Shopping expense (not for resale) (Item 31) cannot be negative',
  'Pengeluaran Belanja Tidak untuk Dijual Kembali (Rincian 31) melebihi Rp 20.000.000 per orang, mohon pastikan kembali kebenaran datanya': 'Shopping expense (not for resale) (Item 31) exceeds IDR 20,000,000 per person, please verify data accuracy',

  'Pengeluaran Hiburan/Rekreasi (Rincian 32) wajib diisi (jika tidak ada pengeluaran, isikan 0)': 'Entertainment & recreation expense (Item 32) is required (fill 0 if none)',
  'Pengeluaran Hiburan/Rekreasi (Rincian 32) tidak boleh bernilai negatif': 'Entertainment & recreation expense (Item 32) cannot be negative',
  'Pengeluaran Hiburan/Rekreasi (Rincian 32) melebihi Rp 20.000.000 per orang, mohon pastikan kembali kebenaran datanya': 'Entertainment & recreation expense (Item 32) exceeds IDR 20,000,000 per person, please verify data accuracy',

  'Pengeluaran Olahraga (Rincian 33) wajib diisi (jika tidak ada pengeluaran, isikan 0)': 'Sports activities expense (Item 33) is required (fill 0 if none)',
  'Pengeluaran Olahraga (Rincian 33) tidak boleh bernilai negatif': 'Sports activities expense (Item 33) cannot be negative',
  'Pengeluaran Olahraga (Rincian 33) melebihi Rp 15.000.000 per orang, mohon pastikan kembali kebenaran datanya': 'Sports activities expense (Item 33) exceeds IDR 15,000,000 per person, please verify data accuracy',

  'Pengeluaran Kesehatan/Kecantikan (Rincian 34) wajib diisi (jika tidak ada pengeluaran, isikan 0)': 'Health & beauty treatment expense (Item 34) is required (fill 0 if none)',
  'Pengeluaran Kesehatan/Kecantikan (Rincian 34) tidak boleh bernilai negatif': 'Health & beauty treatment expense (Item 34) cannot be negative',
  'Pengeluaran Kesehatan/Kecantikan (Rincian 34) melebihi Rp 15.000.000 per orang, mohon pastikan kembali kebenaran datanya': 'Health & beauty treatment expense (Item 34) exceeds IDR 15,000,000 per person, please verify data accuracy',

  'Pengeluaran Pemandu Wisata/Tour Guide (Rincian 35) wajib diisi (jika tidak ada pengeluaran, isikan 0)': 'Tour guide expense (Item 35) is required (fill 0 if none)',
  'Pengeluaran Pemandu Wisata/Tour Guide (Rincian 35) tidak boleh bernilai negatif': 'Tour guide expense (Item 35) cannot be negative',
  'Pengeluaran Pemandu Wisata/Tour Guide (Rincian 35) melebihi Rp 10.000.000 per orang, mohon pastikan kembali kebenaran datanya': 'Tour guide expense (Item 35) exceeds IDR 10,000,000 per person, please verify data accuracy',
  'Paket wisata pada Rincian 17 sudah mencakup Pemandu Wisata, mohon pastikan apakah biaya Pemandu Wisata (Rincian 35) di luar paket benar > Rp 3.000.000': 'Tour package includes tour guide, please verify if tour guide expense (Item 35) outside package is > IDR 3,000,000',

  'Pengeluaran Biaya Lainnya (Rincian 36) wajib diisi (jika tidak ada pengeluaran, isikan 0)': 'Other travel expenses (Item 36) is required (fill 0 if none)',
  'Pengeluaran Biaya Lainnya (Rincian 36) tidak boleh bernilai negatif': 'Other travel expenses (Item 36) cannot be negative',
  'Pengeluaran Biaya Lainnya (Rincian 36) melebihi Rp 20.000.000 per orang, mohon pastikan kembali kebenaran datanya': 'Other travel expenses (Item 36) exceeds IDR 20,000,000 per person, please verify data accuracy',
  'Total Pengeluaran Selama Perjalanan bernilai Rp 0, mohon pastikan kembali apakah responden benar-benar tidak mengeluarkan biaya apapun selama perjalanan': 'Total travel expense is IDR 0, please verify if respondent incurred no expenses during the trip',

  // Bagian 4 Lanjutan: Pengeluaran Khusus Event Gandrung Sewu
  'Pengeluaran Akomodasi/Penginapan tambahan khusus event Gandrung Sewu (Rincian 37) wajib diisi untuk responden yang menambah lama tinggal (R.13 = 2)': 'Additional accommodation expense for event (Item 37) is required for extended stay (Item 13 = 2)',
  'Pengeluaran Akomodasi/Penginapan tambahan (Rincian 37) tidak boleh bernilai negatif': 'Additional accommodation expense (Item 37) cannot be negative',
  'Pengeluaran Akomodasi/Penginapan tambahan (Rincian 37) melebihi Rp 25.000.000 per orang, mohon pastikan kembali kebenaran datanya': 'Additional accommodation expense (Item 37) exceeds IDR 25,000,000 per person, please verify data accuracy',
  'Responden menambah hari tinggal (Rincian 13 kode 2) dan menggunakan akomodasi berbayar (Rincian 14 kode 1-5), mohon pastikan apakah biaya tambahan akomodasi (Rincian 37) benar Rp 0': 'Respondent extended stay (Item 13 code 2) with paid accommodation (Item 14 code 1-5), please verify if additional accommodation expense (Item 37) is IDR 0',

  'Pengeluaran Makanan/Minuman selama event Gandrung Sewu (Rincian 38) wajib diisi (jika tidak ada pengeluaran, isikan 0)': 'Food & beverage expense during event (Item 38) is required (fill 0 if none)',
  'Pengeluaran Makanan/Minuman selama event Gandrung Sewu (Rincian 38) tidak boleh bernilai negatif': 'Food & beverage expense during event (Item 38) cannot be negative',
  'Pengeluaran Makanan/Minuman selama event Gandrung Sewu (Rincian 38) melebihi Rp 10.000.000 per orang, mohon pastikan kembali kebenaran datanya': 'Food & beverage expense during event (Item 38) exceeds IDR 10,000,000 per person, please verify data accuracy',
  'Pengeluaran Makanan/Minuman selama event (Rincian 38) terisi Rp 0, mohon pastikan apakah responden benar-benar tidak mengeluarkan biaya konsumsi selama menghadiri event': 'Food & beverage expense during event (Item 38) is IDR 0, please verify if respondent had no consumption expense at event',

  'Pengeluaran Angkutan darat – kereta api/listrik (Rincian 39.a) wajib diisi sesuai moda angkutan yang dipilih pada Rincian 15 (jika tidak ada biaya khusus event, isikan 0)': 'Train/rail transport expense for event (Item 39.a) is required according to Item 15 (fill 0 if none)',
  'Pengeluaran Angkutan darat – kereta api/listrik (Rincian 39.a) tidak boleh bernilai negatif': 'Train/rail transport expense for event (Item 39.a) cannot be negative',
  'Pengeluaran Angkutan darat – kereta api/listrik (Rincian 39.a) melebihi Rp 10.000.000 per orang, mohon pastikan kembali kebenaran datanya': 'Train/rail transport expense for event (Item 39.a) exceeds IDR 10,000,000 per person, please verify data accuracy',

  'Pengeluaran Angkutan darat – umum/online (Rincian 39.b) wajib diisi sesuai moda angkutan yang dipilih pada Rincian 15 (jika tidak ada biaya khusus event, isikan 0)': 'Public/online transport expense for event (Item 39.b) is required according to Item 15 (fill 0 if none)',
  'Pengeluaran Angkutan darat – umum/online (Rincian 39.b) tidak boleh bernilai negatif': 'Public/online transport expense for event (Item 39.b) cannot be negative',
  'Pengeluaran Angkutan darat – umum/online (Rincian 39.b) melebihi Rp 10.000.000 per orang, mohon pastikan kembali kebenaran datanya': 'Public/online transport expense for event (Item 39.b) exceeds IDR 10,000,000 per person, please verify data accuracy',

  'Pengeluaran Angkutan darat – pribadi (BBM & tol) (Rincian 39.c) wajib diisi sesuai moda angkutan yang dipilih pada Rincian 15 (jika tidak ada biaya khusus event, isikan 0)': 'Private vehicle expense (fuel & toll) for event (Item 39.c) is required according to Item 15 (fill 0 if none)',
  'Pengeluaran Angkutan darat – pribadi (BBM & tol) (Rincian 39.c) tidak boleh bernilai negatif': 'Private vehicle expense (fuel & toll) for event (Item 39.c) cannot be negative',
  'Pengeluaran Angkutan darat – pribadi (BBM & tol) (Rincian 39.c) melebihi Rp 15.000.000 per orang, mohon pastikan kembali kebenaran datanya': 'Private vehicle expense (fuel & toll) for event (Item 39.c) exceeds IDR 15,000,000 per person, please verify data accuracy',

  'Pengeluaran Angkutan darat – sewa tanpa sopir (Rincian 39.d) wajib diisi sesuai moda angkutan yang dipilih pada Rincian 15 (jika tidak ada biaya khusus event, isikan 0)': 'Self-drive rental expense for event (Item 39.d) is required according to Item 15 (fill 0 if none)',
  'Pengeluaran Angkutan darat – sewa tanpa sopir (Rincian 39.d) tidak boleh bernilai negatif': 'Self-drive rental expense for event (Item 39.d) cannot be negative',
  'Pengeluaran Angkutan darat – sewa tanpa sopir (Rincian 39.d) melebihi Rp 15.000.000 per orang, mohon pastikan kembali kebenaran datanya': 'Self-drive rental expense for event (Item 39.d) exceeds IDR 15,000,000 per person, please verify data accuracy',

  'Pengeluaran Kerajinan dan produk seni di event (Rincian 40.a) wajib diisi (jika tidak ada pengeluaran, isikan 0)': 'Handicrafts & art products expense at event (Item 40.a) is required (fill 0 if none)',
  'Pengeluaran Kerajinan dan produk seni di event (Rincian 40.a) tidak boleh bernilai negatif': 'Handicrafts & art products expense at event (Item 40.a) cannot be negative',
  'Pengeluaran Kerajinan dan produk seni di event (Rincian 40.a) melebihi Rp 15.000.000 per orang, mohon pastikan kembali kebenaran datanya': 'Handicrafts & art products expense at event (Item 40.a) exceeds IDR 15,000,000 per person, please verify data accuracy',

  'Pengeluaran Makanan dan minuman khas di event (Rincian 40.b) wajib diisi (jika tidak ada pengeluaran, isikan 0)': 'Specialty food & beverage expense at event (Item 40.b) is required (fill 0 if none)',
  'Pengeluaran Makanan dan minuman khas di event (Rincian 40.b) tidak boleh bernilai negatif': 'Specialty food & beverage expense at event (Item 40.b) cannot be negative',
  'Pengeluaran Makanan dan minuman khas di event (Rincian 40.b) melebihi Rp 10.000.000 per orang, mohon pastikan kembali kebenaran datanya': 'Specialty food & beverage expense at event (Item 40.b) exceeds IDR 10,000,000 per person, please verify data accuracy',

  'Pengeluaran Pakaian, fesyen, tekstil di event (Rincian 40.c) wajib diisi (jika tidak ada pengeluaran, isikan 0)': 'Clothing, fashion & textile expense at event (Item 40.c) is required (fill 0 if none)',
  'Pengeluaran Pakaian, fesyen, tekstil di event (Rincian 40.c) tidak boleh bernilai negatif': 'Clothing, fashion & textile expense at event (Item 40.c) cannot be negative',
  'Pengeluaran Pakaian, fesyen, tekstil di event (Rincian 40.c) melebihi Rp 15.000.000 per orang, mohon pastikan kembali kebenaran datanya': 'Clothing, fashion & textile expense at event (Item 40.c) exceeds IDR 15,000,000 per person, please verify data accuracy',

  'Pengeluaran Produk kecantikan berbahan lokal di event (Rincian 40.d) wajib diisi (jika tidak ada pengeluaran, isikan 0)': 'Local beauty & skincare products expense at event (Item 40.d) is required (fill 0 if none)',
  'Pengeluaran Produk kecantikan berbahan lokal di event (Rincian 40.d) tidak boleh bernilai negatif': 'Local beauty & skincare products expense at event (Item 40.d) cannot be negative',
  'Pengeluaran Produk kecantikan berbahan lokal di event (Rincian 40.d) melebihi Rp 10.000.000 per orang, mohon pastikan kembali kebenaran datanya': 'Local beauty & skincare products expense at event (Item 40.d) exceeds IDR 10,000,000 per person, please verify data accuracy',

  'Pengeluaran Produk khas lainnya di event (Rincian 40.e) wajib diisi (jika tidak ada pengeluaran, isikan 0)': 'Other specialty souvenirs expense at event (Item 40.e) is required (fill 0 if none)',
  'Pengeluaran Produk khas lainnya di event (Rincian 40.e) tidak boleh bernilai negatif': 'Other specialty souvenirs expense at event (Item 40.e) cannot be negative',
  'Pengeluaran Produk khas lainnya di event (Rincian 40.e) melebihi Rp 10.000.000 per orang, mohon pastikan kembali kebenaran datanya': 'Other specialty souvenirs expense at event (Item 40.e) exceeds IDR 10,000,000 per person, please verify data accuracy',

  'Pengeluaran Belanja di event Gandrung Sewu (Rincian 41) wajib diisi (jika tidak ada pengeluaran, isikan 0)': 'Shopping expense at Gandrung Sewu event (Item 41) is required (fill 0 if none)',
  'Pengeluaran Belanja di event Gandrung Sewu (Rincian 41) tidak boleh bernilai negatif': 'Shopping expense at Gandrung Sewu event (Item 41) cannot be negative',
  'Pengeluaran Belanja di event Gandrung Sewu (Rincian 41) melebihi Rp 15.000.000 per orang, mohon pastikan kembali kebenaran datanya': 'Shopping expense at Gandrung Sewu event (Item 41) exceeds IDR 15,000,000 per person, please verify data accuracy',

  'Pengeluaran Tiket Masuk event Gandrung Sewu (Rincian 42) wajib diisi (jika tidak ada pengeluaran, isikan 0)': 'Admission ticket expense for Gandrung Sewu (Item 42) is required (fill 0 if none)',
  'Pengeluaran Tiket Masuk event Gandrung Sewu (Rincian 42) tidak boleh bernilai negatif': 'Admission ticket expense for Gandrung Sewu (Item 42) cannot be negative',
  'Pengeluaran Tiket Masuk event Gandrung Sewu (Rincian 42) melebihi Rp 10.000.000 per orang, mohon pastikan kembali kebenaran datanya': 'Admission ticket expense for Gandrung Sewu (Item 42) exceeds IDR 10,000,000 per person, please verify data accuracy',
  'Responden merupakan tamu undangan/pengisi acara/penari (Rincian 4), mohon pastikan apakah benar ada pembelian tiket masuk event Gandrung Sewu': 'Respondent is an invited guest/performer/dancer (Item 4), please verify if admission ticket was purchased for Gandrung Sewu',

  'Pengeluaran Pemandu Wisata/Tour Guide untuk event (Rincian 43) wajib diisi (jika tidak ada pengeluaran, isikan 0)': 'Tour guide expense for event (Item 43) is required (fill 0 if none)',
  'Pengeluaran Pemandu Wisata/Tour Guide untuk event (Rincian 43) tidak boleh bernilai negatif': 'Tour guide expense for event (Item 43) cannot be negative',
  'Pengeluaran Pemandu Wisata/Tour Guide untuk event (Rincian 43) melebihi Rp 10.000.000 per orang, mohon pastikan kembali kebenaran datanya': 'Tour guide expense for event (Item 43) exceeds IDR 10,000,000 per person, please verify data accuracy',

  'Pengeluaran Biaya Lainnya terkait event Gandrung Sewu (Rincian 44) wajib diisi (jika tidak ada pengeluaran, isikan 0)': 'Other event-related expenses (Item 44) is required (fill 0 if none)',
  'Pengeluaran Biaya Lainnya terkait event Gandrung Sewu (Rincian 44) tidak boleh bernilai negatif': 'Other event-related expenses (Item 44) cannot be negative',
  'Pengeluaran Biaya Lainnya terkait event Gandrung Sewu (Rincian 44) melebihi Rp 15.000.000 per orang, mohon pastikan kembali kebenaran datanya': 'Other event-related expenses (Item 44) exceeds IDR 15,000,000 per person, please verify data accuracy',
  'Total Pengeluaran Khusus Event Gandrung Sewu bernilai Rp 0, mohon pastikan kembali apakah responden benar-benar tidak mengeluarkan biaya apapun untuk event Gandrung Sewu': 'Total Gandrung Sewu event expense is IDR 0, please verify if respondent incurred no expenses for the event',

  // Bagian 5: Catatan
  'Catatan survei (Rincian 47) tidak boleh melebihi 2000 karakter': 'Survey notes (Item 47) cannot exceed 2000 characters'
};

function toMultiLangMessage(msg) {
  if (!msg) return msg;
  // Jika sudah berformat span multilanguage, return as is
  if (msg.includes('data-id=') && msg.includes('data-en=')) return msg;

  const en = translationMap[msg];
  if (en) {
    return `<span data-id="${msg}" data-en="${en}">${msg}</span>`;
  }
  // Fallback jika belum di map
  return `<span data-id="${msg}" data-en="${msg}">${msg}</span>`;
}

// 3. TERAPKAN KE SELURUH KOMPONEN DI TEMPLATE.JSON
let updatedCount = 0;
for (const s of (tmpl.components || []).flat()) {
  for (const c of (s.components || []).flat()) {
    const vals = c.validation || c.validations;
    if (Array.isArray(vals) && vals.length > 0) {
      vals.forEach(v => {
        const rawMsg = v.errorMessage || v.message;
        const newMsg = toMultiLangMessage(rawMsg);
        if (v.errorMessage !== undefined) v.errorMessage = newMsg;
        if (v.message !== undefined) v.message = newMsg;
        updatedCount++;
      });
      c.validation = vals;
      c.validations = vals;
    }
  }
}

// Simpan template.json
fs.writeFileSync(tmplPath, JSON.stringify(tmpl, null, 2), 'utf8');
console.log(`template.json berhasil diperbarui dengan ${updatedCount} validasi berformat multilanguage!`);

// 4. TERAPKAN KE VALIDATION.JSON
const testFunctions = [];
for (const s of (tmpl.components || []).flat()) {
  for (const c of (s.components || []).flat()) {
    const vals = c.validation || c.validations || [];
    if (vals.length > 0) {
      testFunctions.push({
        dataKey: c.dataKey,
        componentValidation: [c.dataKey],
        validations: vals.map(v => ({
          test: v.expression || v.test,
          message: toMultiLangMessage(v.errorMessage || v.message),
          type: v.type || 2
        }))
      });
    }
  }
}

const validationConfig = {
  description: 'Aturan Validasi Kuesioner Survei Kunjungan Gandrung Sewu 2026 (Blok I s.d. Blok V)',
  dataKey: tmpl.dataKey || 'survei_kunjungan_gandrung_sewu_2026',
  version: tmpl.validationVersion || '0.0.1',
  testFunctions
};

fs.writeFileSync(valPath, JSON.stringify(validationConfig, null, 2), 'utf8');
console.log(`validation.json berhasil diperbarui dengan ${testFunctions.length} testFunctions multilanguage!`);
