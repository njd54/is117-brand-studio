"use strict";

(() => {
  const PRICE = 2800; // Price in cents ($28.00)
  const sizes = ["S", "M", "L", "XL"];
  const key = "unbound-demo-v1";

  const $ = (id) => document.getElementById(id);

  const money = (cents) =>
    (cents / 100).toLocaleString("en-US", {
      style: "currency",
      currency: "USD",
    });

  const validQuantity = (n) => Number.isInteger(n) && n >= 1 && n <= 99;

  let state = {
    bag: [],
    orders: [],
  };

  let storageError = false;

  // Load saved bag and order history
  try {
    const saved = JSON.parse(localStorage.getItem(key) || "null");

    if (saved && Array.isArray(saved.bag) && Array.isArray(saved.orders)) {
      state = saved;

      state.bag = state.bag.filter(
        (item) => sizes.includes(item.size) && validQuantity(item.quantity),
      );
    }
  } catch {
    storageError = true;
  }

  // Save data to browser storage
  const save = (next) => {
    try {
      localStorage.setItem(key, JSON.stringify(next));
      state = next;
      storageError = false;
      return true;
    } catch {
      storageError = true;
      return false;
    }
  };

  // Calculate bag quantity and total
  const count = () => state.bag.reduce((sum, item) => sum + item.quantity, 0);

  const total = () => count() * PRICE;

  const setText = (id, value) => {
    if ($(id)) {
      $(id).textContent = value;
    }
  };

  const message = (value) => setText("bag-status", value);

  const storageMessage =
    "Browser storage is unavailable. Enable local storage and try again.";

  // Display bag items
  const renderItems = (id) => {
    const list = $(id);

    if (!list) return;

    list.replaceChildren();

    state.bag.forEach(({ size, quantity }) => {
      const li = document.createElement("li");

      li.textContent =
        `White T-shirt · Size ${size} · ` +
        `Quantity ${quantity} · ${money(quantity * PRICE)}`;

      list.append(li);
    });
  };

  // Update bag and checkout information
  const renderBag = () => {
    setText("bag-count", String(count()));
    setText("bag-total", money(total()));
    setText("checkout-total", money(total()));

    renderItems("bag-items");
    renderItems("checkout-items");

    if ($("clear-bag")) {
      $("clear-bag").disabled = !count();
    }

    if ($("place-order")) {
      $("place-order").disabled = !count();
    }

    if ($("checkout-link")) {
      $("checkout-link").setAttribute("aria-disabled", String(!count()));
    }
  };

  // Product selection and validation
  const form = $("product-form");

  if (form) {
    const quantity = $("quantity");
    const sizeError = $("size-error");
    const quantityError = $("quantity-error");

    const radios = [...form.querySelectorAll('input[name="size"]')];

    const updateTotal = () => {
      setText(
        "product-total",
        validQuantity(quantity.valueAsNumber)
          ? money(quantity.valueAsNumber * PRICE)
          : "—",
      );
    };

    // Update price when quantity changes
    quantity.addEventListener("input", () => {
      updateTotal();

      if (validQuantity(quantity.valueAsNumber)) {
        quantityError.hidden = true;
        quantity.removeAttribute("aria-invalid");
      }
    });

    // Clear size validation errors
    radios.forEach((radio) => {
      radio.addEventListener("change", () => {
        sizeError.hidden = true;

        radios.forEach((input) => {
          input.removeAttribute("aria-invalid");
        });
      });
    });

    // Add product to demo bag
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const selected = radios.find((radio) => radio.checked);

      const n = quantity.valueAsNumber;

      const sizeOK = selected && sizes.includes(selected.value);

      const quantityOK = validQuantity(n);

      sizeError.hidden = Boolean(sizeOK);
      quantityError.hidden = quantityOK;

      radios.forEach((input) => {
        if (sizeOK) {
          input.removeAttribute("aria-invalid");
        } else {
          input.setAttribute("aria-invalid", "true");
        }
      });

      if (quantityOK) {
        quantity.removeAttribute("aria-invalid");
      } else {
        quantity.setAttribute("aria-invalid", "true");
      }

      if (!sizeOK || !quantityOK) {
        (!sizeOK ? radios[0] : quantity).focus();
        return;
      }

      const bag = state.bag.map((item) => ({
        ...item,
      }));

      const existing = bag.find((item) => item.size === selected.value);

      if (existing && existing.quantity + n > 99) {
        message("Maximum 99 shirts per size in the demo bag.");
        return;
      }

      if (existing) {
        existing.quantity += n;
      } else {
        bag.push({
          size: selected.value,
          quantity: n,
        });
      }

      if (!save({ ...state, bag })) {
        message(storageMessage);
        return;
      }

      renderBag();

      message(
        `Added ${n} white T-shirt(s) in size ` +
          `${selected.value}. Bag total: ${money(total())}.`,
      );
    });

    updateTotal();
  }

  // Empty the demo bag
  $("clear-bag")?.addEventListener("click", () => {
    if (!save({ ...state, bag: [] })) {
      message(storageMessage);
      return;
    }

    renderBag();

    message("Your demo bag is empty.");

    form?.querySelector('input[name="size"]:checked')?.focus();
  });

  // Prevent checkout with an empty bag
  $("checkout-link")?.addEventListener("click", (event) => {
    if (!count()) {
      event.preventDefault();
      message("Add a shirt before checkout.");
    }
  });

  // Demo checkout
  const checkout = $("checkout-form");

  checkout?.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!checkout.reportValidity()) {
      return;
    }

    if (!count()) {
      setText("checkout-status", "Your demo bag is empty.");
      return;
    }

    // Generate a unique order reference
    const reference = `UB-${
      crypto.randomUUID
        ? crypto.randomUUID()
        : Date.now().toString(36) + "-" + Math.random().toString(36).slice(2)
    }`;

    const order = {
      reference,
      date: new Date().toISOString(),
      items: state.bag.map((item) => ({
        ...item,
      })),
      total: total(),
    };

    // Save order details without customer information
    if (
      !save({
        bag: [],
        orders: [order, ...state.orders],
      })
    ) {
      setText("checkout-status", storageMessage);
      return;
    }

    checkout.reset();

    renderBag();

    setText(
      "checkout-status",
      `Demo order placed. Reference: ${reference}. ` +
        `Total: ${money(order.total)}. No payment was taken.`,
    );
  });

  // Display persistent order history
  const history = $("order-history");

  if (history) {
    history.replaceChildren();

    if (!state.orders.length) {
      const p = document.createElement("p");

      p.textContent = storageError ? storageMessage : "No demo orders yet.";

      history.append(p);
    }

    state.orders.forEach((order) => {
      const article = document.createElement("article");

      const heading = document.createElement("h3");

      heading.textContent = `Order ${order.reference}`;

      const details = document.createElement("p");

      details.textContent =
        `${new Date(order.date).toLocaleString()} · ` +
        `Total: ${money(order.total)}`;

      const list = document.createElement("ul");

      order.items.forEach((item) => {
        const li = document.createElement("li");

        li.textContent =
          `White T-shirt · Size ${item.size} · ` + `Quantity ${item.quantity}`;

        list.append(li);
      });

      article.append(heading, details, list);
      history.append(article);
    });
  }

  // Initialize page information
  renderBag();

  if (storageError) {
    message(storageMessage);
    setText("checkout-status", storageMessage);
  } else if (count()) {
    message(
      `Your demo bag has ${count()} item(s). ` + `Total: ${money(total())}.`,
    );
  }
})();
