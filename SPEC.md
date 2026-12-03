---

## Build A/B

**Assignment:** IS117-007 — Review 3: Build — T-shirt  
**Date:** December 3, 2026  
**Status:** Implementation and automated testing complete; publication and peer review pending.

### Build documentation

[View the complete Build A/B record](docs/build-ab.md)

### Implemented layouts

- **Layout A — Product First:** Emphasizes product imagery, brand identity, and product information before purchasing controls.
- **Layout B — Purchase First:** Emphasizes size selection, quantity, pricing, and purchasing controls while maintaining UNBOUND's visual identity.

Both layouts use the same fictional $28 white T-shirt, product information, brand assets, shared CSS, JavaScript, demo checkout, and order history.

### Implementation decision

The previous Review 2 plan proposed a Node.js and SQLite backend. For Review 3, the implementation instead uses browser localStorage to support persistent demo purchases on a static GitHub Pages website.

The demo bag and completed order history remain available after refreshing the page in the same browser. This implementation does not require a database server or real payment processing.

SQLite persistence and server-side order validation from the original plan were not implemented. Browser-based persistence is the implementation used for this build.

### Updated product boundary

The original temporary demo bag has been replaced with a persistent demo bag and simulated purchasing system.

- Fictional unit price: $28.00.
- Available sizes: S, M, L, XL.
- Quantity range: 1–99.
- Persistent demo bag and order history.
- Unique demo order references.
- No real payments, shipments, or customer accounts.
- No real customer information is required.

### Verification results

The complete `npm run check` workflow passed on December 3, 2026.

| Check                              | Result     |
| ---------------------------------- | ---------- |
| Prettier formatting                | PASS       |
| ESLint                             | PASS       |
| HTML validation                    | PASS       |
| Stylelint                          | PASS       |
| Server tests                       | 7/7 PASS   |
| Playwright browser tests           | 27/27 PASS |
| Total automated tests              | 34/34 PASS |
| Size and quantity validation       | PASS       |
| Product and bag total calculations | PASS       |
| Shared bag persistence             | PASS       |
| Demo checkout                      | PASS       |
| Order history persistence          | PASS       |
| Keyboard navigation                | PASS       |
| Automated accessibility checks     | PASS       |
| Mobile viewport checks             | PASS       |

### Recorded demo order

| Field                        | Result                                  |
| ---------------------------- | --------------------------------------- |
| Order reference              | UB-e9a18801-59b0-4c7b-895b-7823e8a97cca |
| Date                         | December 3, 2026                        |
| Time                         | 4:37:48 PM                              |
| Product                      | White T-shirt                           |
| Size                         | M                                       |
| Quantity                     | 2                                       |
| Unit price                   | $28.00                                  |
| Total                        | $56.00                                  |
| Order history display        | PASS                                    |
| Automated reload persistence | PASS                                    |

The completed demo order appeared in the order history with the correct reference, quantity, size, and total.

### Publication links

- Repository: https://github.com/njd54/is117-brand-studio
- Layout A: Pending publication.
- Layout B: Pending publication.
- [Complete Build A/B documentation](docs/build-ab.md)

### Layout preference

My preliminary preference is Layout B because its purchasing-focused hierarchy makes the size, quantity, price, and purchasing controls more prominent. Layout A remains valuable because it emphasizes UNBOUND's product and brand identity.

The final decision will be based on the classmate comparison.

### Peer feedback

- Reviewer: Pending.
- GitHub issue: Pending.
- Observed hesitation: Pending.
- Preferred layout and reason: Pending.
- Feedback decision: Pending.
- Related commit or pull request: Pending.
- Reviewer retest: Pending.

### Review 3 submission checklist

- [x] Implement Layout A.
- [x] Implement Layout B.
- [x] Reuse product content, assets, and purchasing functionality.
- [x] Implement size and quantity selection.
- [x] Implement price calculations and invalid-input validation.
- [x] Implement simulated checkout.
- [x] Implement persistent order history.
- [x] Pass all 34 automated tests.
- [x] Record an actual demo order reference and total.
- [x] Document Build A/B in the existing project record.
- [ ] Publish both layouts using GitHub Pages.
- [ ] Record actual published URLs.
- [ ] Complete an unassisted classmate comparison.
- [ ] Record feedback in a GitHub issue.
- [ ] Document the feedback decision and reasoning.
- [ ] Link the related commit or pull request.
- [ ] Request reviewer retest.
- [ ] Record the final layout decision.
- [ ] Submit the Build A/B record in Canvas.

### AI assistance

ChatGPT assisted with storefront implementation, shared purchasing functionality, CSS corrections, automated test updates, and documentation. The student executed the validation workflow and completed the manual demo purchase. Peer feedback and final design decisions must reflect actual observations.
