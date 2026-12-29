const fs = require('fs');

const tmpl = JSON.parse(fs.readFileSync('templates/ca1eaacf-e770-40ea-97ed-c92f46b42af1/template.json', 'utf8'));

let targetSec = null;
let targetIdx = -1;

for (const secGroup of tmpl.components) {
  const sec = secGroup[0];
  if (!sec.components) continue;
  for (const compGroup of sec.components) {
    const comp = compGroup;
    for (let i = 0; i < comp.length; i++) {
      if (comp[i].dataKey === 'pintu_masuk_indonesia') {
        targetSec = sec;
        targetIdx = i;
        console.log('Found in section:', sec.dataKey, 'at index:', i);
        console.log('Comp keys:', Object.keys(comp[i]));
        console.log('Label:', comp[i].label);
        console.log('Options total:', comp[i].options?.length);
        if (comp[i + 1]) {
          console.log('Next comp:', comp[i + 1].dataKey, comp[i + 1].label);
        }
      }
    }
  }
}
