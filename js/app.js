(() => {
const { CONFIG, CATEGORIES, PRODUCTS, localImages, getText } = window.MOMOData;
const { LANGUAGES, t, localeFor } = window.MOMOI18n;

const STORAGE = {
  cart: "momo-market-cart-v1",
  wishlist: "momo-market-wishlist-v1",
  language: "momo-market-language-v1"
};

const readStorage = (key, fallback) => {
  try { const value = JSON.parse(localStorage.getItem(key)); return value ?? fallback; }
  catch { return fallback; }
};

const state = {
  lang: localStorage.getItem(STORAGE.language) || "en",
  category: "all",
  search: "",
  sort: "featured",
  minPrice: "",
  maxPrice: "",
  onlyAvailable: false,
  cart: readStorage(STORAGE.cart, []),
  wishlist: readStorage(STORAGE.wishlist, []),
  promo: "",
  view: "grid",
  selectedProduct: null,
  selectedSize: "",
  selectedColor: "",
  selectedQty: 1
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const overlayRoot = $("#overlayRoot");
const productGrid = $("#productGrid");
const currencyFormatter = () => new Intl.NumberFormat(localeFor(state.lang), { style: "currency", currency: CONFIG.currency, maximumFractionDigits: 2 });
const money = amount => currencyFormatter().format(Number(amount || 0));
const escapeHTML = value => String(value ?? "").replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
const productById = id => PRODUCTS.find(product => product.id === id);
const productName = product => getText(product.name, state.lang);
const categoryName = id => {
  const category = CATEGORIES.find(item => item.id === id);
  return category ? getText(category.names, state.lang) : id;
};
const localize = key => t(key, state.lang);
const setStorage = (key, value) => {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* Storage may be disabled. */ }
};

function renderStaticCopy() {
  document.documentElement.lang = state.lang;
  document.documentElement.dir = LANGUAGES[state.lang]?.dir || "ltr";
  document.title = state.lang === "en" ? "MOMO Market — Tiny finds, big energy" : "MOMO Market";
  $$("[data-i18n]").forEach(node => { node.textContent = localize(node.dataset.i18n); });
  $$("[data-i18n-placeholder]").forEach(node => { node.placeholder = localize(node.dataset.i18nPlaceholder); });
  $("#languageSelect").value = state.lang;
  $("#searchInput").value = state.search;
  $("#sortSelect").value = state.sort;
  renderCategories();
  renderProducts();
  updateCounts();
}

function renderCategories() {
  $("#categoryRail").innerHTML = CATEGORIES.map(category => {
    const active = state.category === category.id;
    return '<button class="category-tile' + (active ? " is-active" : "") + '" type="button" data-category="' + category.id + '" aria-pressed="' + active + '">' +
      '<span class="category-tile__icon" aria-hidden="true">' + category.icon + '</span>' +
      '<span class="category-tile__label">' + escapeHTML(getText(category.names, state.lang)) + '</span></button>';
  }).join("");
}

function matchingProducts() {
  let list = PRODUCTS.filter(product => {
    const haystack = [
      productName(product),
      getText(product.description, state.lang),
      product.category,
      categoryName(product.category),
      ...(product.options || [])
    ].join(" ").toLocaleLowerCase(localeFor(state.lang));
    const searchMatch = !state.search || haystack.includes(state.search.toLocaleLowerCase(localeFor(state.lang)));
    const categoryMatch = state.category === "all" || product.category === state.category;
    const minMatch = state.minPrice === "" || product.price >= Number(state.minPrice);
    const maxMatch = state.maxPrice === "" || product.price <= Number(state.maxPrice);
    const availableMatch = !state.onlyAvailable || product.stock > 0;
    return searchMatch && categoryMatch && minMatch && maxMatch && availableMatch;
  });
  if (state.sort === "price-asc") list.sort((a, b) => a.price - b.price);
  else if (state.sort === "price-desc") list.sort((a, b) => b.price - a.price);
  else if (state.sort === "newest") list.sort((a, b) => b.newest - a.newest);
  else list.sort((a, b) => Number(b.featured) - Number(a.featured) || b.rating - a.rating);
  return list;
}

function renderProducts() {
  const products = matchingProducts();
  $("#resultCount").textContent = products.length + " " + localize("finds");
  $("#emptyState").hidden = products.length !== 0;
  productGrid.hidden = products.length === 0;
  productGrid.classList.toggle("is-compact", state.view === "compact");
  productGrid.innerHTML = products.map((product, index) => {
    const images = localImages(product);
    const wished = state.wishlist.includes(product.id);
    const badgeClass = ["Bestseller", "Popular", "Trending"].includes(product.badge) ? "product-badge--dark" : ["New", "Deal"].includes(product.badge) ? "product-badge--yellow" : "";
    const badge = product.badge ? '<span class="product-badge ' + badgeClass + '">' + escapeHTML(product.badge) + '</span>' : "";
    const back = images.back;
    return '<article class="product-card" style="--stagger:' + Math.min(index * 35, 280) + 'ms">' +
      '<div class="product-card__media" data-open-product="' + product.id + '">' +
        '<img class="product-card__image-front" src="' + images.front + '" data-fallback="' + product.image + '" alt="' + escapeHTML(productName(product)) + '" loading="lazy">' +
        '<img class="product-card__image-back" src="' + back + '" data-fallback="' + product.image + '" alt="" loading="lazy">' +
        badge +
        '<button class="product-heart' + (wished ? " is-active" : "") + '" type="button" data-wishlist="' + product.id + '" aria-label="' + (wished ? "Remove from wishlist" : "Add to wishlist") + '" aria-pressed="' + wished + '">' +
          '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 8.8c0 5.1-8.8 10.2-8.8 10.2S3.2 13.9 3.2 8.8A4.7 4.7 0 0 1 12 6.2a4.7 4.7 0 0 1 8.8 2.6Z"></path></svg>' +
        '</button>' +
        '<button class="quick-view" type="button" data-open-product="' + product.id + '">' + localize("quickView") + '</button>' +
      '</div>' +
      '<div class="product-card__info">' +
        '<div class="product-card__category">' + escapeHTML(categoryName(product.category)) + '</div>' +
        '<button class="product-card__name" type="button" data-open-product="' + product.id + '">' + escapeHTML(productName(product)) + '</button>' +
        '<div class="product-card__bottom"><span class="product-price">' + money(product.price) + (product.compareAtPrice ? '<del>' + money(product.compareAtPrice) + '</del>' : '') + '</span>' +
        '<span class="product-rating"><span>★</span> ' + product.rating.toFixed(1) + '</span></div>' +
        '<div class="product-card__swatches">' + product.colors.slice(0, 4).map(color => '<span class="swatch-dot" style="background:' + color + '"></span>').join("") + '</div>' +
      '</div></article>';
  }).join("");
  renderActiveFilters();
  updateCounts();
  attachImageFallbacks(productGrid);
}

function renderActiveFilters() {
  const chips = [];
  if (state.category !== "all") chips.push({ label: categoryName(state.category), action: "category" });
  if (state.minPrice !== "") chips.push({ label: "≥ " + money(state.minPrice), action: "min" });
  if (state.maxPrice !== "") chips.push({ label: "≤ " + money(state.maxPrice), action: "max" });
  if (state.onlyAvailable) chips.push({ label: localize("onlyAvailable"), action: "stock" });
  $("#activeFilters").innerHTML = chips.map(chip =>
    '<span class="filter-chip">' + escapeHTML(chip.label) + '<button type="button" data-remove-filter="' + chip.action + '" aria-label="Remove filter">×</button></span>'
  ).join("") + (chips.length ? '<button class="clear-chip" type="button" data-clear-filters>' + localize("clearFilters") + '</button>' : "");
  const count = chips.length;
  $("#filterCount").hidden = !count;
  $("#filterCount").textContent = count;
}

function popCount(node) {
  if (!node) return;
  node.classList.remove("is-pop");
  void node.offsetWidth;
  node.classList.add("is-pop");
  node.addEventListener("animationend", () => node.classList.remove("is-pop"), { once: true });
}

function updateCounts() {
  $("#wishlistCount").textContent = state.wishlist.length;
  $("#cartCount").textContent = state.cart.reduce((sum, item) => sum + item.qty, 0);
  setStorage(STORAGE.cart, state.cart);
  setStorage(STORAGE.wishlist, state.wishlist);
}

function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = '<span class="toast__mark">✳</span><span>' + escapeHTML(message) + '</span>';
  $("#toastRegion").append(toast);
  window.setTimeout(() => toast.remove(), 2500);
}

function toggleWishlist(id) {
  if (state.wishlist.includes(id)) {
    state.wishlist = state.wishlist.filter(item => item !== id);
    showToast(localize("removedItem"));
  } else {
    state.wishlist = [...state.wishlist, id];
    showToast(localize("savedItem"));
  }
  updateCounts();
  popCount($("#wishlistCount"));
  renderProducts();
  if ($(".drawer[data-drawer='wishlist']")) renderDrawer("wishlist");
  if (state.selectedProduct === id && $(".product-modal")) renderProductModal(id);
}

function addToCart(id, qty = 1, size = "", color = "") {
  const product = productById(id);
  if (!product || product.stock < 1) return;
  const key = id + "|" + size + "|" + color;
  const existing = state.cart.find(item => item.key === key);
  if (existing) existing.qty = Math.min(existing.qty + qty, product.stock);
  else state.cart.push({ key, id, qty: Math.min(qty, product.stock), size, color });
  updateCounts();
  popCount($("#cartCount"));
  showToast(localize("addedToBag"));
  renderProducts();
}

function cartTotals() {
  const subtotal = state.cart.reduce((sum, item) => sum + (productById(item.id)?.price || 0) * item.qty, 0);
  const promo = CONFIG.promoCodes[state.promo];
  const discount = promo?.type === "percent" ? subtotal * promo.value / 100 : 0;
  const shipping = promo?.type === "shipping" || subtotal >= CONFIG.freeShippingThreshold || subtotal === 0 ? 0 : CONFIG.shippingFee;
  return { subtotal, discount, shipping, total: Math.max(0, subtotal - discount + shipping) };
}

function openOverlay(html, className = "overlay-backdrop") {
  closeOverlay(false);
  document.body.classList.add("is-locked");
  overlayRoot.innerHTML = '<div class="' + className + '" data-backdrop>' + html + '</div>';
  attachImageFallbacks(overlayRoot);
  const focusable = $('button, input, select, a[href]', overlayRoot);
  focusable?.focus({ preventScroll: true });
}

function closeOverlay(restoreFocus = true) {
  if (!overlayRoot.innerHTML) return;
  overlayRoot.innerHTML = "";
  document.body.classList.remove("is-locked");
  if (restoreFocus) $("#searchInput")?.focus({ preventScroll: true });
}

function drawerHeader(title) {
  return '<div class="drawer__header"><h2 class="drawer__title">' + escapeHTML(title) + '</h2><button class="close-button" type="button" data-close aria-label="' + localize("close") + '">×</button></div>';
}

function renderDrawer(type) {
  const isCart = type === "cart";
  const title = localize(isCart ? "bag" : "wishlist");
  const entries = isCart
    ? state.cart.map(item => ({ product: productById(item.id), item }))
    : state.wishlist.map(id => ({ product: productById(id), item: null }));
  const validEntries = entries.filter(entry => entry.product);
  let body = "";
  if (!validEntries.length) {
    body = '<div class="drawer-empty"><div class="drawer-empty__icon">' + (isCart ? "✳" : "♡") + '</div><h3>' + localize(isCart ? "emptyBag" : "emptyWishlist") + '</h3><p>' + localize(isCart ? "emptyBagBody" : "emptyWishlistBody") + '</p><button class="button button--dark" type="button" data-close>' + localize("startShopping") + '</button></div>';
  } else {
    body = validEntries.map(({ product, item }) => {
      const qty = item?.qty || 1;
      const meta = item ? [item.color, item.size].filter(Boolean).join(" · ") : "";
      return '<div class="drawer-product"><img src="' + localImages(product).front + '" data-fallback="' + product.image + '" alt="' + escapeHTML(productName(product)) + '">' +
        '<div><div class="drawer-product__name">' + escapeHTML(productName(product)) + '</div><div class="drawer-product__meta">' + escapeHTML(meta || categoryName(product.category)) + '</div>' +
        '<div class="drawer-product__price">' + money(product.price * qty) + '</div>' +
        (isCart ? '<div class="quantity-control"><button type="button" data-qty="' + item.key + '" data-delta="-1" aria-label="Decrease quantity">−</button><span>' + qty + '</span><button type="button" data-qty="' + item.key + '" data-delta="1" aria-label="Increase quantity">+</button></div>' : '<button class="remove-link" type="button" data-remove-wish="' + product.id + '">' + localize("remove") + '</button>') +
        '</div>' + (isCart ? '<button class="remove-link" type="button" data-remove-cart="' + item.key + '">' + localize("remove") + '</button>' : '<button class="button button--light" type="button" data-wish-to-cart="' + product.id + '">' + localize("addToBag") + '</button>') +
      '</div>';
    }).join("");
    if (isCart) {
      const totals = cartTotals();
      const progress = Math.min(100, totals.subtotal / CONFIG.freeShippingThreshold * 100);
      const remaining = Math.max(0, CONFIG.freeShippingThreshold - totals.subtotal);
      body += '<div class="shipping-progress">' + (remaining > 0 && state.promo !== "FREESHIP" ? localize("freeShipMore").replace("{amount}", money(remaining)) : localize("freeShipUnlocked")) +
        '<div class="shipping-progress__bar"><span style="width:' + progress + '%"></span></div></div>' +
        '<div class="promo-entry"><input id="promoInput" type="text" value="' + escapeHTML(state.promo) + '" placeholder="' + localize("promoPlaceholder") + '" aria-label="' + localize("promoPlaceholder") + '"><button type="button" id="applyPromo">' + localize("apply") + '</button></div>' +
        '<p class="promo-message" id="promoMessage"></p>' +
        '<div class="drawer-summary"><div class="drawer-summary__line"><span>' + localize("subtotal") + '</span><strong>' + money(totals.subtotal) + '</strong></div>' +
        (totals.discount ? '<div class="drawer-summary__line"><span>DEMO10</span><strong>−' + money(totals.discount) + '</strong></div>' : '') +
        '<div class="drawer-summary__line"><span>' + localize("shipping") + '</span><strong>' + (totals.shipping ? money(totals.shipping) : localize("free")) + '</strong></div>' +
        '<div class="drawer-summary__line drawer-summary__total"><span>' + localize("total") + '</span><strong>' + money(totals.total) + '</strong></div></div>' +
        '<button class="button button--orange drawer-checkout" type="button" id="checkoutButton">' + localize("checkout") + ' <span>↗</span></button>' +
        '<p class="demo-small">' + localize("demoPayment") + '</p>';
    }
  }
  const action = isCart ? "cart" : "wishlist";
  openOverlay('<aside class="drawer" data-drawer="' + action + '" role="dialog" aria-modal="true" aria-label="' + escapeHTML(title) + '">' + drawerHeader(title) + '<div class="drawer__body">' + body + '</div></aside>');
}

function renderProductModal(id) {
  const product = productById(id);
  if (!product) return;
  const isDifferentProduct = state.selectedProduct !== id;
  state.selectedProduct = id;
  if (isDifferentProduct) {
    state.selectedSize = product.sizes[0] || "";
    state.selectedColor = product.options[0] || "";
    state.selectedQty = 1;
  }
  const images = localImages(product);
  const isWished = state.wishlist.includes(id);
  const gallery = [
    { path: images.detail, label: "Detail" },
    { path: images.front, label: "Front" },
    { path: images.back, label: "Back" }
  ];
  const thumbs = gallery.map((image, index) => '<button type="button" class="gallery-thumb' + (index === 0 ? " is-active" : "") + '" data-gallery="' + image.path + '" data-fallback="' + product.image + '" aria-label="' + image.label + ' view"><img src="' + image.path + '" data-fallback="' + product.image + '" alt=""></button>').join("");
  const sizeOptions = product.sizes.map(option => '<button type="button" class="option-chip' + (state.selectedSize === option ? " is-selected" : "") + '" data-select-size="' + escapeHTML(option) + '">' + escapeHTML(option) + '</button>').join("");
  const colorOptions = product.options.map((option, index) => '<button type="button" class="option-chip' + (state.selectedColor === option ? " is-selected" : "") + '" data-select-color="' + escapeHTML(option) + '">' + escapeHTML(option) + '</button>').join("");
  const badge = product.badge ? '<span class="modal-category">' + escapeHTML(product.badge) + ' · ' : '<span class="modal-category">';
  const html = '<section class="product-modal" role="dialog" aria-modal="true" aria-label="' + escapeHTML(productName(product)) + '">' +
    '<div class="product-modal__gallery"><img class="product-modal__hero" id="modalHeroImage" src="' + images.detail + '" data-fallback="' + product.image + '" alt="' + escapeHTML(productName(product)) + '">' +
    '<div class="gallery-thumbs">' + thumbs + '</div></div>' +
    '<div class="product-modal__content"><button class="close-button" type="button" data-close aria-label="' + localize("close") + '">×</button>' +
    badge + escapeHTML(categoryName(product.category)) + '</span><h2 class="modal-title">' + escapeHTML(productName(product)) + '</h2>' +
    '<div class="modal-price">' + money(product.price) + (product.compareAtPrice ? '<del>' + money(product.compareAtPrice) + '</del>' : '') + '</div>' +
    '<p class="modal-description">' + escapeHTML(getText(product.description, state.lang)) + '</p>' +
    '<span class="option-label">' + localize("size") + '</span><div class="option-list">' + sizeOptions + '</div>' +
    '<span class="option-label">' + localize("color") + '</span><div class="option-list">' + colorOptions + '</div>' +
    '<span class="option-label">' + localize("quantity") + '</span><div class="quantity-control modal-quantity"><button type="button" data-modal-qty="-1" aria-label="Decrease quantity">−</button><span id="modalQty">' + state.selectedQty + '</span><button type="button" data-modal-qty="1" aria-label="Increase quantity">+</button></div>' +
    '<div class="modal-actions"><button class="button button--orange" type="button" id="modalAddToBag">' + localize("addToBag") + ' <span>↗</span></button><button class="modal-wish" type="button" id="modalWishlist" aria-label="' + localize("wishlist") + '">' + (isWished ? "♥" : "♡") + '</button></div>' +
    '<div class="modal-details">★ ' + product.rating.toFixed(1) + ' · ' + product.reviews + ' reviews<br>' + localize("details") + '<br>' + localize("materials") + '</div></div></section>';
  openOverlay(html, "modal-backdrop");
}

function openFilters() {
  const categoryChecks = CATEGORIES.filter(category => category.id !== "all").map(category =>
    '<label class="filter-check"><input type="radio" name="filterCategory" value="' + category.id + '"' + (state.category === category.id ? " checked" : "") + '> ' + escapeHTML(getText(category.names, state.lang)) + '</label>'
  ).join("");
  openOverlay('<aside class="filter-drawer" role="dialog" aria-modal="true" aria-label="' + localize("filters") + '">' +
    drawerHeader(localize("filters")) +
    '<div class="filter-group"><h3>' + localize("category") + '</h3><div class="filter-categories">' + categoryChecks + '</div></div>' +
    '<div class="filter-group"><h3>' + localize("priceRange") + '</h3><div class="price-field"><input id="minPriceInput" type="number" min="0" placeholder="' + localize("minPrice") + '" value="' + escapeHTML(state.minPrice) + '"><span>—</span><input id="maxPriceInput" type="number" min="0" placeholder="' + localize("maxPrice") + '" value="' + escapeHTML(state.maxPrice) + '"></div></div>' +
    '<div class="filter-group"><label class="filter-check"><input id="onlyAvailableInput" type="checkbox"' + (state.onlyAvailable ? " checked" : "") + '> ' + localize("onlyAvailable") + '</label></div>' +
    '<div class="filter-footer"><button class="button button--light" type="button" id="resetFilters">' + localize("reset") + '</button><button class="button button--orange" type="button" id="applyFilters">' + localize("showResults") + '</button></div></aside>');
}

function formatCardNumber(value) {
  return value.replace(/\D/g, "").slice(0, 16).replace(/(\d{4})(?=\d)/g, "$1 ").trim();
}
function luhnValid(number) {
  const digits = number.replace(/\D/g, "");
  if (digits.length < 13 || digits.length > 19) return false;
  let sum = 0, double = false;
  for (let i = digits.length - 1; i >= 0; i--) {
    let digit = Number(digits[i]);
    if (double) { digit *= 2; if (digit > 9) digit -= 9; }
    sum += digit;
    double = !double;
  }
  return sum % 10 === 0;
}
function expiryValid(value) {
  const match = /^(0[1-9]|1[0-2])\/(\d{2})$/.exec(value);
  if (!match) return false;
  const month = Number(match[1]);
  const year = 2000 + Number(match[2]);
  const now = new Date();
  return year > now.getFullYear() || (year === now.getFullYear() && month >= now.getMonth() + 1);
}

class FakePaymentProvider {
  async createPaymentIntent(order) {
    return { id: "demo_" + Math.random().toString(36).slice(2, 10), amount: order.total, status: "requires_confirmation" };
  }
  async confirmPayment(intent, cardDetails) {
    await new Promise(resolve => window.setTimeout(resolve, 1500));
    const digits = cardDetails.number.replace(/\D/g, "");
    if (digits === "4000000000000002") return { ok: false, reason: "declined" };
    return { ok: true, paymentId: "sim_" + intent.id };
  }
}
// Stripe-ready seam: replace FakePaymentProvider with a server-backed provider that
// creates PaymentIntents and uses Stripe Payment Element. Never put secret keys here.
const paymentProvider = new FakePaymentProvider();

function openCheckout() {
  const totals = cartTotals();
  if (!state.cart.length) return;
  const html = '<section class="checkout-modal" role="dialog" aria-modal="true" aria-label="' + localize("checkoutTitle") + '">' +
    '<button class="close-button" type="button" data-close aria-label="' + localize("close") + '" style="float:right">×</button>' +
    '<h2>' + localize("checkoutTitle") + '</h2><p class="checkout-intro">' + localize("checkoutIntro") + '</p>' +
    '<div class="demo-badge">● ' + localize("demoPayment") + '</div>' +
    '<form class="checkout-form" id="checkoutForm" novalidate>' +
      '<div class="form-field form-field--full"><label for="checkoutName">' + localize("fullName") + '</label><input id="checkoutName" name="name" autocomplete="name" required></div>' +
      '<div class="form-field form-field--full"><label for="checkoutEmail">' + localize("email") + '</label><input id="checkoutEmail" name="email" type="email" autocomplete="email" required></div>' +
      '<div class="form-field form-field--full"><label for="checkoutAddress">' + localize("address") + '</label><input id="checkoutAddress" name="address" autocomplete="street-address" required></div>' +
      '<div class="form-field form-field--full"><label for="checkoutCity">' + localize("city") + '</label><input id="checkoutCity" name="city" autocomplete="address-level2" required></div>' +
      '<div class="card-preview"><div class="card-preview__top"><span>MOMO MARKET</span><span>DEMO</span></div><div class="card-preview__number" id="cardPreviewNumber">•••• •••• •••• ••••</div><div class="card-preview__bottom"><span id="cardPreviewName">YOUR NAME</span><span id="cardPreviewExpiry">MM/YY</span></div></div>' +
      '<div class="form-field form-field--full demo-card-tools"><button class="demo-card-link" type="button" id="useDemoCard">' + localize("useDemoCard") + '</button><span>' + localize("demoCardHint") + '</span></div>' +
      '<div class="form-field form-field--full"><label for="cardNumberInput">' + localize("cardNumber") + '</label><input id="cardNumberInput" name="card" inputmode="numeric" autocomplete="cc-number" placeholder="' + localize("demoCardHint") + '" maxlength="19" required></div>' +
      '<div class="form-field"><label for="cardExpiryInput">' + localize("expiry") + '</label><input id="cardExpiryInput" name="expiry" inputmode="numeric" autocomplete="cc-exp" placeholder="MM/YY" maxlength="5" required></div>' +
      '<div class="form-field"><label for="cardCvcInput">' + localize("cvc") + '</label><input id="cardCvcInput" name="cvc" inputmode="numeric" autocomplete="cc-csc" placeholder="123" maxlength="4" required></div>' +
      '<div class="form-field form-field--full"><label for="cardNameInput">' + localize("cardName") + '</label><input id="cardNameInput" name="cardName" autocomplete="cc-name" required></div>' +
      '<p class="form-error" id="checkoutError" role="alert"></p>' +
      '<div class="checkout-actions"><button class="button button--light" type="button" data-close>' + localize("cancel") + '</button><button class="button button--orange" type="submit">' + localize("placeOrder") + ' · ' + money(totals.total) + '</button></div>' +
    '</form></section>';
  openOverlay(html, "modal-backdrop");
}

function renderCheckoutSuccess(orderNumber, totalAmount) {
  const html = '<section class="checkout-modal checkout-success" role="dialog" aria-modal="true">' +
    '<div class="checkout-success__icon">✓</div><h2>' + localize("orderSuccess") + '</h2>' +
    '<p>' + localize("orderNumber") + '<br><strong>' + orderNumber + '</strong></p>' +
    '<p>' + localize("orderBody") + '</p><p><strong>' + localize("total") + ': ' + money(totalAmount) + '</strong></p>' +
    '<button class="button button--dark" type="button" id="successContinue">' + localize("continueShopping") + ' ↗</button></section>';
  openOverlay(html, "modal-backdrop");
}

function handleCheckoutSubmit(form) {
  const values = Object.fromEntries(new FormData(form).entries());
  const error = $("#checkoutError", overlayRoot);
  const required = ["name", "email", "address", "city", "card", "expiry", "cvc", "cardName"];
  if (required.some(key => !String(values[key] || "").trim())) { error.textContent = localize("required"); return; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) { error.textContent = localize("invalidEmail"); return; }
  if (!luhnValid(values.card)) { error.textContent = localize("invalidCard"); return; }
  if (!expiryValid(values.expiry)) { error.textContent = localize("invalidExpiry"); return; }
  if (!/^\d{3,4}$/.test(values.cvc)) { error.textContent = localize("invalidCvc"); return; }
  const submit = $('button[type="submit"]', form);
  submit.disabled = true;
  submit.textContent = localize("processing");
  const order = { items: [...state.cart], ...cartTotals() };
  paymentProvider.createPaymentIntent(order)
    .then(intent => paymentProvider.confirmPayment(intent, { number: values.card, expiry: values.expiry, cvc: values.cvc }))
    .then(result => {
      if (!result.ok) { error.textContent = localize("paymentDeclined"); submit.disabled = false; submit.textContent = localize("placeOrder"); return; }
      const orderNumber = "MM-" + Math.random().toString(36).slice(2, 8).toUpperCase();
      const totalAmount = order.total;
      state.cart = [];
      state.promo = "";
      updateCounts();
      renderCheckoutSuccess(orderNumber, totalAmount);
    })
    .catch(() => { error.textContent = localize("paymentDeclined"); submit.disabled = false; });
}

function delegatedClick(event) {
  const target = event.target.closest("button, [data-open-product], [data-category], [data-gallery]");
  if (!target) return;
  if (target.matches("[data-close]")) { closeOverlay(); return; }
  if (target.matches("[data-backdrop]") && event.target === target) { closeOverlay(); return; }
  if (target.dataset.category) {
    state.category = target.dataset.category;
    renderCategories(); renderProducts(); return;
  }
  if (target.dataset.openProduct) { renderProductModal(target.dataset.openProduct); return; }
  if (target.dataset.wishlist) { event.stopPropagation(); toggleWishlist(target.dataset.wishlist); return; }
  if (target.dataset.removeWish) {
    state.wishlist = state.wishlist.filter(id => id !== target.dataset.removeWish);
    updateCounts(); renderDrawer("wishlist"); renderProducts(); return;
  }
  if (target.dataset.wishToCart) {
    addToCart(target.dataset.wishToCart);
    state.wishlist = state.wishlist.filter(id => id !== target.dataset.wishToCart);
    updateCounts(); renderDrawer("wishlist"); return;
  }
  if (target.dataset.removeCart) {
    state.cart = state.cart.filter(item => item.key !== target.dataset.removeCart);
    updateCounts(); renderDrawer("cart"); return;
  }
  if (target.dataset.qty) {
    const item = state.cart.find(entry => entry.key === target.dataset.qty);
    if (!item) return;
    const product = productById(item.id);
    item.qty = Math.min(product.stock, item.qty + Number(target.dataset.delta));
    if (item.qty <= 0) state.cart = state.cart.filter(entry => entry.key !== item.key);
    updateCounts(); renderDrawer("cart"); return;
  }
  if (target.dataset.removeFilter) {
    const key = target.dataset.removeFilter;
    if (key === "category") state.category = "all";
    if (key === "min") state.minPrice = "";
    if (key === "max") state.maxPrice = "";
    if (key === "stock") state.onlyAvailable = false;
    renderCategories(); renderProducts(); return;
  }
  if (target.hasAttribute("data-clear-filters")) {
    state.category = "all"; state.minPrice = ""; state.maxPrice = ""; state.onlyAvailable = false;
    renderCategories(); renderProducts(); return;
  }
  if (target.dataset.gallery) {
    const hero = $("#modalHeroImage");
    if (hero) { hero.src = target.dataset.gallery; hero.dataset.fallback = target.dataset.fallback; }
    $$(".gallery-thumb", overlayRoot).forEach(button => button.classList.toggle("is-active", button === target));
    return;
  }
  if (target.dataset.modalQty) {
    const product = productById(state.selectedProduct);
    state.selectedQty = Math.max(1, Math.min(product.stock, state.selectedQty + Number(target.dataset.modalQty)));
    $("#modalQty", overlayRoot).textContent = state.selectedQty;
    return;
  }
  if (target.dataset.selectSize) {
    state.selectedSize = target.dataset.selectSize;
    $$(".option-chip[data-select-size]", overlayRoot).forEach(button => button.classList.toggle("is-selected", button === target));
    return;
  }
  if (target.dataset.selectColor) {
    state.selectedColor = target.dataset.selectColor;
    $$(".option-chip[data-select-color]", overlayRoot).forEach(button => button.classList.toggle("is-selected", button === target));
    return;
  }
  if (target.id === "modalAddToBag") {
    addToCart(state.selectedProduct, state.selectedQty, state.selectedSize, state.selectedColor);
    closeOverlay();
    return;
  }
  if (target.id === "modalWishlist") { toggleWishlist(state.selectedProduct); return; }
  if (target.id === "applyFilters") {
    const checked = $('input[name="filterCategory"]:checked', overlayRoot);
    state.category = checked?.value || "all";
    state.minPrice = $("#minPriceInput", overlayRoot).value;
    state.maxPrice = $("#maxPriceInput", overlayRoot).value;
    state.onlyAvailable = $("#onlyAvailableInput", overlayRoot).checked;
    closeOverlay(); renderCategories(); renderProducts(); return;
  }
  if (target.id === "resetFilters") {
    state.category = "all"; state.minPrice = ""; state.maxPrice = ""; state.onlyAvailable = false;
    closeOverlay(); renderCategories(); renderProducts(); return;
  }
  if (target.id === "applyPromo") {
    const code = $("#promoInput", overlayRoot).value.trim().toUpperCase();
    const message = $("#promoMessage", overlayRoot);
    if (CONFIG.promoCodes[code]) { state.promo = code; message.textContent = localize("promoApplied"); }
    else { state.promo = ""; message.textContent = localize("invalidPromo"); }
    renderDrawer("cart");
    const newMessage = $("#promoMessage", overlayRoot);
    if (newMessage) newMessage.textContent = CONFIG.promoCodes[code] ? localize("promoApplied") : localize("invalidPromo");
    return;
  }
  if (target.id === "checkoutButton") { openCheckout(); return; }
  if (target.id === "successContinue") { closeOverlay(); window.scrollTo({ top: 0, behavior: "smooth" }); return; }
}

function attachImageFallbacks(root = document) {
  $$("img[data-fallback]", root).forEach(image => {
    image.addEventListener("error", () => {
      if (image.dataset.fallback && image.src !== image.dataset.fallback) {
        image.src = image.dataset.fallback;
      } else {
        image.style.visibility = "hidden";
      }
    }, { once: true });
  });
}

document.addEventListener("click", delegatedClick);
overlayRoot.addEventListener("click", event => {
  if (event.target.matches("[data-backdrop]")) closeOverlay();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeOverlay();
  if (event.key === "Tab" && overlayRoot.innerHTML) {
    const focusable = $("button:not([disabled]), input:not([disabled]), select:not([disabled]), a[href], [tabindex=\"0\"]", overlayRoot).filter(node => node.offsetParent !== null);
    if (focusable.length) {
      const first = focusable[0], last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  }
  if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
    event.preventDefault(); $("#searchInput").focus();
  }
});
$("#searchForm").addEventListener("submit", event => event.preventDefault());
$("#searchInput").addEventListener("input", event => { state.search = event.target.value.trim(); renderProducts(); });
$("#sortSelect").addEventListener("change", event => { state.sort = event.target.value; renderProducts(); });
$("#languageSelect").addEventListener("change", event => {
  state.lang = event.target.value;
  localStorage.setItem(STORAGE.language, state.lang);
  state.selectedProduct = null;
  renderStaticCopy();
});
$("#cartButton").addEventListener("click", () => renderDrawer("cart"));
$("#wishlistButton").addEventListener("click", () => renderDrawer("wishlist"));
$("#filterButton").addEventListener("click", openFilters);
$("#clearFiltersButton").addEventListener("click", () => {
  state.search = ""; $("#searchInput").value = "";
  state.category = "all"; state.minPrice = ""; state.maxPrice = ""; state.onlyAvailable = false;
  renderCategories(); renderProducts();
});
$$(".view-toggle__button").forEach(button => button.addEventListener("click", () => {
  state.view = button.dataset.view;
  $$(".view-toggle__button").forEach(item => item.classList.toggle("is-active", item === button));
  productGrid.classList.toggle("is-compact", state.view === "compact");
}));
overlayRoot.addEventListener("submit", event => {
  if (event.target.id === "checkoutForm") {
    event.preventDefault();
    handleCheckoutSubmit(event.target);
  }
});
overlayRoot.addEventListener("input", event => {
  if (event.target.id === "cardNumberInput") {
    event.target.value = formatCardNumber(event.target.value);
    $("#cardPreviewNumber", overlayRoot).textContent = event.target.value || "•••• •••• •••• ••••";
  }
  if (event.target.id === "cardExpiryInput") {
    const digits = event.target.value.replace(/\D/g, "").slice(0, 4);
    event.target.value = digits.length > 2 ? digits.slice(0, 2) + "/" + digits.slice(2) : digits;
    $("#cardPreviewExpiry", overlayRoot).textContent = event.target.value || "MM/YY";
  }
  if (event.target.id === "cardNameInput") $("#cardPreviewName", overlayRoot).textContent = event.target.value.toUpperCase() || "YOUR NAME";
  if (event.target.id === "cardCvcInput") event.target.value = event.target.value.replace(/\D/g, "").slice(0, 4);
});
overlayRoot.addEventListener("click", event => {
  if (event.target.id === "useDemoCard") {
    $("#cardNumberInput", overlayRoot).value = "4242 4242 4242 4242";
    $("#cardExpiryInput", overlayRoot).value = "12/30";
    $("#cardCvcInput", overlayRoot).value = "123";
    $("#cardNameInput", overlayRoot).value = "DEMO CUSTOMER";
    $("#cardPreviewNumber", overlayRoot).textContent = "4242 4242 4242 4242";
    $("#cardPreviewExpiry", overlayRoot).textContent = "12/30";
    $("#cardPreviewName", overlayRoot).textContent = "DEMO CUSTOMER";
  }
});
// Keep fallbacks attached after each render without coupling image errors to UI state.
const renderInitial = () => { renderStaticCopy(); attachImageFallbacks(); };
renderInitial();
window.addEventListener("load", () => attachImageFallbacks());

})();
