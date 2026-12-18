import type { Metadata } from 'next'
import { Bricolage_Grotesque, DM_Sans, JetBrains_Mono } from 'next/font/google'
import { draftMode } from 'next/headers'
import { VisualEditing } from 'next-sanity/visual-editing'
import { stegaClean } from '@sanity/client/stega'
import { SiteFooter } from '@/components/site/site-footer'
import { CookieBanner, ConsentAwareAnalytics } from '@/components/site/cookie-consent'
import { SiteHeader } from '@/components/site/site-header'
import type { FinderItem } from '@/components/site/command-finder'
import { webAnalyticsEnabled } from '@/lib/web-analytics'
import { getCaseStudies, getInsights, getSettings, getTeam, getTherapyAreas } from '@/lib/data'
import { isSanityConfigured } from '@/sanity/env'
import { canStreamPublishedContent, SanityLive } from '@/sanity/live'
import './globals.css'

const dmSans = DM_Sans({
  variable: '--font-dm-sans',
  subsets: ['latin'],
  display: 'swap',
})

const bricolage = Bricolage_Grotesque({
  variable: '--font-bricolage',
  subsets: ['latin'],
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-jetbrains-mono',
  subsets: ['latin'],
  display: 'swap',
})

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.boom-cc.com'

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings({ stega: false })
  return {
    robots: process.env.ENQUIRY_DEMO_MODE === 'true' ? { index: false, follow: false } : undefined,
    metadataBase: new URL(siteUrl),
    title: { default: settings.name, template: `%s | ${settings.name}` },
    description: settings.description,
    openGraph: { type: 'website', siteName: settings.name, images: ['/og.jpg'], locale: 'en_GB' },
    twitter: { card: 'summary_large_image' },
  }
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [settings, therapies, cases, insights, team] = await Promise.all([
    getSettings({ stega: false }),
    getTherapyAreas({ stega: false }),
    getCaseStudies({ stega: false }),
    getInsights({ stega: false }),
    getTeam({ stega: false }),
  ])
  const isDraft = (await draftMode()).isEnabled
  const showSanityLive = isSanityConfigured && (isDraft || await canStreamPublishedContent())
  const showAnalytics = webAnalyticsEnabled && !isDraft

  const finderItems: FinderItem[] = [
    ...therapies.map((t) => ({
      id: `therapy-${stegaClean(t.name)}`,
      label: stegaClean(t.name),
      sublabel: stegaClean(t.conditions),
      keywords: t.keywords.join(' '),
      href: `/therapy-areas?q=${encodeURIComponent(stegaClean(t.name))}#therapy-directory`,
      group: 'therapy' as const,
    })),
    ...cases.map((c) => ({
      id: `work-${c.slug}`,
      label: stegaClean(c.title),
      sublabel: [stegaClean(c.therapyArea), c.isExample ? 'Example brief' : 'Case study'].filter(Boolean).join(' · '),
      href: `/work/${encodeURIComponent(c.slug)}`,
      group: 'work' as const,
    })),
    ...insights.map((a) => ({
      id: `insight-${a.slug}`,
      label: stegaClean(a.title),
      sublabel: stegaClean(a.topic),
      href: `/insights/${encodeURIComponent(a.slug)}`,
      group: 'insights' as const,
    })),
    ...team.map((m) => ({
      id: `person-${m.slug}`,
      label: stegaClean(m.fullName),
      sublabel: `${stegaClean(m.role)} · ${stegaClean(m.discipline)}`,
      href: `/about#person-${m.slug}`,
      group: 'team' as const,
    })),
  ]

  const orgJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: settings.name,
    url: siteUrl,
    logo: `${siteUrl}/images/boom-logo.png`,
    identifier: settings.companyNumber,
    sameAs: [settings.linkedinUrl],
    address: settings.offices.map((o) => ({ '@type': 'PostalAddress', addressLocality: o.city })),
  }

  return (
    <html
      lang="en-GB"
      data-scroll-behavior="smooth"
      className={`${dmSans.variable} ${bricolage.variable} ${jetbrainsMono.variable} antialiased`}
    >
      <body className="flex min-h-screen flex-col">
        <a
          href="#main"
          className="fixed top-3 left-3 z-50 -translate-y-[200%] rounded-full bg-magenta px-4 py-2.5 text-sm font-bold text-white shadow-lg focus:translate-y-0"
        >
          Skip to content
        </a>
        <SiteHeader finderItems={finderItems} offices={settings.offices.map((o) => o.city)} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter settings={settings} showAnalyticsSettings={showAnalytics} />
        {showAnalytics && <CookieBanner />}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
        {showSanityLive && <SanityLive />}
        {showAnalytics && <ConsentAwareAnalytics />}
        {isSanityConfigured && isDraft ? <VisualEditing /> : null}
      </body>
    </html>
  )
}
