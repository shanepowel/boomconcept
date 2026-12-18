'use client'

import Link from 'next/link'
import { Analytics } from '@vercel/analytics/next'
import { useEffect, useState, useSyncExternalStore } from 'react'
import { Button } from '@/components/ui/button'

// Keep the visitor's choice in a first-party preference cookie.
type Choice = 'accepted' | 'rejected'
const COOKIE = 'boom-consent'
const OPEN_EVENT = 'boom:consent-open'
const CHANGE_EVENT = 'boom:consent-change'

function readChoice(): Choice | null {
  if (typeof document === 'undefined') return null
  const match = document.cookie.match(/(?:^|;\s*)boom-consent=(accepted|rejected)/)
  return (match?.[1] as Choice | undefined) ?? null
}

function saveChoice(choice: Choice) {
  const sixMonths = 60 * 60 * 24 * 182
  document.cookie = `${COOKIE}=${choice}; Max-Age=${sixMonths}; Path=/; SameSite=Lax${location.protocol === 'https:' ? '; Secure' : ''}`
  window.dispatchEvent(new Event(CHANGE_EVENT))
}

const noopSubscribe = () => () => {}

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange)
  return () => window.removeEventListener(CHANGE_EVENT, onChange)
}

/** The visitor's saved choice; null on the server and before a choice is made. */
export function useConsent() {
  return useSyncExternalStore(subscribe, readChoice, () => null)
}

/** Renders analytics (or any non-essential script) only after the visitor accepts. */
export function ConsentAwareAnalytics() {
  const choice = useConsent()
  return choice === 'accepted' ? <Analytics beforeSend={(event) => readChoice() === 'accepted' ? event : null} /> : null
}

export function CookieSettingsButton({ className }: { className?: string }) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}>
      Analytics settings
    </button>
  )
}

export function CookieBanner() {
  const choice = useConsent()
  // False during server render and hydration, true once running in the browser.
  const mounted = useSyncExternalStore(noopSubscribe, () => true, () => false)
  const [reopened, setReopened] = useState(false)

  useEffect(() => {
    const open = () => setReopened(true)
    window.addEventListener(OPEN_EVENT, open)
    return () => window.removeEventListener(OPEN_EVENT, open)
  }, [])

  if (!mounted || (choice && !reopened)) return null

  const decide = (value: Choice) => {
    saveChoice(value)
    setReopened(false)
  }

  return (
    <section
      role="region"
      aria-label="Analytics choices"
      className="cookie-banner fixed inset-x-3 bottom-3 z-50 text-white sm:inset-x-auto sm:right-5 sm:bottom-5 sm:max-w-[340px]"
    >
      <h2 className="text-[15px] font-semibold text-white">Help us improve the site?</h2>
      <p className="mt-1 text-sm leading-snug text-white/80">
        Cookie-free visit counts, only if you opt in. {choice && <>Analytics is {choice === 'accepted' ? 'on' : 'off'}. </>}
        <Link href="/cookies" className="link-underline whitespace-nowrap text-white hover:text-white">Cookie policy</Link>
      </p>
      <div className="mt-3 flex gap-2">
        <Button type="button" variant="magenta" size="sm" className="h-10 flex-1" onClick={() => decide('accepted')}>Allow</Button>
        <Button type="button" variant="outlineBrand" size="sm" className="h-10 flex-1 border-white/50 text-white hover:bg-white hover:text-ink" onClick={() => decide('rejected')}>No thanks</Button>
      </div>
    </section>
  )
}
