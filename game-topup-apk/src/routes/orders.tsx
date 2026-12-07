import { Link, createFileRoute } from '@tanstack/react-router'
import { ChevronRight, ReceiptText } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { formatIDR } from '@/lib/catalog'
import { orderStatus, useOrders, type OrderStatus } from '@/lib/orders'
import { cn } from '@/lib/utils'

export const Route = createFileRoute('/orders')({
  head: () => ({ meta: [{ title: 'My orders — KilatTopUp' }] }),
  component: OrdersPage,
})

const statusLabel: Record<OrderStatus, { text: string; className: string }> = {
  awaiting_payment: { text: 'Unpaid', className: 'bg-primary/15 text-primary' },
  paid: { text: 'Paid', className: 'bg-accent/15 text-accent' },
  processing: { text: 'Processing', className: 'bg-accent/15 text-accent' },
  success: { text: 'Success', className: 'bg-success/15 text-success' },
}

function OrdersPage() {
  const orders = useOrders()
  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 py-10">
      <h1 className="font-display text-3xl font-bold">My orders</h1>
      <p className="mt-1 text-muted-foreground">Orders placed on this device.</p>

      {orders === null ? (
        <div className="mt-6 space-y-3">
          {[0, 1, 2].map((i) => <Skeleton key={i} className="h-20 w-full rounded-2xl" />)}
        </div>
      ) : orders.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-border p-10 text-center">
          <ReceiptText className="mx-auto size-10 text-muted-foreground" />
          <p className="mt-4 font-semibold">No orders yet</p>
          <p className="text-sm text-muted-foreground">Your top-ups will appear here.</p>
          <Button asChild className="mt-6"><Link to="/games">Top up now</Link></Button>
        </div>
      ) : (
        <ul className="mt-6 space-y-3">
          {orders.map((o) => {
            const s = statusLabel[orderStatus(o)]
            return (
              <li key={o.id}>
                <Link
                  to="/order/$orderId"
                  params={{ orderId: o.id }}
                  className="flex items-center gap-4 rounded-2xl border border-border bg-card p-4 outline-none hover:border-primary/50 focus-visible:ring-2 focus-visible:ring-ring transition-colors"
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold">{o.packageLabel} · {o.gameName}</p>
                    <p className="text-xs text-muted-foreground">
                      {o.id} · {new Date(o.createdAt).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' })}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-display font-bold">{formatIDR(o.total)}</p>
                    <span className={cn('inline-block rounded-full px-2 py-0.5 text-[11px] font-semibold', s.className)}>{s.text}</span>
                  </div>
                  <ChevronRight className="size-4 text-muted-foreground" />
                </Link>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
