const pw = require('C:/Users/qadri/node_modules/.pnpm/playwright@1.52.0/node_modules/playwright');

(async () => {
  const browser = await pw.chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.goto('https://esurvey.bps.go.id/o/gandrungsewu-pengunjung', { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForSelector('#fasih-form');
  await page.click('#fasih-form-nav-next-button');
  await page.waitForTimeout(1000);

  await page.click('#aktivitas_utama label:has-text("Bekerja")');
  await page.waitForTimeout(1000);

  const inner = await page.evaluate(() => {
    const el = document.querySelector('#pekerjaan_utama');
    return el ? el.outerHTML : 'null';
  });
  console.log('HTML pekerjaan_utama:\n', inner);

  await browser.close();
})();
