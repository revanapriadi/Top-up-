# AGENTS.md

KilatTopUp is a game top-up store (Mobile Legends, Free Fire, PUBG Mobile) built with TanStack Start on Netlify. **Milestone 1 (the UI surface) is done. Continue from [PLAN.md](PLAN.md), starting at milestone 2.**

## Architecture
- `src/routes/__root.tsx`: HTML shell, metadata, fonts, PWA manifest link, and it wraps every page in `AppShell`.
- `src/components/app/`: `AppShell` (sticky header plus a mobile bottom nav like a native app), `Brand`/`LogoMark`, `GameCard`.
- Routes: `/` (home), `/games`, `/game/$slug` (top-up form and checkout), `/order/$orderId` (status pipeline, payment panel, WhatsApp receipt), `/orders` (history).
- `src/lib/catalog.ts`: **all stub data** (games, packages, payment methods, store WhatsApp number), price helpers, `cdn()` image helper, and a fake `lookupNickname`.
- `src/lib/orders.ts`: **stub order store** in localStorage. Status is derived from `paidAt` timestamps to simulate automatic delivery. `useOrders()` returns `null` until hydrated.
- `src/lib/whatsapp.ts`: phone normalisation (08xx → 628xx), message templates, and `wa.me` links. Server-side sending (milestone 5) should reuse these templates.
- `public/img/`: generated original artwork. Always reference it through `cdn()` (Netlify Image CDN), never directly.
- `public/manifest.webmanifest` and `public/icon.svg`: installable app, the basis for the APK (milestone 7).

## Conventions
- Dark theme only. Colors are CSS variables in `src/styles.css`, including the custom `success` and `whatsapp` tokens. Headings use `font-display` (Chakra Petch); body text uses Plus Jakarta Sans.
- Prices are integers in IDR. Format them with `formatIDR`.
- Selection tiles use `@radix-ui/react-radio-group` primitives directly, for keyboard and a11y support.
- Read localStorage only in effects (SSR).
- Don't use official game logos or character art. Keep the artwork original.

## Non-obvious decisions
- The server must recompute prices when real orders arrive (milestone 2). Never trust the client total.
- Payment confirmation and delivery must be driven by signed webhooks from the gateway and supplier, not by the client.
