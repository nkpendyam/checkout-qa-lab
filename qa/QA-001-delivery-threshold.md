# QA-001: Promo lowers cart below free-delivery threshold but delivery remains free

- **Type:** intentionally seeded functional pricing defect in a synthetic fixture.
- **Severity:** Medium, because the customer sees an incorrect total on a limited promo path.
- **Suggested priority:** High if this behavior surfaced before a promotion shipped.
- **Scope:** Only the explicit `?defect=delivery-threshold` mode in this lab. Normal mode shows expected behavior.

## Reproduce

1. Run `npm start` and open http://127.0.0.1:4173/?defect=delivery-threshold in a fresh tab.
2. Add the notebook and set quantity to 4. Subtotal is ₹1,200.00.
3. Apply SAVE10. Discount is ₹120.00, so discounted subtotal is ₹1,080.00.
4. Compare the delivery and total fields with R4 in the manual matrix.

| Field | Expected | Observed in seeded mode | Observed in normal mode |
|---|---:|---:|---:|
| Subtotal after discount | ₹1,080.00 | ₹1,080.00 | ₹1,080.00 |
| Delivery | ₹50.00 | ₹0.00 | ₹50.00 |
| Total | ₹1,130.00 | ₹1,080.00 | ₹1,130.00 |

The lab's defect mode compares ₹1,200.00, not ₹1,080.00, against the threshold. The same release-gate assertion was executed against both paths. It failed on the seeded fixture and passed on the fixed fixture. [Run evidence and screenshots](verification.md).
