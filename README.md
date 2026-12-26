# KOVA / 26

KOVA / 26 is an online clothing store with a full shopping flow and an admin area.

**Live demo:** https://kova-store-app.vercel.app

## What you can do

**As a customer**

- Browse, search and filter the catalogue, and read the lookbook
- Choose size and colour, save favourites and leave a review
- Use a promo code such as `KOVA15`, check out and follow the order

**As an admin**

- Add, edit and delete products
- Update order status
- Manage users and see sales totals

## Demo accounts

Open `/login` and choose **Demo Client** or **Demo Admin**. No password is needed. Sign-in is simulated and payments are not real.

## Demo data

Every name, number and order is made up. Your changes are saved in your own browser with `localStorage`, so other visitors never see them. **Reset demo** in the bar at the top restores the original data.

## Built with

React 19, Redux Toolkit, Vite, Tailwind CSS and React Router. Photos come from Unsplash.

## Run it

Needs Node.js 20.19 or newer. There is nothing to configure: no server, database or environment variables.

```bash
npm install
npm run dev
```

`npm run build` writes the production files to `dist`.

## Deploy

The site is static. On Vercel, import the repository and keep the Vite preset. `vercel.json` sends every path to `index.html`, so refreshing an inner page works.
