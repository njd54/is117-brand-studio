# UNBOUND — IS117 Brand Studio

**Developer:** Nicholas Duarte  
**Course:** IS117  
**Project:** BRAND-001 — T-Shirt Storefront  
**Brand:** UNBOUND  
**Status:** Review 4 — Improve

## Project Overview

UNBOUND is a fictional streetwear brand designed for college students
who value individuality, self-expression, and personal identity.

The website applies a bold postmodernist visual direction to a simple
white T-shirt, demonstrating how branding, typography, color, layout,
and messaging can influence the perception of a product.

The storefront includes two alternative layouts, a live brand style
guide, a functional demo bag, simulated checkout, and persistent
order history.

## Project Links

- [GitHub Repository](https://github.com/njd54/is117-brand-studio)
- [Layout A](https://njd54.github.io/is117-brand-studio/public/index.html)
- [Layout B — Selected Launch Version](https://njd54.github.io/is117-brand-studio/public/layout-b.html)
- [Demo Checkout](https://njd54.github.io/is117-brand-studio/public/checkout.html)
- [Order History](https://njd54.github.io/is117-brand-studio/public/orders.html)
- [Live Brand Style Guide](https://njd54.github.io/is117-brand-studio/public/styleguide.html)
- [Project Specification](SPEC.md)
- [Build A/B Documentation](docs/build-ab.md)
- [Learning Record](LEARNING.md)
- [GitHub Issues and Peer Feedback](https://github.com/njd54/is117-brand-studio/issues?q=is%3Aissue)
- [Commit History](https://github.com/njd54/is117-brand-studio/commits/main/)

## Brand Identity

| Category         | Decision                       |
| ---------------- | ------------------------------ |
| Brand name       | UNBOUND                        |
| Primary audience | College streetwear enthusiasts |
| Brand archetype  | Rebel                          |
| Visual direction | Postmodernist                  |
| Brand voice      | Bold, expressive, independent  |
| Brand message    | No Rules. No Limits.           |
| Product          | Everyday White Tee             |
| Demo price       | $28.00                         |

The postmodernist direction was selected because college students
often use clothing to express their individuality and discover
their personal identity.

The visual identity uses bold typography, contrasting colors,
asymmetrical compositions, and strong graphic elements to
communicate independence and self-expression.

## Storefront Layouts

### Layout A — Brand First

Layout A emphasizes the product image, brand identity, and
editorial presentation before directing the customer toward
the purchasing controls.

### Layout B — Purchase First

Layout B prioritizes the product information, size selection,
quantity controls, pricing, and purchasing actions.

This layout reduces the effort required to locate the controls
needed to complete a demo purchase.

### Selected Launch Version

**Layout B** is the selected launch version because its
purchase-first structure provides a more direct shopping
experience while preserving the UNBOUND brand identity.

Both versions remain available for comparison and share the
same purchasing functionality.

## Functional Features

- Product size selection: S, M, L, and XL.
- Quantity selection and validation.
- Automatic product price calculations.
- Add products to a demo shopping bag.
- Persistent shopping bag using browser localStorage.
- Automatic bag quantity and total calculations.
- Empty shopping bag functionality.
- Demo checkout with fictional customer information.
- Required checkout field validation.
- Unique order reference generation.
- Persistent order history.
- Direct navigation to individual saved orders.
- Responsive desktop and mobile layouts.
- Shared brand style guide.
- Keyboard accessibility and visible focus indicators.
- Reduced-motion preference support.

All purchases are fictional. No payments are processed,
and customer information is not stored in the order history.

## Improve

### Review 4 — Improve

**Selected launch version:** Layout B

**Improvement:** Checkout confirmation and saved-order discovery.

### Usability Problem

The original checkout displayed its confirmation message
below the checkout form and order summary.

Although customers could access their order history, they
had to locate the confirmation message and navigate to
the general order history page to identify their saved order.

This created unnecessary effort at the end of the purchasing
process.

### Improvement Decision

**Decision: Fix**

The checkout confirmation was selected for improvement because
completing a purchase and locating its saved order are important
parts of the customer journey.

The improvement focuses on making successful checkout feedback
more visible and reducing the number of actions needed to
locate the completed order.

### Implemented Changes

The improved checkout experience includes:

- A dedicated successful-order confirmation panel.
- Automatic scrolling and keyboard focus after checkout.
- A clearly displayed unique order reference.
- A separately displayed saved order total.
- The total quantity of purchased shirts.
- A direct View Saved Order button.
- Automatic highlighting of the corresponding saved order.
- A Continue Shopping button that returns to Layout B.
- Clear information about persistent browser storage.
- Responsive confirmation styling for smaller screens.
- Support for reduced-motion preferences.

The existing product pricing, checkout validation, order
storage, and customer privacy functionality were preserved.

### Files Changed

| File                   | Improvement                                             |
| ---------------------- | ------------------------------------------------------- |
| `public/shop.js`       | Confirmation behavior and direct saved-order navigation |
| `public/checkout.html` | Dedicated successful-order confirmation panel           |
| `public/styles.css`    | Confirmation styling and saved-order highlighting       |
| `README.md`            | Review 4 project documentation                          |
| `docs/build-ab.md`     | Improvement decision and review evidence                |
| `SPEC.md`              | Updated functional requirements                         |

### User Story

As a customer completing a demo purchase, I want to immediately
see confirmation of my order and directly access the saved
order so that I can verify my purchase without unnecessary
navigation.

### Acceptance Criteria

- A successful checkout displays a dedicated confirmation panel.
- The confirmation displays the saved order reference.
- The confirmation displays the correct purchased quantity.
- The confirmation displays the correct saved order total.
- The View Saved Order button opens the corresponding order.
- The selected order is visually highlighted.
- The saved order remains available after refreshing the page.
- The saved reference and total remain consistent.
- The confirmation remains usable on smaller screens.
- Existing purchasing functionality remains available.

### Peer Feedback and Retest

The peer review issue records the usability feedback,
improvement discussion, and reviewer retest.

The reviewer is asked to repeat the purchasing journey using
Layout B, complete a fictional order, open the saved order,
and refresh the order history page.

The retest should confirm that the same order reference and
total remain available after refreshing.

Review evidence and reviewer responses are available through
the project issue and commit history.

- [Peer Review Issues](https://github.com/njd54/is117-brand-studio/issues?q=is%3Aissue)
- [Implementation Commit History](https://github.com/njd54/is117-brand-studio/commits/main/)
- [Detailed Build and Improve Record](docs/build-ab.md)

### Verification

The improvement is designed to preserve the existing user
stories while making order confirmation and discovery easier.

Verification covers:

- Product size and quantity selection.
- Accurate price calculations.
- Demo checkout validation.
- Successful order confirmation.
- Direct saved-order navigation.
- Order reference and total consistency.
- Order persistence after refreshing.
- Mobile layout and navigation.
- Keyboard accessibility.

Actual automated check results and reviewer confirmation
should be recorded in the corresponding project evidence
and GitHub issue.

### Expected Outcome

The improved purchasing journey provides clearer feedback
after checkout and allows customers to locate their saved
orders without manually searching through the order history.

The improvement supports usability, accessibility, and
customer confidence while maintaining the established
UNBOUND visual identity.

## Project Structure

| File                     | Purpose                                         |
| ------------------------ | ----------------------------------------------- |
| `public/index.html`      | Layout A storefront                             |
| `public/layout-b.html`   | Layout B storefront                             |
| `public/checkout.html`   | Demo checkout and order confirmation            |
| `public/orders.html`     | Persistent order history                        |
| `public/styleguide.html` | Live brand identity guide                       |
| `public/styles.css`      | Shared styling and responsive design            |
| `public/shop.js`         | Purchasing and order management logic           |
| `public/assets/`         | Brand logos and product assets                  |
| `SPEC.md`                | Project decisions and requirements              |
| `LEARNING.md`            | Learning and development record                 |
| `docs/build-ab.md`       | Layout comparison and improvement documentation |
| `AGENTS.md`              | AI collaboration instructions                   |

## Running the Project Locally

### Requirements

- Node.js 22.16+ on the 22 LTS line, or Node.js 24+
- npm
- Git

### Installation

```bash
git clone https://github.com/njd54/is117-brand-studio.git
cd is117-brand-studio
npm ci
```

### Start Development Server

```bash
npm run dev
```

Open the local address displayed in the terminal.

### Project Checks

```bash
npm run check
```

To correct formatting:

```bash
npm run format
```

If the required Chromium browser is missing:

```bash
npm run setup:browser
```

## Deployment

The project uses GitHub Pages for public deployment.

Both storefront layouts, checkout, order history, and the
live style guide are available through the published website.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Browser LocalStorage
- SVG
- Node.js
- npm
- Git
- GitHub
- GitHub Pages
- Playwright
- axe accessibility checks

## Privacy and Demonstration Notice

UNBOUND is a fictional educational storefront.

No actual purchases, payments, or shipments occur.

Completed orders are stored locally in the customer's browser.
Only order references, dates, product sizes, quantities,
and totals are preserved.

Customer names, email addresses, shipping addresses,
and payment information are not saved.

## Author

Nicholas Duarte  
New Jersey Institute of Technology  
IS117 — Brand Studio

**UNBOUND — NO RULES. NO LIMITS.**
