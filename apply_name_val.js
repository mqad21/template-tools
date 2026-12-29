const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const p = path.resolve(__dirname, 'templates/02253659-12a6-4889-b66a-ac4e9c218d4d/template.json');
const tpl = JSON.parse(fs.readFileSync(p, 'utf8'));
const sec = tpl.components[0].find(s => s.dataKey === 'profil_rt');
const b2 = sec.components[0].find(c => c.dataKey === 'tabel_b2');
const childs = b2.components[0];
const namaArt = childs.find(c => c.dataKey === 'nama_art');

const rowRef = 'nama_art@' + '$' + 'ROW' + '$';
const valExpr = [
  "(function(){",
  "  var val = getValue('" + rowRef + "');",
  "  if (!val || typeof val !== 'string') return false;",
  "  var s = val.trim();",
  "  if (s.length === 0) return false;",
  "  if (/\\\\d/.test(s)) return true;",
  "  if (!/^[a-zA-Z\\\\s.'-]+$/.test(s)) return true;",
  "  var letters = s.replace(/[^a-zA-Z]/g, '');",
  "  if (letters.length < 2) return true;",
  "  return false;",
  "})()"
].join('\n');

namaArt.validation = [
  {
    id: crypto.randomUUID(),
    dataKey: 'nama_art',
    componentValidation: rowRef,
    validations: [],
    isDeleted: false,
    expression: valExpr,
    type: 2,
    errorMessage: 'Nama tidak boleh mengandung angka atau simbol aneh (hanya huruf, spasi, titik, tanda petik, dan tanda hubung), serta minimal 2 huruf.'
  }
];

fs.writeFileSync(p, JSON.stringify(tpl, null, 2), 'utf8');
console.log('Added reasonable name validation to nama_art in template.json!');
