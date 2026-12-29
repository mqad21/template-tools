const pw = require('C:/Users/qadri/node_modules/.pnpm/playwright@1.52.0/node_modules/playwright');

const URL_USAHA = 'https://esurvey.bps.go.id/o/gandrungsewu-usaha';

(async () => {
  const browser = await pw.chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.goto(URL_USAHA, { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForSelector('#fasih-form', { timeout: 30000 });

  // Langsung buka modal Kirim dan Tinjau Jawaban
  await page.evaluate(() => {
    const b = Array.from(document.querySelectorAll('button')).find(x => x.innerText.trim() === 'Kirim');
    if (b) b.click();
  });
  await page.waitForTimeout(1500);

  await page.evaluate(() => {
    const b = Array.from(document.querySelectorAll('div[role="dialog"] button')).find(x => x.innerText.includes('Tinjau Jawaban'));
    if (b) b.click();
  });
  await page.waitForTimeout(1500);

  const reviewList = await page.evaluate(() => {
    const d = document.querySelector('div[role="dialog"]');
    return d ? d.innerText : 'null';
  });

  console.log('DAFTAR PERTANYAAN WAJIB USAHA:\n', reviewList);
  await browser.close();
})();
