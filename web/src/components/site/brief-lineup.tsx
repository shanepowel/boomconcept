import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Sparkles } from 'lucide-react'
import { CatalogueLabel, SpecialistHoverCard } from '@/components/ds'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import type { CaseStudy, Lineup, TeamMember } from '@/content/types'
import { TextLink } from './blocks'

export function BriefLineup({
  lineups,
  team,
  cases,
  title,
  intro,
}: {
  lineups: Lineup[]
  team: TeamMember[]
  cases: CaseStudy[]
  title: string
  intro?: string
}) {
  if (!lineups.length) return null

  return (
    <section
      id="lineup"
      aria-labelledby="lineup-title"
      data-surface="night"
      className="surface-grain bg-night text-white border-t border-white/10"
    >
      <div className="wrap section-pad">
        <CatalogueLabel code="SIDE A · LINEUP DESK" tone="light">
          Build your team
        </CatalogueLabel>
        <h2 id="lineup-title" className="type-title max-w-[20ch] text-white">
          {title}
        </h2>
        {intro && <p className="mt-4 max-w-[56ch] text-lg text-muted-foreground">{intro}</p>}

        <Tabs
          defaultValue={lineups[0].id}
          orientation="vertical"
          className="mt-10 grid gap-6 lg:grid-cols-[1fr_1.55fr] lg:gap-10"
        >
          <TabsList
            aria-label="Example briefs"
            className="grid h-auto w-full justify-stretch gap-2.5 self-start rounded-none bg-transparent p-0"
          >
            {lineups.map((lineup, idx) => (
              <TabsTrigger
                key={lineup.id}
                value={lineup.id}
                className="group/brief h-auto gap-4 rounded-2xl border border-white/12 bg-white/[0.03] px-5 py-4 group-data-vertical/tabs:justify-between text-left text-base whitespace-normal text-white/85 transition-all hover:border-white/25 hover:bg-white/[0.06] hover:text-white data-active:border-magenta-soft/60 data-active:bg-night-2 data-active:text-white data-active:shadow-[0_16px_38px_-20px_rgba(217,0,112,0.55),inset_0_1px_0_rgba(255,255,255,0.1)]"
              >
                <span className="flex items-baseline gap-3.5">
                  <span className="font-mono text-xs font-bold tracking-[0.12em] text-magenta-soft tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="font-display text-lg font-bold tracking-tight">
                    {lineup.title}
                  </span>
                </span>
                <ArrowRight
                  className="size-4 shrink-0 text-magenta-soft opacity-65 motion-safe:transition-transform group-hover/brief:translate-x-1 group-data-[state=active]/brief:opacity-100"
                  aria-hidden
                />
              </TabsTrigger>
            ))}
          </TabsList>

          {lineups.map((lineup) => {
            const people = lineup.people
              .map((slug) => team.find((person) => person.slug === slug))
              .filter((p): p is TeamMember => Boolean(p))
            const study = cases.find((item) => item.slug === lineup.caseSlug)

            return (
              <TabsContent key={lineup.id} value={lineup.id} className="lineup-panel min-w-0">
                <Card variant="glass" className="p-6 sm:p-8">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold tracking-[0.16em] text-magenta-soft uppercase">
                        <Sparkles className="size-3.5" aria-hidden /> How we’d open this brief
                      </span>
                      <span className="font-mono text-xs text-white/50">
                        {people.length} senior leads + specialist bench
                      </span>
                    </div>

                    <p className="mt-5 font-display text-xl leading-snug font-semibold text-white sm:text-2xl">
                      {lineup.approach}
                    </p>

                    <ul className="mt-4 flex flex-wrap gap-2" aria-label="Disciplines involved">
                      {lineup.disciplines.map((discipline) => (
                        <li key={discipline}>
                          <Badge variant="magenta">{discipline}</Badge>
                        </li>
                      ))}
                    </ul>

                    <ul className="mt-7 grid gap-4 sm:grid-cols-3">
                      {people.map((person) => (
                        <li key={person.slug}>
                          <SpecialistHoverCard person={person}>
                            <Link
                              href={`/about#person-${person.slug}`}
                              className="group flex h-full items-center gap-3.5 rounded-xl border border-white/10 bg-white/[0.03] p-3 transition-all hover:border-magenta-soft/50 hover:bg-white/[0.07] sm:flex-col sm:items-start sm:p-4"
                            >
                              <div className="relative size-14 shrink-0 overflow-hidden rounded-full bg-night-2 ring-2 ring-white/20 transition-all group-hover:ring-magenta-soft sm:size-20">
                                {person.photo.src && (
                                  <Image
                                    src={person.photo.src}
                                    alt=""
                                    fill
                                    sizes="96px"
                                    className="object-cover object-[center_28%] motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105"
                                  />
                                )}
                              </div>
                              <div className="min-w-0">
                                <span className="block font-display text-sm font-bold leading-snug text-white sm:text-base">
                                  {person.fullName}
                                </span>
                                <span className="mt-0.5 block text-xs leading-snug text-white/70">
                                  {person.role}
                                </span>
                                <span className="mt-1.5 hidden font-mono text-[10px] tracking-[0.12em] text-magenta-soft uppercase sm:block">
                                  {person.discipline}
                                </span>
                              </div>
                            </Link>
                          </SpecialistHoverCard>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                      <Button asChild variant="magenta" size="lg">
                        <Link href={`/contact?lineup=${encodeURIComponent(lineup.id)}#form`}>
                          Discuss a brief like this <ArrowRight aria-hidden />
                        </Link>
                      </Button>
                      {study && !study.isExample && (
                        <TextLink href={`/work/${encodeURIComponent(study.slug)}`} light>
                          See related work
                        </TextLink>
                      )}
                    </div>
                  </div>
                </Card>
              </TabsContent>
            )
          })}
        </Tabs>
      </div>
    </section>
  )
}
