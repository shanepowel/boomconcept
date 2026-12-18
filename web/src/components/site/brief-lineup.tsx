'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Sparkles, UserCheck } from 'lucide-react'
import { CatalogueLabel, SpecialistHoverCard } from '@/components/ds'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import type { CaseStudy, Lineup, TeamMember } from '@/content/types'
import { TextLink } from './blocks'

/**
 * The Studio Lineup Desk:
 * - On mobile (< lg): Horizontal swipeable brief selector pills directly above the active card
 *   so switching briefs updates right in the viewport without vertical scrolling, and tapping a
 *   specialist opens an accessible bio modal.
 * - On desktop (lg+): Vertical studio rack beside the glassmorphic lineup stage with HoverCards.
 */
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
  const [selectedId, setSelectedId] = useState(lineups[0]?.id ?? '')
  const [bioModal, setBioModal] = useState<TeamMember | null>(null)

  if (!lineups.length) return null

  const activeLineup = lineups.find((l) => l.id === selectedId) ?? lineups[0]
  const people = activeLineup.people
    .map((slug) => team.find((person) => person.slug === slug))
    .filter((p): p is TeamMember => Boolean(p))
  const study = cases.find((item) => item.slug === activeLineup.caseSlug)

  return (
    <section
      id="lineup"
      aria-labelledby="lineup-title"
      data-surface="night"
      className="surface-grain border-t border-white/10 bg-night text-white"
    >
      <div className="wrap section-pad">
        <CatalogueLabel code="SIDE A · LINEUP DESK" tone="light">
          Build your team
        </CatalogueLabel>
        <h2 id="lineup-title" className="type-title max-w-[20ch] text-white">
          {title}
        </h2>
        {intro && <p className="mt-4 max-w-[56ch] text-lg text-muted-foreground">{intro}</p>}

        <div className="mt-8 grid gap-5 lg:mt-10 lg:grid-cols-[1fr_1.55fr] lg:gap-10">
          {/* Brief Selector: Horizontal swipeable pill deck on mobile, vertical rack on desktop */}
          <div
            role="tablist"
            aria-label="Example briefs"
            className="-mx-5 flex gap-2.5 overflow-x-auto px-5 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0"
          >
            {lineups.map((lineup, idx) => {
              const active = lineup.id === activeLineup.id
              return (
                <button
                  key={lineup.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedId(lineup.id)}
                  className={`group/brief flex shrink-0 items-center justify-between gap-3 rounded-2xl border text-left transition-all max-lg:max-w-[78vw] max-lg:px-4 max-lg:py-3 lg:w-full lg:px-5 lg:py-4 ${
                    active
                      ? 'border-magenta-soft/65 bg-night-2 text-white shadow-[0_14px_34px_-18px_rgba(217,0,112,0.6),inset_0_1px_0_rgba(255,255,255,0.12)]'
                      : 'border-white/12 bg-white/[0.03] text-white/80 hover:border-white/25 hover:bg-white/[0.06] hover:text-white'
                  }`}
                >
                  <span className="flex items-baseline gap-2.5 lg:gap-3.5">
                    <span className="font-mono text-xs font-bold tracking-[0.12em] text-magenta-soft tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="font-display text-sm font-bold tracking-tight sm:text-base lg:text-lg">
                      {lineup.title}
                    </span>
                  </span>
                  <ArrowRight
                    className={`hidden size-4 shrink-0 text-magenta-soft transition-transform lg:block ${
                      active ? 'translate-x-0.5 opacity-100' : 'opacity-50 group-hover/brief:translate-x-1'
                    }`}
                    aria-hidden
                  />
                </button>
              )
            })}
          </div>

          {/* Active Lineup Stage */}
          <div key={activeLineup.id} role="tabpanel" className="lineup-panel min-w-0">
            <Card variant="glass" className="p-5 sm:p-8">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold tracking-[0.16em] text-magenta-soft uppercase">
                    <Sparkles className="size-3.5" aria-hidden /> How we’d open this brief
                  </span>
                  <span className="font-mono text-xs text-white/55">
                    {people.length} senior leads + specialist bench
                  </span>
                </div>

                <p className="mt-5 font-display text-lg leading-snug font-semibold text-white sm:text-2xl">
                  {activeLineup.approach}
                </p>

                <ul className="mt-4 flex flex-wrap gap-2" aria-label="Disciplines involved">
                  {activeLineup.disciplines.map((discipline) => (
                    <li key={discipline}>
                      <Badge variant="magenta">{discipline}</Badge>
                    </li>
                  ))}
                </ul>

                <ul className="mt-6 grid gap-3 sm:mt-7 sm:grid-cols-3 sm:gap-4">
                  {people.map((person) => (
                    <li key={person.slug}>
                      {/* Desktop: HoverCard + direct link */}
                      <div className="hidden lg:block h-full">
                        <SpecialistHoverCard person={person}>
                          <Link
                            href={`/about#person-${person.slug}`}
                            className="group flex h-full flex-col items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4 transition-all hover:border-magenta-soft/50 hover:bg-white/[0.07]"
                          >
                            <div className="relative size-20 shrink-0 overflow-hidden rounded-full bg-night-2 ring-2 ring-white/20 transition-all group-hover:ring-magenta-soft">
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
                              <span className="block font-display text-base font-bold leading-snug text-white">
                                {person.fullName}
                              </span>
                              <span className="mt-0.5 block text-xs leading-snug text-white/70">
                                {person.role}
                              </span>
                              <span className="mt-1.5 block font-mono text-[10px] tracking-[0.12em] text-magenta-soft uppercase">
                                {person.discipline}
                              </span>
                            </div>
                          </Link>
                        </SpecialistHoverCard>
                      </div>

                      {/* Mobile / Tablet: Tap to open instant Bio Dialog */}
                      <button
                        type="button"
                        onClick={() => setBioModal(person)}
                        className="flex w-full items-center gap-3.5 rounded-xl border border-white/12 bg-white/[0.04] p-3 text-left transition-colors active:bg-white/[0.1] sm:flex-col sm:items-start sm:p-4 lg:hidden"
                      >
                        <div className="relative size-13 shrink-0 overflow-hidden rounded-full bg-night-2 ring-2 ring-magenta-soft/45 sm:size-16">
                          {person.photo.src && (
                            <Image
                              src={person.photo.src}
                              alt=""
                              fill
                              sizes="80px"
                              className="object-cover object-[center_28%]"
                            />
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <span className="block font-display text-sm font-bold leading-snug text-white sm:text-base">
                            {person.fullName}
                          </span>
                          <span className="mt-0.5 block text-xs leading-snug text-white/70">
                            {person.role}
                          </span>
                          <span className="mt-1 inline-flex items-center gap-1 font-mono text-[10px] tracking-[0.12em] text-magenta-soft uppercase">
                            <UserCheck className="size-3" aria-hidden /> Tap for bio
                          </span>
                        </div>
                      </button>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5 sm:mt-7">
                  <Button asChild variant="magenta" size="lg" className="max-sm:w-full">
                    <Link href={`/contact?lineup=${encodeURIComponent(activeLineup.id)}#form`}>
                      Discuss a brief like this <ArrowRight aria-hidden />
                    </Link>
                  </Button>
                  {study && (
                    <TextLink href={`/work/${encodeURIComponent(study.slug)}`} light>
                      {study.isExample ? 'See example brief' : 'See related work'}
                    </TextLink>
                  )}
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* Mobile Specialist Bio Dialog */}
      <Dialog open={Boolean(bioModal)} onOpenChange={(open) => !open && setBioModal(null)}>
        {bioModal && (
          <DialogContent data-surface="night" className="border-white/15 bg-night-2 text-white">
            <DialogHeader>
              <div className="flex items-center gap-4">
                <div className="relative size-16 shrink-0 overflow-hidden rounded-full ring-2 ring-magenta-soft">
                  <Image
                    src={bioModal.photo.src}
                    alt={bioModal.photo.alt || bioModal.fullName}
                    fill
                    sizes="80px"
                    className="object-cover object-[center_28%]"
                  />
                </div>
                <div>
                  <Badge variant="magenta" className="mb-1 text-[10px] uppercase">
                    {bioModal.discipline}
                  </Badge>
                  <DialogTitle className="text-white">{bioModal.fullName}</DialogTitle>
                  <DialogDescription className="text-white/70">{bioModal.role}</DialogDescription>
                </div>
              </div>
            </DialogHeader>
            <p className="text-sm leading-relaxed text-white/85">{bioModal.bio}</p>
            <DialogFooter className="sm:justify-between">
              <Button asChild variant="magenta" onClick={() => setBioModal(null)}>
                <Link href={`/about#person-${bioModal.slug}`}>
                  Meet the full band <ArrowRight aria-hidden />
                </Link>
              </Button>
            </DialogFooter>
          </DialogContent>
        )}
      </Dialog>
    </section>
  )
}
