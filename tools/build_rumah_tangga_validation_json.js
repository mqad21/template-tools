const fs = require('fs');
const path = require('path');

const TEMPLATE_ID = '02253659-12a6-4889-b66a-ac4e9c218d4d';
const tmplPath = path.resolve(__dirname, `../templates/${TEMPLATE_ID}/template.json`);
const valPath = path.resolve(__dirname, `../templates/${TEMPLATE_ID}/validation.json`);

const tmpl = JSON.parse(fs.readFileSync(tmplPath, 'utf8'));
const sections = (tmpl.components || []).flat();

const testFunctions = [];

for (const s of sections) {
  const comps = (s.components || []).flat();
  for (const c of comps) {
    const vals = c.validation || c.validations || [];
    if (!Array.isArray(vals) || vals.length === 0) continue;

    const validRules = vals.map(v => {
      const expr = v.expression || v.test || '';
      const testFn = expr.startsWith('(function')
        ? expr
        : `(function(){ try { return Boolean(${expr}); } catch(e) { return false; } })()`;

      return {
        test: testFn,
        message: v.errorMessage || v.message || '',
        type: v.type || 2,
        errorMessage: v.errorMessage || v.message || ''
      };
    });

    if (validRules.length > 0) {
      testFunctions.push({
        dataKey: c.dataKey,
        componentValidation: [c.dataKey],
        validations: validRules
      });
    }
  }
}

const validationDoc = {
  description: 'Aturan Validasi Kuesioner Survei Rumah Tangga Event Gandrung Sewu 2026',
  dataKey: 'survei_rumah_tangga_gandrung_sewu_2026',
  version: '1.0.0',
  testFunctions: testFunctions
};

fs.writeFileSync(valPath, JSON.stringify(validationDoc, null, 2), 'utf8');

console.log(`Berkas validation.json berhasil dibuat: ${valPath}`);
console.log(`Total variabel yang memiliki validasi: ${testFunctions.length}`);
let totalValidations = 0;
testFunctions.forEach(tf => totalValidations += tf.validations.length);
console.log(`Total aturan validasi aktif: ${totalValidations}`);
