const { listSections, listComponents, getComponentDetail } = require('./core/api');

async function inspectUsaha() {
  const templateId = '7bfda65f-c49a-4dbd-a0dd-6545a0c2b0b1';
  console.log('Fetching sections for template:', templateId);
  const sections = (await listSections(templateId)).data || [];
  console.log('Sections:');
  sections.sort((a, b) => a.position - b.position).forEach(s => {
    console.log(`- [pos ${s.position}] ${s.dataKey} (${s.id})`);
  });

  for (const s of sections) {
    const comps = (await listComponents(s.id)).data || [];
    for (const c of comps) {
      if (c.dataKey.toLowerCase().includes('usaha') || c.dataKey.toLowerCase().includes('jenis') || c.dataKey.toLowerCase().includes('makanan')) {
        const det = (await getComponentDetail(c.id)).data;
        console.log(`\nFound component in ${s.dataKey}:`, {
          id: det.id,
          dataKey: det.dataKey,
          type: det.questionTypeId,
          label: det.label,
          typeOption: det.typeOption,
          options: det.componentOption
        });
      }
    }
  }
}

inspectUsaha().catch(console.error);
