import { Link } from '@tanstack/react-router'
import { STORE_NAME } from '@/lib/catalog'

export function LogoMark({ className = 'size-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="9" fill="var(--primary)" />
      <path d="M18.5 4 8 18h7l-2 10 11-15h-7l1.5-9Z" fill="var(--primary-foreground)" />
    </svg>
  )
}

export function Brand() {
  return (
    <Link to="/" className="flex items-center gap-2 rounded-md focus-visible:ring-2 focus-visible:ring-ring outline-none">
      <LogoMark />
      <span className="font-display text-xl font-bold tracking-tight">
        Kilat<span className="text-primary">TopUp</span>
      </span>
      <span className="sr-only">{STORE_NAME} home</span>
    </Link>
  )
}
