const { getComponentDetail, saveQuestion, listComponents, moveComponentSubsection } = require('./core/api.js');

async function run() {
  const secCId = 'aca2aaed-ce1f-42da-8e86-0bf0dd931ae4';
  const secDId = '56703ca1-129f-46ff-b740-4781bc3936a1';
  const parentPekerja = '44ddfffd-41f0-4a14-bd39-3282c09eb792';
  const parentPengusaha = 'b2d5d8e5-c6e8-4228-baec-52caa1776e52';

  console.log('=== 1. PERBAIKAN ROSTER PEKERJA (C1) ===');
  // C1.4 jam_kerja_harian
  const pList = (await listComponents(secCId)).data.find(x => x.dataKey === 'roster_pekerja').children || [];
  const jamKerjaMeta = pList.find(x => x.dataKey === 'jam_kerja_harian');
  if (jamKerjaMeta) {
    const c = (await getComponentDetail(jamKerjaMeta.id)).data;
    c.rangeMin = 0.5;
    c.rangeMax = 24;
    c.sizeInputMin = 0.5;
    c.sizeInputMax = 24;
    c.parentId = parentPekerja;
    c.validation = [
      {
        dataKey: 'jam_kerja_harian',
        componentValidation: 'jam_kerja_harian',
        expression: 'Number(getValue("jam_kerja_harian@$ROW$") || 0) < 0.5 || Number(getValue("jam_kerja_harian@$ROW$") || 0) > 24',
        type: 2,
        errorMessage: 'Rata-rata jam kerja per hari harus antara 0,5 s.d. 24 jam'
      }
    ];
    await saveQuestion(c);
    console.log('Updated C1.4 jam_kerja_harian validation range.');
  }

  // C1.6 upah_pekerja
  const upahPekerjaMeta = pList.find(x => x.dataKey === 'upah_pekerja');
  if (upahPekerjaMeta) {
    const c = (await getComponentDetail(upahPekerjaMeta.id)).data;
    c.label = '<span class="q-num">C1.6</span> - Rata-rata upah/gaji per hari dalam Event Gandrung Sewu (Rp)';
    c.rangeMin = 0;
    c.parentId = parentPekerja;
    c.validation = [
      {
        dataKey: 'upah_pekerja',
        componentValidation: 'upah_pekerja',
        expression: 'Number(getValue("upah_pekerja@$ROW$") || 0) < 0',
        type: 2,
        errorMessage: 'Rata-rata upah/gaji tidak boleh negatif'
      }
    ];
    await saveQuestion(c);
    console.log('Updated C1.6 upah_pekerja label and validation.');
  }

  // C1.7 upah_ditinggalkan
  const upahDitinggalkanMeta = pList.find(x => x.dataKey === 'upah_ditinggalkan');
  if (upahDitinggalkanMeta) {
    const c = (await getComponentDetail(upahDitinggalkanMeta.id)).data;
    c.rangeMin = 0;
    c.parentId = parentPekerja;
    c.validation = [
      {
        dataKey: 'upah_ditinggalkan',
        componentValidation: 'upah_ditinggalkan',
        expression: 'Number(getValue("upah_ditinggalkan@$ROW$") || 0) < 0',
        type: 2,
        errorMessage: 'Upah/gaji rutin tidak boleh negatif'
      }
    ];
    await saveQuestion(c);
    console.log('Updated C1.7 upah_ditinggalkan validation.');
  }

  console.log('\n=== 2. PERBAIKAN ROSTER PENGUSAHA (C2) ===');
  const uList = (await listComponents(secCId)).data.find(x => x.dataKey === 'roster_pengusaha').children || [];

  // C2.2 lokasi_usaha -> Ubah ke Radio (Type 26)
  const lokasiUsahaMeta = uList.find(x => x.dataKey === 'lokasi_usaha');
  if (lokasiUsahaMeta) {
    const c = (await getComponentDetail(lokasiUsahaMeta.id)).data;
    c.questionTypeId = 26;
    c.type = 26;
    c.componentOption = [
      { label: 'Di Lokasi Event', value: '1', open: false },
      { label: 'Di Rumah', value: '2', open: false },
      { label: 'Lainnya', value: '3', open: true }
    ];
    c.parentId = parentPengusaha;
    await saveQuestion(c);
    console.log('Updated C2.2 lokasi_usaha to Radio (Type 26).');
  }

  // Tambah C2.2.a lokasi_usaha_lainnya jika belum ada
  const hasLokasiUsahaLainnya = uList.some(x => x.dataKey === 'lokasi_usaha_lainnya');
  if (!hasLokasiUsahaLainnya) {
    const c2_lainnya = {
      sectionId: secCId,
      parentId: parentPengusaha,
      position: 12,
      dataKey: 'lokasi_usaha_lainnya',
      label: '<span class="q-num">C2.2.a</span> - Lokasi/tempat usaha lainnya, sebutkan',
      questionTypeId: 25,
      type: 25,
      required: true,
      enableCondition: "getValue('lokasi_usaha@$ROW$') == '3'",
      componentVar: ['lokasi_usaha']
    };
    await saveQuestion(c2_lainnya);
    console.log('Created C2.2.a lokasi_usaha_lainnya.');
  }

  // C2.5 omzet_usaha_event
  const omzetMeta = uList.find(x => x.dataKey === 'omzet_usaha_event');
  if (omzetMeta) {
    const c = (await getComponentDetail(omzetMeta.id)).data;
    c.label = '<span class="q-num">C2.5</span> - Berapa rata-rata pendapatan/omzet usaha per hari selama pelaksanaan Gandrung Sewu? (Rp)';
    c.rangeMin = 0;
    c.parentId = parentPengusaha;
    c.validation = [
      {
        dataKey: 'omzet_usaha_event',
        componentValidation: 'omzet_usaha_event',
        expression: 'Number(getValue("omzet_usaha_event@$ROW$") || 0) < 0',
        type: 2,
        errorMessage: 'Pendapatan/omzet tidak boleh bernilai negatif'
      }
    ];
    await saveQuestion(c);
    console.log('Updated C2.5 omzet_usaha_event label and validation.');
  }

  // C2.6 pengeluaran_usaha_event
  const pengeluaranMeta = uList.find(x => x.dataKey === 'pengeluaran_usaha_event');
  if (pengeluaranMeta) {
    const c = (await getComponentDetail(pengeluaranMeta.id)).data;
    c.label = '<span class="q-num">C2.6</span> - Berapa rata-rata pengeluaran usaha per hari selama pelaksanaan Gandrung Sewu? (Rp)';
    c.rangeMin = 0;
    c.parentId = parentPengusaha;
    c.validation = [
      {
        dataKey: 'pengeluaran_usaha_event',
        componentValidation: 'pengeluaran_usaha_event',
        expression: 'Number(getValue("pengeluaran_usaha_event@$ROW$") || 0) < 0',
        type: 2,
        errorMessage: 'Pengeluaran usaha tidak boleh bernilai negatif'
      }
    ];
    await saveQuestion(c);
    console.log('Updated C2.6 pengeluaran_usaha_event label and validation.');
  }

  // C2.7 omzet_ditinggalkan
  const omzetDitinggalkanMeta = uList.find(x => x.dataKey === 'omzet_ditinggalkan');
  if (omzetDitinggalkanMeta) {
    const c = (await getComponentDetail(omzetDitinggalkanMeta.id)).data;
    c.rangeMin = 0;
    c.parentId = parentPengusaha;
    c.validation = [
      {
        dataKey: 'omzet_ditinggalkan',
        componentValidation: 'omzet_ditinggalkan',
        expression: 'Number(getValue("omzet_ditinggalkan@$ROW$") || 0) < 0',
        type: 2,
        errorMessage: 'Pendapatan rutin tidak boleh bernilai negatif'
      }
    ];
    await saveQuestion(c);
    console.log('Updated C2.7 omzet_ditinggalkan validation.');
  }

  // C2.9.a jumlah_pekerja_saat_ini
  const pekerjaMeta = uList.find(x => x.dataKey === 'jumlah_pekerja_saat_ini');
  if (pekerjaMeta) {
    const c = (await getComponentDetail(pekerjaMeta.id)).data;
    c.rangeMin = 0;
    c.parentId = parentPengusaha;
    c.validation = [
      {
        dataKey: 'jumlah_pekerja_saat_ini',
        componentValidation: 'jumlah_pekerja_saat_ini',
        expression: 'Number(getValue("jumlah_pekerja_saat_ini@$ROW$") || 0) < 0',
        type: 2,
        errorMessage: 'Jumlah pekerja tidak boleh negatif'
      }
    ];
    await saveQuestion(c);
    console.log('Updated C2.9.a jumlah_pekerja_saat_ini validation.');
  }

  // C2.9.b_jml jumlah_pekerja_tambahan
  const tambahPekerjaMeta = uList.find(x => x.dataKey === 'jumlah_pekerja_tambahan');
  if (tambahPekerjaMeta) {
    const c = (await getComponentDetail(tambahPekerjaMeta.id)).data;
    c.rangeMin = 1;
    c.parentId = parentPengusaha;
    c.enableCondition = "getValue('penambahan_pekerja@$ROW$') == '1'";
    c.componentVar = ['penambahan_pekerja'];
    c.validation = [
      {
        dataKey: 'jumlah_pekerja_tambahan',
        componentValidation: 'jumlah_pekerja_tambahan',
        expression: 'getValue("penambahan_pekerja@$ROW$") == "1" && Number(getValue("jumlah_pekerja_tambahan@$ROW$") || 0) < 1',
        type: 2,
        errorMessage: 'Jumlah penambahan pekerja minimal 1 orang'
      }
    ];
    await saveQuestion(c);
    console.log('Updated C2.9.b_jml jumlah_pekerja_tambahan validation and enableCondition.');
  }

  console.log('\n=== 3. PERIKSA & TAMBAHKAN PERTANYAAN D5..D9 DI BAGIAN D ===');
  const dComps = (await listComponents(secDId)).data;
  const dKeys = dComps.map(x => x.dataKey);

  const newQuestions = [
    {
      dataKey: 'keluhan_dampak_negatif',
      label: '<span class="q-num">D5</span> - Selain manfaat ekonomi, apakah ada kendala atau dampak negatif yang sangat mengganggu aktivitas sehari-hari Bapak/Ibu selama event berlangsung (misalnya: kemacetan parah, penumpukan sampah, kebisingan, atau masalah keamanan)? Mohon ceritakan keluhan utamanya.',
      type: 30,
      questionTypeId: 30,
      required: false,
      rows: 4
    },
    {
      dataKey: 'prioritas_warga_lokal',
      label: '<span class="q-num">D6</span> - Menurut Bapak/Ibu, apakah warga lokal di sekitar area event sudah diberikan prioritas atau kemudahan untuk berjualan/bekerja, atau justru lebih banyak didominasi oleh pelaku usaha dari luar daerah? Mohon jelaskan alasannya.',
      type: 30,
      questionTypeId: 30,
      required: false,
      rows: 4
    },
    {
      dataKey: 'harapan_dukungan_pemkab',
      label: '<span class="q-num">D7</span> - Dukungan, fasilitas, atau kebijakan seperti apa yang paling Bapak/Ibu harapkan dari Pemerintah Kabupaten Banyuwangi agar warga sekitar bisa lebih maksimal mendapatkan keuntungan ekonomi dari event ini di tahun-tahun berikutnya?',
      type: 30,
      questionTypeId: 30,
      required: false,
      rows: 4
    },
    {
      dataKey: 'perubahan_ekonomi_permanen',
      label: '<span class="q-num">D8</span> - Apakah keberadaan event Gandrung Sewu yang rutin diadakan setiap tahun ini telah mengubah kondisi perekonomian desa/lingkungan Bapak/Ibu secara permanen (meskipun event sedang tidak berlangsung)? Jika ya, dalam bentuk apa?',
      type: 30,
      questionTypeId: 30,
      required: false,
      rows: 4
    },
    {
      dataKey: 'kesan_pesan_penyelenggara',
      label: '<span class="q-num">D9</span> - Kesan atau pesan apa yang paling ingin Bapak/Ibu sampaikan kepada pihak penyelenggara terkait pelaksanaan event Gandrung Sewu secara keseluruhan?',
      type: 30,
      questionTypeId: 30,
      required: false,
      rows: 4
    }
  ];

  for (let q of newQuestions) {
    if (!dKeys.includes(q.dataKey)) {
      const payload = {
        sectionId: secDId,
        parentId: null,
        dataKey: q.dataKey,
        label: q.label,
        type: q.type,
        questionTypeId: q.questionTypeId,
        required: q.required,
        rows: q.rows
      };
      await saveQuestion(payload);
      console.log('Created ' + q.dataKey);
    } else {
      console.log('Already exists: ' + q.dataKey);
    }
  }

  // Rapikan posisi di Bagian D
  const updatedDComps = (await listComponents(secDId)).data;
  const dCompMap = {};
  updatedDComps.forEach(x => dCompMap[x.dataKey] = x.id);

  const desiredOrderD = [
    'header_keterlibatan_event',
    'usulan_perbaikan',
    'usulan_perbaikan_lainnya',
    'dorongan_usaha_baru',
    'alasan_usaha_baru',
    'harga_berubah',
    'dampak_ekonomi_keseluruhan',
    'alasan_dampak_ekonomi',
    'keluhan_dampak_negatif',
    'prioritas_warga_lokal',
    'harapan_dukungan_pemkab',
    'perubahan_ekonomi_permanen',
    'kesan_pesan_penyelenggara',
    'css_keterlibatan_event'
  ];

  for (let i = 0; i < desiredOrderD.length; i++) {
    const k = desiredOrderD[i];
    const id = dCompMap[k];
    if (id) {
      await moveComponentSubsection({ id, position: i, parentId: null });
      await new Promise(r => setTimeout(r, 60));
    }
  }
  console.log('Section D reordered successfully.');
}

run().catch(console.error);
