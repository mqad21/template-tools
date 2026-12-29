const pw = require('C:/Users/qadri/node_modules/.pnpm/playwright@1.52.0/node_modules/playwright');
const fs = require('fs');

(async () => {
  const browser = await pw.chromium.launch({ headless: true });
  const page = await browser.newPage();

  let serverTemplate = null;
  page.on('response', async res => {
    if (res.url().includes('/template/7bfda65f-c49a-4dbd-a0dd-6545a0c2b0b1')) {
      try {
        serverTemplate = await res.json();
      } catch (e) {}
    }
  });

  await page.goto('https://esurvey.bps.go.id/o/gandrungsewu-usaha', { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForSelector('#fasih-form');

  if (serverTemplate) {
    fs.writeFileSync('tools/server_template_usaha.json', JSON.stringify(serverTemplate, null, 2));
    console.log('✅ Server template saved!');
    
    // Check components
    function walk(c) {
      if (!c) return;
      if (Array.isArray(c)) return c.forEach(walk);
      if (c.dataKey && c.type !== 3 && c.type !== 1) {
        console.log(`dataKey: "${c.dataKey}", label: "${c.label?.replace(/<[^>]*>/g, '').trim().slice(0, 30)}"`);
      }
      if (c.components) walk(c.components);
    }
    walk(serverTemplate.components);
  } else {
    console.log('❌ Server template not captured');
  }

  await browser.close();
})();
