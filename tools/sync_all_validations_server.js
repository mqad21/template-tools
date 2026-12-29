const fs = require('fs');
const {
  listSections,
  listComponents,
  getComponentDetail,
  saveQuestion,
  moveSectionPosition,
  compileTemplate,
  fetchDevelopFile
} = require('./core/api');

(async () => {
  const templateId = 'ca1eaacf-e770-40ea-97ed-c92f46b42af1';
  const tmpl = JSON.parse(fs.readFileSync('templates/' + templateId + '/template.json', 'utf8'));

  const secRes = await listSections(templateId);
  const serverSections = secRes.data || [];

  // Peta komponen lokal
  const localCompMap = {};
  for (const s of (tmpl.components || []).flat()) {
    for (const c of (s.components || []).flat()) {
      if (c && c.dataKey) {
        localCompMap[c.dataKey] = c;
      }
    }
  }

  console.log('Mulai sinkronisasi pesan validasi multilanguage ke server...');
  let updatedCount = 0;

  for (const sec of serverSections) {
    const compsRes = await listComponents(sec.id);
    const comps = compsRes.data || [];

    for (const sc of comps) {
      const lc = localCompMap[sc.dataKey];
      if (!lc) continue;

      const lcVals = lc.validation || lc.validations;
      if (!Array.isArray(lcVals) || lcVals.length === 0) continue;

      const det = (await getComponentDetail(sc.id)).data;
      if (!det) continue;

      const mergedValidation = lcVals.map((v, idx) => {
        const exist = (det.validation || [])[idx];
        return {
          id: exist ? exist.id : v.id,
          dataKey: lc.dataKey,
          componentValidation: lc.dataKey,
          validations: [],
          isDeleted: false,
          expression: v.expression || v.test,
          type: v.type || 2,
          errorMessage: v.errorMessage || v.message
        };
      });

      const payload = {
        ...det,
        validation: mergedValidation
      };
      delete payload.options;
      delete payload.validations;

      await saveQuestion(payload);
      updatedCount++;
      process.stdout.write('.');
    }
  }

  console.log('\nTotal komponen dengan validasi berhasil disinkronkan:', updatedCount);

  // Pastikan urutan 7 seksi tetap benar
  const desiredKeys = [
    'pengantar',
    'karakteriksti',
    'bagian2',
    'bagian3',
    'bagian4',
    'bagian5',
    'catatan_seksi'
  ];

  console.log('Memulihkan posisi 7 seksi...');
  for (let idx = 0; idx < desiredKeys.length; idx++) {
    const key = desiredKeys[idx];
    const sec = serverSections.find(s => s.dataKey === key);
    if (sec) {
      await moveSectionPosition({ id: sec.id, position: idx });
    }
  }

  // Kompilasi server
  console.log('Kompilasi template di server...');
  const compRes = await compileTemplate(templateId);
  console.log('Status kompilasi:', compRes.message || compRes.status);

  // Tarik file develop resmi terbaru
  console.log('Mengunduh develop file resmi...');
  const dev = await fetchDevelopFile(templateId);
  if (dev && dev.data) {
    fs.writeFileSync('templates/' + templateId + '/template.json', JSON.stringify(dev.data, null, 2), 'utf8');
    console.log('template.json lokal berhasil di-refresh!');
  }
})();
