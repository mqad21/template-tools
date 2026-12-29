const fs = require('fs');
const items = JSON.parse(fs.readFileSync('templates/02253659-12a6-4889-b66a-ac4e9c218d4d/field_definitions.json', 'utf8'));
const valRules = items.filter(it => it.errorMessage || it.errCondition);
console.log('Total validation rules:', valRules.length);
valRules.forEach((v, idx) => {
  const line = '[' + (idx + 1) + '] Var: ' + (v.variable || '-') +
               ' | Cond: ' + (v.errCondition || '-') +
               ' | Msg: ' + (v.errorMessage || '-') +
               ' | Type: ' + (v.errType || '-');
  console.log(line);
});
