# MYG — Premium Digital Appliances E-Commerce

A responsive, modern e-commerce storefront for **MYG**, built with React, Vite, TypeScript, Tailwind CSS, React Router, and Lucide React.

## Highlights

- **12 Product Categories** — Smartphones, Laptops & Computers, Televisions, Refrigerators, Washing Machines, Air Conditioners, Smart Watches, Headphones & Earbuds, Speakers, Kitchen Appliances, Cameras & Accessories, and Other Electronic Gadgets.
- **24 Realistic Products** — Formatted in Indian Rupees (₹), with original pricing, discount percentages, star ratings, finish variants, specifications, warranty terms, delivery information, and reviews.
- **Complete Shopping Flow** — Live product search overlay, category/brand/price filtering, sorting, product detail pages, `localStorage`-persisted cart and wishlist, quantity controls, automatic subtotal/GST/total math, demonstration checkout, and order history.
- **GitHub Pages Ready** — Uses `HashRouter`, relative Vite base path (`./`), bundled image imports, and an automated GitHub Actions deployment workflow (`.github/workflows/deploy.yml`).

## Project Structure

```text
├── .github/workflows/deploy.yml   # Automatic GitHub Pages deployment
├── public/favicon.svg             # Minimal geometric MYG icon
├── src/
│   ├── assets/images/             # Bundled studio product photography
│   ├── components/                # Navbar, Footer, ProductCard, ProductVisual, Toast
│   ├── context/StoreContext.tsx   # Cart, wishlist, orders & profile state (localStorage)
│   ├── data/                      # Categories, 24 products, media & testimonials
│   ├── pages/                     # Home, Shop, Categories, PDP, Cart, Wishlist, Checkout, Account, About, Contact
│   ├── types/store.ts             # TypeScript domain interfaces
│   ├── utils/format.ts            # INR currency, discount & date formatting
│   ├── App.tsx                    # HashRouter routes and shell layout
│   ├── index.css                  # Tailwind CSS v4 theme tokens & typography
│   └── main.tsx                   # React application entry point
├── index.html
├── package.json
└── vite.config.ts
```

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Production Build

```bash
npm run build
npm run preview
```

The production-ready static bundle is written to `dist/`.

## Deploying to GitHub Pages

1. Push this repository to GitHub with `main` as your default branch.
2. Open **Settings → Pages** in your GitHub repository.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Every push to `main` automatically runs `.github/workflows/deploy.yml` and publishes `dist/` to GitHub Pages.

> **Note:** Checkout is a client-side demonstration flow. No real payment processing or sensitive card collection takes place.
