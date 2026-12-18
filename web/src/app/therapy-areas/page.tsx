import { pageSections, sectionCopy } from '@/content/page-sections'
import type { Metadata } from 'next'
import { CatalogueLabel } from '@/components/ds'
import { CtaBand, EditableSectionHead, PageHero, Tags, TextLink } from '@/components/site/blocks'
import { SubNav } from '@/components/site/sub-nav'
import { TherapyDirectory } from '@/components/site/therapy-directory'
import { Card } from '@/components/ui/card'
import { getCaseStudies, getPage, getSpecialistAreas, getTherapyAreas } from '@/lib/data'

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPage('therapyAreas', { stega: false })
  return { title: page.seoTitle || 'Therapy areas', description: page.seoDescription }
}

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
    { id: 'therapy-directory', label: 'Directory' },
    { id: 'experience', label: 'Specialist experience' },
    { id: 'across', label: 'Across therapy areas' },
  ]

  return (
    <>
      <PageHero copy={page} map={sections} hue="therapy">
        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
          <TextLink href="#therapy-directory">Search therapy areas</TextLink>
          <TextLink href="/contact?topic=credentials">Request credentials</TextLink>
        </div>
      </PageHero>
      <SubNav items={sections} />

      {/* Interactive Starburst Directory */}
      <section
        id="therapy-directory"
        data-surface="night"
        className="surface-grain relative isolate overflow-hidden bg-night text-white"
      >
        <div className="wrap section-pad">
          <CatalogueLabel code="70+ THERAPY AREAS" tone="light">
            Interactive Experience Map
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

      {/* Specialist Experience Matrix */}
      <section id="experience" data-surface="warm" className="surface-grain bg-warm">
        <div className="wrap section-pad">
          <EditableSectionHead page={page} id="experience" defaults={pageSections.therapyAreas.experience} />
          <Card className="overflow-hidden p-0">
            <div className="hidden grid-cols-[3fr_4fr_5fr] gap-6 border-b border-border bg-ink px-7 py-3.5 font-mono text-xs font-bold tracking-[0.14em] text-white uppercase md:grid">
              <span>Area</span>
              <span>Why it’s hard to communicate</span>
              <span>What we’ve worked on</span>
            </div>
            {specialist.map((s) => (
              <div
                key={s.name}
                className="grid gap-2 border-b border-border bg-card px-7 py-6 transition-colors last:border-b-0 hover:bg-warm/60 md:grid-cols-[3fr_4fr_5fr] md:gap-6"
              >
                <h3 className="text-xl text-ink">{s.name}</h3>
                <p className="text-[16px]">
                  <span className="mb-1 block font-mono text-xs font-bold tracking-[0.12em] text-magenta-dark uppercase md:hidden">
                    Why it’s hard
                  </span>
                  {s.challenge}
                </p>
                <p className="text-[16px]">
                  <span className="mb-1 block font-mono text-xs font-bold tracking-[0.12em] text-magenta-dark uppercase md:hidden">
                    What we’ve worked on
                  </span>
                  {s.experience}
                </p>
              </div>
            ))}
          </Card>
          <div className="mt-8">
            <TextLink href="/about#people">Meet the people behind the work</TextLink>
          </div>
        </div>
      </section>

      <section id="across" data-surface="paper" className="wrap section-pad section-split">
        <div>
          <h2 className="type-title">{sectionCopy(page, 'therapyAreas', 'across').title}</h2>
          <p className="mt-4">{sectionCopy(page, 'therapyAreas', 'across').intro}</p>
          <Tags items={['Rare disease', 'Biosimilars', 'Brand substitution', 'Generics', 'Multi-indication therapies']} />
        </div>
        {cases.length > 0 && (
          <Card variant="sleeve" className="p-6 sm:p-8">
            <CatalogueLabel code="IN PRACTICE">Related Briefs</CatalogueLabel>
            <h3 className="text-2xl">See how we’d approach a brief.</h3>
            <ul className="mt-3 divide-y divide-border">
              {cases.slice(0, 3).map((study) => (
                <li key={study.slug} className="py-3.5">
                  <p className="mb-1 font-mono text-xs text-muted-foreground uppercase">
                    {study.therapyArea}
                    {study.isExample && ' · Illustrative case study'}
                  </p>
                  <TextLink href={`/work/${encodeURIComponent(study.slug)}`}>{study.title}</TextLink>
                </li>
              ))}
            </ul>
          </Card>
        )}
      </section>

      <CtaBand
        hue="therapy"
        title={sectionCopy(page, 'therapyAreas', 'therapyCta').title}
        body={sectionCopy(page, 'therapyAreas', 'therapyCta').intro ?? ''}
      />
    </>
  )
}
