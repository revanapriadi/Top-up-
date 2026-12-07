import { Link } from '@tanstack/react-router'
import { Gamepad2, Home, MessageCircle, ReceiptText } from 'lucide-react'
import { Brand } from './brand'
import { contactStoreLink } from '@/lib/whatsapp'
import { cn } from '@/lib/utils'

const nav = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/games', label: 'Games', icon: Gamepad2 },
  { to: '/orders', label: 'Orders', icon: ReceiptText },
] as const

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto max-w-content px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Brand />
          <nav className="hidden md:flex items-center gap-1" aria-label="Main">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: item.to === '/' }}
                className="px-3 py-2 rounded-md text-sm font-medium text-muted-foreground hover:text-foreground transition-colors motion-reduce:transition-none data-[status=active]:text-primary"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={contactStoreLink()}
              target="_blank"
              rel="noreferrer"
              className="ml-2 inline-flex items-center gap-2 rounded-full bg-whatsapp/15 px-4 py-2 text-sm font-semibold text-whatsapp hover:bg-whatsapp/25 transition-colors"
            >
              <MessageCircle className="size-4" /> WhatsApp CS
            </a>
          </nav>
        </div>
      </header>

      <main className="flex-1 pb-24 md:pb-0">{children}</main>

      <footer className="hidden md:block border-t border-border/60 py-8 text-sm text-muted-foreground">
        <div className="mx-auto max-w-content px-4 sm:px-6 flex flex-wrap justify-between gap-4">
          <p>© {new Date().getFullYear()} KilatTopUp. Instant game top-up, 24/7.</p>
          <p>Game names are trademarks of their respective publishers.</p>
        </div>
      </footer>

      <nav
        aria-label="App"
        className="md:hidden fixed inset-x-0 bottom-0 z-40 border-t border-border/60 bg-card/95 backdrop-blur-xl pb-safe"
      >
        <div className="grid grid-cols-4">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === '/' }}
              className={cn(
                'flex flex-col items-center gap-1 py-2.5 text-[11px] font-medium text-muted-foreground',
                'data-[status=active]:text-primary',
              )}
            >
              <item.icon className="size-5" />
              {item.label}
            </Link>
          ))}
          <a
            href={contactStoreLink()}
            target="_blank"
            rel="noreferrer"
            className="flex flex-col items-center gap-1 py-2.5 text-[11px] font-medium text-whatsapp"
          >
            <MessageCircle className="size-5" />
            Help
          </a>
        </div>
      </nav>
    </div>
  )
}
