const fs = require('fs');
const zlib = require('zlib');

const buf = fs.readFileSync('templates/f10c5cd9-40df-4669-bf89-5d24feaabcf4/kuesioner_indepth_usaha.pdf');
const str = buf.toString('latin1');
const matches = [...str.matchAll(/stream\r?\n([\s\S]*?)\r?\nendstream/g)];

console.log('Total streams found:', matches.length);
matches.forEach((m, i) => {
  try {
    const inflated = zlib.inflateSync(Buffer.from(m[1], 'latin1'));
    const textContent = inflated.toString('latin1');
    const strings = [];
    const re = /\(((?:[^()\\]|\\.)*)\)/g;
    let match;
    while ((match = re.exec(textContent)) !== null) {
      strings.push(match[1].replace(/\\([()\\])/g, '$1'));
    }
    if (strings.length > 5) {
      console.log(`\n================ STREAM ${i} (strings: ${strings.length}) ================`);
      console.log(strings.join(' '));
    }
  } catch (e) {
    // not deflate stream
  }
});
