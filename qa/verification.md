# Local verification

- Run date: 2026-12-17.
- Environment: Windows, Node.js 26.12.1, Playwright 1.66.0, installed Google Chrome and Microsoft Edge.
- Default commands: set `$env:PW_CHANNEL='chrome'` or `$env:PW_CHANNEL='msedge'`, then run `npm.cmd test`.
- Observed local results: **Chrome 9 passed; Edge 9 passed**. Both use Chromium.

## Fail-to-pass retest

The same release gate checked both the seeded and fixed paths. The only difference was the setting that selects which fixture path to open.

```powershell
$env:PW_CHANNEL = 'chrome'
$env:QA_CHECKOUT_BUILD = 'seeded'
npm.cmd test -- tests/retest.spec.cjs  # Expected exit 1: wrong actual total
$env:QA_CHECKOUT_BUILD = 'fixed'
npm.cmd test -- tests/retest.spec.cjs  # Expected exit 0: same assertions
Remove-Item Env:QA_CHECKOUT_BUILD
```

| Path | Expected delivery / total | Observed delivery / total | Exit |
|---|---:|---:|---:|
| Seeded | ₹50.00 / ₹1,130.00 | ₹0.00 / ₹1,080.00 | 1 |
| Fixed | ₹50.00 / ₹1,130.00 | ₹50.00 / ₹1,130.00 | 0 |

[Seeded browser capture](evidence/qa-001-seeded.png) · [Fixed browser capture](evidence/qa-001-fixed.png)

## What ran in the baseline suite

- Empty cart, quantity limits, order confirmation, promotion rules, reload persistence, and removal focus.
- Delivery rule tests, including one separately named reproduction of the seeded behavior and one release-gate assertion.
- Mobile viewport and touch emulation with Playwright's Pixel 7 profile: no horizontal overflow; checkout total fits; tapping checkout confirms the order.

This was an AI-assisted local run. No human manual pass, physical-mobile pass, or remote GitHub Actions run is represented as verified.
