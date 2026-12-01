# Product Catalog Page

RevoU Code Challenge W5: a dynamic product catalog page with **cascading dropdown filters**
(Main Category → Sub-Category → Brand). All filter state lives in the URL, so it survives a page refresh.

**Tech stack:** React 19 (Vite), React Router DOM v7 (Data API: `createBrowserRouter` + `loader`), Tailwind CSS v4.
No state management or form libraries are used.

## Screenshots

| Initial state | Category selected |
|---|---|
| ![Initial state: only Main Category is enabled, all 8 products shown](docs/screenshots/01-initial-state.png) | ![Electronics selected: Sub-Category enabled, 4 products shown](docs/screenshots/02-category-selected.png) |

| Sub-Category selected | All filters selected |
|---|---|
| ![Electronics / Smartphone selected: Brand enabled, 2 products shown](docs/screenshots/03-subcategory-selected.png) | ![Apparel / Footwear / Nike selected: 1 product shown](docs/screenshots/04-all-filters-selected.png) |

<p align="center">
  <img src="docs/screenshots/05-mobile-view.png" alt="Mobile view with stacked filters and compact product cards" width="300" />
  <br />
  <em>Mobile view</em>
</p>

## Getting Started

Requirements: Node.js 20.19+ or 22.12+ (required by Vite 8).

```bash
npm install
npm run dev      # start the dev server at http://localhost:5173
npm run build    # production build
npm run lint     # lint with oxlint
```

## Requirements Checklist

| Requirement | How it is met | Where |
|---|---|---|
| Routing with React Router Data API | `createBrowserRouter` with a `loader` on the `/` route | [`src/router.jsx`](src/router.jsx) |
| Styling with Tailwind CSS | Tailwind v4 through the `@tailwindcss/vite` plugin | [`vite.config.js`](vite.config.js) |
| No external state / form libraries | Only React hooks and React Router (`useLoaderData`, `useSearchParams`, `useNavigation`) | all components |
| Initial state: only Main Category populated | Loader returns empty option lists for Sub-Category and Brand; an empty select is disabled | [`catalogLoader.js`](src/routes/catalogLoader.js), [`FilterSelect.jsx`](src/components/FilterSelect.jsx) |
| Cascading behavior | Sub-Category options depend on the selected category; Brand options on the selected sub-category | [`catalogLoader.js`](src/routes/catalogLoader.js) |
| `name="category"`, `name="subcategory"`, `name="brand"` | Set on each `<select>` | [`FilterBar.jsx`](src/components/FilterBar.jsx) |
| Breadcrumb with `product-breadcrumb` class and `aria-label="breadcrumb"` | `<nav className="product-breadcrumb" aria-label="breadcrumb">` | [`Breadcrumb.jsx`](src/components/Breadcrumb.jsx) |
| Product list inside a `<section>` | `<section aria-labelledby="product-list-title">` | [`ProductList.jsx`](src/components/ProductList.jsx) |
| Filters survive a refresh | Filters are stored in URL search params, e.g. `?category=C1&subcategory=S1&brand=B2` | [`FilterBar.jsx`](src/components/FilterBar.jsx) |
| Reset Filter button | Clears all search params, so the URL goes back to `/` | [`FilterBar.jsx`](src/components/FilterBar.jsx) |
| Data from JSON through a loader | `fetchCatalog()` returns the dummy JSON after a 300 ms delay to simulate a network request | [`catalogApi.js`](src/api/catalogApi.js) |

## How It Works

### 1. The URL is the single source of truth

The filters are **not** stored in `useState`. The URL search params hold the selected filters,
and everything on the page is derived from them:

```mermaid
flowchart LR
    A[User changes a select] --> B[setSearchParams updates the URL]
    B --> C[React Router re-runs catalogLoader]
    C --> D[Loader returns options, selection, and products]
    D --> E[useLoaderData re-renders the page]
```

Because the state is in the URL, refreshing the page, sharing the link, or using the browser's
back and forward buttons all show the same filters with no extra code.

### 2. The loader derives everything

[`catalogLoader`](src/routes/catalogLoader.js) runs before the page renders:

1. **Fetch** the catalog with `fetchCatalog()` (simulated API call).
2. **Resolve the selection** from `?category=&subcategory=&brand=`. Each level is only accepted if it
   belongs to the level above it. For example, `subcategory=S3` (Men's Tops) is ignored when
   `category=C1` (Electronics).
3. **Clean up the URL.** If a param was invalid or did not match, the loader redirects to the clean URL,
   so the URL and the UI always agree.
4. **Build the dropdown options.** Sub-categories of the selected category, brands of the selected
   sub-category. When nothing is selected above a dropdown, its list is empty.
5. **Filter the products** by the deepest selected level (brand, then sub-category, then category) and add
   the brand, sub-category, and category names to each product for display.

### 3. Cascading dropdowns

[`FilterBar`](src/components/FilterBar.jsx) renders the three selects. Changing one filter:

- sets that filter in the URL, and
- **clears every filter below it** (a new category clears sub-category and brand),

so an impossible combination is never created. [`FilterSelect`](src/components/FilterSelect.jsx)
disables itself when it has no options, which gives the required initial state.

While the loader is running, the select shows the value the user just picked (read from
`useNavigation().location`), so it does not jump back to the old value for a moment.

### 4. Breadcrumb and product list

- [`Breadcrumb`](src/components/Breadcrumb.jsx) shows `All Products / Category / Sub-Category / Brand`.
  Every level except the current one is a link to that level's URL.
- [`ProductList`](src/components/ProductList.jsx) renders the products inside a `<section>`, with a title
  based on the deepest selected filter and the product count. It dims while new data loads and shows
  a message when no product matches.
- [`ProductCard`](src/components/ProductCard.jsx) shows each product with its price formatted as Rupiah
  (`Rp 25.000.000`) by [`formatRupiah`](src/utils/formatCurrency.js).

### 5. Reset Filter

The Reset Filter button calls `setSearchParams(new URLSearchParams())`. The URL becomes `/`,
the loader runs again, and the page returns to the initial state: all 8 products, only Main Category
populated. The button is disabled when no filter is active.

### 6. Responsive layout

| Screen | Filters | Product grid |
|---|---|---|
| Phone (< 640px) | Stacked | 1 column, compact horizontal cards |
| Small tablet (≥ 640px) | 3 columns, Reset button below | 2 columns |
| Tablet (≥ 768px) | 3 columns, Reset button below | 3 columns |
| Desktop (≥ 1024px) | One row with the Reset button | 4 columns |

## Project Structure

```
src/
├── api/
│   └── catalogApi.js        # fetchCatalog(): simulated API call
├── components/
│   ├── Breadcrumb.jsx       # nav.product-breadcrumb
│   ├── FilterBar.jsx        # 3 cascading selects + Reset Filter
│   ├── FilterSelect.jsx     # labelled select, disabled when empty
│   ├── LoadingScreen.jsx    # shown on the very first load
│   ├── ProductCard.jsx
│   └── ProductList.jsx      # <section> with the product grid
├── data/
│   └── catalog.json         # dummy data from the brief
├── pages/
│   ├── CatalogPage.jsx      # page layout
│   └── ErrorPage.jsx        # route error element
├── routes/
│   └── catalogLoader.js     # reads the URL and derives all page data
├── utils/
│   └── formatCurrency.js    # formatRupiah()
├── index.css                # Tailwind import
├── main.jsx                 # RouterProvider
└── router.jsx               # createBrowserRouter
```

## Manual Test Cases

| # | Steps | Expected result |
|---|---|---|
| 1 | Open `/` | Main Category has 2 options; Sub-Category and Brand are empty and disabled; 8 products |
| 2 | Select **Electronics** | URL `?category=C1`; Sub-Category enabled (Laptop, Smartphone); 4 products |
| 3 | Select **Laptop** | Brand enabled (Asus, Apple); breadcrumb `All Products / Electronics / Laptop`; 2 products |
| 4 | Select **Apple** | 1 product (MacBook Pro M3) |
| 5 | Change Main Category to **Apparel** | Sub-Category and Brand are cleared; Brand disabled; 4 products |
| 6 | Refresh the page | Same filters and products as before the refresh |
| 7 | Click a breadcrumb link | Filters below that level are cleared |
| 8 | Click **Reset Filter** | URL `/`; back to the initial state with 8 products |
| 9 | Open `/?category=C1&subcategory=S3` | Redirected to `/?category=C1` (S3 is not an Electronics sub-category) |

## Development Steps

The work was done in small steps, one commit each:

1. Set up Vite + React, Tailwind CSS, and React Router.
2. Add the dummy data, the simulated API, the loader, and the router.
3. Build the cascading filters synced to the URL.
4. Add the breadcrumb and the product grid.
5. Add the Reset Filter button.
6. Improve the responsive layout for phone and tablet.
7. Verify every requirement, capture screenshots, and write this README.
