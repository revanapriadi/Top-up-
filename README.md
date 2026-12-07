# KilatTopUp

An instant game top-up store for **Mobile Legends**, **Free Fire** and **PUBG Mobile**. Players enter their game ID, which is checked against their nickname. They pick a Diamonds or UC package, pay by QRIS, e-wallet, virtual account or retail, and get the top-up delivered automatically. Order details go out over WhatsApp. The site is mobile-first and installable, so it can be packaged as an Android APK.

## Status
The full storefront and checkout flow work and can be clicked through. Catalog data is stubbed, orders are stored in the browser, and payment and delivery are simulated. When an order is placed, a prefilled WhatsApp chat with the store admin opens. See [PLAN.md](PLAN.md) for the roadmap: database, payment gateway, supplier API for automatic delivery, a WhatsApp API, an admin dashboard and the APK build.

## Tech
- TanStack Start (React 19, TanStack Router), Vite, TypeScript
- Tailwind CSS 4 with shadcn/ui components
- Netlify hosting and the Netlify Image CDN for the game artwork

## Run locally
```bash
pnpm install
netlify dev        # or: pnpm dev
```

## Configuration
- Store WhatsApp number: `STORE_WHATSAPP` in `src/lib/catalog.ts` (international format, digits only).
- Games, packages, prices and payment fees are in the same file.
