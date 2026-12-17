# Manual functional test matrix

## Requirements

- **R1** An empty cart has no charges and cannot place an order.
- **R2** Each notebook costs ₹300. A committed quantity is an integer from 1 to 5. An invalid update must not change the committed quantity or total.
- **R3** SAVE10 gives 10% off the subtotal. Input is trimmed and case-insensitive. An invalid code does not modify an already applied discount.
- **R4** Delivery is ₹50 when discounted subtotal is below ₹1,100, and free at or above it. An empty cart has no delivery.
- **R5** Reloading the same tab preserves the cart and promotion. Removing the notebook or completing an order clears them.
- **R6** Successful demo checkout shows the charged total. The cart actions are keyboard operable and removing an item returns focus to Add notebook to cart.

Use a clean tab per case unless stated otherwise. Every row is intended for manual rerun. The final column describes automation coverage; it does not claim the learner has already performed manual checks.

| ID | Req | Case / action | Expected result | Browser automation |
|---|---|---|---|---|
| M01 | R1 | Open checkout with an empty cart | Empty message, total ₹0, order disabled | Covered |
| M02 | R2, R4 | Add one notebook to an empty cart | ₹300 subtotal + ₹50 delivery = ₹350 | Covered |
| M03 | R2 | Attempt quantity 0 after adding one | Error; committed total stays ₹350 | Covered |
| M04 | R2 | Set quantity 5 | Total ₹1,500; no delivery fee | Covered |
| M05 | R2 | Attempt quantity 6 or 1.5 after adding one | Both rejected; total stays ₹350 | Covered |
| M06 | R2 | At quantity 5, press Add again | Limit shown; total remains ₹1,500 | Covered |
| M07 | R3 | Use ` save10 ` with quantity 2 | ₹60 discount; total ₹590 including delivery | Covered |
| M08 | R3 | Enter INVALID after M07 | Code rejected; discount unchanged | Covered |
| M09 | R4 | Set quantity 4 and apply SAVE10 in normal mode | Discounted subtotal ₹1,080, delivery ₹50, total ₹1,130 | Covered |
| M10 | R5 | Reload the tab after M07 | Quantity 2, SAVE10 and total ₹590 persist | Covered |
| M11 | R5, R6 | Activate Remove notebook with Enter | Empty cart; focus returns to Add | Covered |
| M12 | R5, R6 | Place a demo order with 2 notebooks and no promo | Confirmation says ₹650; checkout is disabled afterward | Covered |

Note: the exact ₹1,100 threshold equality cannot be reached with the demo's single price and one coupon. A real product with more prices would need an additional equality-boundary test.
