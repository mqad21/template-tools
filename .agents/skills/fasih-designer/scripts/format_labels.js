const path = require('path');
const fs = require('fs');

const candidates = [
  path.resolve(__dirname, '../../../../tools/core/format_labels.js'),
  path.resolve(__dirname, '../../../tools/core/format_labels.js'),
  'D:/shared/template-tools/tools/core/format_labels.js'
];

let target = candidates.find(p => fs.existsSync(p));
module.exports = target ? require(target) : {};
