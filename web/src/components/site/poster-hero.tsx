import Image from 'next/image'
import Link from 'next/link'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { TeamMember } from '@/content/types'
import { HUES } from './page-burst'

/**
 * The home hero as a gig poster: "BOOM! presents", the promise as the headline act, the
 * leadership on the bill, the rest of the band as the supporting line, and the tour dates.
 * The spark draws itself once on load, then rests (static under reduced motion).
 */

type Fact = { href: string; label: string; strong?: boolean }

function PosterSpark() {
  const colours = HUES.brand
  const rays = Array.from({ length: 38 }, (_, i) => {
    const angle = (i / 38) * Math.PI * 2 + ((i * 7) % 5) * 0.012
    const length = 96 + (((i * 37) % 13) / 13) * 188
    return { angle, length, colour: colours[i % colours.length], width: 4 + ((i * 3) % 4) }
  })
  return (
    <svg viewBox="-300 -300 600 600" aria-hidden="true" focusable="false" className="poster-spark">
      {rays.map((r, i) => (
        <line
          key={i}
          x1={Math.cos(r.angle) * 34}
          y1={Math.sin(r.angle) * 34}
          x2={Math.cos(r.angle) * r.length}
          y2={Math.sin(r.angle) * r.length}
          stroke={r.colour}
          strokeWidth={r.width}
          strokeLinecap="round"
          pathLength={1}
          className="poster-spark__ray"
          style={{ '--i': i % 12 } as React.CSSProperties}
        />
      ))}
    </svg>
  )
}

export function PosterHero({
  title,
  lede,
  team,
  teamSize,
  facts,
}: {
  title: string
  lede?: string
  team: TeamMember[]
  teamSize: string
  facts: Fact[]
}) {
  // The last two words of the promise light up in the spark's colours.
  const words = title.replace(/\.$/, '').split(' ')
  const lead = words.slice(0, -2).join(' ')
  const lit = words.slice(-2).join(' ')
  const founder = team.find((m) => m.isFounder)
  const ordered = founder ? [founder, ...team.filter((m) => m !== founder)] : team
  const headliners = ordered.slice(0, 3)
  const support = ordered.slice(3)
  const more = Math.max(0, (Number.parseInt(teamSize, 10) || 0) - ordered.length)

  return (
    <section aria-labelledby="poster-title" className="poster">
      <PosterSpark />
      <div className="wrap poster__inner">
        <p className="poster__presents">BOOM! Healthcare Communications presents</p>
        <h1 id="poster-title" className="poster__title">
          {lead} <span className="poster__lit">{lit}</span>
        </h1>
        {lede && <p className="poster__lede">{lede}</p>}
        <div className="poster__actions">
          <Button asChild variant="magenta" size="xl">
            <Link href="/contact">Bring us a brief <ArrowRight aria-hidden /></Link>
          </Button>
          <a href="#side-a" className="inline-flex min-h-11 items-center gap-2 font-bold text-ink link-underline">How we work <ArrowDown className="size-4" aria-hidden /></a>
          <Link href="/about#band" className="poster__faces" aria-label="Meet the band">
            {ordered.slice(0, 5).map((m) => (
              <Image key={m.slug} src={m.photo.src} alt="" width={120} height={120} sizes="72px" className="poster__face" />
            ))}
          </Link>
        </div>

        <div className="poster__bill" aria-label="The band">
          <p className="poster__headliners">
            {headliners.map((m, i) => (
              <span key={m.slug}>
                <Link href={`/about#person-${m.slug}`}>{m.fullName}</Link>
                {i < headliners.length - 1 && <span aria-hidden className="poster__dot">·</span>}
              </span>
            ))}
          </p>
          {support.length > 0 && (
            <p className="poster__support">
              {support.map((m, i) => (
                <span key={m.slug}>
                  <Link href={`/about#person-${m.slug}`}>{m.fullName}</Link>
                  {i < support.length - 1 && ' ·'}
                </span>
              ))}
            </p>
          )}
          {more > 0 && <p className="poster__more">with {more} more specialists in insight, strategy, science and creative</p>}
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
