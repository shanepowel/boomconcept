import { getEditorialLists } from '@/content/editorial-lists'
import { SubNav } from '@/components/site/sub-nav'
import { pageSections, sectionCopy } from '@/content/page-sections'
import type { Metadata } from 'next'
import Image from 'next/image'
import { ArrowDown } from 'lucide-react'
import { CtaBand, Eyebrow, PageHero, EditableSectionHead, TextLink } from '@/components/site/blocks'
import { Button } from '@/components/ui/button'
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
          <Button asChild variant="magenta" size="xl"><a href="#approach">See our approach <ArrowDown aria-hidden /></a></Button>
          {featured && <TextLink href="#case-studies">{examplesOnly ? 'Browse example briefs' : 'Browse case studies'}</TextLink>}
        </div>
      </PageHero>
      {featured && <SubNav items={sections} />}

      <section id="approach" className="wrap section-pad">
        <EditableSectionHead page={page} id="approach" defaults={pageSections.work.approach} />
        <ol className="tracklist tracklist--light">
          {lists.approachSteps.map(({ title, body, output }, index) => (
            <li key={title}>
              <span aria-hidden className="tracklist__n">{String(index + 1).padStart(2, '0')}</span>
              <h3 className="tracklist__title">{title}</h3>
              <div className="tracklist__body">
                <p>{body}</p>
                <p className="mt-3 font-semibold text-magenta-dark">You get: {output.charAt(0).toLowerCase() + output.slice(1)}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-7"><TextLink href="/services#how-we-work">See how we handle delivery and approval</TextLink></div>
      </section>

      {featured && (
        <section id="case-studies" aria-labelledby="featured-study" className="bg-night text-white">
          <div className="wrap section-pad grid gap-8 lg:grid-cols-[1fr_1fr] lg:gap-14">
            <div>
              <Eyebrow tone="light">{featured.isExample ? 'Illustrative case study' : 'Featured case study'}</Eyebrow>
              <h2 id="featured-study" className="type-title text-white">{featured.title}</h2>
              <p className="mt-3 text-sm font-bold text-magenta-soft">{featured.therapyArea}</p>
              <p className="mt-5 max-w-[48ch] text-white/80">{featured.challenge}</p>
              <div className="mt-6"><TextLink href={`/work/${encodeURIComponent(featured.slug)}`} light>{featured.isExample ? 'Read the example' : 'Read the full case study'}</TextLink></div>
            </div>
            {featured.image ? (
              <Image src={featured.image.src} alt={featured.image.alt} width={1440} height={900} sizes="(min-width: 1024px) 44vw, 90vw" className="aspect-[8/5] w-full self-start object-cover" />
            ) : (
              <dl className="border-t border-magenta-soft">
                <div className="border-b border-white/20 py-5">
                  <dt className="mb-2 text-sm font-bold text-magenta-soft">Who needed to hear it</dt>
                  <dd className="text-white/85">{featured.audience}</dd>
                </div>
                <div className="border-b border-white/20 py-5">
                  <dt className="mb-2 text-sm font-bold text-magenta-soft">What the work involved</dt>
                  <dd className="text-white/85">{featured.work}</dd>
                </div>
              </dl>
            )}
          </div>
        </section>
      )}

      {otherCases.length > 0 && (
        <section id="more-work" className="wrap section-pad">
          <EditableSectionHead page={page} id="moreWork" defaults={pageSections.work.moreWork} />
          <div className="grid gap-7 md:grid-cols-2">
            {otherCases.map((study) => (
              <article key={study.slug} className="border-t border-ink pt-5">
                {study.image && <Image src={study.image.src} alt={study.image.alt} width={1440} height={900} sizes="(min-width: 768px) 44vw, 90vw" className="mb-5 aspect-[8/5] w-full object-cover" />}
                <Eyebrow>{study.therapyArea || 'Case study'}{study.isExample && ' · Example brief'}</Eyebrow>
                <h3 className="text-2xl text-pretty">{study.title}</h3>
                <p className="mt-3 max-w-[55ch]">{study.challenge}</p>
                <div className="mt-4"><TextLink href={`/work/${encodeURIComponent(study.slug)}`}>{study.isExample ? 'Read the example' : 'Read the case study'}<span className="sr-only">, {study.title}</span></TextLink></div>
              </article>
            ))}
          </div>
        </section>
      )}

      <section className="border-t border-border bg-warm">
        <div className="wrap flex flex-wrap items-center justify-between gap-4 py-6">
          <TextLink href="/#lineup">See who we’d put on your brief</TextLink>
          <TextLink href="/insights">Read more about how we think</TextLink>
        </div>
      </section>
      <CtaBand hue="work" title={sectionCopy(page, 'work', 'workCta').title} body={sectionCopy(page, 'work', 'workCta').intro ?? ''} />
    </>
  )
}
