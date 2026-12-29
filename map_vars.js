const fs = require('fs');
const xlsx = require('xlsx');

const dir = 'templates/ca1eaacf-e770-40ea-97ed-c92f46b42af1';
const fIndo = dir + '/Metadata dan Rule Validasi Pengunjung Gandrung Sewu FINAL REV 4.xlsx';
const wbIndo = xlsx.readFile(fIndo);
const rows = xlsx.utils.sheet_to_json(wbIndo.Sheets[wbIndo.SheetNames[0]], { header: 1 });

const tpl = JSON.parse(fs.readFileSync(dir + '/template.json', 'utf8'));

// collect tpl components
const tplComps = [];
const secObj = (tpl.components && tpl.components[0]) || {};
for (let sKey in secObj) {
  const s = secObj[sKey];
  if (!s || typeof s !== 'object') continue;
  const cObj = (s.components && s.components[0]) || {};
  for (let cKey in cObj) {
    const c = cObj[cKey];
    if (!c || typeof c !== 'object') continue;
    tplComps.push({ sec: s.dataKey, comp: c });
  }
}

console.log('Total non-structural comps in template.json:', tplComps.length);

// Read validation.json existing rules to see dataKey mapping
const valJson = JSON.parse(fs.readFileSync(dir + '/validation.json', 'utf8'));
const valKeys = (valJson.testFunctions || []).map(f => f.dataKey);

console.log('Existing testFunctions count:', valKeys.length);
console.log('Validation dataKeys:', valKeys);

// Let's print out all template components with their labels and dataKeys
console.log('\n--- CURRENT TEMPLATE COMPONENTS ---');
tplComps.forEach(({ sec, comp }) => {
  if (comp.dataKey.startsWith('css_') || comp.dataKey.startsWith('sorot') || comp.dataKey.endsWith('_head') || comp.dataKey.startsWith('petunjuk_') || comp.dataKey.endsWith('_text')) {
    // skip purely visual/css
    return;
  }
  const cleanLabel = (comp.label || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 50);
  console.log(`[${sec}] ${comp.dataKey.padEnd(28)} | ${cleanLabel}`);
});
