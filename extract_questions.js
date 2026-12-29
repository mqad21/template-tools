const xlsx = require('xlsx');
const fs = require('fs');

const dir = 'templates/ca1eaacf-e770-40ea-97ed-c92f46b42af1';
const wbI = xlsx.readFile(dir + '/Metadata dan Rule Validasi Pengunjung Gandrung Sewu FINAL REV 4.xlsx');
const wbE = xlsx.readFile(dir + '/[ENGLISH] Metadata dan Rule Validasi Pengunjung Gandrung Sewu FINAL REV2.xlsx');
const rowsI = xlsx.utils.sheet_to_json(wbI.Sheets[wbI.SheetNames[0]], { header: 1 });
const rowsE = xlsx.utils.sheet_to_json(wbE.Sheets[wbE.SheetNames[0]], { header: 1 });

const questions = [];
for (let i = 3; i < rowsI.length; i++) {
  const rI = rowsI[i] || [];
  const rE = rowsE[i] || [];
  const varName = rI[3];
  if (!varName) continue;
  // avoid duplicates
  if (questions.some(q => q.varName === varName)) continue;

  questions.push({
    row: i + 1,
    no: rI[0],
    varName: rI[3],
    labelID: rI[1],
    labelEN: rE[1],
    type: rI[6],
    req: rI[5],
    optID: rI[7],
    optEN: rE[7],
    min: rI[8],
    max: rI[9],
    maxLen: rI[10]
  });
}

fs.writeFileSync('all_questions.json', JSON.stringify(questions, null, 2));
console.log('Saved', questions.length, 'questions to all_questions.json');
