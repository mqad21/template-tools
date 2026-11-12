#!/usr/bin/env node
/**
 * Delegate to centralized tools/cli.js
 */
const path = require('path');
const fs = require('fs');

const candidates = [
  path.resolve(__dirname, '../../../../tools/cli.js'), // projectRoot/tools/cli.js
  path.resolve(__dirname, '../../../tools/cli.js'),    // .agents/tools/cli.js (legacy fallback)
  path.resolve(process.cwd(), 'tools/cli.js'),
  'D:/shared/template-tools/tools/cli.js'
];

let toolsCli = null;
for (const c of candidates) {
  if (fs.existsSync(c)) {
    toolsCli = c;
    break;
  }
}

if (!toolsCli) {
  console.error('Error: Could not locate tools/cli.js in project hierarchy.');
  process.exit(1);
}

require(toolsCli);
