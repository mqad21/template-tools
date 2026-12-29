const xlsx = require('xlsx');
const path = 'templates/7bfda65f-c49a-4dbd-a0dd-6545a0c2b0b1/Metadata dan Rule Validasi Usaha Gandrung Sewu 2026.xlsx';
const wb = xlsx.readFile(path);
const rows = xlsx.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { header: 1 });

console.log('Rule Validasi Usaha dari Excel:');
for (let i = 1; i < rows.length; i++) {
  const r = rows[i];
  if (!r) continue;
  const no = r[0] || '';
  const label = (r[1] || '').replace(/\r?\n/g, ' ').slice(0, 30);
  const var1 = r[2] || '';
  const var2 = r[3] || '';
  // Cari kolom yang ada teks rule atau test
  const rules = r.slice(15).filter(Boolean);
  if (rules.length > 0) {
    console.log(`[${no}] ${var1} (${var2}):`, rules.map(x => String(x).replace(/\r?\n/g, ' ')));
  }
}
