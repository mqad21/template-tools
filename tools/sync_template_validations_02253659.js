const fs = require('fs');
const path = require('path');
const {
  listSections,
  listComponents,
  getComponentDetail,
  saveQuestion,
  compileTemplate,
  fetchDevelopFile,
  fetchValidationDevelopFile
} = require('./core/api');

(async () => {
  const templateId = '02253659-12a6-4889-b66a-ac4e9c218d4d';
  const valJsonPath = path.resolve(__dirname, `../templates/${templateId}/validation.json`);
  const valObj = JSON.parse(fs.readFileSync(valJsonPath, 'utf8'));
  const testMap = {};
  valObj.testFunctions.forEach(tf => {
    testMap[tf.dataKey] = tf.validations || [];
  });

  const secRes = await listSections(templateId);
  console.log('Sinkronisasi validasi ke komponen server...');
  let updatedComps = 0;

  for (const s of secRes.data) {
    const compRes = await listComponents(s.id);
    for (const c of (compRes.data || [])) {
      if (testMap[c.dataKey]) {
        const detRes = await getComponentDetail(c.id);
        const det = detRes.data;
        const desiredTests = testMap[c.dataKey];
        det.validation = desiredTests.map(t => ({
          componentValidation: c.dataKey,
          expression: t.test,
          type: t.type || 2,
          errorMessage: t.message || t.errorMessage,
          isDeleted: false
        }));
        await saveQuestion(det);
        updatedComps++;
        process.stdout.write('.');
      }
    }
  }

  console.log('\nValidasi tersimpan pada ' + updatedComps + ' komponen di server.');
  console.log('Memicu server kompilasi...');
  await compileTemplate(templateId);
  console.log('Kompilasi template selesai.');

  const devFile = await fetchDevelopFile(templateId);
  fs.writeFileSync(path.resolve(__dirname, `../templates/${templateId}/template.json`), JSON.stringify(devFile, null, 2), 'utf8');

  try {
    const valDev = await fetchValidationDevelopFile(templateId);
    fs.writeFileSync(path.resolve(__dirname, `../templates/${templateId}/validation.json`), JSON.stringify(valDev, null, 2), 'utf8');
    console.log('validation.json resmi server berhasil diunduh.');
  } catch (err) {
    console.log('Unduhan validation develop file resmi:', err.message);
  }

  console.log('=== SEMUA SINKRONISASI & KOMPILASI SELESAI ===');
})();
