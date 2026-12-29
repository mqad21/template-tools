const fs = require('fs');
const t = JSON.parse(fs.readFileSync('templates/ca1eaacf-e770-40ea-97ed-c92f46b42af1/template.json', 'utf8'));
const flat = (t.components || []).flat();

for (let sIdx = 1; sIdx < Math.min(3, flat.length); sIdx++) {
  const s = flat[sIdx];
  const comps = (s.components || []).flat();
  console.log('=== SECTION ' + sIdx + ' (' + s.dataKey + ') ===');
  for (let cIdx = 1; cIdx < Math.min(6, comps.length); cIdx++) {
    const c = comps[cIdx];
    console.log(`-- Comp ${cIdx}: dataKey=${c.dataKey}, type=${c.type}`);
    console.log('Label:', c.label);
    if (c.options && c.options.length) {
      console.log('Options:', JSON.stringify(c.options));
    }
  }
}
