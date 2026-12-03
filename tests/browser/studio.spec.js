import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

// Test both storefront layouts.
for (const route of ["/", "/layout-b.html"]) {
  test(`negative: choosing no size keeps the bag empty ${route}`, async ({
    page,
  }) => {
    await page.goto(route);

    await page
      .getByRole("button", { name: "Add to demo bag", exact: true })
      .click();

    await expect(page.locator("#size-error")).toBeVisible();
    await expect(page.locator("#size-error")).not.toBeEmpty();
    await expect(page.locator("#bag-count")).toHaveText("0");
  });

  test(`positive: choose sizes, add items, and empty bag ${route}`, async ({
    page,
  }) => {
    await page.goto(route);

    await page.locator('input[name="size"][value="M"]').check();
    await page.locator("#quantity").fill("1");

    await page
      .getByRole("button", { name: "Add to demo bag", exact: true })
      .click();

    await expect(page.locator("#bag-count")).toHaveText("1");
    await expect(page.locator("#bag-status")).toContainText("M");
    await expect(page.locator("#bag-total")).toHaveText("$28.00");

    await page.locator('input[name="size"][value="L"]').check();

    await page
      .getByRole("button", { name: "Add to demo bag", exact: true })
      .click();

    await expect(page.locator("#bag-count")).toHaveText("2");
    await expect(page.locator("#bag-total")).toHaveText("$56.00");

    await page
      .getByRole("button", { name: "Empty demo bag", exact: true })
      .click();

    await expect(page.locator("#bag-count")).toHaveText("0");
    await expect(page.locator("#bag-total")).toHaveText("$0.00");

    await page.reload();

    await expect(page.locator("#bag-count")).toHaveText("0");
  });

  test(`quantity: product and bag totals calculate correctly ${route}`, async ({
    page,
  }) => {
    await page.goto(route);

    await page.locator('input[name="size"][value="M"]').check();

    await page.locator("#quantity").fill("1");
    await expect(page.locator("#product-total")).toHaveText("$28.00");

    await page.locator("#quantity").fill("2");
    await expect(page.locator("#product-total")).toHaveText("$56.00");

    await page.locator("#quantity").fill("3");
    await expect(page.locator("#product-total")).toHaveText("$84.00");

    await page
      .getByRole("button", { name: "Add to demo bag", exact: true })
      .click();

    await expect(page.locator("#bag-count")).toHaveText("3");
    await expect(page.locator("#bag-total")).toHaveText("$84.00");

    await page.reload();

    await expect(page.locator("#bag-count")).toHaveText("3");
    await expect(page.locator("#bag-total")).toHaveText("$84.00");
  });

  test(`negative: invalid quantities are rejected ${route}`, async ({
    page,
  }) => {
    await page.goto(route);

    await page.locator('input[name="size"][value="M"]').check();

    for (const quantity of ["0", "-1", "1.5", "100", ""]) {
      await page.locator("#quantity").fill(quantity);

      await page
        .getByRole("button", { name: "Add to demo bag", exact: true })
        .click();

      await expect(page.locator("#quantity-error")).toBeVisible();
      await expect(page.locator("#bag-count")).toHaveText("0");
      await expect(page.locator("#bag-total")).toHaveText("$0.00");
    }

    // Confirm that a valid quantity works afterward.
    await page.locator("#quantity").fill("2");

    await page
      .getByRole("button", { name: "Add to demo bag", exact: true })
      .click();

    await expect(page.locator("#quantity-error")).toBeHidden();
    await expect(page.locator("#bag-count")).toHaveText("2");
    await expect(page.locator("#bag-total")).toHaveText("$56.00");
  });

  test(`keyboard: skip link, size, quantity and purchase controls ${route}`, async ({
    page,
  }) => {
    await page.goto(route);

    await page.keyboard.press("Tab");

    const skip = page.getByRole("link", { name: /skip/i });

    await expect(skip).toBeFocused();

    await page.keyboard.press("Enter");

    await expect(page).toHaveURL(/#main$/);

    // Select a size using keyboard controls.
    await page.locator('input[name="size"][value="S"]').focus();

    await page.keyboard.press("Space");
    await page.keyboard.press("ArrowRight");

    await expect(page.locator('input[name="size"][value="M"]')).toBeChecked();

    // Quantity is now the next keyboard-accessible control.
    await page.keyboard.press("Tab");

    await expect(page.locator("#quantity")).toBeFocused();

    await page.keyboard.press("ArrowUp");

    await expect(page.locator("#quantity")).toHaveValue("2");
    await expect(page.locator("#product-total")).toHaveText("$56.00");

    // Continue to the purchase button.
    await page.keyboard.press("Tab");

    await expect(
      page.getByRole("button", {
        name: "Add to demo bag",
        exact: true,
      }),
    ).toBeFocused();

    await page.keyboard.press("Enter");

    await expect(page.locator("#bag-count")).toHaveText("2");
    await expect(page.locator("#bag-total")).toHaveText("$56.00");
  });

  test(`checkout: order reference and total persist ${route}`, async ({
    page,
  }) => {
    await page.goto(route);

    await page.locator('input[name="size"][value="M"]').check();
    await page.locator("#quantity").fill("2");

    await page
      .getByRole("button", { name: "Add to demo bag", exact: true })
      .click();

    await expect(page.locator("#bag-total")).toHaveText("$56.00");

    await page.locator("#checkout-link").click();

    await expect(page).toHaveURL(/checkout\.html$/);
    await expect(page.locator("#checkout-total")).toHaveText("$56.00");

    // Use fictional customer information only.
    await page.locator("#customer-name").fill("Demo Customer");
    await page.locator("#customer-email").fill("demo@example.com");
    await page.locator("#customer-address").fill("123 Demo Street");
    await page.locator("#customer-city").fill("Demo City");
    await page.locator("#customer-state").fill("NJ");
    await page.locator("#customer-zip").fill("00000");
    await page.locator("#demo-confirmation").check();

    await page.locator("#place-order").click();

    await expect(page.locator("#checkout-status")).toContainText(
      "Demo order placed",
    );

    await expect(page.locator("#checkout-status")).toContainText("$56.00");

    const confirmation = await page.locator("#checkout-status").textContent();

    const reference = confirmation.match(/UB-[a-zA-Z0-9-]+/)?.[0];

    expect(reference).toBeTruthy();

    // Verify that checkout empties the bag.
    await expect(page.locator("#bag-count")).toHaveText("0");

    // Verify order history.
    await page.goto("/orders.html");

    await expect(page.locator("#order-history")).toContainText(reference);

    await expect(page.locator("#order-history")).toContainText("$56.00");

    await expect(page.locator("#order-history")).toContainText("Size M");

    await expect(page.locator("#order-history")).toContainText("Quantity 2");

    // Reload and confirm the same order is preserved.
    await page.reload();

    await expect(page.locator("#order-history")).toContainText(reference);

    await expect(page.locator("#order-history")).toContainText("$56.00");

    // Confirm fictional customer information was not saved.
    const saved = await page.evaluate(() =>
      localStorage.getItem("unbound-demo-v1"),
    );

    expect(saved).not.toContain("Demo Customer");
    expect(saved).not.toContain("demo@example.com");
    expect(saved).not.toContain("123 Demo Street");
  });
}

// Verify that both layouts share the same demo bag.
test("Layout A and Layout B share persistent bag data", async ({ page }) => {
  await page.goto("/");

  await page.locator('input[name="size"][value="M"]').check();
  await page.locator("#quantity").fill("2");

  await page
    .getByRole("button", { name: "Add to demo bag", exact: true })
    .click();

  await expect(page.locator("#bag-count")).toHaveText("2");

  await page.goto("/layout-b.html");

  await expect(page.locator("#bag-count")).toHaveText("2");
  await expect(page.locator("#bag-total")).toHaveText("$56.00");

  await page.locator('input[name="size"][value="L"]').check();
  await page.locator("#quantity").fill("1");

  await page
    .getByRole("button", { name: "Add to demo bag", exact: true })
    .click();

  await page.goto("/");

  await expect(page.locator("#bag-count")).toHaveText("3");
  await expect(page.locator("#bag-total")).toHaveText("$84.00");
});

// Prevent checkout when the bag is empty.
test("negative: checkout cannot submit an empty bag", async ({ page }) => {
  await page.goto("/checkout.html");

  await expect(page.locator("#checkout-total")).toHaveText("$0.00");
  await expect(page.locator("#place-order")).toBeDisabled();
});

// Preserve the original integrity and accessibility checks.
// Include all new storefront and purchasing pages.
for (const route of [
  "/",
  "/layout-b.html",
  "/checkout.html",
  "/orders.html",
  "/styleguide.html",
  "/studio.html",
]) {
  test(`page integrity and automated accessibility: ${route}`, async ({
    page,
  }) => {
    const failures = [];

    page.on("pageerror", (error) => failures.push(error.message));

    page.on("response", (response) => {
      if (
        response.url().startsWith("http://127.0.0.1:5174") &&
        response.status() >= 400
      ) {
        failures.push(`${response.status()} ${response.url()}`);
      }
    });

    await page.goto(route);

    await expect(page.getByRole("main")).toBeVisible();

    const brokenImages = await page
      .locator("img")
      .evaluateAll((images) =>
        images
          .filter((image) => !image.complete || image.naturalWidth === 0)
          .map((image) => image.src),
      );

    expect(brokenImages).toEqual([]);

    const links = await page
      .locator("a[href]")
      .evaluateAll((anchors) =>
        anchors.map((anchor) => anchor.getAttribute("href")),
      );

    for (const href of links) {
      if (href.startsWith("#")) {
        expect(
          await page.locator(`[id="${href.slice(1)}"]`).count(),
          href,
        ).toBeGreaterThan(0);
      } else if (!/^(https?:|mailto:)/.test(href)) {
        const response = await page.request.get(new URL(href, page.url()).href);

        expect(response.ok(), href).toBeTruthy();
      }
    }

    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();

    expect(results.violations).toEqual([]);
    expect(failures).toEqual([]);
  });

  test(`narrow screen: readable page without horizontal overflow ${route}`, async ({
    page,
  }) => {
    await page.setViewportSize({
      width: 375,
      height: 812,
    });

    await page.goto(route);

    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBeTruthy();

    await expect(page.getByRole("main")).toBeVisible();
  });
}
