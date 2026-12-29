const xlsx = require('xlsx');
const path = 'templates/7bfda65f-c49a-4dbd-a0dd-6545a0c2b0b1/Metadata dan Rule Validasi Usaha Gandrung Sewu 2026.xlsx';
const wb = xlsx.readFile(path);
console.log('Sheet names:', wb.SheetNames);
const sheet = wb.Sheets[wb.SheetNames[0]];
const rows = xlsx.utils.sheet_to_json(sheet, { header: 1 });
console.log('Total rows:', rows.length);
console.log('Header:', rows[0]);
console.log('Sample rows 1-15:');
for (let i = 1; i < Math.min(15, rows.length); i++) {
  console.log(`Row ${i}:`, rows[i]?.slice(0, 5));
}
