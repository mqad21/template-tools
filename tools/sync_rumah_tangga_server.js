const fs = require('fs');
const path = require('path');
const {
  listSections,
  listComponents,
  getSectionDetail,
  getComponentDetail,
  saveSection,
  saveQuestion,
  moveSectionPosition,
  compileTemplate,
  fetchDevelopFile,
  fetchValidationDevelopFile
} = require('./core/api');

const TEMPLATE_ID = '02253659-12a6-4889-b66a-ac4e9c218d4d';
const tmplPath = path.resolve(__dirname, `../templates/${TEMPLATE_ID}/template.json`);
const valPath = path.resolve(__dirname, `../templates/${TEMPLATE_ID}/validation.json`);

function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

(async () => {
  try {
    console.log(`=== SINKRONISASI SERVER FASIH [${TEMPLATE_ID}] ===\n`);
    const localTmpl = JSON.parse(fs.readFileSync(tmplPath, 'utf8'));
    const localSections = (localTmpl.components || []).flat();

    // 1. Ambil daftar seksi server
    let listRes = await listSections(TEMPLATE_ID);
    let serverSections = (listRes && listRes.data) || [];
    console.log(`Seksi server saat ini (${serverSections.length}):`, serverSections.map(s => s.name || s.dataKey || s.id));

    // 2. Buat atau update seksi server agar cocok dengan 6 seksi lokal
    const desiredSecKeys = localSections.map(s => s.dataKey);

    for (let i = 0; i < localSections.length; i++) {
      const lSec = localSections[i];
      let sSec = serverSections.find(s => s.dataKey === lSec.dataKey);

      // Jika seksi belum ada berdasarkan dataKey, cek apakah ada seksi default tanpa dataKey
      if (!sSec && i === 0 && serverSections.length > 0 && !serverSections[0].dataKey) {
        sSec = serverSections[0];
      }

      const payload = {
        id: sSec ? sSec.id : undefined,
        templateId: TEMPLATE_ID,
        reffTemplateId: TEMPLATE_ID,
        name: lSec.name || lSec.label,
        description: lSec.description || '',
        dataKey: lSec.dataKey,
        enablingCondition: lSec.enableCondition || null,
        enableCondition: lSec.enableCondition || null,
        componentEnable: Array.isArray(lSec.componentEnable) ? lSec.componentEnable.join(',') : (lSec.componentEnable || null),
        position: i,
        isDeleted: false
      };

      console.log(`Menyimpan metadata seksi [${i}]: ${lSec.dataKey} (${lSec.name})...`);
      const saveRes = await saveSection(payload);
      if (saveRes && saveRes.data && !sSec) {
        console.log(`   -> Seksi baru berhasil dibuat: id = ${saveRes.data.id || saveRes.data}`);
      }
      await delay(300);
    }

    // Refresh daftar seksi server setelah pembuatan
    listRes = await listSections(TEMPLATE_ID);
    serverSections = (listRes && listRes.data) || [];
    console.log(`\nDaftar seksi server teraktual (${serverSections.length}):`);
    serverSections.forEach((s, idx) => {
      console.log(`  [${idx}] id: ${s.id} | dataKey: ${s.dataKey} | name: ${s.name}`);
    });

    // 3. Simpan komponen untuk setiap seksi
    for (let sIdx = 0; sIdx < localSections.length; sIdx++) {
      const lSec = localSections[sIdx];
      const sSec = serverSections.find(s => s.dataKey === lSec.dataKey);
      if (!sSec) {
        console.error(`Seksi ${lSec.dataKey} tidak ditemukan di server!`);
        continue;
      }

      console.log(`\n--- Memproses komponen seksi [${sIdx}]: ${lSec.dataKey} (UUID: ${sSec.id}) ---`);
      const compsRes = await listComponents(sSec.id);
      const serverComps = (compsRes && compsRes.data) || [];
      const serverCompMap = {};
      serverComps.forEach(c => {
        if (c.dataKey) serverCompMap[c.dataKey] = c;
      });

      const lComps = (lSec.components || []).flat();
      console.log(`Total komponen lokal: ${lComps.length}, komponen server: ${serverComps.length}`);

      for (let cIdx = 0; cIdx < lComps.length; cIdx++) {
        const comp = lComps[cIdx];
        const existing = serverCompMap[comp.dataKey] || (serverComps.length === lComps.length ? serverComps[cIdx] : null);

        let serverDetail = null;
        if (existing && existing.id) {
          try {
            const det = await getComponentDetail(existing.id);
            serverDetail = det && det.data ? det.data : null;
          } catch {}
        }

        const rawOpts = Array.isArray(comp.options) && comp.options.length > 0
          ? comp.options
          : (Array.isArray(comp.componentOption) ? comp.componentOption : (serverDetail?.componentOption || []));

        const existingOpts = serverDetail?.componentOption || [];
        const usedOptIds = new Set();
        const componentOption = rawOpts.map((o, idx) => {
          const matched = existingOpts.find(eo => String(eo.value) === String(o.value) && !usedOptIds.has(eo.id));
          const optId = o.id || matched?.id || undefined;
          if (optId) usedOptIds.add(optId);
          return {
            id: optId,
            value: o.value === undefined ? String(idx + 1) : String(o.value),
            label: o.label || '',
            open: !!o.open,
            description: o.description || '',
            isDeleted: false
          };
        });

        // Hapus option server lama yang tidak lagi dipakai
        for (const eo of existingOpts) {
          if (!usedOptIds.has(eo.id)) {
            componentOption.push({ ...eo, isDeleted: true });
          }
        }

        const desiredVals = comp.validation || comp.validations || [];
        const existingVals = serverDetail?.validation || [];
        const maxValLen = Math.max(desiredVals.length, existingVals.length);
        const mergedValidation = [];
        for (let vi = 0; vi < maxValLen; vi++) {
          const ev = existingVals[vi];
          const dv = desiredVals[vi];
          if (dv) {
            mergedValidation.push({
              id: ev ? ev.id : undefined,
              dataKey: comp.dataKey,
              componentValidation: comp.dataKey,
              validations: [],
              isDeleted: false,
              expression: dv.expression || dv.test,
              type: dv.type || 2,
              errorMessage: dv.errorMessage || dv.message,
              status: null
            });
          } else if (ev) {
            mergedValidation.push({
              ...ev,
              componentValidation: comp.dataKey,
              isDeleted: true
            });
          }
        }

        const payload = {
          ...(serverDetail || {}),
          ...comp,
          id: existing ? existing.id : comp.id || undefined,
          sectionId: sSec.id,
          position: cIdx + 1,
          type: serverDetail ? serverDetail.type : 2,
          questionTypeId: comp.questionTypeId || comp.type || serverDetail?.questionTypeId || (existing ? existing.questionTypeId : undefined),
          required: comp.required ?? false,
          enableCondition: comp.enableCondition ?? serverDetail?.enableCondition ?? null,
          componentEnable: Array.isArray(comp.componentEnable) ? comp.componentEnable.join(',') : (comp.componentEnable || null),
          expression: comp.expression ?? serverDetail?.expression ?? null,
          componentVar: Array.isArray(comp.componentVar) ? comp.componentVar.join(',') : (comp.componentVar || null),
          componentOption: componentOption.length > 0 ? componentOption : null,
          validation: mergedValidation.length > 0 ? mergedValidation : null,
          hint: comp.hint || serverDetail?.hint || null,
          isDeleted: false
        };

        delete payload.options;
        delete payload.validations;

        const res = await saveQuestion(payload);
        if (res && res.success !== false) {
          process.stdout.write(`.`);
        } else {
          console.error(`\nGagal menyimpan komponen ${comp.dataKey}:`, res);
        }
        await delay(120);
      }
      console.log(`\nSeksi ${lSec.dataKey} selesai disinkronkan.`);
    }

    // 4. Susun urutan seksi secara konsisten dari 0 s.d. N-1
    console.log(`\n--- Menata urutan seksi di server (0 s.d. ${desiredSecKeys.length - 1}) ---`);
    listRes = await listSections(TEMPLATE_ID);
    serverSections = (listRes && listRes.data) || [];

    for (let idx = 0; idx < desiredSecKeys.length; idx++) {
      const key = desiredSecKeys[idx];
      const sec = serverSections.find(s => s.dataKey === key);
      if (sec) {
        await moveSectionPosition({ id: sec.id, position: idx });
        console.log(`Posisi seksi [${idx}]: ${key} (UUID: ${sec.id}) -> Sukses`);
        await delay(200);
      }
    }

    // 5. Kompilasi server FASIH
    console.log(`\n--- Memicu kompilasi server FASIH ---`);
    const compRes = await compileTemplate(TEMPLATE_ID);
    console.log('Hasil kompilasi:', compRes.message || compRes.status || 'Berhasil');

    // 6. Unduh develop file resmi dari server
    console.log(`\n--- Mengunduh develop file resmi terkompilasi ---`);
    const devRes = await fetchDevelopFile(TEMPLATE_ID);
    const compiledTemplate = devRes.data || devRes;
    if (compiledTemplate && compiledTemplate.components) {
      fs.writeFileSync(tmplPath, JSON.stringify(compiledTemplate, null, 2), 'utf8');
      console.log(`Template resmi tersimpan ke: ${tmplPath}`);
    }

    // 7. Unduh dan sinkronkan validation.json resmi
    try {
      const valRes = await fetchValidationDevelopFile(TEMPLATE_ID);
      const valData = valRes.data || valRes;
      if (valData) {
        fs.writeFileSync(valPath, JSON.stringify(valData, null, 2), 'utf8');
        console.log(`Validation resmi tersimpan ke: ${valPath}`);
      }
    } catch (ve) {
      console.log(`Info validation.json: ${ve.message}`);
    }

    console.log(`\n=== SINKRONISASI DAN KOMPILASI SELESAI SUKSES! ===\n`);
  } catch (err) {
    console.error('Error proses:', err.message, err.stack);
  }
})();
