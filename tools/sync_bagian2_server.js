const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const envPath = path.join(__dirname, '..', '.env');
const token = fs.readFileSync(envPath, 'utf8').match(/BEARER_TOKEN=(.*)/)[1].trim();
const secId = 'dd536d36-ca2d-495e-b4d7-4409752a790a';
const templateId = 'ca1eaacf-e770-40ea-97ed-c92f46b42af1';

function buildValidationList(dataKey, desiredRules, existingValidations = []) {
  const result = [];
  const maxLen = Math.max(desiredRules.length, existingValidations.length);

  for (let i = 0; i < maxLen; i++) {
    const existing = existingValidations[i];
    const desired = desiredRules[i];

    if (desired) {
      result.push({
        id: existing ? existing.id : crypto.randomUUID(),
        dataKey,
        componentValidation: dataKey,
        validations: [],
        isDeleted: false,
        expression: desired.expression,
        type: desired.type || 2,
        errorMessage: desired.errorMessage,
        status: null
      });
    } else if (existing) {
      result.push({
        ...existing,
        componentValidation: dataKey,
        isDeleted: true
      });
    }
  }
  return result;
}

async function run() {
  console.log('Mengambil daftar komponen seksi Bagian 2 dari server...');
  const listRes = await fetch('https://fasih-survey.bps.go.id/designer/api/component/list-component-by-section/' + secId, {
    headers: { 'Authorization': 'Bearer ' + token }
  });
  const listJson = await listRes.json();
  const compMap = {};
  listJson.data.forEach(c => compMap[c.dataKey] = c);

  async function updateComp(dataKey, rules, modifier) {
    const meta = compMap[dataKey];
    if (!meta) {
      console.log('Komponen tidak ditemukan:', dataKey);
      return;
    }
    const getRes = await fetch('https://fasih-survey.bps.go.id/designer/api/component/get-detail-component/' + meta.id, {
      headers: { 'Authorization': 'Bearer ' + token }
    });
    const comp = (await getRes.json()).data;
    comp.required = true;
    comp.validation = buildValidationList(dataKey, rules, comp.validation || []);
    if (modifier) modifier(comp);

    const saveRes = await fetch('https://fasih-survey.bps.go.id/designer/api/component/save-question', {
      method: 'POST',
      headers: { 'Authorization': 'Bearer ' + token, 'Content-Type': 'application/json' },
      body: JSON.stringify(comp)
    });
    const saveJson = await saveRes.json();
    console.log(`Saved ${dataKey}:`, saveJson.success ? 'OK' : saveJson.message);
    if (!saveJson.success) {
      throw new Error(`Gagal menyimpan ${dataKey}: ${saveJson.message}`);
    }
  }

  // 1. tujuan_perjalanan (Q9)
  await updateComp('tujuan_perjalanan', [
    {
      expression: "(function(){ let val = getValue('tujuan_perjalanan'); return !val || (Array.isArray(val) && (val.length === 0 || !val[0]?.value)); })()",
      errorMessage: 'Tujuan utama perjalanan ke Banyuwangi (Rincian 9) wajib dipilih',
      type: 2
    },
    {
      expression: "(function(){ let val = getValue('tujuan_perjalanan'); let opt = Array.isArray(val) ? val[0] : val; if (opt?.value != '5') return false; let desc = opt?.description ?? opt?.labelOther ?? ''; return !desc || String(desc).trim() === ''; })()",
      errorMessage: "Untuk tujuan perjalanan 'Lainnya' (Rincian 9 kode 5), keterangan lainnya wajib diisi",
      type: 2
    }
  ]);

  // 2. total_kelompok (Q10.a)
  await updateComp('total_kelompok', [
    {
      expression: "(function(){ let val = getValue('total_kelompok'); return val === null || val === undefined || val === '' || isNaN(val); })()",
      errorMessage: 'Jumlah orang dalam kelompok perjalanan (Rincian 10.a) wajib diisi',
      type: 2
    },
    {
      expression: "(function(){ let val = getValue('total_kelompok'); if (val === null || val === undefined || val === '') return false; return Number(val) < 1; })()",
      errorMessage: 'Jumlah orang dalam kelompok perjalanan (Rincian 10.a) minimal 1 orang (termasuk responden)',
      type: 2
    },
    {
      expression: "(function(){ let val = getValue('total_kelompok'); if (val === null || val === undefined || val === '') return false; return Number(val) > 50; })()",
      errorMessage: 'Jumlah anggota kelompok perjalanan lebih dari 50 orang, mohon pastikan kembali kebenaran datanya',
      type: 1
    }
  ]);

  // 3. total_hadir (Q10.b)
  await updateComp('total_hadir', [
    {
      expression: "(function(){ let val = getValue('total_hadir'); return val === null || val === undefined || val === '' || isNaN(val); })()",
      errorMessage: 'Jumlah orang yang menghadiri event Gandrung Sewu (Rincian 10.b) wajib diisi',
      type: 2
    },
    {
      expression: "(function(){ let val = getValue('total_hadir'); if (val === null || val === undefined || val === '') return false; return Number(val) < 1; })()",
      errorMessage: 'Jumlah orang yang menghadiri event (Rincian 10.b) minimal 1 orang',
      type: 2
    },
    {
      expression: "(function(){ let hadir = getValue('total_hadir'); let total = getValue('total_kelompok'); if (hadir === null || hadir === undefined || hadir === '' || total === null || total === undefined || total === '') return false; return Number(hadir) > Number(total); })()",
      errorMessage: 'Jumlah orang yang menghadiri event (Rincian 10.b) tidak boleh lebih banyak dari jumlah anggota kelompok perjalanan (Rincian 10.a)',
      type: 2
    }
  ]);

  // 4. rencana_pp (Q11)
  await updateComp('rencana_pp', [
    {
      expression: "(function(){ let val = getValue('rencana_pp'); return !val || (Array.isArray(val) && (val.length === 0 || !val[0]?.value)); })()",
      errorMessage: 'Rencana perjalanan pulang-pergi pada hari yang sama (Rincian 11) wajib dipilih',
      type: 2
    }
  ]);

  // 5. malam_perjalanan (Q12)
  await updateComp(
    'malam_perjalanan',
    [
      {
        expression: "(function(){ let pp = getValue('rencana_pp'); let ppVal = Array.isArray(pp) ? pp[0]?.value : pp; if (ppVal != '2') return false; let val = getValue('malam_perjalanan'); return val === null || val === undefined || val === '' || isNaN(val); })()",
        errorMessage: 'Jumlah malam perjalanan (Rincian 12) wajib diisi untuk responden yang tidak pulang-pergi di hari yang sama (R.11 = 2)',
        type: 2
      },
      {
        expression: "(function(){ let pp = getValue('rencana_pp'); let ppVal = Array.isArray(pp) ? pp[0]?.value : pp; if (ppVal != '2') return false; let val = getValue('malam_perjalanan'); if (val === null || val === undefined || val === '') return false; return Number(val) < 1; })()",
        errorMessage: 'Jumlah malam perjalanan (Rincian 12) minimal 1 malam',
        type: 2
      },
      {
        expression: "(function(){ let val = getValue('malam_perjalanan'); if (val === null || val === undefined || val === '') return false; return Number(val) > 30; })()",
        errorMessage: 'Jumlah malam perjalanan lebih dari 30 malam, mohon pastikan kembali kebenaran datanya',
        type: 1
      }
    ],
    c => {
      c.enableCondition = "let pp = getValue('rencana_pp');\n(Array.isArray(pp) ? pp[0]?.value : pp) == '2'";
      c.componentEnable = 'rencana_pp';
    }
  );

  // 6. tambah_tinggal (Q13)
  await updateComp(
    'tambah_tinggal',
    [
      {
        expression: "(function(){\n  let neg = getValue('asal_negara');\n  let isIndo = Array.isArray(neg) ? neg[0]?.value === '360' : neg === '360';\n  let kab = getValue('kabupaten');\n  let isBanyuwangi = isIndo && (Array.isArray(kab) ? kab[0]?.value === '3510' : kab === '3510');\n  let tuj = getValue('tujuan_perjalanan');\n  let tujVal = Array.isArray(tuj) ? tuj[0]?.value : (tuj?.value || tuj);\n  let isEligible = (!isBanyuwangi) && tujVal && tujVal != '1';\n  if (!isEligible) return false;\n  let val = getValue('tambah_tinggal');\n  return !val || (Array.isArray(val) && (val.length === 0 || !val[0]?.value));\n})()",
        errorMessage: 'Pertanyaan 13 (menambah lama tinggal di Banyuwangi khusus karena Gandrung Sewu) wajib dipilih',
        type: 2
      },
      {
        expression: "(function(){\n  let val = getValue('tambah_tinggal');\n  let opt = Array.isArray(val) ? val[0] : val;\n  if (opt?.value != '2') return false;\n  let desc = opt?.description ?? opt?.labelOther ?? '';\n  if (desc === '' || desc === null || desc === undefined) return true;\n  let num = Number(desc);\n  return isNaN(num) || num < 1;\n})()",
        errorMessage: "Untuk jawaban '(2) Ya, tambahan', jumlah hari tambahan wajib diisi dengan angka minimal 1 hari",
        type: 2
      },
      {
        expression: "(function(){\n  let val = getValue('tambah_tinggal');\n  let opt = Array.isArray(val) ? val[0] : val;\n  if (opt?.value != '2') return false;\n  let desc = opt?.description ?? opt?.labelOther ?? '';\n  let hari = Number(desc);\n  let malam = getValue('malam_perjalanan');\n  if (isNaN(hari) || malam === null || malam === undefined || malam === '' || isNaN(malam)) return false;\n  return hari > Number(malam);\n})()",
        errorMessage: 'Jumlah hari tambahan tinggal melebihi total malam perjalanan di Rincian 12, mohon pastikan kembali',
        type: 1
      }
    ],
    c => {
      c.enableCondition = "let neg = getValue('asal_negara');\nlet isIndo = Array.isArray(neg) ? neg[0]?.value === '360' : neg === '360';\nlet kab = getValue('kabupaten');\nlet isBanyuwangi = isIndo && (Array.isArray(kab) ? kab[0]?.value === '3510' : kab === '3510');\nlet tuj = getValue('tujuan_perjalanan');\nlet tujVal = Array.isArray(tuj) ? tuj[0]?.value : (tuj?.value || tuj);\n\n(!isBanyuwangi) && tujVal && tujVal != '1'";
      c.componentEnable = 'asal_negara,kabupaten,tujuan_perjalanan';
      const opt1 = (c.componentOption || []).find(o => o.value == '1');
      const opt2 = (c.componentOption || []).find(o => o.value == '2');
      c.componentOption = [
        { id: opt1?.id, value: '1', label: '<span data-id="(1) Tidak" data-en="(1) No">(1) Tidak</span>', open: false, description: '' },
        { id: opt2?.id, value: '2', label: '<span data-id="(2) Ya, tambahan ... hari" data-en="(2) Yes, additional ... days">(2) Ya, tambahan ... hari</span>', open: true, description: 'Jumlah hari' }
      ];
    }
  );

  // 7. akomodasi_utama (Q14)
  await updateComp('akomodasi_utama', [
    {
      expression: "(function(){ let val = getValue('akomodasi_utama'); return !val || (Array.isArray(val) && (val.length === 0 || !val[0]?.value)); })()",
      errorMessage: 'Akomodasi utama yang digunakan (Rincian 14) wajib dipilih',
      type: 2
    },
    {
      expression: "(function(){ let pp = getValue('rencana_pp'); let ppVal = Array.isArray(pp) ? pp[0]?.value : pp; if (ppVal != '1') return false; let ako = getValue('akomodasi_utama'); let akoVal = Array.isArray(ako) ? ako[0]?.value : ako; return akoVal && akoVal != '8'; })()",
      errorMessage: 'Responden berencana pulang-pergi pada hari yang sama (R.11 = 1), mohon pastikan apakah benar menggunakan akomodasi bermalam di Rincian 14',
      type: 1
    },
    {
      expression: "(function(){ let pp = getValue('rencana_pp'); let ppVal = Array.isArray(pp) ? pp[0]?.value : pp; if (ppVal != '2') return false; let ako = getValue('akomodasi_utama'); let akoVal = Array.isArray(ako) ? ako[0]?.value : ako; return akoVal == '8'; })()",
      errorMessage: 'Responden tidak melakukan perjalanan pulang-pergi (R.11 = 2), mohon pastikan kembali pilihan tidak menggunakan akomodasi di Rincian 14',
      type: 1
    }
  ]);

  // 8. angkutan (Q15)
  await updateComp('angkutan', [
    {
      expression: "(function(){ let val = getValue('angkutan'); return !val || (Array.isArray(val) && (val.length === 0 || !val[0]?.value)); })()",
      errorMessage: 'Jenis angkutan yang digunakan menuju Event Gandrung Sewu (Rincian 15) wajib dipilih',
      type: 2
    }
  ]);

  // 9. beli_paket_perjalanan (Q16)
  await updateComp('beli_paket_perjalanan', [
    {
      expression: "(function(){ let val = getValue('beli_paket_perjalanan'); return !val || (Array.isArray(val) && (val.length === 0 || !val[0]?.value)); })()",
      errorMessage: 'Keterangan pembelian paket perjalanan/liburan/tour (Rincian 16) wajib dipilih',
      type: 2
    }
  ]);

  // 10. jenis_paket (Q17)
  await updateComp(
    'jenis_paket',
    [
      {
        expression: "(function(){\n  let pkt = getValue('beli_paket_perjalanan');\n  let isYa = Array.isArray(pkt) ? pkt[0]?.value == '1' : pkt == '1';\n  if (!isYa) return false;\n  let val = getValue('jenis_paket');\n  if (!val) return true;\n  let selected = Array.isArray(val) ? val.filter(x => x && (x.value !== undefined ? x.value : x)) : [val];\n  return selected.length < 2;\n})()",
        errorMessage: 'Paket perjalanan yang digunakan (Rincian 17) wajib dipilih paling sedikit 2 (dua) komponen pilihan',
        type: 2
      },
      {
        expression: "(function(){\n  let pkt = getValue('beli_paket_perjalanan');\n  let isYa = Array.isArray(pkt) ? pkt[0]?.value == '1' : pkt == '1';\n  if (!isYa) return false;\n  let val = getValue('jenis_paket');\n  if (!val || !Array.isArray(val)) return false;\n  let opt6 = val.find(x => x && (x.value == '6' || x == '6'));\n  if (!opt6) return false;\n  let desc = opt6.description ?? opt6.labelOther ?? '';\n  return !desc || String(desc).trim() === '';\n})()",
        errorMessage: "Untuk komponen paket perjalanan 'Lainnya' (Rincian 17 kode 6), keterangan lainnya wajib diisi",
        type: 2
      }
    ],
    c => {
      c.enableCondition = "let pkt = getValue('beli_paket_perjalanan');\n(Array.isArray(pkt) ? pkt[0]?.value : pkt) == '1'";
      c.componentEnable = 'beli_paket_perjalanan';
    }
  );

  // 11. harga_paket (Q18)
  await updateComp(
    'harga_paket',
    [
      {
        expression: "(function(){\n  let pkt = getValue('beli_paket_perjalanan');\n  let isYa = Array.isArray(pkt) ? pkt[0]?.value == '1' : pkt == '1';\n  if (!isYa) return false;\n  let val = getValue('harga_paket');\n  return val === null || val === undefined || val === '' || isNaN(val);\n})()",
        errorMessage: 'Harga paket perjalanan per orang (Rincian 18) wajib diisi untuk responden yang membeli paket',
        type: 2
      },
      {
        expression: "(function(){\n  let pkt = getValue('beli_paket_perjalanan');\n  let isYa = Array.isArray(pkt) ? pkt[0]?.value == '1' : pkt == '1';\n  if (!isYa) return false;\n  let val = getValue('harga_paket');\n  if (val === null || val === undefined || val === '') return false;\n  return Number(val) <= 0;\n})()",
        errorMessage: 'Harga paket perjalanan per orang (Rincian 18) harus lebih besar dari Rp 0',
        type: 2
      },
      {
        expression: "(function(){\n  let val = getValue('harga_paket');\n  if (val === null || val === undefined || val === '') return false;\n  return Number(val) > 50000000;\n})()",
        errorMessage: 'Harga paket perjalanan per orang melebihi Rp 50.000.000, mohon pastikan kembali kebenaran datanya',
        type: 1
      }
    ],
    c => {
      c.enableCondition = "let pkt = getValue('beli_paket_perjalanan');\n(Array.isArray(pkt) ? pkt[0]?.value : pkt) == '1'";
      c.componentEnable = 'beli_paket_perjalanan';
    }
  );

  console.log('\n--- Memicu Kompilasi Server ---');
  const compRes = await fetch('https://fasih-survey.bps.go.id/designer/api/template/compile-template/' + templateId, {
    headers: { 'Authorization': 'Bearer ' + token }
  });
  const compJson = await compRes.json();
  console.log('Compile result:', compJson.message || compJson);

  console.log('\n--- Mengunduh develop file terbaru ---');
  const devRes = await fetch('https://fasih-survey.bps.go.id/designer/api/template/develop/file/' + templateId, {
    headers: { 'Authorization': 'Bearer ' + token }
  });
  const devJson = await devRes.json();
  const tmplOutPath = path.join(__dirname, '..', 'templates', templateId, 'template.json');
  fs.writeFileSync(tmplOutPath, JSON.stringify(devJson, null, 2), 'utf8');
  console.log('template.json berhasil disinkronkan dari server!');
}

run().catch(err => {
  console.error('Error:', err);
  process.exit(1);
});
