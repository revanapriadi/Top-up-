import { useEffect, useMemo, useState } from 'react'
import { Link, createFileRoute, notFound, useNavigate } from '@tanstack/react-router'
import * as RadioGroupPrimitive from '@radix-ui/react-radio-group'
import { ArrowLeft, BadgeCheck, Check, Info, Loader2, MessageCircle, ShieldCheck, Zap } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  cdn,
  formatIDR,
  getGame,
  lookupNickname,
  paymentFee,
  paymentMethods,
  type Game,
  type PaymentMethod,
  type TopUpPackage,
} from '@/lib/catalog'
import { createOrder } from '@/lib/orders'
import { normalizePhone, storeWhatsAppLink } from '@/lib/whatsapp'
import { cn } from '@/lib/utils'

export const Route = createFileRoute('/game/$slug')({
  loader: ({ params }) => {
    const game = getGame(params.slug)
    if (!game) throw notFound()
    return { slug: game.slug }
  },
  head: ({ params }) => {
    const game = getGame(params.slug)
    return { meta: [{ title: game ? `Top up ${game.name} ${game.currency} — KilatTopUp` : 'KilatTopUp' }] }
  },
  component: GamePage,
})

function GamePage() {
  const { slug } = Route.useLoaderData()
  const game = getGame(slug) as Game
  const navigate = useNavigate()

  const [ids, setIds] = useState<Record<string, string>>({})
  const [nickname, setNickname] = useState<string | null>(null)
  const [checking, setChecking] = useState(false)
  const [packageId, setPackageId] = useState<string>('')
  const [paymentId, setPaymentId] = useState<string>('')
  const [phone, setPhone] = useState('')
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const pkg = game.packages.find((p) => p.id === packageId)
  const method = paymentMethods.find((m) => m.id === paymentId)
  const fee = pkg && method ? paymentFee(method, pkg.price) : 0
  const total = pkg ? pkg.price + fee : 0
  const idsComplete = game.idFields.every((f) => (ids[f.key] ?? '').trim().length > 0)
  const idError = game.idFields.map((f) => errors[f.key]).find(Boolean)

  // Automatic nickname check once all ID fields are filled.
  useEffect(() => {
    setNickname(null)
    if (!idsComplete) return
    let cancelled = false
    setChecking(true)
    const t = setTimeout(async () => {
      const name = await lookupNickname(game, ids)
      if (!cancelled) {
        setNickname(name)
        setChecking(false)
      }
    }, 400)
    return () => {
      cancelled = true
      clearTimeout(t)
      setChecking(false)
    }
  }, [ids, idsComplete, game])

  function validate() {
    const e: Record<string, string> = {}
    for (const f of game.idFields) if (!(ids[f.key] ?? '').trim()) e[f.key] = `Enter your ${f.label}`
    if (idsComplete && !checking && !nickname) e[game.idFields[0].key] = 'Account not found. Check your ID.'
    if (!pkg) e.package = 'Choose a package'
    if (!method) e.payment = 'Choose a payment method'
    const wa = normalizePhone(phone)
    if (!/^62\d{8,13}$/.test(wa)) e.phone = 'Enter a valid WhatsApp number, e.g. 0812xxxxxxxx'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  function onBuy() {
    if (!validate()) {
      toast.error('Please complete your order details')
      return
    }
    setConfirmOpen(true)
  }

  function onConfirm() {
    if (!pkg || !method) return
    const order = createOrder({
      gameSlug: game.slug,
      gameName: game.name,
      currency: game.currency,
      packageId: pkg.id,
      packageLabel: pkg.label,
      accountIds: Object.fromEntries(game.idFields.map((f) => [f.key, ids[f.key].trim()])),
      nickname,
      paymentId: method.id,
      paymentName: method.name,
      price: pkg.price,
      fee,
      total,
      whatsapp: normalizePhone(phone),
    })
    // Send the order to the store's WhatsApp.
    window.open(storeWhatsAppLink(order), '_blank', 'noopener')
    navigate({ to: '/order/$orderId', params: { orderId: order.id } })
  }

  return (
    <div className="pb-28 lg:pb-12">
      <section className="relative overflow-hidden border-b border-border/60">
        <img src={cdn(game.cover, 1200)} alt="" className="absolute inset-0 h-full w-full object-cover opacity-30 blur-sm scale-110" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 to-background" />
        <div className="relative mx-auto max-w-content px-4 sm:px-6 py-8 flex items-center gap-5">
          <img src={cdn(game.cover, 240)} alt="" className="size-20 sm:size-28 rounded-2xl border border-border object-cover shadow-xl" />
          <div>
            <Link to="/games" className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground">
              <ArrowLeft className="size-3" /> All games
            </Link>
            <h1 className="mt-1 font-display text-2xl sm:text-4xl font-bold">{game.name}</h1>
            <p className="text-sm text-muted-foreground">{game.publisher} · {game.tagline}</p>
            <div className="mt-2 flex flex-wrap gap-2 text-xs">
              <span className="inline-flex items-center gap-1 rounded-full bg-primary/15 px-2 py-0.5 font-semibold text-primary">
                <Zap className="size-3" /> Auto delivery {game.deliveryTime}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-success/15 px-2 py-0.5 font-semibold text-success">
                <ShieldCheck className="size-3" /> Official
              </span>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-content px-4 sm:px-6 py-8 grid gap-6 lg:grid-cols-[1fr_22rem] lg:items-start">
        <div className="space-y-6">
          <Step n={1} title="Enter your account">
            <div className={cn('grid gap-3', game.idFields.length > 1 && 'grid-cols-[1fr_8rem]')}>
              {game.idFields.map((f) => (
                <div key={f.key} className="space-y-1.5">
                  <Label htmlFor={f.key}>{f.label}</Label>
                  <Input
                    id={f.key}
                    inputMode={f.inputMode}
                    placeholder={f.placeholder}
                    value={ids[f.key] ?? ''}
                    aria-invalid={!!errors[f.key]}
                    onChange={(e) => setIds((s) => ({ ...s, [f.key]: e.target.value.replace(/\D/g, '') }))}
                  />
                </div>
              ))}
            </div>
            <div className="mt-3 min-h-6 text-sm" aria-live="polite">
              {checking ? (
                <span className="inline-flex items-center gap-2 text-muted-foreground">
                  <Loader2 className="size-4 animate-spin" /> Checking account…
                </span>
              ) : nickname ? (
                <span className="inline-flex items-center gap-2 rounded-lg bg-success/10 px-3 py-1.5 text-success">
                  <BadgeCheck className="size-4" /> Account found: <strong>{nickname}</strong>
                </span>
              ) : idsComplete ? (
                <span className="text-destructive">Account not found. Check your ID.</span>
              ) : idError ? (
                <span className="text-destructive">{idError}</span>
              ) : (
                <span className="inline-flex items-start gap-2 text-muted-foreground">
                  <Info className="size-4 mt-0.5 shrink-0" /> {game.idHelp}
                </span>
              )}
            </div>
          </Step>

          <Step n={2} title={`Choose ${game.currency}`} error={errors.package}>
            <RadioGroupPrimitive.Root
              value={packageId}
              onValueChange={setPackageId}
              aria-label="Package"
              className="grid grid-cols-2 sm:grid-cols-3 gap-3"
            >
              {game.packages.map((p) => (
                <PackageTile key={p.id} pkg={p} />
              ))}
            </RadioGroupPrimitive.Root>
          </Step>

          <Step n={3} title="Choose payment" error={errors.payment}>
            <RadioGroupPrimitive.Root
              value={paymentId}
              onValueChange={setPaymentId}
              aria-label="Payment method"
              className="grid gap-2"
            >
              {paymentMethods.map((m) => (
                <PaymentTile key={m.id} method={m} price={pkg?.price} />
              ))}
            </RadioGroupPrimitive.Root>
          </Step>

          <Step n={4} title="WhatsApp number" error={errors.phone}>
            <Label htmlFor="phone" className="sr-only">WhatsApp number</Label>
            <div className="relative">
              <MessageCircle className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-whatsapp" />
              <Input
                id="phone"
                type="tel"
                inputMode="tel"
                placeholder="0812 3456 7890"
                className="pl-9"
                value={phone}
                aria-invalid={!!errors.phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
            <p className="mt-2 text-sm text-muted-foreground">Your order details and receipt are sent to this WhatsApp number.</p>
          </Step>
        </div>

        <aside className="lg:sticky lg:top-24">
          <Summary game={game} pkg={pkg} method={method} fee={fee} total={total} nickname={nickname} onBuy={onBuy} />
        </aside>
      </div>

      {/* Mobile checkout bar */}
      <div className="lg:hidden fixed inset-x-0 bottom-[60px] z-30 border-t border-border bg-card/95 backdrop-blur-xl">
        <div className="mx-auto max-w-content px-4 py-3 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="truncate text-xs text-muted-foreground">{pkg ? pkg.label : 'No package selected'}</p>
            <p className="font-display text-lg font-bold text-primary">{formatIDR(total)}</p>
          </div>
          <Button size="lg" className="font-semibold" onClick={onBuy}>
            <Zap /> Buy now
          </Button>
        </div>
      </div>

      <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm your order</DialogTitle>
            <DialogDescription>Check the details. Top-ups to the wrong ID can't be reversed.</DialogDescription>
          </DialogHeader>
          <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-sm">
            <dt className="text-muted-foreground">Game</dt><dd className="text-right">{game.name}</dd>
            <dt className="text-muted-foreground">Account</dt>
            <dd className="text-right">
              {game.idFields.map((f) => ids[f.key]).join(' / ')}
              {nickname && <span className="block font-semibold text-success">{nickname}</span>}
            </dd>
            <dt className="text-muted-foreground">Item</dt><dd className="text-right">{pkg?.label}</dd>
            <dt className="text-muted-foreground">Payment</dt><dd className="text-right">{method?.name}</dd>
            <dt className="text-muted-foreground">WhatsApp</dt><dd className="text-right">+{normalizePhone(phone)}</dd>
            <dt className="font-semibold">Total</dt><dd className="text-right font-display text-lg font-bold text-primary">{formatIDR(total)}</dd>
          </dl>
          <DialogFooter>
            <Button variant="outline" onClick={() => setConfirmOpen(false)}>Edit</Button>
            <Button onClick={onConfirm} className="font-semibold">
              <Check /> Confirm & pay
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

function Step({ n, title, error, children }: { n: number; title: string; error?: string; children: React.ReactNode }) {
  return (
    <section className={cn('rounded-2xl border bg-card p-4 sm:p-6', error ? 'border-destructive/60' : 'border-border')}>
      <h2 className="flex items-center gap-3 font-display text-lg font-bold">
        <span className="grid size-7 place-items-center rounded-lg bg-primary text-sm text-primary-foreground">{n}</span>
        {title}
      </h2>
      {error && <p className="mt-2 text-sm text-destructive">{error}</p>}
      <div className="mt-4">{children}</div>
    </section>
  )
}

function PackageTile({ pkg }: { pkg: TopUpPackage }) {
  return (
    <RadioGroupPrimitive.Item
      value={pkg.id}
      className="group relative rounded-xl border border-border bg-secondary/40 p-3 text-left outline-none transition-colors motion-reduce:transition-none hover:border-primary/50 focus-visible:ring-2 focus-visible:ring-ring data-[state=checked]:border-primary data-[state=checked]:bg-primary/10"
    >
      {pkg.tag && (
        <span
          className={cn(
            'absolute -top-2 right-2 rounded-full px-2 py-0.5 text-[10px] font-bold',
            pkg.tag === 'Promo' ? 'bg-destructive text-destructive-foreground' : 'bg-accent text-accent-foreground',
          )}
        >
          {pkg.tag}
        </span>
      )}
      <span className="flex items-start justify-between gap-2">
        <span className="font-semibold leading-tight">{pkg.label}</span>
        <span className="grid size-4 shrink-0 place-items-center rounded-full border border-border group-data-[state=checked]:border-primary group-data-[state=checked]:bg-primary">
          <Check className="size-3 text-primary-foreground opacity-0 group-data-[state=checked]:opacity-100" />
        </span>
      </span>
      {pkg.bonus ? (
        <span className="mt-0.5 block text-[11px] text-muted-foreground">{pkg.amount} + {pkg.bonus} bonus</span>
      ) : null}
      <span className="mt-2 block font-display font-bold text-primary">{formatIDR(pkg.price)}</span>
      {pkg.originalPrice && <span className="block text-xs text-muted-foreground line-through">{formatIDR(pkg.originalPrice)}</span>}
    </RadioGroupPrimitive.Item>
  )
}

function PaymentTile({ method, price }: { method: PaymentMethod; price?: number }) {
  const fee = price ? paymentFee(method, price) : null
  return (
    <RadioGroupPrimitive.Item
      value={method.id}
      className="group flex items-center gap-3 rounded-xl border border-border bg-secondary/40 p-3 text-left outline-none transition-colors motion-reduce:transition-none hover:border-primary/50 focus-visible:ring-2 focus-visible:ring-ring data-[state=checked]:border-primary data-[state=checked]:bg-primary/10"
    >
      <span className="grid h-9 w-12 shrink-0 place-items-center rounded-md text-[10px] font-black text-white" style={{ background: method.color }}>
        {method.name.split(' ')[0].slice(0, 5).toUpperCase()}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-semibold">{method.name}</span>
        <span className="block text-xs text-muted-foreground">{method.group}</span>
      </span>
      <span className="text-right text-xs text-muted-foreground">
        {fee !== null ? (fee === 0 ? 'No fee' : `+${formatIDR(fee)}`) : method.feePercent ? `${method.feePercent}% fee` : `+${formatIDR(method.fee)}`}
      </span>
      <span className="grid size-4 shrink-0 place-items-center rounded-full border border-border group-data-[state=checked]:border-primary group-data-[state=checked]:bg-primary">
        <Check className="size-3 text-primary-foreground opacity-0 group-data-[state=checked]:opacity-100" />
      </span>
    </RadioGroupPrimitive.Item>
  )
}

function Summary({
  game,
  pkg,
  method,
  fee,
  total,
  nickname,
  onBuy,
}: {
  game: Game
  pkg?: TopUpPackage
  method?: PaymentMethod
  fee: number
  total: number
  nickname: string | null
  onBuy: () => void
}) {
  const rows = useMemo(
    () => [
      ['Account', nickname ?? '—'],
      ['Item', pkg?.label ?? '—'],
      ['Price', pkg ? formatIDR(pkg.price) : '—'],
      ['Payment', method?.name ?? '—'],
      ['Fee', method && pkg ? formatIDR(fee) : '—'],
    ],
    [nickname, pkg, method, fee],
  )
  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <h2 className="font-display text-lg font-bold">Order summary</h2>
      <p className="text-sm text-muted-foreground">{game.name}</p>
      <dl className="mt-4 space-y-2 text-sm">
        {rows.map(([k, v]) => (
          <div key={k} className="flex justify-between gap-4">
            <dt className="text-muted-foreground">{k}</dt>
            <dd className="truncate text-right">{v}</dd>
          </div>
        ))}
        <div className="flex justify-between gap-4 border-t border-border pt-3">
          <dt className="font-semibold">Total</dt>
          <dd className="font-display text-xl font-bold text-primary">{formatIDR(total)}</dd>
        </div>
      </dl>
      <Button size="lg" className="mt-5 w-full font-semibold hidden lg:inline-flex" onClick={onBuy}>
        <Zap /> Buy now
      </Button>
      <p className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
        <MessageCircle className="size-3.5 text-whatsapp" /> Order details are sent via WhatsApp.
      </p>
    </div>
  )
}
