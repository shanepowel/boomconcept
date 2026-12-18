import { getEditorialLists } from '@/content/editorial-lists'
import { pageSections, sectionCopy } from '@/content/page-sections'
import type { Metadata } from 'next'
import Image from 'next/image'
import { ArrowDown } from 'lucide-react'
import { CatalogueLabel } from '@/components/ds'
import { CtaBand, EditableSectionHead, Eyebrow, SectionHead, TextLink } from '@/components/site/blocks'
import { AwardsWall } from '@/components/site/awards-wall'
import { OfficeStrip } from '@/components/site/office-strip'
import { SubNav } from '@/components/site/sub-nav'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { getPage, getProof, getSettings, getTeam, industryAwards } from '@/lib/data'

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPage('about', { stega: false })
  return { title: page.seoTitle || 'About', description: page.seoDescription }
}

export default async function AboutPage() {
  const [page, team, settings, { workplace, glassdoor, teamMix }] = await Promise.all([
    getPage('about'),
    getTeam(),
    getSettings(),
    getProof(),
  ])
  const lists = getEditorialLists('about', page.editorialLists)
  const founder = team.find((m) => m.isFounder) ?? team[0]
  const leaders = team

  return (
    <>
      <section
        data-hero-theme="dark"
        data-surface="stage"
        className="relative isolate overflow-hidden bg-stage text-white"
      >
        {page.image && (
          <Image
            src={page.image.src}
            alt={page.image.alt}
            fill
            preload
            fetchPriority="high"
            sizes="100vw"
            className="-z-20 object-cover object-[center_40%]"
          />
        )}
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,var(--stage)_14%,color-mix(in_oklch,var(--stage)_68%,transparent)_48%,color-mix(in_oklch,var(--stage)_20%,transparent)_100%)] max-lg:bg-[linear-gradient(0deg,var(--stage)_42%,color-mix(in_oklch,var(--stage)_38%,transparent)_100%)]"
        />
        <div className="wrap flex min-h-[min(84vh,780px)] flex-col justify-end py-[clamp(56px,7vw,96px)] lg:justify-center">
          <Eyebrow tone="light">{page.eyebrow || 'About BOOM!'}</Eyebrow>
          <h1 className="editorial-display max-w-[12ch] text-white lg:text-[clamp(3.4rem,7vw,7rem)]">
            {page.title}
          </h1>
          {page.lede && (
            <p className="mt-6 max-w-[50ch] text-lg leading-relaxed text-white/85 sm:text-xl">
              {page.lede}
            </p>
          )}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button asChild variant="magenta" size="xl">
              <a href="#people">
                Meet the band <ArrowDown className="size-4" aria-hidden />
              </a>
            </Button>
            <Button asChild variant="glass" size="xl">
              <a href="#story">Our story</a>
            </Button>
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

      {/* The Band */}
      <section id="people" data-surface="night" className="surface-grain bg-night lg:scroll-mt-14">
        <div className="wrap section-pad">
          <div className="grid items-end gap-10 md:grid-cols-[7fr_5fr]">
            <div>
              <CatalogueLabel code="ONE BAND" tone="light">
                Specialisms & Craft
              </CatalogueLabel>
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

            <Card variant="glass" className="relative p-8">
              <span
                aria-hidden
                className="absolute -top-5 left-6 font-display text-7xl leading-none font-extrabold text-magenta"
              >
                &ldquo;
              </span>
              <blockquote className="font-display text-2xl leading-snug font-semibold tracking-tight text-white">
                {glassdoor.quote}
              </blockquote>
              <figcaption className="mt-5 text-sm text-muted-foreground">
                {glassdoor.attribution} ·{' '}
                <a
                  href={glassdoor.url}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-magenta-soft link-underline"
                >
                  {glassdoor.rating} on Glassdoor
                </a>
              </figcaption>
            </Card>
          </div>

          <ul className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-5">
            {teamMix.disciplines.map((d) => (
              <li key={d.label} className="bg-night-2 p-6">
                <p className="font-display text-4xl font-extrabold tracking-tight text-white tabular-nums">
                  {d.count}
                </p>
                <p className="mt-2 font-semibold text-white">{d.label}</p>
                <p className="mt-1 text-sm text-muted-foreground">{d.note}</p>
              </li>
            ))}
          </ul>

          <p className="mt-8 text-[15px] text-muted-foreground">
            <span className="font-semibold text-white">Science runs deep.</span> Between us we&apos;ve studied{' '}
            {teamMix.backgrounds.slice(0, -1).join(', ').toLowerCase()} and{' '}
            {teamMix.backgrounds[teamMix.backgrounds.length - 1].toLowerCase()}, so the people writing about the data understand it.
          </p>

          <ul className="people-strip" aria-label="The band together">
            {workplace.photos
              .filter((ph) => ph.src !== page.image?.src)
              .slice(0, 4)
              .map((ph) => (
                <li key={ph.src}>
                  <Image
                    src={ph.src}
                    alt={ph.caption || ''}
                    width={800}
                    height={600}
                    sizes="(min-width: 64rem) 24vw, 46vw"
                    className="h-full w-full object-cover"
                  />
                </li>
              ))}
          </ul>
        </div>
      </section>

      {/* Side B: Beliefs */}
      <section id="beliefs" data-surface="warm" className="surface-grain bg-warm lg:scroll-mt-14">
        <div className="wrap section-pad">
          <CatalogueLabel code="SIDE B" tone="magenta">
            What we believe
          </CatalogueLabel>
          <SectionHead
            title={sectionCopy(page, 'about', 'beliefs').title}
            intro={sectionCopy(page, 'about', 'beliefs').intro}
            className="mb-0"
          />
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

      {/* Why BOOM! */}
      <section id="why" data-surface="paper" className="wrap section-pad lg:scroll-mt-14">
        <div className="grid gap-[clamp(32px,6vw,96px)] md:grid-cols-[5fr_7fr]">
          <div>
            <CatalogueLabel code="DIFFERENTIATORS">Why partner with us</CatalogueLabel>
            <h3 className="type-title text-[clamp(1.8rem,3vw,2.5rem)]">
              {sectionCopy(page, 'about', 'whyChoose').title}
            </h3>
            <p className="mt-4">{sectionCopy(page, 'about', 'whyChoose').intro}</p>
          </div>
          <div>
            <ol className="border-t-2 border-ink">
              {lists.differentiators.map((w, i) => (
                <li
                  key={w.title}
                  className="grid grid-cols-[48px_1fr] gap-x-4 border-b border-border py-5 sm:grid-cols-[48px_200px_1fr]"
                >
                  <span className="font-mono text-xs font-bold text-magenta tabular-nums pt-1">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h4 className="font-display text-lg font-bold text-ink">{w.title}</h4>
                  <p className="col-start-2 sm:col-start-auto">{w.body}</p>
                </li>
              ))}
            </ol>
            <h4 className="mt-10 font-mono text-xs font-bold tracking-[0.16em] text-ink uppercase">
              {sectionCopy(page, 'about', 'bestFitHeading').title}
            </h4>
            <ul className="mt-3 space-y-2">
              {lists.bestFit.map((f) => (
                <li
                  key={f.body}
                  className="relative pl-7 before:absolute before:top-[0.8rem] before:left-0 before:h-0.5 before:w-4 before:bg-magenta"
                >
                  {f.body}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="awards-band">
          <div className="awards-band__proof">
            <h3 className="type-title text-[clamp(1.8rem,3vw,2.5rem)]">
              Proud to be a great place to work.
            </h3>
            <p className="awards-band__stat">
              <span>{workplace.headline.boom}</span> of the band say BOOM! is a great place to work, against{' '}
              {workplace.headline.typical} at a typical UK company.
            </p>
            <p className="mt-3">
              We&apos;re {workplace.lists[1]?.rank} in the UK&apos;s {workplace.lists[1]?.name}, and on four more lists this year.
            </p>
            <a
              href={workplace.source}
              className="mt-5 inline-flex font-bold text-ink link-underline [text-underline-offset:4px]"
            >
              See our Great Place To Work® profile
            </a>
          </div>
          <AwardsWall
            certification={workplace.certification}
            badges={workplace.badges}
            source={workplace.source}
          />
        </div>

        <div className="work-awards">
          <p className="work-awards__lead">And for the work.</p>
          <ul>
            {industryAwards.map((a) => (
              <li key={a.name + a.year}>
                <span className="work-awards__result">{a.result}</span>
                <span className="work-awards__name">
                  {a.name} {a.year}
                </span>
                <span className="work-awards__note">{a.note}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Leadership Credits */}
      <section id="band" data-surface="warm" className="surface-grain bg-warm lg:scroll-mt-14">
        <div className="wrap section-pad">
          <CatalogueLabel code="ALBUM CREDITS">Leadership</CatalogueLabel>
          <EditableSectionHead page={page} id="team" defaults={pageSections.about.team} />
          <ul className="credits credits--leaders">
            {leaders.map((m) => (
              <li key={m.slug} id={`person-${m.slug}`} className="credits__item scroll-mt-28">
                <div className="credits__photo ring-1 ring-border">
                  <Image
                    src={m.photo.src}
                    alt={m.photo.alt}
                    width={600}
                    height={630}
                    sizes="(min-width: 64rem) 24vw, (min-width: 40rem) 45vw, 90vw"
                    className="h-full w-full object-cover object-[center_22%]"
                  />
                </div>
                <p className="credits__part">{m.discipline}</p>
                <h3 className="credits__name">{m.fullName}</h3>
                <p className="credits__role">{m.role}</p>
                <p className="mt-3 text-[15.5px] leading-relaxed">{m.bio}</p>
                {m.linkedinUrl ? (
                  <a
                    href={m.linkedinUrl}
                    className="mt-4 inline-flex min-h-11 items-center text-sm font-bold text-ink link-underline"
                  >
                    {m.name} on LinkedIn
                  </a>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Founder Story */}
      <section id="story" data-surface="paper" className="wrap section-pad lg:scroll-mt-14">
        <div className="grid items-center gap-[clamp(40px,6vw,96px)] md:grid-cols-[7fr_5fr]">
          <div>
            <CatalogueLabel code="INDEPENDENT SINCE 2018">Origin Story</CatalogueLabel>
            <h2 className="type-title">{sectionCopy(page, 'about', 'story').title}</h2>
            <p className="mt-5 text-lg leading-relaxed">{founder.bio}</p>
            {founder.linkedinUrl ? (
              <a
                href={founder.linkedinUrl}
                className="mt-6 inline-block text-[15px] font-bold text-ink link-underline"
              >
                {founder.name} on LinkedIn
              </a>
            ) : null}
          </div>
          <figure id={`person-${founder.slug}`} className="mx-auto w-full max-w-[420px]">
            <div className="relative isolate">
              <div aria-hidden className="founder-splash" />
              <Image
                src={founder.photo.src}
                alt={founder.photo.alt}
                width={750}
                height={750}
                className="relative aspect-square w-full sleeve-cut object-cover shadow-xl"
              />
            </div>
            <figcaption className="mt-6 font-display text-lg font-bold text-ink">
              {founder.fullName}
              <span className="block font-sans text-sm font-medium text-muted-foreground">
                {founder.role}
              </span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Fuse Timeline */}
      <section aria-labelledby="timeline-heading" data-surface="paper" className="wrap pb-[clamp(64px,8vw,120px)]">
        <h2
          id="timeline-heading"
          className="font-mono text-xs font-bold tracking-[0.16em] text-ink uppercase"
        >
          {sectionCopy(page, 'about', 'timeline').title}
        </h2>
        <ol
          className="fuse mt-8"
          style={{ '--fuse-count': lists.milestones.length } as React.CSSProperties}
        >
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

      {/* Offices */}
      <section data-surface="night" className="surface-grain bg-night">
        <div id="offices" className="wrap py-[clamp(64px,8vw,120px)] lg:scroll-mt-14">
          <CatalogueLabel code="STUDIOS" tone="light">
            Where we are
          </CatalogueLabel>
          <h2 className="mb-8 type-title text-white">Three hubs. One team.</h2>
          <OfficeStrip offices={settings.offices} />
        </div>
      </section>

      <CtaBand
        title={sectionCopy(page, 'about', 'aboutCta').title}
        body={sectionCopy(page, 'about', 'aboutCta').intro ?? ''}
      />
    </>
  )
}
