const { test, expect } = require('@playwright/test');

// Identical requirement assertion, run on both known-bad and normal fixture paths.
test('QA-001 release gate: delivery applies below the discounted threshold', async ({ page }, testInfo) => {
  const seeded = process.env.QA_CHECKOUT_BUILD === 'seeded';
  await page.goto(seeded ? '/?defect=delivery-threshold' : '/');
  await page.getByRole('button', { name: 'Add notebook to cart' }).click();
  await page.getByLabel('Quantity (1–5)').fill('4');
  await page.getByRole('button', { name: 'Update quantity' }).click();
  await page.getByLabel('Promo code').fill('SAVE10');
  await page.getByRole('button', { name: 'Apply promo' }).click();
  await expect(page.locator('#discount')).toHaveText('₹120.00');
  const actual = { delivery: await page.locator('#delivery').innerText(), total: await page.locator('#total').innerText() };
  console.log('Observed ' + (seeded ? 'seeded' : 'fixed') + ': delivery=' + actual.delivery + ', total=' + actual.total);
  if (process.env.QA_CAPTURE === '1') {
    await page.screenshot({ path: testInfo.outputPath(seeded ? 'qa-001-seeded.png' : 'qa-001-fixed.png'), fullPage: true, animations: 'disabled' });
  }
  expect(actual).toEqual({ delivery: '₹50.00', total: '₹1130.00' });
});
