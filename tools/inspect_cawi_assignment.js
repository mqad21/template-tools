const pw = require('C:/Users/qadri/node_modules/.pnpm/playwright@1.52.0/node_modules/playwright');

(async () => {
  const browser = await pw.chromium.launch({ headless: true });
  const page = await browser.newPage();

  const apis = [];
  page.on('response', async res => {
    const u = res.url();
    if (u.includes('assignment') || u.includes('survey') || u.includes('save') || u.includes('submit')) {
      let body = '';
      try { body = (await res.text()).slice(0, 300); } catch (e) {}
      apis.push({ status: res.status(), url: u, body });
    }
  });

  await page.goto('https://esurvey.bps.go.id/o/gandrungsewu-usaha', { waitUntil: 'networkidle' });
  await page.waitForSelector('#fasih-form');

  console.log('API calls saat buka link:');
  apis.forEach(a => console.log(`[${a.status}] ${a.url}\n  -> ${a.body}\n`));

  // Cek localStorage, sessionStorage, cookie
  const storage = await page.evaluate(() => {
    return {
      local: { ...localStorage },
      session: { ...sessionStorage }
    };
  });
  console.log('Storage:', JSON.stringify(storage, null, 2));

  await browser.close();
})();
