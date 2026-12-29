const fs = require('fs');
const path = require('path');

const templateId = '7bfda65f-c49a-4dbd-a0dd-6545a0c2b0b1';
const tmplPath = path.resolve(__dirname, `../templates/${templateId}/template.json`);
const tmpl = JSON.parse(fs.readFileSync(tmplPath, 'utf8'));

function isCssOnly(comp) {
  if (comp.type !== 3) return false;
  const label = comp.label || '';
  const hasStyle = label.includes('<style');
  const visible = label.replace(/<style[\s\S]*?<\/style>/gi, '').trim();
  const hasVisibleHtml = /<(div|span|p|h[1-6]|table|form|input|button|img|svg)\b/i.test(visible);
  return hasStyle && !hasVisibleHtml;
}

const sections = (tmpl.components || []).flat().filter(c => c.type === 1);

sections.forEach(s => {
  const comps = (s.components || []).flat();
  const normalComps = [];
  const cssComps = [];

  comps.forEach(c => {
    if (isCssOnly(c)) {
      cssComps.push(c);
    } else {
      normalComps.push(c);
    }
  });

  const reordered = [...normalComps, ...cssComps];
  s.components = reordered.map(c => [c]);
  console.log(`Section [${s.dataKey}]: ${normalComps.length} normal + ${cssComps.length} CSS-only at bottom. Total: ${reordered.length}`);
});

fs.writeFileSync(tmplPath, JSON.stringify(tmpl, null, 2), 'utf8');
console.log('Successfully reordered components in template.json');
