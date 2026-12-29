/**
 * Excel Metadata and Rule Validation Engine for FASIH Designer
 * 
 * Extracts metadata (min, max, maxLength, required, decimal)
 * and validation rules from Excel files (ID and EN).
 * Formats bilingual labels and builds FASIH-compliant validation rules.
 */

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const XLSX = require('xlsx');

// Mapping from Excel variable names / codes to template dataKeys
const DEFAULT_VAR_MAP = {
  'R1': 'nama_usaha',
  'R2': 'nama_pemilik',
  'R3': 'no_telp',
  'R4': 'jk_pemilik',
  'R5a': 'lokasi_provinsi',
  'R5b': 'lokasi_kabupaten',
  'R6': 'jenis_usaha',
  'R6_lainnya': 'jenis_usaha_lainnya',
  'R7a': 'kegiatan_utama',
  'R7b': 'produk_utama',
  'R8': 'skala_usaha',
  'R9': 'r9_divider',
  'R9a_1': 'tk_tetap_banyuwangi',
  'R9a_2': 'tk_tetap_jatim',
  'R9a_3': 'tk_tetap_luar_jatim',
  'R9b_1': 'tk_tidaktetap_banyuwangi',
  'R9b_2': 'tk_tidaktetap_jatim',
  'R9b_3': 'tk_tidaktetap_luar_jatim',
  'R10': 'tambah_tk',
  'R11': 'jml_tambah_tk',
  'R12': 'r12_divider',
  'R12a': 'tk_tambah_banyuwangi',
  'R12b': 'tk_tambah_jatim',
  'R12c': 'tk_tambah_luar_jatim',
  'R12d': 'tk_tambah_total',
  'R13': 'tingkat_kapasitas',
  'R14': 'bentuk_peningkatan_kapasitas',
  'R14_lainnya': 'kapasitas_lainnya',
  'R15': 'r15_divider',
  'R15a': 'biaya_upah',
  'R15b': 'biaya_operasional',
  'R15c_1': 'biaya_produksi_banyuwangi',
  'R15c_2': 'biaya_produksi_jatim',
  'R15c_3': 'biaya_produksi_luar_jatim',
  'R15d_1': 'biaya_beli_banyuwangi',
  'R15d_2': 'biaya_beli_jatim',
  'R15d_3': 'biaya_beli_luar_jatim',
  'R16': 'r16_divider',
  'R16a': 'nilai_output_utama',
  'R16b': 'nilai_output_lainnya',
  'R_Catatan': 'catatan'
};

function normalizeText(txt) {
  if (txt == null) return '';
  return String(txt).replace(/\r?\n/g, ' ').replace(/\s+/g, ' ').trim();
}

function findExcelFiles(templateDir) {
  const files = fs.readdirSync(templateDir);
  let idFile = null;
  let enFile = null;

  for (const f of files) {
    if (!f.endsWith('.xlsx')) continue;
    if (f.toLowerCase().includes('[english]') || f.toLowerCase().includes('english')) {
      enFile = path.join(templateDir, f);
    } else if (f.toLowerCase().includes('metadata') || f.toLowerCase().includes('rule')) {
      idFile = path.join(templateDir, f);
    }
  }

  // fallback if only one file
  if (!idFile && enFile) idFile = enFile;
  if (!enFile && idFile) enFile = idFile;

  return { idFile, enFile };
}

function parseExcelSheets(idPath, enPath) {
  const wbId = XLSX.readFile(idPath);
  const wbEn = XLSX.readFile(enPath);

  const sheetNameId = wbId.SheetNames[0];
  const sheetNameEn = wbEn.SheetNames[0];

  const rowsId = XLSX.utils.sheet_to_json(wbId.Sheets[sheetNameId], { header: 1 });
  const rowsEn = XLSX.utils.sheet_to_json(wbEn.Sheets[sheetNameEn], { header: 1 });

  // Header row is index 1 (second row)
  const rawHeaders = rowsId[1] || [];
  const headerId = [];
  for (let c = 0; c < 30; c++) {
    headerId[c] = normalizeText(rawHeaders[c]).toLowerCase();
  }

  const findIdx = (predicate) => {
    return headerId.findIndex(h => h && predicate(h));
  };

  const colIdx = {
    no: findIdx(h => h.startsWith('no')),
    label: findIdx(h => h.includes('pertanyaan') || h.includes('label')),
    varName: findIdx(h => h.includes('nama variabel') || h.includes('variabel')),
    required: findIdx(h => h.includes('mandatory') || h.includes('required')),
    dataType: findIdx(h => h.includes('tipe data')),
    options: findIdx(h => h.includes('option')),
    min: findIdx(h => h.includes('min range')),
    max: findIdx(h => h.includes('max range')),
    maxLen: findIdx(h => h.includes('max length')),
    decLen: findIdx(h => h.includes('decimal length')),
    defaultVal: findIdx(h => h.includes('nilai default')),
    errNo: findIdx(h => h.includes('nomor error')),
    errCond: findIdx(h => h.includes('kondisi error')),
    errMsg: findIdx(h => h.includes('pesan kesalahan')),
    errType: findIdx(h => h.includes('jenis error'))
  };

  const records = [];
  let currentVar = '';
  let currentNo = '';

  const maxRows = Math.max(rowsId.length, rowsEn.length);

  for (let r = 2; r < maxRows; r++) {
    const rowId = rowsId[r] || [];
    const rowEn = rowsEn[r] || [];

    const no = normalizeText(colIdx.no !== -1 ? rowId[colIdx.no] : '');
    const varName = normalizeText(colIdx.varName !== -1 ? rowId[colIdx.varName] : '');

    if (no) currentNo = no;
    if (varName) currentVar = varName;

    // Skip instructional example row
    if (currentNo.toLowerCase().includes('contoh') || currentVar.toLowerCase().includes('website')) {
      continue;
    }

    const labelId = normalizeText(colIdx.label !== -1 ? rowId[colIdx.label] : '');
    const labelEn = normalizeText(colIdx.label !== -1 ? rowEn[colIdx.label] : '');
    const reqStr = normalizeText(colIdx.required !== -1 ? rowId[colIdx.required] : '');
    const dataType = normalizeText(colIdx.dataType !== -1 ? rowId[colIdx.dataType] : '');
    const options = normalizeText(colIdx.options !== -1 ? rowId[colIdx.options] : '');

    const minRaw = colIdx.min !== -1 ? rowId[colIdx.min] : undefined;
    const maxRaw = colIdx.max !== -1 ? rowId[colIdx.max] : undefined;
    const maxLenRaw = colIdx.maxLen !== -1 ? rowId[colIdx.maxLen] : undefined;
    const decLenRaw = colIdx.decLen !== -1 ? rowId[colIdx.decLen] : undefined;
    const defRaw = colIdx.defaultVal !== -1 ? rowId[colIdx.defaultVal] : undefined;

    const errNo = normalizeText(colIdx.errNo !== -1 ? rowId[colIdx.errNo] : '');
    const errCond = normalizeText(colIdx.errCond !== -1 ? rowId[colIdx.errCond] : '');
    const errMsgId = normalizeText(colIdx.errMsg !== -1 ? rowId[colIdx.errMsg] : '');
    const errMsgEn = normalizeText(colIdx.errMsg !== -1 ? rowEn[colIdx.errMsg] : '');
    const errType = normalizeText(colIdx.errType !== -1 ? rowId[colIdx.errType] : '');

    // Associate cross-field error conditions with the primary target variable
    let targetVar = currentVar;
    const lowerCond = errCond.toLowerCase();
    if (lowerCond.includes('r9a_1 + r9a_2 + r9a_3 = 0')) {
      targetVar = 'R9a_3';
    } else if (lowerCond.includes('r16a = 0 dan r16b = 0')) {
      targetVar = 'R16a';
    } else if (lowerCond.includes('r12d != r11')) {
      targetVar = 'R12d';
    }

    if (targetVar || errCond) {
      records.push({
        row: r + 1,
        no: currentNo,
        varName: targetVar,
        labelId,
        labelEn,
        required: reqStr.toLowerCase() === 'ya' || reqStr.toLowerCase() === 'wajib diisi',
        dataType,
        options,
        min: minRaw !== undefined && minRaw !== '' && !isNaN(minRaw) ? Number(minRaw) : null,
        max: maxRaw !== undefined && maxRaw !== '' && !isNaN(maxRaw) ? Number(maxRaw) : null,
        maxLength: maxLenRaw !== undefined && maxLenRaw !== '' && !isNaN(maxLenRaw) ? Number(maxLenRaw) : null,
        decimalLength: decLenRaw !== undefined && decLenRaw !== '' && !isNaN(decLenRaw) ? Number(decLenRaw) : null,
        defaultValue: defRaw !== undefined && defRaw !== '' ? defRaw : null,
        errNo,
        errCond,
        errMsgId,
        errMsgEn,
        errType: errType.toLowerCase().includes('warning') ? 1 : 2
      });
    }
  }

  return records;
}

/**
 * Builds validation functions tailored for FASIH form engine runtime
 */
function buildRuleValidations(records, varMap) {
  const rulesByVar = {};

  records.forEach(rec => {
    const dataKey = varMap[rec.varName] || rec.varName;
    if (!dataKey) return;

    if (!rulesByVar[dataKey]) {
      rulesByVar[dataKey] = {
        metadata: {
          required: rec.required,
          min: rec.min,
          max: rec.max,
          maxLength: rec.maxLength,
          decimalLength: rec.decimalLength,
          labelId: rec.labelId,
          labelEn: rec.labelEn,
          no: rec.no
        },
        validations: []
      };
    } else {
      if (rec.required) rulesByVar[dataKey].metadata.required = true;
      if (rec.min !== null) rulesByVar[dataKey].metadata.min = rec.min;
      if (rec.max !== null) rulesByVar[dataKey].metadata.max = rec.max;
      if (rec.maxLength !== null) rulesByVar[dataKey].metadata.maxLength = rec.maxLength;
      if (rec.labelId) rulesByVar[dataKey].metadata.labelId = rec.labelId;
      if (rec.labelEn) rulesByVar[dataKey].metadata.labelEn = rec.labelEn;
    }

    if (rec.errCond) {
      rulesByVar[dataKey].validations.push({
        errNo: rec.errNo,
        errCond: rec.errCond,
        msgId: rec.errMsgId,
        msgEn: rec.errMsgEn,
        type: rec.errType
      });
    }
  });

  return rulesByVar;
}

function processTemplateWithExcel(templateId, excelFileId = null, excelFileEn = null) {
  const templateDir = path.resolve(process.cwd(), 'templates', templateId);
  if (!fs.existsSync(templateDir)) {
    throw new Error(`Direktori template tidak ditemukan: ${templateDir}`);
  }

  const tmplPath = path.join(templateDir, 'template.json');
  const valPath = path.join(templateDir, 'validation.json');

  if (!fs.existsSync(tmplPath)) {
    throw new Error(`template.json tidak ditemukan di: ${tmplPath}`);
  }

  // Find excel files
  let idFile = excelFileId;
  let enFile = excelFileEn;
  if (!idFile) {
    const found = findExcelFiles(templateDir);
    idFile = found.idFile;
    enFile = found.enFile;
  }

  if (!idFile) {
    throw new Error(`File Excel metadata dan rule validasi tidak ditemukan di: ${templateDir}`);
  }

  console.log(`\n=== IMPORT METADATA & RULE VALIDATION DARI EXCEL ===`);
  console.log(`Template ID : ${templateId}`);
  console.log(`Excel ID    : ${path.basename(idFile)}`);
  console.log(`Excel EN    : ${enFile ? path.basename(enFile) : 'Tidak ada (pakai file ID)'}`);

  const records = parseExcelSheets(idFile, enFile || idFile);
  console.log(`Baris data Excel terurai: ${records.length}`);

  // Create versioned backup
  const backupDir = path.join(templateDir, 'backup');
  if (!fs.existsSync(backupDir)) fs.mkdirSync(backupDir, { recursive: true });
  const ts = new Date().toISOString().replace(/[:.]/g, '-');
  fs.copyFileSync(tmplPath, path.join(backupDir, `template_pre_excel_${ts}.json`));
  if (fs.existsSync(valPath)) {
    fs.copyFileSync(valPath, path.join(backupDir, `validation_pre_excel_${ts}.json`));
  }

  const tmpl = JSON.parse(fs.readFileSync(tmplPath, 'utf8'));

  // Index components by dataKey
  const compMap = {};
  for (const s of (tmpl.components || []).flat()) {
    for (const c of (s.components || []).flat()) {
      if (c && c.dataKey) compMap[c.dataKey] = c;
    }
  }

  const rulesByVar = buildRuleValidations(records, DEFAULT_VAR_MAP);

  const testFunctions = [];
  let updatedMetaCount = 0;
  let updatedRuleCount = 0;

  // Process each variable and component
  for (const [dataKey, info] of Object.entries(rulesByVar)) {
    const comp = compMap[dataKey];
    if (!comp) {
      console.warn(`[WARN] Komponen "${dataKey}" tidak ditemukan di template.json`);
      continue;
    }

    const meta = info.metadata;

    // Apply metadata to component
    if (meta.required !== undefined) {
      comp.required = meta.required;
    }
    if (meta.min !== null) {
      comp.min = meta.min;
      comp.minimum = meta.min;
    }
    if (meta.max !== null) {
      comp.max = meta.max;
      comp.maximum = meta.max;
    }
    if (meta.maxLength !== null) {
      comp.maxLength = meta.maxLength;
    }
    if (meta.decimalLength !== null) {
      comp.decimal = meta.decimalLength;
    }

    updatedMetaCount++;

    // Generate Javascript validation expressions
    const compValItems = [];
    const testFuncItems = [];

    info.validations.forEach(val => {
      let expression = null;
      let testFn = null;
      const cond = val.errCond.toLowerCase();

      // R1: Harap isi nama usaha
      if (dataKey === 'nama_usaha') {
        expression = `(function(){ let v = getValue('nama_usaha'); if (v === null || v === undefined || String(v).trim() === '') return false; return String(v).trim().length < 3; })()`;
        testFn = expression;
      }
      // R2: Harap isi nama pemilik
      else if (dataKey === 'nama_pemilik') {
        expression = `(function(){ let v = getValue('nama_pemilik'); if (v === null || v === undefined || String(v).trim() === '') return false; let s = String(v).trim(); return s.length < 3 || !/[a-zA-Z]/.test(s); })()`;
        testFn = expression;
      }
      // R4: Harap isi jenis kelamin pemilik
      else if (dataKey === 'jk_pemilik') {
        expression = `(function(){ let val = getValue('jk_pemilik'); return val === null || val === undefined || (Array.isArray(val) && (val.length === 0 || !val[0]?.value)); })()`;
        testFn = expression;
      }
      // R5a: Provinsi
      else if (dataKey === 'lokasi_provinsi') {
        expression = `(function(){ let val = getValue('lokasi_provinsi'); return val === null || val === undefined || (Array.isArray(val) && (val.length === 0 || !val[0]?.value)); })()`;
        testFn = expression;
      }
      // R5b: Kabupaten
      else if (dataKey === 'lokasi_kabupaten') {
        expression = `(function(){ let val = getValue('lokasi_kabupaten'); return val === null || val === undefined || (Array.isArray(val) && (val.length === 0 || !val[0]?.value)); })()`;
        testFn = expression;
      }
      // R6: Jenis Usaha
      else if (dataKey === 'jenis_usaha') {
        expression = `(function(){ let val = getValue('jenis_usaha'); return val === null || val === undefined || (Array.isArray(val) && (val.length === 0 || !val[0]?.value)); })()`;
        testFn = expression;
      }
      // R6_lainnya
      else if (dataKey === 'jenis_usaha_lainnya') {
        if (cond.includes('r6 = 3') && cond.includes('blank')) {
          expression = `(function(){ let ju = getValue('jenis_usaha'); let val = Array.isArray(ju) ? ju[0]?.value : (ju?.value || ju); if (String(val) !== '3') return false; let v = getValue('jenis_usaha_lainnya'); return v === null || v === undefined || String(v).trim().length === 0; })()`;
          testFn = expression;
        } else if (cond.includes('r6 != 3')) {
          expression = `(function(){ let ju = getValue('jenis_usaha'); let val = Array.isArray(ju) ? ju[0]?.value : (ju?.value || ju); if (String(val) === '3') return false; let v = getValue('jenis_usaha_lainnya'); return v !== null && v !== undefined && String(v).trim().length > 0; })()`;
          testFn = expression;
        }
      }
      // R7a: Kegiatan Utama
      else if (dataKey === 'kegiatan_utama') {
        expression = `(function(){ let v = getValue('kegiatan_utama'); if (v === null || v === undefined || String(v).trim() === '') return false; return String(v).trim().length < 3; })()`;
        testFn = expression;
      }
      // R7b: Produk Utama
      else if (dataKey === 'produk_utama') {
        expression = `(function(){ let v = getValue('produk_utama'); if (v === null || v === undefined || String(v).trim() === '') return false; return String(v).trim().length < 3; })()`;
        testFn = expression;
      }
      // R8: Skala Usaha
      else if (dataKey === 'skala_usaha') {
        expression = `(function(){ let val = getValue('skala_usaha'); return val === null || val === undefined || (Array.isArray(val) && (val.length === 0 || !val[0]?.value)); })()`;
        testFn = expression;
      }
      // R9a warning: sum = 0
      else if (dataKey === 'tk_tetap_luar_jatim' && cond.includes('r9a_1 + r9a_2 + r9a_3 = 0')) {
        expression = `(function(){ let n1 = Number(getValue('tk_tetap_banyuwangi')) || 0; let n2 = Number(getValue('tk_tetap_jatim')) || 0; let n3 = Number(getValue('tk_tetap_luar_jatim')) || 0; return (n1 + n2 + n3) === 0; })()`;
        testFn = expression;
      }
      // R10: Tambah TK
      else if (dataKey === 'tambah_tk') {
        expression = `(function(){ let val = getValue('tambah_tk'); return val === null || val === undefined || (Array.isArray(val) && (val.length === 0 || !val[0]?.value)); })()`;
        testFn = expression;
      }
      // R11: Jml Tambah TK
      else if (dataKey === 'jml_tambah_tk') {
        if (cond.includes('r10 = 1') && cond.includes('blank')) {
          expression = `(function(){ let t = getValue('tambah_tk'); let val = Array.isArray(t) ? t[0]?.value : (t?.value || t); if (String(val) !== '1') return false; let v = getValue('jml_tambah_tk'); return v === null || v === undefined || String(v).trim() === ''; })()`;
          testFn = expression;
        } else if (cond.includes('r11<1') || cond.includes('r11 < 1')) {
          expression = `(function(){ let t = getValue('tambah_tk'); let val = Array.isArray(t) ? t[0]?.value : (t?.value || t); if (String(val) !== '1') return false; let v = getValue('jml_tambah_tk'); if (v === null || v === undefined || String(v).trim() === '') return false; return Number(v) < 1; })()`;
          testFn = expression;
        } else if (cond.includes('r10 = 2') && cond.includes('terisi')) {
          expression = `(function(){ let t = getValue('tambah_tk'); let val = Array.isArray(t) ? t[0]?.value : (t?.value || t); if (String(val) !== '2') return false; let v = getValue('jml_tambah_tk'); return v !== null && v !== undefined && String(v).trim() !== ''; })()`;
          testFn = expression;
        }
      }
      // R12a, R12b, R12c
      else if (['tk_tambah_banyuwangi', 'tk_tambah_jatim', 'tk_tambah_luar_jatim'].includes(dataKey)) {
        if (cond.includes('r10 = 1') && cond.includes('blank')) {
          expression = `(function(){ let t = getValue('tambah_tk'); let val = Array.isArray(t) ? t[0]?.value : (t?.value || t); if (String(val) !== '1') return false; let v = getValue('${dataKey}'); return v === null || v === undefined || String(v).trim() === ''; })()`;
          testFn = expression;
        } else if (cond.includes('r10 = 2') && cond.includes('terisi')) {
          expression = `(function(){ let t = getValue('tambah_tk'); let val = Array.isArray(t) ? t[0]?.value : (t?.value || t); if (String(val) !== '2') return false; let v = getValue('${dataKey}'); return v !== null && v !== undefined && String(v).trim() !== ''; })()`;
          testFn = expression;
        }
      }
      // R12d: Total tenaga kerja tambahan == R11
      else if (dataKey === 'tk_tambah_total') {
        expression = `(function(){ let t = getValue('tambah_tk'); let val = Array.isArray(t) ? t[0]?.value : (t?.value || t); if (String(val) !== '1') return false; let r11 = Number(getValue('jml_tambah_tk')) || 0; let n1 = Number(getValue('tk_tambah_banyuwangi')) || 0; let n2 = Number(getValue('tk_tambah_jatim')) || 0; let n3 = Number(getValue('tk_tambah_luar_jatim')) || 0; let total = n1 + n2 + n3; return total !== r11; })()`;
        testFn = expression;
      }
      // R13: Tingkat Kapasitas
      else if (dataKey === 'tingkat_kapasitas') {
        expression = `(function(){ let val = getValue('tingkat_kapasitas'); return val === null || val === undefined || (Array.isArray(val) && (val.length === 0 || !val[0]?.value)); })()`;
        testFn = expression;
      }
      // R14: Bentuk Peningkatan Kapasitas
      else if (dataKey === 'bentuk_peningkatan_kapasitas') {
        if (cond.includes('r13 = 1') && cond.includes('blank')) {
          expression = `(function(){ let tk = getValue('tingkat_kapasitas'); let val = Array.isArray(tk) ? tk[0]?.value : (tk?.value || tk); if (String(val) !== '1') return false; let v = getValue('bentuk_peningkatan_kapasitas'); return !v || (Array.isArray(v) && v.length === 0); })()`;
          testFn = expression;
        } else if (cond.includes('r13 = 2') && cond.includes('terisi')) {
          expression = `(function(){ let tk = getValue('tingkat_kapasitas'); let val = Array.isArray(tk) ? tk[0]?.value : (tk?.value || tk); if (String(val) !== '2') return false; let v = getValue('bentuk_peningkatan_kapasitas'); return v && Array.isArray(v) && v.length > 0; })()`;
          testFn = expression;
        }
      }
      // R14_lainnya
      else if (dataKey === 'kapasitas_lainnya') {
        if (cond.includes('mencakup kode 7') && cond.includes('blank')) {
          expression = `(function(){ let bpk = getValue('bentuk_peningkatan_kapasitas'); if (!Array.isArray(bpk)) return false; let has7 = bpk.some(x => (x?.value || x) == '7'); if (!has7) return false; let v = getValue('kapasitas_lainnya'); return v === null || v === undefined || String(v).trim().length === 0; })()`;
          testFn = expression;
        } else if (cond.includes('tidak mencakup kode 7')) {
          expression = `(function(){ let bpk = getValue('bentuk_peningkatan_kapasitas'); if (!Array.isArray(bpk)) return false; let has7 = bpk.some(x => (x?.value || x) == '7'); if (has7) return false; let v = getValue('kapasitas_lainnya'); return v !== null && v !== undefined && String(v).trim().length > 0; })()`;
          testFn = expression;
        }
      }
      // R16a & R16b warning: both 0
      else if (dataKey === 'nilai_output_utama' && cond.includes('r16a = 0 dan r16b = 0')) {
        expression = `(function(){ let a = Number(getValue('nilai_output_utama')) || 0; let b = Number(getValue('nilai_output_lainnya')) || 0; return (a === 0 && b === 0); })()`;
        testFn = expression;
      }
      // Numeric negative checks for all non-negative integers
      else if (meta.min === 0) {
        expression = `(function(){ let v = getValue('${dataKey}'); if (v === null || v === undefined || String(v).trim() === '') return false; let n = Number(v); return isNaN(n) || n < 0; })()`;
        testFn = expression;
      }

      // Default fallback if expression is formulated
      if (expression) {
        const message = val.msgId || 'Nilai isian tidak sesuai kriteria validasi';

        compValItems.push({
          id: crypto.randomUUID(),
          dataKey,
          componentValidation: [dataKey],
          validations: [],
          isDeleted: false,
          expression,
          type: val.type,
          errorMessage: message,
          status: null
        });

        testFuncItems.push({
          test: testFn,
          message,
          type: val.type
        });

        updatedRuleCount++;
      }
    });

    if (compValItems.length > 0) {
      comp.validation = compValItems;
      comp.validations = compValItems;

      testFunctions.push({
        dataKey,
        componentValidation: [dataKey],
        validations: testFuncItems
      });
    }
  }

  // Refine label narrations with bilingual support
  let updatedLabelCount = 0;
  for (const [varName, dataKey] of Object.entries(DEFAULT_VAR_MAP)) {
    // Preserve custom HTML dividers
    if (['r9_divider', 'r12_divider', 'r15_divider', 'r16_divider'].includes(dataKey)) {
      continue;
    }
    const comp = compMap[dataKey];
    if (!comp) continue;

    const info = rulesByVar[dataKey];
    if (info && info.metadata) {
      const { no, labelId, labelEn } = info.metadata;
      if (labelId && labelEn) {
        let numPrefix = '';
        if (no) {
          numPrefix = `<span class="q-num">${no}</span> - `;
        }
        if (comp.label && comp.label.includes('class="q-num')) {
          const matchNum = comp.label.match(/<span class="q-num(?:-main)?">([^<]+)<\/span>/);
          if (matchNum) {
            numPrefix = `<span class="${comp.label.includes('q-num-main') ? 'q-num-main' : 'q-num'}">${matchNum[1]}</span> - `;
          }
        }

        let cleanId = labelId.replace(/^[a-z0-9.]+\s*-\s*/i, '').replace(/^[a-z0-9.]+\s+/i, '');
        let cleanEn = labelEn.replace(/^[a-z0-9.]+\s*-\s*/i, '').replace(/^[a-z0-9.]+\s+/i, '');

        let hintHtml = '';
        if (comp.label && comp.label.includes('class="q-hint"')) {
          const matchHint = comp.label.match(/(<br><span class="q-hint">[\s\S]+<\/span>)/);
          if (matchHint) hintHtml = matchHint[1];
        }

        comp.label = `${numPrefix}<span data-id="${cleanId}" data-en="${cleanEn}">${cleanId}</span>${hintHtml}`;
        updatedLabelCount++;
      }
    }
  }

  // Save updated template.json
  fs.writeFileSync(tmplPath, JSON.stringify(tmpl, null, 2), 'utf8');
  console.log(`\nBerhasil memperbarui template.json:`);
  console.log(`- Metadata komponen diperbarui : ${updatedMetaCount}`);
  console.log(`- Label narasi diperbarui      : ${updatedLabelCount}`);
  console.log(`- Validasi aturan diperbarui   : ${updatedRuleCount}`);

  // Save validation.json
  const valJson = {
    testFunctions,
    summary: {
      totalRules: updatedRuleCount,
      totalComponents: testFunctions.length,
      updatedAt: new Date().toISOString()
    }
  };
  fs.writeFileSync(valPath, JSON.stringify(valJson, null, 2), 'utf8');
  console.log(`Berhasil menyinkronkan validation.json: ${testFunctions.length} variabel dengan aturan validasi.`);

  return {
    updatedMetaCount,
    updatedLabelCount,
    updatedRuleCount,
    testFunctionsCount: testFunctions.length
  };
}

module.exports = {
  processTemplateWithExcel,
  parseExcelSheets,
  buildRuleValidations
};
