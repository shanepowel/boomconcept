import Link from 'next/link'
import { Card } from '@/components/ui/card'
import { Eyebrow } from './blocks'

/** `id` gives a section a stable anchor other pages can link to; otherwise it is numbered (s1, s2…). */
export type LegalSection = { heading: string; body: React.ReactNode; id?: string }

export function LegalPage({
  eyebrow,
  title,
  intro,
  updated,
  sections,
}: {
  eyebrow: string
  title: string
  intro: React.ReactNode
  updated?: string
  sections: LegalSection[]
}) {
  return (
    <section data-surface="paper" className="wrap section-pad">
      <div className="grid gap-[clamp(32px,6vw,96px)] lg:grid-cols-[4fr_8fr]">
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="type-title">{title}</h1>
          {updated ? (
            <p className="mt-4 font-mono text-xs text-muted-foreground uppercase">
              Last updated {updated}
            </p>
          ) : null}
          <nav aria-label="Sections" className="mt-8 hidden border-t-2 border-ink pt-4 lg:block">
            <ol className="space-y-2 text-[15px]">
              {sections.map((s, i) => (
                <li key={s.heading}>
                  <a href={`#${s.id ?? `s${i + 1}`}`} className="flex items-baseline gap-2 py-1 font-medium text-ink/85 hover:text-magenta">
                    <span className="font-mono text-xs text-magenta tabular-nums">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span>{s.heading}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <p className="mt-8 text-sm">
            <Link href="/terms" className="mr-4 font-bold text-ink link-underline">
              Terms
            </Link>
            <Link href="/privacy" className="mr-4 font-bold text-ink link-underline">
              Privacy
            </Link>
            <Link href="/cookies" className="font-bold text-ink link-underline">
              Cookies
            </Link>
          </p>
        </aside>
        <div className="max-w-[68ch]">
          <Card className="bg-warm p-6 text-[16px] text-ink">{intro}</Card>
          <ol className="mt-10 space-y-10">
            {sections.map((s, i) => (
              <li key={s.heading} id={s.id ?? `s${i + 1}`} className="scroll-mt-28 border-t border-border pt-6">
                <h2 className="font-display text-2xl font-bold text-ink">
                  <span className="mr-2 font-mono text-base text-magenta tabular-nums">
                    {String(i + 1).padStart(2, '0')}.
                  </span>
                  {s.heading}
                </h2>
                <div className="mt-3 space-y-3 text-[16px] leading-relaxed text-body">{s.body}</div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
