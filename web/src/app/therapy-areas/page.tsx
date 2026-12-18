import { pageSections, sectionCopy } from '@/content/page-sections'
import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, AlertCircle, CheckCircle2 } from 'lucide-react'
import { stegaClean } from '@sanity/client/stega'
import { CatalogueLabel } from '@/components/ds'
import { CtaBand, EditableSectionHead, PageHero, TextLink } from '@/components/site/blocks'
import { SubNav } from '@/components/site/sub-nav'
import { TherapyDirectory } from '@/components/site/therapy-directory'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { therapyRayPalette } from '@/lib/design-tokens'
import { getCaseStudies, getPage, getSpecialistAreas, getTherapyAreas } from '@/lib/data'

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPage('therapyAreas', { stega: false })
  return { title: page.seoTitle || 'Therapy areas', description: page.seoDescription }
}

const crossCuttingThemes = [
  {
    name: 'Rare disease',
    note: 'Small patient populations, ultra-specialist centres, and every claim scrutinized word by word.',
  },
  {
    name: 'Biosimilars & brand defence',
    note: 'Protecting established value stories or building confidence in switching when exclusivity ends.',
  },
  {
    name: 'Multi-indication therapies',
    note: 'Keeping one coherent brand architecture as new indications, datasets, and specialist audiences arrive.',
  },
  {
    name: 'Pre-launch & MoA education',
    note: 'Aligning medical affairs, market access, and commercial teams around the unmet clinical need early.',
  },
]

export default async function TherapyAreasPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>
}) {
  const [page, specialist, areas, cases, { q }] = await Promise.all([
    getPage('therapyAreas'),
    getSpecialistAreas(),
    getTherapyAreas(),
    getCaseStudies(),
    searchParams,
  ])

  const sections = [
    { id: 'therapy-directory', label: 'Directory & Atlas' },
    { id: 'experience', label: 'Specialist Dossiers' },
    { id: 'across', label: 'Cross-portfolio' },
  ]

  return (
    <>
      <PageHero copy={page} map={sections} hue="therapy">
        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
          <TextLink href="#therapy-directory">Explore the directory</TextLink>
          <TextLink href="/contact?topic=credentials">Request credentials</TextLink>
        </div>
      </PageHero>
      <SubNav items={sections} />

      {/* Dual-Mode Constellation + Clinical Atlas */}
      <section
        id="therapy-directory"
        data-surface="night"
        className="surface-grain relative isolate overflow-hidden bg-night text-white"
      >
        <div className="wrap section-pad">
          <CatalogueLabel code="70+ THERAPY AREAS" tone="light">
            Interactive Constellation & Clinical Atlas
          </CatalogueLabel>
          <EditableSectionHead
            page={page}
            id="directory"
            defaults={pageSections.therapyAreas.directory}
            tone="light"
            className="mb-0"
          />
          <TherapyDirectory areas={areas} cases={cases} initialQuery={q ?? ''} />
        </div>
      </section>

      {/* Architectural Specialist Deep-Dive Dossiers (replaces plain HTML table) */}
      <section id="experience" data-surface="warm" className="surface-grain bg-warm">
        <div className="wrap section-pad">
          <CatalogueLabel code="DEEP EXPERIENCE">Where the Science Gets Hardest</CatalogueLabel>
          <EditableSectionHead page={page} id="experience" defaults={pageSections.therapyAreas.experience} />

          <ul className="grid gap-6 lg:grid-cols-2">
            {specialist.map((s, idx) => {
              const cleanName = stegaClean(s.name)
              const accent = therapyRayPalette[idx % therapyRayPalette.length]
              const isFeatured = idx === 0
              return (
                <li key={s.name} className={isFeatured ? 'lg:col-span-2' : undefined}>
                  <Card
                    variant="elevated"
                    className="h-full overflow-hidden p-0"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-card px-6 py-4 sm:px-7">
                      <div className="flex items-center gap-3">
                        <span
                          aria-hidden
                          className="size-3 rounded-full"
                          style={{ backgroundColor: accent, boxShadow: `0 0 12px ${accent}` }}
                        />
                        <span className="font-mono text-xs font-bold tracking-[0.14em] text-muted-foreground tabular-nums">
                          DOSSIER · {String(idx + 1).padStart(2, '0')}
                        </span>
                      </div>
                      <Link
                        href={`/contact?topic=credentials&specialism=${encodeURIComponent(cleanName)}#form`}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-magenta-dark hover:text-magenta"
                      >
                        <span>Credentials</span>
                        <ArrowRight className="size-3.5" aria-hidden />
                      </Link>
                    </div>

                    <div className={`grid gap-6 p-6 sm:p-7 ${isFeatured ? 'lg:grid-cols-[1fr_1.8fr] lg:items-center' : ''}`}>
                      <div>
                        <h3 className="font-display text-[clamp(1.65rem,2.6vw,2.2rem)] leading-tight font-extrabold text-ink">
                          {s.name}
                        </h3>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div className="rounded-xl border border-border bg-warm/65 p-4">
                          <p className="flex items-center gap-1.5 font-mono text-[11px] font-bold tracking-[0.12em] text-magenta-dark uppercase">
                            <AlertCircle className="size-3.5 shrink-0" aria-hidden />
                            Why it’s hard
                          </p>
                          <p className="mt-2 text-[15px] leading-relaxed text-body">
                            {s.challenge}
                          </p>
                        </div>

                        <div className="rounded-xl border border-border bg-white p-4">
                          <p className="flex items-center gap-1.5 font-mono text-[11px] font-bold tracking-[0.12em] text-ink uppercase">
                            <CheckCircle2 className="size-3.5 shrink-0 text-magenta" aria-hidden />
                            What we’ve worked on
                          </p>
                          <p className="mt-2 text-[15px] leading-relaxed font-medium text-ink">
                            {s.experience}
                          </p>
                        </div>
                      </div>
                    </div>
                  </Card>
                </li>
              )
            })}
          </ul>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
            <TextLink href="/about#people">Meet the scientists & writers behind the work</TextLink>
            <TextLink href="/services">Explore how we turn data into action</TextLink>
          </div>
        </div>
      </section>

      {/* Cross-Portfolio Commercial & Clinical Scenarios */}
      <section id="across" data-surface="paper" className="wrap section-pad">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
          <div>
            <CatalogueLabel code="CROSS-PORTFOLIO">Patterns That Travel</CatalogueLabel>
            <h2 className="type-title">{sectionCopy(page, 'therapyAreas', 'across').title}</h2>
            <p className="mt-4 max-w-[58ch] text-lg">{sectionCopy(page, 'therapyAreas', 'across').intro}</p>

            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {crossCuttingThemes.map((item) => (
                <li key={item.name}>
                  <Card className="h-full bg-warm/50 p-5">
                    <Badge variant="magenta" className="w-fit">
                      {item.name}
                    </Badge>
                    <p className="mt-2.5 text-sm leading-relaxed text-body">{item.note}</p>
                  </Card>
                </li>
              ))}
            </ul>
          </div>

          {cases.length > 0 && (
            <Card variant="sleeve" data-surface="night" className="surface-grain bg-night p-6 text-white sm:p-8">
              <CatalogueLabel code="IN PRACTICE" tone="light">
                Example Briefs & Case Studies
              </CatalogueLabel>
              <h3 className="font-display text-2xl font-bold text-white">
                See how we’d approach a brief.
              </h3>
              <ul className="mt-4 divide-y divide-white/12">
                {cases.slice(0, 3).map((study) => (
                  <li key={study.slug} className="py-4 first:pt-2 last:pb-0">
                    <p className="mb-1.5 font-mono text-[11px] tracking-[0.12em] text-magenta-soft uppercase">
                      {study.therapyArea}
                      {study.isExample && ' · Illustrative brief'}
                    </p>
                    <TextLink href={`/work/${encodeURIComponent(study.slug)}`} light>
                      {study.title}
                    </TextLink>
                  </li>
                ))}
              </ul>
            </Card>
          )}
        </div>
      </section>

      <CtaBand
        hue="therapy"
        title={sectionCopy(page, 'therapyAreas', 'therapyCta').title}
        body={sectionCopy(page, 'therapyAreas', 'therapyCta').intro ?? ''}
      />
    </>
  )
}
