'use client'

import * as React from 'react'
import Link from 'next/link'
import { stegaClean } from '@sanity/client/stega'
import { ArrowRight, Check, Link2 } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function ArticleShare({
  title,
  topic,
}: {
  title: string
  topic: string
}) {
  const [copied, setCopied] = React.useState(false)
  const cleanTitle = stegaClean(title)
  const cleanTopic = stegaClean(topic)

  function copyUrl() {
    if (typeof window === 'undefined' || !navigator.clipboard) return
    navigator.clipboard.writeText(window.location.href).then(() => {
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    })
  }

  return (
    <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-warm p-5 sm:p-6">
      <div>
        <p className="font-mono text-xs font-bold tracking-[0.14em] text-magenta-dark uppercase">
          {cleanTopic} · Practical Note
        </p>
        <p className="mt-1 font-display text-lg font-bold text-ink">
          Working through a challenge like “{cleanTitle}”?
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        <Button type="button" variant="outlineBrand" size="sm" onClick={copyUrl}>
          {copied ? (
            <>
              <Check className="size-3.5 text-magenta" aria-hidden />
              Link copied
            </>
          ) : (
            <>
              <Link2 className="size-3.5" aria-hidden />
              Copy article link
            </>
          )}
        </Button>

        <Button asChild variant="magenta" size="sm">
          <Link href="/contact?topic=brief#form">
            Discuss with our team
            <ArrowRight className="size-3.5" aria-hidden />
          </Link>
        </Button>
      </div>
    </div>
  )
}
