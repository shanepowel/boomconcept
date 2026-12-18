'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowRight, Compass, LayoutGrid, SearchIcon, Sparkles, X } from 'lucide-react'
import Link from 'next/link'
import { stegaClean } from '@sanity/client/stega'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import type { CaseStudy, TherapyArea } from '@/content/types'
import { therapyRayPalette } from '@/lib/design-tokens'

function normalise(text: string) {
  return text.toLocaleLowerCase('en-GB').replace(/[’']/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim()
}

/** Splits "Crohn's & UC (ulcerative colitis), HLH" into conditions, ignoring commas inside brackets. */
function splitConditions(text: string) {
  const parts: string[] = []
  let depth = 0
  let current = ''
  for (const char of text) {
    if (char === '(') depth++
    if (char === ')') depth--
    if (char === ',' && depth === 0) {
      parts.push(current.trim())
      current = ''
    } else current += char
  }
  if (current.trim()) parts.push(current.trim())
  return parts
}

type Ray = TherapyArea & {
  cleanName: string
  conditionList: string[]
  angle: number
  length: number
  colour: string
}

const INNER = 82
const STEP = 32
const MAX = 480
const LABEL_RING = 518

const quickSuggestions = ['Oncology', 'Haematology', 'Neurology', 'Immunology', 'Rare', 'Migraine', 'AML']

export function TherapyDirectory({
  areas,
  cases = [],
  initialQuery = '',
}: {
  areas: TherapyArea[]
  cases?: CaseStudy[]
  initialQuery?: string
}) {
  const [query, setQuery] = useState(initialQuery)
  const [view, setView] = useState<'constellation' | 'atlas'>('constellation')
  const [active, setActive] = useState<string | null>(null)
  const [hoveredCondition, setHoveredCondition] = useState<{ area: string; condition: string } | null>(null)
  const [live, setLive] = useState(false)
  const figure = useRef<HTMLDivElement>(null)

  const rays: Ray[] = useMemo(
    () =>
      areas.map((area, i) => {
        const conditionList = splitConditions(area.conditions)
        return {
          ...area,
          cleanName: stegaClean(area.name),
          conditionList,
          angle: (i / areas.length) * Math.PI * 2 - Math.PI / 2,
          length: Math.min(MAX, INNER + 56 + conditionList.length * STEP),
          colour: therapyRayPalette[i % therapyRayPalette.length],
        }
      }),
    [areas],
  )

  const terms = normalise(query).split(' ').filter(Boolean)
  const searching = terms.length > 0
  const matches = (text: string) => terms.every((term) => normalise(text).includes(term))
  const matchingRays = rays.filter(
    (ray) => !searching || matches(`${ray.name} ${ray.conditions} ${ray.keywords.join(' ')}`),
  )
  const matchingNames = new Set(matchingRays.map((ray) => ray.name))
  const conditionCount = rays.reduce((sum, ray) => sum + ray.conditionList.length, 0)

  const biggest = rays.reduce(
    (a, b) => (b.conditionList.length > a.conditionList.length ? b : a),
    rays[0],
  )
  const selected =
    rays.find((ray) => ray.name === active && matchingNames.has(ray.name)) ??
    (searching ? matchingRays[0] : undefined) ??
    (searching ? undefined : biggest)

  const relatedStudy = (() => {
    if (!selected || !cases.length) return undefined
    const needle = normalise(selected.cleanName)
    return cases.find((c) => {
      const hay = normalise(`${c.therapyArea} ${c.title}`)
      return hay.includes(needle) || needle.includes(normalise(c.therapyArea))
    })
  })()

  useEffect(() => {
    const node = figure.current
    if (!node) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLive(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [view])

  return (
    <div className="therapy-burst mt-8">
      {/* Control Bar: Instant Search + View Switcher (Constellation vs. A-Z Clinical Atlas) */}
      <div className="rounded-2xl border border-white/12 bg-white/[0.035] p-4 backdrop-blur-md sm:p-5">
        <div className="flex flex-col gap-3.5 md:flex-row md:items-center md:justify-between">
          <div className="relative min-w-0 flex-1">
            <label htmlFor="therapy-search" className="sr-only">
              Search therapy areas, conditions, or abbreviations
            </label>
            <SearchIcon
              className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-magenta-soft"
              aria-hidden
            />
            <Input
              id="therapy-search"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search 70+ areas & conditions — try oncology, migraine, Crohn’s, AML…"
              className="h-12 rounded-full border-white/20 bg-night/70 pr-11 pl-11 text-base text-white placeholder:text-white/50 focus-visible:border-magenta-soft"
            />
            {query && (
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label="Clear therapy search"
                onClick={() => {
                  setQuery('')
                  document.getElementById('therapy-search')?.focus()
                }}
                className="absolute top-1/2 right-1.5 size-9 -translate-y-1/2 rounded-full text-white/80 hover:bg-white/10 hover:text-white"
              >
                <X aria-hidden />
              </Button>
            )}
          </div>

          {/* View Mode Toggle */}
          <div
            role="group"
            aria-label="Directory layout"
            className="inline-flex shrink-0 self-start rounded-full border border-white/15 bg-night/80 p-1 md:self-auto"
          >
            <button
              type="button"
              onClick={() => setView('constellation')}
              aria-pressed={view === 'constellation'}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition-all ${
                view === 'constellation'
                  ? 'bg-magenta text-white shadow-[0_6px_20px_-6px_rgba(217,0,112,0.75)]'
                  : 'text-white/75 hover:text-white'
              }`}
            >
              <Compass className="size-3.5" aria-hidden />
              <span>Constellation</span>
            </button>
            <button
              type="button"
              onClick={() => setView('atlas')}
              aria-pressed={view === 'atlas'}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition-all ${
                view === 'atlas'
                  ? 'bg-magenta text-white shadow-[0_6px_20px_-6px_rgba(217,0,112,0.75)]'
                  : 'text-white/75 hover:text-white'
              }`}
            >
              <LayoutGrid className="size-3.5" aria-hidden />
              <span>Clinical Atlas ({matchingRays.length})</span>
            </button>
          </div>
        </div>

        {/* Quick Filter Chips + Live Telemetry */}
        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3.5">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 font-mono text-[11px] tracking-[0.14em] text-white/45 uppercase">
              Quick filter:
            </span>
            {quickSuggestions.map((chip) => {
              const isChip = normalise(query) === normalise(chip)
              return (
                <button
                  key={chip}
                  type="button"
                  onClick={() => setQuery(isChip ? '' : chip)}
                  className={`rounded-full border px-3 py-1 font-mono text-[11px] font-semibold transition-colors ${
                    isChip
                      ? 'border-magenta-soft bg-magenta text-white'
                      : 'border-white/14 bg-white/[0.04] text-white/75 hover:border-white/35 hover:text-white'
                  }`}
                >
                  {chip}
                </button>
              )
            })}
          </div>

          <p role="status" className="font-mono text-[11px] tracking-[0.12em] text-white/65 uppercase">
            {searching
              ? `${matchingRays.length} ${matchingRays.length === 1 ? 'specialism' : 'specialisms'} matched`
              : `${rays.length} core specialisms · ${conditionCount}+ named conditions`}
          </p>
        </div>
      </div>

      {matchingRays.length === 0 ? (
        <Card variant="glass" className="mt-6 p-8 text-center sm:p-12">
          <p className="font-display text-2xl font-bold text-white">
            No direct match for “{query}” in the published index.
          </p>
          <p className="mx-auto mt-2 max-w-[52ch] text-sm leading-relaxed text-white/75">
            Our 70+ therapy areas include confidential pre-launch and rare-disease programmes not listed publicly. Ask us directly and we’ll share relevant credentials.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Button asChild variant="magenta" size="lg">
              <Link href="/contact?topic=credentials#form">
                Request specific credentials <ArrowRight aria-hidden />
              </Link>
            </Button>
            <Button type="button" variant="glass" size="lg" onClick={() => setQuery('')}>
              Reset search
            </Button>
          </div>
        </Card>
      ) : view === 'atlas' ? (
        /* VIEW 2: A–Z Clinical Atlas Bento Grid (Desktop & Mobile Power View) */
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-label="Therapy areas clinical atlas">
          {matchingRays.map((ray) => {
            const matchedCount = searching
              ? ray.conditionList.filter((c) => matches(c)).length
              : 0
            return (
              <li key={ray.name}>
                <Card
                  variant="glass"
                  className="flex h-full flex-col justify-between p-5 transition-all hover:ring-white/30 sm:p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        aria-hidden
                        className="h-1.5 w-10 rounded-full"
                        style={{ backgroundColor: ray.colour }}
                      />
                      <span className="font-mono text-[11px] font-semibold text-white/60 tabular-nums">
                        {ray.conditionList.length}{' '}
                        {ray.conditionList.length === 1 ? 'condition' : 'conditions'}
                        {matchedCount > 0 ? ` · ${matchedCount} hit` : ''}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-white">
                      {ray.name}
                    </h3>

                    <ul className="mt-4 flex flex-wrap gap-1.5">
                      {ray.conditionList.map((condition) => {
                        const hit = searching && matches(condition)
                        return (
                          <li
                            key={condition}
                            className={`rounded-full border px-2.5 py-1 text-xs font-medium ${
                              hit
                                ? 'border-magenta-soft bg-white font-semibold text-ink shadow-[0_0_14px_rgba(255,95,174,0.5)]'
                                : 'border-white/14 bg-white/[0.04] text-white/85'
                            }`}
                          >
                            {condition}
                          </li>
                        )
                      })}
                    </ul>
                  </div>

                  <div className="mt-5 border-t border-white/10 pt-4">
                    <Link
                      href={`/contact?topic=credentials&specialism=${encodeURIComponent(ray.cleanName)}#form`}
                      className="group inline-flex items-center gap-1.5 text-xs font-bold text-magenta-soft hover:text-white"
                    >
                      <span>Request {ray.cleanName.toLocaleLowerCase('en-GB')} credentials</span>
                      <ArrowRight
                        className="size-3.5 transition-transform group-hover:translate-x-0.5"
                        aria-hidden
                      />
                    </Link>
                  </div>
                </Card>
              </li>
            )
          })}
        </ul>
      ) : (
        /* VIEW 1: Interactive Constellation (Desktop Starburst + Mobile Swipeable Scrubber) */
        <div className="mt-6">
          {/* Mobile & Tablet Horizontal Specialism Scrubber (< lg) */}
          <div className="mb-4 lg:hidden">
            <p className="mb-2 font-mono text-[11px] font-semibold tracking-[0.14em] text-white/60 uppercase">
              Swipe to select specialism ({matchingRays.length})
            </p>
            <div
              role="tablist"
              aria-label="Specialisms"
              className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {matchingRays.map((ray) => {
                const isSelected = selected?.name === ray.name
                return (
                  <button
                    key={ray.name}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActive(ray.name)}
                    className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition-all ${
                      isSelected
                        ? 'border-white/40 bg-white text-ink shadow-lg'
                        : 'border-white/14 bg-white/[0.05] text-white/85'
                    }`}
                  >
                    <span
                      aria-hidden
                      className="size-2.5 rounded-full"
                      style={{ backgroundColor: ray.colour }}
                    />
                    <span>{ray.name}</span>
                    <span
                      className={`font-mono text-xs tabular-nums ${
                        isSelected ? 'text-ink/65' : 'text-white/50'
                      }`}
                    >
                      {ray.conditionList.length}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="grid items-center gap-6 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)] lg:gap-8">
            {/* Desktop Interactive Radial Starburst */}
            <div
              ref={figure}
              className={`therapy-burst__figure relative hidden lg:block ${live ? 'is-live' : ''}`}
            >
              {hoveredCondition && (
                <div
                  aria-live="polite"
                  className="pointer-events-none absolute top-2 left-1/2 z-10 -translate-x-1/2 rounded-full border border-white/20 bg-night-2/95 px-3.5 py-1.5 font-mono text-xs text-white shadow-xl backdrop-blur-md"
                >
                  <span className="text-magenta-soft">{hoveredCondition.area}</span>
                  <span className="mx-1.5 opacity-40">·</span>
                  <span>{hoveredCondition.condition}</span>
                </div>
              )}

              <svg
                viewBox="-780 -590 1560 1180"
                role="group"
                aria-label="Interactive therapy area starburst map"
              >
                <defs>
                  <radialGradient id="tb-core">
                    <stop offset="0%" stopColor="#fff" />
                    <stop offset="35%" stopColor="#ff5fae" />
                    <stop offset="100%" stopColor="#7a2fb5" stopOpacity="0" />
                  </radialGradient>
                  <filter id="tb-glow" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur stdDeviation="7" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>
                <circle r="150" fill="url(#tb-core)" opacity="0.55" className="therapy-burst__core" />

                {rays.map((ray, i) => {
                  const cos = Math.cos(ray.angle)
                  const sin = Math.sin(ray.angle)
                  const on = matchingNames.has(ray.name)
                  const isSelected = selected?.name === ray.name
                  const labelR = Math.abs(cos) < 0.15 ? LABEL_RING + 34 : LABEL_RING
                  const anchor = Math.abs(cos) < 0.36 ? 'middle' : cos > 0 ? 'start' : 'end'
                  const labelY = sin * labelR + (sin > 0.5 ? 24 : sin < -0.5 ? -4 : 8)

                  return (
                    <g
                      key={ray.name}
                      role="button"
                      tabIndex={on ? 0 : -1}
                      aria-label={`${ray.cleanName}, ${ray.conditionList.length} conditions`}
                      aria-pressed={isSelected}
                      onClick={() => on && setActive(ray.name)}
                      onKeyDown={(e) => {
                        if (on && (e.key === 'Enter' || e.key === ' ')) {
                          e.preventDefault()
                          setActive(ray.name)
                        }
                      }}
                      className={`therapy-burst__ray ${on ? '' : 'is-dim'} ${isSelected ? 'is-selected' : ''}`}
                      style={
                        {
                          '--ray-colour': ray.colour,
                          '--ray-delay': `${Math.min(i, 12) * 22}ms`,
                        } as React.CSSProperties
                      }
                    >
                      <line
                        x1={cos * INNER}
                        y1={sin * INNER}
                        x2={cos * (labelR + 30)}
                        y2={sin * (labelR + 30)}
                        stroke="transparent"
                        strokeWidth="34"
                      />
                      <line
                        x1={cos * INNER}
                        y1={sin * INNER}
                        x2={cos * ray.length}
                        y2={sin * ray.length}
                        className="therapy-burst__line"
                        pathLength={1}
                        filter={isSelected ? 'url(#tb-glow)' : undefined}
                      />
                      {ray.conditionList.map((condition, j) => {
                        const r = INNER + 56 + j * STEP
                        const hit =
                          (searching && matches(condition)) ||
                          hoveredCondition?.condition === stegaClean(condition)
                        return (
                          <circle
                            key={condition}
                            cx={cos * r}
                            cy={sin * r}
                            r={hit ? 11.5 : isSelected ? 7.5 : 5.5}
                            className={`therapy-burst__dot ${hit ? 'is-hit' : ''}`}
                            onMouseEnter={() =>
                              setHoveredCondition({
                                area: ray.cleanName,
                                condition: stegaClean(condition),
                              })
                            }
                            onMouseLeave={() => setHoveredCondition(null)}
                            onClick={(e) => {
                              e.stopPropagation()
                              setActive(ray.name)
                              setHoveredCondition({
                                area: ray.cleanName,
                                condition: stegaClean(condition),
                              })
                            }}
                            style={
                              {
                                '--dot-delay': `${Math.min(i, 12) * 22 + 120 + Math.min(j, 12) * 12}ms`,
                              } as React.CSSProperties
                            }
                          >
                            <title>{`${ray.cleanName}: ${stegaClean(condition)}`}</title>
                          </circle>
                        )
                      })}
                      <line
                        x1={cos * (ray.length + 14)}
                        y1={sin * (ray.length + 14)}
                        x2={cos * (labelR - 14)}
                        y2={sin * (labelR - 14)}
                        className="therapy-burst__leader"
                      />
                      <text x={cos * labelR} y={labelY} textAnchor={anchor} className="therapy-burst__label">
                        {ray.name}
                      </text>
                    </g>
                  )
                })}
                <text y="12" textAnchor="middle" className="therapy-burst__centre">
                  BOOM!
                </text>
              </svg>
            </div>

            {/* Active Specialism Dossier Card (Immediate focus on both Mobile & Desktop) */}
            {selected && (
              <div className="therapy-burst__panel min-w-0 wrap-anywhere">
                <div className="flex h-full flex-col justify-between gap-6">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span
                        aria-hidden
                        className="therapy-burst__swatch"
                        style={{ background: selected.colour }}
                      />
                      <Badge variant="magenta" className="font-mono tabular-nums">
                        {selected.conditionList.length}{' '}
                        {selected.conditionList.length === 1 ? 'condition' : 'conditions'}
                      </Badge>
                    </div>

                    <h3 className="mt-4 font-display text-[clamp(1.85rem,3vw,2.6rem)] leading-tight font-extrabold text-white">
                      {selected.name}
                    </h3>
                    <p className="mt-1 font-mono text-[11px] tracking-[0.14em] text-white/55 uppercase">
                      Indications & Clinical Areas Covered
                    </p>

                    <ul className="mt-4 flex flex-wrap gap-2" aria-label={`Conditions in ${selected.cleanName}`}>
                      {selected.conditionList.map((condition) => {
                        const highlighted =
                          (searching && matches(condition)) ||
                          hoveredCondition?.condition === stegaClean(condition)
                        return (
                          <li
                            key={condition}
                            onMouseEnter={() =>
                              setHoveredCondition({
                                area: selected.cleanName,
                                condition: stegaClean(condition),
                              })
                            }
                            onMouseLeave={() => setHoveredCondition(null)}
                            className={`rounded-full border px-3 py-1.5 text-[13.5px] font-medium transition-colors ${
                              highlighted
                                ? 'border-magenta-soft bg-white font-semibold text-ink shadow-[0_0_16px_rgba(255,95,174,0.45)]'
                                : 'border-white/16 bg-white/[0.045] text-white/90 hover:border-white/35'
                            }`}
                          >
                            {condition}
                          </li>
                        )
                      })}
                    </ul>
                  </div>

                  <div className="space-y-3.5 border-t border-white/12 pt-5">
                    {relatedStudy && (
                      <Link
                        href={`/work/${encodeURIComponent(relatedStudy.slug)}`}
                        className="group flex items-center justify-between gap-3 rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm transition-colors hover:border-magenta-soft/50 hover:bg-white/[0.08]"
                      >
                        <div className="min-w-0">
                          <span className="flex items-center gap-1.5 font-mono text-[10px] font-semibold tracking-[0.14em] text-magenta-soft uppercase">
                            <Sparkles className="size-3" aria-hidden />{' '}
                            {relatedStudy.isExample ? 'Related example brief' : 'Related case study'}
                          </span>
                          <span className="mt-0.5 block truncate font-semibold text-white">
                            {relatedStudy.title}
                          </span>
                        </div>
                        <ArrowRight
                          className="size-4 shrink-0 text-magenta-soft transition-transform group-hover:translate-x-0.5"
                          aria-hidden
                        />
                      </Link>
                    )}

                    <div className="flex flex-col gap-2.5 sm:flex-row lg:flex-col">
                      <Button asChild variant="magenta" size="lg" className="w-full justify-between">
                        <Link
                          href={`/contact?topic=credentials&specialism=${encodeURIComponent(selected.cleanName)}#form`}
                        >
                          <span className="truncate">
                            Request {selected.cleanName.toLocaleLowerCase('en-GB')} credentials
                          </span>
                          <ArrowRight aria-hidden />
                        </Link>
                      </Button>
                      <Button
                        type="button"
                        variant="glass"
                        size="lg"
                        onClick={() => setView('atlas')}
                        className="w-full justify-center lg:hidden"
                      >
                        <LayoutGrid className="size-4" aria-hidden /> Browse all {matchingRays.length} areas in Atlas
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
