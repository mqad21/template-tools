const fs = require('fs');
const t = JSON.parse(fs.readFileSync('templates/ca1eaacf-e770-40ea-97ed-c92f46b42af1/template.json', 'utf8'));
const flat = (t.components || []).flat();

for (let sIdx = 0; sIdx < Math.min(3, flat.length); sIdx++) {
  const s = flat[sIdx];
  const comps = (s.components || []).flat();
  console.log('=== SECTION ' + sIdx + ' (' + s.dataKey + ') ===');
  for (let cIdx = 0; cIdx < Math.min(5, comps.length); cIdx++) {
    const c = comps[cIdx];
    console.log(`-- Comp ${cIdx}: dataKey=${c.dataKey}, type=${c.type}`);
    console.log('Label:', c.label);
    if (c.options && c.options.length) {
      console.log('Options:', JSON.stringify(c.options));
    }
    if (c.hint) {
      console.log('Hint:', c.hint);
    }
  }
}
