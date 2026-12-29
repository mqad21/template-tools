const fs = require('fs');
const path = require('path');
const {
  listSections,
  listComponents,
  getComponentDetail,
  saveQuestion,
  moveSectionPosition,
  compileTemplate,
  fetchDevelopFile
} = require('./core/api');

function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function run() {
  const templateId = '02253659-12a6-4889-b66a-ac4e9c218d4d';
  const tmplPath = path.join(__dirname, '..', 'templates', templateId, 'template.json');
  const tmpl = JSON.parse(fs.readFileSync(tmplPath, 'utf8'));

  const secPengantar = tmpl.components[0].find(s => s.dataKey === 'pengantar');
  if (!secPengantar) {
    throw new Error('Seksi pengantar tidak ditemukan di local template.');
  }

  const sp = secPengantar.components.flat().find(c => c.dataKey === 'salam_pembuka');
  const tp = secPengantar.components.flat().find(c => c.dataKey === 'teks_pengantar');

  const greetingExpr = "new Date().getHours() >= 4 && new Date().getHours() < 11 ? { id: 'Selamat pagi', en: 'Good morning' } : new Date().getHours() >= 11 && new Date().getHours() < 15 ? { id: 'Selamat siang', en: 'Good afternoon' } : new Date().getHours() >= 15 && new Date().getHours() < 18 ? { id: 'Selamat sore', en: 'Good afternoon' } : { id: 'Selamat malam', en: 'Good evening' }";

  sp.type = 4;
  sp.questionTypeId = 4;
  sp.expression = greetingExpr;

  tp.labelVariable = [
    {
      variable: 'salam_pembuka',
      value: "getValue('salam_pembuka')"
    }
  ];

  // Ganti span id txt_greeting_time dengan $salam_pembuka
  // dan pastikan tidak ada script atau event onerror di img
  let newLabel = tp.label;
  newLabel = newLabel.replace(/<span id="txt_greeting_time"[\s\S]*?<\/span>/, '$salam_pembuka');
  newLabel = newLabel.replace(/<img[^>]*>/gi, '');
  tp.label = newLabel;

  fs.writeFileSync(tmplPath, JSON.stringify(tmpl, null, 2), 'utf8');
  console.log('Template lokal berhasil diperbarui.');

  // Ambil metadata komponen seksi pengantar di server
  const secListRes = await listSections(templateId);
  const serverSections = secListRes.data || [];
  const sPengantar = serverSections.find(s => s.dataKey === 'pengantar');
  if (!sPengantar) throw new Error('Seksi pengantar tidak ada di server');

  const compListRes = await listComponents(sPengantar.id);
  const serverComps = compListRes.data || [];

  const sSP = serverComps.find(c => c.dataKey === 'salam_pembuka');
  const sTP = serverComps.find(c => c.dataKey === 'teks_pengantar');

  if (!sSP || !sTP) throw new Error('Komponen salam_pembuka atau teks_pengantar tidak ditemukan di server');

  const detSP = await getComponentDetail(sSP.id);
  const detTP = await getComponentDetail(sTP.id);

  console.log('Menyimpan salam_pembuka ke server...');
  await saveQuestion({
    ...(detSP.data || {}),
    id: sSP.id,
    sectionId: sPengantar.id,
    dataKey: 'salam_pembuka',
    type: 2,
    questionTypeId: 4,
    expression: greetingExpr,
    required: false
  });
  console.log('salam_pembuka tersimpan.');

  console.log('Menyimpan teks_pengantar ke server...');
  await saveQuestion({
    ...(detTP.data || {}),
    id: sTP.id,
    sectionId: sPengantar.id,
    dataKey: 'teks_pengantar',
    label: newLabel,
    type: 2,
    questionTypeId: 3,
    labelVariable: [
      {
        variable: 'salam_pembuka',
        value: "getValue('salam_pembuka')"
      }
    ],
    required: false
  });
  console.log('teks_pengantar tersimpan.');

  // Pastikan urutan seksi tetap tepat 0..5
  const desiredKeys = [
    'pengantar',
    'pengenalan_tempat',
    'profil_rt',
    'keterlibatan_event',
    'dampak_ekonomi',
    'catatan_seksi'
  ];

  console.log('Memverifikasi urutan seksi di server...');
  for (let i = 0; i < desiredKeys.length; i++) {
    const k = desiredKeys[i];
    const s = serverSections.find(sec => sec.dataKey === k);
    if (s) {
      await moveSectionPosition({ id: s.id, position: i });
      await delay(150);
    }
  }

  console.log('Memicu kompilasi server...');
  const compRes = await compileTemplate(templateId);
  console.log('Hasil compile server:', compRes.message || 'Sukses');

  console.log('Mengunduh develop file...');
  const devFile = await fetchDevelopFile(templateId);
  fs.writeFileSync(tmplPath, JSON.stringify(devFile, null, 2), 'utf8');
  console.log('Selesai!');
}

run().catch(err => {
  console.error('Error:', err);
  process.exit(1);
});
