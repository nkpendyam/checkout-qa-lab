const { test, expect, devices } = require('@playwright/test');

test.use({ ...devices['Pixel 7'] });

test('mobile emulation keeps totals within viewport and supports touch checkout', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Add notebook to cart' }).tap();
  const viewport = page.viewportSize();
  expect(viewport.width).toBeLessThan(450);
  const total = page.locator('#total');
  await expect(total).toHaveText('₹350.00');
  const label = await total.boundingBox();
  expect(label).not.toBeNull();
  expect(label.x).toBeGreaterThanOrEqual(0);
  expect(label.x + label.width).toBeLessThanOrEqual(viewport.width);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(viewport.width);
  await page.getByRole('button', { name: 'Place demo order' }).tap();
  await expect(page.getByRole('status')).toHaveText('Demo order placed. Total: ₹350.00.');
});
