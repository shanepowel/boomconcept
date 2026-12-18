import { BrandMoments } from '@/components/site/brand-moments'
import { pageSections, sectionCopy } from '@/content/page-sections'
import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { CatalogueLabel } from '@/components/ds'
import { CtaBand, Eyebrow, PageHero, EditableSectionHead, SectionHead, TextLink, Tags } from '@/components/site/blocks'
import { SubNav } from '@/components/site/sub-nav'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { disciplineAccents } from '@/lib/design-tokens'
import { capabilities as defaultCapabilities, disciplines as defaultDisciplines, getBrandMoments, getCaseStudies, getPage, getSettings, processSteps as defaultProcessSteps } from '@/lib/data'

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPage('services', { stega: false })
  return { title: page.seoTitle || 'Services', description: page.seoDescription }
}

export default async function ServicesPage() {
  const [page, moments, settings, cases] = await Promise.all([
    getPage('services'),
    getBrandMoments(),
    getSettings(),
    getCaseStudies(),
  ])

  const {
    disciplines = defaultDisciplines,
    capabilities = defaultCapabilities,
    processSteps = defaultProcessSteps,
  } = page.servicesCopy ?? {}

  const sections = [
    ...disciplines.map((d) => ({ id: d.id, label: d.name })),
    { id: 'moments', label: 'When to call us' },
    { id: 'how-we-work', label: 'How we work' },
    { id: 'procurement', label: 'Procurement' },
  ]

  return (
    <>
      <PageHero copy={page} map={sections} hue="services">
        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
          <TextLink href="#insights">Explore our services</TextLink>
          <TextLink href="/therapy-areas">Find your therapy area</TextLink>
        </div>
      </PageHero>
      <SubNav items={sections} />

      {/* Disciplines */}
      {disciplines.map((d, i) => {
        const theme = disciplineAccents[d.id] ?? disciplineAccents.insights
        const warm = i % 2 === 1
        return (
          <section
            key={d.id}
            id={d.id}
            data-surface={warm ? 'warm' : 'paper'}
            className={`lg:scroll-mt-14 ${warm ? 'surface-grain bg-warm' : ''}`}
          >
            <div className="wrap section-pad section-split">
              <div>
                <div className="mb-4 flex items-center gap-3">
                  <span aria-hidden className={theme.dotClass} />
                  <Badge variant={theme.badgeVariant} className="font-mono uppercase">
                    {theme.code}
                  </Badge>
                </div>
                <h2 className="mt-2 font-display text-[clamp(2.5rem,5vw,4.2rem)] leading-none font-extrabold tracking-[-0.045em] text-ink">
                  {d.name}
                </h2>
                <p className="mt-5 text-xl leading-snug font-medium text-ink">{d.heading}</p>
              </div>
              <div>
                <p className="text-lg leading-relaxed">{d.body}</p>
                <h3 className="mt-8 font-mono text-xs font-bold tracking-[0.16em] text-ink uppercase">
                  The questions we answer
                </h3>
                <ul className="mt-3">
                  {d.questions.map((q) => (
                    <li
                      key={q}
                      className="relative border-b border-border py-3.5 pl-7 text-ink before:absolute before:top-[1.45rem] before:left-0 before:h-0.5 before:w-4 before:bg-magenta"
                    >
                      {q}
                    </li>
                  ))}
                </ul>
                <h3 className="mt-8 font-mono text-xs font-bold tracking-[0.16em] text-ink uppercase">
                  Capabilities & Deliverables
                </h3>
                <Tags items={d.services} />
              </div>
            </div>
          </section>
        )
      })}

      <section className="border-y border-magenta/15 bg-magenta-tint">
        <div className="wrap grid items-center gap-x-12 gap-y-4 py-10 md:grid-cols-[1.1fr_1fr]">
          <h2 className="font-display text-3xl font-bold text-pretty text-ink">
            What would this look like on your brief?
          </h2>
          <div>
            <TextLink href="/#lineup">See how we’d put a team together</TextLink>
          </div>
        </div>
      </section>

      {/* Supporting capabilities */}
      <section data-surface="paper" className="wrap py-[clamp(56px,7vw,96px)]">
        <CatalogueLabel code="FULL STACK">Specialist Delivery</CatalogueLabel>
        <EditableSectionHead
          page={page}
          id="capabilities"
          defaults={pageSections.services.capabilities}
          className="mb-10"
        />
        <ol className="liner-notes">
          {capabilities.map((c, i) => (
            <li key={c.title}>
              <span aria-hidden className="liner-notes__n">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="liner-notes__title">{c.title}</h3>
              <p className="liner-notes__body">{c.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Veeva */}
      <section id="veeva" data-surface="night" className="surface-grain bg-night">
        <div className="wrap section-pad grid items-center gap-10 md:grid-cols-[7fr_5fr]">
          <div>
            <CatalogueLabel code="CERTIFIED PARTNER" tone="light">
              Veeva Ecosystem
            </CatalogueLabel>
            <SectionHead
              tone="light"
              className="mb-0"
              title={sectionCopy(page, 'services', 'veeva').title}
              intro={sectionCopy(page, 'services', 'veeva').intro}
            />
          </div>
          <ul className="grid grid-cols-2 gap-3">
            {['CLM', 'Approved Email', 'PromoMats', 'Engage Meeting', 'Engage for Portals'].map((c) => (
              <li
                key={c}
                className="flex items-center gap-2.5 rounded-xl border border-white/14 bg-white/[0.04] px-4 py-3.5 font-semibold text-white"
              >
                <CheckCircle2 className="size-4 shrink-0 text-magenta-soft" aria-hidden />
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Brand moments */}
      <section id="moments" data-surface="paper" className="wrap section-pad lg:scroll-mt-14">
        <CatalogueLabel code="LIFECYCLE">Brand Moments</CatalogueLabel>
        <SectionHead
          title={sectionCopy(page, 'services', 'moments').title}
          intro={sectionCopy(page, 'services', 'moments').intro}
        />
        <BrandMoments moments={moments} cases={cases} />
      </section>

      {/* How we work */}
      <section id="how-we-work" data-surface="warm" className="surface-grain bg-warm lg:scroll-mt-14">
        <div className="wrap section-pad">
          <CatalogueLabel code="DELIVERY">Rhythm & Review</CatalogueLabel>
          <EditableSectionHead page={page} id="delivery" defaults={pageSections.services.delivery} />
          <ol className="tracklist tracklist--light">
            {processSteps.map((s, i) => (
              <li key={s.title}>
                <span aria-hidden className="tracklist__n">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="tracklist__title">{s.title}</h3>
                <p className="tracklist__body">{s.body}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 max-w-3xl">
            From Microsoft Teams to Miro, we&apos;re set up to work just as well remotely as face to face. Every day starts with a quick team call, and when getting together will move the work on, we&apos;re there: in {settings.offices.map((o) => o.city).join(', ')} or at your office.
          </p>
          <div className="mt-5">
            <TextLink href="/work#approach">See the approach in practice</TextLink>
          </div>
        </div>
      </section>

      {/* Procurement */}
      <section id="procurement" data-surface="night" className="surface-grain bg-night lg:scroll-mt-14">
        <div className="wrap section-pad grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-center">
          <div>
            <Eyebrow tone="light">For procurement teams</Eyebrow>
            <h2 className="type-title text-white">{sectionCopy(page, 'services', 'procurement').title}</h2>
            <p className="mt-4 max-w-[600px] text-muted-foreground">
              Big organisations need suppliers they can check. We keep the essentials in one place: company details, data protection, information security, sustainability and our Veeva credentials. We work within the ABPI Code of Practice, report against SASB standards, and in 2025 had zero information security incidents.
            </p>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[15px] font-bold">
              <li>
                <Link href="/sustainability" className="text-white link-underline [text-underline-offset:4px]">
                  Sustainability and data security
                </Link>
              </li>
              <li>
                <a href={settings.sustainabilityUrl} className="text-white link-underline [text-underline-offset:4px]">
                  Sustainability report 2026
                </a>
              </li>
              <li>
                <Link href="/privacy" className="text-white link-underline [text-underline-offset:4px]">
                  Privacy policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-white link-underline [text-underline-offset:4px]">
                  Terms of use
                </Link>
              </li>
            </ul>
          </div>

          <Card variant="glass" className="min-w-0 p-5 sm:p-7">
            <dl className="space-y-3 text-[15px]">
              {[
                ['UK company', `${settings.name} Limited`],
                ['Company number', settings.companyNumber],
                ['VAT number', settings.vatNumber],
                ['Registered office', settings.registeredOffice],
                ['Danish company', `${settings.danishEntity.name}, CVR ${settings.danishEntity.cvr}`],
                ['Founded', '2018'],
              ].map(([k, v], i, all) => (
                <div
                  key={k}
                  className={
                    i < all.length - 1
                      ? 'grid gap-1 border-b border-white/10 pb-3 sm:grid-cols-[2fr_3fr] sm:gap-4'
                      : 'grid gap-1 sm:grid-cols-[2fr_3fr] sm:gap-4'
                  }
                >
                  <dt className="font-mono text-xs text-white/65 uppercase pt-0.5">{k}</dt>
                  <dd className="min-w-0 font-semibold break-words text-white sm:text-right">{v}</dd>
                </div>
              ))}
            </dl>
            <Button
              asChild
              variant="magenta"
              size="xl"
              className="mt-6 h-auto min-h-12 w-full px-4 py-2.5 text-center whitespace-normal"
            >
              <Link href="/contact?topic=procurement">
                Request supplier pack <ArrowRight aria-hidden />
              </Link>
            </Button>
          </Card>
        </div>
      </section>

      <CtaBand
        hue="services"
        title={sectionCopy(page, 'services', 'servicesCta').title}
        body={sectionCopy(page, 'services', 'servicesCta').intro ?? ''}
      />
    </>
  )
}
