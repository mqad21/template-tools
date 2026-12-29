const fs = require('fs');
const t = JSON.parse(fs.readFileSync('templates/ca1eaacf-e770-40ea-97ed-c92f46b42af1/template.json', 'utf8'));

const seksi2 = t.components[0][1];
console.log('Seksi 2 dataKey:', seksi2.dataKey);

function printAll(comps) {
  comps.forEach(c => {
    if (Array.isArray(c)) return printAll(c);
    console.log(`- dataKey: "${c.dataKey}", type: ${c.type}, label: ${c.label?.replace(/<[^>]*>/g, '').slice(0, 40).trim()}`);
    if (c.components) printAll(c.components);
  });
}
printAll(seksi2.components);
