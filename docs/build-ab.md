# UNBOUND — Review 3: Build A/B

**Student:** Nicholas Duarte
**Course:** IS117-007
**Date:** December 3, 2026
**Brand:** UNBOUND
**Product:** Plain white T-shirt
**Audience:** College streetwear enthusiasts
**Visual direction:** Postmodernist

## 1. Project links

- [Repository](https://github.com/njd54/is117-brand-studio)
- [Layout A — Product First](https://njd54.github.io/is117-brand-studio/public/index.html)
- [Layout B — Purchase First](https://njd54.github.io/is117-brand-studio/public/layout-b.html)
- [Demo checkout](https://njd54.github.io/is117-brand-studio/public/checkout.html)
- [Order history](https://njd54.github.io/is117-brand-studio/public/orders.html)
- [Project record](../SPEC.md#build-ab)
- [Peer feedback — Issue #8](https://github.com/njd54/is117-brand-studio/issues/8)
- [Implementation commit](https://github.com/njd54/is117-brand-studio/commit/b7db86d)

Both storefronts were published through GitHub Pages and confirmed accessible by the student.

## 2. Design approach

The two storefronts compare different visual hierarchies while retaining UNBOUND's expressive brand identity and the same product and purchasing functionality.

### Layout A — Product First

The larger product image and brand narrative encourage product discovery before purchasing. This approach communicates the brand but may make the purchase controls less immediately noticeable.

### Layout B — Purchase First

Price, size, quantity and the add-to-bag action receive greater emphasis. The more compact product image allows the purchasing controls to take priority.

### Design hypothesis

Layout B should make completing a purchase easier, while Layout A may be better suited to introducing the brand. The peer comparison provides limited qualitative evidence rather than a statistically representative customer study.

## 3. Shared implementation

| File                                | Purpose                                       |
| ----------------------------------- | --------------------------------------------- |
| `public/index.html`                 | Layout A                                      |
| `public/layout-b.html`              | Layout B                                      |
| `public/styles.css`                 | Shared styling and layout variations          |
| `public/shop.js`                    | Validation, totals, bag, checkout and storage |
| `public/checkout.html`              | Shared simulated checkout                     |
| `public/orders.html`                | Order history                                 |
| `tests/browser/studio.spec.js`      | Purchasing, accessibility and viewport tests  |
| `tests/browser/development.spec.js` | Development reload and persistence tests      |

Both layouts reuse product content, SVG assets, styling and JavaScript. The fictional unit price is $28, sizes are S, M, L and XL, and quantities must be whole numbers from 1 to 99. Shipping and tax are zero in the simulation.

The bag and order history use browser `localStorage`. Data persists on the same origin and browser, but does not synchronize across devices. The Review 2 SQLite proposal was not implemented; this build uses client-side persistence to support static GitHub Pages hosting. No real payments or shipments occur, and fictional customer details are not retained.

## 4. Local setup

```bash
git clone https://github.com/njd54/is117-brand-studio.git
cd is117-brand-studio
npm install
npm run setup:browser
npm run dev
```

Open the localhost address shown in the terminal. The routes are `/index.html`, `/layout-b.html`, `/checkout.html` and `/orders.html`.

Run validation with:

```bash
npm run check
```

## 5. Automated validation results

The student ran the complete check workflow on December 3, 2026.

| Check                    | Result     |
| ------------------------ | ---------- |
| Prettier                 | PASS       |
| ESLint                   | PASS       |
| HTML validation          | PASS       |
| Stylelint                | PASS       |
| Server tests             | 7/7 PASS   |
| Playwright browser tests | 27/27 PASS |
| Total automated tests    | 34/34 PASS |

### Functional checks

| Test                                       | Layout A | Layout B |
| ------------------------------------------ | -------- | -------- |
| Size selection and missing-size validation | PASS     | PASS     |
| Quantity selection                         | PASS     | PASS     |
| Quantity 1: $28.00                         | PASS     | PASS     |
| Quantity 2: $56.00                         | PASS     | PASS     |
| Quantity 3: $84.00                         | PASS     | PASS     |
| Invalid quantities rejected                | PASS     | PASS     |
| Add items and empty bag                    | PASS     | PASS     |
| Keyboard purchasing controls               | PASS     | PASS     |
| Bag persistence                            | PASS     | PASS     |
| Demo checkout                              | PASS     | PASS     |
| Order reference and total after reload     | PASS     | PASS     |
| Automated accessibility                    | PASS     | PASS     |
| Mobile viewport overflow                   | PASS     | PASS     |

Invalid inputs included zero, negative numbers, decimals, quantities above 99 and empty input. Tests also covered shared bag data, empty-checkout prevention and non-retention of fictional customer details. Axe checks covered six pages against selected WCAG rules; these do not establish complete accessibility compliance.

## 6. Demo order evidence

| Field                        | Recorded result                         |
| ---------------------------- | --------------------------------------- |
| Order reference              | UB-e9a18801-59b0-4c7b-895b-7823e8a97cca |
| Date                         | December 3, 2026                        |
| Time                         | 4:37:48 PM                              |
| Product                      | White T-shirt                           |
| Size                         | M                                       |
| Quantity                     | 2                                       |
| Unit price                   | $28.00                                  |
| Shipping                     | $0.00                                   |
| Tax                          | $0.00                                   |
| Total                        | $56.00                                  |
| Manual order history display | PASS                                    |
| Automated reload persistence | PASS                                    |

The student's manual order appeared in order history with the correct reference and total. Automated tests independently verified persistence after reload.

## 7. Problems encountered and solutions

The original stylesheet was accidentally overwritten. It was recovered from Git and combined with the new purchasing styles. Six Stylelint issues were corrected. Two original browser tests also needed updating: the bag now persists after reload, and keyboard navigation includes the quantity input. The revised tests preserve the original checks and extend coverage to both storefronts and the shared purchasing pages. All 34 tests subsequently passed.

## 8. Classmate A/B comparison

The task in Issue #8 asked the classmate to purchase two medium white shirts on each layout without assistance, using fictional details, and find the completed order. The expected total was $56 per purchase.

| Observation                | Layout A                                          | Layout B                         |
| -------------------------- | ------------------------------------------------- | -------------------------------- |
| Purchase and order history | Completed, as reported                            | Completed, as reported           |
| Purchasing controls        | Less immediately prominent                        | Easier to locate                 |
| Hesitation                 | Slight hesitation due to image and brand emphasis | No specific hesitation reported  |
| Preference                 | Not preferred                                     | Preferred for simpler purchasing |

The reviewer reported that both versions were consistent and navigable, and that Layout B made purchasing easier without losing the brand identity. The issue does not independently establish whether the task was entirely unassisted.

## 9. Peer feedback and response

- Issue: [#8](https://github.com/njd54/is117-brand-studio/issues/8).
- Feedback date: December 3, 2026.
- Decision: Decline further implementation changes.
- Reason: Both purchases succeeded and the feedback identified no necessary correction. Keep both layouts available for comparison.
- Related implementation: [b7db86d](https://github.com/njd54/is117-brand-studio/commit/b7db86d), linked in the issue response.
- Issue status: Closed as completed on December 3, 2026.
- Separate reviewer retest: Not recorded. No implementation revision was made. A follow-up confirmation should be requested if required by the assignment.

## 10. Final layout decision

I selected Layout B because its purchasing-focused hierarchy makes the size, quantity, price and add-to-bag controls easier to locate. The classmate's reported preference supports this decision. Layout A remains available for comparison and offers stronger emphasis on product imagery and brand storytelling. Both layouts retain the same purchasing functionality.

## 11. Reflection

This build demonstrates how visual hierarchy can change the shopping experience without changing the underlying product or functionality. Shared code reduced duplication and kept the two experiences consistent. Updating and expanding the automated tests helped verify the new purchasing requirements while retaining existing checks. The peer comparison supported the purchase-first design, although one review is not sufficient to establish broad customer preferences.

ChatGPT assisted with implementation, test updates, troubleshooting and documentation. The student ran the checks, completed the manual demo order and confirmed the published links.
