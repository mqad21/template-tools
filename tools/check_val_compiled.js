const { request } = require('./core/api');

(async () => {
  const templateId = '7bfda65f-c49a-4dbd-a0dd-6545a0c2b0b1';
  const res = await request(`/designer/api/template/validation/file/${templateId}`);
  console.log('Result:', JSON.stringify(res, null, 2).slice(0, 500));
})();
