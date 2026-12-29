const { getComponentDetail, saveQuestion } = require('./core/api');

async function updateJenisUsaha() {
  const compId = 'bf622880-e604-49db-af77-3cbcaaf6d3b7';
  const detail = await getComponentDetail(compId);
  const comp = detail.data || detail;

  console.log('Current options:', JSON.stringify(comp.componentOption, null, 2));

  comp.componentOption = [
    {
      value: '1',
      label: '<span data-id="(1) Usaha makanan/minuman" data-en="(1) Food / beverage business">(1) Usaha makanan/minuman</span>',
      description: '',
      open: false
    },
    {
      value: '2',
      label: '<span data-id="(2) Usaha Non Makanan/minuman" data-en="(2) Non-food / beverage business">(2) Usaha Non Makanan/minuman</span>',
      description: '',
      value: '2',
      open: false
    }
  ];

  const res = await saveQuestion(comp);
  console.log('Save result:', res.success ? 'SUCCESS' : res);

  const after = await getComponentDetail(compId);
  console.log('Updated options:', JSON.stringify(after.data?.componentOption, null, 2));
}

updateJenisUsaha().catch(console.error);
