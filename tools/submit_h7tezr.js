const pw = require('C:/Users/qadri/node_modules/.pnpm/playwright@1.52.0/node_modules/playwright');

(async () => {
  const browser = await pw.chromium.launch({ headless: true });
  const context = await browser.newContext({ storageState: 'tools/captcha_session.json' });
  const page = await context.newPage();

  console.log('Reload halaman dengan storage state...');
  await page.goto('https://esurvey.bps.go.id/o/gandrungsewu-pengunjung', { waitUntil: 'load', timeout: 30000 });
  await page.waitForTimeout(2000);

  const captchaInput = await page.$('#ans');
  if (captchaInput) {
    console.log('Mengisi captcha: h7TeZr');
    await captchaInput.fill('h7TeZr');
    await page.waitForTimeout(400);
    await page.click('#jar');
    await page.waitForTimeout(5000);
  }

  const hasForm = !!(await page.$('#fasih-form'));
  console.log('Form berhasil terbuka:', hasForm);

  if (hasForm) {
    await context.storageState({ path: 'tools/valid_session.json' });
    console.log('✅ Sesi valid disimpan ke tools/valid_session.json');
  } else {
    const text = (await page.evaluate(() => document.body.innerText)).slice(0, 300);
    console.log('Status halaman:\n', text.replace(/\n+/g, ' '));
  }

  await browser.close();
})();
