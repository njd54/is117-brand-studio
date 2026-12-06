# UNBOUND — Review 3: Build A/B and Review 4: Improve

**Student:** Nicholas Duarte
**Course:** IS117-007
**Review 3 date:** December 3, 2026
**Review 4 date:** December 6, 2026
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
- [Review 3 peer feedback — Issue #8](https://github.com/njd54/is117-brand-studio/issues/8)
- [Review 3 implementation commit](https://github.com/njd54/is117-brand-studio/commit/b7db86d)
- [Review 4 peer feedback and discussion](https://github.com/njd54/is117-brand-studio/issues?q=is%3Aissue)
- [Implementation commit history](https://github.com/njd54/is117-brand-studio/commits/main/)
- [Improve project record](../README.md#improve)

Both storefronts were published through GitHub Pages and
confirmed accessible by the student during Review 3.

## 2. Design approach

The two storefronts compare different visual hierarchies
while retaining UNBOUND's expressive brand identity and
the same product and purchasing functionality.

### Layout A — Product First

The larger product image and brand narrative encourage
product discovery before purchasing. This approach
communicates the brand but may make the purchase controls
less immediately noticeable.

### Layout B — Purchase First

Price, size, quantity and the add-to-bag action receive
greater emphasis. The more compact product image allows
the purchasing controls to take priority.

### Design hypothesis

Layout B should make completing a purchase easier, while
Layout A may be better suited to introducing the brand.
The peer comparison provides limited qualitative evidence
rather than a statistically representative customer study.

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

Both layouts reuse product content, SVG assets, styling
and JavaScript. The fictional unit price is $28, sizes
are S, M, L and XL, and quantities must be whole numbers
from 1 to 99. Shipping and tax are zero in the simulation.

The bag and order history use browser `localStorage`.
Data persists on the same origin and browser, but does
not synchronize across devices.

The Review 2 SQLite proposal was not implemented; this
build uses client-side persistence to support static
GitHub Pages hosting.

No real payments or shipments occur, and fictional
customer details are not retained.

## 4. Local setup

```bash
git clone https://github.com/njd54/is117-brand-studio.git
cd is117-brand-studio
npm install
npm run setup:browser
npm run dev
```

Open the localhost address shown in the terminal.

The routes are:

- `/index.html`
- `/layout-b.html`
- `/checkout.html`
- `/orders.html`

Run validation with:

```bash
npm run check
```

## 5. Review 3 automated validation results

The student ran the complete check workflow on
December 3, 2026.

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

Invalid inputs included zero, negative numbers, decimals,
quantities above 99 and empty input.

Tests also covered shared bag data, empty-checkout
prevention and non-retention of fictional customer details.

Axe checks covered six pages against selected WCAG rules;
these do not establish complete accessibility compliance.

These results represent the Review 3 implementation
before the Review 4 changes.

## 6. Review 3 demo order evidence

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

The student's manual order appeared in order history
with the correct reference and total.

Automated tests independently verified persistence
after reload.

## 7. Problems encountered and solutions

The original stylesheet was accidentally overwritten.
It was recovered from Git and combined with the new
purchasing styles.

Six Stylelint issues were corrected.

Two original browser tests also needed updating:
the bag now persists after reload, and keyboard
navigation includes the quantity input.

The revised tests preserve the original checks and
extend coverage to both storefronts and the shared
purchasing pages.

All 34 tests subsequently passed during Review 3.

## 8. Classmate A/B comparison

The task in Issue #8 asked the classmate to purchase
two medium white shirts on each layout without
assistance, using fictional details, and find the
completed order.

The expected total was $56 per purchase.

| Observation                | Layout A                                          | Layout B                         |
| -------------------------- | ------------------------------------------------- | -------------------------------- |
| Purchase and order history | Completed, as reported                            | Completed, as reported           |
| Purchasing controls        | Less immediately prominent                        | Easier to locate                 |
| Hesitation                 | Slight hesitation due to image and brand emphasis | No specific hesitation reported  |
| Preference                 | Not preferred                                     | Preferred for simpler purchasing |

The reviewer reported that both versions were
consistent and navigable, and that Layout B made
purchasing easier without losing the brand identity.

The issue does not independently establish whether
the task was entirely unassisted.

## 9. Review 3 peer feedback and response

- Issue: [#8](https://github.com/njd54/is117-brand-studio/issues/8).
- Feedback date: December 3, 2026.
- Decision: Decline further implementation changes.
- Reason: Both purchases succeeded and the feedback
  identified no necessary correction.
- Related implementation: [b7db86d](https://github.com/njd54/is117-brand-studio/commit/b7db86d).
- Issue status: Closed as completed on December 3, 2026.
- Separate reviewer retest: Not recorded because no
  implementation revision was made.

## 10. Final layout decision

I selected Layout B because its purchasing-focused
hierarchy makes the size, quantity, price and
add-to-bag controls easier to locate.

The classmate's reported preference supports this
decision.

Layout A remains available for comparison and offers
stronger emphasis on product imagery and brand
storytelling.

Both layouts retain the same purchasing functionality.

## 11. Review 3 reflection

This build demonstrates how visual hierarchy can
change the shopping experience without changing
the underlying product or functionality.

Shared code reduced duplication and kept the two
experiences consistent.

Updating and expanding the automated tests helped
verify the new purchasing requirements while
retaining existing checks.

The peer comparison supported the purchase-first
design, although one review is not sufficient to
establish broad customer preferences.

ChatGPT assisted with implementation, test updates,
troubleshooting and documentation.

The student ran the checks, completed the manual
demo order and confirmed the published links.

---

## 12. Review 4 — Improve

**Date:** December 6, 2026

**Selected launch version:** Layout B — Purchase First

**Improvement:** Checkout confirmation and saved-order
discovery.

**Decision:** Fix

### Objective

Improve the final stage of the purchasing journey
by making successful checkout confirmation easier
to identify and completed orders easier to locate.

The improvement preserves both storefront layouts
and their shared purchasing functionality.

## 13. Review 4 usability task

The classmate review focuses on the selected
launch version, Layout B.

The reviewer is asked to complete the following
tasks without assistance:

1. Explain what UNBOUND offers.
2. Select a medium white T-shirt.
3. Select a quantity of two.
4. Add the shirts to the demo bag.
5. Proceed to checkout.
6. Complete the checkout using fictional information.
7. Place the demo order.
8. Locate the completed order.
9. Refresh the order history page.
10. Confirm that the saved reference and total remain
    available.

The expected order total is $56.00.

The reviewer should identify any confusing
navigation, unclear instructions, hesitation,
or difficulty locating the saved order.

The same reviewer should repeat the task after
the improvement is implemented.

## 14. Usability problem

The original checkout displayed its order
confirmation as a status message below the
checkout form and order summary.

Although the message contained the unique order
reference and total, customers had to locate
the message and navigate to the general order
history page.

Customers with multiple saved orders would then
need to identify the relevant order.

This introduced unnecessary effort after
completing the demo purchase.

The source-code review identified an opportunity
to improve confirmation visibility and provide
direct navigation to the saved order.

Actual classmate observations are recorded
separately in the Review 4 peer feedback issue.

## 15. Feedback evaluation and decision

| Potential improvement                                | Decision | Reason                                        |
| ---------------------------------------------------- | -------- | --------------------------------------------- |
| Make successful checkout confirmation more prominent | Fix      | Provides clearer feedback                     |
| Display the reference and total separately           | Fix      | Makes order verification easier               |
| Link directly to the saved order                     | Fix      | Reduces unnecessary navigation                |
| Highlight the corresponding saved order              | Fix      | Helps distinguish the completed order         |
| Redesign the entire storefront                       | Decline  | Unnecessary for the identified problem        |
| Add a database or real payment system                | Later    | Outside the scope of the fictional storefront |

ChatGPT assisted in evaluating the existing
checkout implementation and identifying a
focused usability improvement.

The selected improvement addresses the end of
the purchasing journey without introducing
unnecessary changes to the product, pricing,
brand identity or storage architecture.

The peer feedback issue provides the record
of the reviewer's actual observations and
response to the implementation.

## 16. Review 4 implementation

### Dedicated order confirmation

A dedicated confirmation panel displays after
a successful demo checkout.

The panel includes:

- A prominent successful-order heading.
- The unique saved order reference.
- The total quantity of purchased shirts.
- The saved order total.
- Confirmation that no payment was taken.
- Information about browser storage.
- A View Saved Order button.
- A Continue Shopping button.

### Automatic confirmation navigation

After an order is successfully saved, JavaScript
moves keyboard focus to the confirmation heading
and scrolls the confirmation into view.

Reduced-motion preferences are respected.

This makes the successful checkout result easier
to locate without requiring manual scrolling.

### Direct saved-order navigation

The View Saved Order button uses the unique
order reference to generate a direct link to
the corresponding saved order.

The order history page assigns each order an
HTML identifier matching its unique reference.

When a specific saved order is requested,
JavaScript locates that order, highlights it
and brings it into view.

### Persistent order information

The existing browser localStorage implementation
is preserved.

The order reference, date, selected sizes,
quantities and total remain stored in the
same browser.

The direct order link continues to identify
the corresponding saved order after refreshing
the order history page, provided browser
storage has not been cleared.

Customer information is not included in the
saved order.

### Responsive styling

The confirmation panel uses the existing
UNBOUND brand colors, typography and graphic
elements.

Long order references are allowed to wrap
within their containers.

Confirmation buttons stack vertically on
smaller screens.

Visible focus indicators support keyboard
navigation.

## 17. Files changed during Review 4

| File                   | Change                                                                       |
| ---------------------- | ---------------------------------------------------------------------------- |
| `public/shop.js`       | Added confirmation behavior, direct order links and saved-order highlighting |
| `public/checkout.html` | Added the dedicated confirmation panel                                       |
| `public/styles.css`    | Added responsive confirmation and saved-order styling                        |
| `README.md`            | Added the Improve project record                                             |
| `docs/build-ab.md`     | Preserved Review 3 evidence and documented Review 4                          |
| `SPEC.md`              | Added the improvement requirements and acceptance criteria                   |

The existing storefront layouts and order
history HTML were reviewed for compatibility.

No separate purchasing implementation was
introduced.

Both storefront layouts continue to share
the same checkout and order history.

## 18. Before and after comparison

| Feature                    | Before                                   | After                                    |
| -------------------------- | ---------------------------------------- | ---------------------------------------- |
| Checkout feedback          | Status message                           | Dedicated confirmation panel             |
| Confirmation navigation    | Manual scrolling                         | Automatic focus and scrolling            |
| Order reference            | Included in a sentence                   | Separately labeled                       |
| Order total                | Included in a sentence                   | Prominent saved total                    |
| Purchased quantity         | Not separately displayed in confirmation | Clearly displayed                        |
| Order history access       | General order history                    | Direct link to the saved order           |
| Saved order identification | Manual identification                    | Highlighted corresponding order          |
| Continue shopping          | General navigation                       | Dedicated Layout B action                |
| Mobile confirmation        | Basic status message                     | Responsive confirmation panel            |
| Reduced motion             | Existing CSS support                     | Explicit confirmation navigation support |

## 19. Review 4 user stories

### User story 1 — Product selection

As a customer, I want to select my preferred
shirt size and quantity so that I can purchase
the product that meets my needs.

### User story 2 — Accurate pricing

As a customer, I want to see the correct
product and bag totals so that I understand
the cost before completing checkout.

### User story 3 — Demo checkout

As a customer, I want to complete a fictional
checkout so that I can experience the
purchasing process without making a real
payment.

### User story 4 — Clear confirmation

As a customer, I want to immediately see
confirmation after completing checkout so
that I know my demo order was successfully
saved.

### User story 5 — Saved order discovery

As a customer, I want to directly access
my completed order so that I can verify
its reference, quantities and total.

### User story 6 — Persistent order history

As a returning customer, I want my completed
orders to remain available after refreshing
the page so that I can review previous
demo purchases.

## 20. Review 4 acceptance criteria

| Requirement             | Expected result                         |
| ----------------------- | --------------------------------------- |
| Select size M           | Medium size accepted                    |
| Select quantity 2       | Quantity accepted                       |
| Product total           | $56.00                                  |
| Add to bag              | Two medium shirts added                 |
| Checkout validation     | Required fictional details validated    |
| Complete checkout       | Order saved successfully                |
| Confirmation visibility | Success panel displayed                 |
| Confirmation focus      | Heading receives focus                  |
| Confirmation reference  | Matches saved order                     |
| Confirmation quantity   | Displays 2                              |
| Confirmation total      | Displays $56.00                         |
| View Saved Order        | Opens corresponding saved order         |
| Saved order highlight   | Corresponding order visually identified |
| Refresh order history   | Saved order remains available           |
| Reference consistency   | Same reference after refresh            |
| Total consistency       | $56.00 after refresh                    |
| Continue Shopping       | Returns to Layout B                     |
| Mobile layout           | Content and controls remain usable      |
| Customer privacy        | Fictional customer details not retained |

These criteria define the expected behavior of
the improved implementation.

## 21. Review 4 verification

The Review 3 baseline established that all 34
automated tests passed before the improvement.

The Review 4 source changes preserve the
existing product selection, validation,
pricing, checkout and storage logic.

The new functionality requires confirmation
of the following behaviors:

| Verification area                     | Status                         |
| ------------------------------------- | ------------------------------ |
| Confirmation panel implementation     | Prepared                       |
| Direct saved-order navigation         | Prepared                       |
| Saved-order highlighting              | Prepared                       |
| Responsive confirmation styling       | Prepared                       |
| Existing user story regression checks | Awaiting recorded results      |
| Mobile browser verification           | Awaiting recorded results      |
| Published page and link verification  | Awaiting recorded results      |
| Reference and total consistency       | Awaiting recorded results      |
| Classmate retest                      | Awaiting reviewer confirmation |

The previous 34 passing tests are not presented
as new Review 4 test results.

Current verification evidence can be recorded
in the Review 4 issue and associated GitHub
Actions workflow without requiring a separate
documentation commit.

- [GitHub Actions](https://github.com/njd54/is117-brand-studio/actions)
- [Peer review issues](https://github.com/njd54/is117-brand-studio/issues?q=is%3Aissue)

## 22. Reviewer retest

The same classmate should repeat the original
purchasing task using Layout B after the
improved version is published.

The reviewer should confirm whether:

- The successful order confirmation is easy to locate.
- The order reference is clearly displayed.
- The saved total is correct.
- The View Saved Order button opens the correct order.
- The completed order is clearly identified.
- The reference and total remain consistent after refresh.
- The revised experience is easier to navigate.

The reviewer's actual response should be
recorded in the Review 4 GitHub issue.

The issue should link to the implementation
commit and remain open until the reviewer
has been given the opportunity to retest.

If the reviewer has not responded, the
retest request should remain documented
in the issue.

## 23. Review 4 limitations

The storefront remains a fictional classroom
demonstration.

Orders are stored in the customer's browser
rather than a centralized database.

Orders are not synchronized between devices.

Clearing browser website data removes saved
orders.

The confirmation panel is displayed after a
successful checkout. Persistent order history
remains accessible through the Orders page.

The improvement is focused on usability
rather than introducing real payment,
shipping or account-management functionality.

## 24. Review 4 reflection

For Review 4, I selected Layout B because
its purchasing-focused design makes the
shopping process more straightforward.

The original checkout already supported
successful demo purchases and persistent
order history, but its confirmation
experience could be improved.

I chose to make the confirmation more
visible and provide a direct link to the
specific saved order.

Rather than redesigning the entire website,
I focused on a specific part of the
customer journey where clearer feedback
and navigation could provide value.

The improved confirmation separates the
order reference, quantity and total,
making the completed purchase easier
to understand.

Direct saved-order navigation also reduces
the need to manually search through
previous orders.

This improvement demonstrates how a small,
focused usability change can improve the
overall purchasing experience while
preserving existing functionality.

ChatGPT assisted with reviewing the existing
implementation, evaluating possible
improvements, preparing the code changes
and documenting the acceptance criteria.

The reviewer response and verification
results provide the evidence needed to
evaluate the improvement.

## 25. Final project record

- [Repository](https://github.com/njd54/is117-brand-studio)
- [Layout A](https://njd54.github.io/is117-brand-studio/public/index.html)
- [Layout B — Selected Launch Version](https://njd54.github.io/is117-brand-studio/public/layout-b.html)
- [Demo checkout](https://njd54.github.io/is117-brand-studio/public/checkout.html)
- [Order history](https://njd54.github.io/is117-brand-studio/public/orders.html)
- [Peer feedback and retest](https://github.com/njd54/is117-brand-studio/issues?q=is%3Aissue)
- [Implementation history](https://github.com/njd54/is117-brand-studio/commits/main/)
- [Automated check history](https://github.com/njd54/is117-brand-studio/actions)
- [Improve submission record](../README.md#improve)
