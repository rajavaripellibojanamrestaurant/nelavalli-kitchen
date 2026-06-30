# Nelavalli's Kitchen — Website

Production-ready React + Vite + Tailwind CSS + Three.js site for Nelavalli's Kitchen
(Authentic Telugu & Multi Cuisine Restaurant, KPHB Phase-5, Hyderabad).

## Tech stack
- React 18 + Vite 5
- Tailwind CSS (installed via PostCSS, not the CDN build — no production warning)
- Three.js for the animated hero (ember/spice particle field + rotating gold ring)

## Getting started

```bash
npm install
npm run dev
```

This starts a local dev server (usually at http://localhost:5173).

## Build for production

```bash
npm run build
```

This outputs an optimized, minified build to the `dist/` folder — purged Tailwind CSS,
bundled JS, no console warnings. You can preview the production build locally with:

```bash
npm run preview
```

## Deploying

The `dist/` folder is a fully static site. You can drag-and-drop it onto Netlify,
or connect this repo to Vercel/Netlify/Cloudflare Pages and use:

- Build command: `npm run build`
- Output directory: `dist`

## Project structure

```
src/
  components/
    Nav.jsx          – sticky navigation bar
    Hero.jsx          – full-screen hero with Three.js background
    EmberCanvas.jsx    – Three.js particle/ring animation
    About.jsx          – brand story section
    MenuApp.jsx        – tabbed, searchable full menu (Veg / Non-Veg / Desserts & Beverages)
    OrderSection.jsx   – Dine-in vs Takeaway toggle
    Visit.jsx          – contact details + social/delivery links, and Footer
  data/
    menu.js            – all menu items and contact info (edit prices/dishes here)
  hooks/
    useReveal.js        – scroll-reveal animation hook
  index.css             – Tailwind directives + custom utility styles
  main.jsx               – React entry point
  App.jsx                 – page composition
tailwind.config.js        – brand color/font tokens (leaf green, gold, maroon, cream)
```

## Editing the menu

All dishes, sections, and prices live in `src/data/menu.js` as plain JavaScript arrays:

```js
["Dish Name", price, "optional tag like Chef's Pick"]
```

Add, remove, or reprice items there — the UI updates automatically, including search.

## Editing contact info

Update the `CONTACT` object at the bottom of `src/data/menu.js` (phone, email, address).
