const fs = require('fs');
const rows = JSON.parse(fs.readFileSync('templates/02253659-12a6-4889-b66a-ac4e9c218d4d/full_excel_rows.json', 'utf8'));

const detailed = rows.map(r => ({
  rowIndex: r.rowIndex,
  no: r.no,
  label: r.label,
  variable: r.variable,
  type: r.type,
  mandatory: r.mandatory,
  options: r.options,
  minRange: r.minRange,
  maxRange: r.maxRange,
  maxLength: r.maxLength,
  decimalLength: r.decimalLength,
  defaultVal: r.defaultVal,
  errCondition: r.errCondition,
  errorMessage: r.errorMessage,
  errType: r.errType
}));

fs.writeFileSync('templates/02253659-12a6-4889-b66a-ac4e9c218d4d/field_definitions.json', JSON.stringify(detailed, null, 2));

console.log('Total fields defined:', detailed.length);
detailed.forEach(d => {
  if (d.variable) {
    console.log(`VAR: ${d.variable} (${d.no || '-'}) | TYPE: ${d.type} | REQ: ${d.mandatory}`);
    if (d.options) {
      console.log('   OPTIONS:\n' + d.options.split('\n').map(o => '     ' + o).join('\n'));
    }
  } else {
    console.log(`SECTION/HEADER: ${d.label}`);
  }
});
