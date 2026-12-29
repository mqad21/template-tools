/**
 * FASIH Questionnaire Synchronization & Compilation Engine
 */

const fs = require('fs');
const path = require('path');
const api = require('./api');

function getTemplatePath(templateId, projectRoot) {
  const root = projectRoot || path.resolve(__dirname, '../../');
  return path.join(root, 'templates', templateId, 'template.json');
}

function backupFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  const dir = path.dirname(filePath);
  const backupDir = path.join(dir, 'backup');
  if (!fs.existsSync(backupDir)) fs.mkdirSync(backupDir, { recursive: true });

  const ts = new Date().toISOString().replace(/[:.]/g, '-');
  const backupPath = path.join(backupDir, `template_${ts}.json`);
  fs.copyFileSync(filePath, backupPath);
  return backupPath;
}

async function pullTemplate(templateId, projectRoot) {
  console.log(`[PULL] Fetching develop file from FASIH server for: ${templateId}...`);
  const res = await api.getDevelopFile(templateId);
  const rawData = res.components ? res : (res.data || res);

  if (!rawData || !rawData.components) {
    throw new Error(`Failed to fetch template develop file: ${JSON.stringify(res).slice(0, 200)}`);
  }

  const tplPath = getTemplatePath(templateId, projectRoot);
  const backupPath = backupFile(tplPath);
  if (backupPath) console.log(`[PULL] Backup saved to: ${backupPath}`);

  fs.mkdirSync(path.dirname(tplPath), { recursive: true });
  fs.writeFileSync(tplPath, JSON.stringify(rawData, null, 2), 'utf8');
  console.log(`[PULL] Updated: ${tplPath}`);

  // Sync to web test_template if available
  const root = projectRoot || path.resolve(__dirname, '../../');
  const webTestPath = path.join(root, 'apps', 'web', 'public', 'test_template.json');
  if (fs.existsSync(path.dirname(webTestPath))) {
    fs.writeFileSync(webTestPath, JSON.stringify(rawData, null, 2), 'utf8');
  }

  return rawData;
}

async function compileAndRefresh(templateId, projectRoot) {
  console.log(`[COMPILE] Triggering server compile for: ${templateId}...`);
  const compRes = await api.compileTemplate(templateId);
  if (!compRes.success && compRes.status !== 200) {
    console.warn(`[COMPILE] Server returned warning/error:`, compRes);
  } else {
    console.log(`[COMPILE] Server compile successful.`);
  }

  console.log(`[COMPILE] Pulling compiled develop file...`);
  const devRes = await api.getDevelopFile(templateId);
  const freshData = devRes.components ? devRes : (devRes.data || devRes);

  if (freshData && freshData.components) {
    const tplPath = getTemplatePath(templateId, projectRoot);
    backupFile(tplPath);
    fs.writeFileSync(tplPath, JSON.stringify(freshData, null, 2), 'utf8');
    console.log(`[COMPILE] Updated local template.json with compiled output.`);
  }

  return compRes;
}

async function syncComponent(templateId, targetDataKey, projectRoot) {
  const tplPath = getTemplatePath(templateId, projectRoot);
  if (!fs.existsSync(tplPath)) {
    throw new Error(`Template file not found at: ${tplPath}`);
  }

  const localTpl = JSON.parse(fs.readFileSync(tplPath, 'utf8'));
  const sections = localTpl.components[0] || [];

  // Support single key or comma-separated list of keys
  const keys = String(targetDataKey).split(',').map(s => s.trim()).filter(Boolean);
  if (keys.length === 0) {
    throw new Error('No valid dataKey provided.');
  }

  const serverCompsCache = new Map();
  let serverSectionsCache = null;

  for (const key of keys) {
    let foundComp = null;
    let foundSec = null;
    let compPos = -1;

    for (const sec of sections) {
      const comps = sec.components?.[0] || [];
      for (let p = 0; p < comps.length; p++) {
        if (comps[p].dataKey === key) {
          foundComp = comps[p];
          foundSec = sec;
          compPos = p;
          break;
        }
      }
      if (foundComp) break;
    }

    if (!foundComp) {
      console.warn(`[COMP] Warning: Component with dataKey "${key}" not found in local template.json, skipping...`);
      continue;
    }

    let secId = foundSec.id;
    if (!secId) {
      if (!serverSectionsCache) {
        const secListRes = await api.listSections(templateId);
        serverSectionsCache = secListRes.data || [];
      }
      const serverSec = serverSectionsCache.find(s => s.dataKey === foundSec.dataKey);
      secId = serverSec?.id;
    }
    if (!secId) {
      throw new Error(`Section ${foundSec.dataKey} lacks server UUID id.`);
    }

    if (!serverCompsCache.has(secId)) {
      console.log(`[COMP] Fetching server component list for section ${foundSec.dataKey}...`);
      const serverCompsRes = await api.listComponents(secId);
      serverCompsCache.set(secId, serverCompsRes.data || []);
    }

    const serverComps = serverCompsCache.get(secId);
    const serverComp = serverComps.find(c => c.dataKey === key);

    const payload = {
      templateId,
      sectionId: secId,
      position: compPos,
      questionTypeId: foundComp.type,
      ...foundComp
    };

    if (serverComp && serverComp.id) {
      payload.id = serverComp.id;
      console.log(`[COMP] ${key}: matched server ID ${payload.id}`);
    } else {
      console.log(`[COMP] ${key}: new component (no server ID match)`);
    }

    const saveRes = await api.saveQuestion(payload);
    const success = saveRes.success || saveRes.status === 200;
    if (!success) {
      throw new Error(`Save question "${key}" failed: ${JSON.stringify(saveRes)}`);
    }
    console.log(`[COMP] Saved ${key} (pos ${compPos}): OK`);
    await new Promise(r => setTimeout(r, 60));
  }

  // Single compile & refresh at the end
  await compileAndRefresh(templateId, projectRoot);
  return { success: true };
}

async function reorderSections(templateId, projectRoot) {
  const tplPath = getTemplatePath(templateId, projectRoot);
  if (!fs.existsSync(tplPath)) {
    throw new Error(`Template file not found at: ${tplPath}`);
  }

  const localTpl = JSON.parse(fs.readFileSync(tplPath, 'utf8'));
  const localSections = localTpl.components[0] || [];

  console.log(`[REORDER] Fetching server section order...`);
  const serverSecRes = await api.listSections(templateId);
  const serverSections = serverSecRes.data || [];

  for (let pos = 0; pos < localSections.length; pos++) {
    const localSec = localSections[pos];
    const serverSec = serverSections.find(s => s.dataKey === localSec.dataKey || s.id === localSec.id);

    if (serverSec && serverSec.position !== pos) {
      console.log(`[REORDER] Moving section ${serverSec.dataKey} (${serverSec.position} -> ${pos})`);
      await api.moveSectionPosition(templateId, serverSec.id, pos);
      await new Promise(r => setTimeout(r, 150));
    }
  }

  console.log(`[REORDER] Section order synchronized. Triggering server compile...`);
  await compileAndRefresh(templateId, projectRoot);
}

async function syncAll(templateId, projectRoot) {
  const tplPath = getTemplatePath(templateId, projectRoot);
  if (!fs.existsSync(tplPath)) {
    throw new Error(`Template file not found at: ${tplPath}`);
  }

  const localTpl = JSON.parse(fs.readFileSync(tplPath, 'utf8'));
  const localSections = localTpl.components[0] || [];

  console.log(`[SYNC] Fetching server sections...`);
  const secListRes = await api.listSections(templateId);
  const serverSections = secListRes.data || [];

  for (let sIdx = 0; sIdx < localSections.length; sIdx++) {
    const localSec = localSections[sIdx];
    const serverSec = serverSections.find(s => s.dataKey === localSec.dataKey || s.id === localSec.id);
    if (!serverSec) {
      console.warn(`[SYNC] Section ${localSec.dataKey} not found on server, skipping...`);
      continue;
    }

    const secId = serverSec.id;
    const comps = localSec.components?.[0] || [];
    console.log(`\n[SYNC] Section [${sIdx}] ${localSec.dataKey}: syncing ${comps.length} components...`);

    const serverCompsRes = await api.listComponents(secId);
    const serverComps = serverCompsRes.data || [];
    const serverMap = new Map();
    for (const sc of serverComps) serverMap.set(sc.dataKey, sc);

    for (let pos = 0; pos < comps.length; pos++) {
      const comp = comps[pos];
      const sc = serverMap.get(comp.dataKey);

      const payload = {
        templateId,
        sectionId: secId,
        position: pos,
        questionTypeId: comp.type,
        ...comp
      };

      if (sc && sc.id) payload.id = sc.id;

      const res = await api.saveQuestion(payload);
      const ok = res.success || res.status === 200;
      process.stdout.write(ok ? '.' : 'x');
      await new Promise(r => setTimeout(r, 60));
    }
    console.log(` Done.`);
  }

  console.log(`\n[SYNC] Restoring canonical section order...`);
  await reorderSections(templateId, projectRoot);
  return { success: true };
}

module.exports = {
  getTemplatePath,
  pullTemplate,
  compileAndRefresh,
  syncComponent,
  reorderSections,
  syncAll
};
