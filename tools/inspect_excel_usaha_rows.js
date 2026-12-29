const xlsx = require('xlsx');
const path = 'templates/7bfda65f-c49a-4dbd-a0dd-6545a0c2b0b1/Metadata dan Rule Validasi Usaha Gandrung Sewu 2026.xlsx';
const wb = xlsx.readFile(path);
const rows = xlsx.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { header: 1 });

for (let i = 14; i < rows.length; i++) {
  const r = rows[i];
  if (r && (r[1] || r[2] || r[3])) {
    console.log(`Row ${i + 1}: No=${r[0] || ''} | Label=${(r[1] || '').replace(/\r?\n/g, ' ')} | Var1=${r[2] || ''} | Var2=${r[3] || ''}`);
  }
}
