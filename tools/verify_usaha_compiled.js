const { fetchDevelopFile } = require('./core/api');

async function verify() {
  const templateId = '7bfda65f-c49a-4dbd-a0dd-6545a0c2b0b1';
  const tmpl = await fetchDevelopFile(templateId);

  function walk(arr, callback) {
    if (!Array.isArray(arr)) return;
    for (const item of arr) {
      if (Array.isArray(item)) {
        walk(item, callback);
      } else if (item && typeof item === 'object') {
        callback(item);
        if (item.components) walk(item.components, callback);
      }
    }
  }

  let found = null;
  walk(tmpl.components, (c) => {
    if (c.dataKey === 'jenis_kegiatan_usaha') found = c;
  });

  console.log('=== jenis_kegiatan_usaha in compiled develop file ===');
  console.log(JSON.stringify(found, null, 2));
}

verify().catch(console.error);
