import Link from 'next/link'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Fireworks } from './fireworks'

/**
 * The home hero as a gig poster at night: "BOOM! presents", the promise as the headline act and
 * the whole band on the bill, by craft rather than by name, over a live firework show. People
 * first: nobody plays solo here.
 */

type Fact = { href: string; label: string; strong?: boolean }
type Section = { count: string; label: string }

const short: Record<string, string> = {
  'Client services and account management': 'client services',
  'Medical and scientific writers': 'medical and scientific writers',
  'Creative, copy and design': 'creatives, copywriters and designers',
  Strategists: 'strategists',
}

export function PosterHero({ title, lede, teamSize, sections, facts }: { title: string; lede?: string; teamSize: string; sections: Section[]; facts: Fact[] }) {
  // The last two words of the promise light up in the fuse's colours.
  const words = title.replace(/\.$/, '').split(' ')
  const lead = words.slice(0, -2).join(' ')
  const lit = words.slice(-2).join(' ')
  const band = sections.filter((s) => short[s.label])

  return (
    <section aria-labelledby="poster-title" className="poster">
      <Fireworks className="poster__sky" />
      <div aria-hidden className="poster__shade" />
      <div className="wrap poster__inner">
        <h1 id="poster-title">
          <span className="poster__presents">BOOM! Healthcare Communications presents</span>
          <span className="poster__title">
            {lead} <span className="poster__lit">{lit}</span>
          </span>
        </h1>
        {lede && <p className="poster__lede">{lede}</p>}
        <div className="poster__actions">
          <Button asChild variant="magenta" size="xl">
            <Link href="/contact">Bring us a brief <ArrowRight aria-hidden /></Link>
          </Button>
          <a href="#side-a" className="inline-flex min-h-11 items-center gap-2 font-bold text-white link-underline">How we work <ArrowDown className="size-4" aria-hidden /></a>
        </div>

        <div className="poster__bill">
          <p className="poster__headliners">{teamSize} specialists<span aria-hidden className="poster__dot">·</span>one band</p>
          {band.length > 0 && (
            <p className="poster__support">
              {band.map((s, i) => (
                <span key={s.label}>{s.count} {short[s.label]}{i < band.length - 1 && <span aria-hidden> ·</span>}</span>
              ))}
            </p>
          )}
          <p className="poster__more">No solo acts. We work together, win together and celebrate together.</p>
        </div>

        <ul className="poster__dates" aria-label="BOOM! at a glance">
          {facts.map((f) => (
            <li key={f.label}><Link href={f.href} className={f.strong ? 'is-strong' : undefined}>{f.label}</Link></li>
          ))}
        </ul>
      </div>
    </section>
  )
}
