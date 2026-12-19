# PrintNest — Print-on-Demand Merch Store

PrintNest is a complete, original print-on-demand storefront: 27 products (tees,
hoodies, sweatshirts, mugs, totes, backpack, satchel, caps, notebooks, posters,
phone case, embroidered hoop art, sticker pack, apron, denim jacket, striped
shirt) across Apparel, Drinkware, Bags, Headwear, Paper & Posters, Tech and
Accessories. Every product shows its creator base cost, suggested retail price,
margin, print method (DTG, embroidery, sublimation, screen print, UV print,
fine-art print), sizes, colours, production time, ratings and reviews.

## Pages
- `index.html` — hero with studio stats, category tiles, how-it-works, bestsellers, creator spotlight, print-method guide, reviews
- `catalog.html` — search, category chips, print-method / price / rating filters, 7 sort orders, wishlist hearts, compare up to 3 products in a side-by-side table
- `product.html?id=…` — photo gallery, colour/size/quantity pickers, base-cost vs retail vs margin panel, specifications, reviews with a working review form, related products
- `designer.html` — Designer Studio: pick any product, colour and size; add text with 7 fonts, text/motif colours (swatches + colour picker), motif library, text/motif size and position sliders; live mockup preview on a coloured product silhouette (tee, hoodie, mug, tote, cap, poster, phone, notebook shapes) with the base product photo; back-print toggle, bulk-discount price calculator, save design, add to cart, publish for sale; random-idea and reset buttons; `?product=` and `?design=` deep links
- `sell.html` — creator landing page, profit calculator (product base cost, retail price, margin $ and %, monthly/yearly profit at a chosen sales volume), publish-a-listing form (title, product, retail price with live margin check, description, optional saved design), creator listings grid with add-to-cart and remove-own-listing
- `cart.html` — quantity controls, remove/clear, edit-design links for custom items, promo codes (NEST15 = 15%, FIRSTPRINT = 20%, CREATOR10 = 10%), free-shipping-over-$75 progress bar, tax and totals
- `checkout.html` — validated contact/address form, three delivery speeds, formatted card inputs with expiry validation, order placement with confirmation, order number and delivery estimate; buying your own listing credits its sales
- `login.html` / `signup.html` / `forgot.html` — local accounts; passwords stored only as a salted SHA-256 hash in the browser; password-strength meter and full validation
- `dashboard.html` — overview stats (orders, designs, listings, earnings), orders with production/shipping timeline, saved designs with mini mockups (edit, add to cart, publish, delete), listings table with margin/sales/earnings, wishlist, settings (profile, theme, change password, log out, delete account)
- `about.html`, `contact.html`, `faq.html` — company story and values, validated contact form with ticket number, searchable FAQ accordion

## Tech
Static HTML/CSS/JS, no build step, GitHub Pages compatible. Shell pages load
`app.js`, which renders each page. All state (accounts, session, cart, promo,
wishlist, compare, orders, saved designs, listings, reviews, messages,
newsletter, theme) persists in `localStorage`. Dark/light theme toggle and
phone-responsive layout throughout. Warm cream + ink black + coral print-shop
design with bold display type, sticker badges and hard shadows.

## Images
30 real photographs from Pexels under the Pexels License, downloaded into
`images/` (no hotlinks). See `images/SOURCES.md` for every file, subject,
source URL and license.
