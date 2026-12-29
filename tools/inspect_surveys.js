const fs = require('fs');

function inspect(id, label) {
  const t = JSON.parse(fs.readFileSync(`templates/${id}/template.json`, 'utf8'));
  console.log(`\n=== TEMPLATE ${label}: ${id} ===`);
  const sections = t.components[0] || [];
  sections.forEach((sec, idx) => {
    console.log(`Seksi ${idx + 1}: ${sec.dataKey} | ${sec.label.replace(/<[^>]*>/g, '').trim()}`);
    const flat = [];
    function walk(c) {
      if (!c) return;
      if (Array.isArray(c)) return c.forEach(walk);
      if (c.dataKey && c.type !== 3 && c.type !== 1 && c.type !== 4) {
        flat.push({ key: c.dataKey, type: c.type, req: !!c.required });
      }
      if (c.components) walk(c.components);
    }
    walk(sec.components);
    console.log(`  -> ${flat.length} questions: ${flat.map(f => f.key + (f.req ? '*' : '')).join(', ')}`);
  });
}

inspect('ca1eaacf-e770-40ea-97ed-c92f46b42af1', 'PENGUNJUNG');
inspect('7bfda65f-c49a-4dbd-a0dd-6545a0c2b0b1', 'USAHA');
