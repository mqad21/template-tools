const { request } = require('./core/api');
const fs = require('fs');

(async () => {
  const templateId = '7bfda65f-c49a-4dbd-a0dd-6545a0c2b0b1';
  const res = await request(`/designer/api/template/validation-develop/file/${templateId}`);
  fs.writeFileSync('val_develop_raw.json', JSON.stringify(res, null, 2));
  console.log('Success:', res.success);
  console.log('Data keys:', res.data ? Object.keys(res.data) : null);
  if (res.data?.testFunctions) {
    console.log('Total test functions:', res.data.testFunctions.length);
  }
})();
