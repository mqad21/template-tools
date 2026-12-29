const fs = require('fs');
const path = require('path');
const {
  listSections,
  listComponents,
  getComponentDetail,
  saveQuestion,
  deleteComponent,
  moveComponentSubsection,
  moveSectionPosition,
  compileTemplate,
  fetchDevelopFile
} = require('../../tools/core/api');

function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function cleanInnerString(s) {
  if (!s) return s;
  // Pola (1) atau (12)
  if (/^\s*\(\d+\)\.?\s*[-–]?\s*/.test(s)) {
    return s.replace(/^\s*\(\d+\)\.?\s*[-–]?\s*/, '').trim();
  }
  // Pola 1 - atau 1. tapi BUKAN rentang angka seperti 1 - 3 tahun atau 1 - < 3
  if (/^\s*\d+[\.\)]\s+/.test(s)) {
    return s.replace(/^\s*\d+[\.\)]\s+/, '').trim();
  }
  if (/^\s*\d+\s+[-–]\s+[A-Za-z<>=]/.test(s)) {
    return s.replace(/^\s*\d+\s+[-–]\s+/, '').trim();
  }
  return s.trim();
}

function cleanOptionText(txt) {
  if (typeof txt !== 'string') return txt;
  return txt.replace(/<span\s+data-id=\"([^\"]*)\"\s+data-en=\"([^\"]*)\">([\s\S]*?)<\/span>/g, (match, dataId, dataEn, inner) => {
    const cleanInner = cleanInnerString(inner);
    const cleanId = cleanInnerString(dataId);
    const cleanEn = cleanInnerString(dataEn);
    return `<span data-id="${cleanId}" data-en="${cleanEn}">${cleanInner}</span>`;
  });
}

async function run() {
  const templateId = '02253659-12a6-4889-b66a-ac4e9c218d4d';
  console.log(`=== MEMULAI REVISI TEMPLATE ${templateId} ===`);

  const secRes = await listSections(templateId);
  const sections = secRes.data;
  console.log(`Ditemukan ${sections.length} seksi.`);

  const secA = sections.find(s => s.dataKey === 'pengenalan_tempat');
  const secB = sections.find(s => s.dataKey === 'profil_rt');
  const secC = sections.find(s => s.dataKey === 'keterlibatan_event');
  const secD = sections.find(s => s.dataKey === 'dampak_ekonomi');
  const secE = sections.find(s => s.dataKey === 'catatan_seksi');

  // ==========================================
  // 1. SEKSI A: Drop A4 lama_tinggal
  // ==========================================
  console.log('\n--- 1. Merevisi Seksi A (Pengenalan Tempat) ---');
  const compsA = (await listComponents(secA.id)).data || [];
  const lamaTinggalComp = compsA.find(c => c.dataKey === 'lama_tinggal');
  if (lamaTinggalComp) {
    console.log(`Menghapus A4 lama_tinggal (id: ${lamaTinggalComp.id})...`);
    await deleteComponent(lamaTinggalComp.id);
    console.log('Berhasil menghapus A4.');
  }

  // Bersihkan option di Seksi A (kecamatan, jarak_lokasi_event, dll)
  for (const c of compsA) {
    if (c.dataKey === 'lama_tinggal') continue;
    const detRes = await getComponentDetail(c.id);
    const det = detRes.data;
    if (det.componentOption && det.componentOption.length > 0) {
      let changed = false;
      det.componentOption.forEach(o => {
        const cleaned = cleanOptionText(o.label);
        if (cleaned !== o.label) {
          o.label = cleaned;
          changed = true;
        }
      });
      if (changed) {
        await saveQuestion(det);
        console.log(`Opsi ${c.dataKey} dibersihkan dari nomor.`);
      }
    }
  }

  // ==========================================
  // 2. SEKSI B: Profil RT & Nested B2
  // ==========================================
  console.log('\n--- 2. Merevisi Seksi B (Profil RT & Nested B2) ---');
  const compsB = (await listComponents(secB.id)).data || [];
  const compBMap = {};
  compsB.forEach(c => compBMap[c.dataKey] = c);

  // Buat / Update ada_art_manfaat (Radio type 26)
  console.log('Menyimpan pertanyaan: ada_art_manfaat...');
  const existingAdaArt = compBMap['ada_art_manfaat'];
  const resAdaArt = await saveQuestion({
    id: existingAdaArt?.id || undefined,
    sectionId: secB.id,
    dataKey: 'ada_art_manfaat',
    label: 'Apakah ada anggota rumah tangga yang menerima manfaat (terdampak secara ekonomi) event gandrung sewu?',
    questionTypeId: 26,
    type: 2,
    required: true,
    parentId: null,
    componentOption: [
      { value: '1', label: '<span data-id="Ya" data-en="Yes">Ya</span>', isDeleted: false },
      { value: '2', label: '<span data-id="Tidak" data-en="No">Tidak</span>', isDeleted: false }
    ]
  });
  const adaArtId = resAdaArt.data?.id || resAdaArt.id;

  // Buat / Update B1 jumlah_art_manfaat (Number type 28)
  console.log('Menyimpan pertanyaan: B1 jumlah_art_manfaat...');
  const existingJmlArt = compBMap['jumlah_art_manfaat'] || compBMap['jumlah_art'];
  const resJmlArt = await saveQuestion({
    id: existingJmlArt?.id || undefined,
    sectionId: secB.id,
    dataKey: 'jumlah_art_manfaat',
    label: '<span class="q-num">B1</span> - Berapa jumlah anggota rumah tangga yang menerima manfaat (terdampak secara ekonomi) event gandrung sewu? (orang)',
    questionTypeId: 28,
    type: 2,
    required: true,
    parentId: null,
    enableCondition: "getValue('ada_art_manfaat')?.[0]?.value == '1' || getValue('ada_art_manfaat') == '1'",
    componentEnable: 'ada_art_manfaat'
  });
  const jmlArtId = resJmlArt.data?.id || resJmlArt.id;

  // Buat / Update B2 tabel_b2 (Nested type 2, tabular: true)
  console.log('Menyimpan tabel nested: B2 tabel_b2...');
  const existingTabelB2 = compBMap['tabel_b2'];
  const resTabelB2 = await saveQuestion({
    id: existingTabelB2?.id || undefined,
    sectionId: secB.id,
    dataKey: 'tabel_b2',
    label: '<span class="q-num">B2</span> - Keterangan Anggota Rumah Tangga dan Keterlibatan dalam Aktivitas Gandrung Sewu',
    questionTypeId: 2,
    type: 2,
    required: false,
    parentId: null,
    tabular: true,
    sourceQuestion: 'jumlah_art_manfaat',
    enableCondition: "Number(getValue('jumlah_art_manfaat')) > 0",
    componentEnable: 'jumlah_art_manfaat'
  });
  const tabelB2Id = resTabelB2.data?.id || resTabelB2.id;

  // Definisikan rincian kolom B2 sebagai child komponen dari tabel_b2
  const b2ChildDefinitions = [
    {
      dataKey: 'no_urut_art',
      label: '<span class="q-num">B2.1</span> - No. Urut ART',
      type: 28,
      required: false
    },
    {
      dataKey: 'nama_art',
      label: '<span class="q-num">B2.2</span> - Nama',
      type: 25,
      required: true
    },
    {
      dataKey: 'jenis_kelamin_art',
      label: '<span class="q-num">B2.3</span> - Jenis Kelamin',
      type: 26,
      required: true,
      options: [
        { value: '1', label: '<span data-id="Laki-laki" data-en="Male">Laki-laki</span>' },
        { value: '2', label: '<span data-id="Perempuan" data-en="Female">Perempuan</span>' }
      ]
    },
    {
      dataKey: 'hubungan_krt',
      label: '<span class="q-num">B2.4</span> - Hubungan dengan Kepala Rumah Tangga',
      type: 27,
      required: true,
      options: [
        { value: '1', label: '<span data-id="Kepala Rumah Tangga" data-en="Head of Household">Kepala Rumah Tangga</span>' },
        { value: '2', label: '<span data-id="Istri/suami" data-en="Spouse (Wife/Husband)">Istri/suami</span>' },
        { value: '3', label: '<span data-id="Anak" data-en="Child">Anak</span>' },
        { value: '4', label: '<span data-id="Menantu" data-en="Son/Daughter-in-law">Menantu</span>' },
        { value: '5', label: '<span data-id="Cucu" data-en="Grandchild">Cucu</span>' },
        { value: '6', label: '<span data-id="Orang tua/mertua" data-en="Parent/Parent-in-law">Orang tua/mertua</span>' },
        { value: '7', label: '<span data-id="Pembantu" data-en="Domestic Helper/Housekeeper">Pembantu</span>' },
        { value: '8', label: '<span data-id="Lainnya" data-en="Other Relative/Non-relative">Lainnya</span>' }
      ]
    },
    {
      dataKey: 'umur_art',
      label: '<span class="q-num">B2.5</span> - Umur (tahun)',
      type: 28,
      required: true
    },
    {
      dataKey: 'pendidikan_tertinggi',
      label: '<span class="q-num">B2.6</span> - Pendidikan Tertinggi yang Ditamatkan',
      type: 27,
      required: true,
      options: [
        { value: '1', label: '<span data-id="Tidak/belum sekolah" data-en="No formal schooling / Not yet in school">Tidak/belum sekolah</span>' },
        { value: '2', label: '<span data-id="SD/sederajat" data-en="Primary school / Equivalent">SD/sederajat</span>' },
        { value: '3', label: '<span data-id="SMP/sederajat" data-en="Junior high school / Equivalent">SMP/sederajat</span>' },
        { value: '4', label: '<span data-id="SMA/SMK/sederajat" data-en="Senior high school / Vocational / Equivalent">SMA/SMK/sederajat</span>' },
        { value: '5', label: '<span data-id="Diploma/S1" data-en="Diploma (D1-D4) / Bachelor (S1)">Diploma/S1</span>' },
        { value: '6', label: '<span data-id="S2 atau lebih" data-en="Master (S2) / Doctorate (S3) or higher">S2 atau lebih</span>' }
      ]
    },
    {
      dataKey: 'pekerjaan_utama',
      label: '<span class="q-num">B2.7</span> - Kegiatan/Pekerjaan Utama',
      type: 27,
      required: true,
      options: [
        { value: '1', label: '<span data-id="Tidak bekerja/mengurus rumah tangga" data-en="Not working / Homemaker">Tidak bekerja/mengurus rumah tangga</span>' },
        { value: '2', label: '<span data-id="Pelajar/mahasiswa" data-en="Student / College student">Pelajar/mahasiswa</span>' },
        { value: '3', label: '<span data-id="PNS/TNI/Polri" data-en="Civil servant / Military / Police">PNS/TNI/Polri</span>' },
        { value: '4', label: '<span data-id="Pegawai swasta" data-en="Private company employee">Pegawai swasta</span>' },
        { value: '5', label: '<span data-id="Usaha sendiri/perdagangan" data-en="Self-employed / Trading / Business owner">Usaha sendiri/perdagangan</span>' },
        { value: '6', label: '<span data-id="Jasa/pariwisata" data-en="Services / Tourism sector">Jasa/pariwisata</span>' },
        { value: '7', label: '<span data-id="Pertanian/perikanan" data-en="Agriculture / Fisheries / Farming">Pertanian/perikanan</span>' },
        { value: '8', label: '<span data-id="Pekerja lepas/harian" data-en="Freelancer / Casual daily worker">Pekerja lepas/harian</span>' },
        { value: '9', label: '<span data-id="Lainnya, sebutkan" data-en="Other, specify">Lainnya, sebutkan</span>' }
      ]
    },
    {
      dataKey: 'pekerjaan_utama_lainnya',
      label: '<span class="q-num">B2.7.a</span> - Kegiatan/pekerjaan utama lainnya, sebutkan',
      type: 25,
      required: true,
      enableCondition: "getValue('pekerjaan_utama')?.[0]?.value == '9' || getValue('pekerjaan_utama') == '9'",
      componentEnable: 'pekerjaan_utama'
    },
    {
      dataKey: 'keterlibatan_gandrung',
      label: '<span class="q-num">B2.8</span> - Keterlibatan dalam Aktivitas Gandrung Sewu',
      type: 26,
      required: true,
      options: [
        { value: '1', label: '<span data-id="Pekerja dalam naungan Gandrung Sewu" data-en="Worker officially under Gandrung Sewu organization">Pekerja dalam naungan Gandrung Sewu</span>' },
        { value: '2', label: '<span data-id="Pekerja di luar naungan Gandrung Sewu" data-en="Worker outside official Gandrung Sewu organization">Pekerja di luar naungan Gandrung Sewu</span>' },
        { value: '3', label: '<span data-id="Berusaha (Tenant/Pelaku Usaha)" data-en="Entrepreneur / Business operator / Tenant">Berusaha (Tenant/Pelaku Usaha)</span>' },
        { value: '4', label: '<span data-id="Tidak terlibat" data-en="Not involved">Tidak terlibat</span>' }
      ]
    },
    {
      dataKey: 'periode_keterlibatan',
      label: '<span class="q-num">B2.9</span> - Periode Keterlibatan dalam Aktivitas Gandrung Sewu',
      type: 25,
      required: true,
      enableCondition: "['1','2','3'].includes(getValue('keterlibatan_gandrung')?.[0]?.value || getValue('keterlibatan_gandrung'))",
      componentEnable: 'keterlibatan_gandrung'
    }
  ];

  for (let i = 0; i < b2ChildDefinitions.length; i++) {
    const cDef = b2ChildDefinitions[i];
    const existing = compBMap[cDef.dataKey];
    let existingDetail = null;
    if (existing) {
      existingDetail = (await getComponentDetail(existing.id)).data;
    }

    const payload = {
      ...(existingDetail || {}),
      id: existing?.id || undefined,
      sectionId: secB.id,
      parentId: tabelB2Id,
      position: i + 1,
      type: 2,
      questionTypeId: cDef.type,
      dataKey: cDef.dataKey,
      label: cDef.label,
      required: cDef.required,
      enableCondition: cDef.enableCondition || null,
      componentEnable: cDef.componentEnable || null
    };

    if (cDef.options) {
      payload.componentOption = cDef.options.map(o => ({
        value: String(o.value),
        label: o.label,
        isDeleted: false
      }));
    }

    const saveRes = await saveQuestion(payload);
    const savedId = existing?.id || saveRes.data?.id || saveRes.id;
    await moveComponentSubsection({ id: savedId, position: i, parentId: tabelB2Id });
    console.log(`Child B2 tersimpan: ${cDef.dataKey} (parentId: ${tabelB2Id})`);
  }

  // Buat Filter Variables untuk pekerja dan pengusaha di Seksi B
  console.log('Menyimpan filter variable: filter_art_pekerja...');
  const existingFltPekerja = compBMap['filter_art_pekerja'];
  await saveQuestion({
    id: existingFltPekerja?.id || undefined,
    sectionId: secB.id,
    parentId: null,
    dataKey: 'filter_art_pekerja',
    label: 'Filter ART Pekerja',
    questionTypeId: 4,
    type: 2,
    render: false,
    expression: "const jml = Number(getValue('jumlah_art_manfaat')) || 0;\nconst res = [];\nfor (let i = 1; i <= jml; i++) {\n  const ket = getValue('keterlibatan_gandrung#' + i)?.[0]?.value || getValue('keterlibatan_gandrung#' + i);\n  if (ket === '1' || ket === '2') {\n    const nama = getValue('nama_art#' + i) || ('ART ' + i);\n    res.push({ value: String(i), label: i + '. ' + nama });\n  }\n}\nres;",
    componentVar: 'jumlah_art_manfaat,keterlibatan_gandrung,nama_art'
  });

  console.log('Menyimpan filter variable: filter_art_pengusaha...');
  const existingFltPengusaha = compBMap['filter_art_pengusaha'];
  await saveQuestion({
    id: existingFltPengusaha?.id || undefined,
    sectionId: secB.id,
    parentId: null,
    dataKey: 'filter_art_pengusaha',
    label: 'Filter ART Pengusaha',
    questionTypeId: 4,
    type: 2,
    render: false,
    expression: "const jml = Number(getValue('jumlah_art_manfaat')) || 0;\nconst res = [];\nfor (let i = 1; i <= jml; i++) {\n  const ket = getValue('keterlibatan_gandrung#' + i)?.[0]?.value || getValue('keterlibatan_gandrung#' + i);\n  if (ket === '3') {\n    const nama = getValue('nama_art#' + i) || ('ART ' + i);\n    res.push({ value: String(i), label: i + '. ' + nama });\n  }\n}\nres;",
    componentVar: 'jumlah_art_manfaat,keterlibatan_gandrung,nama_art'
  });

  // Bersihkan option di status_tempat_tinggal dan pendapatan_per_bulan
  for (const k of ['status_tempat_tinggal', 'pendapatan_per_bulan']) {
    const comp = compBMap[k];
    if (comp) {
      const det = (await getComponentDetail(comp.id)).data;
      if (det.componentOption) {
        det.componentOption.forEach(o => o.label = cleanOptionText(o.label));
        await saveQuestion(det);
        console.log(`Opsi ${k} dibersihkan dari nomor.`);
      }
    }
  }

  // Hapus divider_anggota_rt jika ada karena tabel B2 sudah mandiri
  if (compBMap['divider_anggota_rt']) {
    await deleteComponent(compBMap['divider_anggota_rt'].id);
    console.log('divider_anggota_rt dihapus.');
  }

  // ==========================================
  // 3. SEKSI C: Bersihkan nomor opsi
  // ==========================================
  console.log('\n--- 3. Membersihkan nomor opsi di Seksi C ---');
  const compsC = (await listComponents(secC.id)).data || [];
  for (const c of compsC) {
    const det = (await getComponentDetail(c.id)).data;
    if (det.componentOption && det.componentOption.length > 0) {
      let changed = false;
      det.componentOption.forEach(o => {
        const cleaned = cleanOptionText(o.label);
        if (cleaned !== o.label) {
          o.label = cleaned;
          changed = true;
        }
      });
      if (changed) {
        await saveQuestion(det);
        console.log(`Opsi ${c.dataKey} dibersihkan dari nomor.`);
      }
    }
  }

  // ==========================================
  // 4. SEKSI D: Dampak Ekonomi (Nested D1 Pekerja & D2 Pengusaha)
  // ==========================================
  console.log('\n--- 4. Merevisi Seksi D (D1 Roster Pekerja & D2 Nested Pengusaha) ---');
  const compsD = (await listComponents(secD.id)).data || [];
  const compDMap = {};
  compsD.forEach(c => compDMap[c.dataKey] = c);

  // Hapus tambahan_pendapatan jika ada
  if (compDMap['tambahan_pendapatan']) {
    await deleteComponent(compDMap['tambahan_pendapatan'].id);
    console.log('tambahan_pendapatan dihapus.');
  }
  // Hapus divider_pekerja_event & nama_pekerja
  if (compDMap['divider_pekerja_event']) await deleteComponent(compDMap['divider_pekerja_event'].id);
  if (compDMap['nama_pekerja']) await deleteComponent(compDMap['nama_pekerja'].id);
  // Hapus divider_usaha_event & nama_pengusaha
  if (compDMap['divider_usaha_event']) await deleteComponent(compDMap['divider_usaha_event'].id);
  if (compDMap['nama_pengusaha']) await deleteComponent(compDMap['nama_pengusaha'].id);

  // Buat / Update D1 roster_pekerja (Nested type 2, tabular: false, sourceQuestion: "filter_art_pekerja")
  console.log('Menyimpan roster nested: D1 roster_pekerja...');
  const existingRosterPekerja = compDMap['roster_pekerja'];
  const resRosterPekerja = await saveQuestion({
    id: existingRosterPekerja?.id || undefined,
    sectionId: secD.id,
    dataKey: 'roster_pekerja',
    label: '<span class="q-num">D1</span> - Keterangan Anggota Rumah Tangga yang Terlibat Sebagai Pekerja Aktivitas Gandrung Sewu',
    questionTypeId: 2,
    type: 2,
    required: false,
    parentId: null,
    tabular: false,
    sourceQuestion: 'filter_art_pekerja',
    enableCondition: "(getValue('filter_art_pekerja') || []).length > 0",
    componentEnable: 'filter_art_pekerja'
  });
  const rosterPekerjaId = resRosterPekerja.data?.id || resRosterPekerja.id;

  // Rincian child D1 pekerja
  const d1ChildDefinitions = [
    {
      dataKey: 'lokasi_bekerja',
      label: '<span class="q-num">D1.1</span> - Tempat/lokasi bekerja',
      type: 25,
      required: true
    },
    {
      dataKey: 'jenis_pekerjaan',
      label: '<span class="q-num">D1.2</span> - Jenis pekerjaan',
      type: 25,
      required: true
    },
    {
      dataKey: 'deskripsi_pekerjaan',
      label: '<span class="q-num">D1.3</span> - Deskripsi pekerjaan yang dilakukan',
      type: 25,
      required: true
    },
    {
      dataKey: 'jam_kerja_harian',
      label: '<span class="q-num">D1.4</span> - Rata-rata jam kerja per hari (jam)',
      type: 38,
      required: true
    },
    {
      dataKey: 'ikut_pelatihan',
      label: '<span class="q-num">D1.5</span> - Apakah sebelum melakukan pekerjaan tersebut dilakukan training?',
      type: 26,
      required: true,
      options: [
        { value: '1', label: '<span data-id="Ya" data-en="Yes">Ya</span>' },
        { value: '2', label: '<span data-id="Tidak" data-en="No">Tidak</span>' }
      ]
    },
    {
      dataKey: 'nama_pelatihan',
      label: '<span class="q-num">D1.5.a</span> - Jika ya, sebutkan training yang dilakukan',
      type: 25,
      required: true,
      enableCondition: "getValue('ikut_pelatihan')?.[0]?.value == '1' || getValue('ikut_pelatihan') == '1'",
      componentEnable: 'ikut_pelatihan'
    },
    {
      dataKey: 'upah_pekerja',
      label: '<span class="q-num">D1.6</span> - Total upah/gaji selama keterlibatan event Gandrung Sewu (Rp)',
      type: 28,
      required: true
    },
    {
      dataKey: 'upah_ditinggalkan',
      label: '<span class="q-num">D1.7</span> - Jika sebelumnya melakukan pekerjaan rutin, berapa rata-rata upah/gaji dari pekerjaan rutin tersebut? (Rp)',
      type: 28,
      required: false
    },
    {
      dataKey: 'alasan_beralih_pekerjaan',
      label: '<span class="q-num">D1.8</span> - Jika sebelumnya sudah bekerja, sebutkan alasan beralih pekerjaan saat ini',
      type: 25,
      required: false
    }
  ];

  for (let i = 0; i < d1ChildDefinitions.length; i++) {
    const cDef = d1ChildDefinitions[i];
    const existing = compDMap[cDef.dataKey];
    let existingDetail = null;
    if (existing) {
      existingDetail = (await getComponentDetail(existing.id)).data;
    }

    const payload = {
      ...(existingDetail || {}),
      id: existing?.id || undefined,
      sectionId: secD.id,
      parentId: rosterPekerjaId,
      position: i + 1,
      type: 2,
      questionTypeId: cDef.type,
      dataKey: cDef.dataKey,
      label: cDef.label,
      required: cDef.required,
      enableCondition: cDef.enableCondition || null,
      componentEnable: cDef.componentEnable || null
    };

    if (cDef.options) {
      payload.componentOption = cDef.options.map(o => ({
        value: String(o.value),
        label: o.label,
        isDeleted: false
      }));
    }

    const saveRes = await saveQuestion(payload);
    const savedId = existing?.id || saveRes.data?.id || saveRes.id;
    await moveComponentSubsection({ id: savedId, position: i, parentId: rosterPekerjaId });
    console.log(`Child D1 tersimpan: ${cDef.dataKey} (parentId: ${rosterPekerjaId})`);
  }

  // Buat / Update D2 nested_usaha (Nested type 2, tabular: false, sourceQuestion: "filter_art_pengusaha")
  console.log('Menyimpan nested: D2 nested_usaha...');
  const existingNestedUsaha = compDMap['nested_usaha'];
  const resNestedUsaha = await saveQuestion({
    id: existingNestedUsaha?.id || undefined,
    sectionId: secD.id,
    dataKey: 'nested_usaha',
    label: '<span class="q-num">D2</span> - Keterangan Anggota Rumah Tangga yang menjadi Pengusaha dalam Aktivitas Gandrung Sewu',
    questionTypeId: 2,
    type: 2,
    required: false,
    parentId: null,
    tabular: false,
    sourceQuestion: 'filter_art_pengusaha',
    enableCondition: "(getValue('filter_art_pengusaha') || []).length > 0",
    componentEnable: 'filter_art_pengusaha'
  });
  const nestedUsahaId = resNestedUsaha.data?.id || resNestedUsaha.id;

  // Rincian child D2 usaha
  const d2ChildDefinitions = [
    {
      dataKey: 'lapangan_usaha',
      label: '<span class="q-num">D2.1</span> - Lapangan usaha yang dijalankan selama event',
      type: 29,
      required: true,
      options: [
        { value: '1', label: '<span data-id="Menjual makanan/minuman" data-en="Selling food / beverages">Menjual makanan/minuman</span>' },
        { value: '2', label: '<span data-id="Menjual souvenir/aksesoris/cinderamata" data-en="Selling souvenirs / accessories">Menjual souvenir/aksesoris/cinderamata</span>' },
        { value: '3', label: '<span data-id="Menyewakan tempat parkir kendaraan" data-en="Operating parking rental">Menyewakan tempat parkir kendaraan</span>' },
        { value: '4', label: '<span data-id="Menyewakan kendaraan (mobil/motor/sepeda)" data-en="Renting vehicles">Menyewakan kendaraan (mobil/motor/sepeda)</span>' },
        { value: '5', label: '<span data-id="Menyewakan rumah/kamar/homestay/kost" data-en="Renting house/rooms">Menyewakan rumah/kamar/homestay/kost</span>' },
        { value: '6', label: '<span data-id="Menyewakan perlengkapan/tenda/sound/kursi" data-en="Renting equipment">Menyewakan perlengkapan/tenda/sound/kursi</span>' },
        { value: '7', label: '<span data-id="Jasa pemandu/foto/hiburan" data-en="Tour guide / photo / entertainment services">Jasa pemandu/foto/hiburan</span>' },
        { value: '8', label: '<span data-id="Lainnya, sebutkan" data-en="Other, specify">Lainnya, sebutkan</span>' }
      ]
    },
    {
      dataKey: 'usaha_makanan_minuman',
      label: '<span class="q-num">D2.1.a</span> - Menjual makanan/minuman berupa',
      type: 25,
      required: true,
      enableCondition: "(getValue('lapangan_usaha') || []).some(x => (x.value || x) == '1')",
      componentEnable: 'lapangan_usaha'
    },
    {
      dataKey: 'usaha_souvenir',
      label: '<span class="q-num">D2.1.b</span> - Menjual souvenir/aksesoris berupa',
      type: 25,
      required: true,
      enableCondition: "(getValue('lapangan_usaha') || []).some(x => (x.value || x) == '2')",
      componentEnable: 'lapangan_usaha'
    },
    {
      dataKey: 'luas_tempat_parkir',
      label: '<span class="q-num">D2.1.c</span> - Menyewakan tempat parkir dengan luas (m2)',
      type: 28,
      required: true,
      enableCondition: "(getValue('lapangan_usaha') || []).some(x => (x.value || x) == '3')",
      componentEnable: 'lapangan_usaha'
    },
    {
      dataKey: 'jumlah_sewa_kendaraan',
      label: '<span class="q-num">D2.1.d</span> - Menyewakan kendaraan (jumlah unit)',
      type: 28,
      required: true,
      enableCondition: "(getValue('lapangan_usaha') || []).some(x => (x.value || x) == '4')",
      componentEnable: 'lapangan_usaha'
    },
    {
      dataKey: 'jumlah_sewa_kamar',
      label: '<span class="q-num">D2.1.e</span> - Menyewakan rumah/kamar (jumlah)',
      type: 28,
      required: true,
      enableCondition: "(getValue('lapangan_usaha') || []).some(x => (x.value || x) == '5')",
      componentEnable: 'lapangan_usaha'
    },
    {
      dataKey: 'satuan_sewa_kamar',
      label: '<span class="q-num">D2.1.e_sat</span> - Satuan jumlah sewa rumah/kamar',
      type: 26,
      required: true,
      enableCondition: "(getValue('lapangan_usaha') || []).some(x => (x.value || x) == '5')",
      componentEnable: 'lapangan_usaha',
      options: [
        { value: '1', label: '<span data-id="Unit" data-en="Unit">Unit</span>' },
        { value: '2', label: '<span data-id="Kamar" data-en="Room">Kamar</span>' }
      ]
    },
    {
      dataKey: 'sewa_perlengkapan',
      label: '<span class="q-num">D2.1.f</span> - Menyewakan perlengkapan berupa',
      type: 25,
      required: true,
      enableCondition: "(getValue('lapangan_usaha') || []).some(x => (x.value || x) == '6')",
      componentEnable: 'lapangan_usaha'
    },
    {
      dataKey: 'jasa_wisata_hiburan',
      label: '<span class="q-num">D2.1.g</span> - Jasa pemandu/foto/hiburan berupa',
      type: 25,
      required: true,
      enableCondition: "(getValue('lapangan_usaha') || []).some(x => (x.value || x) == '7')",
      componentEnable: 'lapangan_usaha'
    },
    {
      dataKey: 'lapangan_usaha_lainnya',
      label: '<span class="q-num">D2.1.h</span> - Lapangan usaha lainnya, sebutkan',
      type: 25,
      required: true,
      enableCondition: "(getValue('lapangan_usaha') || []).some(x => (x.value || x) == '8')",
      componentEnable: 'lapangan_usaha'
    },
    {
      dataKey: 'lokasi_usaha',
      label: '<span class="q-num">D2.2</span> - Lokasi/tempat usaha',
      type: 25,
      required: true
    },
    {
      dataKey: 'jam_operasional_usaha',
      label: '<span class="q-num">D2.3</span> - Waktu buka dan tutup usaha',
      type: 25,
      required: true
    },
    {
      dataKey: 'periode_kegiatan_usaha',
      label: '<span class="q-num">D2.4</span> - Periode tanggal kegiatan tersebut dilakukan',
      type: 25,
      required: true
    },
    {
      dataKey: 'omzet_usaha_event',
      label: '<span class="q-num">D2.5</span> - Berapa pendapatan/omzet usaha selama pelaksanaan Gandrung Sewu? (Rp)',
      type: 28,
      required: true
    },
    {
      dataKey: 'pengeluaran_usaha_event',
      label: '<span class="q-num">D2.6</span> - Berapa pengeluaran usaha selama pelaksanaan Gandrung Sewu? (Rp)',
      type: 28,
      required: true
    },
    {
      dataKey: 'omzet_ditinggalkan',
      label: '<span class="q-num">D2.7</span> - Jika sebelumnya melakukan pekerjaan rutin, berapa rata-rata upah/gaji dari pekerjaan rutin tersebut? (Rp)',
      type: 28,
      required: false
    },
    {
      dataKey: 'alasan_beralih_usaha',
      label: '<span class="q-num">D2.8</span> - Jika sebelumnya sudah bekerja, sebutkan alasan pekerjaan saat ini',
      type: 25,
      required: false
    },
    {
      dataKey: 'jumlah_pekerja_saat_ini',
      label: '<span class="q-num">D2.9.a</span> - Berapa jumlah pekerja saat ini? (orang)',
      type: 28,
      required: true
    },
    {
      dataKey: 'penambahan_pekerja',
      label: '<span class="q-num">D2.9.b</span> - Apakah ada penambahan pekerja selama event Gandrung Sewu?',
      type: 26,
      required: true,
      options: [
        { value: '1', label: '<span data-id="Ada" data-en="Yes">Ada</span>' },
        { value: '2', label: '<span data-id="Tidak ada" data-en="No">Tidak ada</span>' }
      ]
    },
    {
      dataKey: 'jumlah_pekerja_tambahan',
      label: '<span class="q-num">D2.9.b_jml</span> - Jika ada, berapa jumlah penambahannya? (orang)',
      type: 28,
      required: true,
      enableCondition: "getValue('penambahan_pekerja')?.[0]?.value == '1' || getValue('penambahan_pekerja') == '1'",
      componentEnable: 'penambahan_pekerja'
    }
  ];

  for (let i = 0; i < d2ChildDefinitions.length; i++) {
    const cDef = d2ChildDefinitions[i];
    const existing = compDMap[cDef.dataKey];
    let existingDetail = null;
    if (existing) {
      existingDetail = (await getComponentDetail(existing.id)).data;
    }

    const payload = {
      ...(existingDetail || {}),
      id: existing?.id || undefined,
      sectionId: secD.id,
      parentId: nestedUsahaId,
      position: i + 1,
      type: 2,
      questionTypeId: cDef.type,
      dataKey: cDef.dataKey,
      label: cDef.label,
      required: cDef.required,
      enableCondition: cDef.enableCondition || null,
      componentEnable: cDef.componentEnable || null
    };

    if (cDef.options) {
      payload.componentOption = cDef.options.map(o => ({
        value: String(o.value),
        label: o.label,
        isDeleted: false
      }));
    }

    const saveRes = await saveQuestion(payload);
    const savedId = existing?.id || saveRes.data?.id || saveRes.id;
    await moveComponentSubsection({ id: savedId, position: i, parentId: nestedUsahaId });
    console.log(`Child D2 tersimpan: ${cDef.dataKey} (parentId: ${nestedUsahaId})`);
  }

  // Bersihkan option pada sisa komponen D (D3 s.d D10 makro)
  const macroCompsD = [
    { key: 'perbandingan_omzet', label: '<span class="q-num">D3</span> - Dibandingkan hari/periode biasa, omzet atau pendapatan usaha rumah tangga saat event:' },
    { key: 'biaya_tambahan', label: '<span class="q-num">D4</span> - Apakah rumah tangga mengeluarkan biaya tambahan karena event? (misalnya transportasi, parkir, konsumsi, keamanan, atau penyesuaian aktivitas)' },
    { key: 'nilai_biaya_tambahan', label: '<span class="q-num">D4.a</span> - Perkiraan biaya tambahan (Rp)' },
    { key: 'dorongan_usaha_baru', label: '<span class="q-num">D5</span> - Apakah event mendorong rumah tangga mencoba atau mengembangkan usaha baru?' },
    { key: 'alasan_usaha_baru', label: '<span class="q-num">D5.a</span> - Alasan (usaha baru)' },
    { key: 'kenaikan_harga_barang', label: '<span class="q-num">D6</span> - Apakah harga barang/jasa yang biasa dibeli rumah tangga berubah saat event?' },
    { key: 'komoditas_kenaikan_harga', label: '<span class="q-num">D7.a</span> - Jika harga naik, barang/jasa apa yang paling terasa?' },
    { key: 'tambahan_pengeluaran_harga', label: '<span class="q-num">D7.b</span> - Perkiraan tambahan pengeluaran (Rp)' },
    { key: 'satuan_tambahan_pengeluaran', label: '<span class="q-num">D7.c</span> - Satuan perkiraan tambahan pengeluaran' },
    { key: 'dampak_ekonomi_keseluruhan', label: '<span class="q-num">D8</span> - Secara keseluruhan, dampak ekonomi Gandrung Sewu bagi rumah tangga Bapak/Ibu:' },
    { key: 'alasan_dampak_ekonomi', label: '<span class="q-num">D8.a</span> - Dan sebutkan alasannya!' }
  ];

  for (const mc of macroCompsD) {
    const comp = compDMap[mc.key];
    if (comp) {
      const det = (await getComponentDetail(comp.id)).data;
      det.label = mc.label;
      if (det.componentOption) {
        det.componentOption.forEach(o => o.label = cleanOptionText(o.label));
      }
      await saveQuestion(det);
      console.log(`Komponen makro ${mc.key} label dan opsi diperbarui.`);
    }
  }

  // ==========================================
  // 5. RAPATKAN POSISI TOP-LEVEL DI SEMUA SEKSI
  // ==========================================
  console.log('\n--- 5. Merapikan urutan komponen top-level per seksi ---');
  // Seksi A
  const curA = (await listComponents(secA.id)).data.filter(c => !c.parentId);
  for (let i = 0; i < curA.length; i++) {
    await moveComponentSubsection({ id: curA[i].id, position: i, parentId: null });
  }

  // Seksi B
  const orderB = ['header_profil_rt', 'ada_art_manfaat', 'jumlah_art_manfaat', 'tabel_b2', 'filter_art_pekerja', 'filter_art_pengusaha', 'divider_karakteristik_rt', 'status_tempat_tinggal', 'status_tinggal_lainnya', 'pendapatan_per_bulan', 'css_profil_rt'];
  const curB = (await listComponents(secB.id)).data.filter(c => !c.parentId);
  const curBMap = {};
  curB.forEach(c => curBMap[c.dataKey] = c);
  let posB = 0;
  for (const key of orderB) {
    if (curBMap[key]) {
      await moveComponentSubsection({ id: curBMap[key].id, position: posB++, parentId: null });
    }
  }

  // Seksi D
  const orderD = ['header_dampak_ekonomi', 'roster_pekerja', 'nested_usaha', 'divider_dampak_biaya', 'perbandingan_omzet', 'biaya_tambahan', 'nilai_biaya_tambahan', 'dorongan_usaha_baru', 'alasan_usaha_baru', 'kenaikan_harga_barang', 'komoditas_kenaikan_harga', 'tambahan_pengeluaran_harga', 'satuan_tambahan_pengeluaran', 'dampak_ekonomi_keseluruhan', 'alasan_dampak_ekonomi', 'css_dampak_ekonomi'];
  const curD = (await listComponents(secD.id)).data.filter(c => !c.parentId);
  const curDMap = {};
  curD.forEach(c => curDMap[c.dataKey] = c);
  let posD = 0;
  for (const key of orderD) {
    if (curDMap[key]) {
      await moveComponentSubsection({ id: curDMap[key].id, position: posD++, parentId: null });
    }
  }

  // ==========================================
  // 6. URUTKAN POSISI SEKSI SESUAI INSTRUMEN RESMI
  // ==========================================
  console.log('\n--- 6. Menata ulang urutan seksi di server ---');
  const desiredSecOrder = ['pengantar', 'pengenalan_tempat', 'profil_rt', 'keterlibatan_event', 'dampak_ekonomi', 'catatan_seksi'];
  const secMap = {};
  sections.forEach(s => secMap[s.dataKey] = s);
  for (let pos = 0; pos < desiredSecOrder.length; pos++) {
    const s = secMap[desiredSecOrder[pos]];
    if (s) {
      await moveSectionPosition({ id: s.id, position: pos });
      await delay(200);
      console.log(`Posisi seksi [${s.dataKey}] -> urutan ${pos}`);
    }
  }

  // ==========================================
  // 7. KOMPILASI SERVER & DOWNLOAD TERBARU
  // ==========================================
  console.log('\n--- 7. Menjalankan kompilasi template di server FASIH ---');
  await compileTemplate(templateId);
  console.log('Kompilasi server berhasil.');

  console.log('\n--- 8. Mengunduh develop file hasil kompilasi ---');
  const developData = await fetchDevelopFile(templateId);
  const targetPath = path.resolve(__dirname, 'template.json');
  fs.writeFileSync(targetPath, JSON.stringify(developData, null, 2), 'utf8');
  console.log(`Develop file tersimpan di: ${targetPath}`);

  console.log('\n=== REVISI TEMPLATE SELESAI DENGAN SUKSES ===');
}

run().catch(err => {
  console.error('\n[FATAL ERROR]:', err);
  process.exit(1);
});
