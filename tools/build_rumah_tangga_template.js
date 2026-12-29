const fs = require('fs');
const path = require('path');

const TEMPLATE_ID = '02253659-12a6-4889-b66a-ac4e9c218d4d';
const targetDir = path.resolve(__dirname, `../templates/${TEMPLATE_ID}`);
const targetJson = path.join(targetDir, 'template.json');

function wrapSpan(idText, enText) {
  return `<span data-id="${idText}" data-en="${enText}">${idText}</span>`;
}

function qLabel(no, idText, enText) {
  return `<span class="q-main-label"><span class="q-num-main">${no}</span> <span data-id="${idText}" data-en="${enText}">${idText}</span></span>`;
}

function qSubLabel(no, idText, enText) {
  return `<span class="q-num">${no}</span> - <span data-id="${idText}" data-en="${enText}">${idText}</span>`;
}

function opt(val, idText, enText, open = false) {
  return {
    value: String(val),
    label: `<span data-id="(${val}) ${idText}" data-en="(${val}) ${enText}">(${val}) ${idText}</span>`,
    open: !!open,
    description: ''
  };
}

function optRaw(val, idText, enText, open = false) {
  return {
    value: String(val),
    label: `<span data-id="${idText}" data-en="${enText}">${idText}</span>`,
    open: !!open,
    description: ''
  };
}

const cssInnerHtml = (secKey) => ({
  label: `<style class="q-css">
.q-num { font-family: monospace; font-size: 0.85em; font-weight: 400; opacity: 0.85; }
div:has(> style.q-css) { display: none !important; }
.q-hint { display: block; font-size: 0.8em; font-weight: 500; color: #b45309; margin-top: 0.2rem; line-height: 1.35; }
html.dark .q-hint { color: #fbbf24; }
.q-hl { display: inline-block; background: #fee2e2; color: #991b1b; padding: 0.5px 5px; border-radius: 3px; font-weight: 700; border: 1px solid #fca5a5; letter-spacing: 0.015em; font-size: 0.9em; }
html.dark .q-hl { background: #7f1d1d; color: #fecdd3; border-color: #991b1b; }
.q-group-header { display: block; width: 100%; margin: 1.25rem 0 0.5rem 0; padding-top: 0.75rem; border-top: 2px solid #e2e8f0; box-sizing: border-box; }
html.dark .q-group-header { border-top-color: #334155; }
.q-group-header .q-group-desc { font-size: 0.8rem; font-weight: 500; color: #64748b; margin-top: 0.25rem; line-height: 1.4; }
html.dark .q-group-header .q-group-desc { color: #94a3b8; }
.q-subgroup-header { display: block; width: 100%; margin: 0.65rem 0 0.35rem 0; padding: 0.4rem 0.65rem; background: linear-gradient(90deg, #f8fafc 0%, #ffffff 100%); border-left: 3.5px solid #dc2626; border-radius: 0 4px 4px 0; box-sizing: border-box; }
html.dark .q-subgroup-header { background: linear-gradient(90deg, #18181b 0%, #111827 100%); border-left-color: #ef4444; }
.q-subgroup-header .q-subgroup-title { font-weight: 600; font-size: 0.85rem; color: #334155; line-height: 1.35; }
html.dark .q-subgroup-header .q-subgroup-title { color: #cbd5e1; }
.q-subgroup-header .q-num { font-family: monospace; font-weight: 700; color: #dc2626; margin-right: 0.35rem; }
html.dark .q-subgroup-header .q-num { color: #f87171; }
.q-group-end { display: block; width: 100%; height: 0; border: none; border-bottom: 2px solid #e2e8f0; margin: 0.85rem 0 1rem 0; box-sizing: border-box; }
html.dark .q-group-end { border-bottom-color: #334155; }
.gandrung-banner { position: relative; overflow: hidden; isolation: isolate; background: linear-gradient(120deg, #751316, #b52227 65%, #d94332); border-radius: 8px; font-family: Arial, Helvetica, sans-serif; color: #ffffff; margin-bottom: 0.75rem; }
.gandrung-banner-header { position: relative; z-index: 2; padding: 10px 14px 4px; display: flex; align-items: center; gap: 10px; }
.gandrung-banner-badge { flex-shrink: 0; width: 26px; height: 26px; display: flex; align-items: center; justify-content: center; background: linear-gradient(135deg, #fff0b4, #d9a83c); color: #79171b; border-radius: 5px; font-family: Georgia, serif; font-size: 15px; font-weight: bold; box-shadow: 0 2px 5px rgba(74, 8, 8, 0.4); }
.gandrung-banner-info { min-width: 0; }
.gandrung-banner-sub { font-size: 8.5px; letter-spacing: 1.2px; color: #ffdfa0; margin-bottom: 2px; text-transform: uppercase; }
.gandrung-banner-title { font-size: clamp(12px, 2.2vw, 15px); font-weight: 700; line-height: 1.25; color: #ffffff; }
.gandrung-banner-satin { display: block; width: 100%; height: 45px; margin-top: -2px; }
.gandrung-banner-gold { height: 2px; background: linear-gradient(90deg, #9b702d, #ffe8a0, #d5a039, #fff0bb, #9b702d); }
.blok-header { font-size: 12px; font-weight: 700; color: #ffffff; background: linear-gradient(135deg, #b91c1c 0%, #dc2626 100%); padding: 6px 12px; border-left: 6px solid #991b1b; border-radius: 5px; line-height: 1.25; text-align: center; box-shadow: 0 2px 5px rgba(185, 28, 28, 0.2); letter-spacing: 0.5px; margin: 0.75rem 0 0.4rem 0; }
.q-main-label, .q-group-header .q-group-title { display: flex !important; align-items: flex-start !important; gap: 0.5rem !important; font-size: 0.96rem !important; font-weight: 600 !important; color: #1e293b !important; line-height: 1.4 !important; flex-wrap: nowrap !important; }
html.dark .q-main-label, html.dark .q-group-header .q-group-title { color: #f1f5f9 !important; }
.q-group-header .q-group-title > span:last-child { flex: 1 !important; min-width: 0 !important; }
label:has(.q-main-label), div:has(> .q-main-label), .v-label:has(.q-main-label) { font-size: 0.96rem !important; font-weight: 600 !important; }
.q-num-main, .q-group-header .q-num { display: inline-flex !important; align-items: center !important; justify-content: center !important; min-width: 25px !important; height: 23px !important; padding: 0 6px !important; background: #fee2e2 !important; color: #991b1b !important; border: 1px solid #fca5a5 !important; border-radius: 4px !important; font-size: 0.825rem !important; font-weight: 600 !important; font-family: monospace !important; box-shadow: 0 1px 2px rgba(153, 27, 27, 0.08) !important; vertical-align: middle !important; margin-right: 0.35rem !important; flex-shrink: 0 !important; box-sizing: border-box !important; }
html.dark .q-num-main, html.dark .q-group-header .q-num { background: #7f1d1d !important; color: #fecdd3 !important; border-color: #991b1b !important; }
</style>`,
  type: 3,
  dataKey: `css_${secKey}`,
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
});

const gandrungBannerHtml = (badge, subId, subEn, titleId, titleEn, dataKey) => ({
  label: `<div class="gandrung-banner">
  <div class="gandrung-banner-header">
    <div class="gandrung-banner-badge">${badge}</div>
    <div class="gandrung-banner-info">
      <div class="gandrung-banner-sub"><span data-id="${subId}" data-en="${subEn}">${subId}</span></div>
      <div class="gandrung-banner-title"><span data-id="${titleId}" data-en="${titleEn}">${titleId}</span></div>
    </div>
  </div>
  <svg viewBox="0 0 800 155" preserveAspectRatio="none" class="gandrung-banner-satin" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="satinMain" x1="0" y1="0" x2="0.2" y2="1">
        <stop offset="0" stop-color="#ffb19a"/>
        <stop offset=".12" stop-color="#ff6657"/>
        <stop offset=".25" stop-color="#ef2835"/>
        <stop offset=".43" stop-color="#a90822"/>
        <stop offset=".57" stop-color="#d9162d"/>
        <stop offset=".72" stop-color="#790817"/>
        <stop offset=".87" stop-color="#c91c2c"/>
        <stop offset="1" stop-color="#ff8170"/>
      </linearGradient>
      <linearGradient id="satinFold" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#680617"/>
        <stop offset=".16" stop-color="#d51a2b"/>
        <stop offset=".25" stop-color="#ff9b82"/>
        <stop offset=".32" stop-color="#ef2936"/>
        <stop offset=".52" stop-color="#a30920"/>
        <stop offset=".7" stop-color="#f63a3c"/>
        <stop offset=".86" stop-color="#b00b22"/>
        <stop offset="1" stop-color="#ff8872"/>
      </linearGradient>
      <filter id="clothShadow" x="-20%" y="-40%" width="140%" height="200%">
        <feGaussianBlur stdDeviation="4"/>
      </filter>
    </defs>
    <path d="M-40 27 C85 100 166 -7 294 38 S526 121 840 17 L840 65 C570 153 437 95 293 88 S91 141 -40 82 Z" fill="#36030d" opacity=".55" filter="url(#clothShadow)"/>
    <path d="M-40 10 C75 74 156 -14 286 25 S512 102 840 0 L840 43 C566 125 432 69 290 70 S91 117 -40 58 Z" fill="url(#satinMain)"/>
  </svg>
  <div class="gandrung-banner-gold"></div>
</div>`,
  type: 3,
  dataKey: dataKey,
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
});

const subGroupDividerHtml = (num, titleId, titleEn, descId, descEn, dataKey) => ({
  label: `<div class="q-group-header">
  <div class="q-group-title">
    ${num ? `<span class="q-num">${num}</span>` : ''}
    <span>${wrapSpan(titleId, titleEn)}</span>
  </div>
  ${descId ? `<div class="q-group-desc">${wrapSpan(descId, descEn || descId)}</div>` : ''}
</div>`,
  type: 3,
  dataKey: dataKey,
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
});

// Daftar 25 Kecamatan Banyuwangi
const kecBanyuwangi = [
  { val: '3510010', name: 'Pesanggaran' },
  { val: '3510011', name: 'Siliragung' },
  { val: '3510020', name: 'Bangorejo' },
  { val: '3510030', name: 'Purwoharjo' },
  { val: '3510040', name: 'Tegaldlimo' },
  { val: '3510050', name: 'Muncar' },
  { val: '3510060', name: 'Cluring' },
  { val: '3510070', name: 'Gambiran' },
  { val: '3510071', name: 'Tegalsari' },
  { val: '3510080', name: 'Glenmore' },
  { val: '3510090', name: 'Kalibaru' },
  { val: '3510100', name: 'Genteng' },
  { val: '3510110', name: 'Srono' },
  { val: '3510120', name: 'Rogojampi' },
  { val: '3510121', name: 'Blimbingsari' },
  { val: '3510130', name: 'Kabat' },
  { val: '3510140', name: 'Singojuruh' },
  { val: '3510141', name: 'Sempu' },
  { val: '3510150', name: 'Songgon' },
  { val: '3510160', name: 'Glagah' },
  { val: '3510161', name: 'Licin' },
  { val: '3510170', name: 'Banyuwangi' },
  { val: '3510180', name: 'Giri' },
  { val: '3510190', name: 'Kalipuro' },
  { val: '3510200', name: 'Wongsorejo' }
];

// Helper validation creator
function valRequired(varName, idMsg, enMsg) {
  return [{
    expression: `!${varName}`,
    type: 2,
    errorMessage: wrapSpan(idMsg, enMsg)
  }];
}

function valMinMax(varName, min, max, idMsg, enMsg, type = 2) {
  return [{
    expression: `${varName} !== null && (${varName} < ${min} || ${varName} > ${max})`,
    type: type,
    errorMessage: wrapSpan(idMsg, enMsg)
  }];
}

// ----------------------------------------------------
// SEKSI 0: PENGANTAR
// ----------------------------------------------------
const secPengantar = {
  dataKey: 'pengantar',
  name: 'Pengantar',
  label: 'PENGANTAR',
  description: 'Pengantar Kuesioner Rumah Tangga Gandrung Sewu 2026',
  components: [
    {
      label: `<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <style>
        body { margin: 0; padding: 0; font-family: Arial, sans-serif; }
        .wrapper { margin: 0 auto; }
        .header-container { display: flex; justify-content: space-between; align-items: center; gap: 15px; }
        .col-left, .col-right { padding: 0 0px; display: flex; flex-direction: column; align-items: center; justify-content: center; }
        .col-center { flex: 1.5; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; }
        .img-side { height: 85px; width: auto; display: block; margin-bottom: 14px; }
        .img-center { width: 88px; height: auto; display: block; margin-bottom: 12px; }
        .badge-rahasia { display: inline-block; background: #000000; color: #ffffff; padding: 8px 16px; border-radius: 6px; font-size: 14px; line-height: 1; font-weight: 700; white-space: nowrap; }
        .title-text { font-size: 14px; font-weight: 700; line-height: 1.45; color: #000000; }
        @media (max-width: 600px) {
            .wrapper { padding: 16px 0 0 0; }
            .header-container { gap: 8px; }
            .img-side { height: 20px; margin-bottom: 4px; }
            .img-center { width: 50px; margin-bottom: 8px; }
            .title-text { font-size: 13px; line-height: 1.3; }
            .badge-rahasia { font-size: 10px; padding: 6px 10px; border-radius: 4px; }
        }
    </style>
</head>
<body>
    <div class="wrapper">
        <div class="header-container">
            <div class="col-left">
                <img src="https://upload.wikimedia.org/wikipedia/commons/2/28/Lambang_Badan_Pusat_Statistik_%28BPS%29_Indonesia.svg" alt="Logo BPS" decoding="async" class="img-side" style="width: 75px;margin-bottom: 10px" />
                <div class="badge-rahasia"><span data-id="RAHASIA" data-en="CONFIDENTIAL">RAHASIA</span></div>
            </div>
            <div class="col-center">
                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/National_emblem_of_Indonesia_Garuda_Pancasila.svg/500px-National_emblem_of_Indonesia_Garuda_Pancasila.svg.png" alt="Garuda Indonesia" decoding="async" class="img-center" />
                <div class="title-text">
                  <span data-id="REPUBLIK INDONESIA" data-en="REPUBLIC OF INDONESIA">REPUBLIK INDONESIA</span><br />
                  <span data-id="KUESIONER RUMAH TANGGA EVENT GANDRUNG SEWU 2026" data-en="2026 GANDRUNG SEWU HOUSEHOLD SURVEY QUESTIONNAIRE">KUESIONER RUMAH TANGGA EVENT GANDRUNG SEWU 2026</span><br />
                  <span style="font-size: 0.85em; font-weight: 500;" data-id="Dampak Sosial Ekonomi Event Gandrung Sewu terhadap Rumah Tangga di Sekitar Kawasan Pelaksanaan" data-en="Socio-Economic Impact of Gandrung Sewu Event on Households Around the Venue Area">Dampak Sosial Ekonomi Event Gandrung Sewu terhadap Rumah Tangga di Sekitar Kawasan Pelaksanaan</span>
                </div>
            </div>
            <div class="col-right">
                <img src="https://fasih.bps.go.id/assets/injourney/injourney.png" alt="Logo InJourney" decoding="async" class="img-side" />
            </div>
        </div>
    </div>
</body>
</html>`,
      type: 3,
      dataKey: 'judul_survei',
      required: false
    },
    {
      label: 'greetings',
      type: 4,
      dataKey: 'salam_pembuka',
      required: false
    },
    {
      label: `<style>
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
                <span id="txt_greeting_time" data-id="Selamat pagi/siang/sore/malam" data-en="Good morning/afternoon/evening">Selamat pagi/siang/sore/malam</span>, <span data-id="Bapak/Ibu" data-en="Sir/Madam">Bapak/Ibu</span>. <span data-id="Kami sedang melaksanakan Survei Dampak Sosial Ekonomi Event Gandrung Sewu 2026 terhadap Rumah Tangga di Sekitar Kawasan Pelaksanaan, hasil kolaborasi Badan Pusat Statistik (BPS), InJourney, dan Pemerintah Kabupaten Banyuwangi. Survei ini bertujuan untuk memperoleh data statistik guna menghitung dampak penyelenggaraan event Gandrung Sewu terhadap perekonomian dan kesejahteraan rumah tangga lokal." data-en="We are conducting the 2026 Gandrung Sewu Socio-Economic Household Impact Survey, a collaboration between BPS-Statistics Indonesia, InJourney, and Banyuwangi Regency Government. This survey aims to obtain statistical data to assess the impact of the Gandrung Sewu event on the local household economy and welfare.">Kami sedang melaksanakan Survei Dampak Sosial Ekonomi Event Gandrung Sewu 2026 terhadap Rumah Tangga di Sekitar Kawasan Pelaksanaan, hasil kolaborasi Badan Pusat Statistik (BPS), InJourney, dan Pemerintah Kabupaten Banyuwangi. Survei ini bertujuan untuk memperoleh data statistik guna menghitung dampak penyelenggaraan event Gandrung Sewu terhadap perekonomian dan kesejahteraan rumah tangga lokal.</span>
            </p>
            <img src="x" style="display:none;" onerror="(()=>{ try { const updateGreeting = () => { const h = new Date().getHours(); let idT = 'Selamat malam', enT = 'Good evening'; if (h >= 4 && h < 11) { idT = 'Selamat pagi'; enT = 'Good morning'; } else if (h >= 11 && h < 15) { idT = 'Selamat siang'; enT = 'Good afternoon'; } else if (h >= 15 && h < 18) { idT = 'Selamat sore'; enT = 'Good afternoon'; } const el = document.getElementById('txt_greeting_time'); if (el) { el.setAttribute('data-id', idT); el.setAttribute('data-en', enT); const checkIsEn = () => { if (window.me && window.me.config && window.me.config.locale) { return window.me.config.locale === 'en'; } if (window.localStorage) { const loc = localStorage.getItem('fasih_locale') || localStorage.getItem('locale') || localStorage.getItem('lang'); if (loc === 'en') return true; if (loc === 'id' || loc === 'in') return false; } const sample = document.querySelector('.badge-rahasia span[data-id][data-en]') || document.querySelector('[data-id][data-en]'); if (sample) { const enV = (sample.getAttribute('data-en') || '').trim(); const idV = (sample.getAttribute('data-id') || '').trim(); const cur = (sample.textContent || '').trim(); if (enV && idV && enV !== idV) { if (cur === enV) return true; if (cur === idV) return false; } } return false; }; const isEn = checkIsEn(); el.textContent = isEn ? enT : idT; } }; updateGreeting(); if (!window.__gandrungGreetingObserverAttached) { window.__gandrungGreetingObserverAttached = true; const obs = new MutationObserver(updateGreeting); obs.observe(document.body, { childList: true, subtree: true, characterData: true }); window.addEventListener('storage', updateGreeting); document.addEventListener('click', () => setTimeout(updateGreeting, 80)); } } catch(e) {} this.remove(); })()" />
            <br>
            <p style="text-align: justify;">
                <span data-id="Informasi yang Bapak/Ibu berikan akan dijaga kerahasiaannya dan digunakan semata-mata untuk kepentingan statistik. Hasil survei akan disajikan secara agregat tanpa mengungkapkan identitas individu maupun rumah tangga responden." data-en="The information you provide will be kept strictly confidential and used solely for statistical purposes. Survey results will be presented in aggregate form without disclosing the identity of individual respondents or households.">Informasi yang Bapak/Ibu berikan akan dijaga kerahasiaannya dan digunakan semata-mata untuk kepentingan statistik. Hasil survei akan disajikan secara agregat tanpa mengungkapkan identitas individu maupun rumah tangga responden.</span>
            </p>
            <br>
            <p style="text-align: justify;">
                <span data-id="Kami mohon kesediaan Bapak/Ibu untuk menjawab beberapa pertanyaan sesuai dengan kondisi yang sebenarnya. Terima kasih atas waktu, kerja sama, dan partisipasi Bapak/Ibu." data-en="We kindly ask for your willingness to answer several questions according to actual conditions. Thank you for your time, cooperation, and participation.">Kami mohon kesediaan Bapak/Ibu untuk menjawab beberapa pertanyaan sesuai dengan kondisi yang sebenarnya. Terima kasih atas waktu, kerja sama, dan partisipasi Bapak/Ibu.</span>
            </p>
            <div class="se-intro-hint">
                <svg style="width: 20px; height: 20px; flex-shrink: 0;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <circle cx="12" cy="12" r="10"></circle>
                    <line x1="12" y1="16" x2="12" y2="12"></line>
                    <line x1="12" y1="8" x2="12.01" y2="8"></line>
                </svg>
                <div>
                    <span data-id="Petunjuk: Silakan klik tombol " data-en="Instruction: Please click the ">Petunjuk: Silakan klik tombol </span><strong><span data-id="Berikutnya" data-en="Next">Berikutnya</span></strong><span data-id=" di bawah untuk melanjutkan ke pertanyaan BAGIAN A." data-en=" button below to proceed to SECTION A questions."> di bawah untuk melanjutkan ke pertanyaan BAGIAN A.</span>
                </div>
            </div>
        </div>
    </div>
</div>`,
      type: 3,
      dataKey: 'teks_pengantar',
      required: false
    },
    cssInnerHtml('pengantar')
  ]
};

// ----------------------------------------------------
// SEKSI 1: PENGENALAN TEMPAT (BLOK A)
// ----------------------------------------------------
const secPengenalanTempat = {
  dataKey: 'pengenalan_tempat',
  name: 'A. Pengenalan Tempat',
  label: 'A. PENGENALAN TEMPAT',
  description: 'Karakteristik Wilayah dan Lokasi Tempat Tinggal Rumah Tangga',
  components: [
    gandrungBannerHtml('A', 'PENGENALAN TEMPAT', 'IDENTIFICATION OF LOCATION', 'BAGIAN A: PENGENALAN TEMPAT', 'SECTION A: IDENTIFICATION OF LOCATION', 'header_pengenalan_tempat'),
    {
      label: qLabel('A1', 'Kecamatan', 'Sub-district / Kecamatan'),
      type: 27, // Select
      dataKey: 'kecamatan',
      required: true,
      options: kecBanyuwangi.map(k => optRaw(k.val, k.name, k.name)),
      validation: valRequired('kecamatan', 'Harap isikan kecamatan', 'Please select sub-district')
    },
    {
      label: qLabel('A2', 'Desa/Kelurahan', 'Village / Urban Village'),
      type: 25, // Text
      dataKey: 'desa_kelurahan',
      required: true,
      hint: wrapSpan('Tuliskan nama Desa/Kelurahan tempat tinggal', 'Enter the name of your village/urban village'),
      validation: valRequired('desa_kelurahan', 'Harap isikan desa/kelurahan', 'Please enter village/urban village')
    },
    {
      label: qLabel('A3', 'Seberapa dekat rumah dengan titik kegiatan/akses utama event?', 'How close is your house to the event venue or main access?'),
      type: 26, // Radio
      dataKey: 'jarak_lokasi_event',
      required: true,
      options: [
        opt('1', '< 500 meter', '< 500 meters'),
        opt('2', '500 m - 1 km', '500 m - 1 km'),
        opt('3', '> 1 - 3 km', '> 1 - 3 km'),
        opt('4', '> 3 km', '> 3 km')
      ],
      validation: valRequired('jarak_lokasi_event', 'Harap isikan jarak rumah dengan titik kegiatan/akses utama event', 'Please select proximity of house to event venue')
    },
    {
      label: qLabel('A4', 'Sudah berapa lama rumah tangga ini tinggal di lingkungan sekarang?', 'How long has this household lived in the current neighborhood?'),
      type: 26, // Radio
      dataKey: 'lama_tinggal',
      required: true,
      options: [
        opt('1', '< 1 tahun', '< 1 year'),
        opt('2', '1 - 3 tahun', '1 - 3 years'),
        opt('3', '4 - 10 tahun', '4 - 10 years'),
        opt('4', '> 10 tahun', '> 10 years')
      ],
      validation: valRequired('lama_tinggal', 'Harap isikan lama tinggal di lingkungan sekarang', 'Please select duration of residence in current neighborhood')
    },
    cssInnerHtml('pengenalan_tempat')
  ]
};

// ----------------------------------------------------
// SEKSI 2: PROFIL RUMAH TANGGA (BLOK B)
// ----------------------------------------------------
const secProfilRT = {
  dataKey: 'profil_rt',
  name: 'B. Profil Rumah Tangga',
  label: 'B. PROFIL RUMAH TANGGA',
  description: 'Profil Anggota Rumah Tangga dan Keterlibatan dalam Aktivitas Gandrung Sewu',
  components: [
    gandrungBannerHtml('B', 'PROFIL RUMAH TANGGA', 'HOUSEHOLD PROFILE', 'BAGIAN B: PROFIL RUMAH TANGGA', 'SECTION B: HOUSEHOLD PROFILE', 'header_profil_rt'),
    {
      label: qLabel('B1', 'Berapa jumlah anggota rumah tangga yang biasanya tinggal dan makan dari satu dapur? (orang)', 'How many household members usually live and eat from the same kitchen? (persons)'),
      type: 28, // Number
      dataKey: 'jumlah_art',
      required: true,
      hint: wrapSpan('Isikan jumlah orang (angka bulat minimal 1, tanpa titik/koma)', 'Enter number of persons (integer min 1, no decimal)'),
      validation: [
        ...valRequired('jumlah_art', 'Harap isikan jumlah anggota rumah tangga', 'Please enter number of household members'),
        {
          expression: 'jumlah_art !== null && jumlah_art < 1',
          type: 2,
          errorMessage: wrapSpan('Jumlah anggota rumah tangga minimal 1 orang', 'Number of household members must be at least 1 person')
        },
        {
          expression: 'jumlah_art !== null && jumlah_art > 30',
          type: 1, // Warning
          errorMessage: wrapSpan('Jumlah anggota rumah tangga melebihi 30 orang, mohon periksa kembali', 'Number of household members exceeds 30, please verify')
        }
      ]
    },
    subGroupDividerHtml('B2', 'Keterangan Anggota Rumah Tangga dan Keterlibatan dalam Aktivitas Gandrung Sewu', 'Household Member Details and Involvement in Gandrung Sewu Activities', 'Diisi untuk setiap anggota rumah tangga yang tinggal dan makan dari satu dapur', 'Filled for each household member residing together', 'divider_anggota_rt'),
    {
      label: qSubLabel('B2 (1)', 'No. Urut ART', 'Household Member No.'),
      type: 28,
      dataKey: 'no_urut_art',
      required: true,
      hint: wrapSpan('Nomor urut ART dimulai dari 1', 'Member sequential number starting from 1'),
      validation: valRequired('no_urut_art', 'Nomor urut ART belum terisi', 'Household member number is required')
    },
    {
      label: qSubLabel('B2 (2)', 'Nama Anggota Rumah Tangga', 'Household Member Name'),
      type: 25,
      dataKey: 'nama_art',
      required: true,
      hint: wrapSpan('Tuliskan nama lengkap ART', 'Enter full name of household member'),
      validation: valRequired('nama_art', 'Harap isikan nama anggota rumah tangga', 'Please enter household member name')
    },
    {
      label: qSubLabel('B2 (3)', 'Jenis Kelamin', 'Gender / Sex'),
      type: 26,
      dataKey: 'jenis_kelamin_art',
      required: true,
      options: [
        opt('1', 'Laki-laki', 'Male'),
        opt('2', 'Perempuan', 'Female')
      ],
      validation: valRequired('jenis_kelamin_art', 'Harap isikan jenis kelamin', 'Please select gender')
    },
    {
      label: qSubLabel('B2 (4)', 'Hubungan dengan Kepala Rumah Tangga', 'Relationship to Head of Household'),
      type: 27,
      dataKey: 'hubungan_krt',
      required: true,
      options: [
        opt('1', 'Kepala Rumah Tangga', 'Head of Household'),
        opt('2', 'Istri/suami', 'Spouse (Wife/Husband)'),
        opt('3', 'Anak', 'Child'),
        opt('4', 'Menantu', 'Son/Daughter-in-law'),
        opt('5', 'Cucu', 'Grandchild'),
        opt('6', 'Orang tua/mertua', 'Parent/Parent-in-law'),
        opt('7', 'Pembantu', 'Domestic Helper/Housekeeper'),
        opt('8', 'Lainnya', 'Other Relative/Non-relative')
      ],
      validation: valRequired('hubungan_krt', 'Harap isikan hubungan dengan kepala rumah tangga', 'Please select relationship to head of household')
    },
    {
      label: qSubLabel('B2 (5)', 'Umur (tahun)', 'Age (years)'),
      type: 28,
      dataKey: 'umur_art',
      required: true,
      hint: wrapSpan('Umur berdasarkan ulang tahun terakhir (0 - 120 tahun)', 'Age based on last birthday (0 - 120 years)'),
      validation: [
        ...valRequired('umur_art', 'Harap isikan umur', 'Please enter age'),
        {
          expression: 'umur_art !== null && (umur_art < 0 || umur_art > 120)',
          type: 2,
          errorMessage: wrapSpan('Umur harus berada pada rentang 0 hingga 120 tahun', 'Age must be between 0 and 120 years')
        }
      ]
    },
    {
      label: qSubLabel('B2 (6)', 'Pendidikan Tertinggi yang Ditamatkan', 'Highest Education Completed'),
      type: 27,
      dataKey: 'pendidikan_tertinggi',
      required: true,
      options: [
        opt('1', 'Tidak/belum sekolah', 'No formal schooling / Not yet in school'),
        opt('2', 'SD/sederajat', 'Primary school / Equivalent'),
        opt('3', 'SMP/sederajat', 'Junior high school / Equivalent'),
        opt('4', 'SMA/SMK/sederajat', 'Senior high school / Vocational / Equivalent'),
        opt('5', 'Diploma/S1', 'Diploma (D1-D4) / Bachelor (S1)'),
        opt('6', 'S2 atau lebih', 'Master (S2) / Doctorate (S3) or higher')
      ],
      validation: valRequired('pendidikan_tertinggi', 'Harap isikan pendidikan tertinggi yang ditamatkan', 'Please select highest education completed')
    },
    {
      label: qSubLabel('B2 (7)', 'Kegiatan/Pekerjaan Utama', 'Main Activity / Occupation'),
      type: 27,
      dataKey: 'pekerjaan_utama',
      required: true,
      options: [
        opt('1', 'Tidak bekerja/mengurus rumah tangga', 'Not working / Homemaker'),
        opt('2', 'Pelajar/mahasiswa', 'Student / College student'),
        opt('3', 'PNS/TNI/Polri', 'Civil servant / Military / Police'),
        opt('4', 'Pegawai swasta', 'Private company employee'),
        opt('5', 'Usaha sendiri/perdagangan', 'Self-employed / Trading / Business owner'),
        opt('6', 'Jasa/pariwisata', 'Services / Tourism sector'),
        opt('7', 'Pertanian/perikanan', 'Agriculture / Fisheries / Farming'),
        opt('8', 'Pekerja lepas/harian', 'Freelancer / Casual daily worker'),
        opt('9', 'Lainnya, sebutkan', 'Other, specify')
      ],
      validation: valRequired('pekerjaan_utama', 'Harap isikan kegiatan/pekerjaan utama', 'Please select main activity/occupation')
    },
    {
      label: qSubLabel('B2 (7.a)', 'Kegiatan/pekerjaan utama lainnya, sebutkan', 'Other main activity/occupation, specify'),
      type: 25,
      dataKey: 'pekerjaan_utama_lainnya',
      required: true,
      enableCondition: 'pekerjaan_utama == 9',
      validation: [{
        expression: 'pekerjaan_utama == 9 && !pekerjaan_utama_lainnya',
        type: 2,
        errorMessage: wrapSpan('Harap isi kegiatan/pekerjaan utama lainnya', 'Please specify other main activity/occupation')
      }]
    },
    {
      label: qSubLabel('B2 (8)', 'Keterlibatan dalam Aktivitas Gandrung Sewu', 'Involvement in Gandrung Sewu Activities'),
      type: 26,
      dataKey: 'keterlibatan_gandrung',
      required: true,
      options: [
        opt('1', 'Pekerja dalam naungan Gandrung Sewu', 'Worker officially under Gandrung Sewu organization'),
        opt('2', 'Pekerja di luar naungan Gandrung Sewu', 'Worker outside official Gandrung Sewu organization'),
        opt('3', 'Berusaha (Tenant/Pelaku Usaha)', 'Entrepreneur / Business operator / Tenant'),
        opt('4', 'Tidak terlibat', 'Not involved')
      ],
      hint: wrapSpan('Jika kode 1 atau 2, mengisi Blok D2. Jika kode 3, mengisi Blok D3.', 'If code 1 or 2, fills Section D2. If code 3, fills Section D3.'),
      validation: valRequired('keterlibatan_gandrung', 'Harap isikan keterlibatan dalam aktivitas Gandrung Sewu', 'Please select involvement in Gandrung Sewu activities')
    },
    {
      label: qSubLabel('B2 (9)', 'Periode Keterlibatan dalam Aktivitas Gandrung Sewu', 'Period of Involvement in Gandrung Sewu Activities'),
      type: 25,
      dataKey: 'periode_keterlibatan',
      required: true,
      enableCondition: 'keterlibatan_gandrung == 1 || keterlibatan_gandrung == 2 || keterlibatan_gandrung == 3',
      hint: wrapSpan('Contoh pengisian: 22-25 Oktober 2026', 'Example: 22-25 October 2026'),
      validation: [{
        expression: '(keterlibatan_gandrung == 1 || keterlibatan_gandrung == 2 || keterlibatan_gandrung == 3) && !periode_keterlibatan',
        type: 2,
        errorMessage: wrapSpan('Harap isikan periode keterlibatan dalam aktivitas Gandrung Sewu', 'Please enter period of involvement in Gandrung Sewu activities')
      }]
    },
    subGroupDividerHtml('B3-B4', 'Karakteristik Finansial dan Tempat Tinggal Rumah Tangga', 'Household Housing and Financial Characteristics', '', '', 'divider_karakteristik_rt'),
    {
      label: qLabel('B3', 'Status tempat tinggal', 'Housing tenure status'),
      type: 26,
      dataKey: 'status_tempat_tinggal',
      required: true,
      options: [
        opt('1', 'Milik sendiri', 'Owned'),
        opt('2', 'Sewa/kontrak', 'Rented / Leased'),
        opt('3', 'Bebas sewa', 'Rent-free (Occupied with permission)'),
        opt('4', 'Lainnya, sebutkan', 'Other, specify')
      ],
      validation: valRequired('status_tempat_tinggal', 'Harap isikan status tempat tinggal', 'Please select housing tenure status')
    },
    {
      label: qSubLabel('B3.a', 'Status tempat tinggal lainnya, sebutkan', 'Other housing tenure status, specify'),
      type: 25,
      dataKey: 'status_tinggal_lainnya',
      required: true,
      enableCondition: 'status_tempat_tinggal == 4',
      validation: [{
        expression: 'status_tempat_tinggal == 4 && !status_tinggal_lainnya',
        type: 2,
        errorMessage: wrapSpan('Harap isi status tempat tinggal lainnya', 'Please specify other housing tenure status')
      }]
    },
    {
      label: qLabel('B4', 'Rata-rata pendapatan rumah tangga per bulan ketika tidak ada event', 'Average monthly household income during normal (non-event) periods'),
      type: 26,
      dataKey: 'pendapatan_per_bulan',
      required: true,
      options: [
        opt('1', '< Rp1 juta', '< IDR 1 million'),
        opt('2', 'Rp1 - < 3 juta', 'IDR 1 - < 3 million'),
        opt('3', 'Rp3 - < 5 juta', 'IDR 3 - < 5 million'),
        opt('4', 'Rp5 - < 8 juta', 'IDR 5 - < 8 million'),
        opt('5', '>= Rp8 juta', '>= IDR 8 million')
      ],
      validation: valRequired('pendapatan_per_bulan', 'Harap isikan rata-rata pendapatan rumah tangga per bulan', 'Please select average monthly household income')
    },
    cssInnerHtml('profil_rt')
  ]
};

// ----------------------------------------------------
// SEKSI 3: KETERLIBATAN TERHADAP EVENT (BLOK C)
// ----------------------------------------------------
const secKeterlibatanEvent = {
  dataKey: 'keterlibatan_event',
  name: 'C. Keterlibatan terhadap Event',
  label: 'C. KETERLIBATAN TERHADAP EVENT',
  description: 'Partisipasi dan Persepsi Masyarakat terhadap Event Gandrung Sewu',
  components: [
    gandrungBannerHtml('C', 'KETERLIBATAN TERHADAP EVENT', 'EVENT INVOLVEMENT & PERCEPTION', 'BAGIAN C: KETERLIBATAN TERHADAP EVENT', 'SECTION C: INVOLVEMENT AND PERCEPTION TOWARDS EVENT', 'header_keterlibatan_event'),
    {
      label: qLabel('C1', 'Apakah Bapak/Ibu atau anggota rumah tangga lainnya mengetahui hal berikut tentang event Gandrung Sewu? (boleh lebih dari satu)', 'Do you or household members know the following about Gandrung Sewu? (multiple choice)'),
      type: 29, // Checkbox
      dataKey: 'mengetahui_event',
      required: true,
      options: [
        opt('1', 'Mengetahui bahwa Gandrung Sewu merupakan event budaya', 'Know that Gandrung Sewu is a cultural festival event'),
        opt('2', 'Mengetahui sudah berapa lama event dilaksanakan', 'Know how many years the event has been organized'),
        opt('3', 'Mengetahui jadwal pelaksanaan event setiap tahunnya', 'Know the annual event execution schedule'),
        opt('4', 'Mengetahui seberapa banyak penonton pada event Gandrung Sewu', 'Know how large the spectator crowd is at Gandrung Sewu')
      ],
      validation: valRequired('mengetahui_event', 'Harap isikan hal yang diketahui tentang event Gandrung Sewu', 'Please select awareness items regarding Gandrung Sewu')
    },
    {
      label: qLabel('C2', 'Dari mana Bapak/Ibu mengetahui adanya event Gandrung Sewu? (pilih semua yang sesuai)', 'Where did you find out about the Gandrung Sewu event? (select all that apply)'),
      type: 29,
      dataKey: 'sumber_informasi',
      required: true,
      options: [
        opt('1', 'Koran/Media cetak', 'Newspaper / Print media'),
        opt('2', 'Instagram/Media sosial', 'Instagram / Social media'),
        opt('3', 'WhatsApp/Grup WA', 'WhatsApp / Group chats'),
        opt('4', 'Baliho/spanduk/poster/banner jalan', 'Billboards / Banners / Street posters'),
        opt('5', 'Televisi/Radio', 'Television / Radio broadcasts'),
        opt('6', 'Teman/saudara/tetangga', 'Friends / Relatives / Neighbors')
      ],
      validation: valRequired('sumber_informasi', 'Harap isikan sumber informasi event Gandrung Sewu', 'Please select information sources about Gandrung Sewu')
    },
    {
      label: qLabel('C3', 'Dalam pelaksanaan event tahun ini, apakah Bapak/Ibu atau anggota rumah tangga: (pilih semua yang sesuai)', 'In this year\'s event execution, did you or household members: (select all that apply)'),
      type: 29,
      dataKey: 'bentuk_keterlibatan',
      required: true,
      options: [
        opt('1', 'Menonton/menghadiri langsung di lokasi', 'Watch / attend directly at the venue'),
        opt('2', 'Bekerja dalam kegiatan event (panitia, petugas, penari, kru)', 'Work for event activities (committee, staff, dancers, crew)'),
        opt('3', 'Berjualan/menyediakan jasa (makanan, minuman, cinderamata)', 'Sell goods or provide services (food, beverage, souvenirs)'),
        opt('4', 'Menyewakan kamar/tempat/peralatan/parkir', 'Rent out rooms, spaces, equipment, or parking'),
        opt('5', 'Menjadi relawan/membantu sukarela', 'Volunteer / provide unpaid community assistance'),
        opt('6', 'Tidak terlibat langsung sama sekali', 'Not directly involved at all')
      ],
      validation: valRequired('bentuk_keterlibatan', 'Harap isikan keterlibatan dalam pelaksanaan event tahun ini', 'Please select involvement in this year\'s event')
    },
    {
      label: qLabel('C4', 'Apakah Bapak/Ibu merasa bangga dengan adanya event Gandrung Sewu?', 'Are you proud of the existence of the Gandrung Sewu event?'),
      type: 26,
      dataKey: 'rasa_bangga',
      required: true,
      options: [
        opt('1', 'Iya / Bangga', 'Yes / Proud'),
        opt('2', 'Tidak / Kurang bangga', 'No / Not proud')
      ],
      validation: valRequired('rasa_bangga', 'Harap isikan jawaban C4', 'Please select response for item C4')
    },
    {
      label: qLabel('C5', 'Apakah Bapak/Ibu mengajak anggota rumah tangga untuk menonton event Gandrung Sewu?', 'Did you invite household members to watch the Gandrung Sewu event?'),
      type: 26,
      dataKey: 'mengajak_kerabat',
      required: true,
      options: [
        opt('1', 'Iya', 'Yes'),
        opt('2', 'Tidak', 'No')
      ],
      validation: valRequired('mengajak_kerabat', 'Harap isikan jawaban C5', 'Please select response for item C5')
    },
    {
      label: qLabel('C6', 'Apakah dengan adanya event Gandrung Sewu, dapat memperluas jaringan/networking dengan saudara/teman?', 'Does the Gandrung Sewu event help expand networking with relatives or friends?'),
      type: 26,
      dataKey: 'perluas_relasi',
      required: true,
      options: [
        opt('1', 'Iya', 'Yes'),
        opt('2', 'Tidak', 'No')
      ],
      validation: valRequired('perluas_relasi', 'Harap isikan jawaban C6', 'Please select response for item C6')
    },
    {
      label: qLabel('C7', 'Dibandingkan tahun lalu, jumlah penonton event Gandrung Sewu tahun ini:', 'Compared to last year, the number of spectators at Gandrung Sewu this year is:'),
      type: 26,
      dataKey: 'perbandingan_penonton',
      required: true,
      options: [
        opt('1', 'Turun banyak', 'Significantly lower'),
        opt('2', 'Turun sedikit', 'Slightly lower'),
        opt('3', 'Tidak berubah / relatif sama', 'Unchanged / Relatively the same'),
        opt('4', 'Naik sedikit', 'Slightly higher'),
        opt('5', 'Naik banyak', 'Significantly higher'),
        opt('6', 'Tidak berlaku/tidak tahu', 'Not applicable / Do not know')
      ],
      validation: valRequired('perbandingan_penonton', 'Harap isikan perbandingan jumlah penonton dengan tahun lalu', 'Please select comparison of spectator numbers')
    },
    {
      label: qLabel('C8', 'Dibandingkan tahun lalu, bagaimana pelaksanaan event Gandrung Sewu tahun ini:', 'Compared to last year, how was the execution and management of Gandrung Sewu this year:'),
      type: 26,
      dataKey: 'kualitas_pelaksanaan',
      required: true,
      options: [
        opt('1', 'Lebih buruk dibanding tahun lalu', 'Worse compared to last year'),
        opt('2', 'Sama dengan tahun lalu', 'Same as last year'),
        opt('3', 'Lebih baik dibanding tahun lalu', 'Better compared to last year'),
        opt('4', 'Tidak tahu / Tidak menyaksikan tahun lalu', 'Do not know / Did not witness last year')
      ],
      validation: valRequired('kualitas_pelaksanaan', 'Harap isikan perbandingan pelaksanaan event dengan tahun lalu', 'Please select comparison of event execution')
    },
    {
      label: qLabel('C9', 'Pelaksanaan event Gandrung Sewu tahun ini, apakah berdampak pada lingkungan sekitar: (pilih semua yang sesuai)', 'Did this year\'s Gandrung Sewu event cause impacts on the surrounding environment: (select all that apply)'),
      type: 29,
      dataKey: 'dampak_lingkungan',
      required: true,
      options: [
        opt('1', 'Kebersihan lingkungan (sampah meningkat)', 'Environmental cleanliness (increased litter/waste)'),
        opt('2', 'Polusi udara / debu', 'Air pollution / dust'),
        opt('3', 'Gangguan keamanan / ketertiban', 'Security / public order disturbances'),
        opt('4', 'Kemacetan / gangguan lalu lintas', 'Traffic congestion / road blockages'),
        opt('5', 'Bising / gangguan suara', 'Noise / sound disturbances'),
        opt('6', 'Tidak berdampak negatif sama sekali', 'No negative impact at all')
      ],
      validation: valRequired('dampak_lingkungan', 'Harap isikan dampak event terhadap lingkungan', 'Please select environmental impact items')
    },
    {
      label: qSubLabel('C9.a', 'Alasan tidak berdampak (misal: kebersihan terjaga, keamanan terjaga, parkir terkoordinir)', 'Reason why there was no impact (e.g. well-kept cleanliness, orderly security, organized parking)'),
      type: 25,
      dataKey: 'alasan_tidak_berdampak',
      required: true,
      enableCondition: 'Array.isArray(dampak_lingkungan) ? dampak_lingkungan.includes("6") : (String(dampak_lingkungan).includes("6"))',
      validation: [{
        expression: '(Array.isArray(dampak_lingkungan) ? dampak_lingkungan.includes("6") : String(dampak_lingkungan).includes("6")) && !alasan_tidak_berdampak',
        type: 2,
        errorMessage: wrapSpan('Harap sebutkan alasan tidak berdampak', 'Please specify reason for no negative impact')
      }]
    },
    {
      label: qLabel('C10', 'Menurut Bapak/Ibu, apa yang perlu diperbaiki/ditingkatkan untuk pelaksanaan event Gandrung Sewu tahun depan: (pilih semua yang sesuai)', 'In your opinion, what aspects need improvement for next year\'s Gandrung Sewu event: (select all that apply)'),
      type: 29,
      dataKey: 'usulan_perbaikan',
      required: true,
      options: [
        opt('1', 'Promosi / pemberitaan / pemberitahuan jadwal', 'Promotion / news coverage / earlier schedule notice'),
        opt('2', 'Jumlah akomodasi / fasilitas tempat menginap', 'Number of accommodations / lodging facilities'),
        opt('3', 'Tempat parkir dan rekayasa lalu lintas', 'Parking lots and traffic management'),
        opt('4', 'Jumlah petugas dan pos keamanan', 'Security personnel count and posts'),
        opt('5', 'Jumlah petugas kebersihan dan tempat sampah', 'Sanitation personnel count and trash bins')
      ],
      validation: valRequired('usulan_perbaikan', 'Harap isikan hal yang perlu diperbaiki/ditingkatkan', 'Please select aspects needing improvement')
    },
    cssInnerHtml('keterlibatan_event')
  ]
};

// ----------------------------------------------------
// SEKSI 4: DAMPAK EKONOMI RUMAH TANGGA (BLOK D)
// ----------------------------------------------------
const secDampakEkonomi = {
  dataKey: 'dampak_ekonomi',
  name: 'D. Dampak Ekonomi Rumah Tangga',
  label: 'D. DAMPAK EKONOMI RUMAH TANGGA',
  description: 'Pengaruh Ekonomi, Pendapatan Pekerja/Tenant, dan Pengeluaran Rumah Tangga',
  components: [
    gandrungBannerHtml('D', 'DAMPAK EKONOMI RUMAH TANGGA', 'HOUSEHOLD ECONOMIC IMPACT', 'BAGIAN D: DAMPAK EKONOMI RUMAH TANGGA', 'SECTION D: HOUSEHOLD ECONOMIC IMPACT', 'header_dampak_ekonomi'),
    {
      label: qLabel('D1', 'Apakah ada anggota rumah tangga yang memperoleh pekerjaan atau penghasilan tambahan terkait event?', 'Did any household member obtain employment or additional earnings related to the event?'),
      type: 26,
      dataKey: 'tambahan_pendapatan',
      required: true,
      options: [
        opt('1', 'Ya', 'Yes'),
        opt('2', 'Tidak', 'No'),
        opt('3', 'Tidak tahu', 'Do not know'),
        opt('4', 'Tidak sesuai (Tidak relevan/Tidak ada ART usia kerja)', 'Not applicable / Irrelevant')
      ],
      hint: wrapSpan('Jika pilihan bernilai 4 (Tidak sesuai), rincian D2 s.d. D5 akan dilompati langsung ke D6.', 'If option 4 (Not applicable) is selected, items D2 to D5 will be skipped directly to D6.'),
      validation: valRequired('tambahan_pendapatan', 'Harap isikan apakah ada anggota rumah tangga yang memperoleh pekerjaan/penghasilan tambahan terkait event', 'Please select response for item D1')
    },
    subGroupDividerHtml('D2', 'Keterangan ART yang Terlibat Sebagai Pekerja Aktivitas Gandrung Sewu', 'Details of Household Members Working in Gandrung Sewu Activities', 'Diisi jika ada ART yang bekerja pada event Gandrung Sewu (R13 = 1 atau 2 dan R27 bukan kode 4)', 'Filled if household members worked in Gandrung Sewu (R13 = 1 or 2 and R27 != 4)', 'divider_pekerja_event'),
    {
      label: qSubLabel('D2', 'No. Urut dan Nama ART yang terlibat sebagai pekerja', 'Sequential No. and Name of household member involved as worker'),
      type: 25,
      dataKey: 'nama_pekerja',
      required: true,
      enableCondition: 'tambahan_pendapatan != 4',
      hint: wrapSpan('Tuliskan Nomor Urut dan Nama ART sesuai Blok B2 yang bekerja (misal: "1 - Budi")', 'Enter Member No. and Name corresponding to Section B2 (e.g. "1 - Budi")'),
      validation: [{
        expression: 'tambahan_pendapatan != 4 && (keterlibatan_gandrung == 1 || keterlibatan_gandrung == 2) && !nama_pekerja',
        type: 2,
        errorMessage: wrapSpan('Harap pilih/isikan ART yang terlibat sebagai pekerja', 'Please specify household member involved as worker')
      }]
    },
    {
      label: qSubLabel('D2.1', 'Tempat/lokasi bekerja', 'Workplace / Location of work'),
      type: 25,
      dataKey: 'lokasi_bekerja',
      required: true,
      enableCondition: 'tambahan_pendapatan != 4 && !!nama_pekerja',
      hint: wrapSpan('Contoh: Pantai Marina Boom, Stadion Diponegoro, Rumah, dll.', 'Example: Marina Boom Beach, Diponegoro Stadium, Home, etc.'),
      validation: [{
        expression: 'tambahan_pendapatan != 4 && !!nama_pekerja && !lokasi_bekerja',
        type: 2,
        errorMessage: wrapSpan('Harap isikan tempat/lokasi bekerja', 'Please enter workplace/location of work')
      }]
    },
    {
      label: qSubLabel('D2.2', 'Jenis pekerjaan', 'Type of job / position'),
      type: 25,
      dataKey: 'jenis_pekerjaan',
      required: true,
      enableCondition: 'tambahan_pendapatan != 4 && !!nama_pekerja',
      hint: wrapSpan('Contoh: Penari, Penata Rias, Keamanan, Kru Panggung, Petugas Kebersihan', 'Example: Dancer, Makeup Artist, Security, Stage Crew, Sanitation Worker'),
      validation: [{
        expression: 'tambahan_pendapatan != 4 && !!nama_pekerja && !jenis_pekerjaan',
        type: 2,
        errorMessage: wrapSpan('Harap isikan jenis pekerjaan', 'Please enter type of job')
      }]
    },
    {
      label: qSubLabel('D2.3', 'Deskripsi pekerjaan yang dilakukan', 'Description of duties performed'),
      type: 25,
      dataKey: 'deskripsi_pekerjaan',
      required: true,
      enableCondition: 'tambahan_pendapatan != 4 && !!nama_pekerja',
      hint: wrapSpan('Jelaskan tugas utama yang dilakukan selama bertugas', 'Describe primary tasks performed during duty'),
      validation: [{
        expression: 'tambahan_pendapatan != 4 && !!nama_pekerja && !deskripsi_pekerjaan',
        type: 2,
        errorMessage: wrapSpan('Harap isikan deskripsi pekerjaan yang dilakukan', 'Please enter job description')
      }]
    },
    {
      label: qSubLabel('D2.4', 'Rata-rata jam kerja per hari (jam)', 'Average working hours per day (hours)'),
      type: 38, // Decimal
      dataKey: 'jam_kerja_harian',
      required: true,
      enableCondition: 'tambahan_pendapatan != 4 && !!nama_pekerja',
      hint: wrapSpan('Isikan angka jam kerja per hari (contoh: 8 atau 6.5)', 'Enter hours worked per day (e.g. 8 or 6.5)'),
      validation: [
        {
          expression: 'tambahan_pendapatan != 4 && !!nama_pekerja && !jam_kerja_harian',
          type: 2,
          errorMessage: wrapSpan('Harap isikan rata-rata jam kerja per hari', 'Please enter average working hours per day')
        },
        {
          expression: 'jam_kerja_harian !== null && (jam_kerja_harian <= 0 || jam_kerja_harian > 24)',
          type: 2,
          errorMessage: wrapSpan('Jam kerja per hari harus berada di antara 0 dan 24 jam', 'Daily working hours must be between 0 and 24 hours')
        }
      ]
    },
    {
      label: qSubLabel('D2.5', 'Apakah sebelum melakukan pekerjaan tersebut dilakukan pelatihan/training?', 'Was training provided before undertaking this work?'),
      type: 26,
      dataKey: 'ikut_pelatihan',
      required: true,
      enableCondition: 'tambahan_pendapatan != 4 && !!nama_pekerja',
      options: [
        opt('1', 'Ya', 'Yes'),
        opt('2', 'Tidak', 'No')
      ],
      validation: [{
        expression: 'tambahan_pendapatan != 4 && !!nama_pekerja && !ikut_pelatihan',
        type: 2,
        errorMessage: wrapSpan('Harap isikan apakah dilakukan training sebelum bekerja', 'Please specify whether training was received')
      }]
    },
    {
      label: qSubLabel('D2.5.a', 'Jika ya, sebutkan pelatihan/training yang dilakukan', 'If yes, specify training received'),
      type: 25,
      dataKey: 'nama_pelatihan',
      required: true,
      enableCondition: 'tambahan_pendapatan != 4 && !!nama_pekerja && ikut_pelatihan == 1',
      validation: [{
        expression: 'tambahan_pendapatan != 4 && !!nama_pekerja && ikut_pelatihan == 1 && !nama_pelatihan',
        type: 2,
        errorMessage: wrapSpan('Harap sebutkan training yang dilakukan', 'Please specify training received')
      }]
    },
    {
      label: qSubLabel('D2.6', 'Total upah/gaji selama keterlibatan event Gandrung Sewu (Rp)', 'Total wages/salary received for Gandrung Sewu involvement (IDR)'),
      type: 28, // Integer
      dataKey: 'upah_pekerja',
      required: true,
      enableCondition: 'tambahan_pendapatan != 4 && !!nama_pekerja',
      hint: wrapSpan('Isikan nominal rupiah tanpa titik/koma (contoh: 1500000)', 'Enter amount in IDR without dot/comma (e.g. 1500000)'),
      validation: [
        {
          expression: 'tambahan_pendapatan != 4 && !!nama_pekerja && !upah_pekerja',
          type: 2,
          errorMessage: wrapSpan('Harap isikan total upah/gaji selama keterlibatan Gandrung Sewu', 'Please enter total wages/salary for Gandrung Sewu')
        },
        {
          expression: 'upah_pekerja !== null && upah_pekerja < 0',
          type: 2,
          errorMessage: wrapSpan('Upah/gaji tidak boleh bernilai negatif', 'Wages/salary cannot be negative')
        }
      ]
    },
    {
      label: qSubLabel('D2.7', 'Jika sebelumnya melakukan pekerjaan rutin, berapa rata-rata upah/gaji dari pekerjaan rutin tersebut? (Rp/bulan)', 'If previously in regular routine job, what was average monthly earnings from it? (IDR/month)'),
      type: 28,
      dataKey: 'upah_ditinggalkan',
      required: false,
      enableCondition: 'tambahan_pendapatan != 4 && !!nama_pekerja',
      hint: wrapSpan('Opsional jika sebelumnya tidak bekerja/pelajar/IRT', 'Optional if previously non-working/student/homemaker'),
      validation: [{
        expression: 'tambahan_pendapatan != 4 && !!nama_pekerja && (pekerjaan_utama >= 3 && pekerjaan_utama <= 9) && !upah_ditinggalkan',
        type: 1, // Warning
        errorMessage: wrapSpan('Cek kembali isian. ART memiliki pekerjaan rutin, rata-rata upah/gaji pekerjaan rutin belum terisi', 'Verification notice: Member has routine job but routine wage is unfilled')
      }]
    },
    {
      label: qSubLabel('D2.8', 'Jika sebelumnya sudah bekerja, sebutkan alasan bekerja untuk event ini', 'If previously employed, state reason for taking up work for this event'),
      type: 25,
      dataKey: 'alasan_beralih_pekerjaan',
      required: false,
      enableCondition: 'tambahan_pendapatan != 4 && !!nama_pekerja',
      hint: wrapSpan('Contoh: Menambah penghasilan keluarga, hobi/melestarikan budaya, ajakan panitia', 'Example: Supplement family income, cultural preservation hobby, committee invitation'),
      validation: [{
        expression: 'tambahan_pendapatan != 4 && !!nama_pekerja && (pekerjaan_utama >= 3 && pekerjaan_utama <= 9) && !alasan_beralih_pekerjaan',
        type: 1, // Warning
        errorMessage: wrapSpan('Cek kembali isian. ART memiliki pekerjaan rutin, alasan pekerjaan saat ini belum terisi', 'Verification notice: Member has routine job but reason for event job is unfilled')
      }]
    },
    subGroupDividerHtml('D3', 'Keterangan ART yang Berusaha dalam Aktivitas Gandrung Sewu', 'Details of Household Members Operating Business in Gandrung Sewu', 'Diisi jika ada ART yang menjalankan usaha/jasa pada event Gandrung Sewu (R13 = 3 dan R27 bukan kode 4)', 'Filled if household members operated businesses during Gandrung Sewu (R13 = 3 and R27 != 4)', 'divider_usaha_event'),
    {
      label: qSubLabel('D3', 'No. Urut dan Nama ART yang berusaha', 'Sequential No. and Name of household member operating business'),
      type: 25,
      dataKey: 'nama_pengusaha',
      required: true,
      enableCondition: 'tambahan_pendapatan != 4',
      hint: wrapSpan('Tuliskan Nomor Urut dan Nama ART sesuai Blok B2 yang berusaha (misal: "1 - Budi")', 'Enter Member No. and Name corresponding to Section B2 (e.g. "1 - Budi")'),
      validation: [{
        expression: 'tambahan_pendapatan != 4 && keterlibatan_gandrung == 3 && !nama_pengusaha',
        type: 2,
        errorMessage: wrapSpan('Harap pilih/isikan ART yang berusaha', 'Please specify household member operating business')
      }]
    },
    {
      label: qSubLabel('D3.1', 'Lapangan usaha yang dijalankan selama event (pilih semua yang sesuai)', 'Line of business operated during event (select all that apply)'),
      type: 29, // Checkbox
      dataKey: 'lapangan_usaha',
      required: true,
      enableCondition: 'tambahan_pendapatan != 4 && !!nama_pengusaha',
      options: [
        opt('1', 'Menjual makanan/minuman', 'Selling food / beverages'),
        opt('2', 'Menjual souvenir/aksesoris/cinderamata', 'Selling souvenirs / handicrafts / accessories'),
        opt('3', 'Menyewakan tempat parkir kendaraan', 'Operating vehicle parking space rental'),
        opt('4', 'Menyewakan kendaraan (mobil/motor/sepeda)', 'Renting vehicles (cars / motorcycles / bikes)'),
        opt('5', 'Menyewakan rumah/kamar/homestay/kost', 'Renting houses / rooms / homestays / boarding'),
        opt('6', 'Menyewakan perlengkapan/tenda/sound/kursi', 'Renting equipment / tents / sound system / chairs'),
        opt('7', 'Jasa pemandu wisata/fotografi/hiburan/tata rias', 'Tour guide / photography / entertainment / makeup services'),
        opt('8', 'Lainnya, sebutkan', 'Other business lines, specify')
      ],
      validation: [{
        expression: 'tambahan_pendapatan != 4 && !!nama_pengusaha && !lapangan_usaha',
        type: 2,
        errorMessage: wrapSpan('Harap isikan lapangan usaha', 'Please select line of business')
      }]
    },
    {
      label: qSubLabel('D3.1.a', 'Menjual makanan/minuman berupa', 'Selling food/beverages: specify details'),
      type: 25,
      dataKey: 'usaha_makanan_minuman',
      required: true,
      enableCondition: 'tambahan_pendapatan != 4 && !!nama_pengusaha && (Array.isArray(lapangan_usaha) ? lapangan_usaha.includes("1") : String(lapangan_usaha).includes("1"))',
      hint: wrapSpan('Contoh: Nasi Tempong, Rujak Soto, Kopi Banyuwangi, Es Kelapa Muda', 'Example: Tempong Rice, Rujak Soto, Banyuwangi Coffee, Fresh Coconut'),
      validation: [{
        expression: 'tambahan_pendapatan != 4 && !!nama_pengusaha && (Array.isArray(lapangan_usaha) ? lapangan_usaha.includes("1") : String(lapangan_usaha).includes("1")) && !usaha_makanan_minuman',
        type: 2,
        errorMessage: wrapSpan('Harap isikan rincian lapangan usaha (menjual makanan/minuman berupa)', 'Please specify food/beverage items sold')
      }]
    },
    {
      label: qSubLabel('D3.1.b', 'Menjual souvenir/aksesoris berupa', 'Selling souvenirs/accessories: specify details'),
      type: 25,
      dataKey: 'usaha_souvenir',
      required: true,
      enableCondition: 'tambahan_pendapatan != 4 && !!nama_pengusaha && (Array.isArray(lapangan_usaha) ? lapangan_usaha.includes("2") : String(lapangan_usaha).includes("2"))',
      hint: wrapSpan('Contoh: Kaos Gandrung, Udeng Osing, Kipas Gandrung, Gantungan Kunci', 'Example: Gandrung T-shirt, Osing Headband, Gandrung Fan, Keychains'),
      validation: [{
        expression: 'tambahan_pendapatan != 4 && !!nama_pengusaha && (Array.isArray(lapangan_usaha) ? lapangan_usaha.includes("2") : String(lapangan_usaha).includes("2")) && !usaha_souvenir',
        type: 2,
        errorMessage: wrapSpan('Harap isikan rincian lapangan usaha (menjual souvenir/aksesoris berupa)', 'Please specify souvenir items sold')
      }]
    },
    {
      label: qSubLabel('D3.1.c', 'Menyewakan tempat parkir dengan luas (m2)', 'Operating parking space with area (m2)'),
      type: 28,
      dataKey: 'luas_tempat_parkir',
      required: true,
      enableCondition: 'tambahan_pendapatan != 4 && !!nama_pengusaha && (Array.isArray(lapangan_usaha) ? lapangan_usaha.includes("3") : String(lapangan_usaha).includes("3"))',
      hint: wrapSpan('Isikan perkiraan luas lahan parkir dalam meter persegi (m2)', 'Enter estimated parking lot area in square meters (m2)'),
      validation: [{
        expression: 'tambahan_pendapatan != 4 && !!nama_pengusaha && (Array.isArray(lapangan_usaha) ? lapangan_usaha.includes("3") : String(lapangan_usaha).includes("3")) && !luas_tempat_parkir',
        type: 2,
        errorMessage: wrapSpan('Harap isikan rincian lapangan usaha (menyewakan tempat parkir dengan luas (m2))', 'Please enter parking area in m2')
      }]
    },
    {
      label: qSubLabel('D3.1.d', 'Menyewakan kendaraan (jumlah unit)', 'Renting vehicles (number of units)'),
      type: 28,
      dataKey: 'jumlah_sewa_kendaraan',
      required: true,
      enableCondition: 'tambahan_pendapatan != 4 && !!nama_pengusaha && (Array.isArray(lapangan_usaha) ? lapangan_usaha.includes("4") : String(lapangan_usaha).includes("4"))',
      hint: wrapSpan('Isikan total unit kendaraan yang disewakan', 'Enter total number of vehicles rented out'),
      validation: [{
        expression: 'tambahan_pendapatan != 4 && !!nama_pengusaha && (Array.isArray(lapangan_usaha) ? lapangan_usaha.includes("4") : String(lapangan_usaha).includes("4")) && !jumlah_sewa_kendaraan',
        type: 2,
        errorMessage: wrapSpan('Harap isikan rincian lapangan usaha (menyewakan kendaraan (jumlah unit))', 'Please enter number of vehicles rented out')
      }]
    },
    {
      label: qSubLabel('D3.1.e', 'Menyewakan rumah/kamar (jumlah)', 'Renting house/rooms (quantity)'),
      type: 28,
      dataKey: 'jumlah_sewa_kamar',
      required: true,
      enableCondition: 'tambahan_pendapatan != 4 && !!nama_pengusaha && (Array.isArray(lapangan_usaha) ? lapangan_usaha.includes("5") : String(lapangan_usaha).includes("5"))',
      hint: wrapSpan('Isikan jumlah unit rumah atau kamar yang disewakan', 'Enter number of house units or rooms rented out'),
      validation: [{
        expression: 'tambahan_pendapatan != 4 && !!nama_pengusaha && (Array.isArray(lapangan_usaha) ? lapangan_usaha.includes("5") : String(lapangan_usaha).includes("5")) && !jumlah_sewa_kamar',
        type: 2,
        errorMessage: wrapSpan('Harap isikan rincian lapangan usaha (menyewakan rumah/kamar (jumlah))', 'Please enter quantity of houses/rooms rented out')
      }]
    },
    {
      label: qSubLabel('D3.1.e_sat', 'Satuan jumlah sewa rumah/kamar', 'Rental unit measurement (house unit or room)'),
      type: 26,
      dataKey: 'satuan_sewa_kamar',
      required: true,
      enableCondition: 'tambahan_pendapatan != 4 && !!nama_pengusaha && (Array.isArray(lapangan_usaha) ? lapangan_usaha.includes("5") : String(lapangan_usaha).includes("5"))',
      options: [
        opt('1', 'Unit rumah', 'Entire house unit'),
        opt('2', 'Kamar', 'Single room')
      ],
      validation: [{
        expression: 'tambahan_pendapatan != 4 && !!nama_pengusaha && (Array.isArray(lapangan_usaha) ? lapangan_usaha.includes("5") : String(lapangan_usaha).includes("5")) && !satuan_sewa_kamar',
        type: 2,
        errorMessage: wrapSpan('Harap isikan satuan jumlah sewa (unit rumah atau kamar)', 'Please select rental unit measurement')
      }]
    },
    {
      label: qSubLabel('D3.1.f', 'Menyewakan perlengkapan berupa', 'Renting equipment: specify details'),
      type: 25,
      dataKey: 'sewa_perlengkapan',
      required: true,
      enableCondition: 'tambahan_pendapatan != 4 && !!nama_pengusaha && (Array.isArray(lapangan_usaha) ? lapangan_usaha.includes("6") : String(lapangan_usaha).includes("6"))',
      hint: wrapSpan('Contoh: Tenda, Kursi, Meja, Sound System, Generator genset', 'Example: Tents, Chairs, Tables, Sound System, Generator'),
      validation: [{
        expression: 'tambahan_pendapatan != 4 && !!nama_pengusaha && (Array.isArray(lapangan_usaha) ? lapangan_usaha.includes("6") : String(lapangan_usaha).includes("6")) && !sewa_perlengkapan',
        type: 2,
        errorMessage: wrapSpan('Harap isikan rincian lapangan usaha (menyewakan perlengkapan berupa)', 'Please specify equipment rented out')
      }]
    },
    {
      label: qSubLabel('D3.1.g', 'Jasa pemandu/foto/hiburan berupa', 'Guide/photo/entertainment services: specify details'),
      type: 25,
      dataKey: 'jasa_wisata_hiburan',
      required: true,
      enableCondition: 'tambahan_pendapatan != 4 && !!nama_pengusaha && (Array.isArray(lapangan_usaha) ? lapangan_usaha.includes("7") : String(lapangan_usaha).includes("7"))',
      hint: wrapSpan('Contoh: Fotografer keliling, Tour guide lokal, Sanggar tari, Rias busana', 'Example: Itinerant Photographer, Local Guide, Dance Studio, Costume Makeup'),
      validation: [{
        expression: 'tambahan_pendapatan != 4 && !!nama_pengusaha && (Array.isArray(lapangan_usaha) ? lapangan_usaha.includes("7") : String(lapangan_usaha).includes("7")) && !jasa_wisata_hiburan',
        type: 2,
        errorMessage: wrapSpan('Harap isikan rincian lapangan usaha (jasa pemandu/foto/hiburan berupa)', 'Please specify service details provided')
      }]
    },
    {
      label: qSubLabel('D3.1.h', 'Lapangan usaha lainnya, sebutkan', 'Other line of business, specify'),
      type: 25,
      dataKey: 'lapangan_usaha_lainnya',
      required: true,
      enableCondition: 'tambahan_pendapatan != 4 && !!nama_pengusaha && (Array.isArray(lapangan_usaha) ? lapangan_usaha.includes("8") : String(lapangan_usaha).includes("8"))',
      validation: [{
        expression: 'tambahan_pendapatan != 4 && !!nama_pengusaha && (Array.isArray(lapangan_usaha) ? lapangan_usaha.includes("8") : String(lapangan_usaha).includes("8")) && !lapangan_usaha_lainnya',
        type: 2,
        errorMessage: wrapSpan('Harap isikan rincian lapangan usaha (lapangan usaha lainnya, sebutkan)', 'Please specify other line of business')
      }]
    },
    {
      label: qSubLabel('D3.2', 'Lokasi/tempat usaha', 'Business location / venue'),
      type: 25,
      dataKey: 'lokasi_usaha',
      required: true,
      enableCondition: 'tambahan_pendapatan != 4 && !!nama_pengusaha',
      hint: wrapSpan('Contoh: Stand/Tenant Pantai Marina Boom, Halaman Rumah, Pinggir Jalan Utama', 'Example: Marina Boom Beach Booth, Home Yard, Main Street Side'),
      validation: [{
        expression: 'tambahan_pendapatan != 4 && !!nama_pengusaha && !lokasi_usaha',
        type: 2,
        errorMessage: wrapSpan('Harap isikan lokasi/tempat usaha', 'Please enter business location/venue')
      }]
    },
    {
      label: qSubLabel('D3.3', 'Waktu buka dan tutup usaha', 'Business operating hours (opening - closing)'),
      type: 25,
      dataKey: 'jam_operasional_usaha',
      required: true,
      enableCondition: 'tambahan_pendapatan != 4 && !!nama_pengusaha',
      hint: wrapSpan('Contoh penulisan: 08.00 - 22.00', 'Example format: 08.00 - 22.00'),
      validation: [{
        expression: 'tambahan_pendapatan != 4 && !!nama_pengusaha && !jam_operasional_usaha',
        type: 2,
        errorMessage: wrapSpan('Harap isikan waktu buka dan tutup usaha', 'Please enter business operating hours')
      }]
    },
    {
      label: qSubLabel('D3.4', 'Periode tanggal kegiatan tersebut dilakukan', 'Date period during which business was conducted'),
      type: 25,
      dataKey: 'periode_kegiatan_usaha',
      required: true,
      enableCondition: 'tambahan_pendapatan != 4 && !!nama_pengusaha',
      hint: wrapSpan('Contoh penulisan: 22-25 Oktober 2026', 'Example format: 22-25 October 2026'),
      validation: [{
        expression: 'tambahan_pendapatan != 4 && !!nama_pengusaha && !periode_kegiatan_usaha',
        type: 2,
        errorMessage: wrapSpan('Harap isikan periode tanggal kegiatan usaha', 'Please enter dates of business activity')
      }]
    },
    {
      label: qSubLabel('D3.5', 'Berapa pendapatan/omzet usaha selama pelaksanaan Gandrung Sewu? (Rp)', 'Total business revenue/turnover during Gandrung Sewu (IDR)'),
      type: 28,
      dataKey: 'omzet_usaha_event',
      required: true,
      enableCondition: 'tambahan_pendapatan != 4 && !!nama_pengusaha',
      hint: wrapSpan('Isikan omzet kotor dalam rupiah tanpa titik/koma (contoh: 5000000)', 'Enter gross turnover in IDR without dot/comma (e.g. 5000000)'),
      validation: [
        {
          expression: 'tambahan_pendapatan != 4 && !!nama_pengusaha && !omzet_usaha_event',
          type: 2,
          errorMessage: wrapSpan('Harap isikan berapa pendapatan/omzet usaha selama pelaksanaan Gandrung Sewu? (Rp)', 'Please enter business revenue/turnover during Gandrung Sewu')
        },
        {
          expression: 'omzet_usaha_event !== null && omzet_usaha_event < 0',
          type: 2,
          errorMessage: wrapSpan('Pendapatan/omzet tidak boleh bernilai negatif', 'Turnover cannot be negative')
        }
      ]
    },
    {
      label: qSubLabel('D3.6', 'Berapa pengeluaran usaha selama pelaksanaan Gandrung Sewu? (Rp)', 'Total business operating expenses during Gandrung Sewu (IDR)'),
      type: 28,
      dataKey: 'pengeluaran_usaha_event',
      required: true,
      enableCondition: 'tambahan_pendapatan != 4 && !!nama_pengusaha',
      hint: wrapSpan('Isikan modal/biaya operasional (bahan baku, sewa stand, upah pekerja)', 'Enter operating expenses (materials, booth rent, worker wages)'),
      validation: [
        {
          expression: 'tambahan_pendapatan != 4 && !!nama_pengusaha && !pengeluaran_usaha_event',
          type: 2,
          errorMessage: wrapSpan('Harap isikan berapa pengeluaran usaha selama pelaksanaan Gandrung Sewu? (Rp)', 'Please enter business expenses during Gandrung Sewu')
        },
        {
          expression: 'pengeluaran_usaha_event !== null && pengeluaran_usaha_event < 0',
          type: 2,
          errorMessage: wrapSpan('Pengeluaran tidak boleh bernilai negatif', 'Expenses cannot be negative')
        }
      ]
    },
    {
      label: qSubLabel('D3.7', 'Jika sebelumnya melakukan pekerjaan rutin, berapa rata-rata upah/gaji dari pekerjaan rutin tersebut? (Rp/bulan)', 'If previously in regular routine job, what was average monthly earnings? (IDR/month)'),
      type: 28,
      dataKey: 'omzet_ditinggalkan',
      required: false,
      enableCondition: 'tambahan_pendapatan != 4 && !!nama_pengusaha',
      hint: wrapSpan('Opsional jika sebelumnya tidak bekerja/pelajar/IRT', 'Optional if previously non-working/student/homemaker'),
      validation: [{
        expression: 'tambahan_pendapatan != 4 && !!nama_pengusaha && (pekerjaan_utama >= 3 && pekerjaan_utama <= 9) && !omzet_ditinggalkan',
        type: 1, // Warning
        errorMessage: wrapSpan('Cek kembali isian. ART memiliki pekerjaan rutin, rata-rata upah/gaji pekerjaan rutin belum terisi', 'Verification notice: Member has routine job but routine earnings is unfilled')
      }]
    },
    {
      label: qSubLabel('D3.8', 'Jika sebelumnya sudah bekerja, sebutkan alasan berusaha untuk event ini', 'If previously employed, state reason for doing business for this event'),
      type: 25,
      dataKey: 'alasan_beralih_usaha',
      required: false,
      enableCondition: 'tambahan_pendapatan != 4 && !!nama_pengusaha',
      hint: wrapSpan('Contoh: Melihat peluang keramaian pengunjung, memanfaatkan tempat strategis', 'Example: High visitor crowd opportunity, leveraging prime location'),
      validation: [{
        expression: 'tambahan_pendapatan != 4 && !!nama_pengusaha && (pekerjaan_utama >= 3 && pekerjaan_utama <= 9) && !alasan_beralih_usaha',
        type: 1, // Warning
        errorMessage: wrapSpan('Cek kembali isian. ART memiliki pekerjaan rutin, alasan pekerjaan saat ini belum terisi', 'Verification notice: Member has routine job but reason for event business is unfilled')
      }]
    },
    {
      label: qSubLabel('D3.9a', 'Berapa jumlah pekerja saat ini? (orang)', 'How many workers/staff are currently employed in this business? (persons)'),
      type: 28,
      dataKey: 'jumlah_pekerja_saat_ini',
      required: true,
      enableCondition: 'tambahan_pendapatan != 4 && !!nama_pengusaha',
      hint: wrapSpan('Termasuk pemilik/pengelola dan pekerja keluarga (minimal 1)', 'Including owner/operator and family helpers (min 1)'),
      validation: [
        {
          expression: 'tambahan_pendapatan != 4 && !!nama_pengusaha && !jumlah_pekerja_saat_ini',
          type: 2,
          errorMessage: wrapSpan('Harap isikan berapa jumlah pekerja saat ini?', 'Please enter current number of workers')
        },
        {
          expression: 'jumlah_pekerja_saat_ini !== null && jumlah_pekerja_saat_ini < 1',
          type: 2,
          errorMessage: wrapSpan('Jumlah pekerja minimal 1 orang', 'Number of workers must be at least 1 person')
        }
      ]
    },
    {
      label: qSubLabel('D3.9b', 'Apakah ada penambahan pekerja selama event Gandrung Sewu?', 'Were additional temporary workers hired specifically for Gandrung Sewu?'),
      type: 26,
      dataKey: 'penambahan_pekerja',
      required: true,
      enableCondition: 'tambahan_pendapatan != 4 && !!nama_pengusaha',
      options: [
        opt('1', 'Ya', 'Yes'),
        opt('2', 'Tidak', 'No')
      ],
      validation: [{
        expression: 'tambahan_pendapatan != 4 && !!nama_pengusaha && !penambahan_pekerja',
        type: 2,
        errorMessage: wrapSpan('Harap isikan apakah ada penambahan pekerja selama event Gandrung Sewu', 'Please specify whether additional workers were hired')
      }]
    },
    {
      label: qSubLabel('D3.9b_jml', 'Jika ada, berapa jumlah pekerja tambahannya? (orang)', 'If yes, how many additional workers were hired? (persons)'),
      type: 28,
      dataKey: 'jumlah_pekerja_tambahan',
      required: true,
      enableCondition: 'tambahan_pendapatan != 4 && !!nama_pengusaha && penambahan_pekerja == 1',
      validation: [
        {
          expression: 'tambahan_pendapatan != 4 && !!nama_pengusaha && penambahan_pekerja == 1 && !jumlah_pekerja_tambahan',
          type: 2,
          errorMessage: wrapSpan('Harap isikan jumlah penambahan pekerja', 'Please enter number of additional workers hired')
        },
        {
          expression: 'jumlah_pekerja_tambahan !== null && jumlah_pekerja_tambahan < 1',
          type: 2,
          errorMessage: wrapSpan('Jumlah pekerja tambahan minimal 1 orang', 'Additional workers must be at least 1 person')
        }
      ]
    },
    subGroupDividerHtml('D4-D10', 'Dampak Ekonomi dan Perubahan Biaya Rumah Tangga', 'Household Economic Impacts, Prices, and Additional Living Costs', '', '', 'divider_dampak_biaya'),
    {
      label: qLabel('D4', 'Dibandingkan hari/periode biasa, omzet atau pendapatan usaha rumah tangga saat event:', 'Compared to regular days/periods, household business revenue or earnings during the event:'),
      type: 26,
      dataKey: 'perbandingan_omzet',
      required: true,
      enableCondition: 'tambahan_pendapatan != 4',
      options: [
        opt('1', 'Turun banyak', 'Significantly lower'),
        opt('2', 'Turun sedikit', 'Slightly lower'),
        opt('3', 'Tidak berubah / sama saja', 'Unchanged / Roughly the same'),
        opt('4', 'Naik sedikit', 'Slightly higher'),
        opt('5', 'Naik banyak', 'Significantly higher'),
        opt('6', 'Tidak tahu / Tidak dapat memperkirakan', 'Do not know / Cannot estimate')
      ],
      validation: [{
        expression: 'tambahan_pendapatan != 4 && !perbandingan_omzet',
        type: 2,
        errorMessage: wrapSpan('Harap isikan perbandingan omzet/pendapatan usaha saat event', 'Please select comparison of turnover/earnings during event')
      }]
    },
    {
      label: qLabel('D5', 'Apakah rumah tangga mengeluarkan biaya tambahan karena event? (misalnya transportasi, parkir, konsumsi, keamanan, atau penyesuaian aktivitas)', 'Did the household incur additional expenses due to the event? (e.g. transport, parking, food, security, or activity adjustments)'),
      type: 26,
      dataKey: 'biaya_tambahan',
      required: true,
      enableCondition: 'tambahan_pendapatan != 4',
      options: [
        opt('1', 'Tidak ada biaya tambahan', 'No additional expenses incurred'),
        opt('2', 'Ada biaya tambahan', 'Yes, incurred additional expenses'),
        opt('3', 'Tidak tahu', 'Do not know')
      ],
      validation: [{
        expression: 'tambahan_pendapatan != 4 && !biaya_tambahan',
        type: 2,
        errorMessage: wrapSpan('Harap isikan apakah rumah tangga mengeluarkan biaya tambahan karena event', 'Please specify whether additional expenses were incurred')
      }]
    },
    {
      label: qSubLabel('D5.a', 'Perkiraan biaya tambahan yang dikeluarkan (Rp)', 'Estimated additional expenses incurred (IDR)'),
      type: 28,
      dataKey: 'nilai_biaya_tambahan',
      required: true,
      enableCondition: 'tambahan_pendapatan != 4 && biaya_tambahan == 2',
      hint: wrapSpan('Isikan total perkiraan rupiah pengeluaran tambahan', 'Enter estimated additional expenditure in IDR'),
      validation: [
        {
          expression: 'tambahan_pendapatan != 4 && biaya_tambahan == 2 && !nilai_biaya_tambahan',
          type: 2,
          errorMessage: wrapSpan('Harap isikan perkiraan biaya tambahan', 'Please enter estimated additional expenses')
        },
        {
          expression: 'nilai_biaya_tambahan !== null && nilai_biaya_tambahan < 0',
          type: 2,
          errorMessage: wrapSpan('Biaya tambahan tidak boleh bernilai negatif', 'Additional expenses cannot be negative')
        }
      ]
    },
    {
      label: qLabel('D6', 'Apakah event Gandrung Sewu mendorong rumah tangga mencoba atau mengembangkan usaha baru?', 'Did the Gandrung Sewu event encourage the household to attempt or develop a new business?'),
      type: 26,
      dataKey: 'dorongan_usaha_baru',
      required: true,
      options: [
        opt('1', 'Ya, sudah berjalan', 'Yes, already operating'),
        opt('2', 'Ya, masih rencana', 'Yes, still in planning stage'),
        opt('3', 'Tidak', 'No'),
        opt('4', 'Tidak tahu', 'Do not know')
      ],
      validation: valRequired('dorongan_usaha_baru', 'Harap isikan apakah event mendorong rumah tangga mencoba/mengembangkan usaha baru', 'Please select whether event encouraged new business venture')
    },
    {
      label: qSubLabel('D6.a', 'Alasan (usaha baru)', 'Reason (new business venture)'),
      type: 25,
      dataKey: 'alasan_usaha_baru',
      required: true,
      enableCondition: 'dorongan_usaha_baru == 1 || dorongan_usaha_baru == 2 || dorongan_usaha_baru == 3',
      hint: wrapSpan('Jelaskan alasan mengapa mencoba/merencanakan usaha baru atau mengapa tidak', 'Explain reasons for pursuing/planning a new venture or why not'),
      validation: [{
        expression: '(dorongan_usaha_baru == 1 || dorongan_usaha_baru == 2 || dorongan_usaha_baru == 3) && !alasan_usaha_baru',
        type: 2,
        errorMessage: wrapSpan('Harap sebutkan alasan', 'Please enter reason')
      }]
    },
    {
      label: qLabel('D7', 'Apakah harga barang/jasa yang biasa dibeli rumah tangga berubah saat event?', 'Did prices of goods/services usually purchased by the household change during the event?'),
      type: 26,
      dataKey: 'kenaikan_harga_barang',
      required: true,
      options: [
        opt('1', 'Tidak berubah / relatif stabil', 'Unchanged / Relatively stable'),
        opt('2', 'Naik sedikit', 'Increased slightly'),
        opt('3', 'Naik banyak', 'Increased significantly'),
        opt('4', 'Turun', 'Decreased'),
        opt('5', 'Tidak tahu', 'Do not know')
      ],
      hint: wrapSpan('Jika pilihan bernilai 1, 4, atau 5, rincian D8 dilompati langsung ke D10.', 'If option 1, 4, or 5 is selected, item D8 is skipped directly to D10.'),
      validation: valRequired('kenaikan_harga_barang', 'Harap isikan apakah harga barang/jasa yang biasa dibeli berubah saat event', 'Please specify price changes of goods/services during event')
    },
    {
      label: qSubLabel('D8.a', 'Jika harga naik, barang/jasa apa yang paling terasa kenaikannya?', 'If prices increased, which goods or services experienced the most noticeable rise?'),
      type: 25,
      dataKey: 'komoditas_kenaikan_harga',
      required: true,
      enableCondition: 'kenaikan_harga_barang == 2 || kenaikan_harga_barang == 3',
      hint: wrapSpan('Contoh: Makanan/minuman siap saji, Tarif parkir, Transportasi ojek/taksi, Air mineral', 'Example: Prepared food, Parking fees, Taxi/ojek fares, Bottled water'),
      validation: [{
        expression: '(kenaikan_harga_barang == 2 || kenaikan_harga_barang == 3) && !komoditas_kenaikan_harga',
        type: 2,
        errorMessage: wrapSpan('Harap isikan barang/jasa yang harganya paling terasa naik', 'Please specify goods/services with noticeable price rise')
      }]
    },
    {
      label: qSubLabel('D8.b', 'Perkiraan tambahan pengeluaran akibat kenaikan harga (Rp)', 'Estimated additional expenditure due to price increases (IDR)'),
      type: 28,
      dataKey: 'tambahan_pengeluaran_harga',
      required: true,
      enableCondition: 'kenaikan_harga_barang == 2 || kenaikan_harga_barang == 3',
      hint: wrapSpan('Isikan nominal rupiah perkiraan kenaikan biaya hidup', 'Enter estimated amount in IDR of increased cost'),
      validation: [
        {
          expression: '(kenaikan_harga_barang == 2 || kenaikan_harga_barang == 3) && !tambahan_pengeluaran_harga',
          type: 2,
          errorMessage: wrapSpan('Harap isikan perkiraan tambahan pengeluaran', 'Please enter estimated additional expenditure')
        },
        {
          expression: 'tambahan_pengeluaran_harga !== null && tambahan_pengeluaran_harga < 0',
          type: 2,
          errorMessage: wrapSpan('Tambahan pengeluaran tidak boleh bernilai negatif', 'Additional expenditure cannot be negative')
        }
      ]
    },
    {
      label: qSubLabel('D8.c', 'Satuan perkiraan tambahan pengeluaran', 'Measurement period for additional expenditure'),
      type: 26,
      dataKey: 'satuan_tambahan_pengeluaran',
      required: true,
      enableCondition: 'kenaikan_harga_barang == 2 || kenaikan_harga_barang == 3',
      options: [
        opt('1', 'Per hari', 'Per day'),
        opt('2', 'Per periode (selama event berlangsung)', 'Per event period (entire duration)')
      ],
      validation: [{
        expression: '(kenaikan_harga_barang == 2 || kenaikan_harga_barang == 3) && !satuan_tambahan_pengeluaran',
        type: 2,
        errorMessage: wrapSpan('Harap isikan satuan perkiraan tambahan pengeluaran (per hari/per periode)', 'Please select expenditure period unit')
      }]
    },
    {
      label: qLabel('D10', 'Secara keseluruhan, dampak ekonomi Gandrung Sewu bagi rumah tangga Bapak/Ibu:', 'Overall, how would you evaluate the economic impact of Gandrung Sewu on your household:'),
      type: 26,
      dataKey: 'dampak_ekonomi_keseluruhan',
      required: true,
      options: [
        opt('1', 'Sangat negatif', 'Very negative'),
        opt('2', 'Cenderung negatif', 'Somewhat negative'),
        opt('3', 'Tidak ada dampak', 'No impact / Neutral'),
        opt('4', 'Cenderung positif', 'Somewhat positive'),
        opt('5', 'Sangat positif', 'Very positive'),
        opt('6', 'Belum bisa menilai / Tidak tahu', 'Cannot evaluate yet / Do not know')
      ],
      validation: valRequired('dampak_ekonomi_keseluruhan', 'Harap isikan dampak ekonomi Gandrung Sewu bagi rumah tangga', 'Please select overall economic impact')
    },
    {
      label: qSubLabel('D10.a', 'Dan sebutkan alasannya!', 'And specify the reasons!'),
      type: 25,
      dataKey: 'alasan_dampak_ekonomi',
      required: true,
      hint: wrapSpan('Jelaskan pertimbangan mengapa menilai dampak tersebut', 'Explain reasons behind your overall impact evaluation'),
      validation: valRequired('alasan_dampak_ekonomi', 'Harap sebutkan alasan', 'Please enter reason')
    },
    cssInnerHtml('dampak_ekonomi')
  ]
};

// ----------------------------------------------------
// SEKSI 5: CATATAN
// ----------------------------------------------------
const secCatatan = {
  dataKey: 'catatan_seksi',
  name: 'Catatan',
  label: 'CATATAN',
  description: 'Catatan Petugas Pencacah dan Penjelasan Lapangan',
  components: [
    gandrungBannerHtml('E', 'CATATAN PETUGAS', 'ENUMERATOR NOTES', 'CATATAN ENUMERATOR / PENGAWAS', 'ENUMERATOR / SUPERVISOR NOTES', 'header_catatan'),
    {
      label: `<span class="q-main-label"><span class="q-num-main">C</span> <span data-id="Catatan Khusus Petugas Pencacah Lapangan / Pemeriksa" data-en="Special Field Enumerator / Supervisor Notes">Catatan Khusus Petugas Pencacah Lapangan / Pemeriksa</span></span>`,
      type: 30, // TextArea
      dataKey: 'catatan_petugas',
      required: false,
      hint: wrapSpan('Catat hal-hal khusus atau anomali terkait kondisi rumah tangga responden jika ada', 'Note any unusual circumstances or anomalies regarding respondent household')
    },
    cssInnerHtml('catatan_seksi')
  ]
};

const fullTemplate = {
  templateId: TEMPLATE_ID,
  title: 'KUESIONER RUMAH TANGGA EVENT GANDRUNG SEWU 2026',
  description: 'Dampak Sosial Ekonomi Event Gandrung Sewu terhadap Rumah Tangga di Sekitar Kawasan Pelaksanaan',
  components: [
    secPengantar,
    secPengenalanTempat,
    secProfilRT,
    secKeterlibatanEvent,
    secDampakEkonomi,
    secCatatan
  ]
};

fs.mkdirSync(targetDir, { recursive: true });
fs.writeFileSync(targetJson, JSON.stringify(fullTemplate, null, 2), 'utf8');

console.log('Template berhasil dibuat di:', targetJson);
console.log('Total seksi:', fullTemplate.components.length);
fullTemplate.components.forEach((s, idx) => {
  console.log(`[${idx}] Seksi: ${s.dataKey} (${s.name}) - ${s.components.length} komponen`);
});
