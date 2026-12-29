const fs = require('fs');
const path = require('path');
const { listSections, listComponents, saveQuestion, compileTemplate, fetchDevelopFile } = require('./core/api');

const TEMPLATE_ID = 'ca1eaacf-e770-40ea-97ed-c92f46b42af1';
const TEMPLATE_DIR = path.resolve(__dirname, '..', 'templates', TEMPLATE_ID);
const TEMPLATE_JSON = path.join(TEMPLATE_DIR, 'template.json');

const gandrungBannerCss = `
#set_nik_kk { display: none; }
.gandrung-banner {
  position: relative;
  overflow: hidden;
  isolation: isolate;
  background: linear-gradient(120deg, #751316, #b52227 65%, #d94332);
  border-radius: 8px;
  font-family: Arial, Helvetica, sans-serif;
  color: #ffffff;
  margin-bottom: 0.75rem;
}
.gandrung-banner-header {
  position: relative;
  z-index: 2;
  padding: 10px 14px 4px;
  display: flex;
  align-items: center;
  gap: 10px;
}
.gandrung-banner-badge {
  flex-shrink: 0;
  width: 26px;
  height: 26px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #fff0b4, #d9a83c);
  color: #79171b;
  border-radius: 5px;
  font-family: Georgia, serif;
  font-size: 15px;
  font-weight: bold;
  box-shadow: 0 2px 5px rgba(74, 8, 8, 0.4);
}
.gandrung-banner-info {
  min-width: 0;
}
.gandrung-banner-sub {
  font-size: 8.5px;
  letter-spacing: 1.2px;
  color: #ffdfa0;
  margin-bottom: 2px;
  text-transform: uppercase;
}
.gandrung-banner-title {
  font-size: clamp(12px, 2.2vw, 15px);
  font-weight: 700;
  line-height: 1.25;
  color: #ffffff;
}
.gandrung-banner-satin {
  display: block;
  width: 100%;
  height: 45px;
  margin-top: -2px;
}
.gandrung-banner-gold {
  height: 2px;
  background: linear-gradient(90deg, #9b702d, #ffe8a0, #d5a039, #fff0bb, #9b702d);
}
.blok-header {
  font-size: 13px;
  font-weight: 700;
  color: #ffffff;
  background: linear-gradient(135deg, #b91c1c 0%, #dc2626 100%);
  padding: 8px 12px;
  border-left: 8px solid #991b1b;
  border-radius: 5px;
  line-height: 1.25;
  text-align: center;
  box-shadow: 0 2px 5px rgba(185, 28, 28, 0.2);
  letter-spacing: 0.5px;
}
`;

function createBannerHtml(badge, subId, subEn, titleId, titleEn) {
  return `<div class="gandrung-banner">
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

      <linearGradient id="satinEdge" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffb9a1"/>
        <stop offset=".35" stop-color="#ff5a50"/>
        <stop offset="1" stop-color="#8e071b"/>
      </linearGradient>

      <filter id="clothShadow" x="-20%" y="-40%" width="140%" height="200%">
        <feGaussianBlur stdDeviation="4"/>
      </filter>

      <filter id="clothTexture">
        <feTurbulence type="fractalNoise" baseFrequency=".035 .22" numOctaves="2" seed="8" result="noise"/>
        <feColorMatrix in="noise" type="saturate" values="0" result="mono"/>
        <feComponentTransfer>
          <feFuncA type="table" tableValues="0 .13"/>
        </feComponentTransfer>
      </filter>
    </defs>

    <path d="M-40 27 C85 100 166 -7 294 38 S526 121 840 17 L840 65 C570 153 437 95 293 88 S91 141 -40 82 Z" fill="#36030d" opacity=".55" filter="url(#clothShadow)"/>
    <path d="M-40 10 C75 74 156 -14 286 25 S512 102 840 0 L840 43 C566 125 432 69 290 70 S91 117 -40 58 Z" fill="url(#satinMain)"/>
    <path d="M-40 10 C75 74 156 -14 286 25 S512 102 840 0 L840 12 C568 106 439 52 290 48 S88 91 -40 39 Z" fill="url(#satinFold)" opacity=".8"/>
    <path d="M-40 10 C75 74 156 -14 286 25 S512 102 840 0" fill="none" stroke="#ffc0a5" stroke-width="3.5" opacity=".9"/>
    <path d="M-30 36 C76 90 164 14 278 46 S514 111 830 24" fill="none" stroke="#670719" stroke-width="10" stroke-linecap="round" opacity=".5"/>
    <path d="M-30 30 C76 82 164 5 278 38 S514 103 830 15" fill="none" stroke="#ff8c77" stroke-width="2" opacity=".85"/>
    <path d="M-40 58 C91 117 164 42 290 70 S566 125 840 43 L840 64 C573 151 433 105 292 94 S87 139 -40 82 Z" fill="#9f0a20"/>
    <path d="M-40 82 C87 139 164 66 292 94 S573 151 840 64" fill="none" stroke="url(#satinEdge)" stroke-width="4"/>
    <rect x="0" y="0" width="800" height="155" filter="url(#clothTexture)" opacity=".2" pointer-events="none"/>
    <path d="M655 57 C681 68 701 82 713 105 L739 92 C722 73 701 57 682 45 Z" fill="#bf1228"/>
    <path d="M655 57 C681 68 701 82 713 105" fill="none" stroke="#ffad91" stroke-width="2"/>
    <path d="M682 45 C701 57 722 73 739 92" fill="none" stroke="#74091b" stroke-width="2"/>
  </svg>

  <div class="gandrung-banner-gold"></div>
</div>`;
}

const bannerConfigs = [
  { secKey: 'karakteriksti', headKey: 'bagian1_head', badge: 'I', subId: 'IDENTITAS RESPONDEN', subEn: 'RESPONDENT IDENTITY', titleId: 'BLOK I: IDENTITAS RESPONDEN', titleEn: 'BLOCK I: RESPONDENT IDENTITY' },
  { secKey: 'bagian2', headKey: 'bagian2_head', badge: 'II', subId: 'KARAKTERISTIK PERJALANAN', subEn: 'TRIP CHARACTERISTICS', titleId: 'BLOK II: KARAKTERISTIK PERJALANAN', titleEn: 'BLOCK II: TRIP CHARACTERISTICS' },
  { secKey: 'bagian3', headKey: 'bagian3_head', badge: 'III', subId: 'MOTIVASI DAN PENGALAMAN', subEn: 'MOTIVATION AND EXPERIENCE', titleId: 'BLOK III: MOTIVASI DAN PENGALAMAN', titleEn: 'BLOCK III: MOTIVATION AND EXPERIENCE' },
  { secKey: 'bagian4', headKey: 'bagian4_head', badge: 'IV', subId: 'PENGELUARAN SELAMA PERJALANAN', subEn: 'TRIP EXPENDITURES', titleId: 'BLOK IV: PENGELUARAN SELAMA PERJALANAN', titleEn: 'BLOCK IV: TRIP EXPENDITURES' },
  { secKey: 'bagian4_head2', headKey: 'pengeluaran_head2', badge: 'IV', subId: 'PENGELUARAN KHUSUS EVENT', subEn: 'EVENT-SPECIFIC EXPENDITURES', titleId: 'BLOK IV (LANJUTAN): PENGELUARAN KHUSUS EVENT', titleEn: 'BLOCK IV (CONTINUED): EVENT-SPECIFIC EXPENDITURES' },
  { secKey: 'bagian5', headKey: 'saran_head', badge: 'V', subId: 'SARAN DAN CATATAN', subEn: 'SUGGESTIONS AND NOTES', titleId: 'BLOK V: SARAN DAN CATATAN', titleEn: 'BLOCK V: SUGGESTIONS AND NOTES' }
];

async function main() {
  const t = JSON.parse(fs.readFileSync(TEMPLATE_JSON, 'utf8'));

  // 1. Backup
  const backupDir = path.join(TEMPLATE_DIR, 'backup');
  if (!fs.existsSync(backupDir)) fs.mkdirSync(backupDir, { recursive: true });
  const backupFile = path.join(backupDir, `template_pre_gandrung_banner_${new Date().toISOString().replace(/[:.]/g, '-')}.json`);
  fs.writeFileSync(backupFile, JSON.stringify(t, null, 2), 'utf8');
  console.log(`[Backup] Saved to ${backupFile}`);

  const sections = t.components[0];

  sections.forEach((sec) => {
    const comps = sec.components[0] || [];
    const cfg = bannerConfigs.find(c => c.secKey === sec.dataKey);

    // Update banner
    if (cfg) {
      const headComp = comps.find(c => c.dataKey === cfg.headKey);
      if (headComp) {
        headComp.label = createBannerHtml(cfg.badge, cfg.subId, cfg.subEn, cfg.titleId, cfg.titleEn);
        console.log(`[Banner] Updated ${headComp.dataKey} in ${sec.dataKey}`);
      }
    }

    // Update or append reusable banner CSS to section bottom CSS component
    const lastCssComp = [...comps].reverse().find(c =>
      (c.type === 3 || c.questionTypeId === 3) &&
      (c.dataKey.startsWith('css_') || c.dataKey.startsWith('sorot'))
    );

    if (lastCssComp) {
      if (lastCssComp.label.includes('.gandrung-banner')) {
        // Replace existing gandrung-banner block
        lastCssComp.label = lastCssComp.label.replace(
          /\/\* GANDRUNG_BANNER_START \*\/[\s\S]*?\/\* GANDRUNG_BANNER_END \*\/|#set_nik_kk[\s\S]*?\.blok-header\s*\{[\s\S]*?\}/,
          `/* GANDRUNG_BANNER_START */\n${gandrungBannerCss}\n/* GANDRUNG_BANNER_END */`
        );
        console.log(`[CSS] Replaced compact gandrung-banner styles in ${lastCssComp.dataKey} in ${sec.dataKey}`);
      } else {
        const injected = `/* GANDRUNG_BANNER_START */\n${gandrungBannerCss}\n/* GANDRUNG_BANNER_END */`;
        if (lastCssComp.label.includes('</style>')) {
          lastCssComp.label = lastCssComp.label.replace('</style>', `\n${injected}\n</style>`);
        } else {
          lastCssComp.label += `\n<style>\n${injected}\n</style>`;
        }
        console.log(`[CSS] Injected compact gandrung-banner styles into bottom component ${lastCssComp.dataKey} in ${sec.dataKey}`);
      }
    }
  });

  fs.writeFileSync(TEMPLATE_JSON, JSON.stringify(t, null, 2), 'utf8');
  console.log('[Template] Local template.json updated successfully.');
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
