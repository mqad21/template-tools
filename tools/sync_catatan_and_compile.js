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
  console.log('Server sections:', serverSections.length);

  // 1. Simpan seksi Catatan
  const allLocalSecs = (tmpl.components || []).flat();
  const catSecLocal = allLocalSecs.find(s => s.dataKey === 'catatan_seksi');
  const catSecServer = serverSections.find(s => s.dataKey === 'catatan_seksi');
  console.log('Syncing section Catatan:', catSecServer.id);

  const listComps = await listComponents(catSecServer.id);
  const serverComps = listComps.data || [];
  const compMap = {};
  serverComps.forEach(c => { compMap[c.dataKey] = c; });

  const comps = (catSecLocal.components || []).flat();
  for (let i = 0; i < comps.length; i++) {
    const comp = comps[i];
    const ex = compMap[comp.dataKey];
    let det = null;
    if (ex && ex.id) {
      try {
        const dRes = await getComponentDetail(ex.id);
        det = dRes.data;
      } catch (e) {}
    }

    const payload = {
      ...(det || {}),
      ...comp,
      id: ex ? ex.id : comp.id,
      sectionId: catSecServer.id,
      position: i + 1,
      type: det ? det.type : 2,
      questionTypeId: comp.questionTypeId || comp.type || det?.questionTypeId,
      validation: (comp.validations || comp.validation || []).map(v => ({
        id: v.id,
        dataKey: comp.dataKey,
        componentValidation: comp.dataKey,
        validations: [],
        isDeleted: false,
        expression: v.expression || v.test,
        type: v.type || 2,
        errorMessage: v.errorMessage || v.message
      }))
    };
    delete payload.options;
    delete payload.validations;

    await saveQuestion(payload);
    process.stdout.write('.');
  }
  console.log('\nSeksi Catatan selesai!');

  // 2. Reorder semua 7 seksi ke urutan yang benar
  const desiredKeys = [
    'pengantar',
    'karakteriksti',
    'bagian2',
    'bagian3',
    'bagian4',
    'bagian5',
    'catatan_seksi'
  ];

  console.log('Memulihkan urutan 7 seksi di server...');
  for (let idx = 0; idx < desiredKeys.length; idx++) {
    const key = desiredKeys[idx];
    const sec = serverSections.find(s => s.dataKey === key);
    if (sec) {
      await moveSectionPosition({ id: sec.id, position: idx });
      console.log('[REORDER] ' + idx + '. ' + key + ' (' + sec.id + ') -> pos ' + idx);
    }
  }

  // 3. Compile server
  console.log('Memicu kompilasi template di server...');
  const compRes = await compileTemplate(templateId);
  console.log('Compile result:', compRes.message || compRes.status);

  // 4. Unduh develop file resmi terbaru
  console.log('Mengunduh develop file resmi...');
  const dev = await fetchDevelopFile(templateId);
  if (dev && dev.data) {
    fs.writeFileSync('templates/' + templateId + '/template.json', JSON.stringify(dev.data, null, 2), 'utf8');
    console.log('template.json berhasil di-refresh dari compile resmi server!');
  }
})();
