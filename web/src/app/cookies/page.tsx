import type { Metadata } from 'next'
import { webAnalyticsEnabled } from '@/lib/web-analytics'
import { LegalPage } from '@/components/site/legal-page'

export const metadata: Metadata = { title: 'Cookies', description: 'How the BOOM! Healthcare Communications website uses cookies.' }

export default function CookiesPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Cookies"
      intro={<p>{webAnalyticsEnabled
        ? 'This site uses optional, cookieless analytics to understand which pages people visit. We use a preference cookie to remember your choice.'
        : 'Page-view analytics are off on this site.'}</p>}
      sections={[
        { heading: 'What cookies are', body: <p>Small text files stored on your device that help a site work and tell its owner how it is used. You can find out more at allaboutcookies.org.</p> },
        ...(webAnalyticsEnabled ? [
          { heading: 'Analytics', body: <p>If you allow analytics, Vercel Web Analytics measures visits without setting analytics cookies. The site remembers your choice for up to six months. Use Analytics settings in the footer to change your preference.</p> },
        ] : []),
        { heading: 'Third-party content', body: <p>Embedded content such as videos, maps or LinkedIn sharing may set its own cookies. We don&apos;t control these, so please check those sites&apos; policies.</p> },
        { heading: 'Managing cookies', body: <p>You can block or delete cookies in your browser settings. Blocking some cookies may affect how the site works.</p> },
      ]}
    />
  )
}
