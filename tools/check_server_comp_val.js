const { listSections, listComponents, getComponentDetail } = require('./core/api');

(async () => {
  const tid = '02253659-12a6-4889-b66a-ac4e9c218d4d';
  const secRes = await listSections(tid);
  const secs = secRes.data || [];
  const sec1 = secs.find(s => s.dataKey === 'pengenalan_tempat');
  if (!sec1) return;
  const compsRes = await listComponents(sec1.id);
  const comps = compsRes.data || [];
  const r1 = comps.find(c => c.dataKey === 'r1');
  if (r1) {
    const det = (await getComponentDetail(r1.id)).data;
    console.log('Component r1 on server:');
    console.log('id:', det.id);
    console.log('dataKey:', det.dataKey);
    console.log('validation on server:', det.validation);
  }
})();
