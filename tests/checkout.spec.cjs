const { test, expect } = require('@playwright/test');

async function cartWith(page, quantity, url = '/') {
  await page.goto(url);
  await page.getByRole('button', { name: 'Add notebook to cart' }).click();
  await page.getByLabel('Quantity (1–5)').fill(String(quantity));
  await page.getByRole('button', { name: 'Update quantity' }).click();
}

test('empty cart has zero total and checkout is unavailable', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByText('Your cart is empty.')).toBeVisible();
  await expect(page.locator('#total')).toHaveText('₹0.00');
  await expect(page.getByRole('button', { name: 'Place demo order' })).toBeDisabled();
});

test('valid quantity and checkout flow clears the cart', async ({ page }) => {
  await cartWith(page, 2);
  await expect(page.locator('#subtotal')).toHaveText('₹600.00');
  await expect(page.locator('#delivery')).toHaveText('₹50.00');
  await expect(page.locator('#total')).toHaveText('₹650.00');
  await page.getByRole('button', { name: 'Place demo order' }).click();
  await expect(page.getByRole('status')).toHaveText('Demo order placed. Total: ₹650.00.');
  await expect(page.getByRole('button', { name: 'Place demo order' })).toBeDisabled();
});

test('invalid quantity boundaries do not change the committed cart', async ({ page }) => {
  await cartWith(page, 1);
  for (const candidate of ['0', '6', '1.5']) {
    await page.getByLabel('Quantity (1–5)').fill(candidate);
    await page.getByRole('button', { name: 'Update quantity' }).click();
    await expect(page.getByRole('status')).toHaveText('Enter a whole quantity from 1 to 5.');
    await expect(page.locator('#total')).toHaveText('₹350.00');
  }
  await page.getByLabel('Quantity (1–5)').fill('5');
  await page.getByRole('button', { name: 'Update quantity' }).click();
  await expect(page.locator('#total')).toHaveText('₹1500.00');
  await page.getByRole('button', { name: 'Add notebook to cart' }).click();
  await expect(page.getByRole('status')).toHaveText('Maximum of 5 notebooks per order.');
  await expect(page.locator('#total')).toHaveText('₹1500.00');
});

test('valid promo persists after reload and invalid promo keeps discount', async ({ page }) => {
  await cartWith(page, 2);
  await page.getByLabel('Promo code').fill(' save10 ');
  await page.getByRole('button', { name: 'Apply promo' }).click();
  await expect(page.locator('#discount')).toHaveText('₹60.00');
  await page.getByLabel('Promo code').fill('INVALID');
  await page.getByRole('button', { name: 'Apply promo' }).click();
  await expect(page.getByRole('status')).toContainText('Existing discount unchanged');
  await page.reload();
  await expect(page.getByLabel('Quantity (1–5)')).toHaveValue('2');
  await expect(page.getByLabel('Promo code')).toHaveValue('SAVE10');
  await expect(page.locator('#total')).toHaveText('₹590.00');
});

test('remove resets totals and returns keyboard focus to the add button', async ({ page }) => {
  await cartWith(page, 1);
  await page.getByRole('button', { name: 'Remove notebook' }).press('Enter');
  await expect(page.getByText('Your cart is empty.')).toBeVisible();
  await expect(page.locator('#total')).toHaveText('₹0.00');
  await expect(page.getByRole('button', { name: 'Add notebook to cart' })).toBeFocused();
});

test('fixed delivery threshold uses discounted subtotal', async ({ page }) => {
  await cartWith(page, 4);
  await page.getByLabel('Promo code').fill('SAVE10');
  await page.getByRole('button', { name: 'Apply promo' }).click();
  await expect(page.locator('#delivery')).toHaveText('₹50.00');
  await expect(page.locator('#total')).toHaveText('₹1130.00');
});

test('seeded defect demonstration reproduces the wrong delivery total', async ({ page }) => {
  await cartWith(page, 4, '/?defect=delivery-threshold');
  await page.getByLabel('Promo code').fill('SAVE10');
  await page.getByRole('button', { name: 'Apply promo' }).click();
  // This test asserts the known wrong output to demonstrate the defect, not acceptable behavior.
  await expect(page.locator('#delivery')).toHaveText('₹0.00');
  await expect(page.locator('#total')).toHaveText('₹1080.00');
});
