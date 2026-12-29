const { request } = require('./core/api');

(async () => {
  const templateId = '7bfda65f-c49a-4dbd-a0dd-6545a0c2b0b1';
  const res = await request(`/designer/api/validation/list-validation/${templateId}`);
  console.log('List validation count:', res.data?.length);
  if (res.data?.length > 0) {
    console.log('Sample rule:', JSON.stringify(res.data[0], null, 2));
  }
})();
