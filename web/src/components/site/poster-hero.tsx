import Link from 'next/link'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Fireworks } from './fireworks'

/**
 * The home hero: the promise, one line on what we do, one action, over a live firework show.
 * Everything else on the old poster (the band, the credentials) has its own place further down.
 */
export function PosterHero({ title, lede }: { title: string; lede?: string }) {
  // The last two words of the promise light up in the fuse's colours.
  const words = title.replace(/\.$/, '').split(' ')
  const lead = words.slice(0, -2).join(' ')
  const lit = words.slice(-2).join(' ')

  return (
    <section aria-labelledby="poster-title" className="poster">
      <Fireworks className="poster__sky" />
      <div aria-hidden className="poster__shade" />
      <div className="wrap poster__inner">
        <h1 id="poster-title">
          <span className="poster__presents">BOOM! Healthcare Communications</span>
          <span className="poster__title">
            {lead} <span className="poster__lit">{lit}</span>
          </span>
        </h1>
        {lede && <p className="poster__lede">{lede}</p>}
        <div className="poster__actions">
          <Button asChild variant="magenta" size="xl">
            <Link href="/contact">Bring us a brief <ArrowRight aria-hidden /></Link>
          </Button>
          <a href="#band" className="inline-flex min-h-11 items-center gap-2 font-bold text-white link-underline">Meet the band <ArrowDown className="size-4" aria-hidden /></a>
        </div>
      </div>
    </section>
  )
}

/** The credentials as a slow ticker under the hero: one line, out of the way, easy to scan. */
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
    </nav>
  )
}
