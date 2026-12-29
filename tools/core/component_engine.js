const fs = require('fs');
const path = require('path');
const {
  resolveProjectPath,
  listSections,
  listComponents,
  getComponentDetail,
  saveQuestion,
  moveComponentSubsection,
  compileTemplate,
  fetchDevelopFile
} = require('./api');

function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function mergeValidationList(dataKey, desiredRules = [], existingValidations = []) {
  const result = [];
  const maxLen = Math.max(desiredRules.length, existingValidations.length);

  for (let i = 0; i < maxLen; i++) {
    const existing = existingValidations[i];
    const desired = desiredRules[i];

    if (desired) {
      const compValStr = Array.isArray(desired.componentValidation)
        ? desired.componentValidation.join(',')
        : (desired.componentValidation || dataKey);
      result.push({
        id: existing ? existing.id : (desired.id || require('crypto').randomUUID()),
        dataKey,
        componentValidation: compValStr,
        validations: [],
        isDeleted: false,
        expression: desired.expression || desired.test,
        type: desired.type || 2,
        errorMessage: desired.errorMessage || desired.message,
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

function extractDependencies(expr) {
  if (!expr || typeof expr !== 'string') return [];
  const matches = [...expr.matchAll(/getValue\(['"]([^'"]+)['"]\)/g)].map(m => m[1]);
  return [...new Set(matches)];
}

/**
 * Menyimpan atau memperbarui 1 komponen ke server FASIH, lalu langsung compile
 * dan download develop file resmi terbaru.
 *
 * @param {string} templateIdOrPath - UUID template atau path folder/file template
 * @param {string|object} compOrDataKey - dataKey string (baca dari template.json) atau objek komponen langsung
 * @param {object} [patchOverrides] - override parsial untuk komponen (opsional)
 * @param {object} [options] - opsi API (bearer token, dsb)
 */
async function saveComponentAndCompile(templateIdOrPath, compOrDataKey, patchOverrides = {}, options = {}) {
  const { templateId, templatePath } = resolveProjectPath(templateIdOrPath);

  if (!fs.existsSync(templatePath)) {
    throw new Error(`File template tidak ditemukan: ${templatePath}`);
  }

  const localTemplate = JSON.parse(fs.readFileSync(templatePath, 'utf8'));
  const sections = Array.isArray(localTemplate.components[0])
    ? localTemplate.components[0]
    : localTemplate.components;

  let targetComp = null;
  let targetSec = null;
  let parentComp = null;
  let compPosition = null;

  const searchKey = typeof compOrDataKey === 'string' ? compOrDataKey : compOrDataKey.dataKey;

  // 1. Cari komponen di template lokal (mendukung root dan nested childs)
  for (const sec of sections) {
    const comps = (sec.components || []).flat();
    for (let i = 0; i < comps.length; i++) {
      const c = comps[i];
      if (c.dataKey === searchKey) {
        targetSec = sec;
        targetComp = { ...c, ...patchOverrides };
        compPosition = i;
        break;
      }
      if (c.components && Array.isArray(c.components)) {
        const childs = c.components.flat();
        const chIdx = childs.findIndex(ch => ch.dataKey === searchKey);
        if (chIdx !== -1) {
          targetSec = sec;
          parentComp = c;
          targetComp = { ...childs[chIdx], ...patchOverrides };
          compPosition = chIdx;
          break;
        }
      }
    }
    if (targetComp) break;
  }

  // Jika tidak ditemukan di lokal tapi objek diberikan langsung
  if (!targetComp && typeof compOrDataKey === 'object') {
    targetComp = { ...compOrDataKey, ...patchOverrides };
  }

  if (!targetComp) {
    throw new Error(`Komponen dengan dataKey '${searchKey}' tidak ditemukan di template lokal.`);
  }

  console.log(`\n=== UPDATE PER KOMPONEN & COMPILE: [${targetComp.dataKey}] ===`);
  console.log(`Template ID: ${templateId}`);

  // 2. Ambil seksi dari server
  const secRes = await listSections(templateId, options);
  const serverSections = (secRes && secRes.data) || [];

  let matchedServerSec = null;
  if (targetSec) {
    matchedServerSec = serverSections.find(s => s.dataKey === targetSec.dataKey) ||
      serverSections.find(s => (s.name || '').includes(targetSec.dataKey)) ||
      serverSections[sections.indexOf(targetSec)];
  }

  if (!matchedServerSec && serverSections.length > 0) {
    matchedServerSec = serverSections[0];
  }

  if (!matchedServerSec) {
    throw new Error(`Seksi untuk komponen '${targetComp.dataKey}' tidak ditemukan di server.`);
  }

  const secId = matchedServerSec.id;
  console.log(`Seksi Target Server: ${matchedServerSec.name || matchedServerSec.dataKey} (ID: ${secId})`);

  // 3. Ambil daftar komponen di seksi server (termasuk anak nested)
  const compListRes = await listComponents(secId, options);
  const serverComps = (compListRes && compListRes.data) || [];

  let existing = null;
  let serverParent = null;

  for (const sc of serverComps) {
    if (sc.dataKey === targetComp.dataKey) {
      existing = sc;
      break;
    }
    if (sc.children && Array.isArray(sc.children)) {
      const ch = sc.children.find(c => c.dataKey === targetComp.dataKey);
      if (ch) {
        existing = ch;
        serverParent = sc;
        break;
      }
    }
  }

  const parentId = targetComp.parentId || existing?.parentId || serverParent?.id || null;

  let serverDetail = null;
  if (existing && existing.id) {
    try {
      const detRes = await getComponentDetail(existing.id, options);
      serverDetail = (detRes && detRes.data) ? detRes.data : null;
    } catch (_) {
      serverDetail = null;
    }
  }

  // 4. Bangun payload komponen secara presisi
  const compType = targetComp.type || targetComp.questionTypeId || serverDetail?.questionTypeId || 2;

  // Auto dependensi componentVar
  const compExpression = targetComp.expression !== undefined ? targetComp.expression : (serverDetail?.expression ?? null);
  let compVarStr = Array.isArray(targetComp.componentVar)
    ? targetComp.componentVar.join(',')
    : (targetComp.componentVar ?? serverDetail?.componentVar ?? null);

  if (!compVarStr && compExpression) {
    const deps = extractDependencies(compExpression);
    if (deps.length > 0) compVarStr = deps.join(',');
  }

  // Auto dependensi componentEnable
  let compEnableStr = Array.isArray(targetComp.componentEnable)
    ? targetComp.componentEnable.join(',')
    : (targetComp.componentEnable ?? serverDetail?.componentEnable ?? null);

  const enableCond = targetComp.enableCondition ?? serverDetail?.enableCondition ?? null;
  if (!compEnableStr && enableCond) {
    const deps = extractDependencies(enableCond);
    if (deps.length > 0) compEnableStr = deps.join(',');
  }

  // Range
  const rawRange = Array.isArray(targetComp.rangeInput) ? targetComp.rangeInput[0] : targetComp.rangeInput;
  const rangeMin = targetComp.rangeMin !== undefined && targetComp.rangeMin !== null
    ? String(targetComp.rangeMin)
    : (targetComp.min !== undefined && targetComp.min !== null
      ? String(targetComp.min)
      : (targetComp.minimum !== undefined && targetComp.minimum !== null
        ? String(targetComp.minimum)
        : (rawRange?.min !== undefined && rawRange?.min !== null ? String(rawRange.min) : (serverDetail?.rangeMin ?? null))));

  const rangeMax = targetComp.rangeMax !== undefined && targetComp.rangeMax !== null
    ? String(targetComp.rangeMax)
    : (targetComp.max !== undefined && targetComp.max !== null
      ? String(targetComp.max)
      : (targetComp.maximum !== undefined && targetComp.maximum !== null
        ? String(targetComp.maximum)
        : (rawRange?.max !== undefined && rawRange?.max !== null ? String(rawRange.max) : (serverDetail?.rangeMax ?? null))));

  const rangeStep = targetComp.rangeStep !== undefined && targetComp.rangeStep !== null
    ? String(targetComp.rangeStep)
    : (rawRange?.step !== undefined && rawRange?.step !== null ? String(rawRange.step) : (serverDetail?.rangeStep ?? null));

  const hasRange = targetComp.range ?? serverDetail?.range ?? (rangeMin !== null || rangeMax !== null);

  const desiredVals = Array.isArray(targetComp.validation)
    ? targetComp.validation
    : (Array.isArray(targetComp.validations) ? targetComp.validations : []);
  const existingVals = serverDetail?.validation || [];
  const mergedValidation = mergeValidationList(targetComp.dataKey, desiredVals, existingVals);

  const rawOpts = Array.isArray(targetComp.options) && targetComp.options.length > 0
    ? targetComp.options
    : (Array.isArray(targetComp.componentOption) ? targetComp.componentOption : (serverDetail?.componentOption || []));

  const existingOpts = serverDetail?.componentOption || [];
  const usedOptIds = new Set();
  const componentOption = rawOpts.map((o, idx) => {
    const matchedOpt = existingOpts.find(eo => String(eo.value) === String(o.value) && !usedOptIds.has(eo.id));
    const optId = o.id || matchedOpt?.id || undefined;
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

  const payload = {
    ...(serverDetail || {}),
    ...targetComp,
    id: existing ? existing.id : targetComp.id || undefined,
    parentId,
    sectionId: secId,
    position: compPosition !== null ? compPosition + 1 : (serverDetail?.position || 1),
    type: compType,
    questionTypeId: compType,
    required: targetComp.required ?? serverDetail?.required ?? false,
    enableCondition: enableCond,
    componentEnable: compEnableStr,
    expression: compExpression,
    componentVar: compVarStr,
    range: hasRange,
    rangeMin,
    rangeMax,
    rangeStep,
    validation: mergedValidation,
    ...(componentOption.length > 0 ? { componentOption } : {})
  };

  delete payload.options;
  delete payload.validations;

  console.log(`Menyimpan komponen '${targetComp.dataKey}' ke server (type: ${compType})...`);
  const saveRes = await saveQuestion(payload, options);
  const savedId = existing?.id || saveRes?.data?.id || saveRes?.id;
  console.log(`Komponen berhasil disimpan! (UUID: ${savedId})`);

  // Posisikan komponen dengan mempertahankan parentId yang tepat
  if (compPosition !== null && savedId) {
    try {
      await moveComponentSubsection({ id: savedId, position: compPosition, parentId: parentId || null }, options);
      await delay(150);
    } catch (_) {}
  }

  // 5. LANGSUNG TEMBAK API COMPILE
  console.log(`\nMenjalankan kompilasi server untuk template ${templateId}...`);
  try {
    const compRes = await compileTemplate(templateId, options);
    console.log(`Hasil Compile Server: ${compRes?.message || 'Compile Success'}`);
  } catch (cErr) {
    console.warn(`[PERINGATAN] Compile response: ${cErr.message}`);
  }

  // 6. Unduh develop file resmi terbaru
  console.log(`Mengunduh develop file resmi terbaru dari server...`);
  const devData = await fetchDevelopFile(templateId, options);
  if (devData) {
    fs.writeFileSync(templatePath, JSON.stringify(devData, null, 2), 'utf8');
  }
  console.log(`Template lokal [${templatePath}] tersinkronisasi bersih!`);

  return { success: true, componentId: savedId, dataKey: targetComp.dataKey };
}

module.exports = {
  saveComponentAndCompile
};
