# Product image assets

Add your own product photos here. The app tries these files first and falls back to the online demo photo until a file exists.

For each product slug in `js/data.js`, add three files:

- `<slug>_front.webp` — default product-card image
- `<slug>_back.webp` — product-card hover image
- `<slug>_detail.webp` — first / hero image in the product quick view

Current demo slugs:

```
studio-headphones
pocket-digital-camera
everyday-sneakers
mini-crossbody-bag
ceramic-mug-set
soft-glow-desk-lamp
daily-glow-serum
wireless-earbuds
portable-bluetooth-speaker
retro-digital-watch
mechanical-keyboard
soft-puffer-jacket
```

Example for the camera:

```
pocket-digital-camera_front.webp
pocket-digital-camera_back.webp
pocket-digital-camera_detail.webp
```

Use WebP, JPG or PNG if you also update the extension in `js/data.js`. Keep the subject centered with a consistent crop; portrait 4:5 images work best in the product grid. You can add more products by creating a product object in `js/data.js` and adding a matching set of three images.
