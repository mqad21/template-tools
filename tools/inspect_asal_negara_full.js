const pw = require('C:/Users/qadri/node_modules/.pnpm/playwright@1.52.0/node_modules/playwright');

(async () => {
  const browser = await pw.chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.goto('https://esurvey.bps.go.id/o/gandrungsewu-pengunjung', { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForSelector('#fasih-form');
  await page.click('#fasih-form-nav-next-button');
  await page.waitForTimeout(2000);

  const html = await page.evaluate(() => {
    const el = document.querySelector('#asal_negara');
    return el ? el.outerHTML : 'null';
  });
  console.log('HTML asal_negara:\n', html);

  await browser.close();
})();
