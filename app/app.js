const ids = Object.fromEntries([...document.querySelectorAll('[id]')].map(node => [node.id, node]));
const seedBug = new URLSearchParams(location.search).get('defect') === 'delivery-threshold';
const key = 'checkout-qa-lab-cart-v1';
const money = cents => '₹' + (cents / 100).toFixed(2);
let state = { quantity: 0, promo: false };
try {
  const saved = JSON.parse(sessionStorage.getItem(key) || 'null');
  if (saved && Number.isInteger(saved.quantity) && saved.quantity >= 0 && saved.quantity <= 5) {
    state = { quantity: saved.quantity, promo: saved.quantity > 0 && saved.promo === true };
  }
} catch { /* an unavailable store does not prevent checkout */ }

function totals() {
  const subtotal = state.quantity * 30000;
  const discount = state.promo ? subtotal / 10 : 0;
  // Deliberate functional defect: only the explicit demo switch uses the wrong threshold.
  const deliveryBase = seedBug ? subtotal : subtotal - discount;
  const delivery = subtotal > 0 && deliveryBase < 110000 ? 5000 : 0;
  return { subtotal, discount, delivery, total: subtotal - discount + delivery };
}
function render(message = '') {
  ids.empty.hidden = state.quantity > 0;
  ids['quantity-form'].hidden = state.quantity === 0;
  ids['promo-form'].hidden = state.quantity === 0;
  ids.checkout.disabled = state.quantity === 0;
  ids.quantity.value = state.quantity;
  ids.promo.value = state.promo ? 'SAVE10' : '';
  for (const [field, value] of Object.entries(totals())) ids[field].textContent = money(value);
  ids.feedback.textContent = message;
  try { sessionStorage.setItem(key, JSON.stringify(state)); } catch { /* best-effort persistence */ }
}
ids.mode.hidden = !seedBug;
ids.add.addEventListener('click', () => {
  if (state.quantity === 5) { render('Maximum of 5 notebooks per order.'); return; }
  state.quantity++;
  render('Notebook added.');
});
ids['quantity-form'].addEventListener('submit', event => {
  event.preventDefault();
  const value = ids.quantity.valueAsNumber;
  if (!Number.isInteger(value) || value < 1 || value > 5) {
    ids.feedback.textContent = 'Enter a whole quantity from 1 to 5.';
    return;
  }
  state.quantity = value;
  render('Quantity updated.');
});
ids.remove.addEventListener('click', () => {
  state = { quantity: 0, promo: false };
  render('Notebook removed.');
  ids.add.focus();
});
ids['promo-form'].addEventListener('submit', event => {
  event.preventDefault();
  if (ids.promo.value.trim().toUpperCase() !== 'SAVE10') {
    ids.feedback.textContent = 'Promo code not recognized. Existing discount unchanged.';
    return;
  }
  state.promo = true;
  render('SAVE10 applied.');
});
ids.checkout.addEventListener('click', () => {
  if (!state.quantity) return;
  const orderTotal = totals().total;
  state = { quantity: 0, promo: false };
  render('Demo order placed. Total: ' + money(orderTotal) + '.');
  ids.add.focus();
});
render();

