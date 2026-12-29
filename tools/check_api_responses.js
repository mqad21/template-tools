const pw = require('C:/Users/qadri/node_modules/.pnpm/playwright@1.52.0/node_modules/playwright');

(async () => {
  const browser = await pw.chromium.launch({ headless: true });
  const page = await browser.newPage();

  const networkResponses = [];
  page.on('response', async res => {
    const url = res.url();
    if (url.includes('template') || url.includes('validation') || url.includes('gandrungsewu') || url.includes('api')) {
      networkResponses.push({ url, status: res.status() });
    }
  });

  await page.goto('https://esurvey.bps.go.id/o/gandrungsewu-usaha', { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForSelector('#fasih-form');

  console.log('API Responses:');
  networkResponses.forEach(r => console.log(`  ${r.status} ${r.url}`));

  await browser.close();
})();
