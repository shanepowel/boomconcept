import Link from 'next/link'
import { ArrowDown, ArrowRight, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Fireworks } from './fireworks'
import { TickerToggle } from './ticker-toggle'

/**
 * The home hero: full-bleed concert sky behind the chameleon header, one fearless promise,
 * one clear action, over live interactive fireworks.
 */
export function PosterHero({ title, lede }: { title: string; lede?: string }) {
  const words = title.replace(/\.$/, '').split(' ')
  const lead = words.slice(0, -2).join(' ')
  const lit = words.slice(-2).join(' ')

  return (
    <section
      aria-labelledby="poster-title"
      data-hero-theme="dark"
      data-surface="stage"
      className="poster"
    >
      <Fireworks className="poster__sky" />
      <div aria-hidden className="poster__shade" />
      <div className="wrap poster__inner">
        <h1 id="poster-title">
          <span className="poster__presents">
            <span aria-hidden className="inline-block size-2 rounded-full bg-magenta-soft shadow-[0_0_12px_#ff5fae]" />
            BOOM! Healthcare Communications
          </span>
          <span className="poster__title">
            {lead} <span className="poster__lit">{lit}</span>
          </span>
        </h1>
        {lede && <p className="poster__lede">{lede}</p>}
        <div className="poster__actions">
          <Button asChild variant="magenta" size="xl">
            <Link href="/contact">
              Bring us a brief <ArrowRight aria-hidden />
            </Link>
          </Button>
          <Button asChild variant="glass" size="xl">
            <a href="#band">
              Meet the band <ArrowDown className="size-4" aria-hidden />
            </a>
          </Button>
        </div>
        <p
          aria-hidden="true"
          className="mt-10 hidden items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-white/45 uppercase motion-reduce:hidden lg:inline-flex"
        >
          <Sparkles className="size-3 text-magenta-soft" /> Click anywhere in the sky to launch a firework
        </p>
      </div>
    </section>
  )
}

/** The credentials as a slow studio tape ticker under the hero. */
export function FactsTicker({ facts }: { facts: { href: string; label: string }[] }) {
  const row = (hidden?: boolean) => (
    <ul className="ticker__row" aria-hidden={hidden || undefined}>
      {facts.map((f) => (
        <li key={f.label}>
          {hidden ? <span>{f.label}</span> : <Link href={f.href}>{f.label}</Link>}
          <span aria-hidden className="ticker__spark">✶</span>
        </li>
      ))}
    </ul>
  )
  return (
    <nav aria-label="BOOM! at a glance" className="ticker">
      <div className="ticker__track">
        {row()}
        {row(true)}
      </div>
      <TickerToggle />
    </nav>
  )
}
