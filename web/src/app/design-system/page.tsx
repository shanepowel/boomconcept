import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { CatalogueLabel, DisciplineCard, MetricCard, Surface } from '@/components/ds'
import { SpecimenShowcase } from '@/components/ds/specimen-showcase'
import { SubNav } from '@/components/site/sub-nav'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { boomColors } from '@/lib/design-tokens'
import { disciplines as defaultDisciplines } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Design System',
  description: 'BOOM! Healthcare Communications — shadcn + Tailwind v4 token, typography, surface, and component architecture.',
  robots: { index: false, follow: false },
}

const swatches = [
  { name: 'BOOM! Magenta', token: '--magenta', hex: boomColors.magenta, role: 'Primary ignition CTA, focus ring, active accents' },
  { name: 'Magenta Soft', token: '--magenta-soft', hex: boomColors.magentaSoft, role: 'Dark-surface highlights & catalogue stamps' },
  { name: 'Electric Violet', token: '--violet', hex: boomColors.violet, role: 'Strategy discipline & fuse mid-spectrum' },
  { name: 'Spark Cyan', token: '--cyan-brand', hex: boomColors.cyan, role: 'Communications discipline & data accents' },
  { name: 'Stage Obsidian', token: '--stage', hex: boomColors.stage, role: 'Full-bleed hero skies & pyrotechnic canvas' },
  { name: 'Concert Night', token: '--night', hex: boomColors.night, role: 'Side A, Lineup Desk & dark editorial bands' },
  { name: 'Warm Stock', token: '--warm', hex: boomColors.warm, role: 'Tactile paper stock for editorial contrast' },
  { name: 'Studio Ink', token: '--ink', hex: boomColors.ink, role: 'Display headlines, rules & primary text' },
]

export default function DesignSystemPage() {
  const sections = [
    { id: 'tokens', label: '01 · Tokens & Palette' },
    { id: 'typography', label: '02 · Typography Triad' },
    { id: 'primitives', label: '03 · Surfaces & shadcn' },
    { id: 'compositions', label: '04 · Domain Blocks' },
  ]

  return (
    <>
      <section
        data-hero-theme="dark"
        data-surface="stage"
        className="surface-grain relative isolate overflow-hidden border-b border-white/10"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 right-[-10%] size-[540px] rounded-full opacity-35 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(255,45,149,0.55) 0%, rgba(122,47,181,0.35) 48%, transparent 72%)',
          }}
        />
        <div className="wrap py-[clamp(56px,8vw,108px)]">
          <CatalogueLabel code="SYSTEM · V2.0" tone="light">
            shadcn/ui · radix-nova · Tailwind v4
          </CatalogueLabel>
          <h1 className="editorial-display max-w-[15ch] text-white">
            Concert energy. <span className="poster__lit">Clinical precision.</span>
          </h1>
          <p className="mt-6 max-w-[58ch] text-lg leading-relaxed text-white/80">
            The living design system for BOOM! Healthcare Communications—unifying OKLCH color primitives, surface-scoped semantic themes, a three-voice typographic system, and accessible <code className="font-mono text-magenta-soft">shadcn</code> components.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button asChild variant="glass" size="lg">
              <Link href="/">
                <ArrowLeft aria-hidden /> Back to live site
              </Link>
            </Button>
            <Badge variant="magenta" className="px-3 py-1 font-mono">
              Press ⌘K anywhere to search
            </Badge>
          </div>
        </div>
      </section>

      <SubNav items={sections} label="System chapters" />

      {/* 01: Tokens */}
      <Surface id="tokens" surface="paper">
        <div className="wrap">
          <CatalogueLabel code="CHAPTER 01">Brand Primitives & OKLCH Palette</CatalogueLabel>
          <h2 className="type-title max-w-[22ch]">One fuse palette across UI, SVG, and Canvas.</h2>
          <p className="mt-3 max-w-[60ch]">
            Every color is defined once in perceptual OKLCH in <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-sm">src/styles/tokens.css</code> and mirrored in <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-sm">src/lib/design-tokens.ts</code> so particle fireworks and UI components stay locked in tune.
          </p>

          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {swatches.map((s) => (
              <li key={s.token}>
                <Card className="h-full p-0">
                  <div
                    className="h-24 w-full border-b border-border"
                    style={{ backgroundColor: s.hex }}
                  />
                  <CardContent className="p-4">
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="font-display font-bold text-foreground">{s.name}</p>
                      <code className="font-mono text-xs text-muted-foreground uppercase">{s.hex}</code>
                    </div>
                    <code className="mt-1 block font-mono text-xs text-magenta-dark">{s.token}</code>
                    <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{s.role}</p>
                  </CardContent>
                </Card>
              </li>
            ))}
          </ul>
        </div>
      </Surface>

      {/* 02: Typography */}
      <Surface id="typography" surface="warm" grain>
        <div className="wrap">
          <CatalogueLabel code="CHAPTER 02">Typography Triad</CatalogueLabel>
          <h2 className="type-title max-w-[22ch]">Three voices, each doing the job it was cut for.</h2>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            <Card variant="sleeve">
              <CardHeader>
                <Badge variant="magenta">--font-display</Badge>
                <CardTitle className="mt-2 text-2xl">Bricolage Grotesque</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="font-display text-5xl leading-[0.92] font-extrabold tracking-[-0.048em] text-ink">
                  HARD BRIEFS.
                </p>
                <p className="text-sm text-muted-foreground">
                  Expressive architectural display face for poster headlines, Side A/B track titles, and hero numerals—delivering density without pinching geometric glyphs.
                </p>
              </CardContent>
            </Card>

            <Card variant="sleeve">
              <CardHeader>
                <Badge variant="violet">--font-sans</Badge>
                <CardTitle className="mt-2 text-2xl">DM Sans</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="font-sans text-xl leading-relaxed text-ink">
                  When the science is complex or your team is stretched, clarity wins.
                </p>
                <p className="text-sm text-muted-foreground">
                  Open counters and calm proportions keep clinical, regulatory, and strategic long-form copy effortless at 16–18px.
                </p>
              </CardContent>
            </Card>

            <Card variant="sleeve">
              <CardHeader>
                <Badge variant="cyan">--font-mono</Badge>
                <CardTitle className="mt-2 text-2xl">JetBrains Mono</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="font-mono text-2xl font-bold tracking-[0.08em] text-ink tabular-nums">
                  SIDE A · 01 · 300+
                </p>
                <p className="text-sm text-muted-foreground">
                  Tabular monospace numerals for vinyl catalogue codes, track indices, reading durations, live studio clocks, and touring rider stamps.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </Surface>

      {/* 03: Surfaces & shadcn Primitives */}
      <Surface id="primitives" surface="paper">
        <div className="wrap">
          <CatalogueLabel code="CHAPTER 03">Surfaces & shadcn Primitives</CatalogueLabel>
          <h2 className="type-title max-w-[24ch] mb-10">Scoped themes & accessible Radix controls.</h2>
          <SpecimenShowcase />
        </div>
      </Surface>

      {/* 04: Domain Compositions */}
      <Surface id="compositions" surface="warm" grain>
        <div className="wrap">
          <CatalogueLabel code="CHAPTER 04">Domain Compositions</CatalogueLabel>
          <h2 className="type-title max-w-[24ch]">Agency patterns built on the system.</h2>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <MetricCard value="300+" label="Healthcare brands" detail="Global, regional & local markets" accent="magenta" />
            <MetricCard value="50+" label="Brand launches" detail="From pre-launch MoA to congress" accent="violet" />
            <MetricCard value="70+" label="Therapy areas" detail="Oncology, rare disease, neurology & more" accent="cyan" />
            <MetricCard value="#23" label="UK Best Workplaces™" detail="Great Place To Work® 2026" accent="magenta" />
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {defaultDisciplines.map((d, i) => (
              <DisciplineCard key={d.id} index={i} id={d.id} name={d.name} services={d.services} />
            ))}
          </div>
        </div>
      </Surface>
    </>
  )
}
