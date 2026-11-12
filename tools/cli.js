#!/usr/bin/env node
/**
 * FASIH Questionnaire Designer & Engineer CLI
 */

const fs = require('fs');
const path = require('path');
const api = require('./core/api');
const { formatTemplate } = require('./core/format_labels');
const {
  pullTemplate,
  compileAndRefresh,
  syncComponent,
  reorderSections,
  syncAll,
  getTemplatePath
} = require('./core/sync_engine');
const { inspectTemplate } = require('./core/inspect_engine');

const args = process.argv.slice(2);
const command = args[0];
const templateId = args[1];
const extraArg = args[2];

const PROJECT_ROOT = path.resolve(__dirname, '../');

function printHelp() {
  console.log(`
FASIH Questionnaire Engineer CLI
Usage: node tools/cli.js <command> <templateId> [extra]

Commands:
  init <templateId>            Create folder structure and pull official template from server
  pull <templateId>            Pull latest develop file from server (with automatic backup)
  format <templateId>          Format labels (<span class="q-num">NO</span> - Label) & inject CSS
  comp <templateId> <dataKey[,keys...]>  Granular component update & instant compile (RECOMMENDED)
  reorder <templateId>         Reorder server sections to match local canonical order
  compile <templateId>         Trigger server compilation & pull fresh develop file
  sync <templateId>            Sync all components to server, reorder sections & compile
  inspect <templateId>         Inspect local template structure and compare with server
  all <templateId>             Format + Sync + Reorder + Compile in one go
`);
}

async function main() {
  if (!command || !templateId || command === '--help' || command === '-h') {
    printHelp();
    process.exit(command ? 0 : 1);
  }

  try {
    switch (command.toLowerCase()) {
      case 'init': {
        const tplDir = path.join(PROJECT_ROOT, 'templates', templateId);
        const srcDir = path.join(tplDir, 'src');
        const backupDir = path.join(tplDir, 'backup');
        fs.mkdirSync(srcDir, { recursive: true });
        fs.mkdirSync(backupDir, { recursive: true });
        console.log(`Initialized directories for ${templateId}. Pulling develop file...`);
        await pullTemplate(templateId, PROJECT_ROOT);
        console.log(`[INIT] Completed.`);
        break;
      }

      case 'pull': {
        await pullTemplate(templateId, PROJECT_ROOT);
        console.log(`[PULL] Completed successfully.`);
        break;
      }

      case 'format': {
        const tplPath = getTemplatePath(templateId, PROJECT_ROOT);
        if (!fs.existsSync(tplPath)) {
          throw new Error(`Template file not found at: ${tplPath}`);
        }
        const data = JSON.parse(fs.readFileSync(tplPath, 'utf8'));
        const { template, changed } = formatTemplate(data);
        fs.writeFileSync(tplPath, JSON.stringify(template, null, 2), 'utf8');
        console.log(`[FORMAT] Formatted labels in ${templateId}. Total changed: ${changed}`);
        break;
      }

      case 'comp': {
        if (!extraArg) {
          throw new Error(`Usage: node tools/cli.js comp <templateId> <dataKey>`);
        }
        await syncComponent(templateId, extraArg, PROJECT_ROOT);
        console.log(`[COMP] Granular update for "${extraArg}" finished.`);
        break;
      }

      case 'reorder': {
        await reorderSections(templateId, PROJECT_ROOT);
        console.log(`[REORDER] Completed.`);
        break;
      }

      case 'compile': {
        await compileAndRefresh(templateId, PROJECT_ROOT);
        console.log(`[COMPILE] Completed.`);
        break;
      }

      case 'sync': {
        await syncAll(templateId, PROJECT_ROOT);
        console.log(`[SYNC] Full synchronization completed.`);
        break;
      }

      case 'inspect': {
        await inspectTemplate(templateId, PROJECT_ROOT);
        break;
      }

      case 'all': {
        console.log(`=== Step 1: Format Labels ===`);
        const tplPath = getTemplatePath(templateId, PROJECT_ROOT);
        if (fs.existsSync(tplPath)) {
          const data = JSON.parse(fs.readFileSync(tplPath, 'utf8'));
          const { template, changed } = formatTemplate(data);
          fs.writeFileSync(tplPath, JSON.stringify(template, null, 2), 'utf8');
          console.log(`Formatted ${changed} labels.`);
        }

        console.log(`\n=== Step 2: Full Sync & Reorder & Compile ===`);
        await syncAll(templateId, PROJECT_ROOT);
        console.log(`\n[ALL] Pipeline completed successfully.`);
        break;
      }

      default:
        console.error(`Unknown command: "${command}"`);
        printHelp();
        process.exit(1);
    }
  } catch (err) {
    console.error(`\n[ERROR] ${err.message}`);
    process.exit(1);
  }
}

main();
