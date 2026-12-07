# KilatTopUp — Product roadmap

KilatTopUp is a mobile-first game top-up store for Mobile Legends, Free Fire and PUBG Mobile. It delivers top-ups automatically and sends order updates over WhatsApp, and it ships as an installable Android app (APK).

## Milestone 1 — Product surface ✅ (done)
- Branded home page, game catalog, a top-up screen for each game (account ID with nickname check, package picker, payment picker, WhatsApp number), a confirm dialog, an order tracking page and order history.
- Store data is stubbed in `src/lib/catalog.ts`. Orders are kept in browser storage by `src/lib/orders.ts`, and the payment → delivery pipeline is simulated.
- WhatsApp: each new order opens a prefilled chat with the store admin (`wa.me`). The receipt message is previewed on the order page.
- Installable web app (manifest, icon, standalone display), ready to wrap as an APK.

## Milestone 2 — Orders & catalog in Netlify Database
- Tables: `games`, `packages` (with supplier SKU and cost price), `payment_methods`, `orders`, `order_events`.
- Server routes: `GET /api/catalog` and `POST /api/orders` (validate input, recompute price on the server), plus `GET /api/orders/:id`.
- Swap the stubs for these routes. Keep a local "my orders" list of IDs, plus lookup by order ID and phone number.

## Milestone 3 — Payments (automatic confirmation)
- Integrate an Indonesian payment gateway (e.g. Midtrans, Xendit or Tripay) for QRIS, e-wallets, virtual accounts and retail.
- Create the payment when an order is placed, show the real QR or VA code, and confirm it through the gateway's signed webhook. Orders expire automatically when unpaid.

## Milestone 4 — Automatic fulfillment
- Integrate a top-up supplier API (e.g. Digiflazz, VIP Reseller or Apigames) for the nickname check and for delivery.
- After the payment webhook arrives: send the order to the supplier, then track its status through the supplier's callback or a scheduled function. Retry once, then refund or flag the order.

## Milestone 5 — WhatsApp notifications (server-side)
- Send messages automatically through a WhatsApp API provider (e.g. Fonnte, Wablas, or the official WhatsApp Cloud API):
  - to the buyer: order created, payment received, top-up success or failure
  - to the admin: every new paid order, plus failure alerts
- Message templates live in `src/lib/whatsapp.ts`. The API key is stored as an environment variable.

## Milestone 6 — Admin dashboard
- A login-protected admin area (Netlify Identity): orders list with filters, manual retry and refund, price and margin editor, toggles to turn packages on or off, and daily sales stats.

## Milestone 7 — Android APK
- Add a service worker for offline shell and caching, plus PNG icons at 192 and 512 px.
- Package the site as a Trusted Web Activity with Bubblewrap (or Capacitor), add Digital Asset Links at `/.well-known/assetlinks.json`, then build a signed APK/AAB.

## Later ideas
- More games (Genshin Impact, Honor of Kings, Valorant, CODM), promo codes, member balance and reseller pricing, push notifications.
