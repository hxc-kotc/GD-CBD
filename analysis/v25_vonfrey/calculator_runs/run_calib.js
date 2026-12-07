const { chromium } = require('playwright');

async function run(page, deltaType) {
  // set radios
  await page.locator('input[name="step_type"][value="Handle number"]').check();
  await page.locator('input[name="step_brand"][value="Semmes Weinstein monofilament"]').check();
  await page.locator(`input[name="delta_type"][value="${deltaType}"]`).check();
  await page.waitForTimeout(500);
  // upload CSV
  await page.setInputFiles('#file', 'calib.csv');
  await page.waitForTimeout(1500);
  await page.click('#get_mu1');
  await page.waitForTimeout(3000);
  const html = await page.content();
  require('fs').writeFileSync(`result_${deltaType}.html`, html);
  // try to extract a results table
  const tables = await page.evaluate(() => {
    const out = [];
    document.querySelectorAll('table').forEach(t => {
      const rows = [];
      t.querySelectorAll('tr').forEach(tr => {
        rows.push(Array.from(tr.querySelectorAll('td,th')).map(td => td.textContent.trim()));
      });
      out.push(rows);
    });
    return out;
  });
  require('fs').writeFileSync(`result_${deltaType}.json`, JSON.stringify(tables, null, 2));
  console.log(deltaType, 'tables found:', tables.length, tables.map(t=>t.length));
}

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://bioapps.shinyapps.io/von_frey_app/', { waitUntil: 'load', timeout: 60000 });
  await page.waitForTimeout(4000);
  for (const dt of ['Constant','Flexible','Exact']) {
    await run(page, dt);
  }
  await browser.close();
})();
