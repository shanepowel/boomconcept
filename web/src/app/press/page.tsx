import type { Metadata } from 'next'
import Image from 'next/image'
import { ArrowRight, Download, ExternalLink, FileText, Mail, Phone } from 'lucide-react'
import { CatalogueLabel, DisciplineCard, MetricCard, Surface } from '@/components/ds'
import { BrandInUse } from '@/components/ds/brand-in-use'
import { CopyButton } from '@/components/site/copy-button'
import { SubNav } from '@/components/site/sub-nav'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { boomColors } from '@/lib/design-tokens'
import { disciplines, getPressKit, getProof, getSettings, getTeam } from '@/lib/data'
import { boilerplateFor, pressEmail } from '@/lib/press'

export const metadata: Metadata = {
  title: 'Press',
  description:
    'Press information for BOOM! Healthcare Communications: company boilerplate, key facts, logos, brand colours, typefaces and a media contact.',
}

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.boom-cc.com'
const longDate = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/London' })
const formatDate = (iso: string) => longDate.format(new Date(iso))

const swatches = [
  { name: 'BOOM! Magenta', hex: boomColors.magenta, use: 'The logo colour. Primary actions and highlights.' },
  { name: 'Magenta Soft', hex: boomColors.magentaSoft, use: 'Highlights and small labels on dark backgrounds.' },
  { name: 'Electric Violet', hex: boomColors.violet, use: 'Strategy discipline.' },
  { name: 'Spark Cyan', hex: boomColors.cyan, use: 'Communications discipline.' },
  { name: 'Stage', hex: boomColors.stage, use: 'Hero backgrounds.' },
  { name: 'Concert Night', hex: boomColors.night, use: 'Dark feature bands and the footer.' },
  { name: 'Warm Stock', hex: boomColors.warm, use: 'Off-white paper background.' },
  { name: 'Studio Ink', hex: boomColors.ink, use: 'Headlines and body text.' },
]

// WCAG 2.x relative luminance and contrast, so each swatch can say which text colour reads on it.
function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
function contrast(a: string, b: string) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}
function textOn(hex: string) {
  const onWhite = contrast(hex, '#ffffff')
  const onInk = contrast(hex, boomColors.ink)
  return onWhite >= onInk ? { label: 'White text', ratio: onWhite } : { label: 'Ink text', ratio: onInk }
}
function rgb(hex: string) {
  return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(', ')
}

const typefaces = [
  {
    variable: '--font-display',
    name: 'Bricolage Grotesque',
    badge: 'magenta' as const,
    sample: <p className="font-display text-[clamp(2.5rem,6vw,3rem)] leading-[0.92] font-extrabold tracking-[-0.048em] text-ink">Hard briefs.</p>,
    use: 'Headlines and large numbers. Bold and compact without losing its shape.',
  },
  {
    variable: '--font-sans',
    name: 'DM Sans',
    badge: 'violet' as const,
    sample: <p className="font-sans text-xl leading-relaxed text-ink">When the science is complex, clarity wins.</p>,
    use: 'Body text and interface labels. Calm and easy to read at 16 to 18px.',
  },
  {
    variable: '--font-mono',
    name: 'JetBrains Mono',
    badge: 'cyan' as const,
    sample: <p className="font-mono text-xl font-bold tracking-[0.08em] text-ink tabular-nums sm:text-2xl">SIDE A · 01 · 300+</p>,
    use: 'Small labels, numbering and figures.',
  },
]

export default async function PressPage() {
  const [settings, press, team, proof] = await Promise.all([getSettings(), getPressKit(), getTeam(), getProof()])
  const email = pressEmail(press, settings)
  const boilerplate = boilerplateFor(press, settings)
  const spokespeople = press.spokespeople.map((slug) => team.find((member) => member.slug === slug)).filter((member) => member !== undefined)
  const hasNews = press.releases.length > 0 || press.coverage.length > 0
  const awards = [proof.workplace.certification, ...proof.workplace.badges]

  const sections = [
    { id: 'about', label: 'About BOOM!' },
    { id: 'facts', label: 'Key facts' },
    ...(spokespeople.length ? [{ id: 'people', label: 'Spokespeople' }] : []),
    ...(hasNews ? [{ id: 'news', label: 'News' }] : []),
    { id: 'logos', label: 'Logos' },
    { id: 'colours', label: 'Colours' },
    { id: 'type', label: 'Typefaces' },
    { id: 'in-use', label: 'In use' },
    { id: 'contact', label: 'Media contact' },
  ]

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: `Press | ${settings.name}`,
    url: `${siteUrl}/press`,
    ...(press.updatedAt && { dateModified: press.updatedAt }),
    about: {
      '@type': 'Organization',
      name: settings.name,
      url: siteUrl,
      logo: `${siteUrl}/images/boom-logo.png`,
      description: boilerplate,
      sameAs: [settings.linkedinUrl],
      contactPoint: { '@type': 'ContactPoint', contactType: 'media relations', email, ...(press.contactPhone && { telephone: press.contactPhone }) },
      employee: spokespeople.map((person) => ({ '@type': 'Person', name: person.fullName, jobTitle: person.role })),
    },
    ...(press.coverage.length > 0 && {
      mentions: press.coverage.map((item) => ({ '@type': 'NewsArticle', headline: item.headline, datePublished: item.date, url: item.url, publisher: { '@type': 'Organization', name: item.outlet } })),
    }),
  }
  const facts: { value: string; label: string; detail?: string; accent: 'magenta' | 'violet' | 'cyan' }[] = [
    ...settings.stats.slice(0, 3).map((stat, i) => ({
      value: `${stat.value}+`,
      label: stat.label.charAt(0).toUpperCase() + stat.label.slice(1),
      accent: (['magenta', 'violet', 'cyan'] as const)[i],
    })),
    { value: '#23', label: 'UK Best Workplaces™', detail: 'Great Place To Work® 2026 (small)', accent: 'magenta' },
  ]

  return (
    <>
      <section
        data-hero-theme="dark"
        data-surface="stage"
        className="surface-grain relative isolate overflow-hidden border-b border-white/10"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute -top-56 right-[-18%] size-[min(760px,150vw)] opacity-35"
          style={{
            // A soft radial gradient instead of a CSS blur filter: same glow, far cheaper to paint.
            background:
              'radial-gradient(circle closest-side, rgba(255,45,149,0.5) 0%, rgba(122,47,181,0.3) 45%, rgba(122,47,181,0.1) 70%, transparent 100%)',
          }}
        />
        <div className="wrap py-[clamp(56px,8vw,108px)]">
          <CatalogueLabel tone="light">Press</CatalogueLabel>
          <h1 className="editorial-display max-w-[15ch] text-white">
            Writing about <span className="poster__lit">BOOM!?</span>
          </h1>
          <p className="mt-6 max-w-[58ch] text-lg leading-relaxed text-white/80">
            Everything you need in one place: who we are, the numbers, our logo, colours and typefaces, and who to talk to.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button asChild variant="magenta" size="lg">
              <a href={`mailto:${email}?subject=Press%20enquiry`}>
                <Mail aria-hidden /> Email a press enquiry
              </a>
            </Button>
            <Button asChild variant="glass" size="lg">
              <a href="/press/press-kit.zip" download>
                <Download aria-hidden /> Download the press kit <span className="font-mono text-xs opacity-80">(ZIP)</span>
              </a>
            </Button>
          </div>
          {press.updatedAt && (
            <p className="mt-6 font-mono text-xs tracking-[0.08em] text-white/70">
              Last updated <time dateTime={press.updatedAt}>{formatDate(press.updatedAt)}</time>
            </p>
          )}
        </div>
      </section>

      <SubNav items={sections} label="Press page sections" />

      {/* About */}
      <Surface id="about" surface="paper" className="scroll-mt-32">
        <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
          <div className="min-w-0">
            <CatalogueLabel>About BOOM!</CatalogueLabel>
            <h2 className="type-title max-w-[22ch]">The short version</h2>
            <blockquote className="mt-6 border-l-4 border-magenta pl-5 text-lg leading-relaxed whitespace-pre-line text-foreground">
              <p>{boilerplate}</p>
            </blockquote>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
              <CopyButton text={boilerplate} label="Copy this text" />
              <p className="text-sm text-muted-foreground">
                Our name is styled <strong className="text-foreground">BOOM!</strong>, in capitals with an exclamation mark.
              </p>
            </div>
          </div>
          <div className="min-w-0">
            <h3 className="font-display text-xl font-bold tracking-tight text-foreground">At a glance</h3>
            <ul className="mt-4 divide-y divide-border border-y border-border">
              {settings.proofPoints.map((point) => (
                <li key={point} className="py-3 leading-snug">{point}</li>
              ))}
            </ul>
          </div>
        </div>
      </Surface>

      {/* Facts */}
      <Surface id="facts" surface="warm" grain className="scroll-mt-32">
        <div className="wrap">
          <CatalogueLabel>Key facts</CatalogueLabel>
          <h2 className="type-title max-w-[22ch]">The numbers</h2>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {facts.map((fact) => (
              <li key={fact.label} className="min-w-0">
                <MetricCard value={fact.value} label={fact.label} detail={fact.detail} accent={fact.accent} className="h-full" />
              </li>
            ))}
          </ul>
          <h3 className="mt-14 font-display text-xl font-bold tracking-tight text-foreground">Recognition</h3>
          <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {awards.map((award) => (
              <li key={award.src} className="flex min-w-0 flex-col items-center gap-3 rounded-2xl bg-card p-4 text-center ring-1 ring-border">
                <Image src={award.src} alt={award.alt} width={96} height={96} className="h-24 w-auto object-contain" />
                <p className="text-xs leading-snug text-muted-foreground">
                  {award.rank && <strong className="block font-display text-base text-foreground">{award.rank}</strong>}
                  {award.label}
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-muted-foreground">
            Great Place To Work® UK, 2026.{' '}
            <a href={proof.workplace.source} target="_blank" rel="noopener noreferrer" className="link-underline font-semibold text-foreground">
              See the certification<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </p>

          <h3 className="mt-14 font-display text-xl font-bold tracking-tight text-foreground">What we do</h3>
          <ul className="mt-6 grid gap-6 lg:grid-cols-3">
            {disciplines.map((d, i) => (
              <li key={d.id} className="min-w-0">
                <DisciplineCard index={i} id={d.id} name={d.name} services={d.services} />
              </li>
            ))}
          </ul>
        </div>
      </Surface>

      {spokespeople.length > 0 && (
        <Surface id="people" surface="paper" className="scroll-mt-32">
          <div className="wrap">
            <CatalogueLabel>Spokespeople</CatalogueLabel>
            <h2 className="type-title max-w-[22ch]">Who you can talk to</h2>
            <p className="mt-3 max-w-[60ch] text-muted-foreground">
              Available for interviews and comment. Download a headshot to use alongside your coverage.
            </p>
            <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {spokespeople.map((person) => (
                <li key={person.slug} className="min-w-0">
                  <Card className="h-full p-0">
                    <Image
                      src={person.photo.src}
                      alt={person.photo.alt || `${person.fullName}, ${person.role}`}
                      width={600}
                      height={600}
                      sizes="(min-width: 64rem) 30vw, (min-width: 48rem) 45vw, 90vw"
                      className="aspect-square w-full object-cover object-[center_25%]"
                    />
                    <CardHeader>
                      <CardTitle className="text-xl">
                        <h3>{person.fullName}</h3>
                      </CardTitle>
                      <p className="text-sm font-semibold text-magenta-dark">{person.role}</p>
                    </CardHeader>
                    <CardContent className="flex flex-1 flex-col gap-4 pb-5">
                      {person.bio && <p className="line-clamp-5 text-sm leading-relaxed text-muted-foreground">{person.bio}</p>}
                      <Button asChild variant="outlineBrand" size="sm" className="mt-auto w-fit">
                        <a href={person.photo.src} download>
                          <Download aria-hidden /> Headshot<span className="sr-only"> of {person.fullName}</span>
                        </a>
                      </Button>
                    </CardContent>
                  </Card>
                </li>
              ))}
            </ul>
          </div>
        </Surface>
      )}

      {hasNews && (
        <Surface id="news" surface="warm" grain className="scroll-mt-32">
          <div className="wrap grid gap-12 lg:grid-cols-2">
            {press.releases.length > 0 && (
              <div className="min-w-0">
                <CatalogueLabel>News</CatalogueLabel>
                <h2 className="type-title">Press releases</h2>
                <ul className="mt-8 divide-y divide-border border-y border-border">
                  {press.releases.map((release) => (
                    <li key={`${release.date}-${release.title}`} className="py-5">
                      <time dateTime={release.date} className="font-mono text-xs tracking-[0.08em] text-muted-foreground uppercase">
                        {formatDate(release.date)}
                      </time>
                      <h3 className="mt-1 font-display text-lg leading-snug font-bold text-foreground">
                        {release.href ? (
                          <a href={release.href} className="link-underline">
                            {release.title}
                            {release.href.endsWith('.pdf') && <span className="ml-2 font-mono text-xs font-normal text-muted-foreground">PDF</span>}
                          </a>
                        ) : (
                          release.title
                        )}
                      </h3>
                      {release.summary && <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{release.summary}</p>}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {press.coverage.length > 0 && (
              <div className="min-w-0">
                <CatalogueLabel>In the press</CatalogueLabel>
                <h2 className="type-title">Coverage</h2>
                <ul className="mt-8 divide-y divide-border border-y border-border">
                  {press.coverage.map((item) => (
                    <li key={item.url} className="py-5">
                      <p className="font-mono text-xs tracking-[0.08em] text-muted-foreground uppercase">
                        {item.outlet} · <time dateTime={item.date}>{formatDate(item.date)}</time>
                      </p>
                      <h3 className="mt-1 font-display text-lg leading-snug font-bold text-foreground">
                        <a href={item.url} target="_blank" rel="noopener noreferrer" className="link-underline">
                          {item.headline}
                          <ExternalLink aria-hidden className="ml-1.5 inline size-4 align-[-2px]" />
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      </h3>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </Surface>
      )}

      {/* Logos */}
      <Surface id="logos" surface="paper" className="scroll-mt-32">
        <div className="wrap">
          <CatalogueLabel>Logos</CatalogueLabel>
          <h2 className="type-title max-w-[22ch]">Our logo</h2>
          <p className="mt-3 max-w-[60ch] text-muted-foreground">
            Use the full-colour logo on light backgrounds and the reversed logo on dark ones. Leave space around it at least the height of the “B”, and please don’t recolour, stretch or add effects.
          </p>
          <p className="mt-3 max-w-[60ch] text-muted-foreground">
            Need a vector (SVG or EPS) or print-resolution file? <a href={`mailto:${email}?subject=Logo%20request`} className="link-underline font-semibold text-foreground">Ask us</a> and we’ll send one.
          </p>
          <ul className="mt-10 grid gap-6 md:grid-cols-2">
            {[
              { file: '/images/boom-logo.png', label: 'For light backgrounds', bg: 'bg-white', surface: 'paper' as const },
              { file: '/images/boom-logo-reversed.png', label: 'For dark backgrounds', bg: 'bg-night', surface: 'night' as const },
            ].map((logo) => (
              <li key={logo.file} className="min-w-0">
                <Card className="h-full p-0">
                  <div data-surface={logo.surface} className={`grid place-items-center border-b border-border px-6 py-12 ${logo.bg}`}>
                    <Image src={logo.file} alt={`BOOM! Healthcare Communications logo, ${logo.label.toLowerCase()}`} width={240} height={127} className="h-auto w-[min(240px,70%)]" />
                  </div>
                  <CardContent className="flex flex-wrap items-center justify-between gap-3 p-5">
                    <div>
                      <p className="font-semibold text-foreground">{logo.label}</p>
                      <p className="text-sm text-muted-foreground">PNG, transparent, 640 × 338 px</p>
                    </div>
                    <Button asChild variant="outlineBrand">
                      <a href={logo.file} download>
                        <Download aria-hidden /> Download<span className="sr-only"> logo {logo.label.toLowerCase()}</span>
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              </li>
            ))}
          </ul>
        </div>
      </Surface>

      {/* Colours */}
      <Surface id="colours" surface="warm" grain className="scroll-mt-32">
        <div className="wrap">
          <CatalogueLabel>Colours</CatalogueLabel>
          <h2 className="type-title max-w-[22ch]">Brand colours</h2>
          <p className="mt-3 max-w-[60ch] text-muted-foreground">
            Magenta leads. Violet and cyan mark our disciplines. Each swatch shows the text colour that reads clearly on it, with its contrast ratio.
          </p>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {swatches.map((s) => {
              const text = textOn(s.hex)
              return (
                <li key={s.hex} className="min-w-0">
                  <Card className="h-full p-0">
                    <div
                      className="flex h-24 items-end border-b border-border p-3 text-xs font-semibold"
                      style={{ backgroundColor: s.hex, color: text.label === 'White text' ? '#ffffff' : boomColors.ink }}
                    >
                      Aa · {text.label}
                    </div>
                    <CardContent className="p-4">
                      <p className="font-display font-bold text-foreground">{s.name}</p>
                      <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-3 gap-y-0.5 font-mono text-xs text-muted-foreground">
                        <dt>HEX</dt>
                        <dd className="text-foreground uppercase">{s.hex}</dd>
                        <dt>RGB</dt>
                        <dd className="text-foreground">{rgb(s.hex)}</dd>
                        <dt>Contrast</dt>
                        <dd className="text-foreground">
                          {text.ratio.toFixed(1)}:1 {text.ratio >= 4.5 ? '(AA)' : text.ratio >= 3 ? '(large text only)' : ''}
                        </dd>
                      </dl>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.use}</p>
                    </CardContent>
                  </Card>
                </li>
              )
            })}
          </ul>
        </div>
      </Surface>

      {/* Typefaces */}
      <Surface id="type" surface="paper" className="scroll-mt-32">
        <div className="wrap">
          <CatalogueLabel>Typefaces</CatalogueLabel>
          <h2 className="type-title max-w-[22ch]">Three typefaces</h2>
          <p className="mt-3 max-w-[60ch] text-muted-foreground">All three are free Google Fonts.</p>
          <ul className="mt-10 grid gap-6 lg:grid-cols-3">
            {typefaces.map((t) => (
              <li key={t.name} className="min-w-0">
                <Card variant="sleeve" className="h-full">
                  <CardHeader>
                    <Badge variant={t.badge}>{t.variable.replace('--font-', '')}</Badge>
                    <CardTitle className="mt-2 text-2xl">
                      <h3>{t.name}</h3>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div aria-hidden>{t.sample}</div>
                    <p className="text-sm text-muted-foreground">{t.use}</p>
                  </CardContent>
                </Card>
              </li>
            ))}
          </ul>
        </div>
      </Surface>

      {/* In use */}
      <Surface id="in-use" surface="warm" grain className="scroll-mt-32">
        <div className="wrap">
          <CatalogueLabel>In use</CatalogueLabel>
          <h2 className="type-title mb-10 max-w-[24ch]">How it comes together</h2>
          <BrandInUse />
        </div>
      </Surface>

      {/* Contact */}
      <Surface id="contact" surface="night" className="scroll-mt-32 bg-night text-white">
        <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end">
          <div className="min-w-0">
            <CatalogueLabel>Media contact</CatalogueLabel>
            <h2 className="type-title max-w-[20ch] text-white">Need a quote, an interview or an image?</h2>
            <p className="mt-4 max-w-[52ch] text-white/80">
              Email us with your deadline and we’ll put you in touch with the right person.
            </p>
          </div>
          <div className="flex min-w-0 flex-col gap-4">
            {press.contactName && (
              <p className="text-white">
                <strong className="block font-display text-xl">{press.contactName}</strong>
                {press.contactRole && <span className="text-white/75">{press.contactRole}</span>}
              </p>
            )}
            <Button asChild variant="magenta" size="xl" className="w-full sm:w-fit">
              <a href={`mailto:${email}?subject=Press%20enquiry`}>
                <Mail aria-hidden /> <span className="truncate">{email}</span>
              </a>
            </Button>
            {press.contactPhone && (
              <a href={`tel:${press.contactPhone.replace(/[^\d+]/g, '')}`} className="inline-flex min-h-11 w-fit items-center gap-2 font-semibold text-white link-underline">
                <Phone aria-hidden className="size-4" /> {press.contactPhone}
              </a>
            )}
            <a href="/press/press-kit.zip" download className="inline-flex min-h-11 w-fit items-center gap-2 font-semibold text-white link-underline">
              <FileText aria-hidden className="size-4" /> Download the press kit (ZIP)
            </a>
            <a
              href={settings.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 w-fit items-center gap-2 font-semibold text-white link-underline"
            >
              Follow BOOM! on LinkedIn <ArrowRight aria-hidden className="size-4" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </div>
      </Surface>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
    </>
  )
}
