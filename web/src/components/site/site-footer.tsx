import Image from 'next/image'
import Link from 'next/link'
import type { SiteSettings } from '@/content/types'
import { CookieSettingsButton } from './cookie-consent'
import { footerNav } from './nav'

// Links below the lg breakpoint get a 36px row: comfortably above the 24px WCAG 2.2 target size.
const linkClass =
  'rounded-sm transition-colors hover:text-white hover:underline hover:decoration-magenta hover:underline-offset-4 max-lg:inline-flex max-lg:min-h-9 max-lg:items-center'

export function SiteFooter({ settings, showAnalyticsSettings }: { settings: SiteSettings; showAnalyticsSettings: boolean }) {
  return (
    <footer data-surface="night" className="border-t border-white/10 bg-night text-[15px] text-white/70">
      {/* Brand block stacks above the link groups until there is room for both side by side (lg). */}
      <div className="wrap grid gap-8 pt-10 pb-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-16 lg:pt-12">
        <div className="min-w-0">
          <Link href="/" className="inline-block rounded-sm" aria-label="BOOM! Healthcare Communications home">
            <Image src="/images/boom-logo-reversed.png" alt="" width={112} height={59} className="h-auto w-[112px]" />
          </Link>
          <p className="mt-4 max-w-sm leading-relaxed text-white/80">
            Independent healthcare communications for pharma, biotech and medtech.
          </p>
          <p className="mt-2 font-mono text-xs font-semibold tracking-[0.14em] text-magenta-soft uppercase">
            {settings.offices.map((office) => office.city).join(' · ')}
          </p>
          <a
            href={settings.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex min-h-11 items-center font-semibold text-white link-underline"
          >
            LinkedIn<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>

        <nav aria-label="Footer" className="grid min-w-0 grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3">
          {footerNav.map((group) => (
            <div key={group.title} className="min-w-0">
              <h2 className="mb-2 font-mono text-xs font-bold tracking-[0.16em] text-white uppercase lg:mb-3">{group.title}</h2>
              <ul className="lg:space-y-1.5">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={linkClass}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      {/* One strip for the company details, legal links and copyright. */}
      <div className="wrap">
        <div className="space-y-1 border-t border-white/10 pt-6 pb-4 text-[13px] leading-relaxed">
          <address className="footer-facts not-italic">
            <span className="font-semibold text-white">{settings.name} Limited</span>
            <span>Registered in England and Wales, no. {settings.companyNumber}</span>
            <span>VAT no. {settings.vatNumber}</span>
            <span>{settings.registeredOffice}</span>
          </address>
          <address className="footer-facts not-italic">
            <span className="font-semibold text-white">{settings.danishEntity.name}</span>
            <span>CVR {settings.danishEntity.cvr}</span>
            <span>Copenhagen, Denmark</span>
          </address>
        </div>
        {/* Copyright on the left margin, legal links straight after it. */}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-1 pb-6 text-[13px]">
          <p className="font-mono text-xs text-white/60 max-lg:py-2">
            © {new Date().getFullYear()} {settings.name}. All rights reserved.
          </p>
          <nav aria-label="Legal">
            <ul className="flex flex-wrap gap-x-5">
              {settings.legal.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className={linkClass}>{item.label}</a>
                </li>
              ))}
              <li>
                <Link href="/press" className={linkClass}>
                  Press
                </Link>
              </li>
              {showAnalyticsSettings && <li><CookieSettingsButton className={linkClass} /></li>}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  )
}

