const xlsx = require('xlsx');
const fs = require('fs');

const dir = 'templates/ca1eaacf-e770-40ea-97ed-c92f46b42af1';
const wbI = xlsx.readFile(dir + '/Metadata dan Rule Validasi Pengunjung Gandrung Sewu FINAL REV 4.xlsx');
const wbE = xlsx.readFile(dir + '/[ENGLISH] Metadata dan Rule Validasi Pengunjung Gandrung Sewu FINAL REV2.xlsx');
const rowsI = xlsx.utils.sheet_to_json(wbI.Sheets[wbI.SheetNames[0]], { header: 1 });
const rowsE = xlsx.utils.sheet_to_json(wbE.Sheets[wbE.SheetNames[0]], { header: 1 });

const rules = [];
let currentVar = '';
let currentNo = '';

for (let i = 3; i < rowsI.length; i++) {
  const rI = rowsI[i] || [];
  const rE = rowsE[i] || [];

  if (rI[3]) {
    currentVar = rI[3];
  }
  if (rI[0]) {
    currentNo = rI[0];
  }

  const errNo = rI[17];
  const errCond = rI[18];
  const errMsgI = rI[19];
  const errMsgE = rE[19];
  const errType = rI[20];
  const errStatus = rI[21];

  if (errCond || errMsgI || errNo) {
    rules.push({
      row: i + 1,
      varName: currentVar,
      qNo: currentNo,
      errNo,
      errCond,
      errMsgI,
      errMsgE,
      errType,
      errStatus
    });
  }
}

console.log('Total extracted rules:', rules.length);
console.log('Rules by varName:');
const byVar = {};
rules.forEach(r => {
  byVar[r.varName] = (byVar[r.varName] || 0) + 1;
});
Object.keys(byVar).forEach(k => {
  console.log(`  ${k.padEnd(16)}: ${byVar[k]} rules`);
});

// Write to json for inspection
fs.writeFileSync('extracted_rules.json', JSON.stringify(rules, null, 2));
console.log('Saved to extracted_rules.json');
