import { Link } from '@tanstack/react-router'
import { Zap } from 'lucide-react'
import { cdn, formatIDR, type Game } from '@/lib/catalog'

export function GameCard({ game }: { game: Game }) {
  const from = Math.min(...game.packages.map((p) => p.price))
  return (
    <Link
      to="/game/$slug"
      params={{ slug: game.slug }}
      className="group relative block overflow-hidden rounded-2xl border border-border bg-card outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <div className="aspect-[4/5] overflow-hidden">
        <img
          src={cdn(game.cover, 480)}
          srcSet={`${cdn(game.cover, 320)} 320w, ${cdn(game.cover, 480)} 480w, ${cdn(game.cover, 720)} 720w`}
          sizes="(min-width: 768px) 30vw, 45vw"
          alt=""
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4">
        <span className="inline-flex items-center gap-1 rounded-full bg-primary/15 px-2 py-0.5 text-[10px] sm:text-xs font-semibold text-primary">
          <Zap className="size-3" /> Instant
        </span>
        <h3 className="mt-2 font-display text-lg sm:text-2xl font-bold leading-tight">{game.name}</h3>
        <p className="text-xs sm:text-sm text-muted-foreground">{game.publisher} · {game.currency}</p>
        <p className="mt-1 text-xs sm:text-sm">
          From <span className="font-semibold text-primary">{formatIDR(from)}</span>
        </p>
      </div>
    </Link>
  )
}
