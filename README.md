# Shopify Storefront

A client-side storefront built with React, Tailwind CSS, and React Router. It fetches products from the Shopify Storefront API and includes a product listing page, product detail page, and a cart with Shopify-hosted checkout handoff.

## Tech Stack

- [Vite](https://vitejs.dev/) - build tool and dev server
- [React](https://react.dev/) - UI
- [Tailwind CSS v4](https://tailwindcss.com/) - styling
- [React Router v7](https://reactrouter.com/) - client-side routing
- [Shopify Storefront GraphQL API](https://shopify.dev/docs/api/storefront) - product and cart data

## Prerequisites

- Node.js 18 or later

## Setup

1. Copy the example env file:

   ```bash
   cp .env.example .env
   ```

2. Fill in your Shopify credentials in `.env`:

   ```
   VITE_SHOPIFY_DOMAIN=your-store.myshopify.com
   VITE_SHOPIFY_STOREFRONT_TOKEN=your-storefront-access-token
   ```

   To get these values, open your Shopify admin, go to **Settings > Apps and sales channels > Develop apps**, create a new app, and enable the Storefront API. The domain is your store's `.myshopify.com` address, and the token is the **Storefront API access token** shown after enabling storefront access.

## Demo Mode

If `VITE_SHOPIFY_DOMAIN` and `VITE_SHOPIFY_STOREFRONT_TOKEN` are not set, the app runs in demo mode using a small set of mock products. You can browse products and add them to the cart, but the checkout button is disabled in demo mode because it requires a live Shopify connection.

## Commands

```bash
npm install       # install dependencies
npm run dev       # start the dev server at http://localhost:5173
npm run build     # build for production (outputs to dist/)
npm run preview   # preview the production build locally
```

## Routes

| Route | Description |
|---|---|
| `/` | Product listing grid |
| `/products/:handle` | Product detail with variant selector and add-to-cart |
| `/cart` | Cart with quantity controls and checkout |
