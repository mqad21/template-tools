const { request } = require('./core/api');

(async () => {
  const templateId = '7bfda65f-c49a-4dbd-a0dd-6545a0c2b0b1';
  const res = await request(`/designer/api/validation/list-validation/${templateId}`);
  console.log('Response structure:', JSON.stringify(res, null, 2).slice(0, 1000));
})();
