import { createFileRoute } from '@tanstack/react-router'
import { GameCard } from '@/components/app/game-card'
import { games } from '@/lib/catalog'

export const Route = createFileRoute('/games')({
  head: () => ({ meta: [{ title: 'Pilihan Game— DenaraTopUp' }] }),
  component: GamesPage,
})

function GamesPage() {
  return (
    <div className="mx-auto max-w-content px-4 sm:px-6 py-10">
      <h1 className="font-display text-3xl font-bold">Pilihan Game</h1>
      <p className="mt-1 text-muted-foreground">Top Up Terpercaya Pilihan Top.</p>
      <div className="mt-8 grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-6">
        {games.map((g) => (
          <GameCard key={g.slug} game={g} />
        ))}
      </div>
      <p className="mt-10 rounded-2xl border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
        (!)Tambahan game lain nya akan ditambahkan seiiring update website
      </p>
    </div>
  )
}
