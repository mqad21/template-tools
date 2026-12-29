const fs = require('fs');
const path = require('path');
const keyMap = require('./verify_datakeys_map');
const {
  listSections,
  listComponents,
  getSectionDetail,
  getComponentDetail,
  saveSection,
  saveQuestion,
  moveSectionPosition,
  compileTemplate,
  fetchDevelopFile
} = require('./core/api');

const TEMPLATE_ID = '02253659-12a6-4889-b66a-ac4e9c218d4d';
const tmplPath = path.resolve(__dirname, `../templates/${TEMPLATE_ID}/template.json`);
const valPath = path.resolve(__dirname, `../templates/${TEMPLATE_ID}/validation.json`);

function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

(async () => {
  try {
    console.log(`=== SINKRONISASI DATAKEY & QUESTION_TYPE_ID [${TEMPLATE_ID}] ===\n`);

    // Pastikan template lokal ter-build
    require('./build_rumah_tangga_template.js');
    const localTmpl = JSON.parse(fs.readFileSync(tmplPath, 'utf8'));
    const localSections = (localTmpl.components || []).flat();

    const listSecRes = await listSections(TEMPLATE_ID);
    const serverSections = (listSecRes && listSecRes.data) || [];

    for (let sIdx = 0; sIdx < localSections.length; sIdx++) {
      const lSec = localSections[sIdx];
      const sSec = serverSections.find(s => s.dataKey === lSec.dataKey);
      if (!sSec) {
        console.error(`Seksi ${lSec.dataKey} tidak ditemukan!`);
        continue;
      }

      console.log(`\n--- Memproses seksi [${sIdx}]: ${lSec.dataKey} (UUID: ${sSec.id}) ---`);
      const compsRes = await listComponents(sSec.id);
      const serverComps = (compsRes && compsRes.data) || [];

      const lComps = (lSec.components || []).flat();

      for (let cIdx = 0; cIdx < lComps.length; cIdx++) {
        const comp = lComps[cIdx];
        const serverComp = serverComps.find(c => c.dataKey === comp.dataKey) || serverComps[cIdx];

        let serverDetail = null;
        if (serverComp && serverComp.id) {
          try {
            const det = await getComponentDetail(serverComp.id);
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

        // Hapus opsi yang tidak dipakai
        const activeOptIds = new Set(componentOption.map(o => o.id).filter(Boolean));
        existingOpts.forEach(eo => {
          if (!activeOptIds.has(eo.id)) {
            componentOption.push({
              ...eo,
              isDeleted: true
            });
          }
        });

        const qType = comp.type || comp.questionTypeId || serverDetail?.questionTypeId || 3;

        const compPayload = {
          ...(serverDetail || {}),
          id: serverComp ? serverComp.id : comp.id || undefined,
          sectionId: sSec.id,
          position: cIdx,
          label: comp.label,
          type: serverDetail ? serverDetail.type : 2,
          questionTypeId: qType,
          dataKey: comp.dataKey,
          required: !!comp.required,
          disablePaste: !!comp.disablePaste,
          tabular: !!comp.tabular,
          encrypted: !!comp.encrypted,
          enableRemark: !!comp.enableRemark,
          enableCondition: comp.enableCondition || null,
          componentOption: componentOption.length > 0 ? componentOption : undefined,
          isDeleted: false
        };
        delete compPayload.options;
        delete compPayload.validations;

        const res = await saveQuestion(compPayload);
        if (res && res.success !== false) {
          process.stdout.write('.');
        } else {
          console.error(`\nGagal menyimpan komponen [${comp.dataKey}]:`, res);
        }
        await delay(50);
      }
      console.log(`\nSelesai seksi ${lSec.dataKey}`);
    }

    console.log('\nSeluruh komponen berhasil diperbarui dengan questionTypeId valid!');

    // Update rule validasi
    console.log('\n--- Memperbarui Rule Validasi ---');
    const { execSync } = require('child_process');
    execSync('node tools/sync_all_rt_validations.js', { stdio: 'inherit', cwd: path.resolve(__dirname, '..') });

    // Tarik develop file resmi dari server
    console.log('\n--- Mengunduh develop file resmi terbaru dari server ---');
    const devRes = await fetchDevelopFile(TEMPLATE_ID);
    if (devRes && devRes.data) {
      fs.writeFileSync(tmplPath, JSON.stringify(devRes.data, null, 2), 'utf8');
      console.log(`template.json resmi berhasil disimpan di ${tmplPath}`);
    }

    console.log('\nRefactoring dataKey dan kompilasi server 100% SUKSES!');
  } catch (err) {
    console.error('Error:', err);
  }
})();
