const pw = require('C:/Users/qadri/node_modules/.pnpm/playwright@1.52.0/node_modules/playwright');

(async () => {
  const browser = await pw.chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.goto('https://esurvey.bps.go.id/o/gandrungsewu-pengunjung', { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForSelector('#fasih-form');
  await page.click('#fasih-form-nav-next-button');
  await page.waitForTimeout(1000);

  const akt = await page.evaluate(() => {
    const el = document.querySelector('#aktivitas_utama');
    if (!el) return 'no #aktivitas_utama';
    return {
      html: el.innerHTML,
      radios: Array.from(el.querySelectorAll('button, input, [role="radio"]')).map(r => ({
        tag: r.tagName,
        role: r.getAttribute('role'),
        value: r.getAttribute('value'),
        dataValue: r.getAttribute('data-value'),
        text: r.innerText.trim(),
        ariaChecked: r.getAttribute('aria-checked')
      }))
    };
  });

  console.log('Aktivitas Utama Radios:', JSON.stringify(akt, null, 2));
  await browser.close();
})();
