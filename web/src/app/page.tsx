import { getEditorialLists } from '@/content/editorial-lists'
import { pageSections, sectionCopy } from '@/content/page-sections'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { WorkplaceBadges } from '@/components/site/badges'
import { BoomAssembly } from '@/components/site/boom-assembly'
import { FactsTicker, PosterHero } from '@/components/site/poster-hero'
import { InsightFeature } from '@/components/site/insight-feature'
import { BriefLineup } from '@/components/site/brief-lineup'
import { CtaBand, EditableSectionHead, TextLink } from '@/components/site/blocks'
import { disciplines as defaultDisciplines, getCaseStudies, getInsights, getPage, getProof, getSettings, getTeam } from '@/lib/data'

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPage('home', { stega: false })
  return { title: { absolute: page.seoTitle || page.title }, description: page.seoDescription }
}

export default async function HomePage() {
  const [page, settings, team, cases, insights, servicesPage, { workplace, teamMix }] = await Promise.all([getPage('home'), getSettings(), getTeam(), getCaseStudies(), getInsights(), getPage('services'), getProof()])
  const disciplines = servicesPage.servicesCopy?.disciplines ?? defaultDisciplines
  // The hero carries the first sentence of the intro; the rest introduces the band.
  const [heroLine, ...rest] = (page.lede ?? '').split(/(?<=\.)\s+/)
  const band = sectionCopy(page, 'home', 'band')
  const bandLine = rest.join(' ') || band.intro
  const latest = insights.find((article) => article.featured) ?? insights[0]
  // Only real, approved work earns a place on the home page. Example stories stay on the Work page.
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

      <section id="band" aria-labelledby="band-title" className="home-band">
        <div className="wrap home-band__grid">
          <div>
            <h2 id="band-title" className="home-band__title"><span className="home-band__num">{settings.teamSize}</span> {band.title}</h2>
            {bandLine && <p className="mt-5 max-w-[46ch] text-lg leading-relaxed">{bandLine}</p>}
            <ul className="home-band__crafts">
              {teamMix.disciplines.filter((d) => !/leadership/i.test(d.label)).map((d) => (
                <li key={d.label}><span>{d.count}</span>{d.label}</li>
              ))}
            </ul>
            <p className="home-band__motto">{sectionCopy(page, 'home', 'bandMotto').title}</p>
            <div className="mt-6"><TextLink href="/about#people">Meet the band</TextLink></div>
          </div>
          <ul className="home-band__photos" aria-label="The band together">
            {workplace.photos.filter((ph) => ph.src !== page.image?.src).slice(1, 4).map((ph) => (
              <li key={ph.src}><Image src={ph.src} alt="" width={1000} height={750} sizes="(min-width: 64rem) 30vw, 90vw" className="h-full w-full object-cover" /></li>
            ))}
          </ul>
        </div>
      </section>

      <section id="side-a" aria-labelledby="values-title" className="side-a">
        <div className="wrap side-a__grid">
          <div className="side-a__stage">
            <BoomAssembly className="side-a__canvas" />
          </div>
          <div className="side-a__list">
            <p className="side-a__label">Side A · How we succeed</p>
            <h2 id="values-title" className="type-title max-w-[22ch] text-pretty text-white">{values.title}</h2>
            <ol className="tracklist">
              {lists.values.map((value, i) => (
                <li key={value.title}>
                  <span aria-hidden className="tracklist__n">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="tracklist__title">{value.title}</h3>
                  <div className="tracklist__body">
                    {i === 0 && (
                      <dl className="tracklist__stats">
                        {settings.stats.map((stat) => (
                          <div key={stat.label}><dd>{stat.value}+</dd><dt>{stat.label}</dt></div>
                        ))}
                      </dl>
                    )}
                    <p>{value.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-8"><TextLink href="/about#beliefs" light>And what we believe</TextLink></div>
          </div>
        </div>
      </section>

      <BriefLineup lineups={page.lineups ?? []} team={team} cases={cases} title={lineup.title} intro={lineup.intro} />

      {featured && (
        <section aria-labelledby="featured-work" className="wrap pb-[clamp(56px,7vw,96px)]">
          <div className="grid gap-8 lg:grid-cols-[1fr_2.2fr] lg:gap-12">
            <p className="font-semibold text-ink">{featured.therapyArea}</p>
            <div>
              <h2 id="featured-work" className="type-title max-w-[22ch] text-pretty">{featured.title}</h2>
              {featured.image && <Image src={featured.image.src} alt={featured.image.alt} width={1440} height={810} sizes="(min-width: 1024px) 62vw, 90vw" className="mt-5 aspect-video w-full object-cover" />}
              <p className="mt-4 max-w-[60ch]">{featured.outcome || featured.challenge}</p>
              <div className="mt-5"><TextLink href={`/work/${encodeURIComponent(featured.slug)}`}>Read the case study</TextLink></div>
            </div>
          </div>
        </section>
      )}

      <section className="bg-warm">
        <div className="wrap section-pad">
          <EditableSectionHead page={page} id="services" defaults={pageSections.home.services} action={<TextLink href="/services">All services</TextLink>} />
          <ul className="grid gap-px bg-ink/15 md:grid-cols-3">
            {disciplines.map((discipline, i) => (
              <li key={discipline.id} className="bg-warm">
                <Link href={`/services#${discipline.id}`} className="group flex h-full flex-col gap-4 px-4 py-6 md:px-6">
                  <span aria-hidden className="text-sm font-bold text-magenta">{String(i + 1).padStart(2, '0')}</span>
                  <span className="text-[clamp(1.8rem,3vw,2.6rem)] leading-none font-bold tracking-[-0.04em] text-ink group-hover:text-magenta-dark">{discipline.name}</span>
                  <ul className="space-y-1.5 text-[15px] leading-snug">
                    {discipline.services.map((service) => <li key={service}>{service}</li>)}
                  </ul>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-14 grid items-start gap-x-12 gap-y-4 md:grid-cols-[1fr_1.2fr]">
            <h3 className="text-[clamp(1.6rem,2.6vw,2.2rem)] leading-tight font-semibold text-pretty text-ink">{lean.title}</h3>
            <div className="text-lg leading-relaxed">
              <p className="max-w-[54ch]">{lean.intro}</p>
              <div className="mt-5"><TextLink href="/about#why">Why choose BOOM!</TextLink></div>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="people-title" className="bg-night text-white">
        <div className="wrap people-band">
          <div>
            <h2 id="people-title" className="type-title max-w-[22ch] text-pretty text-white">{people.title}</h2>
            <p className="mt-5 max-w-[52ch] text-lg text-white/85">{people.intro}</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-5">
              <WorkplaceBadges size="sm" />
              <TextLink href="/careers" light>Life at BOOM!</TextLink>
            </div>
          </div>
          {page.image && (
            <div className="people-band__photo">
              <Image src={page.image.src} alt={page.image.alt} width={1000} height={750} sizes="(min-width: 64rem) 46vw, 92vw" className="h-full w-full object-cover" />
            </div>
          )}
        </div>
      </section>

      {latest && (
        <section className="wrap section-pad">
          <EditableSectionHead page={page} id="insights" defaults={pageSections.home.insights} action={<TextLink href="/insights">All insights</TextLink>} />
          <InsightFeature article={latest} />
        </section>
      )}

      <CtaBand title={cta.title} body={cta.intro ?? ''} />
    </>
  )
}
