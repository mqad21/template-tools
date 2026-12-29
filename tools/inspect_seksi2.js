const pw = require('C:/Users/qadri/node_modules/.pnpm/playwright@1.52.0/node_modules/playwright');

(async () => {
  const browser = await pw.chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.goto('https://esurvey.bps.go.id/o/gandrungsewu-pengunjung', { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForSelector('#fasih-form');
  
  // Lewati pengantar
  await page.click('#fasih-form-nav-next-button');
  await page.waitForTimeout(1000);

  console.log('--- Inspect Seksi 2 Elements ---');
  const elements = await page.evaluate(() => {
    return Array.from(document.querySelectorAll('#fasih-form div[id]')).map(el => {
      const btn = el.querySelector('button');
      return {
        id: el.id,
        text: el.innerText.slice(0, 80).replace(/\n+/g, ' '),
        hasButton: !!btn,
        buttonText: btn ? btn.innerText.trim() : null
      };
    }).filter(e => e.id && !e.id.startsWith('cl-') && !e.id.startsWith('dialog-'));
  });
  console.log('Elements in Seksi 2:', JSON.stringify(elements, null, 2));

  // Cek apakah ada tombol button di asal_negara
  const btnNegara = await page.$('#asal_negara button');
  if (btnNegara) {
    console.log('Klik button #asal_negara...');
    await btnNegara.click();
    await page.waitForTimeout(1000);
    const popoverContent = await page.evaluate(() => {
      const dialog = document.querySelector('[role="dialog"], [role="listbox"], [data-expanded]');
      if (!dialog) return 'No dialog/listbox';
      const items = Array.from(dialog.querySelectorAll('*')).filter(el => el.children.length === 0 && el.innerText.trim().length > 0).slice(0, 20);
      return items.map(el => el.innerText.trim());
    });
    console.log('Popover items:', popoverContent);
  }

  await browser.close();
})();
