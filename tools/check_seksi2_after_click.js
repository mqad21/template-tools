const pw = require('C:/Users/qadri/node_modules/.pnpm/playwright@1.52.0/node_modules/playwright');

(async () => {
  const browser = await pw.chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.goto('https://esurvey.bps.go.id/o/gandrungsewu-pengunjung', { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForSelector('#fasih-form');
  await page.click('#fasih-form-nav-next-button');
  await page.waitForTimeout(1000);

  // Pilih aktivitas_utama = 1 (Bekerja)
  await page.click('#aktivitas_utama [role="radio"][value="1"]');
  await page.waitForTimeout(1000);

  const keys = await page.evaluate(() => {
    return Array.from(document.querySelectorAll('#fasih-form div[id]')).map(el => ({
      id: el.id,
      text: el.innerText.slice(0, 70).replace(/\n+/g, ' ')
    })).filter(x => !x.id.startsWith('cl-') && !x.id.startsWith('dialog-') && !x.id.startsWith('collapsible-') && !x.id.startsWith('textfield-') && !x.id.startsWith('radiogroup-'));
  });

  console.log('Keys in Seksi 2:', keys);
  await browser.close();
})();
