const pw = require('C:/Users/qadri/node_modules/.pnpm/playwright@1.52.0/node_modules/playwright');

(async () => {
  const browser = await pw.chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.goto('https://esurvey.bps.go.id/o/gandrungsewu-pengunjung', { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForSelector('#fasih-form');
  await page.click('#fasih-form-nav-next-button');
  await page.waitForTimeout(1000);

  const check = await page.evaluate(() => {
    const el1 = document.querySelector('#pekerjaan_utama');
    const el2 = document.querySelector('#peran_utama_lainnya');
    return {
      pekerjaan_utama: el1 ? { html: el1.outerHTML.slice(0, 200), input: !!el1.querySelector('input') } : null,
      peran_utama_lainnya: el2 ? { html: el2.outerHTML.slice(0, 200), input: !!el2.querySelector('input') } : null
    };
  });
  console.log('DOM check:', JSON.stringify(check, null, 2));
  await browser.close();
})();
