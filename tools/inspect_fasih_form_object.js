const pw = require('C:/Users/qadri/node_modules/.pnpm/playwright@1.52.0/node_modules/playwright');

(async () => {
  const browser = await pw.chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.goto('https://esurvey.bps.go.id/o/gandrungsewu-usaha', { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForSelector('#fasih-form');

  const fasihInfo = await page.evaluate(() => {
    const ff = window.FasihForm;
    if (!ff) return 'No FasihForm';
    return {
      keys: Object.keys(ff),
      methods: Object.getOwnPropertyNames(ff)
    };
  });
  console.log('FasihForm info:', fasihInfo);

  await browser.close();
})();
