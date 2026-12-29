const fs = require('fs');
const t = JSON.parse(fs.readFileSync('templates/ca1eaacf-e770-40ea-97ed-c92f46b42af1/template.json', 'utf8'));

function findComp(dataKey) {
  let res = null;
  function walk(c) {
    if (!c || res) return;
    if (Array.isArray(c)) return c.forEach(walk);
    if (c.dataKey === dataKey) res = c;
    if (c.components) walk(c.components);
  }
  walk(t.components);
  return res;
}

console.log('asal_negara meta:', JSON.stringify(findComp('asal_negara'), null, 2));
