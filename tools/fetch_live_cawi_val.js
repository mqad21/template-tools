const pw = require('C:/Users/qadri/node_modules/.pnpm/playwright@1.52.0/node_modules/playwright');
const fs = require('fs');

(async () => {
  const browser = await pw.chromium.launch({ headless: true });
  const page = await browser.newPage();

  let liveValidation = null;
  page.on('response', async res => {
    if (res.url().includes('/validation/7bfda65f-c49a-4dbd-a0dd-6545a0c2b0b1')) {
      try {
        liveValidation = await res.json();
      } catch (e) {}
    }
  });

  await page.goto('https://esurvey.bps.go.id/o/gandrungsewu-usaha', { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForSelector('#fasih-form');

  if (liveValidation) {
    fs.writeFileSync('tools/live_cawi_val_usaha.json', JSON.stringify(liveValidation, null, 2));
    console.log('Live CAWI validation captured! Test functions:', liveValidation.testFunctions?.length);
    console.log('Sample test:', liveValidation.testFunctions[1]?.validations[0]?.test);
  } else {
    console.log('Failed to capture validation response');
  }

  await browser.close();
})();
