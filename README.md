# MOMO Market

A playful, demo-only marketplace storefront with a broad product mix: tech, gaming, home, beauty, accessories and fashion. The experience is a single shop surface rather than a multi-page corporate website.

## Run it

No build step, framework, package manager or backend is required.

1. Clone or download the repository.
2. Open `index.html` in a modern browser.
3. Product images use remote Unsplash photo URLs as demo fallbacks. Add your own product images under `assets/products/` to make the catalog fully yours.

## Product images

Each product is image-ready. The app first tries local files using this pattern:

- `assets/products/<slug>_front.webp` — product-card image
- `assets/products/<slug>_back.webp` — product-card hover image
- `assets/products/<slug>_detail.webp` — product detail gallery image

If a local file has not been added yet, the corresponding remote demo photo is used. Replace the sample image URLs in `js/data.js` whenever you add your own products or imagery.

## Included demo behavior

- Search, category filtering, sort, price range and availability filters
- Product quick view with image gallery, options and quantity
- Cart, wishlist, promo codes and localStorage persistence
- Simulated checkout only — no payment requests or real orders
- English, Simplified Chinese, Indonesian, Spanish, French, German and Arabic UI
- Responsive layout and reduced-motion support

## Configuration

Edit the `CONFIG` object at the top of `js/data.js` to change the store name, currency, shipping threshold, shipping fee and demo promo codes.

## Important

This is a front-end showcase. Checkout is simulated in the browser. Do not enter real payment details. No real payments, accounts, orders or shipping labels are created.
