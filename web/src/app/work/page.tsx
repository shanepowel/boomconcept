import { getEditorialLists } from '@/content/editorial-lists'
import { SubNav } from '@/components/site/sub-nav'
import { pageSections, sectionCopy } from '@/content/page-sections'
import type { Metadata } from 'next'
import Image from 'next/image'
import { ArrowDown } from 'lucide-react'
import { CatalogueLabel } from '@/components/ds'
import { CtaBand, PageHero, EditableSectionHead, TextLink } from '@/components/site/blocks'
import { WorkGrid } from '@/components/site/work-grid'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { getCaseStudies, getPage } from '@/lib/data'

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPage('work', { stega: false })
  return { title: page.seoTitle || 'Work', description: page.seoDescription }
}

export default async function WorkPage() {
  const [page, cases] = await Promise.all([getPage('work'), getCaseStudies()])
  const lists = getEditorialLists('work', page.editorialLists)
  const featured = cases.find((study) => !study.isExample) ?? cases[0]
  const otherCases = cases.filter((study) => study !== featured)
  const examplesOnly = cases.length > 0 && cases.every((study) => study.isExample)

  const sections = [
    { id: 'approach', label: 'Our approach' },
    { id: 'case-studies', label: examplesOnly ? 'Example briefs' : 'Featured study' },
    ...(otherCases.length ? [{ id: 'more-work', label: 'More work' }] : []),
  ]

  return (
    <>
      <PageHero copy={page} map={sections} hue="work">
        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Button asChild variant="magenta" size="xl">
            <a href="#approach">
              See our approach <ArrowDown aria-hidden />
            </a>
          </Button>
          {featured && (
            <TextLink href="#case-studies">
              {examplesOnly ? 'Browse example briefs' : 'Browse case studies'}
            </TextLink>
          )}
        </div>
      </PageHero>
      {featured && <SubNav items={sections} />}

      <section id="approach" data-surface="paper" className="wrap section-pad">
        <CatalogueLabel code="SIDE A · PROCESS">How we tackle hard briefs</CatalogueLabel>
        <EditableSectionHead page={page} id="approach" defaults={pageSections.work.approach} />
        <ol className="tracklist tracklist--light">
          {lists.approachSteps.map(({ title, body, output }, index) => (
            <li key={title}>
              <span aria-hidden className="tracklist__n">{String(index + 1).padStart(2, '0')}</span>
              <h3 className="tracklist__title">{title}</h3>
              <div className="tracklist__body">
                <p>{body}</p>
                <div className="mt-3 inline-flex items-center gap-2 rounded-lg bg-warm px-3 py-1.5 text-sm font-semibold text-magenta-dark">
                  <span className="font-mono text-xs uppercase opacity-75">Deliverable:</span>
                  <span>{output.charAt(0).toLowerCase() + output.slice(1)}</span>
                </div>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-8">
          <TextLink href="/services#how-we-work">See how we handle delivery and approval</TextLink>
        </div>
      </section>

      {featured && (
        <section
          id="case-studies"
          aria-labelledby="featured-study"
          data-surface="night"
          className="surface-grain bg-night text-white"
        >
          <div className="wrap section-pad grid items-center gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
            <div>
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <Badge variant="magenta">
                  {featured.isExample ? 'Illustrative case study' : 'Featured case study'}
                </Badge>
                {featured.therapyArea && <Badge variant="mono">{featured.therapyArea}</Badge>}
              </div>
              <h2 id="featured-study" className="type-title text-white">
                {featured.title}
              </h2>
              <p className="mt-5 max-w-[48ch] text-lg text-white/80">{featured.challenge}</p>
              <div className="mt-7">
                <TextLink href={`/work/${encodeURIComponent(featured.slug)}`} light>
                  {featured.isExample ? 'Read the example' : 'Read the full case study'}
                </TextLink>
              </div>
            </div>
            {featured.image ? (
              <div className="overflow-hidden sleeve-cut bg-night-2 ring-1 ring-white/15 shadow-2xl">
                <Image
                  src={featured.image.src}
                  alt={featured.image.alt}
                  width={1440}
                  height={900}
                  sizes="(min-width: 1024px) 46vw, 90vw"
                  className="aspect-[8/5] w-full object-cover"
                />
              </div>
            ) : (
              <Card variant="glass" className="p-6 sm:p-8">
                <dl className="divide-y divide-white/12">
                  <div className="pb-5">
                    <dt className="mb-2 font-mono text-xs font-bold tracking-[0.14em] text-magenta-soft uppercase">
                      Who needed to hear it
                    </dt>
                    <dd className="text-base leading-relaxed text-white/90">{featured.audience}</dd>
                  </div>
                  <div className="pt-5">
                    <dt className="mb-2 font-mono text-xs font-bold tracking-[0.14em] text-magenta-soft uppercase">
                      What the work involved
                    </dt>
                    <dd className="text-base leading-relaxed text-white/90">{featured.work}</dd>
                  </div>
                </dl>
              </Card>
            )}
          </div>
        </section>
      )}

      {otherCases.length > 0 && (
        <section id="more-work" data-surface="paper" className="wrap section-pad">
          <EditableSectionHead page={page} id="moreWork" defaults={pageSections.work.moreWork} />
          <WorkGrid cases={otherCases} />
        </section>
      )}

      <section data-surface="warm" className="border-t border-border bg-warm">
        <div className="wrap flex flex-wrap items-center justify-between gap-4 py-6">
          <TextLink href="/#lineup">See who we’d put on your brief</TextLink>
          <TextLink href="/insights">Read more about how we think</TextLink>
        </div>
      </section>
      <CtaBand
        hue="work"
        title={sectionCopy(page, 'work', 'workCta').title}
        body={sectionCopy(page, 'work', 'workCta').intro ?? ''}
      />
    </>
  )
}
