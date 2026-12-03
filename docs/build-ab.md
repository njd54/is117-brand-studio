# UNBOUND — Review 3: Build A/B

**Student:** Nicholas Duarte  
**Course:** IS117  
**Date:** December 3, 2026  
**Brand:** UNBOUND  
**Product:** Plain white T-shirt  
**Primary audience:** College streetwear enthusiasts  
**Visual direction:** Postmodernist

## 1. Project Links

- Repository: https://github.com/njd54/is117-brand-studio
- Published Layout A: Pending deployment
- Published Layout B: Pending deployment
- Peer feedback issue: Pending peer review

## 2. Design Approach

The purpose of this build is to compare two storefront layouts that sell the same product while presenting information in different ways. Both versions maintain UNBOUND's bold postmodernist identity and focus on self-expression.

### Layout A — Product First

Layout A emphasizes the product image, brand identity, and product information before the purchasing controls. This approach allows customers to understand the brand and product before deciding to make a purchase.

### Layout B — Purchase First

Layout B prioritizes the purchasing controls, including size selection, quantity, price, and the add-to-bag button. The product image is more compact, allowing customers to focus on completing their purchase.

### Design Hypothesis

I expect Layout B to provide a more efficient purchasing experience because customers can locate the necessary purchasing controls more easily. Layout A may be more effective at introducing the brand and communicating its identity.

## 3. Shared Implementation

Both layouts reuse the same product, pricing, brand assets, JavaScript functionality, and stylesheet.

| File                              | Purpose                                                            |
| --------------------------------- | ------------------------------------------------------------------ |
| public/index.html                 | Layout A storefront                                                |
| public/layout-b.html              | Layout B storefront                                                |
| public/styles.css                 | Shared styling and layout differences                              |
| public/shop.js                    | Product selection, validation, calculations, checkout, and storage |
| public/checkout.html              | Shared demo checkout                                               |
| public/orders.html                | Persistent order history                                           |
| tests/browser/studio.spec.js      | Storefront and purchasing tests                                    |
| tests/browser/development.spec.js | Development server and persistence tests                           |

Both versions offer the same white T-shirt for $28.00 with sizes S, M, L, and XL. Customers can select quantities between 1 and 99.

The demo bag and order history use browser localStorage, allowing information to persist across page reloads and navigation between the two layouts.

No real payments are processed, and fictional customer information is not retained.

## 4. Local Setup

Clone the repository:

```bash
git clone https://github.com/njd54/is117-brand-studio.git
cd is117-brand-studio
```

Install dependencies and the browser testing environment:

```bash
npm install
npm run setup:browser
```

Start the development server:

```bash
npm run dev
```

Open the localhost address displayed in the terminal.

- Layout A: /index.html
- Layout B: /layout-b.html
- Checkout: /checkout.html
- Order history: /orders.html

Run the complete validation workflow:

```bash
npm run check
```

## 5. Automated Validation Results

Testing was completed on December 3, 2026.

| Check                        | Result     |
| ---------------------------- | ---------- |
| Prettier formatting          | PASS       |
| ESLint JavaScript validation | PASS       |
| HTML validation              | PASS       |
| Stylelint CSS validation     | PASS       |
| Server tests                 | 7/7 PASS   |
| Playwright browser tests     | 27/27 PASS |
| Total automated tests        | 34/34 PASS |

### Functional Checks

| Test                                 | Layout A | Layout B |
| ------------------------------------ | -------- | -------- |
| Size selection                       | PASS     | PASS     |
| Missing size validation              | PASS     | PASS     |
| Quantity selection                   | PASS     | PASS     |
| Quantity 1 total: $28.00             | PASS     | PASS     |
| Quantity 2 total: $56.00             | PASS     | PASS     |
| Quantity 3 total: $84.00             | PASS     | PASS     |
| Invalid quantity rejection           | PASS     | PASS     |
| Add items to demo bag                | PASS     | PASS     |
| Empty demo bag                       | PASS     | PASS     |
| Keyboard purchasing controls         | PASS     | PASS     |
| Bag persistence after reload         | PASS     | PASS     |
| Demo checkout                        | PASS     | PASS     |
| Persistent order reference and total | PASS     | PASS     |
| Automated accessibility checks       | PASS     | PASS     |
| Mobile viewport overflow check       | PASS     | PASS     |

Invalid quantity testing included zero, negative numbers, decimals, quantities above 99, and empty inputs.

The automated tests also confirmed that both layouts share the same shopping bag and that checkout cannot be completed with an empty bag.

Automated accessibility checks used Axe and checked six pages against selected WCAG accessibility rules.

## 6. Demo Order Evidence

A fictional purchase was completed manually to demonstrate the checkout and order history functionality.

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
| Order history                | PASS                                    |
| Automated reload persistence | PASS                                    |

The completed order appeared in the order history with its unique reference, selected size, quantity, and correct total.

The automated browser tests also verified that the order reference and total remain available after refreshing the order history page.

## 7. Problems Encountered and Solutions

During development, the original stylesheet was accidentally replaced with only the new Build A/B styling. I resolved this by retrieving the original stylesheet from Git and combining it with the new CSS.

The combined stylesheet initially produced six Stylelint errors involving duplicate selectors, formatting, and selector specificity. These issues were corrected, allowing all linting checks to pass.

Two original Playwright tests also failed because the purchasing functionality had changed. The original development test expected the shopping bag to reset after refreshing, while the keyboard test did not account for the new quantity input.

I updated these tests to reflect the intended functionality and expanded the test suite to cover both storefront layouts, quantity validation, checkout, persistent order history, accessibility, and mobile responsiveness.

After these corrections, all 34 automated tests passed.

## 8. Classmate A/B Comparison

Status: Pending peer review.

The reviewer will be asked to purchase the same white T-shirt using both layouts without guidance.

### Assigned Task

Purchase two medium white T-shirts using fictional customer information and locate the completed order in the order history.

### Observations

| Observation               | Layout A | Layout B |
| ------------------------- | -------- | -------- |
| Completed purchasing task | Pending  | Pending  |
| Located size controls     | Pending  | Pending  |
| Located quantity controls | Pending  | Pending  |
| Hesitation or confusion   | Pending  | Pending  |
| Reviewer comments         | Pending  | Pending  |

### Reviewer Preference

Pending completion of the comparison.

## 9. Peer Feedback and Response

- Reviewer: Pending
- GitHub issue: Pending
- Feedback received: Pending
- Decision (fix, investigate, later, or decline): Pending
- Reason for decision: Pending
- Related commit or pull request: Pending
- Reviewer retest: Pending

## 10. Layout Decision

My preliminary preference is Layout B because its purchasing-focused hierarchy may reduce the effort required to locate product controls and complete checkout.

However, both layouts preserve the same brand identity and functionality. The final decision will be informed by the classmate comparison and their purchasing experience.

## 11. Reflection

This assignment helped me understand how different visual hierarchies can influence a customer's experience without changing the underlying product or functionality.

By reusing the same JavaScript, stylesheet, product assets, checkout, and order history, I was able to maintain consistent functionality while experimenting with different storefront layouts.

The automated testing process also demonstrated the importance of updating tests when application requirements change. Expanding the test suite allowed me to verify both positive and negative purchasing scenarios while maintaining accessibility and mobile responsiveness.

The final goal is to select the layout that provides the most effective purchasing experience based on actual user feedback rather than visual preference alone.
