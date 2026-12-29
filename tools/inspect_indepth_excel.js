const fs = require('fs');
const xlsx = require('xlsx');

const excelPath = 'templates/02253659-12a6-4889-b66a-ac4e9c218d4d/Metadata dan Rule Validasi Indepth Rumah Tangga Gandrung Sewu.xlsx';
const wb = xlsx.readFile(excelPath);
const sheet = wb.Sheets[wb.SheetNames[0]];
const rows = xlsx.utils.sheet_to_json(sheet, { header: 1 });

console.log('Total raw rows:', rows.length);

const items = [];
for (let i = 1; i < rows.length; i++) {
  const r = rows[i];
  if (!r) continue;
  const no = r[0];
  const label = r[1];
  const variable = r[3];
  const predefined = r[4];
  const mandatory = r[5];
  const type = r[6];
  const options = r[7];
  const minRange = r[8];
  const maxRange = r[9];
  const maxLength = r[10];
  const decimalLength = r[11];
  const defaultVal = r[12];
  const errNo = r[17];
  const errCondition = r[18];
  const errorMessage = r[19];
  const errType = r[20];

  if (label || variable || no) {
    items.push({
      rowIndex: i + 1,
      no,
      label,
      variable,
      predefined,
      mandatory,
      type,
      options,
      minRange,
      maxRange,
      maxLength,
      decimalLength,
      defaultVal,
      errNo,
      errCondition,
      errorMessage,
      errType
    });
  }
}

fs.writeFileSync('templates/02253659-12a6-4889-b66a-ac4e9c218d4d/full_excel_rows.json', JSON.stringify(items, null, 2));
console.log('Saved items:', items.length);

for (const it of items) {
  const v = it.variable || '-';
  const n = it.no || '-';
  const l = (it.label || '').replace(/\r?\n/g, ' ');
  const t = it.type || '-';
  const req = it.mandatory || '-';
  const cond = it.errCondition ? ` [RULE: ${it.errCondition} -> ${it.errorMessage}]` : '';
  console.log(`R${it.rowIndex} | No: ${n} | Var: ${v} | Type: ${t} | Req: ${req} | Label: ${l}${cond}`);
}
