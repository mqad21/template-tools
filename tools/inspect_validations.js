const fs = require('fs');
const t = JSON.parse(fs.readFileSync('templates/ca1eaacf-e770-40ea-97ed-c92f46b42af1/template.json', 'utf8'));
const sections = Array.isArray(t.components[0]) ? t.components[0] : t.components;
const getComps = (sec) => Array.isArray(sec.components[0]) ? sec.components[0] : sec.components;

console.log('--- VALIDATIONS IN OTHER SECTIONS ---');
sections.forEach((sec) => {
  const comps = getComps(sec);
  comps.forEach(c => {
    if (c.validations && c.validations.length > 0) {
      console.log('[' + sec.dataKey + '] ' + c.dataKey + ' (' + c.type + '):', JSON.stringify(c.validations, null, 2));
    }
  });
});
