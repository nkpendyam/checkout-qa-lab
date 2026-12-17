# Release summary: Checkout QA Lab

**Decision:** Ready to demonstrate in normal mode. The deliberately defective teaching path is excluded from this decision and remains available for hands-on reproduction.

## Evidence

| Check | Observed outcome |
|---|---|
| QA-001 requirement gate, seeded mode | Failed as designed. Delivery ₹0.00 and total ₹1,080.00 instead of ₹50.00 and ₹1,130.00. |
| Same gate, normal mode | Passed. Delivery ₹50.00; total ₹1,130.00. |
| Full suite in Chrome on Windows | 9 passed. |
| Full suite in Edge on Windows | 9 passed. Chrome and Edge share Chromium; this is not cross-engine coverage. |
| Responsive flow | Pixel 7 viewport and touch emulation: total visible within the viewport, no horizontal scroll, and order confirmation works after tapping. |

## Exit criteria and open risks

- The fixed path meets the documented discounted-delivery rule and cart regressions pass.
- No order submits real data or money; live payments, external integration, load, and formal accessibility testing are out of scope.
- Pixel 7 is browser emulation, not a physical phone. Safari and Firefox were not run.
- The manual matrix is available for a separate human run; it is not signed off. Local browser automation and screenshots are the only execution evidence in this release.
- GitHub Actions is configured. A green local run is not verification of a remote CI run.

[Defect and retest notes](QA-001-delivery-threshold.md) · [Run log](verification.md)
