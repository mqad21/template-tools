const path = require('path');
const fs = require('fs');

const syncCandidates = [
  path.resolve(__dirname, '../../../../tools/core/sync_engine.js'),
  path.resolve(__dirname, '../../../tools/core/sync_engine.js'),
  'D:/shared/template-tools/tools/core/sync_engine.js'
];
const apiCandidates = [
  path.resolve(__dirname, '../../../../tools/core/api.js'),
  path.resolve(__dirname, '../../../tools/core/api.js'),
  'D:/shared/template-tools/tools/core/api.js'
];

const syncTarget = syncCandidates.find(p => fs.existsSync(p));
const apiTarget = apiCandidates.find(p => fs.existsSync(p));

const syncEngine = syncTarget ? require(syncTarget) : {};
const api = apiTarget ? require(apiTarget) : {};

module.exports = {
  syncTemplate: syncEngine.syncAll,
  syncComponent: syncEngine.syncComponent,
  pullTemplate: syncEngine.pullTemplate,
  reorderSections: syncEngine.reorderSections,
  compileTemplate: api.compileTemplate
};
