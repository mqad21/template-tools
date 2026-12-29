const { getComponentDetail, saveQuestion, listComponents } = require('./core/api.js');

async function run() {
  const secId = 'aca2aaed-ce1f-42da-8e86-0bf0dd931ae4';
  const parentPekerja = '44ddfffd-41f0-4a14-bd39-3282c09eb792';

  // 1. Update C1.1 lokasi_bekerja -> Type 26 (Radio)
  const res1 = await getComponentDetail('799bfade-97b1-4e1a-9fd5-2b1347dd56e9');
  const c1 = res1.data;
  c1.questionTypeId = 26;
  c1.type = 26;
  c1.componentOption = [
    { label: 'Di Lokasi Event', value: '1', open: false },
    { label: 'Di Rumah', value: '2', open: false },
    { label: 'Lainnya', value: '3', open: true }
  ];
  c1.parentId = parentPekerja;
  await saveQuestion(c1);
  console.log('C1.1 lokasi_bekerja updated to Radio (Type 26).');

  // 2. Tambah C1.1.a lokasi_bekerja_lainnya jika belum ada
  const pComps = await listComponents(secId);
  const rosterP = pComps.data.find(x => x.dataKey === 'roster_pekerja');
  const hasLainnya = (rosterP.children || []).some(x => x.dataKey === 'lokasi_bekerja_lainnya');
  if (!hasLainnya) {
    const c1_lainnya = {
      sectionId: secId,
      parentId: parentPekerja,
      position: 2,
      dataKey: 'lokasi_bekerja_lainnya',
      label: '<span class="q-num">C1.1.a</span> - Lokasi bekerja lainnya, sebutkan',
      questionTypeId: 25,
      type: 25,
      required: true,
      enableCondition: "getValue('lokasi_bekerja@$ROW$') == '3'",
      componentVar: ['lokasi_bekerja']
    };
    await saveQuestion(c1_lainnya);
    console.log('C1.1.a lokasi_bekerja_lainnya created.');
  }
}

run().catch(console.error);
