const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://bioapps.shinyapps.io/von_frey_app/', { waitUntil: 'load', timeout: 60000 });
  await page.waitForTimeout(4000);
  await page.locator('input[name="step_type"][value="Handle number"]').check();
  await page.locator('input[name="step_brand"][value="Semmes Weinstein monofilament"]').check();
  await page.locator('input[name="delta_type"][value="Exact"]').check();
  await page.waitForTimeout(500);
  await page.setInputFiles('#file', 'missing_M_fixed.csv');
  await page.waitForTimeout(2500);
  await page.click('#get_mu1');
  await page.waitForTimeout(4000);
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
  require('fs').writeFileSync('missing_M_result.json', JSON.stringify(tables, null, 2));
  console.log('rows:', tables[0] ? tables[0].length : 0);
  await browser.close();
})();
