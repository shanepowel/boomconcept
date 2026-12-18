'use client'

import * as React from 'react'
import Link from 'next/link'
import { stegaClean } from '@sanity/client/stega'
import { ArrowLeft, ArrowRight, BriefcaseMedical, Sparkles } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import type { BrandMoment, CaseStudy } from '@/content/types'
import { cn } from '@/lib/utils'

export function BrandMoments({
  moments,
  cases,
}: {
  moments: BrandMoment[]
  cases: CaseStudy[]
}) {
  const [activeIndex, setActiveIndex] = React.useState(0)
  const mobilePillRefs = React.useRef<(HTMLButtonElement | null)[]>([])

  if (!moments.length) return null

  const safeIndex = Math.min(activeIndex, moments.length - 1)
  const active = moments[safeIndex]
  const cleanCaseSlug = active.caseSlug ? stegaClean(active.caseSlug) : ''
  const study = cleanCaseSlug
    ? cases.find(({ slug }) => stegaClean(slug) === cleanCaseSlug)
    : undefined

  function selectStage(next: number) {
    const wrapped = (next + moments.length) % moments.length
    setActiveIndex(wrapped)
    const btn = mobilePillRefs.current[wrapped]
    btn?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', inline: 'center', block: 'nearest' })
  }

  const cleanStage = stegaClean(active.stage)

  return (
    <div className="space-y-4 lg:grid lg:grid-cols-[minmax(0,4.5fr)_minmax(0,7.5fr)] lg:items-start lg:gap-8 lg:space-y-0">
      {/* Mobile / Tablet: Horizontal Scrollable Lifecycle Stage Scrubber */}
      <div className="lg:hidden">
        <div className="mb-2.5 flex items-center justify-between text-xs">
          <span className="font-mono font-semibold tracking-[0.14em] text-magenta-dark uppercase">
            Lifecycle Stage {safeIndex + 1} of {moments.length}
          </span>
          <span className="text-muted-foreground">Swipe stages →</span>
        </div>

        <div
          role="tablist"
          aria-label="Choose your brand’s lifecycle stage"
          className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0"
        >
          {moments.map((moment, index) => {
            const selected = index === safeIndex
            return (
              <button
                key={stegaClean(moment.stage) || index}
                ref={(el) => {
                  mobilePillRefs.current[index] = el
                }}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => selectStage(index)}
                className={cn(
                  'inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm font-bold transition-all focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none',
                  selected
                    ? 'border-magenta bg-magenta text-white shadow-[0_8px_22px_-8px_rgba(217,0,112,0.75)]'
                    : 'border-border bg-background text-ink hover:border-ink/40',
                )}
              >
                <span
                  className={cn(
                    'font-mono text-xs',
                    selected ? 'text-white' : 'text-muted-foreground',
                  )}
                >
                  0{index + 1}
                </span>
                <span>{moment.stage}</span>
                {moment.proof && (
                  <span
                    className={cn(
                      'rounded-full px-2 py-0.5 font-mono text-[10px] tracking-[0.06em] uppercase',
                      selected
                        ? 'bg-white/20 text-white'
                        : 'bg-magenta-tint text-magenta-dark',
                    )}
                  >
                    {moment.proof}
                  </span>
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* Desktop: Connected Vertical Lifecycle Track */}
      <div
        role="tablist"
        aria-orientation="vertical"
        aria-label="Choose your brand’s lifecycle stage"
        className="relative hidden flex-col gap-2 lg:flex"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute top-7 bottom-7 left-[1.65rem] w-px bg-gradient-to-b from-magenta/45 via-violet/35 to-cyan-brand/40"
        />
        {moments.map((moment, index) => {
          const selected = index === safeIndex
          return (
            <button
              key={stegaClean(moment.stage) || index}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => selectStage(index)}
              className={cn(
                'group relative flex w-full items-center justify-between gap-3 rounded-2xl border p-4 text-left transition-all duration-200 focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-none',
                selected
                  ? 'border-ink bg-night text-white shadow-lg'
                  : 'border-border/80 bg-background/90 text-ink hover:border-ink/35 hover:bg-warm/70',
              )}
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <span
                  aria-hidden
                  className={cn(
                    'relative z-10 inline-flex size-7 shrink-0 items-center justify-center rounded-full font-mono text-xs font-bold transition-colors',
                    selected
                      ? 'bg-magenta text-white shadow-[0_0_14px_rgba(255,95,174,0.65)]'
                      : 'border border-border bg-background text-muted-foreground group-hover:border-magenta/50 group-hover:text-ink',
                  )}
                >
                  0{index + 1}
                </span>
                <div className="min-w-0">
                  <p className="truncate font-display text-lg leading-tight font-bold">
                    {moment.stage}
                  </p>
                  <p
                    className={cn(
                      'mt-0.5 truncate text-xs',
                      selected ? 'text-white/70' : 'text-muted-foreground',
                    )}
                  >
                    {moment.title}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                {moment.proof && (
                  <Badge
                    variant={selected ? 'magenta' : 'outline'}
                    className="hidden font-mono text-[10px] uppercase xl:inline-flex"
                  >
                    {moment.proof}
                  </Badge>
                )}
                <ArrowRight
                  aria-hidden
                  className={cn(
                    'size-4 transition-transform duration-200',
                    selected
                      ? 'translate-x-0.5 text-magenta-soft'
                      : 'text-muted-foreground group-hover:translate-x-0.5 group-hover:text-ink',
                  )}
                />
              </div>
            </button>
          )
        })}
      </div>

      {/* Active Stage Detail Card (Vinyl Groove Dark Stage) */}
      <div
        role="tabpanel"
        data-surface="night"
        className="lineup-panel relative overflow-hidden rounded-3xl border border-white/12 bg-night p-6 text-white shadow-2xl sm:p-8 md:p-10"
      >
        <div className="relative z-10">
          {/* Stage Top Bar + Stepper */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/12 pb-5">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-xs font-semibold tracking-[0.16em] text-magenta-soft uppercase">
                STAGE 0{safeIndex + 1} / 0{moments.length} · {active.stage}
              </span>
              {active.proof && (
                <Badge variant="magenta" className="font-mono text-[11px] tracking-[0.1em] uppercase">
                  <Sparkles className="size-3" aria-hidden />
                  {active.proof}
                </Badge>
              )}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => selectStage(safeIndex - 1)}
                aria-label="Previous brand stage"
                className="inline-flex size-9 items-center justify-center rounded-full border border-white/16 bg-white/[0.05] text-white transition-colors hover:border-white/35 hover:bg-white/12 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              >
                <ArrowLeft className="size-4" aria-hidden />
              </button>
              <button
                type="button"
                onClick={() => selectStage(safeIndex + 1)}
                aria-label="Next brand stage"
                className="inline-flex size-9 items-center justify-center rounded-full border border-white/16 bg-white/[0.05] text-white transition-colors hover:border-white/35 hover:bg-white/12 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              >
                <ArrowRight className="size-4" aria-hidden />
              </button>
            </div>
          </div>

          {/* Lifecycle Progress Bar */}
          <div
            aria-hidden
            className="mt-4 grid gap-1.5"
            style={{ gridTemplateColumns: `repeat(${moments.length}, minmax(0, 1fr))` }}
          >
            {moments.map((m, idx) => (
              <span
                key={stegaClean(m.stage) || idx}
                className={cn(
                  'h-1 rounded-full transition-all duration-300',
                  idx === safeIndex
                    ? 'bg-magenta-soft shadow-[0_0_10px_rgba(255,95,174,0.8)]'
                    : idx < safeIndex
                      ? 'bg-magenta/55'
                      : 'bg-white/14',
                )}
              />
            ))}
          </div>

          {/* Headline & Narrative */}
          <h3 className="mt-6 font-display text-[clamp(1.85rem,3.6vw,2.85rem)] leading-[1.04] font-extrabold tracking-[-0.035em] text-balance text-white">
            {active.title}
          </h3>
          <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-white/85 sm:text-lg">
            {active.body}
          </p>

          {/* Typical Brief Focus Chips */}
          {active.tags?.length > 0 && (
            <div className="mt-6">
              <p className="mb-2.5 font-mono text-[11px] font-semibold tracking-[0.15em] text-white/55 uppercase">
                Typical deliverables at this moment
              </p>
              <ul className="flex flex-wrap gap-2">
                {active.tags.map((tag) => (
                  <li key={stegaClean(tag)}>
                    <span className="inline-flex items-center rounded-full border border-white/16 bg-white/[0.06] px-3 py-1 text-xs font-medium text-white/90">
                      {tag}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Embedded Case Study Proof Card */}
          {study && (
            <Link
              href={`/work/${encodeURIComponent(stegaClean(study.slug))}`}
              className="group mt-7 block rounded-2xl focus-visible:outline-none"
            >
              <Card
                variant="glass"
                className="gap-2 border-white/15 bg-white/[0.05] p-4 transition-all duration-200 hover:border-magenta-soft/55 hover:bg-white/[0.08] group-focus-visible:ring-2 group-focus-visible:ring-ring sm:p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-magenta-soft">
                    <BriefcaseMedical className="size-3.5" aria-hidden />
                    <span className="font-mono tracking-[0.12em] uppercase">
                      {study.isExample ? 'Illustrative brief' : 'Proof in practice'} · {study.therapyArea}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-white">
                    Read case study
                    <ArrowRight
                      className="size-3.5 text-magenta-soft transition-transform motion-safe:group-hover:translate-x-1"
                      aria-hidden
                    />
                  </span>
                </div>
                <p className="font-display text-lg leading-snug font-bold text-white">
                  {study.title}
                </p>
                {study.outcome && (
                  <p className="line-clamp-2 text-sm leading-relaxed text-white/75">
                    {study.outcome}
                  </p>
                )}
              </Card>
            </Link>
          )}

          {/* Stage CTA */}
          <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-white/12 pt-5">
            <Button asChild variant="magenta" size="lg" className="h-auto min-h-11 px-5 py-2.5 whitespace-normal">
              <Link href={`/contact?stage=${encodeURIComponent(cleanStage)}#form`}>
                Talk through a {cleanStage.toLowerCase()} brief
                <ArrowRight aria-hidden />
              </Link>
            </Button>
            <Link
              href="/#lineup"
              className="text-sm font-semibold text-white/80 underline decoration-white/35 underline-offset-4 transition-colors hover:text-white hover:decoration-magenta-soft"
            >
              See how we build a senior team
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
