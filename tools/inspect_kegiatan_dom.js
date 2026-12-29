const pw = require('C:/Users/qadri/node_modules/.pnpm/playwright@1.52.0/node_modules/playwright');

(async () => {
  const browser = await pw.chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.goto('https://esurvey.bps.go.id/o/gandrungsewu-pengunjung', { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForSelector('#fasih-form');
  
  // Langsung ke Bagian 3 via navigasi atau next berulang
  await page.click('#fasih-form-nav-next-button'); await page.waitForTimeout(600);
  await page.click('#fasih-form-nav-next-button'); await page.waitForTimeout(600);
  await page.click('#fasih-form-nav-next-button'); await page.waitForTimeout(600);

  const keg = await page.evaluate(() => {
    const el = document.querySelector('#kegiatan_selama_perjalanan');
    if (!el) return 'no #kegiatan_selama_perjalanan';
    return {
      labels: Array.from(el.querySelectorAll('label')).map(l => l.innerText.trim()),
      checkboxes: Array.from(el.querySelectorAll('[role="checkbox"], input[type="checkbox"]')).map(c => ({
        tag: c.tagName,
        role: c.getAttribute('role'),
        checked: c.getAttribute('aria-checked') || c.checked,
        id: c.id
      }))
    };
  });
  console.log('Kegiatan:', JSON.stringify(keg, null, 2));
  await browser.close();
})();
