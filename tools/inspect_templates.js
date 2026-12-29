const fs = require('fs');

function inspectTmpl(id) {
  const p = `templates/${id}/template.json`;
  if (!fs.existsSync(p)) return;
  const t = JSON.parse(fs.readFileSync(p, 'utf8'));
  const flat = (t.components || []).flat();
  console.log('=== TEMPLATE ' + id + ' ===');
  flat.forEach((s, idx) => {
    const comps = (s.components || []).flat();
    console.log('[' + idx + '] Sec: ' + s.dataKey + ' | name: ' + s.name + ' | comps: ' + comps.length);
  });

  // Check how localization is done
  console.log('\n--- SAMPLE LOCALIZATION IN ' + id + ' ---');
  let sampleCount = 0;
  for (const s of flat) {
    const comps = (s.components || []).flat();
    for (const c of comps) {
      if (c.label && (c.label.includes('data-id') || c.label.includes('data-en') || c.label.includes('en:'))) {
        console.log('Comp [' + c.dataKey + '] label: ' + c.label.slice(0, 160));
        if (c.options && c.options.length) {
          console.log('Comp [' + c.dataKey + '] options sample: ' + JSON.stringify(c.options.slice(0, 3)));
        }
        sampleCount++;
        if (sampleCount >= 3) break;
      }
    }
    if (sampleCount >= 3) break;
  }
}

inspectTmpl('7bfda65f-c49a-4dbd-a0dd-6545a0c2b0b1');
inspectTmpl('ca1eaacf-e770-40ea-97ed-c92f46b42af1');
