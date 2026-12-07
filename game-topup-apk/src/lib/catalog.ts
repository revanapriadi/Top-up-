/**
 * Stubbed storefront data for milestone 1.
 * Every game, package, price and payment method lives here so a later
 * milestone can swap this module for real data (Netlify Database + a
 * top-up supplier API) without touching the screens.
 */

export type IdField = {
  key: string
  label: string
  placeholder: string
  inputMode?: 'numeric' | 'text'
}

export type TopUpPackage = {
  id: string
  label: string
  amount?: number
  bonus?: number
  price: number
  originalPrice?: number
  tag?: 'Best seller' | 'Best value' | 'Promo'
}

export type Game = {
  slug: string
  name: string
  publisher: string
  currency: string
  tagline: string
  cover: string
  accent: string
  idFields: IdField[]
  idHelp: string
  deliveryTime: string
  packages: TopUpPackage[]
}

export type PaymentMethod = {
  id: string
  name: string
  group: 'QRIS' | 'E-Wallet' | 'Virtual Account' | 'Retail'
  fee: number
  feePercent?: number
  color: string
}

/** Store admin WhatsApp number (international format, digits only). Replace with the real number. */
export const STORE_WHATSAPP = '6281234567890'
export const STORE_NAME = 'KilatTopUp'

export const games: Game[] = [
  {
    slug: 'mobile-legends',
    name: 'Mobile Legends',
    publisher: 'Moonton',
    currency: 'Diamonds',
    tagline: 'Diamonds, Weekly Pass & Twilight Pass',
    cover: '/img/cover-mlbb.png',
    accent: 'oklch(0.7 0.17 255)',
    idFields: [
      { key: 'userId', label: 'User ID', placeholder: 'e.g. 123456789', inputMode: 'numeric' },
      { key: 'zoneId', label: 'Zone ID', placeholder: 'e.g. 2345', inputMode: 'numeric' },
    ],
    idHelp: 'Tap your avatar in-game. Your User ID and Zone ID appear under your nickname, e.g. 123456789 (2345).',
    deliveryTime: '1–3 sec',
    packages: [
      { id: 'ml-wdp', label: 'Weekly Diamond Pass', price: 27_500, originalPrice: 30_000, tag: 'Best seller' },
      { id: 'ml-twilight', label: 'Twilight Pass', price: 145_000 },
      { id: 'ml-5', label: '5 Diamonds', amount: 5, price: 1_500 },
      { id: 'ml-12', label: '12 Diamonds', amount: 11, bonus: 1, price: 3_500 },
      { id: 'ml-28', label: '28 Diamonds', amount: 25, bonus: 3, price: 8_000 },
      { id: 'ml-59', label: '59 Diamonds', amount: 53, bonus: 6, price: 16_500 },
      { id: 'ml-85', label: '85 Diamonds', amount: 77, bonus: 8, price: 23_500, tag: 'Promo', originalPrice: 25_000 },
      { id: 'ml-170', label: '170 Diamonds', amount: 154, bonus: 16, price: 46_000 },
      { id: 'ml-296', label: '296 Diamonds', amount: 256, bonus: 40, price: 79_000 },
      { id: 'ml-568', label: '568 Diamonds', amount: 503, bonus: 65, price: 149_000, tag: 'Best value' },
      { id: 'ml-875', label: '875 Diamonds', amount: 774, bonus: 101, price: 229_000 },
      { id: 'ml-2010', label: '2010 Diamonds', amount: 1708, bonus: 302, price: 519_000 },
    ],
  },
  {
    slug: 'free-fire',
    name: 'Free Fire',
    publisher: 'Garena',
    currency: 'Diamonds',
    tagline: 'Diamonds & Membership',
    cover: '/img/cover-freefire.png',
    accent: 'oklch(0.75 0.17 55)',
    idFields: [{ key: 'playerId', label: 'Player ID', placeholder: 'e.g. 1234567890', inputMode: 'numeric' }],
    idHelp: 'Open your profile in-game. Your Player ID is the number under your nickname.',
    deliveryTime: '1–5 sec',
    packages: [
      { id: 'ff-weekly', label: 'Weekly Membership', price: 28_000, tag: 'Best seller' },
      { id: 'ff-monthly', label: 'Monthly Membership', price: 85_000 },
      { id: 'ff-5', label: '5 Diamonds', amount: 5, price: 1_000 },
      { id: 'ff-12', label: '12 Diamonds', amount: 12, price: 2_000 },
      { id: 'ff-50', label: '50 Diamonds', amount: 50, price: 7_500 },
      { id: 'ff-70', label: '70 Diamonds', amount: 70, price: 10_000 },
      { id: 'ff-140', label: '140 Diamonds', amount: 140, price: 19_500, tag: 'Promo', originalPrice: 21_000 },
      { id: 'ff-355', label: '355 Diamonds', amount: 355, price: 48_500 },
      { id: 'ff-720', label: '720 Diamonds', amount: 720, price: 96_000, tag: 'Best value' },
      { id: 'ff-1450', label: '1450 Diamonds', amount: 1450, price: 192_000 },
      { id: 'ff-2180', label: '2180 Diamonds', amount: 2180, price: 288_000 },
      { id: 'ff-3640', label: '3640 Diamonds', amount: 3640, price: 475_000 },
    ],
  },
  {
    slug: 'pubg-mobile',
    name: 'PUBG Mobile',
    publisher: 'Tencent',
    currency: 'UC',
    tagline: 'Unknown Cash (UC)',
    cover: '/img/cover-pubg.png',
    accent: 'oklch(0.8 0.14 85)',
    idFields: [{ key: 'playerId', label: 'Character ID', placeholder: 'e.g. 5123456789', inputMode: 'numeric' }],
    idHelp: 'Tap your avatar on the lobby screen. Your Character ID appears under your nickname.',
    deliveryTime: '5–30 sec',
    packages: [
      { id: 'pubg-30', label: '30 UC', amount: 30, price: 7_000 },
      { id: 'pubg-60', label: '60 UC', amount: 60, price: 14_000, tag: 'Best seller' },
      { id: 'pubg-120', label: '120 UC', amount: 120, price: 28_000 },
      { id: 'pubg-325', label: '325 UC', amount: 300, bonus: 25, price: 70_000 },
      { id: 'pubg-660', label: '660 UC', amount: 600, bonus: 60, price: 140_000, tag: 'Promo', originalPrice: 149_000 },
      { id: 'pubg-1800', label: '1800 UC', amount: 1500, bonus: 300, price: 350_000, tag: 'Best value' },
      { id: 'pubg-3850', label: '3850 UC', amount: 3000, bonus: 850, price: 700_000 },
      { id: 'pubg-8100', label: '8100 UC', amount: 6000, bonus: 2100, price: 1_390_000 },
    ],
  },
]

export const paymentMethods: PaymentMethod[] = [
  { id: 'qris', name: 'QRIS (all e-wallets & banks)', group: 'QRIS', fee: 0, feePercent: 0.7, color: 'oklch(0.65 0.2 25)' },
  { id: 'dana', name: 'DANA', group: 'E-Wallet', fee: 0, feePercent: 1.5, color: 'oklch(0.62 0.17 250)' },
  { id: 'gopay', name: 'GoPay', group: 'E-Wallet', fee: 0, feePercent: 2, color: 'oklch(0.68 0.14 200)' },
  { id: 'ovo', name: 'OVO', group: 'E-Wallet', fee: 0, feePercent: 1.5, color: 'oklch(0.5 0.2 300)' },
  { id: 'shopeepay', name: 'ShopeePay', group: 'E-Wallet', fee: 0, feePercent: 1.5, color: 'oklch(0.68 0.2 40)' },
  { id: 'bca-va', name: 'BCA Virtual Account', group: 'Virtual Account', fee: 4_000, color: 'oklch(0.5 0.15 255)' },
  { id: 'bri-va', name: 'BRI Virtual Account', group: 'Virtual Account', fee: 4_000, color: 'oklch(0.5 0.14 245)' },
  { id: 'alfamart', name: 'Alfamart', group: 'Retail', fee: 2_500, color: 'oklch(0.6 0.2 25)' },
]

export function getGame(slug: string) {
  return games.find((g) => g.slug === slug)
}

export function paymentFee(method: PaymentMethod, price: number) {
  return Math.ceil(method.fee + (method.feePercent ? (price * method.feePercent) / 100 : 0))
}

export function formatIDR(value: number) {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(value)
}

/** Serve a public image through the Netlify Image CDN. */
export function cdn(src: string, width: number) {
  return `/.netlify/images?url=${encodeURIComponent(src)}&w=${width}&fm=webp`
}

/** Fake nickname lookup — replaced by the supplier's "check ID" endpoint later. */
export async function lookupNickname(game: Game, ids: Record<string, string>) {
  await new Promise((r) => setTimeout(r, 700))
  const seed = Object.values(ids).join('')
  if (seed.length < 5) return null
  const names = ['ShadowRyu', 'KilatPro', 'NoobSlayer', 'RajaMabar', 'SniperIdn', 'GG_Ezz', 'LordWawan']
  const n = [...seed].reduce((a, c) => a + c.charCodeAt(0), 0)
  return `${names[n % names.length]}${game.slug === 'pubg-mobile' ? '.' : '_'}${seed.slice(-3)}`
}
