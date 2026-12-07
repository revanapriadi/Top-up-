import { STORE_NAME, STORE_WHATSAPP, formatIDR } from './catalog'
import type { Order } from './orders'

/** Normalise an Indonesian phone number (08xx / +628xx / 628xx) to 628xx. */
export function normalizePhone(input: string) {
  const digits = input.replace(/\D/g, '')
  if (digits.startsWith('0')) return `62${digits.slice(1)}`
  return digits
}

export function accountLine(order: Order) {
  const ids = Object.values(order.accountIds)
  return ids.length > 1 ? `${ids[0]} (${ids.slice(1).join(' ')})` : (ids[0] ?? '')
}

export function orderMessage(order: Order) {
  return [
    `*New order — ${STORE_NAME}*`,
    ``,
    `Order ID: ${order.id}`,
    `Game: ${order.gameName}`,
    `Item: ${order.packageLabel}`,
    `Account: ${accountLine(order)}${order.nickname ? ` — ${order.nickname}` : ''}`,
    `Payment: ${order.paymentName}`,
    `Total: ${formatIDR(order.total)}`,
    `Buyer WhatsApp: +${order.whatsapp}`,
  ].join('\n')
}

export function receiptMessage(order: Order) {
  return [
    `✅ *${STORE_NAME}* — Top-up successful!`,
    ``,
    `${order.packageLabel} has been sent to ${order.gameName} account ${accountLine(order)}${order.nickname ? ` (${order.nickname})` : ''}.`,
    `Order ID: ${order.id}`,
    `Paid: ${formatIDR(order.total)} via ${order.paymentName}`,
    ``,
    `Thanks for topping up with us! ⚡`,
  ].join('\n')
}

/** Opens a WhatsApp chat with the store admin, prefilled with the order. */
export function storeWhatsAppLink(order: Order) {
  return `https://wa.me/${STORE_WHATSAPP}?text=${encodeURIComponent(orderMessage(order))}`
}

export function contactStoreLink(text = `Hi ${STORE_NAME}, I need help with my top-up.`) {
  return `https://wa.me/${STORE_WHATSAPP}?text=${encodeURIComponent(text)}`
}
