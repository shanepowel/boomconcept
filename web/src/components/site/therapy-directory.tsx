'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowRight, SearchIcon, Sparkles, X } from 'lucide-react'
import Link from 'next/link'
import { stegaClean } from '@sanity/client/stega'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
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

const INNER = 80
const STEP = 34
const MAX = 490
const LABEL_RING = 520

const quickSuggestions = ['Oncology', 'Rare', 'Migraine', 'AML', 'Immunology']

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
          length: Math.min(MAX, INNER + 60 + conditionList.length * STEP),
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
      { threshold: 0.2 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <div className="therapy-burst">
      {/* Search + shadcn Select Controls */}
      <div className="mt-8 mb-6 grid gap-4 sm:grid-cols-2 sm:items-start">
        <div className="relative min-w-0">
          <label
            htmlFor="therapy-search"
            className="mb-2 block font-mono text-xs font-semibold tracking-[0.14em] text-white/80 uppercase"
          >
            Search conditions or keywords
          </label>
          <SearchIcon
            className="pointer-events-none absolute bottom-4 left-4 size-4 text-magenta-soft"
            aria-hidden
          />
          <Input
            id="therapy-search"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Try oncology, migraine, Crohn’s or AML"
            className="h-12 rounded-full border-white/20 bg-white/[0.06] pr-12 pl-11 text-base text-white placeholder:text-white/55 focus-visible:border-magenta-soft"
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
              className="absolute right-1 bottom-1 size-10 rounded-full text-white/80 hover:bg-white/10 hover:text-white"
            >
              <X aria-hidden />
            </Button>
          )}
        </div>

        <div className="min-w-0">
          <label
            htmlFor="therapy-specialism"
            className="mb-2 block font-mono text-xs font-semibold tracking-[0.14em] text-white/80 uppercase"
          >
            Select specialism
          </label>
          <Select
            value={selected?.name ?? ''}
            disabled={matchingRays.length === 0}
            onValueChange={(val) => setActive(val)}
          >
            <SelectTrigger
              id="therapy-specialism"
              size="lg"
              className="w-full border-white/20 bg-white/[0.06] text-white hover:border-white/35 focus-visible:border-magenta-soft"
            >
              <SelectValue placeholder="No matching specialisms" />
            </SelectTrigger>
            <SelectContent surface="night">
              {matchingRays.map((ray) => (
                <SelectItem key={ray.name} value={ray.name}>
                  <span>{ray.name}</span>
                  <span className="ml-2 font-mono text-xs text-muted-foreground tabular-nums">
                    ({ray.conditionList.length})
                  </span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Quick filter chips + live status */}
        <div className="flex flex-wrap items-center justify-between gap-3 sm:col-span-2">
          <p role="status" className="font-mono text-xs tracking-[0.1em] text-white/75 uppercase">
            {searching
              ? `${matchingRays.length} ${matchingRays.length === 1 ? 'specialism' : 'specialisms'} matching “${query}”`
              : `${rays.length} specialisms · ${conditionCount} conditions · Click any ray or dot`}
          </p>
          <div className="flex flex-wrap items-center gap-1.5">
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
                      : 'border-white/15 bg-white/[0.04] text-white/75 hover:border-white/35 hover:text-white'
                  }`}
                >
                  {chip}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Interactive Starburst + Glassmorphic Inspector Panel */}
      <div className="grid items-center gap-6 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] lg:gap-8">
        <div
          ref={figure}
          className={`therapy-burst__figure relative order-last lg:order-none ${live ? 'is-live' : ''}`}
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
            viewBox="-770 -585 1540 1170"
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
                  {/* Generous invisible hit corridor for effortless pointing */}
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
                    const r = INNER + 60 + j * STEP
                    const hit =
                      (searching && matches(condition)) ||
                      hoveredCondition?.condition === condition
                    return (
                      <circle
                        key={condition}
                        cx={cos * r}
                        cy={sin * r}
                        r={hit ? 11.5 : isSelected ? 7.5 : 5.5}
                        className={`therapy-burst__dot ${hit ? 'is-hit' : ''}`}
                        onMouseEnter={() =>
                          setHoveredCondition({ area: ray.cleanName, condition: stegaClean(condition) })
                        }
                        onMouseLeave={() => setHoveredCondition(null)}
                        onClick={(e) => {
                          e.stopPropagation()
                          setActive(ray.name)
                          setHoveredCondition({ area: ray.cleanName, condition: stegaClean(condition) })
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

        {/* Inspector Panel */}
        <div className="therapy-burst__panel min-w-0 wrap-anywhere">
          {selected && matchingRays.length > 0 ? (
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

                <h3 className="mt-4 font-display text-[clamp(1.9rem,3vw,2.6rem)] leading-tight font-extrabold text-white">
                  {selected.name}
                </h3>

                <ul className="mt-5 flex flex-wrap gap-2" aria-label={`Conditions in ${selected.cleanName}`}>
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
                            : 'border-white/16 bg-white/[0.04] text-white/88 hover:border-white/35'
                        }`}
                      >
                        {condition}
                      </li>
                    )
                  })}
                </ul>
              </div>

              <div className="space-y-4 border-t border-white/12 pt-5">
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

                <Button asChild variant="magenta" size="lg" className="w-full justify-between">
                  <Link
                    href={`/contact?topic=credentials&specialism=${encodeURIComponent(selected.cleanName)}#form`}
                  >
                    <span>Request {selected.cleanName.toLocaleLowerCase('en-GB')} credentials</span>
                    <ArrowRight aria-hidden />
                  </Link>
                </Button>
              </div>
            </div>
          ) : (
            <div className="flex h-full flex-col justify-center">
              <p className="font-display text-xl font-bold text-white">No direct match in the directory.</p>
              <p className="mt-2 text-sm leading-relaxed text-white/75">
                Try a broader therapy area, an abbreviation, or ask us directly for relevant experience across our 70+ therapy areas.
              </p>
              <div className="mt-5">
                <Button asChild variant="magenta" size="lg">
                  <Link href="/contact?topic=credentials#form">
                    Ask for relevant credentials <ArrowRight aria-hidden />
                  </Link>
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
