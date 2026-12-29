const pw = require('C:/Users/qadri/node_modules/.pnpm/playwright@1.52.0/node_modules/playwright');

(async () => {
  const browser = await pw.chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.goto('https://esurvey.bps.go.id/o/gandrungsewu-usaha', { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForSelector('#fasih-form');
  await page.click('#fasih-form-nav-next-button');
  await page.waitForTimeout(1500);

  const check = await page.evaluate(() => {
    function inspect(id) {
      const el = document.querySelector(`#${id}`);
      if (!el) return { id, exists: false };
      return {
        id,
        exists: true,
        text: el.innerText.slice(0, 100).replace(/\n+/g, ' '),
        hasTextarea: !!el.querySelector('textarea'),
        hasButton: !!el.querySelector('button'),
        radios: Array.from(el.querySelectorAll('input[type="radio"]')).map(r => ({ val: r.value, name: r.name })),
        labels: Array.from(el.querySelectorAll('label')).map(l => l.innerText.trim())
      };
    }

    return [
      inspect('jenis_kelamin_pemilik'),
      inspect('provinsi_lokasi_usaha'),
      inspect('kabupaten_lokasi_usaha'),
      inspect('jenis_kegiatan_usaha'),
      inspect('skala_kategori_usaha')
    ];
  });

  console.log('Inspeksi elemen Usaha Seksi 2:', JSON.stringify(check, null, 2));
  await browser.close();
})();
