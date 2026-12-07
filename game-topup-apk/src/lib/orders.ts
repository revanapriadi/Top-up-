/**
 * Milestone 1 order store: orders live in the browser's localStorage and the
 * automatic fulfillment pipeline is simulated from timestamps. A later milestone
 * replaces this with Netlify Database, a payment gateway webhook and a
 * top-up supplier API (see PLAN.md).
 */
import { useEffect, useState } from 'react'

export type Order = {
  id: string
  gameSlug: string
  gameName: string
  currency: string
  packageId: string
  packageLabel: string
  accountIds: Record<string, string>
  nickname: string | null
  paymentId: string
  paymentName: string
  price: number
  fee: number
  total: number
  whatsapp: string
  createdAt: number
  paidAt?: number
}

export type OrderStatus = 'awaiting_payment' | 'paid' | 'processing' | 'success'

const KEY = 'kilat-orders'
const EVENT = 'kilat-orders-changed'

function read(): Order[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '[]') as Order[]
  } catch {
    return []
  }
}

function write(orders: Order[]) {
  localStorage.setItem(KEY, JSON.stringify(orders))
  window.dispatchEvent(new Event(EVENT))
}

export function createOrder(input: Omit<Order, 'id' | 'createdAt'>): Order {
  const now = Date.now()
  const id = `KT${now.toString(36).toUpperCase()}${Math.floor(Math.random() * 90 + 10)}`
  const order: Order = { ...input, id, createdAt: now }
  write([order, ...read()])
  return order
}

export function markPaid(id: string) {
  write(read().map((o) => (o.id === id ? { ...o, paidAt: Date.now() } : o)))
}

export function orderStatus(order: Order, now = Date.now()): OrderStatus {
  if (!order.paidAt) return 'awaiting_payment'
  const elapsed = now - order.paidAt
  if (elapsed < 2000) return 'paid'
  if (elapsed < 5000) return 'processing'
  return 'success'
}

/** Client-only hook: returns null until localStorage has been read after hydration. */
export function useOrders() {
  const [orders, setOrders] = useState<Order[] | null>(null)
  useEffect(() => {
    const sync = () => setOrders(read())
    sync()
    window.addEventListener(EVENT, sync)
    window.addEventListener('storage', sync)
    return () => {
      window.removeEventListener(EVENT, sync)
      window.removeEventListener('storage', sync)
    }
  }, [])
  return orders
}

/** Re-renders every `ms` while `active` so status steps advance on screen. */
export function useNow(active: boolean, ms = 500) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    if (!active) return
    const t = setInterval(() => setNow(Date.now()), ms)
    return () => clearInterval(t)
  }, [active, ms])
  return now
}
