import { Link, createFileRoute } from '@tanstack/react-router'
import { CheckCircle2, Copy, CreditCard, Loader2, MessageCircle, PackageCheck, QrCode, Send, Zap } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { formatIDR } from '@/lib/catalog'
import { markPaid, orderStatus, useNow, useOrders, type Order, type OrderStatus } from '@/lib/orders'
import { accountLine, receiptMessage, storeWhatsAppLink } from '@/lib/whatsapp'
import { cn } from '@/lib/utils'

export const Route = createFileRoute('/order/$orderId')({
  head: ({ params }) => ({ meta: [{ title: `Order ${params.orderId} — KilatTopUp` }] }),
  component: OrderPage,
})

const pipeline: { key: OrderStatus; label: string; icon: typeof Zap }[] = [
  { key: 'awaiting_payment', label: 'Waiting for payment', icon: CreditCard },
  { key: 'paid', label: 'Payment confirmed', icon: CheckCircle2 },
  { key: 'processing', label: 'Sending to game server', icon: Zap },
  { key: 'success', label: 'Top-up delivered', icon: PackageCheck },
]

function OrderPage() {
  const { orderId } = Route.useParams()
  const orders = useOrders()
  const order = orders?.find((o) => o.id === orderId)
  const live = !!order && orderStatus(order) !== 'success'
  const now = useNow(live)

  if (orders === null) {
    return (
      <div className="mx-auto max-w-2xl px-4 sm:px-6 py-10 space-y-4">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-40 w-full rounded-2xl" />
        <Skeleton className="h-64 w-full rounded-2xl" />
      </div>
    )
  }

  if (!order) {
    return (
      <div className="mx-auto max-w-2xl px-4 sm:px-6 py-20 text-center">
        <h1 className="font-display text-2xl font-bold">Order not found</h1>
        <p className="mt-2 text-muted-foreground">We couldn't find order {orderId} on this device.</p>
        <Button asChild className="mt-6"><Link to="/orders">View my orders</Link></Button>
      </div>
    )
  }

  const status = orderStatus(order, now)
  const stepIndex = pipeline.findIndex((s) => s.key === status)

  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 py-8 space-y-6">
      <div>
        <p className="text-sm text-muted-foreground">Order ID</p>
        <div className="flex items-center gap-2">
          <h1 className="font-display text-2xl sm:text-3xl font-bold">{order.id}</h1>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Copy order ID"
            onClick={() => navigator.clipboard.writeText(order.id).then(() => toast.success('Order ID copied'))}
          >
            <Copy />
          </Button>
        </div>
      </div>

      <section className="rounded-2xl border border-border bg-card p-5 sm:p-6" aria-live="polite">
        <h2 className="sr-only">Status</h2>
        <ol className="space-y-4">
          {pipeline.map((s, i) => {
            const done = i < stepIndex || status === 'success'
            const active = i === stepIndex && status !== 'success'
            return (
              <li key={s.key} className="flex items-center gap-4">
                <span
                  className={cn(
                    'grid size-10 shrink-0 place-items-center rounded-xl border',
                    done && 'border-success bg-success/15 text-success',
                    active && 'border-primary bg-primary/15 text-primary',
                    !done && !active && 'border-border text-muted-foreground',
                  )}
                >
                  {active && s.key !== 'awaiting_payment' ? <Loader2 className="size-5 animate-spin" /> : <s.icon className="size-5" />}
                </span>
                <span className={cn('font-medium', !done && !active && 'text-muted-foreground')}>{s.label}</span>
                {done && <CheckCircle2 className="ml-auto size-4 text-success" />}
              </li>
            )
          })}
        </ol>
      </section>

      {status === 'awaiting_payment' && <PaymentPanel order={order} />}

      {status === 'success' && (
        <section className="rounded-2xl border border-success/40 bg-success/10 p-5 sm:p-6">
          <h2 className="flex items-center gap-2 font-display text-xl font-bold text-success">
            <PackageCheck className="size-6" /> {order.packageLabel} delivered!
          </h2>
          <p className="mt-1 text-sm">Open {order.gameName} to see it on account {accountLine(order)}{order.nickname ? ` (${order.nickname})` : ''}.</p>
          <div className="mt-4 rounded-xl bg-background/60 p-4">
            <p className="flex items-center gap-2 text-xs font-semibold text-whatsapp">
              <MessageCircle className="size-3.5" /> WhatsApp receipt for +{order.whatsapp}
            </p>
            <pre className="mt-2 whitespace-pre-wrap font-sans text-sm text-muted-foreground">{receiptMessage(order)}</pre>
          </div>
          <div className="mt-4 flex flex-wrap gap-3">
            <Button asChild><Link to="/game/$slug" params={{ slug: order.gameSlug }}>Top up again</Link></Button>
            <Button asChild variant="outline"><Link to="/orders">My orders</Link></Button>
          </div>
        </section>
      )}

      <section className="rounded-2xl border border-border bg-card p-5 sm:p-6">
        <h2 className="font-display text-lg font-bold">Details</h2>
        <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-sm">
          <dt className="text-muted-foreground">Game</dt><dd className="text-right">{order.gameName}</dd>
          <dt className="text-muted-foreground">Account</dt><dd className="text-right">{accountLine(order)}{order.nickname && <span className="block text-success">{order.nickname}</span>}</dd>
          <dt className="text-muted-foreground">Item</dt><dd className="text-right">{order.packageLabel}</dd>
          <dt className="text-muted-foreground">Payment</dt><dd className="text-right">{order.paymentName}</dd>
          <dt className="text-muted-foreground">Price</dt><dd className="text-right">{formatIDR(order.price)}</dd>
          <dt className="text-muted-foreground">Fee</dt><dd className="text-right">{formatIDR(order.fee)}</dd>
          <dt className="font-semibold">Total</dt><dd className="text-right font-display text-lg font-bold text-primary">{formatIDR(order.total)}</dd>
        </dl>
        <Button asChild variant="outline" className="mt-5 w-full border-whatsapp/50 text-whatsapp hover:bg-whatsapp/10 hover:text-whatsapp">
          <a href={storeWhatsAppLink(order)} target="_blank" rel="noreferrer">
            <Send /> Send order to WhatsApp
          </a>
        </Button>
      </section>
    </div>
  )
}

function PaymentPanel({ order }: { order: Order }) {
  const isVA = order.paymentId.endsWith('-va') || order.paymentId === 'alfamart'
  const code = `8808${order.createdAt.toString().slice(-10)}`
  return (
    <section className="rounded-2xl border border-primary/40 bg-card p-5 sm:p-6 text-center">
      <h2 className="font-display text-lg font-bold">Pay {formatIDR(order.total)}</h2>
      <p className="text-sm text-muted-foreground">via {order.paymentName}</p>
      {isVA ? (
        <div className="mt-5 rounded-xl bg-secondary p-4">
          <p className="text-xs text-muted-foreground">Payment code</p>
          <p className="font-display text-2xl font-bold tracking-widest">{code}</p>
        </div>
      ) : (
        <div className="mx-auto mt-5 grid size-48 place-items-center rounded-2xl bg-white p-3">
          <FakeQr seed={order.id} />
        </div>
      )}
      <p className="mt-4 text-xs text-muted-foreground">
        Payment is detected automatically. This preview simulates it — tap below to continue.
      </p>
      <Button size="lg" className="mt-4 w-full font-semibold" onClick={() => markPaid(order.id)}>
        <QrCode /> I've paid (demo)
      </Button>
    </section>
  )
}

function FakeQr({ seed }: { seed: string }) {
  const n = 21
  let h = [...seed].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7)
  const cells: boolean[] = []
  for (let i = 0; i < n * n; i++) {
    h = (h * 1103515245 + 12345) >>> 0
    cells.push(((h >>> 16) & 1) === 1)
  }
  const finder = (x: number, y: number) =>
    [[0, 0], [n - 7, 0], [0, n - 7]].some(([fx, fy]) => x >= fx && x < fx + 7 && y >= fy && y < fy + 7)
  const finderOn = (x: number, y: number) => {
    const fx = x < 7 ? 0 : n - 7
    const fy = y < 7 ? 0 : n - 7
    const dx = x - fx
    const dy = y - fy
    return dx === 0 || dy === 0 || dx === 6 || dy === 6 || (dx >= 2 && dx <= 4 && dy >= 2 && dy <= 4)
  }
  return (
    <svg viewBox={`0 0 ${n} ${n}`} className="size-full" role="img" aria-label="Payment QR code">
      {cells.map((on, i) => {
        const x = i % n
        const y = Math.floor(i / n)
        const fill = finder(x, y) ? finderOn(x, y) : on
        return fill ? <rect key={i} x={x} y={y} width={1} height={1} fill="#111" /> : null
      })}
    </svg>
  )
}
