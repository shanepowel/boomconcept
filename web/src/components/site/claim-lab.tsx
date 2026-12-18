'use client'

import * as React from 'react'
import { AlertTriangle, ArrowRight, Check, CheckCircle2, Copy, Columns2, Sparkles } from 'lucide-react'
import { CatalogueLabel } from '@/components/ds'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'

type ClaimExample = {
  original: string
  revision: string
  note: string
}

type ViewMode = 'split' | 'original' | 'revision'

export function ClaimLab({ example }: { example: ClaimExample }) {
  const [mode, setMode] = React.useState<ViewMode>('split')
  const [copied, setCopied] = React.useState(false)

  function handleCopy() {
    if (typeof navigator === 'undefined' || !navigator.clipboard) return
    navigator.clipboard.writeText(example.revision).then(() => {
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    })
  }

  return (
    <Card
      id="compare"
      data-surface="night"
      className="surface-grain scroll-mt-28 overflow-hidden rounded-3xl border border-white/12 bg-night p-5 text-white shadow-2xl sm:p-8"
    >
      {/* Header + Interactive Mode Switcher */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/12 pb-5">
        <div>
          <CatalogueLabel code="CLAIM CRAFT LAB" tone="light" className="mb-2">
            Interactive Edit
          </CatalogueLabel>
          <h2 className="font-display text-2xl leading-tight font-extrabold text-white sm:text-3xl">
            Compare the two versions
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Claim comparison view"
          className="inline-flex flex-wrap rounded-full border border-white/15 bg-white/[0.05] p-1"
        >
          {(
            [
              { id: 'split', label: 'Side-by-side', icon: Columns2 },
              { id: 'original', label: 'First draft', icon: AlertTriangle },
              { id: 'revision', label: 'BOOM! edit', icon: CheckCircle2 },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon
            const active = mode === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setMode(tab.id)}
                className={cn(
                  'inline-flex min-h-9 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition-all focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none',
                  active
                    ? 'bg-magenta text-white shadow-sm'
                    : 'text-white/75 hover:text-white',
                )}
              >
                <Icon className="size-3.5" aria-hidden />
                <span>{tab.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Claim Cards */}
      <div
        className={cn(
          'mt-6 grid gap-4',
          mode === 'split' && 'md:grid-cols-[1fr_auto_1.15fr] md:items-stretch',
        )}
      >
        {(mode === 'split' || mode === 'original') && (
          <div className="flex flex-col justify-between rounded-2xl border border-coral/35 bg-white/[0.04] p-5">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold tracking-[0.14em] text-amber uppercase">
                  <AlertTriangle className="size-3.5" aria-hidden />
                  First draft · Over-reaching
                </span>
                <Badge variant="outline" className="border-white/15 font-mono text-[10px] text-white/70">
                  MLR RISK
                </Badge>
              </div>

              <blockquote className="mt-4 font-display text-lg leading-snug font-semibold text-white/90 sm:text-xl">
                “{example.original}”
              </blockquote>
            </div>

            <p className="mt-4 border-t border-white/10 pt-3 font-mono text-[11px] text-white/55">
              Risk: Implies direct causation without study context or timeframe.
            </p>
          </div>
        )}

        {mode === 'split' && (
          <div aria-hidden className="hidden items-center justify-center md:flex">
            <span className="inline-flex size-9 items-center justify-center rounded-full border border-magenta-soft/40 bg-magenta/20 text-magenta-soft">
              <ArrowRight className="size-4" />
            </span>
          </div>
        )}

        {(mode === 'split' || mode === 'revision') && (
          <div className="flex flex-col justify-between rounded-2xl border border-magenta-soft/50 bg-gradient-to-br from-magenta/18 via-violet/12 to-cyan-brand/10 p-5 shadow-lg">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold tracking-[0.14em] text-magenta-soft uppercase">
                  <Sparkles className="size-3.5" aria-hidden />
                  Revised claim · Evidence-anchored
                </span>
                <Badge variant="magenta" className="font-mono text-[10px] uppercase">
                  APPROVAL READY
                </Badge>
              </div>

              <blockquote className="mt-4 font-display text-lg leading-snug font-bold text-white sm:text-xl">
                “{example.revision}”
              </blockquote>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/14 pt-3">
              <span className="font-mono text-[11px] text-cyan-soft">
                Preserves design, population &amp; timeframe
              </span>
              <Button
                type="button"
                size="xs"
                variant="ghost"
                onClick={handleCopy}
                className="text-white/80 hover:bg-white/10 hover:text-white"
              >
                {copied ? (
                  <>
                    <Check className="size-3 text-cyan-soft" aria-hidden />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="size-3" aria-hidden />
                    Copy edit
                  </>
                )}
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Editorial Margin Note */}
      {example.note && (
        <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3.5 text-sm leading-relaxed text-white/80">
          <span className="mr-2 font-mono text-[11px] font-bold tracking-[0.14em] text-magenta-soft uppercase">
            Why it works:
          </span>
          {example.note}
        </div>
      )}
    </Card>
  )
}
