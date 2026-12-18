import { stegaClean } from '@sanity/client/stega'
import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, CheckCircle2, FileCheck2, Layers, ShieldCheck, Sparkles } from 'lucide-react'
import { CatalogueLabel } from '@/components/ds'
import { BrandMoments } from '@/components/site/brand-moments'
import { CtaBand, EditableSectionHead, Eyebrow, PageHero, SectionHead, TextLink } from '@/components/site/blocks'
import { DisciplineSystemStrip, DisciplineVisual } from '@/components/site/discipline-visuals'
import { SubNav } from '@/components/site/sub-nav'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { pageSections, sectionCopy } from '@/content/page-sections'
import {
  capabilities as defaultCapabilities,
  disciplines as defaultDisciplines,
  getBrandMoments,
  getCaseStudies,
  getPage,
  getSettings,
  processSteps as defaultProcessSteps,
} from '@/lib/data'
import { disciplineAccents } from '@/lib/design-tokens'
import { cn } from '@/lib/utils'

const VEEVA_CHANNELS = [
  {
    name: 'PromoMats',
    code: 'MLR · REVIEW',
    detail: 'Referenced, annotated packs prepared cleanly for first-pass medical, legal and regulatory sign-off.',
  },
  {
    name: 'CLM',
    code: 'IN-CALL · IVA',
    detail: 'Modular interactive visual aids designed for fast field navigation and key-message tracking.',
  },
  {
    name: 'Approved Email',
    code: 'REP-TRIGGERED',
    detail: 'Compliant modular email templates and fragments tested across clinical desktop and mobile clients.',
  },
  {
    name: 'Engage Meeting',
    code: 'REMOTE · HCP',
    detail: 'Structured remote detailing decks built to hold specialist attention on screen.',
  },
  {
    name: 'Engage for Portals',
    code: 'SELF-SERVE · HUB',
    detail: 'Always-on scientific and brand hubs packaged cleanly for Veeva portal publishing.',
  },
] as const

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
    ...disciplines.map((d) => ({ id: stegaClean(d.id), label: d.name })),
    { id: 'veeva', label: 'Veeva' },
    { id: 'moments', label: 'When to call us' },
    { id: 'how-we-work', label: 'How we work' },
    { id: 'procurement', label: 'Procurement' },
  ]

  return (
    <>
      <PageHero copy={page} map={sections} hue="services">
        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
          <TextLink href={`#${encodeURIComponent(stegaClean(disciplines[0]?.id ?? 'insights'))}`}>
            Explore our disciplines
          </TextLink>
          <TextLink href="/therapy-areas">Find your therapy area</TextLink>
        </div>
      </PageHero>
      <SubNav items={sections} />

      {/* Connected 3-Discipline Operating System Overview */}
      <DisciplineSystemStrip disciplines={disciplines} />

      {/* Disciplines Deep-Dive */}
      {disciplines.map((d, i) => {
        const cleanId = stegaClean(d.id)
        const cleanName = stegaClean(d.name)
        const fallbackKeys = ['insights', 'strategy', 'communications'] as const
        const theme =
          disciplineAccents[cleanId] ??
          disciplineAccents[fallbackKeys[i % fallbackKeys.length]] ??
          disciplineAccents.insights
        const warm = i % 2 === 1

        const questionBorder = {
          magenta: 'border-l-magenta',
          violet: 'border-l-violet',
          cyan: 'border-l-cyan-brand',
        }[theme.accent]

        return (
          <section
            key={cleanId || i}
            id={cleanId}
            data-surface={warm ? 'warm' : 'paper'}
            className={cn('scroll-mt-28 border-b border-border/60 lg:scroll-mt-16', warm && 'surface-grain bg-warm')}
          >
            <div className="wrap section-pad grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start lg:gap-14">
              {/* Left Column: Architectural Identity + Schematic */}
              <div className="lg:sticky lg:top-24">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span aria-hidden className={theme.dotClass} />
                    <Badge variant={theme.badgeVariant} className="font-mono uppercase">
                      {theme.code}
                    </Badge>
                  </div>
                  {/* Decorative index, drawn with CSS content so it isn't read out or treated as text. */}
                  <span
                    aria-hidden
                    data-index={`0${i + 1}`}
                    className={cn(
                      'font-display text-4xl leading-none font-extrabold tracking-tighter opacity-25 before:content-[attr(data-index)] sm:text-5xl',
                      theme.numberColor,
                    )}
                  />
                </div>

                <h2 className="mt-3 font-display text-[clamp(2.35rem,5vw,4.1rem)] leading-[0.96] font-extrabold tracking-[-0.045em] text-ink">
                  {d.name}
                </h2>
                <p className="mt-4 text-lg leading-snug font-semibold text-ink sm:text-xl">
                  {d.heading}
                </p>

                <DisciplineVisual id={cleanId} index={i} className="mt-6" />
              </div>

              {/* Right Column: Narrative, Diagnostic Questions & Deliverables */}
              <div className="min-w-0">
                <p className="text-lg leading-relaxed text-body sm:text-xl sm:leading-relaxed">
                  {d.body}
                </p>

                {/* Diagnostic Questions */}
                <div className="mt-9">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-mono text-xs font-bold tracking-[0.16em] text-ink uppercase">
                      The questions we answer
                    </h3>
                    <span className="font-mono text-[11px] text-muted-foreground">
                      {d.questions.length} diagnostic prompts
                    </span>
                  </div>

                  <ol className="mt-3.5 grid gap-2.5">
                    {d.questions.map((q, qIdx) => (
                      <li
                        key={stegaClean(q) || qIdx}
                        className={cn(
                          'flex items-start gap-3.5 rounded-xl border border-border/80 border-l-4 bg-background/90 px-4 py-3.5 shadow-2xs',
                          questionBorder,
                        )}
                      >
                        <span className="mt-0.5 shrink-0 font-mono text-xs font-bold text-muted-foreground">
                          Q.{String(qIdx + 1).padStart(2, '0')}
                        </span>
                        <span className="font-medium text-ink">{q}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Capabilities & Deliverables Matrix */}
                <div className="mt-9 rounded-2xl border border-border/80 bg-background/75 p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-mono text-xs font-bold tracking-[0.16em] text-ink uppercase">
                      Capabilities &amp; deliverables
                    </h3>
                    <span className="font-mono text-[11px] text-muted-foreground">
                      {d.services.length} specialist outputs
                    </span>
                  </div>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {d.services.map((service) => (
                      <li key={stegaClean(service)}>
                        <Badge
                          variant="outline"
                          className="rounded-full border-border bg-background px-3.5 py-1.5 text-xs font-semibold text-ink shadow-2xs"
                        >
                          {service}
                        </Badge>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-4">
                    <span className="text-xs text-muted-foreground">
                      Senior-led from day one, with medical &amp; creative craft under one roof.
                    </span>
                    <Link
                      href={`/contact?service=${encodeURIComponent(cleanName)}#form`}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-magenta-dark transition-colors hover:text-magenta"
                    >
                      Discuss a {cleanName.toLowerCase()} brief
                      <ArrowRight className="size-4" aria-hidden />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )
      })}

      {/* Lineup Cross-Link Band */}
      <section className="border-y border-magenta/15 bg-magenta-tint">
        <div className="wrap grid items-center gap-x-12 gap-y-4 py-9 md:grid-cols-[1.15fr_1fr]">
          <div>
            <p className="font-mono text-xs font-semibold tracking-[0.15em] text-magenta-dark uppercase">
              SENIOR LINEUP · NO B-TEAM HANDOFF
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-bold text-pretty text-ink sm:text-3xl">
              What would this look like on your brief?
            </h2>
          </div>
          <div className="md:justify-self-end">
            <TextLink href="/#lineup">See how we’d put a team together</TextLink>
          </div>
        </div>
      </section>

      {/* Supporting Capabilities Bento */}
      <section data-surface="paper" className="wrap py-[clamp(56px,7vw,96px)]">
        <CatalogueLabel code="FULL STACK">Specialist Delivery</CatalogueLabel>
        <EditableSectionHead
          page={page}
          id="capabilities"
          defaults={pageSections.services.capabilities}
          className="mb-10"
        />
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((c, i) => (
            <li key={stegaClean(c.title) || i} className="flex">
              <Card
                variant="elevated"
                className="flex w-full flex-col justify-between gap-3 p-6 transition-colors hover:border-magenta/40"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold tracking-[0.14em] text-magenta-dark">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <Layers className="size-4 text-muted-foreground/60" aria-hidden />
                  </div>
                  <h3 className="mt-3 font-display text-xl leading-snug font-bold text-ink">
                    {c.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-body">{c.body}</p>
                </div>
              </Card>
            </li>
          ))}
        </ol>
      </section>

      {/* Veeva Certified Ecosystem Showcase */}
      <section id="veeva" data-surface="night" className="surface-grain scroll-mt-28 bg-night lg:scroll-mt-16">
        <div className="wrap section-pad">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start lg:gap-12">
            <div>
              <CatalogueLabel code="CERTIFIED PARTNER" tone="light">
                Veeva Ecosystem
              </CatalogueLabel>
              <SectionHead
                tone="light"
                className="mb-6"
                title={sectionCopy(page, 'services', 'veeva').title}
                intro={sectionCopy(page, 'services', 'veeva').intro}
              />

              {/* Pipeline Flow Pill Strip */}
              <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-5">
                <p className="font-mono text-[11px] font-semibold tracking-[0.15em] text-magenta-soft uppercase">
                  End-to-end certified workflow
                </p>
                <ol className="mt-4 grid gap-3 sm:grid-cols-3">
                  {[
                    { icon: Sparkles, step: '01', label: 'Modular Story & UX' },
                    { icon: FileCheck2, step: '02', label: 'PromoMats MLR Pack' },
                    { icon: ShieldCheck, step: '03', label: 'Vault Zip & QA Deploy' },
                  ].map(({ icon: Icon, step, label }) => (
                    <li
                      key={step}
                      className="rounded-xl border border-white/10 bg-night/70 p-3.5"
                    >
                      <div className="flex items-center justify-between text-magenta-soft">
                        <span className="font-mono text-xs font-bold">{step}</span>
                        <Icon className="size-4" aria-hidden />
                      </div>
                      <p className="mt-2 text-xs leading-snug font-semibold text-white">{label}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <ul className="grid gap-3 sm:grid-cols-2">
              {VEEVA_CHANNELS.map((channel, idx) => (
                <li
                  key={channel.name}
                  className={cn(
                    'flex flex-col justify-between rounded-2xl border border-white/14 bg-white/[0.04] p-5 transition-colors hover:border-magenta-soft/45 hover:bg-white/[0.06]',
                    idx === 0 && 'sm:col-span-2 border-magenta-soft/35 bg-magenta/10',
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-magenta-soft uppercase">
                        {channel.code}
                      </span>
                      <CheckCircle2 className="size-4 shrink-0 text-magenta-soft" aria-hidden />
                    </div>
                    <h3 className="mt-2 font-display text-xl font-bold text-white">
                      Veeva {channel.name}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-white/75">
                      {channel.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Brand Moments Lifecycle Player */}
      <section id="moments" data-surface="paper" className="wrap section-pad scroll-mt-28 lg:scroll-mt-16">
        <CatalogueLabel code="LIFECYCLE">Brand Moments</CatalogueLabel>
        <SectionHead
          title={sectionCopy(page, 'services', 'moments').title}
          intro={sectionCopy(page, 'services', 'moments').intro}
        />
        <BrandMoments moments={moments} cases={cases} />
      </section>

      {/* How We Work */}
      <section id="how-we-work" data-surface="warm" className="surface-grain scroll-mt-28 bg-warm lg:scroll-mt-16">
        <div className="wrap section-pad">
          <CatalogueLabel code="DELIVERY">Rhythm &amp; Review</CatalogueLabel>
          <EditableSectionHead page={page} id="delivery" defaults={pageSections.services.delivery} />
          <ol className="tracklist tracklist--light">
            {processSteps.map((s, i) => (
              <li key={stegaClean(s.title) || i}>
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
      <section id="procurement" data-surface="night" className="surface-grain scroll-mt-28 bg-night lg:scroll-mt-16">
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
                  <dt className="pt-0.5 font-mono text-xs text-white/65 uppercase">{k}</dt>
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
