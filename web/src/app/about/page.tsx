import { getEditorialLists } from '@/content/editorial-lists'
import { pageSections, sectionCopy } from '@/content/page-sections'
import type { Metadata } from 'next'
import Image from 'next/image'
import { CtaBand, EditableSectionHead, Eyebrow, SectionHead, TextLink } from '@/components/site/blocks'
import { AwardsWall } from '@/components/site/awards-wall'
import { OfficeStrip } from '@/components/site/office-strip'
import { SubNav } from '@/components/site/sub-nav'
import { getPage, getProof, getSettings, getTeam, industryAwards } from '@/lib/data'

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPage('about', { stega: false })
  return { title: page.seoTitle || 'About', description: page.seoDescription }
}

export default async function AboutPage() {
  const [page, team, settings, { workplace, glassdoor, teamMix }] = await Promise.all([getPage('about'), getTeam(), getSettings(), getProof()])
  const lists = getEditorialLists('about', page.editorialLists)
  const founder = team.find((m) => m.isFounder) ?? team[0]
  const leaders = team

  return (
    <>
      <section className="relative isolate overflow-hidden bg-night text-white">
        {page.image && <Image src={page.image.src} alt={page.image.alt} fill preload sizes="100vw" className="-z-20 object-cover object-[center_40%]" />}
        <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,var(--night)_12%,color-mix(in_oklch,var(--night)_65%,transparent)_48%,color-mix(in_oklch,var(--night)_15%,transparent)_100%)] max-lg:bg-[linear-gradient(0deg,var(--night)_40%,color-mix(in_oklch,var(--night)_35%,transparent)_100%)]" />
        <div className="wrap flex min-h-[min(80vh,760px)] flex-col justify-end py-[clamp(56px,7vw,96px)] lg:justify-center">
          <Eyebrow tone="light">{page.eyebrow || 'About BOOM!'}</Eyebrow>
          <h1 className="editorial-display max-w-[12ch] text-white lg:text-[clamp(3.4rem,7vw,7rem)]">{page.title}</h1>
          {page.lede && <p className="mt-6 max-w-[50ch] text-lg leading-relaxed text-white/85 sm:text-xl">{page.lede}</p>}
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a href="#people" className="inline-flex items-center gap-2 font-bold text-white link-underline">Meet the band</a>
            <a href="#story" className="inline-flex items-center gap-2 font-bold text-white link-underline">Our story</a>
          </div>
        </div>
      </section>
      <SubNav
        items={[
          { id: 'people', label: 'The band' },
          { id: 'beliefs', label: 'What we believe' },
          { id: 'why', label: 'Why BOOM!' },
          { id: 'band', label: 'Our leaders' },
          { id: 'story', label: 'Our story' },
          { id: 'offices', label: 'Where we are' },
        ]}
      />




      <section id="people" className="bg-night text-[#d9d6de] lg:scroll-mt-14">
        <div className="wrap section-pad">
          <div className="grid items-end gap-10 md:grid-cols-[7fr_5fr]">
            <div>
              <SectionHead
                tone="light"
                className="mb-0"
                title={`${settings.teamSize} specialists. One band.`}
                intro={`Writers, scientists, strategists, creatives and client services who work as one: no egos, no solo acts, and the credit shared. ${teamMix.where}`}
              />
              <div className="mt-8">
                <TextLink href="/careers" light>
                  Think you&apos;re a Wilbury?
                </TextLink>
              </div>
            </div>
            <figure className="relative rounded-2xl border border-[#2e2e2e] bg-night-2 p-8">
              <span aria-hidden className="absolute -top-6 left-6 text-7xl leading-none font-semibold text-magenta">&ldquo;</span>
              <blockquote className="text-2xl leading-snug font-medium tracking-tight text-white">{glassdoor.quote}</blockquote>
              <figcaption className="mt-5 text-sm">
                {glassdoor.attribution} ·{' '}
                <a href={glassdoor.url} target="_blank" rel="noreferrer" className="link-underline text-magenta-soft">
                  {glassdoor.rating} on Glassdoor
                </a>
              </figcaption>
            </figure>
          </div>
          <ul className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-[#2e2e2e] bg-[#2e2e2e] sm:grid-cols-2 lg:grid-cols-5">
            {teamMix.disciplines.map((d) => (
              <li key={d.label} className="bg-night-2 p-6">
                <p className="text-4xl font-semibold tracking-tight text-white">{d.count}</p>
                <p className="mt-2 font-semibold text-white">{d.label}</p>
                <p className="mt-1 text-[14px]">{d.note}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-[15px]">
            <span className="font-semibold text-white">Science runs deep.</span> Between us we&apos;ve studied {teamMix.backgrounds.slice(0, -1).join(', ').toLowerCase()} and{' '}
            {teamMix.backgrounds[teamMix.backgrounds.length - 1].toLowerCase()}, so the people writing about the data understand it.
          </p>
          <ul className="people-strip" aria-label="The band together">
            {workplace.photos.filter((ph) => ph.src !== page.image?.src).slice(0, 4).map((ph) => (
              <li key={ph.src}><Image src={ph.src} alt="" width={800} height={600} sizes="(min-width: 64rem) 24vw, 46vw" className="h-full w-full object-cover" /></li>
            ))}
          </ul>
        </div>
      </section>

      {/* Beliefs */}
      <section id="beliefs" className="lg:scroll-mt-14 bg-warm">
        <div className="wrap section-pad">
          <p className="side-a__label !text-magenta-dark">Side B · What we believe</p>
          <SectionHead title={sectionCopy(page, 'about', 'beliefs').title} intro={sectionCopy(page, 'about', 'beliefs').intro} className="mb-0" />
          <ol className="tracklist tracklist--light">
            {lists.beliefs.map((b, i) => (
              <li key={b.title}>
                <span aria-hidden className="tracklist__n">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="tracklist__title">{b.title}</h3>
                <div className="tracklist__body">
                  <p className="font-semibold text-magenta-dark">{b.short}</p>
                  <p className="mt-1">{b.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* How we succeed + why BOOM! */}
      <section id="why" className="wrap section-pad lg:scroll-mt-14">
        <div className="grid gap-[clamp(32px,6vw,96px)] md:grid-cols-[5fr_7fr]">
          <div>
            <h3 className="type-title text-[clamp(1.8rem,3vw,2.5rem)]">{sectionCopy(page, 'about', 'whyChoose').title}</h3>
            <p className="mt-4">{sectionCopy(page, 'about', 'whyChoose').intro}</p>
          </div>
          <div>
            <ol className="border-t-2 border-ink">
              {lists.differentiators.map((w, i) => (
                <li key={w.title} className="grid grid-cols-[48px_1fr] gap-x-4 border-b border-border py-5 sm:grid-cols-[48px_200px_1fr]">
                  <span className="text-sm font-bold text-magenta">{String(i + 1).padStart(2, '0')}</span>
                  <h4 className="text-lg font-semibold text-ink">{w.title}</h4>
                  <p className="col-start-2 sm:col-start-auto">{w.body}</p>
                </li>
              ))}
            </ol>
            <h4 className="mt-10 text-[13px] font-bold tracking-[0.14em] text-ink uppercase">{sectionCopy(page, 'about', 'bestFitHeading').title}</h4>
            <ul className="mt-3 space-y-2">
              {lists.bestFit.map((f) => (
                <li key={f.body} className="relative pl-7 before:absolute before:top-[0.8rem] before:left-0 before:h-0.5 before:w-4 before:bg-magenta">
                  {f.body}
                </li>
              ))}
            </ul>
          </div>
        </div>
              <div className="awards-band">
          <div className="awards-band__proof">
            <h3 className="type-title text-[clamp(1.8rem,3vw,2.5rem)]">Proud to be a great place to work.</h3>
            <p className="awards-band__stat"><span>{workplace.headline.boom}</span> of the band say BOOM! is a great place to work, against {workplace.headline.typical} at a typical UK company.</p>
            <p className="mt-3">We&apos;re {workplace.lists[1]?.rank} in the UK&apos;s {workplace.lists[1]?.name}, and on four more lists this year.</p>
            <a href={workplace.source} className="mt-5 inline-flex font-bold link-underline [text-underline-offset:4px]">See our Great Place To Work® profile</a>
          </div>
          <AwardsWall certification={workplace.certification} badges={workplace.badges} source={workplace.source} />
        </div>
        <div className="work-awards">
          <p className="work-awards__lead">And for the work.</p>
          <ul>
            {industryAwards.map((a) => (
              <li key={a.name + a.year}>
                <span className="work-awards__result">{a.result}</span>
                <span className="work-awards__name">{a.name} {a.year}</span>
                <span className="work-awards__note">{a.note}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>


      {/* The band */}
      <section id="band" className="wrap section-pad lg:scroll-mt-14">
        <EditableSectionHead page={page} id="team" defaults={pageSections.about.team}
        />
        <ul className="credits credits--leaders">
          {leaders.map((m) => (
            <li key={m.slug} id={`person-${m.slug}`} className="credits__item">
              <div className="credits__photo">
                <Image src={m.photo.src} alt={m.photo.alt} width={600} height={630} sizes="(min-width: 64rem) 30vw, (min-width: 40rem) 45vw, 90vw" className="h-full w-full object-cover object-[center_22%]" />
              </div>
              <p className="credits__part">{m.discipline}</p>
              <h3 className="credits__name">{m.fullName}</h3>
              <p className="credits__role">{m.role}</p>
              <p className="mt-3 text-[16px]">{m.bio}</p>
              {m.linkedinUrl ? (
                <a href={m.linkedinUrl} className="mt-4 inline-flex min-h-11 items-center text-sm font-bold text-ink link-underline">
                  {m.name} on LinkedIn
                </a>
              ) : null}
            </li>
          ))}
        </ul>
      </section>

      {/* Story */}
      <section id="story" className="wrap section-pad lg:scroll-mt-14">
        <div className="grid items-center gap-[clamp(40px,6vw,96px)] md:grid-cols-[7fr_5fr]">
          <div>
            <h2 className="type-title">{sectionCopy(page, 'about', 'story').title}</h2>
            <p className="mt-5 text-lg">{founder.bio}</p>
            {founder.linkedinUrl ? (
              <a href={founder.linkedinUrl} className="mt-6 inline-block text-[15px] font-bold text-ink link-underline">
                {founder.name} on LinkedIn
              </a>
            ) : null}
          </div>
          <figure id={`person-${founder.slug}`} className="mx-auto w-full max-w-[420px]">
            <div className="relative">
              <Image src={founder.photo.src} alt={founder.photo.alt} width={750} height={750} className="relative aspect-square w-full object-cover" />
            </div>
            <figcaption className="mt-8 font-bold text-ink">
              {founder.fullName}
              <span className="block text-[15px] font-medium text-[#5e5e5e]">{founder.role}</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Timeline */}
      <section aria-labelledby="timeline-heading" className="wrap pb-[clamp(64px,8vw,120px)]">
        <h2 id="timeline-heading" className="text-[13px] font-bold tracking-[0.14em] text-ink uppercase">
          {sectionCopy(page, 'about', 'timeline').title}
        </h2>
        <ol className="fuse mt-8" style={{ '--fuse-count': lists.milestones.length } as React.CSSProperties}>
          {lists.milestones.map((m, i) => {
            const last = i === lists.milestones.length - 1
            return (
              <li key={m.year} className={`fuse__stop ${last ? 'fuse__stop--now' : ''}`}>
                <span aria-hidden className="fuse__dot" />
                <p className="fuse__year">{m.year}</p>
                <p className="mt-2 text-[15px] leading-relaxed">{m.text}</p>
              </li>
            )
          })}
        </ol>
      </section>

      {/* Where we are */}
      <section className="bg-night text-[#d9d6de]">
        <div id="offices" className="wrap lg:scroll-mt-14 py-[clamp(64px,8vw,120px)]">
          <OfficeStrip offices={settings.offices} />
        </div>
      </section>

      <CtaBand title={sectionCopy(page, 'about', 'aboutCta').title} body={sectionCopy(page, 'about', 'aboutCta').intro ?? ''} />
    </>
  )
}
