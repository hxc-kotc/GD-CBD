const { chromium } = require('playwright');

async function run(page, csvFile, outPrefix) {
  await page.locator('input[name="step_type"][value="Handle number"]').check();
  await page.locator('input[name="step_brand"][value="Semmes Weinstein monofilament"]').check();
  await page.locator('input[name="delta_type"][value="Exact"]').check();
  await page.waitForTimeout(500);
  await page.setInputFiles('#file', csvFile);
  await page.waitForTimeout(1500);
  await page.click('#get_mu1');
  await page.waitForTimeout(3000);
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
  require('fs').writeFileSync(`${outPrefix}.json`, JSON.stringify(tables, null, 2));
  console.log(outPrefix, 'rows:', tables[0] ? tables[0].length : 0);
}

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://bioapps.shinyapps.io/von_frey_app/', { waitUntil: 'load', timeout: 60000 });
  await page.waitForTimeout(4000);
  await run(page, 'missing_M.csv', 'missing_M_result');
  await run(page, 'missing_L.csv', 'missing_L_result');
  await browser.close();
})();
