const fs = require('fs');

['6397ceef-efc2-462a-9007-6998e341c308', '7bfda65f-c49a-4dbd-a0dd-6545a0c2b0b1'].forEach(id => {
  const p = 'templates/' + id + '/template.json';
  if (!fs.existsSync(p)) return;
  const t = JSON.parse(fs.readFileSync(p, 'utf8'));
  const sections = Array.isArray(t.components[0]) ? t.components[0] : t.components;
  const getComps = (sec) => Array.isArray(sec.components[0]) ? sec.components[0] : sec.components;
  console.log('Template:', id);
  let count = 0;
  sections.forEach(sec => {
    getComps(sec).forEach(c => {
      if (c.validations && c.validations.length > 0) {
        if (count < 5) console.log('  Comp:', c.dataKey, JSON.stringify(c.validations, null, 2));
        count++;
      }
    });
  });
  console.log('Total comps with validations:', count);
});
