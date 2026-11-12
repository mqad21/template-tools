/**
 * FASIH Questionnaire Label Formatter & Section CSS Injector
 */

function cleanBTag(text) {
  if (!text || typeof text !== 'string') return text;
  return text.replace(/<\/?b>/gi, '').trim();
}

function formatLabel(label) {
  if (!label || typeof label !== 'string') return label;

  // If label contains HTML divider or complex layout, preserve it
  if (label.includes('q-group-divider') || label.includes('se2026-flat-header')) {
    return cleanBTag(label);
  }

  // Check if already formatted with q-num
  const qNumMatch = label.match(/<span\s+class=["']q-num["']>([^<]+)<\/span>\s*[-–—:]*\s*(.*)/i);
  if (qNumMatch) {
    const num = qNumMatch[1].trim();
    const cleanRest = cleanBTag(qNumMatch[2].trim());
    return `<span class="q-num">${num}</span> - ${cleanRest}`;
  }

  // Check for plain number/alphanumeric prefix like: "101. Provinsi" or "108a. Nama Usaha" or "1. Usia"
  const prefixMatch = label.match(/^([0-9]+[a-zA-Z]*(?:\.[0-9a-zA-Z]+)*|[a-zA-Z]\.)\s*[-–—:]*\s*(.+)$/);
  if (prefixMatch) {
    const num = prefixMatch[1].replace(/\.$/, '').trim();
    const cleanRest = cleanBTag(prefixMatch[2].trim());
    return `<span class="q-num">${num}</span> - ${cleanRest}`;
  }

  // Otherwise plain clean text
  return cleanBTag(label);
}

const SECTION_CSS_SNIPPET = `<style class="q-css">
.q-num { font-family: monospace; font-size: 0.875em; font-weight: 400; opacity: 0.85; }
div:has(> style.q-css) { display: none !important; }
.q-group-divider {
  display: block; width: 100%; margin: 1.75rem 0 0.85rem 0; padding: 0.85rem 1.15rem;
  background: linear-gradient(135deg, #f0fdfa 0%, #f8fafc 100%);
  border: 1px solid #ccfbf1; border-left: 5px solid #0f766e; border-radius: 8px; box-sizing: border-box;
  box-shadow: 0 2px 4px rgba(15,118,110,0.06); position: relative;
}
.q-group-divider .q-group-title {
  display: flex; align-items: center; gap: 0.5rem; font-weight: 700; font-size: 0.95rem; color: #0f766e; letter-spacing: 0.015em;
}
.q-group-divider .q-group-title .q-num {
  background: #ccfbf1; color: #115e59; padding: 2px 6px; border-radius: 4px; font-size: 0.85em; font-weight: 600;
}
.q-group-divider .q-group-desc {
  font-size: 0.825rem; font-weight: 400; color: #475569; margin-top: 0.35rem; line-height: 1.45;
}
</style>`;

function formatTemplate(templateJson) {
  let changed = 0;
  if (!templateJson || !templateJson.components || !templateJson.components[0]) {
    return { template: templateJson, changed };
  }

  const sections = templateJson.components[0];
  for (const sec of sections) {
    if (!sec.components || !sec.components[0]) continue;
    const comps = sec.components[0];

    for (let i = 0; i < comps.length; i++) {
      const comp = comps[i];
      if (comp.label && typeof comp.label === 'string') {
        const formatted = formatLabel(comp.label);
        if (formatted !== comp.label) {
          comp.label = formatted;
          changed++;
        }
      }

      // Check nested children if any
      if (comp.components && Array.isArray(comp.components)) {
        for (const subList of comp.components) {
          if (!Array.isArray(subList)) continue;
          for (const subComp of subList) {
            if (subComp.label && typeof subComp.label === 'string') {
              const formattedSub = formatLabel(subComp.label);
              if (formattedSub !== subComp.label) {
                subComp.label = formattedSub;
                changed++;
              }
            }
          }
        }
      }
    }
  }

  return { template: templateJson, changed };
}

module.exports = {
  formatLabel,
  formatTemplate,
  cleanBTag,
  SECTION_CSS_SNIPPET
};
