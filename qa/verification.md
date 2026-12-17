# Local verification

- Run date: 2026-12-17.
- Environment: Windows, Node.js 26.12.1, Playwright 1.66.0, installed Google Chrome.
- Command: `$env:PW_CHANNEL='chrome'; npm.cmd test`.
- Observed result: **7 passed (3.2s)**.

| Test | Result |
|---|---|
| Empty cart disables checkout | Pass |
| Quantity and order confirmation clear cart | Pass |
| Invalid quantities preserve committed totals; maximum is enforced | Pass |
| Valid promo survives reload; incorrect promo preserves applied discount | Pass |
| Removal resets totals and restores keyboard focus | Pass |
| Normal mode charges delivery below post-discount threshold | Pass |
| Intentional defect mode reproduces the incorrect delivery and total | Reproduced (test passed) |

Raw browser assertions are in `tests/checkout.spec.cjs`. This was an AI-assisted local run; a human manual run and the GitHub Actions job are not represented as verified here.
