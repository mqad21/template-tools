const crypto = require('crypto');
const { listComponents, getComponentDetail, saveQuestion, compileTemplate, fetchDevelopFile } = require('./core/api');

async function main() {
  const templateId = 'ca1eaacf-e770-40ea-97ed-c92f46b42af1';
  const sectionId = 'dd536d36-ca2d-495e-b4d7-4409752a790a'; // bagian2

  console.log('1. Checking section 2 components...');
  const compsRes = await listComponents(sectionId);
  const comps = compsRes.data || compsRes;

  const r18Comp = comps.find(c => c.dataKey === 'angkutan_digunakan');
  if (!r18Comp) {
    throw new Error('angkutan_digunakan not found');
  }

  const r18DetailRes = await getComponentDetail(r18Comp.id);
  const r18 = r18DetailRes.data || r18DetailRes;

  const varDataKey = 'var_opt_angkutan';
  const existingVar = comps.find(c => c.dataKey === varDataKey);

  const varExpression = `(function() {
  let kab = getValue('kabupaten_tinggal');
  let val = Array.isArray(kab) ? kab[0]?.value : (kab?.value || kab);
  let isBanyuwangi = String(val) === '3510';

  let allOptions = [
    { value: '1', label: '<span data-id="(1) Angkutan udara" data-en="(1) Air transportation">(1) Angkutan udara</span>' },
    { value: '2', label: '<span data-id="(2) Angkutan laut" data-en="(2) Sea transportation">(2) Angkutan laut</span>' },
    { value: '3', label: '<span data-id="(3) Angkutan sungai, danau, dan penyeberangan" data-en="(3) River, lake, and ferry transportation">(3) Angkutan sungai, danau, dan penyeberangan</span>' },
    { value: '4', label: '<span data-id="(4) Angkutan darat – kereta api/listrik" data-en="(4) Land transportation – train/electric train">(4) Angkutan darat – kereta api/listrik</span>' },
    { value: '5', label: '<span data-id="(5) Angkutan darat – umum/online" data-en="(5) Land transportation – public/ride-hailing">(5) Angkutan darat – umum/online</span>' },
    { value: '6', label: '<span data-id="(6) Angkutan darat – pribadi" data-en="(6) Land transportation – private vehicle">(6) Angkutan darat – pribadi</span>' },
    { value: '7', label: '<span data-id="(7) Angkutan darat – sewa tanpa sopir" data-en="(7) Land transportation – rental without driver">(7) Angkutan darat – sewa tanpa sopir</span>' }
  ];

  if (isBanyuwangi) {
    return allOptions.filter(function(opt) {
      return ['4', '5', '6', '7'].indexOf(opt.value) !== -1;
    });
  }
  return allOptions;
})()`;

  console.log('2. Saving variable component', varDataKey);
  const varPayload = {
    id: existingVar?.id || crypto.randomUUID(),
    label: 'Opsi Angkutan Digunakan (Dinamis)',
    sectionId: sectionId,
    questionTypeId: 4,
    dataKey: varDataKey,
    expression: varExpression,
    componentVar: 'kabupaten_tinggal',
    render: false,
    renderType: '1',
    required: false,
    position: r18.position, // place right before or same position before reorder
    validation: [],
    componentOption: [],
    defaultValue: [],
    labelVariable: [],
    dsParentConditions: []
  };

  const saveVarRes = await saveQuestion(varPayload);
  console.log('Save variable result:', saveVarRes);

  console.log('3. Updating rincian 18 (angkutan_digunakan)...');
  // Update r18: set typeOption = 3, sourceOption = varDataKey
  const r18Payload = {
    ...r18,
    typeOption: 3,
    sourceOption: varDataKey
  };

  const saveR18Res = await saveQuestion(r18Payload);
  console.log('Save R18 result:', saveR18Res);

  console.log('Done saving questions. Next compile template...');
}

main().catch(console.error);
