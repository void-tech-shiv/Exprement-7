# BookShelf — Dynamic Bookstore Catalogue

![BookShelf concept cover](assets/cover.svg)

A dynamic bookstore catalogue created for Web Experiment 07. It preserves the six original books and sample prices, demonstrating array-driven DOM rendering, Bootstrap grid classes, custom CSS and client-side cart state.

**Status:** Academic project / functional frontend MVP. Browser and live deployment verification pending.

## Features
- Six original book titles, authors and sample prices.
- Original typographic concept covers instead of random external photographs; these are not publisher covers.
- Search, genre filters, title and price sorting.
- Persistent browser cart with quantity controls, removal and integer-cent totals.
- Demo checkout that does not process payments.
- Responsive layout, keyboard focus and live status announcements.
- Safe DOM construction using textContent rather than interpolated HTML.

## Run locally

Open `index.html` or run:

```bash
python -m http.server 8000
```

Visit http://localhost:8000. The original Bootstrap 5.3.0-alpha1 stylesheet is retained from the lab; custom CSS provides a usable layout if the CDN is unavailable. No Bootstrap JavaScript, backend or package installation is required.

## Project files
- `index.html` — storefront, catalogue and cart.
- `styles.css` — responsive custom styling.
- `script.js` — sample data, catalogue filters, cart model and DOM interactions.
- `tests/store.test.js` — regression tests.
- `assets/cover.svg` — original project concept artwork.

## Testing

Node.js 18+:

```bash
node --test tests/store.test.js
```

Manual browser checks: search, sorting, category selection, reload persistence, quantity changes, empty cart, checkout preview and mobile layout.

## Limitations

All prices are sample values, not current offers. No real orders, inventory, authentication, shipping or payment services are implemented. Bootstrap is an external stylesheet; consider a stable pinned release and integrity verification before production use. No live URL is listed until verified.

## Learning objectives

Practice arrays, array methods, dynamic DOM creation, event handling, responsive layouts and local storage.
