# Tenue

A clothing and accessories store with an admin panel, built with React, TypeScript, Chakra UI and RTK Query on top of a Strapi-style API.

**Live:** [e-commerce-react-ts-puce.vercel.app](https://e-commerce-react-ts-puce.vercel.app)

![Home page](docs/home.webp)

## Features

**Store**

- Collections menu, search (press `/` anywhere), sorting and pagination, all kept in the URL
- Product pages with a gallery, stock status and related pieces
- Slide-out bag plus a full bag page; the bag survives reloads
- Sign in / register, protected checkout and an order confirmation page
- Light and dark themes, responsive down to small phones

**Admin** (`/dashboard`, admin accounts only)

- Overview: stock value, products per category, items running low, newest customers
- Products: search, filter by category, create and edit with image upload, delete
- Categories: add, rename and remove
- Customer list with search

![Shop](docs/shop.webp)

![Product page](docs/product.webp)

![Admin overview](docs/dashboard.webp)

## Demo mode

The project was originally built against a Strapi v4 backend that is no longer online. By default the app now talks to a small in-browser mock of the same endpoints (`/api/products`, `/api/categories`, `/api/auth/local`, `/api/users`). Responses keep Strapi's shape, including filters, sorting and pagination, and everything is saved to `localStorage`. The note in the corner of the page resets the data.

| Account | Email              | Password    |
| ------- | ------------------ | ----------- |
| Shopper | `demo@tenue.shop`  | `demo1234`  |
| Admin   | `admin@tenue.shop` | `admin1234` |

The sign-in page also has one-click buttons for both.

To use a real Strapi server, set its URL:

```bash
VITE_STRAPI_URL=https://your-strapi.example.com
```

## Stack

React 18, TypeScript, Vite, Chakra UI, Redux Toolkit + RTK Query, redux-persist, React Router

## Running locally

```bash
yarn
yarn dev
```

`yarn build`, `yarn lint` and `yarn preview` are also available.

## Project layout

```
src/
  app/          store, RTK Query api, cart and ui slices
  mock/         in-browser Strapi mock and seed data
  components/   layout, product, dashboard and shared ui pieces
  pages/        store, auth and dashboard pages
  theme/        Chakra theme and colour tokens
  lib/          session, formatting helpers
```
