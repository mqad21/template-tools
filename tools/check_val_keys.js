const fs = require('fs');
const tmpl = JSON.parse(fs.readFileSync('templates/02253659-12a6-4889-b66a-ac4e9c218d4d/template.json', 'utf8'));
const flat = (tmpl.components || []).flat();

for (const s of flat) {
  const comps = (s.components || []).flat();
  for (const c of comps) {
    const keys = Object.keys(c);
    const hasVal = keys.filter(k => k.toLowerCase().includes('val'));
    if (hasVal.length > 0) {
      console.log('Comp:', c.dataKey, 'val keys:', hasVal);
      hasVal.forEach(k => console.log('   ', k, ':', JSON.stringify(c[k])));
      break;
    }
  }
}
