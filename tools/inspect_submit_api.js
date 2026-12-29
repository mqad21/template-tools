const pw = require('C:/Users/qadri/node_modules/.pnpm/playwright@1.52.0/node_modules/playwright');

(async () => {
  const browser = await pw.chromium.launch({ headless: true });
  const page = await browser.newPage();

  const requests = [];
  page.on('request', req => {
    const u = req.url();
    if (u.includes('/api/')) {
      requests.push({
        method: req.method(),
        url: u,
        postData: req.postData()
      });
    }
  });

  page.on('response', async res => {
    const u = res.url();
    if (u.includes('/api/') && res.request().method() === 'POST') {
      let text = '';
      try { text = await res.text(); } catch (e) {}
      console.log(`[RESP POST] ${u} -> status: ${res.status()}, body: ${text.slice(0, 300)}`);
    }
  });

  await page.goto('https://esurvey.bps.go.id/o/gandrungsewu-usaha', { waitUntil: 'networkidle' });
  await page.waitForSelector('#fasih-form');

  // Cek apakah ada submit endpoint di JS file
  const submitEndpoints = await page.evaluate(async () => {
    // Cari fungsi submit di window atau script
    const scripts = Array.from(document.querySelectorAll('script[src]')).map(s => s.src);
    return scripts;
  });
  console.log('Scripts:', submitEndpoints);

  await browser.close();
})();
