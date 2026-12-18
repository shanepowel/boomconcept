import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { SiteSettings } from '@/content/types'
import { CookieSettingsButton } from './cookie-consent'
import { footerNav } from './nav'

// Links below the lg breakpoint get a 44px row so they are comfortable touch targets.
const linkClass =
  'rounded-sm transition-colors hover:text-white hover:underline hover:decoration-magenta hover:underline-offset-4 max-lg:inline-flex max-lg:min-h-11 max-lg:items-center'

export function SiteFooter({ settings, showAnalyticsSettings }: { settings: SiteSettings; showAnalyticsSettings: boolean }) {
  return (
    <footer data-surface="night" className="border-t border-white/10 bg-night text-[15px] text-white/70">
      {/* Brand block stacks above the link groups until there is room for both side by side (lg). */}
      <div className="wrap grid gap-12 pt-16 pb-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-16">
        <div className="min-w-0">
          <Link href="/" className="inline-block rounded-sm" aria-label="BOOM! Healthcare Communications home">
            <Image src="/images/boom-logo-reversed.png" alt="" width={640} height={338} className="h-auto w-[138px]" />
          </Link>
          <p className="mt-5 max-w-sm leading-relaxed text-white/80">
            Independent healthcare communications for pharma, biotech and medtech.
          </p>
          <p className="mt-3 font-mono text-xs font-semibold tracking-[0.14em] text-magenta-soft uppercase">
            {settings.offices.map((office) => office.city).join(' · ')}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Button asChild variant="magenta" size="xl">
              <Link href="/contact">
                Start a conversation <ArrowRight aria-hidden />
              </Link>
            </Button>
            <a
              href={settings.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center font-semibold text-white link-underline"
            >
              LinkedIn<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>

        <nav aria-label="Footer" className="grid min-w-0 grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3">
          {footerNav.map((group) => (
            <div key={group.title} className="min-w-0">
              <h2 className="mb-3 font-mono text-xs font-bold tracking-[0.16em] text-white uppercase">{group.title}</h2>
              <ul className="lg:space-y-2">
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

      <div className="wrap">
        <div className="grid gap-x-10 gap-y-8 border-t border-white/10 py-8 text-[13px] leading-relaxed sm:grid-cols-2 lg:grid-cols-[1fr_1fr_auto]">
          <address className="not-italic">
            <p className="font-semibold text-white">{settings.name} Limited</p>
            <p>Registered in England and Wales, no. {settings.companyNumber}</p>
            <p>VAT no. {settings.vatNumber}</p>
            <p>{settings.registeredOffice}</p>
          </address>
          <address className="not-italic">
            <p className="font-semibold text-white">{settings.danishEntity.name}</p>
            <p>CVR {settings.danishEntity.cvr}</p>
            <p>Copenhagen, Denmark</p>
          </address>
          <nav aria-label="Legal" className="sm:col-span-2 lg:col-span-1 lg:text-right">
            <ul className="flex flex-wrap gap-x-6 lg:flex-col lg:items-end lg:gap-y-2">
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
        <p className="border-t border-white/10 py-5 font-mono text-xs text-white/60">
          © {new Date().getFullYear()} {settings.name}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
