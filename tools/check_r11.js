const { fetchDevelopFile } = require('./core/api');

async function main() {
  const file = await fetchDevelopFile('ca1eaacf-e770-40ea-97ed-c92f46b42af1');
  const t = file.data;
  
  function findComp(comps) {
    if (!comps) return null;
    for (const c of comps) {
      if (Array.isArray(c)) {
        const res = findComp(c);
        if (res) return res;
      } else {
        if (c.dataKey === 'pintu_masuk_indonesia') return c;
        if (c.components) {
          const res = findComp(c.components);
          if (res) return res;
        }
      }
    }
    return null;
  }

  const comp = findComp(t.components);
  console.log('Comp in server develop file:');
  console.log('id:', comp ? comp.id : 'not found');
  console.log('dataKey:', comp ? comp.dataKey : 'not found');
  console.log('label:', comp ? comp.label : 'not found');
  console.log('options length:', comp && comp.options ? comp.options.length : 0);
  if (comp && comp.options) {
    console.log('first 3 options:', JSON.stringify(comp.options.slice(0, 3), null, 2));
    console.log('last 3 options:', JSON.stringify(comp.options.slice(-3), null, 2));
  }
}

main().catch(console.error);
