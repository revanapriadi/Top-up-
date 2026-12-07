import { Link, createFileRoute } from '@tanstack/react-router'
import { BadgeCheck, Clock, CreditCard, MessageCircle, ShieldCheck, Smartphone, Zap } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { GameCard } from '@/components/app/game-card'
import { cdn, games } from '@/lib/catalog'

export const Route = createFileRoute('/')({
  component: Home,
})

const steps = [
  { icon: Smartphone, title: 'Masukan ID', body: 'Kami melakukan cek Nickname game Anda secara otomatis sehingga pengisian saldo tidak akan pernah masuk ke akun yang salah.' },
  { icon: CreditCard, title: 'Bayar melalui RIS atau e-wallet', body: 'DANA, GoPay, OVO, ShopeePay, bank virtual accounts.' },
  { icon: Zap, title: 'Pesanan dikirim otomatis', body: 'Setelah pembayaran dikonfirmasi, pesanan akan langsung masuk ke Server Game' },
  { icon: MessageCircle, title: 'Struk ada di WhatsApp', body: 'Detail pesanan Anda dan bukti pesanan akan dikirimkan ke WhatsApp.' },
]

function Home() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-border/60">
        <img
          src={cdn('/img/hero.png', 1600)}
          srcSet={`${cdn('/img/hero.png', 800)} 800w, ${cdn('/img/hero.png', 1600)} 1600w`}
          sizes="100vw"
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-right opacity-60 md:opacity-100"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/10" />
        <div className="relative mx-auto max-w-content px-4 sm:px-6 py-14 md:py-24">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            <span className="size-1.5 rounded-full bg-primary animate-pulse motion-reduce:animate-none" />
            Pesanan Otomatis · buka 24jam
          </span>
          <h1 className="mt-5 max-w-xl font-display text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.05] tracking-tight">
            Top up dalam hitungan detik. <span className="text-primary text-glow">Coba sekarang</span>
          </h1>
          <p className="mt-5 max-w-lg text-base sm:text-lg text-muted-foreground">
            Diamond dan UC untuk Mobile Legends, Free Fire, dan PUBG Mobile.
Dikirim secara otomatis setelah pembayaran, dengan bukti pembayaran dikirim ke WhatsApp Anda.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="font-semibold">
              <Link to="/games">
                <Zap /> Top up Sekarang
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/orders">Lacak pesanan</Link>
            </Button>
          </div>
          <dl className="mt-10 grid max-w-md grid-cols-3 gap-4">
            {[
              ['3 sec', 'avg. delivery'],
              ['120K+', 'orders done'],
              ['4.9★', 'player rating'],
            ].map(([v, l]) => (
              <div key={l}>
                <dt className="sr-only">{l}</dt>
                <dd className="font-display text-2xl font-bold">{v}</dd>
                <dd className="text-xs text-muted-foreground">{l}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mx-auto max-w-content px-4 sm:px-6 py-12" aria-labelledby="games-heading">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 id="games-heading" className="font-display text-2xl sm:text-3xl font-bold">Game Populer</h2>
            <p className="text-sm text-muted-foreground">Pilih game untuk melihat seluruh paket</p>
          </div>
          <Link to="/games" className="text-sm font-semibold text-primary hover:underline">Lihat</Link>
        </div>
        <div className="mt-6 grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-6">
          {games.map((g) => (
            <GameCard key={g.slug} game={g} />
          ))}
        </div>
      </section>

      <section className="border-y border-border/60 bg-card/40 bg-grid" aria-labelledby="how-heading">
        <div className="mx-auto max-w-content px-4 sm:px-6 py-12 grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div>
            <h2 id="how-heading" className="font-display text-2xl sm:text-3xl font-bold">Otomatis, dari Awal sampai Selesai</h2>
            <p className="mt-2 text-muted-foreground">Tanpa perlu chat dengan admin, Tanpa perlu screnshoot bukti pembayaran.</p>
            <ol className="mt-8 grid gap-4 sm:grid-cols-2">
              {steps.map((s, i) => (
                <li key={s.title} className="rounded-2xl border border-border bg-card p-5">
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-xl bg-primary/15 text-primary">
                      <s.icon className="size-5" />
                    </span>
                    <span className="font-display text-sm text-muted-foreground">Langkah Langkah {i + 1}</span>
                  </div>
                  <h3 className="mt-4 font-semibold">{s.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
          <WhatsAppPreview />
        </div>
      </section>

      <section className="mx-auto max-w-content px-4 sm:px-6 py-12 grid gap-4 sm:grid-cols-3">
        {[
          { icon: ShieldCheck, title: 'Official & safe', body: 'Top-ups go through official channels. Your account password is never needed.' },
          { icon: Clock, title: 'Always open', body: 'Order at 3 a.m. before a ranked push. Automatic delivery never sleeps.' },
          { icon: BadgeCheck, title: 'Refund guarantee', body: 'If delivery fails, your money goes back to your balance automatically.' },
        ].map((f) => (
          <div key={f.title} className="flex gap-4 rounded-2xl border border-border p-5">
            <f.icon className="size-6 shrink-0 text-accent" />
            <div>
              <h3 className="font-semibold">{f.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{f.body}</p>
            </div>
          </div>
        ))}
      </section>
    </>
  )
}

function WhatsAppPreview() {
  return (
    <figure className="mx-auto w-full max-w-sm rounded-[2rem] border border-border bg-background p-3 shadow-2xl shadow-primary/10">
      <div className="flex items-center gap-3 rounded-t-[1.5rem] bg-whatsapp/90 px-4 py-3 text-background">
        <span className="grid size-9 place-items-center rounded-full bg-background/20">
          <Zap className="size-4" />
        </span>
        <div>
          <p className="text-sm font-bold leading-none">DenaraTopUp</p>
          <p className="text-[11px] opacity-80">Akun Bisnis</p>
        </div>
      </div>
      <div className="space-y-2 rounded-b-[1.5rem] bg-card p-4 text-sm">
        <div className="max-w-[85%] rounded-xl rounded-tl-none bg-secondary px-3 py-2">
          <p className="font-semibold">Pembayaran diterima💳</p>
          <p className="text-muted-foreground">Pesanan KT8F2Q1 · 568 Diamonds dikirimkan ke 123456789 (2345).</p>
          <p className="mt-1 text-right text-[10px] text-muted-foreground">21:04</p>
        </div>
        <div className="max-w-[85%] rounded-xl rounded-tl-none bg-secondary px-3 py-2">
          <p className="font-semibold">✅ Top-up successful!</p>
          <p className="text-muted-foreground">568 Diamonds diterina di Mobile Legends account ShadowRyu_345. GG!</p>
          <p className="mt-1 text-right text-[10px] text-muted-foreground">21:04</p>
        </div>
      </div>
      <figcaption className="mt-3 text-center text-xs text-muted-foreground">setiap pembeli menerima pemberitahuan seperti ini</figcaption>
    </figure>
  )
}
