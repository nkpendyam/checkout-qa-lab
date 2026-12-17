# Checkout QA Lab

A small, local e-commerce fixture for practicing manual functional QA and Playwright browser testing. The product, cart, promotion, and order are synthetic; no real payment or customer information is accepted.

This is an AI-assisted practice portfolio project. The fixture, tests, and recorded run were created or performed with AI assistance. The learner should rerun the cases and be able to explain them before claiming personal testing experience.

## Run the fixture

Requires Node.js 24 or newer. From a fresh clone:

```sh
npm ci
npm start
```

Open http://127.0.0.1:4173. Use a new browser tab or remove the item to start with an empty cart. The default page follows the requirements; http://127.0.0.1:4173/?defect=delivery-threshold deliberately shows the pricing defect.

## Run the tests

Start with the demo server stopped; Playwright starts and stops its own server.

```sh
npx playwright install chromium
npm test
npm run test:report
```

If Chrome is already installed on Windows, you can use it instead of downloading Chromium:

```powershell
$env:PW_CHANNEL = 'chrome'
npm.cmd test
Remove-Item Env:PW_CHANNEL
```

This repository has 6 expected-behavior tests and 1 separately named defect reproduction test. Seven passing tests means the correct path passed and the deliberately broken path reproduced its documented wrong result, not that the seeded defect is acceptable.

## Scope

- [Requirements and 12 manual test cases](qa/manual-test-matrix.md)
- [Bug report QA-001](qa/QA-001-delivery-threshold.md)
- [Observed run results](qa/verification.md)
- Browser coverage is Chromium-family only; no payment integration, mobile device coverage, load testing, or formal accessibility audit is claimed.

## Interview walkthrough

1. Explain why the test checks delivery and total, not just an order button.
2. Run the normal and seeded paths with 4 notebooks and SAVE10. Explain the ₹50 difference.
3. Rerun the quantity boundary test and identify what should remain unchanged after invalid input.
4. Show one observation you personally reran. A status message and correctly preserved cart are different assertions.
