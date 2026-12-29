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

const extraTranslations = {
  "Nama responden (Rincian 1) minimal terdiri dari 2 karakter": "Respondent name (Item 1) must be at least 2 characters",
  "Jenis kelamin responden (Rincian 2) wajib dipilih": "Respondent gender (Item 2) is required",
  "Usia responden (Rincian 3) wajib diisi": "Respondent age (Item 3) is required",
  "Usia responden (Rincian 3) harus berada pada rentang 5 hingga 100 tahun": "Respondent age (Item 3) must be between 5 and 100 years",
  "Usia responden di bawah 12 tahun atau di atas 85 tahun, mohon pastikan kembali kebenaran datanya": "Respondent age is under 12 or over 85, please verify data accuracy",
  "Peran utama dalam Gandrung Sewu (Rincian 4) wajib dipilih": "Main role in Gandrung Sewu (Item 4) is required",
  "Untuk peran utama '(8) Lainnya, sebutkan' (Rincian 4), keterangan peran lainnya wajib diisi": "Description for other role (Item 4) is required",
  "Asal negara tempat tinggal (Rincian 5) wajib dipilih": "Country of origin (Item 5) is required",
  "Provinsi tempat tinggal (Rincian 6) wajib dipilih untuk responden asal Indonesia": "Province of residence (Item 6) is required for Indonesian respondents",
  "Kabupaten/Kota tempat tinggal (Rincian 7) wajib dipilih untuk responden asal Indonesia": "Regency/City of residence (Item 7) is required for Indonesian respondents",
  "Pintu masuk kedatangan di Indonesia (Rincian 8) wajib dipilih untuk wisatawan mancanegara": "Port of entry in Indonesia (Item 8) is required for foreign tourists",
  "Tujuan utama perjalanan ke Banyuwangi (Rincian 9) wajib dipilih": "Main purpose of trip to Banyuwangi (Item 9) is required",
  "Untuk tujuan perjalanan '(5) Lainnya' (Rincian 9.a), keterangan tujuan perjalanan lainnya wajib diisi": "Description for other trip purpose (Item 9.a) is required",
  "Keterangan tujuan perjalanan lainnya (Rincian 9.a) minimal terdiri dari 3 karakter": "Description for other trip purpose (Item 9.a) must be at least 3 characters",
  "Jumlah orang dalam kelompok perjalanan (Rincian 10.a) wajib diisi": "Number of people in travel group (Item 10.a) is required",
  "Jumlah orang dalam kelompok perjalanan (Rincian 10.a) minimal 1 orang (termasuk responden)": "Travel group size (Item 10.a) must be at least 1 person (including respondent)",
  "Jumlah anggota kelompok perjalanan lebih dari 50 orang, mohon pastikan kembali kebenaran datanya": "Travel group exceeds 50 people, please verify data accuracy",
  "Jumlah orang yang menghadiri event Gandrung Sewu (Rincian 10.b) wajib diisi": "Number of attendees at Gandrung Sewu (Item 10.b) is required",
  "Jumlah orang yang menghadiri event (Rincian 10.b) minimal 1 orang": "Number of attendees at event (Item 10.b) must be at least 1 person",
  "Jumlah orang yang menghadiri event (Rincian 10.b) tidak boleh lebih banyak dari jumlah anggota kelompok perjalanan (Rincian 10.a)": "Event attendees (Item 10.b) cannot exceed travel group size (Item 10.a)",
  "Rencana perjalanan pulang-pergi pada hari yang sama (Rincian 11) wajib dipilih": "Round-trip travel plan on same day (Item 11) is required",
  "Jumlah malam perjalanan (Rincian 12) wajib diisi untuk responden yang tidak pulang-pergi di hari yang sama (R.11 = 2)": "Number of nights (Item 12) required for non same-day trip (Item 11 = 2)",
  "Jumlah malam perjalanan (Rincian 12) minimal 1 malam": "Number of nights (Item 12) must be at least 1 night",
  "Jumlah malam perjalanan lebih dari 30 malam, mohon pastikan kembali kebenaran datanya": "Number of nights exceeds 30 nights, please verify data accuracy",
  "Pertanyaan 13 (menambah lama tinggal di Banyuwangi khusus karena Gandrung Sewu) wajib dipilih": "Question 13 (extending stay in Banyuwangi for Gandrung Sewu) is required",
  "Untuk jawaban '(2) Ya' pada Rincian 13, jumlah hari tambahan (Rincian 13.a) wajib diisi dengan angka minimal 1 hari": "For answer (2) Yes in Item 13, additional days (Item 13.a) must be at least 1 day",
  "Jumlah hari tambahan tinggal (Rincian 13.a) melebihi total malam perjalanan di Rincian 12, mohon pastikan kembali": "Additional days (Item 13.a) exceeds total nights in Item 12, please verify",
  "Akomodasi utama yang digunakan (Rincian 14) wajib dipilih": "Main accommodation used (Item 14) is required",
  "Responden berencana pulang-pergi pada hari yang sama (R.11 = 1), mohon pastikan apakah benar menggunakan akomodasi bermalam di Rincian 14": "Same-day trip planned (Item 11 = 1), please verify overnight accommodation in Item 14",
  "Responden tidak melakukan perjalanan pulang-pergi (R.11 = 2), mohon pastikan kembali pilihan tidak menggunakan akomodasi di Rincian 14": "Non same-day trip (Item 11 = 2), please verify no-accommodation selection in Item 14",
  "Jenis angkutan yang digunakan menuju Event Gandrung Sewu (Rincian 15) wajib dipilih": "Type of transport to Gandrung Sewu event (Item 15) is required",
  "Keterangan pembelian paket perjalanan/liburan/tour (Rincian 16) wajib dipilih": "Purchase of tour package (Item 16) is required",
  "Paket perjalanan yang digunakan (Rincian 17) wajib dipilih paling sedikit 2 (dua) komponen pilihan": "Tour package used (Item 17) requires at least 2 components",
  "Untuk komponen paket perjalanan 'Lainnya' (Rincian 17 kode 6), paket lainnya (Rincian 17.a) wajib diisi": "Other package component (Item 17.a) is required",
  "Harga paket perjalanan per orang (Rincian 18) wajib diisi untuk responden yang membeli paket": "Tour package price per person (Item 18) is required for package buyers",
  "Harga paket perjalanan per orang (Rincian 18) harus lebih besar dari Rp 0": "Tour package price per person (Item 18) must be greater than IDR 0",
  "Harga paket perjalanan per orang melebihi Rp 50.000.000, mohon pastikan kembali kebenaran datanya": "Tour package price exceeds IDR 50,000,000 per person, please verify data accuracy",
  "Alasan/motivasi utama menghadiri Event Gandrung Sewu (Rincian 19) wajib dipilih": "Main motivation for attending Gandrung Sewu (Item 19) is required",
  "Untuk motivasi utama '(6) Alasan lainnya' (Rincian 19), alasan/motivasi lainnya (Rincian 19.a) wajib diisi": "Description for other motivation (Item 19.a) is required",
  "Sumber informasi mengenai Event Gandrung Sewu (Rincian 20) wajib dipilih": "Information source on Gandrung Sewu event (Item 20) is required",
  "Untuk sumber informasi '(8) Lainnya' (Rincian 20), sumber informasi lainnya (Rincian 20.a) wajib diisi": "Description for other information source (Item 20.a) is required",
  "Kegiatan yang dilakukan pada perjalanan ini (Rincian 21) wajib dipilih minimal 1 pilihan": "Activities undertaken on this trip (Item 21) requires at least 1 selection",
  "Pilihan '(14) Tidak melakukan satu pun kegiatan di atas' pada Rincian 21 tidak boleh dipilih bersamaan dengan kegiatan wisata lainnya (kode 1 s.d. 13)": "Option (14) None of above on Item 21 cannot be selected together with other activities (codes 1-13)",
  "Kesan terhadap kunjungan ke Gandrung Sewu (Rincian 22) wajib dipilih": "Impression of visit to Gandrung Sewu (Item 22) is required",
  "Alasan memiliki kesan terhadap kunjungan (Rincian 23) wajib diisi": "Reason for visit impression (Item 23) is required",
  "Alasan kesan kunjungan (Rincian 23) minimal terdiri dari 3 karakter": "Reason for visit impression (Item 23) must be at least 3 characters",
  "Niat untuk mengikuti kembali event Gandrung Sewu (Rincian 24) wajib dipilih": "Intention to attend Gandrung Sewu again (Item 24) is required",
  "Niat mengajak saudara/rekan/kolega (Rincian 25) wajib dipilih": "Intention to invite relatives/colleagues (Item 25) is required",
  "Rencana membagikan pengalaman melalui media sosial (Rincian 26) wajib dipilih": "Plan to share experience on social media (Item 26) is required"
};

function wrapSpan(idText, enText) {
  return '<span data-id="' + idText + '" data-en="' + enText + '">' + idText + '</span>';
}

(async () => {
  const tid = 'ca1eaacf-e770-40ea-97ed-c92f46b42af1';
  const secRes = await listSections(tid);
  const serverSections = secRes.data || [];

  console.log('Mengubah 49 pesan validasi server ke format multilanguage...');
  let count = 0;

  for (const sec of serverSections) {
    const compsRes = await listComponents(sec.id);
    const comps = compsRes.data || [];

    for (const c of comps) {
      const det = (await getComponentDetail(c.id)).data;
      if (!det || !Array.isArray(det.validation) || det.validation.length === 0) continue;

      let changed = false;
      const updatedVals = det.validation.map(v => {
        if (!v.errorMessage) return v;
        if (v.errorMessage.includes('data-id=') && v.errorMessage.includes('data-en=')) return v;

        const en = extraTranslations[v.errorMessage];
        if (en) {
          changed = true;
          count++;
          return {
            ...v,
            errorMessage: wrapSpan(v.errorMessage, en)
          };
        }
        return v;
      });

      if (changed) {
        const payload = {
          ...det,
          validation: updatedVals
        };
        delete payload.options;
        delete payload.validations;

        await saveQuestion(payload);
        process.stdout.write('.');
      }
    }
  }

  console.log('\nSelesai memperbarui validasi di server. Total rule diubah:', count);

  // Reorder seksi
  const desiredKeys = [
    'pengantar',
    'karakteriksti',
    'bagian2',
    'bagian3',
    'bagian4',
    'bagian5',
    'catatan_seksi'
  ];
  for (let idx = 0; idx < desiredKeys.length; idx++) {
    const key = desiredKeys[idx];
    const sec = serverSections.find(s => s.dataKey === key);
    if (sec) {
      await moveSectionPosition({ id: sec.id, position: idx });
    }
  }

  // Kompilasi server
  console.log('Memicu kompilasi server...');
  const cr = await compileTemplate(tid);
  console.log('Status compile:', cr.message || cr.status);

  // Unduh develop file resmi
  console.log('Mengunduh develop file resmi...');
  const dev = await fetchDevelopFile(tid);
  const templateData = dev.data || dev;
  if (templateData && templateData.components) {
    fs.writeFileSync('templates/' + tid + '/template.json', JSON.stringify(templateData, null, 2), 'utf8');
  }

  // Perbarui validation.json lokal
  const testFunctions = [];
  for (const s of (templateData.components || []).flat()) {
    for (const c of (s.components || []).flat()) {
      const vals = c.validation || c.validations || [];
      if (vals.length > 0) {
        testFunctions.push({
          dataKey: c.dataKey,
          componentValidation: [c.dataKey],
          validations: vals.map(v => ({
            test: v.expression || v.test,
            message: v.errorMessage || v.message,
            type: v.type || 2
          }))
        });
      }
    }
  }

  const valConfig = {
    description: 'Aturan Validasi Kuesioner Survei Kunjungan Gandrung Sewu 2026 (Blok I s.d. Blok V)',
    dataKey: templateData.dataKey || 'survei_kunjungan_gandrung_sewu_2026',
    version: templateData.validationVersion || '0.0.1',
    testFunctions
  };

  fs.writeFileSync('templates/' + tid + '/validation.json', JSON.stringify(valConfig, null, 2), 'utf8');
  console.log('validation.json lokal berhasil disinkronkan!');
})();
