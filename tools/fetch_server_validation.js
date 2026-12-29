const pw = require('C:/Users/qadri/node_modules/.pnpm/playwright@1.52.0/node_modules/playwright');
const fs = require('fs');

(async () => {
  const browser = await pw.chromium.launch({ headless: true });
  const page = await browser.newPage();

  let serverValidation = null;
  page.on('response', async res => {
    if (res.url().includes('/validation/7bfda65f-c49a-4dbd-a0dd-6545a0c2b0b1')) {
      try {
        serverValidation = await res.json();
      } catch (e) {}
    }
  });

  await page.goto('https://esurvey.bps.go.id/o/gandrungsewu-usaha', { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForSelector('#fasih-form');

  if (serverValidation) {
    fs.writeFileSync('tools/server_validation_usaha.json', JSON.stringify(serverValidation, null, 2));
    console.log('✅ Berhasil simpan server_validation_usaha.json');
    console.log('Test functions count:', serverValidation.testFunctions?.length);
    const sample = serverValidation.testFunctions.slice(0, 5).map(tf => ({
      dataKey: tf.dataKey,
      tests: tf.validations?.map(v => v.test)
    }));
    console.log('Sample test functions:', JSON.stringify(sample, null, 2));
  } else {
    console.log('❌ Gagal menangkap response validation');
  }

  await browser.close();
})();
