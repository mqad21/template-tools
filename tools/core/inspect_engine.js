/**
 * FASIH Questionnaire Inspector Engine
 */

const fs = require('fs');
const path = require('path');
const api = require('./api');

async function inspectTemplate(templateId, projectRoot) {
  const root = projectRoot || path.resolve(__dirname, '../../');
  const tplDir = path.join(root, 'templates', templateId);
  const tplPath = path.join(tplDir, 'template.json');

  console.log(`=== Inspecting Template: ${templateId} ===`);
  console.log(`Folder: ${tplDir}`);

  if (!fs.existsSync(tplPath)) {
    console.log(`Local template.json: NOT FOUND`);
  } else {
    const stat = fs.statSync(tplPath);
    console.log(`Local template.json: FOUND (${(stat.size / 1024).toFixed(1)} KB, modified: ${stat.mtime.toISOString()})`);

    try {
      const tpl = JSON.parse(fs.readFileSync(tplPath, 'utf8'));
      const sections = tpl.components?.[0] || [];
      console.log(`Total Sections: ${sections.length}`);

      const typeCounts = {};
      let totalComps = 0;

      sections.forEach((sec, sIdx) => {
        const comps = sec.components?.[0] || [];
        totalComps += comps.length;
        comps.forEach(c => {
          typeCounts[c.type] = (typeCounts[c.type] || 0) + 1;
        });
        console.log(`  [${sIdx}] ${sec.dataKey} ("${sec.label || ''}"): ${comps.length} components`);
      });

      console.log(`\nTotal Components: ${totalComps}`);
      console.log(`Component Types Distribution:`, JSON.stringify(typeCounts));
    } catch (e) {
      console.error(`Error parsing template.json:`, e.message);
    }
  }

  // Check src/
  const srcDir = path.join(tplDir, 'src');
  if (fs.existsSync(srcDir)) {
    const files = fs.readdirSync(srcDir);
    console.log(`\nSource files in src/ (${files.length}):`, files);
  } else {
    console.log(`\nSource folder src/: NOT FOUND`);
  }

  // Check validation.json
  const valPath = path.join(tplDir, 'validation.json');
  if (fs.existsSync(valPath)) {
    console.log(`validation.json: FOUND`);
  } else {
    console.log(`validation.json: NOT FOUND`);
  }

  // Check server connection
  console.log(`\nChecking server status...`);
  try {
    const serverSecRes = await api.listSections(templateId);
    if (serverSecRes && Array.isArray(serverSecRes.data)) {
      console.log(`Server connection: OK (${serverSecRes.data.length} sections registered on server)`);
    } else {
      console.log(`Server connection returned:`, serverSecRes);
    }
  } catch (e) {
    console.log(`Server connection: FAILED (${e.message})`);
  }
}

module.exports = {
  inspectTemplate
};
