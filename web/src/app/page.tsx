import { getEditorialLists } from '@/content/editorial-lists'
import { pageSections, sectionCopy } from '@/content/page-sections'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { CatalogueLabel, DisciplineCard } from '@/components/ds'
import { WorkplaceBadges } from '@/components/site/badges'
import { BoomAssembly } from '@/components/site/boom-assembly'
import { FactsTicker, PosterHero } from '@/components/site/poster-hero'
import { InsightFeature } from '@/components/site/insight-feature'
import { BriefLineup } from '@/components/site/brief-lineup'
import { CtaBand, EditableSectionHead, TextLink } from '@/components/site/blocks'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { disciplines as defaultDisciplines, getCaseStudies, getInsights, getPage, getProof, getSettings, getTeam } from '@/lib/data'

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPage('home', { stega: false })
  return { title: { absolute: page.seoTitle || page.title }, description: page.seoDescription }
}

export default async function HomePage() {
  const [page, settings, team, cases, insights, servicesPage, { workplace, teamMix }] = await Promise.all([
    getPage('home'),
    getSettings(),
    getTeam(),
    getCaseStudies(),
    getInsights(),
    getPage('services'),
    getProof(),
  ])
  const disciplines = servicesPage.servicesCopy?.disciplines ?? defaultDisciplines
  const [heroLine, ...rest] = (page.lede ?? '').split(/(?<=\.)\s+/)
  const band = sectionCopy(page, 'home', 'band')
  const bandLine = rest.join(' ') || band.intro
  const latest = insights.find((article) => article.featured) ?? insights[0]
  const featured = cases.find((study) => !study.isExample)
  const lists = getEditorialLists('home', page.editorialLists)
  const copy = (id: Parameters<typeof sectionCopy<'home'>>[2]) => sectionCopy(page, 'home', id)
  const [values, lineup, lean, people, cta] = [copy('values'), copy('lineup'), copy('lean'), copy('people'), copy('homeCta')]

  return (
    <>
      <PosterHero title={page.title} lede={heroLine} />
      <FactsTicker
        facts={[
          ...settings.offices.map(({ city }) => ({ href: '/about#offices', label: city })),
          { href: '/about#story', label: 'Independent since 2018' },
          ...(settings.stats[0] ? [{ href: '/work', label: `${settings.stats[0].value}+ ${settings.stats[0].label}` }] : []),
          ...(settings.stats[2] ? [{ href: '/therapy-areas', label: `${settings.stats[2].value}+ ${settings.stats[2].label}` }] : []),
          { href: '/careers#proof', label: `${workplace.lists[1]?.rank ?? ''} UK Best Workplaces 2026` },
          { href: '/services#veeva', label: 'Veeva partner' },
        ]}
      />

      {/* The Band */}
      <section id="band" aria-labelledby="band-title" data-surface="warm" className="home-band surface-grain">
        <div className="wrap home-band__grid">
          <div>
            <CatalogueLabel code="THE BAND">
              {settings.offices.map((o) => o.city).join(' · ')}
            </CatalogueLabel>
            <h2 id="band-title" className="home-band__title">
              <span className="home-band__num">{settings.teamSize}</span> {band.title}
            </h2>
            {bandLine && <p className="mt-5 max-w-[46ch] text-lg leading-relaxed">{bandLine}</p>}
            <ul className="home-band__crafts">
              {teamMix.disciplines
                .filter((d) => !/leadership/i.test(d.label))
                .map((d) => (
                  <li key={d.label}>
                    <span>{d.count}</span>
                    {d.label}
                  </li>
                ))}
            </ul>
            <p className="home-band__motto">{sectionCopy(page, 'home', 'bandMotto').title}</p>
            <div className="mt-6">
              <TextLink href="/about#people">Meet the band</TextLink>
            </div>
          </div>
          <ul className="home-band__photos" aria-label="The band together">
            {workplace.photos
              .filter((ph) => ph.src !== page.image?.src)
              .slice(1, 4)
              .map((ph) => (
                <li key={ph.src} className="group">
                  <Image
                    src={ph.src}
                    alt={ph.caption || ''}
                    width={1000}
                    height={750}
                    sizes="(min-width: 64rem) 30vw, 90vw"
                    className="h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
                  />
                  {ph.caption && (
                    <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent px-3.5 pt-8 pb-2.5 font-mono text-[11px] font-medium text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      {ph.caption}
                    </span>
                  )}
                </li>
              ))}
          </ul>
        </div>
      </section>

      {/* Side A: How we succeed */}
      <section id="side-a" aria-labelledby="values-title" data-surface="night" className="side-a surface-grain">
        <div className="wrap side-a__grid">
          <div className="side-a__stage">
            <BoomAssembly className="side-a__canvas" />
          </div>
          <div className="side-a__list">
            <CatalogueLabel code="SIDE A" tone="light">
              How we succeed
            </CatalogueLabel>
            <h2 id="values-title" className="type-title max-w-[22ch] text-pretty text-white">
              {values.title}
            </h2>
            <ol className="tracklist">
              {lists.values.map((value, i) => (
                <li key={value.title}>
                  <span aria-hidden className="tracklist__n">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="tracklist__title">{value.title}</h3>
                  <div className="tracklist__body">
                    {i === 0 && (
                      <dl className="tracklist__stats">
                        {settings.stats.map((stat) => (
                          <div key={stat.label}>
                            <dd>{stat.value}+</dd>
                            <dt>{stat.label}</dt>
                          </div>
                        ))}
                      </dl>
                    )}
                    <p>{value.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-8">
              <TextLink href="/about#beliefs" light>
                Side B: And what we believe
              </TextLink>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Brief Lineup Studio Desk */}
      <BriefLineup
        lineups={page.lineups ?? []}
        team={team}
        cases={cases}
        title={lineup.title}
        intro={lineup.intro}
      />

      {/* Featured Case Study */}
      {featured && (
        <section aria-labelledby="featured-work" data-surface="paper" className="wrap section-pad">
          <Link
            href={`/work/${encodeURIComponent(featured.slug)}`}
            className="group block rounded-2xl focus-visible:outline-none"
          >
            <Card
              variant="sleeve"
              className="grid gap-8 p-6 transition-all duration-300 hover:ring-magenta/45 sm:p-10 lg:grid-cols-[1fr_1.35fr] lg:items-center lg:gap-12"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="magenta">Featured Work</Badge>
                  {featured.therapyArea && <Badge variant="mono">{featured.therapyArea}</Badge>}
                </div>
                <h2
                  id="featured-work"
                  className="mt-4 type-title max-w-[20ch] text-pretty transition-colors group-hover:text-magenta-dark"
                >
                  {featured.title}
                </h2>
                <p className="mt-4 max-w-[52ch] text-body">
                  {featured.outcome || featured.challenge}
                </p>
                <span className="mt-6 inline-flex items-center gap-2 font-bold text-ink link-underline group-hover:text-magenta">
                  Read the case study{' '}
                  <ArrowRight
                    className="size-4 transition-transform duration-200 motion-safe:group-hover:translate-x-1"
                    aria-hidden
                  />
                </span>
              </div>
              {featured.image && (
                <div className="overflow-hidden sleeve-cut bg-night-2">
                  <Image
                    src={featured.image.src}
                    alt={featured.image.alt}
                    width={1440}
                    height={810}
                    sizes="(min-width: 1024px) 56vw, 90vw"
                    className="aspect-video w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
                  />
                </div>
              )}
            </Card>
          </Link>
        </section>
      )}

      {/* Services / Disciplines Trio */}
      <section data-surface="warm" className="surface-grain bg-warm">
        <div className="wrap section-pad">
          <EditableSectionHead
            page={page}
            id="services"
            defaults={pageSections.home.services}
            action={<TextLink href="/services">All services</TextLink>}
          />
          <ul className="grid gap-6 lg:grid-cols-3">
            {disciplines.map((discipline, i) => (
              <li key={discipline.id}>
                <DisciplineCard
                  index={i}
                  id={discipline.id}
                  name={discipline.name}
                  services={discipline.services}
                />
              </li>
            ))}
          </ul>

          <Card className="mt-12 grid items-center gap-x-12 gap-y-4 p-7 sm:p-9 md:grid-cols-[1fr_1.25fr]">
            <div>
              <CatalogueLabel code="AGILE BY DESIGN">No holding-company bloat</CatalogueLabel>
              <h3 className="font-display text-[clamp(1.65rem,2.6vw,2.25rem)] leading-tight font-bold text-pretty text-ink">
                {lean.title}
              </h3>
            </div>
            <div className="text-lg leading-relaxed">
              <p className="max-w-[54ch]">{lean.intro}</p>
              <div className="mt-5">
                <TextLink href="/about#why">Why choose BOOM!</TextLink>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Workplace / Culture Band */}
      <section aria-labelledby="people-title" data-surface="night" className="surface-grain bg-night text-white">
        <div className="wrap people-band">
          <div>
            <CatalogueLabel code="GREAT PLACE TO WORK® 2026" tone="light">
              Culture & Recognition
            </CatalogueLabel>
            <h2 id="people-title" className="type-title max-w-[22ch] text-pretty text-white">
              {people.title}
            </h2>
            <p className="mt-5 max-w-[52ch] text-lg text-white/85">{people.intro}</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-5">
              <WorkplaceBadges size="sm" />
              <TextLink href="/careers" light>
                Life at BOOM!
              </TextLink>
            </div>
          </div>
          {page.image && (
            <div className="people-band__photo ring-1 ring-white/15 shadow-[0_24px_60px_-28px_rgba(0,0,0,0.8)]">
              <Image
                src={page.image.src}
                alt={page.image.alt}
                width={1000}
                height={750}
                sizes="(min-width: 64rem) 46vw, 92vw"
                className="h-full w-full object-cover"
              />
            </div>
          )}
        </div>
      </section>

      {/* Latest Insight */}
      {latest && (
        <section data-surface="paper" className="wrap section-pad">
          <EditableSectionHead
            page={page}
            id="insights"
            defaults={pageSections.home.insights}
            action={<TextLink href="/insights">All insights</TextLink>}
          />
          <InsightFeature article={latest} />
        </section>
      )}

      <CtaBand title={cta.title} body={cta.intro ?? ''} />
    </>
  )
}
