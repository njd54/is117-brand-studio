# Brand Studio Decisions — UNBOUND

**Student:** Nicholas Duarte
**Course:** IS117-007
**Brand:** UNBOUND
**Product:** White T-shirt
**Repository:** https://github.com/njd54/is117-brand-studio

This document records the brand decisions, competitive research, planning, implementation, testing, and peer feedback for UNBOUND. Audience descriptions and predicted customer preferences are hypotheses rather than validated customer findings.

## Current Project Status

- BRAND-001: Completed.
- T-shirt competitive research: Documented.
- Review 2 — T-shirt Plan: Documented.
- Review 3 — Build A/B: Implemented, tested, and published.
- Final preferred storefront: Layout B — Purchase First.
- Automated tests: 34/34 passed.
- Peer feedback: Issue #8 closed.

The final implementation and verification results are documented in the Build A/B section below.

---

# BRAND-001 — Brand Identity

## Product Boundary

UNBOUND is a fictional clothing brand focused on a plain white T-shirt. The displayed price of $28 is fictional demonstration data.

The project does not process real payments, ship products, maintain live inventory, or make unsupported claims about product quality, sustainability, or customer reviews.

## Target Audience

| Category | Primary Audience                                | Secondary Audience                           |
| -------- | ----------------------------------------------- | -------------------------------------------- |
| Audience | College streetwear enthusiasts                  | Urban creatives                              |
| Age      | 18–24                                           | 22–30                                        |
| Goal     | Express individuality through clothing          | Create versatile everyday outfits            |
| Concern  | Whether a basic shirt fits their personal style | Whether the shirt complements their wardrobe |
| Evidence | Audience hypothesis                             | Audience hypothesis                          |

The primary audience is college streetwear enthusiasts because clothing can help young adults express themselves and discover their identity.

## Brand Brief

| Decision         | Selection                                                         |
| ---------------- | ----------------------------------------------------------------- |
| Brand name       | UNBOUND                                                           |
| Archetype        | Rebel                                                             |
| Brand promise    | A versatile everyday essential that lets personal style stand out |
| Voice            | Bold, direct, and authentic                                       |
| Tagline          | WEAR YOUR OWN WAY.                                                |
| Visual direction | Postmodernist                                                     |
| Product          | Plain white T-shirt                                               |
| Demo price       | $28.00                                                            |

The Rebel archetype supports individuality, independence, creativity, and self-expression.

## Visual Direction

Two visual approaches were explored using the same product and supporting content.

### Modernist Approach

The modernist approach emphasizes simplicity, structure, readable typography, balanced spacing, and a clear visual hierarchy.

Its primary advantage is that customers can quickly understand the product and locate purchasing controls. Its disadvantage is that it may appear less distinctive to the intended audience.

### Postmodernist Approach

The postmodernist approach emphasizes oversized typography, asymmetry, layering, contrasting colors, and unconventional composition.

Its primary advantage is that it communicates individuality and creativity. Its disadvantage is that excessive visual complexity could distract customers from important product information.

### Selected Direction

I selected the postmodernist approach because youth is a period of expressing who you are and discovering your identity.

The final design combines expressive postmodernist branding with clear and organized purchasing controls.

## Design Research References

### Modernist Reference 1 — Herbert Bayer

Source: https://www.moma.org/collection/works/5101

Herbert Bayer's Bauhaus design demonstrates functional typography and purposeful visual hierarchy. These principles influenced the organized product information and restrained typography in the modernist preview.

### Modernist Reference 2 — Swiss International Typographic Style

Source: https://www.nb.admin.ch/en/the-international-style-1950-1970

The Swiss International Typographic Style emphasizes structured grids, legibility, and controlled organization. These principles influenced the consistent spacing and straightforward navigation in the modernist preview.

### Postmodernist Reference 1 — Paula Scher

Source: https://www.moma.org/collection/works/8837

Paula Scher's expressive typography and contrasting scale influenced UNBOUND's oversized headlines and bold visual hierarchy.

### Postmodernist Reference 2 — April Greiman

Source: https://www.cooperhewitt.org/2017/08/30/26363/

April Greiman's experimental and layered compositions influenced UNBOUND's asymmetrical presentation and unconventional visual emphasis.

### Research Conclusion

Postmodernist expression communicates the personality of UNBOUND, while modernist clarity supports product information, navigation, and purchasing functionality.

## Visual Identity

| Element                    | Decision                                    |
| -------------------------- | ------------------------------------------- |
| Primary color              | Ink — #111111                               |
| Background color           | Off-white — #F4F1E9                         |
| Accent color               | Signal red — #E6392E                        |
| Secondary color            | Concrete gray — #8D9094                     |
| Accessible interactive red | #C92C23                                     |
| Logo                       | UNBOUND wordmark with red diagonal slash    |
| Logo file                  | public/assets/unbound-logo.svg              |
| Product image              | public/assets/white-shirt.svg               |
| Typography                 | Bold headlines and readable supporting text |

## Ethical Persuasion

### Reciprocity

The website provides free styling suggestions through the ONE TEE. THREE WAYS. section.

The styling suggestions include:

- Campus casual.
- Layered streetwear.
- Clean contrast.

Visitors receive useful styling ideas without being required to purchase anything.

### Commitment and Consistency

The WHAT'S YOUR STYLE? section allows visitors to select an optional style preference.

Available choices include:

- Minimal.
- Layered.
- Bold.
- Mixed.

This allows visitors to express their preferences without requiring an account or purchase.

### Ethical Boundaries

UNBOUND avoids:

- Fake customer reviews.
- False scarcity.
- Misleading countdown timers.
- Unsupported product claims.
- Hidden charges.
- Forced account registration.
- Real payment collection.

## BRAND-001 Completion

- [x] Select a primary audience.
- [x] Establish a brand identity.
- [x] Select a brand archetype.
- [x] Compare modernist and postmodernist approaches.
- [x] Select and justify a visual direction.
- [x] Create an original logo.
- [x] Implement a storefront and style guide.
- [x] Implement two ethical persuasion principles.
- [x] Test mobile responsiveness.
- [x] Test keyboard navigation.
- [x] Complete automated validation.
- [x] Merge the feature branch into main.

### Original Verification

The original BRAND-001 implementation passed 10 Playwright browser tests on November 4, 2026.

Manual testing confirmed that the website displayed correctly on mobile and could be navigated using a keyboard.

Accessibility issues involving insufficient text contrast were corrected, along with stylesheet linting issues.

Pull request: https://github.com/njd54/is117-brand-studio/pull/2

---

# IS117-007 — T-shirt Competitive Research

**Research date:** November 4, 2026
**Assignment due:** November 10, 2026

## Research Question

How do three clothing websites communicate the value of a T-shirt, support product selection, and encourage purchases, and what should UNBOUND adopt or avoid?

## Research Method

Three clothing websites were examined to compare their product presentation, purchasing controls, pricing information, brand positioning, and persuasion techniques.

Product pages and cart interactions were examined without completing a real purchase.

The products differ in style, category, and positioning. Their prices are point-in-time observations rather than directly comparable prices for identical products.

## Competitor 1 — UNIQLO

Website: https://www.uniqlo.com/

Product source: https://www.uniqlo.com/us/en/products/E424873-000/00?colorDisplayCode=00&sizeDisplayCode=003

### Product Observations

- Product: Women's Crew Neck T-Shirt.
- Color: White.
- Observed price: $19.90.
- Sizes: XXS–XXL.
- Customer rating: 4.7 with more than 999 reviews.
- Size guide available.
- Quantity selection available.
- Add-to-cart functionality available.

The initial screenshot displayed size S. The subsequent cart confirmation showed one item but did not visibly confirm its size.

### Cart Observations

The cart displayed one item with a subtotal of $19.90 before tax. It also displayed a free-shipping threshold and related product recommendations.

### Design Interpretation

UNIQLO uses a predominantly modernist shopping interface that emphasizes practical information, organized typography, and straightforward purchasing controls.

The Everyperson archetype is a reasonable interpretation of its everyday clothing positioning.

Customer ratings demonstrate social proof, while related products and shipping thresholds may encourage additional purchases.

### Application to UNBOUND

UNBOUND should adopt clear pricing, visible size controls, and understandable cart feedback without introducing unnecessary spending pressure.

## Competitor 2 — Represent

Website: https://representclo.com/

### Product Observations

- Product: MH Paint Short Sleeve T-Shirt.
- Color: Antique Slate.
- Observed price: $145.00.
- Sizes: XS–XXL.
- Expressive distressed and paint-effect styling.
- Size chart available.
- Wishlist functionality available.
- Estimated delivery information available.

The exact product-page URL was not retained.

### Cart Observations

- Size: M.
- Quantity: 1.
- Subtotal: $145.00.
- Estimated delivery: $10.00.
- Displayed total: $155.00.

The cart also displayed related product recommendations and a Secure Checkout button.

### Design Interpretation

Represent combines expressive clothing with a relatively restrained shopping interface.

Its premium streetwear positioning suggests Rebel and possible Ruler archetype characteristics.

The website demonstrates how distinctive clothing and brand identity can coexist with organized purchasing controls.

### Application to UNBOUND

UNBOUND should maintain its expressive brand identity while ensuring that size selection, quantity, and purchasing controls remain easy to understand.

## Competitor 3 — H&M

Website: https://www2.hm.com/en_us/

### Product Observations

- Product: Loose-Fit Interlock T-Shirt.
- Color: Cream.
- Original price: $19.99.
- Observed promotional price: $15.00.
- Sizes: XS–XXL.
- Size guide available.
- Shipping and pickup options available.
- Promotional countdown displayed.

The exact product-page URL was not retained.

### Cart Observations

The add-to-bag confirmation displayed one medium cream T-shirt priced at $15.00.

Shipping charges, taxes, final checkout totals, and order completion were not examined.

### Design Interpretation

H&M combines an organized product interface with high-contrast promotional styling.

Its accessible fashion positioning suggests an Everyperson archetype.

The countdown and time-limited promotional messaging demonstrate scarcity-based persuasion. The screenshots do not independently establish whether the deadline was enforced or whether it affected customer behavior.

### Application to UNBOUND

UNBOUND should provide clear size and availability feedback without relying on artificial urgency or misleading promotional pressure.

## Competitor Screenshot Evidence

| Competitor | Product Page                                              | Cart or Bag                                         |
| ---------- | --------------------------------------------------------- | --------------------------------------------------- |
| UNIQLO     | [Product screenshot](docs/research/uniqlo-product.png)    | [Cart screenshot](docs/research/uniqlo-cart.png)    |
| Represent  | [Product screenshot](docs/research/represent-product.png) | [Cart screenshot](docs/research/represent-cart.png) |
| H&M        | [Product screenshot](docs/research/hm-product.png)        | [Cart screenshot](docs/research/hm-cart.png)        |

## Competitor Comparison

| Category             | UNIQLO                    | Represent                                     | H&M                                           |
| -------------------- | ------------------------- | --------------------------------------------- | --------------------------------------------- |
| Observed price       | $19.90                    | $145.00                                       | $15.00 promotional                            |
| Positioning          | Everyday essentials       | Premium streetwear                            | Accessible fashion                            |
| Archetype hypothesis | Everyperson               | Rebel / Ruler                                 | Everyperson                                   |
| Visual approach      | Modernist                 | Restrained interface with expressive products | Organized interface with promotional emphasis |
| Persuasion           | Social proof              | Product recommendations                       | Scarcity                                      |
| Main lesson          | Clear purchasing controls | Distinctive brand identity                    | Clear selection and feedback                  |

## Positioning Alternatives

### Alternative A — Affordable Everyday Essentials

This approach targets college students who want affordable and practical clothing for everyday activities.

The website would emphasize clear pricing, simple product information, and straightforward purchasing functionality.

The main advantage is ease of use. The main disadvantage is that UNBOUND may not stand out from other basic clothing brands.

### Alternative B — Creative College Streetwear

This approach targets college students interested in expressing their individuality through clothing.

The website emphasizes creative branding, styling inspiration, and an expressive visual identity while retaining understandable purchasing functionality.

The main advantage is a more distinctive brand identity. The main disadvantage is the possibility of visual complexity.

## Persona Hypotheses

### Persona 1 — Jordan

Jordan is a fictional 20-year-old college commuter who wants an affordable white T-shirt that can be worn with different everyday outfits.

Jordan values clear pricing, straightforward size selection, and a simple purchasing process.

### Persona 2 — Alex

Alex is a fictional 21-year-old college student interested in streetwear and personal expression.

Alex values styling inspiration, distinctive branding, and clothing that can be incorporated into creative outfits.

These personas are hypotheses and are not based on actual customer interviews.

## Selected Positioning

I selected Alternative B — Creative College Streetwear.

This positioning aligns with UNBOUND's Rebel archetype, postmodernist visual direction, and emphasis on individuality.

The competitor research demonstrates that expressive branding can coexist with clear purchasing functionality. However, the research does not establish actual customer preferences or validate the fictional $28 price.

## Research Conclusion

UNBOUND should differentiate itself through expressive branding and free styling inspiration while maintaining the functional clarity demonstrated by established clothing websites.

The website should avoid fake reviews, artificial scarcity, unsupported product claims, and unnecessary purchasing pressure.

---

# IS117-007 — Review 2: T-shirt Plan

**Plan date:** November 16, 2026
**Assignment due:** November 17, 2026

This section documents the original planning proposal. The actual Review 3 implementation is documented separately in the Build A/B section.

## Planning Question

How can UNBOUND allow college streetwear enthusiasts to explore styling ideas, select a size, and complete a simulated purchase without sacrificing usability or misleading customers?

## Comparison of Approaches

| Category    | Approach A                   | Approach B                       |
| ----------- | ---------------------------- | -------------------------------- |
| Positioning | Everyday essentials          | Creative college streetwear      |
| Design      | Minimal and structured       | Expressive and postmodernist     |
| Audience    | Practical shoppers           | Style-conscious college students |
| Benefit     | Simple purchasing experience | Distinctive brand identity       |
| Risk        | Limited differentiation      | Potential visual complexity      |

### Selected Approach

Approach B was selected because it supports the established UNBOUND brand identity.

The website should retain expressive visual elements while borrowing the clarity and organized purchasing controls of Approach A.

## User Stories

### US-1 — View Product Information

As a college shopper, I want to see the T-shirt and its price so that I can decide whether I am interested in purchasing it.

**Acceptance criteria:**

- Display the white T-shirt.
- Display the fictional $28 price.
- Display the product information on desktop and mobile.
- Clearly identify the shopping experience as a demonstration.

### US-2 — Select a Size

As a shopper, I want to select a size so that I can add the correct product to my bag.

**Acceptance criteria:**

- Display available sizes.
- Prevent adding an item without a selected size.
- Display understandable validation feedback.
- Confirm the selected size in the shopping bag.

### US-3 — Explore Styling Ideas

As a style-conscious college student, I want to explore free styling ideas so that I can imagine how the shirt fits my personal style.

**Acceptance criteria:**

- Display three styling suggestions.
- Allow access without purchasing.
- Allow visitors to select an optional style preference.
- Allow visitors to change their preference.

### US-4 — Review Shopping Bag

As a shopper, I want to review my selected items and total so that I understand my purchase before checkout.

**Acceptance criteria:**

- Display product information.
- Display selected size.
- Display quantity.
- Calculate the subtotal correctly.
- Allow items to be removed.
- Prevent checkout when the bag is empty.

### US-5 — Complete Simulated Checkout

As a shopper, I want to complete a simulated checkout so that I can understand the purchasing process without making a real payment.

**Originally planned acceptance criteria:**

- Select size M.
- Select quantity 2.
- Confirm the unit price of $28.
- Confirm the subtotal of $56.
- Complete simulated checkout.
- Receive a unique order reference.
- Store the order using SQLite.
- Restart the application and retrieve the same order.
- Confirm the stored size, quantity, and total.
- Reject invalid input.

The SQLite persistence requirement was part of the original planning proposal and was not implemented in Review 3. The actual build uses browser localStorage.

## Essential Features

- Product information.
- Product image.
- Size selection.
- Quantity selection.
- Shopping bag.
- Price calculations.
- Simulated checkout.
- Order confirmation.
- Persistent order history.
- Responsive design.
- Accessible purchasing controls.

## Out of Scope

- Real payments.
- Payment-card collection.
- Real shipping.
- Live inventory.
- Real customer accounts.
- Real order fulfillment.

## Originally Proposed Checkout Flow

1. Visitor views the product.
2. Visitor selects a size.
3. Visitor selects a quantity.
4. Visitor adds the product to the shopping bag.
5. Visitor reviews the selected product and subtotal.
6. Visitor proceeds to simulated checkout.
7. Visitor enters fictional customer information.
8. Server validates the submitted information.
9. Order is stored in SQLite.
10. Visitor receives a simulated order confirmation.
11. The application is restarted and the saved order is retrieved.

This was a proposed architecture rather than a completed implementation.

## Originally Proposed SQLite Backend

The proposed architecture consisted of a browser frontend communicating with a Node.js backend and SQLite database.

### Proposed Database Schema

```sql
CREATE TABLE IF NOT EXISTS demo_orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    display_name TEXT NOT NULL,
    subtotal_cents INTEGER NOT NULL CHECK (subtotal_cents >= 0),
    status TEXT NOT NULL DEFAULT 'SIMULATED',
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS demo_order_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_id INTEGER NOT NULL REFERENCES demo_orders(id),
    product_code TEXT NOT NULL,
    size TEXT NOT NULL CHECK (
        size IN ('XS', 'S', 'M', 'L', 'XL', 'XXL')
    ),
    quantity INTEGER NOT NULL CHECK (
        quantity BETWEEN 1 AND 10
    ),
    unit_price_cents INTEGER NOT NULL CHECK (
        unit_price_cents >= 0
    )
);
```

### Proposed API Endpoints

- POST /api/demo-orders
- GET /api/demo-orders/:id

The proposed backend would validate requests, calculate totals using integer cents, and store orders using parameterized SQL queries and transactions.

These endpoints and database tables were not implemented in the final Review 3 build.

## Review 2 Peer Feedback — Issue #7

Issue: https://github.com/njd54/is117-brand-studio/issues/7

The feedback recommended making the checkout acceptance criteria more specific by testing size selection, order confirmation, and persistence of the selected size, quantity, and total.

### Decision

Revise the acceptance criteria for US-5.

### Reason

A specific order-persistence test provides clearer evidence that the purchasing functionality works and makes the expected results objectively verifiable.

### Documented Revision

US-5 was updated to specify:

- Size M.
- Quantity 2.
- Unit price of $28.
- Total of $56.
- Unique order reference.
- Verification of saved order information.

The original SQLite-specific restart test remains unimplemented. Separate reviewer confirmation of the Review 2 revision is not established in this record.

## Review 2 Summary

The planning stage established the essential features, user stories, acceptance criteria, and proposed technical architecture.

The Review 3 implementation retained the purchasing functionality but changed the persistence mechanism to browser localStorage to support static GitHub Pages hosting.

---

## Build A/B

**Assignment:** IS117-007 — Review 3: Build — T-shirt
**Date:** December 3, 2026
**Status:** Implemented, tested, published, and peer reviewed.

This section documents the actual final implementation and supersedes earlier descriptions of the proposed checkout architecture and temporary shopping bag.

### Project Links

- [Repository](https://github.com/njd54/is117-brand-studio)
- [Layout A — Product First](https://njd54.github.io/is117-brand-studio/public/index.html)
- [Layout B — Purchase First](https://njd54.github.io/is117-brand-studio/public/layout-b.html)
- [Demo Checkout](https://njd54.github.io/is117-brand-studio/public/checkout.html)
- [Order History](https://njd54.github.io/is117-brand-studio/public/orders.html)
- [Complete Build A/B Documentation](docs/build-ab.md)
- [Peer Feedback — Issue #8](https://github.com/njd54/is117-brand-studio/issues/8)
- [Implementation Commit](https://github.com/njd54/is117-brand-studio/commit/b7db86d)

Both storefront layouts were successfully published through GitHub Pages and manually verified to be accessible.

### Layout A — Product First

Layout A emphasizes product imagery and brand storytelling.

The product image and expressive brand presentation receive greater visual emphasis before the purchasing controls.

This layout is intended to communicate the identity of UNBOUND and encourage visitors to explore the product.

### Layout B — Purchase First

Layout B emphasizes purchasing functionality.

The price, size selection, quantity selection, and add-to-bag controls receive greater visual emphasis.

This layout is intended to reduce hesitation and make the purchasing process more straightforward.

### Shared Implementation

Both layouts use the same product, pricing, assets, styling foundation, purchasing logic, checkout page, and order history.

| File                              | Purpose                               |
| --------------------------------- | ------------------------------------- |
| public/index.html                 | Layout A storefront                   |
| public/layout-b.html              | Layout B storefront                   |
| public/styles.css                 | Shared styling and layout differences |
| public/shop.js                    | Purchasing logic and browser storage  |
| public/checkout.html              | Shared simulated checkout             |
| public/orders.html                | Persistent order history              |
| tests/browser/studio.spec.js      | Functional and accessibility testing  |
| tests/browser/development.spec.js | Development and persistence testing   |

### Implementation Decision

The final build uses browser localStorage instead of the SQLite backend proposed during Review 2.

This allows the shopping bag and order history to persist while remaining compatible with static GitHub Pages hosting.

The final implementation includes:

- A fictional $28 white T-shirt.
- Sizes S, M, L, and XL.
- Quantity selection from 1 to 99.
- Input validation.
- Automatic price calculations.
- Shared shopping bag.
- Simulated checkout.
- Unique order references.
- Persistent order history.

Browser storage is limited to the same browser and website origin. Orders do not synchronize between devices.

SQLite persistence and server-side order validation were not implemented.

No real payments are collected, no products are shipped, and fictional customer details are not retained.

### Local Setup

Clone the repository:

```bash
git clone https://github.com/njd54/is117-brand-studio.git
cd is117-brand-studio
```

Install the dependencies:

```bash
npm install
npm run setup:browser
```

Start the development server:

```bash
npm run dev
```

Run the automated validation:

```bash
npm run check
```

### Automated Testing Results

Testing was completed on December 3, 2026.

| Check                    | Result     |
| ------------------------ | ---------- |
| Prettier formatting      | PASS       |
| ESLint                   | PASS       |
| HTML validation          | PASS       |
| Stylelint                | PASS       |
| Server tests             | 7/7 PASS   |
| Playwright browser tests | 27/27 PASS |
| Total automated tests    | 34/34 PASS |

### Functional Validation

| Test                            | Layout A | Layout B |
| ------------------------------- | -------- | -------- |
| Size selection                  | PASS     | PASS     |
| Missing-size validation         | PASS     | PASS     |
| Quantity selection              | PASS     | PASS     |
| Invalid quantity rejection      | PASS     | PASS     |
| Quantity 1 — $28.00             | PASS     | PASS     |
| Quantity 2 — $56.00             | PASS     | PASS     |
| Quantity 3 — $84.00             | PASS     | PASS     |
| Add-to-bag functionality        | PASS     | PASS     |
| Shopping bag persistence        | PASS     | PASS     |
| Simulated checkout              | PASS     | PASS     |
| Order reference generation      | PASS     | PASS     |
| Order history after reload      | PASS     | PASS     |
| Keyboard purchasing controls    | PASS     | PASS     |
| Automated accessibility checks  | PASS     | PASS     |
| Mobile viewport overflow checks | PASS     | PASS     |

Invalid quantities tested included zero, negative numbers, decimals, empty input, and quantities greater than 99.

Automated accessibility checks passed for the tested rules. These results do not establish complete accessibility compliance.

### Manual Demo Order Evidence

A simulated order was completed to verify the purchasing functionality and order history.

| Field                              | Recorded Result                         |
| ---------------------------------- | --------------------------------------- |
| Order reference                    | UB-e9a18801-59b0-4c7b-895b-7823e8a97cca |
| Order date                         | December 3, 2026                        |
| Order time                         | 4:37:48 PM                              |
| Product                            | White T-shirt                           |
| Size                               | M                                       |
| Quantity                           | 2                                       |
| Unit price                         | $28.00                                  |
| Shipping                           | $0.00                                   |
| Tax                                | $0.00                                   |
| Total                              | $56.00                                  |
| Manual order history display       | PASS                                    |
| Automated persistence after reload | PASS                                    |

The order appeared in the order history with the correct reference, product information, quantity, and total.

Automated browser tests independently verified that order information remained available after reloading the page.

### Problems Encountered and Solutions

During implementation, the original stylesheet was accidentally overwritten. The original stylesheet was recovered from Git and combined with the new purchasing styles.

Six Stylelint issues were corrected.

Two existing browser tests also required updates because the shopping bag now persists after reload and keyboard navigation includes the quantity input.

After correcting these issues and expanding the browser tests, all 34 automated tests passed.

### Classmate A/B Comparison

Peer feedback issue:

https://github.com/njd54/is117-brand-studio/issues/8

The classmate was asked to complete the same simulated purchasing task using both storefront layouts.

The task involved selecting two medium white T-shirts, completing simulated checkout, and locating the completed order in the order history.

The expected total was $56.00.

| Observation           | Layout A                   | Layout B                        |
| --------------------- | -------------------------- | ------------------------------- |
| Purchase completed    | Yes, as reported           | Yes, as reported                |
| Order history located | Yes, as reported           | Yes, as reported                |
| Purchasing controls   | Less immediately prominent | Easier to locate                |
| Hesitation            | Slight hesitation          | No specific hesitation reported |
| Overall preference    | Not preferred              | Preferred                       |

The classmate reported that both layouts were functional and visually consistent.

Layout A caused slight hesitation because the product image and brand information received greater visual emphasis.

Layout B made the size selection, quantity selection, and add-to-bag controls easier to locate.

The classmate preferred Layout B because it provided a more straightforward purchasing experience while maintaining UNBOUND's brand identity.

The task requested an unassisted comparison, although the issue does not independently establish whether the reviewer received assistance.

### Peer Feedback Decision

**Issue:** https://github.com/njd54/is117-brand-studio/issues/8

**Decision:** Decline further implementation changes.

**Reason:** Both layouts functioned successfully, and the feedback did not identify a necessary implementation correction.

Both storefronts will remain available for comparison.

The issue response links the existing implementation commit:

https://github.com/njd54/is117-brand-studio/commit/b7db86d

Issue #8 is closed as completed.

No additional implementation revision was made. A separate reviewer retest confirmation is not recorded.

### Final Layout Decision

I selected Layout B as the preferred storefront because its purchasing-focused hierarchy makes the price, size selection, quantity selection, and purchasing controls more prominent.

Although Layout A provides stronger emphasis on product imagery and brand storytelling, Layout B provides a more straightforward purchasing experience.

The classmate's feedback supports this decision.

Both layouts will remain published because they demonstrate how different visual hierarchies can influence the shopping experience without changing the underlying product or purchasing functionality.

### Reflection

This assignment demonstrated how visual hierarchy can influence the usability of a website.

By creating two storefront layouts using the same product and shared functionality, I was able to compare different approaches without duplicating the purchasing logic.

The automated testing process helped identify implementation issues and verify that size selection, quantity validation, price calculations, checkout, and order history worked correctly.

The peer feedback supported the purchase-first approach because it made the purchasing controls easier to locate.

This comparison represents limited qualitative feedback rather than proof of a broader customer preference.

### Review 3 Completion Checklist

- [x] Implement Layout A.
- [x] Implement Layout B.
- [x] Reuse product content and assets.
- [x] Reuse purchasing functionality.
- [x] Implement size selection.
- [x] Implement quantity selection.
- [x] Implement invalid input validation.
- [x] Implement automatic price calculations.
- [x] Implement simulated checkout.
- [x] Implement unique order references.
- [x] Implement persistent order history.
- [x] Complete automated testing.
- [x] Pass all 34 automated tests.
- [x] Complete a manual demo order.
- [x] Record the order reference and total.
- [x] Publish both layouts through GitHub Pages.
- [x] Verify both published layouts.
- [x] Receive classmate feedback.
- [x] Document the feedback decision.
- [x] Link the implementation commit.
- [x] Record the final layout preference.
- [x] Close the peer feedback issue.
- [x] Prepare the Build A/B documentation.
- [x] Record separate reviewer retest confirmation if required.

### AI Assistance

ChatGPT assisted with implementation, troubleshooting, stylesheet corrections, automated test updates, and documentation.

The student executed the automated checks, completed the manual demo purchase, and verified the published storefront layouts.

### Submission

Repository:

https://github.com/njd54/is117-brand-studio

Build A/B project record:

https://github.com/njd54/is117-brand-studio/blob/main/SPEC.md#build-ab

Detailed Build A/B documentation:

https://github.com/njd54/is117-brand-studio/blob/main/docs/build-ab.md

## Current Project Status

- BRAND-001: Completed.
- T-shirt competitive research: Documented.
- Review 2 — T-shirt Plan: Documented.
- Review 3 — Build A/B: Implemented, tested, and published.
- Review 4 — Improve: Implementation prepared and documented.
- Final preferred storefront: Layout B — Purchase First.
- Review 3 automated tests: 34/34 passed.
- Review 3 peer feedback: Issue #8 closed.
- Review 4 improvement: Checkout confirmation and saved-order discovery.
- Review 4 verification: Results recorded through GitHub Actions and peer feedback.

The implementation, design decisions, acceptance criteria,
and verification evidence are documented in the Build A/B
and Improve sections below.
