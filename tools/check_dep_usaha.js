const { listSections, listComponents, getComponentDetail } = require('./core/api');

async function checkDependencies() {
  const templateId = '7bfda65f-c49a-4dbd-a0dd-6545a0c2b0b1';
  const sections = (await listSections(templateId)).data || [];

  for (const s of sections) {
    const comps = (await listComponents(s.id)).data || [];
    for (const c of comps) {
      const det = (await getComponentDetail(c.id)).data;
      const str = JSON.stringify(det);
      if (str.includes('jenis_kegiatan_usaha')) {
        console.log(`\nComponent referencing jenis_kegiatan_usaha in ${s.dataKey}:`, {
          dataKey: det.dataKey,
          enableCondition: det.enableCondition,
          expression: det.expression,
          validation: det.validation?.map(v => ({ id: v.id, exp: v.expression, msg: v.errorMessage }))
        });
      }
    }
  }
}

checkDependencies().catch(console.error);
