# Ecwid Shop — React + TypeScript + RTK Query (FSD)

A minimal storefront powered by the **Ecwid REST API**: categories & subcategories, product listing, product details, and a cart with “place order” (modal). The app follows **Feature-Sliced Design (FSD)**, uses **RTK Query** for data, and validates environment variables with **Zod**.

## Stack

* **Runtime**: React 18, Vite
* **Language**: TypeScript
* **State/Data**: Redux Toolkit, RTK Query
* **Architecture**: Feature-Sliced Design (FSD)
* **Styles**: CSS Modules
* **Env validation**: Zod
* **Linting**: ESLint flat config (+ FSD boundaries)

---

## Getting started

```bash
# 1) Install deps
npm i

# 2) Create local env from the example
cp .env.example .env.local
# (values are set for the Ecwid demo store; replace if needed)

# 3) Run dev server
npm run dev
# http://localhost:5173

# 4) Build / Preview
npm run build
npm run preview
```

### Environment variables

`Vite` reads variables at build time (must start with `VITE_`).

```dotenv
# .env.example
# Copy to .env.local and adjust if needed. .env.local is git-ignored.

VITE_ECWID_STORE_ID=108362264
VITE_ECWID_PUBLIC_TOKEN=public_XXXXXXX
```

---

## Project structure (FSD)

```
src/
  app/           # app providers (router, store), top-level shell
  pages/         # routed pages
  widgets/       # page-level compositions of features/entities
  features/      # user scenarios (cartControls, productsList, ...)
  entities/      # domain entities (product, category, cart)
  shared/        # ui-kit, config, base api, libs
```

**Public API** of each layer is exposed via its `index.ts`.
ESLint enforces **FSD import boundaries** (e.g. `features` may import `entities`/`shared`, but not `pages`).

---

## Routing

* `/` — Home (categories + products)
* `/category/:categoryId` — Category (subcategories + category products)
* `/subcategory/:subcategoryId` — Subcategory (subcategory products)
* `/product/:productId` — Product details
* `/cart` — Cart
* `*` — Not Found

Pages are split with `React.lazy` (code-splitting).

---

## Cart

* **Selectors** are memoized (`createSelector`) to avoid unnecessary rerenders.
* **UI** exposes `CartControls` (add/+, –) and `CartItemsList`.
* **Persistence** is done via `localStorage`.
  For production, prefer moving side-effects into a **listener middleware** instead of calling `localStorage` inside reducers.

---

## UI/UX & accessibility

* **Modal** uses a **portal** to `document.body` (ESC to close, overlay click, body scroll lock).
* **Responsive** layouts with CSS Modules; product & category cards are keyboard-accessible.
* **Cart badge** shows items count in the navbar (hidden when the cart is empty).