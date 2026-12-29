const fs = require('fs');
const path = require('path');
const keyMap = require('./verify_datakeys_map');
const {
  listSections,
  listComponents,
  getComponentDetail,
  saveQuestion,
  moveSectionPosition,
  compileTemplate,
  getDevelopFile
} = require('./core/api');

const TEMPLATE_ID = '02253659-12a6-4889-b66a-ac4e9c218d4d';

// Urutkan key dari yang terpanjang ke terpendek agar sub-string tidak tertukar
const sortedOldKeys = Object.keys(keyMap)
  .filter(k => k !== keyMap[k])
  .sort((a, b) => b.length - a.length);

function replaceKeysInCode(content) {
  let updated = content;
  for (const oldKey of sortedOldKeys) {
    const newKey = keyMap[oldKey];
    // Ganti dataKey: 'oldKey' atau dataKey: "oldKey"
    const dkRegex = new RegExp(`dataKey:\\s*(['"])${oldKey}\\1`, 'g');
    updated = updated.replace(dkRegex, `dataKey: '$1'`.replace('$1', newKey));

    // Ganti referensi dalam ekspresi/kondisi dengan word-boundary
    const wordRegex = new RegExp(`\\b${oldKey}\\b`, 'g');
    updated = updated.replace(wordRegex, newKey);
  }
  return updated;
}

// 1. Update tools/build_rumah_tangga_template.js
console.log('1. Memperbarui tools/build_rumah_tangga_template.js...');
const builderPath = path.join(__dirname, 'build_rumah_tangga_template.js');
let builderSrc = fs.readFileSync(builderPath, 'utf8');
builderSrc = replaceKeysInCode(builderSrc);
fs.writeFileSync(builderPath, builderSrc, 'utf8');
console.log('   Selesai memperbarui build_rumah_tangga_template.js');

// 2. Update tools/sync_all_rt_validations.js
console.log('2. Memperbarui tools/sync_all_rt_validations.js...');
const valSyncPath = path.join(__dirname, 'sync_all_rt_validations.js');
let valSyncSrc = fs.readFileSync(valSyncPath, 'utf8');
valSyncSrc = replaceKeysInCode(valSyncSrc);
fs.writeFileSync(valSyncPath, valSyncSrc, 'utf8');
console.log('   Selesai memperbarui sync_all_rt_validations.js');

// 3. Jalankan build template lokal
console.log('3. Meregenerasi templates/' + TEMPLATE_ID + '/template.json...');
require('./build_rumah_tangga_template.js');

console.log('Selesai tahap 1-3. Menyiapkan sinkronisasi server...');
