const pw = require('C:/Users/qadri/node_modules/.pnpm/playwright@1.52.0/node_modules/playwright');

(async () => {
  const browser = await pw.chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.goto('https://esurvey.bps.go.id/o/gandrungsewu-pengunjung', { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForSelector('#fasih-form');
  await page.click('#fasih-form-nav-next-button');
  await page.waitForTimeout(2000); // Beri jeda agar data lookup negara di background selesai di-fetch

  console.log('Inspect element #asal_negara...');
  const holder = await page.evaluate(() => {
    const el = document.querySelector('#asal_negara');
    if (!el) return 'no #asal_negara';
    const btns = Array.from(el.querySelectorAll('button')).map(b => ({
      text: b.innerText,
      ariaHasPopup: b.getAttribute('aria-haspopup'),
      ariaExpanded: b.getAttribute('aria-expanded'),
      classes: b.className
    }));
    return { html: el.outerHTML.slice(0, 300), buttons: btns };
  });
  console.log('Holder info:', JSON.stringify(holder, null, 2));

  // Coba klik tombol menggunakan page.click
  console.log('Klik #asal_negara button...');
  await page.click('#asal_negara button');
  await page.waitForTimeout(1000);

  const popover = await page.evaluate(() => {
    const dialogs = Array.from(document.querySelectorAll('[role="dialog"], [role="listbox"], [id*="popover"]'));
    return dialogs.map(d => ({
      tag: d.tagName,
      role: d.getAttribute('role'),
      id: d.id,
      textPreview: d.innerText.slice(0, 100).replace(/\n+/g, ' ')
    }));
  });
  console.log('Popover detected:', popover);

  await browser.close();
})();
