# ShopVerse

A modern React e-commerce storefront built with Vite, Tailwind CSS, and glassmorphism UI. Features real-time search, category filters, sorting, dark/light mode, cart persistence, and product quick view.

## Features

- **Real-time search** — Filter products by name (case-insensitive, partial match) with debounced input
- **Category filters** — Electronics, Clothing, Home, and All
- **Sorting** — Price low to high, high to low, or featured
- **Cart** — Slide-in drawer with quantity controls, persisted to `localStorage`
- **Dark/light mode** — Toggle with preference saved to `localStorage`
- **Quick View modal** — Full product details; closes on ESC or backdrop click
- **Loading skeletons** — 500ms simulated load on filter/search/sort changes
- **Search highlight** — Matching text highlighted in product names
- **i18n** — English and Russian (RU/EN toggle in navbar, saved to `localStorage`)
- **Mobile** — Bottom nav, 2-column grid, bottom-sheet cart/modal, safe-area support, touch-friendly controls

## Prerequisites

- [Node.js](https://nodejs.org/) 18+ and npm

## Setup

```bash
cd new-project
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  App.jsx              # Main app, filtering, modal, theme
  main.jsx             # Entry point
  index.css            # Tailwind + glass utilities
  components/
    Navbar.jsx         # Logo, search, theme, cart badge
    SearchBar.jsx        # Debounced search input
    ProductCard.jsx      # Card + search highlight
    ProductGrid.jsx      # Grid + skeletons + empty state
    CartDrawer.jsx       # Slide-in cart
  data/
    products.js        # 18 mock products
  hooks/
    useCart.jsx          # Context + reducer + localStorage
    useLocalizedProducts.js
  i18n/
    translations.js      # UI + product Russian strings
    LanguageProvider.jsx
```

## Tech stack

- React 18
- Vite 6
- Tailwind CSS 3 (emerald primary theme)
