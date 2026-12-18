import Link from 'next/link'
import { stegaClean } from '@sanity/client/stega'
import { ArrowDownRight, ArrowRight } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { boomColors, disciplineAccents } from '@/lib/design-tokens'
import { cn } from '@/lib/utils'

type DisciplineSummary = {
  id: string
  name: string
  heading: string
  services: string[]
}

const VISUAL_MODES = ['insights', 'strategy', 'communications'] as const
type VisualMode = (typeof VISUAL_MODES)[number]

function resolveVisualMode(id: string, index: number): VisualMode {
  const clean = stegaClean(id).toLowerCase()
  if (clean === 'insights' || clean === 'strategy' || clean === 'communications') {
    return clean
  }
  return VISUAL_MODES[index % VISUAL_MODES.length]
}

/**
 * Art-directed schematic illustration for each BOOM! discipline.
 * Uses canonical tokens from `@/lib/design-tokens` and renders cleanly at all viewports.
 */
export function DisciplineVisual({
  id,
  index,
  className,
}: {
  id: string
  index: number
  className?: string
}) {
  const mode = resolveVisualMode(id, index)

  const meta = {
    insights: {
      caption: 'SIGNAL CONVERGENCE · MARKET · CLINICAL · HCP',
      primary: boomColors.magenta,
      soft: boomColors.magentaSoft,
      tint: 'rgba(217, 0, 112, 0.09)',
    },
    strategy: {
      caption: 'OPTICAL PRISM · EVIDENCE → POSITIONING → CLAIM',
      primary: boomColors.violet,
      soft: boomColors.violetSoft,
      tint: 'rgba(122, 47, 181, 0.09)',
    },
    communications: {
      caption: 'OMNICHANNEL RESONANCE · CONGRESS · VEEVA · PSP',
      primary: boomColors.cyan,
      soft: boomColors.cyanSoft,
      tint: 'rgba(31, 168, 224, 0.09)',
    },
  }[mode]

  return (
    <div
      data-surface="night"
      className={cn(
        'relative overflow-hidden rounded-2xl border border-ink/10 bg-night p-4 text-white shadow-lg sm:p-5',
        className,
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-16 -right-16 size-48 rounded-full blur-3xl"
        style={{ background: meta.primary, opacity: 0.22 }}
      />

      <div className="relative z-10 flex items-center justify-between gap-2 border-b border-white/10 pb-3">
        <span className="font-mono text-[10px] font-semibold tracking-[0.16em] text-white/65 uppercase">
          FIG. 0{index + 1}
        </span>
        <span className="truncate font-mono text-[10px] tracking-[0.14em] text-white/55 uppercase">
          {meta.caption}
        </span>
      </div>

      <svg
        viewBox="0 0 360 176"
        role="img"
        aria-label={`Schematic diagram illustrating ${stegaClean(id)}`}
        className="relative z-10 mt-2 h-auto w-full select-none"
      >
        <defs>
          <radialGradient id={`disc-glow-${index}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={meta.soft} stopOpacity="0.42" />
            <stop offset="100%" stopColor={meta.primary} stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`disc-beam-${index}`} x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor={meta.soft} stopOpacity="0.2" />
            <stop offset="55%" stopColor={meta.soft} stopOpacity="0.95" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.95" />
          </linearGradient>
        </defs>

        {/* Subtle technical grid */}
        <g stroke="rgba(255,255,255,0.06)" strokeWidth="1">
          <line x1="24" y1="88" x2="336" y2="88" strokeDasharray="3 5" />
          <line x1="180" y1="16" x2="180" y2="160" strokeDasharray="3 5" />
        </g>

        {mode === 'insights' && (
          <g>
            <circle cx="180" cy="88" r="72" fill={`url(#disc-glow-${index})`} />
            <circle cx="180" cy="88" r="64" fill="none" stroke="rgba(255,255,255,0.14)" strokeDasharray="4 4" />
            <circle cx="180" cy="88" r="42" fill="none" stroke={meta.soft} strokeOpacity="0.45" strokeWidth="1.25" />
            <circle cx="180" cy="88" r="20" fill="none" stroke={meta.soft} strokeOpacity="0.85" strokeWidth="1.5" />

            {/* Incoming signal vectors */}
            {[
              [46, 36, 'HCP'],
              [52, 138, 'TRIAL'],
              [308, 38, 'PAYER'],
              [304, 140, 'PATIENT'],
              [110, 24, 'RWE'],
              [254, 152, 'COMP'],
            ].map(([x, y, label]) => (
              <g key={String(label)}>
                <line
                  x1={Number(x)}
                  y1={Number(y)}
                  x2="180"
                  y2="88"
                  stroke={meta.soft}
                  strokeOpacity="0.55"
                  strokeWidth="1.35"
                />
                <circle cx={Number(x)} cy={Number(y)} r="4" fill={meta.soft} />
                <text
                  x={Number(x) < 180 ? Number(x) - 8 : Number(x) + 8}
                  y={Number(y) + 3}
                  textAnchor={Number(x) < 180 ? 'end' : 'start'}
                  fill="rgba(255,255,255,0.68)"
                  fontSize="9"
                  fontFamily="var(--font-mono, monospace)"
                  letterSpacing="0.08em"
                >
                  {label}
                </text>
              </g>
            ))}

            {/* Focal core */}
            <circle cx="180" cy="88" r="7" fill="#ffffff" />
            <circle cx="180" cy="88" r="12" fill="none" stroke="#ffffff" strokeOpacity="0.6" strokeWidth="1.5" />
          </g>
        )}

        {mode === 'strategy' && (
          <g>
            <circle cx="176" cy="88" r="68" fill={`url(#disc-glow-${index})`} />
            {/* Scattered incoming evidence lines */}
            {[34, 60, 88, 116, 142].map((y, idx) => (
              <g key={y}>
                <path
                  d={`M 28 ${y} C 82 ${y}, 106 88, 144 88`}
                  fill="none"
                  stroke="rgba(255,255,255,0.42)"
                  strokeWidth="1.35"
                  strokeDasharray={idx % 2 === 1 ? '3 3' : undefined}
                />
                <circle cx="28" cy={y} r="3.2" fill="rgba(255,255,255,0.65)" />
              </g>
            ))}

            {/* Optical Strategy Prism */}
            <polygon
              points="174,30 222,134 126,134"
              fill="rgba(179,107,255,0.16)"
              stroke={meta.soft}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <polygon
              points="174,48 206,122 142,122"
              fill="none"
              stroke="rgba(255,255,255,0.28)"
              strokeWidth="1"
            />

            {/* Focused output beam */}
            <line
              x1="201"
              y1="88"
              x2="324"
              y2="88"
              stroke={`url(#disc-beam-${index})`}
              strokeWidth="5"
              strokeLinecap="round"
            />
            <circle cx="326" cy="88" r="6" fill="#ffffff" />
            <circle cx="326" cy="88" r="12" fill="none" stroke={meta.soft} strokeWidth="1.5" />
            <text
              x="326"
              y="66"
              textAnchor="end"
              fill="rgba(255,255,255,0.82)"
              fontSize="9"
              fontFamily="var(--font-mono, monospace)"
              letterSpacing="0.1em"
            >
              CORE STORY
            </text>
          </g>
        )}

        {mode === 'communications' && (
          <g>
            <circle cx="96" cy="88" r="66" fill={`url(#disc-glow-${index})`} />
            {/* Origin story node */}
            <circle cx="72" cy="88" r="8" fill="#ffffff" />
            <circle cx="72" cy="88" r="16" fill="none" stroke={meta.soft} strokeWidth="1.5" />

            {/* Harmonic broadcast arcs */}
            {[44, 78, 114, 150].map((r, idx) => (
              <path
                key={r}
                d={`M ${72 + r * 0.7} ${88 - r * 0.62} A ${r} ${r} 0 0 1 ${72 + r * 0.7} ${88 + r * 0.62}`}
                fill="none"
                stroke={meta.soft}
                strokeOpacity={0.85 - idx * 0.16}
                strokeWidth={2 - idx * 0.2}
              />
            ))}

            {/* Channel destination nodes */}
            {[
              [238, 36, 'CONGRESS'],
              [268, 70, 'VEEVA CLM'],
              [268, 108, 'PEER-TO-PEER'],
              [238, 142, 'PATIENT PSP'],
            ].map(([x, y, label]) => (
              <g key={String(label)}>
                <line
                  x1="88"
                  y1="88"
                  x2={Number(x)}
                  y2={Number(y)}
                  stroke="rgba(255,255,255,0.22)"
                  strokeWidth="1.1"
                />
                <circle cx={Number(x)} cy={Number(y)} r="4.5" fill={meta.soft} />
                <text
                  x={Number(x) + 10}
                  y={Number(y) + 3}
                  fill="rgba(255,255,255,0.78)"
                  fontSize="9"
                  fontFamily="var(--font-mono, monospace)"
                  letterSpacing="0.08em"
                >
                  {label}
                </text>
              </g>
            ))}
          </g>
        )}
      </svg>
    </div>
  )
}

const ROLE_SUMMARY: Record<VisualMode, string> = {
  insights: 'Uncover clinical, market and behavioural truth before spending on execution.',
  strategy: 'Distil complex evidence into sharp positioning and MLR-ready core claims.',
  communications: 'Translate the story into campaigns, congresses, Veeva content and patient tools.',
}

/**
 * Connected 3-Discipline Operating System Strip at the top of `/services`.
 * Shows how Insights → Strategy → Communications interlock as one continuous loop.
 */
export function DisciplineSystemStrip({ disciplines }: { disciplines: DisciplineSummary[] }) {
  if (!disciplines.length) return null

  return (
    <section
      aria-label="How our disciplines connect"
      data-surface="warm"
      className="surface-grain border-b border-border bg-warm py-8 sm:py-10"
    >
      <div className="wrap">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono text-xs font-semibold tracking-[0.16em] text-magenta-dark uppercase">
            CONNECTED OPERATING SYSTEM · {disciplines.length} INTERLOCKING DISCIPLINES
          </p>
          <p className="text-xs font-medium text-muted-foreground">
            Engage us for a single brief or run all three end-to-end
          </p>
        </div>

        <ol className="grid gap-3 md:grid-cols-3 md:gap-4">
          {disciplines.map((d, index) => {
            const cleanId = stegaClean(d.id)
            const mode = resolveVisualMode(cleanId, index)
            const theme = disciplineAccents[cleanId] ?? disciplineAccents[mode] ?? disciplineAccents.insights

            return (
              <li key={cleanId || index} className="relative flex">
                <Link
                  href={`#${encodeURIComponent(cleanId)}`}
                  className="group flex w-full focus-visible:outline-none"
                >
                  <Card
                    variant="elevated"
                    className={cn(
                      'relative flex w-full flex-col justify-between gap-4 p-5 transition-all duration-200 group-focus-visible:ring-3 group-focus-visible:ring-ring sm:p-6',
                      theme.borderHover,
                    )}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <Badge variant={theme.badgeVariant} className="font-mono tracking-[0.14em] uppercase">
                          0{index + 1} · {stegaClean(d.name)}
                        </Badge>
                        <span aria-hidden className={cn(theme.dotClass, 'size-4')} />
                      </div>
                      <p className="mt-3.5 font-display text-xl leading-snug font-bold tracking-tight text-ink transition-colors group-hover:text-magenta-dark">
                        {d.heading}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {ROLE_SUMMARY[mode]}
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-border/80 pt-3 text-xs font-bold text-ink">
                      <span className="font-mono text-[11px] tracking-[0.1em] text-muted-foreground uppercase">
                        {d.services.length} deliverables
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-magenta-dark">
                        Jump to section
                        <ArrowDownRight className="size-3.5 transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:translate-y-0.5" aria-hidden />
                      </span>
                    </div>
                  </Card>
                </Link>

                {index < disciplines.length - 1 && (
                  <span
                    aria-hidden
                    className="pointer-events-none absolute top-1/2 -right-3.5 z-20 hidden size-7 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background text-ink shadow-xs md:flex"
                  >
                    <ArrowRight className="size-3.5 text-magenta" />
                  </span>
                )}
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
