'use client'

import { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import type { Office } from '@/content/types'
import { cityIllustrations } from './city-illustrations'

function useNow() {
  const [now, setNow] = useState<Date | null>(null)
  useEffect(() => {
    const tick = () => setNow(new Date())
    const first = window.setTimeout(tick, 0)
    const id = window.setInterval(tick, 30_000)
    return () => {
      window.clearTimeout(first)
      window.clearInterval(id)
    }
  }, [])
  return now
}

function localTime(now: Date, timeZone: string) {
  try {
    const formatter = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone })
    const hour = Number(formatter.formatToParts(now).find((part) => part.type === 'hour')?.value)
    return { label: formatter.format(now), daytime: hour >= 8 && hour < 18 }
  } catch (error) {
    if (error instanceof RangeError) return null
    throw error
  }
}

export function OfficeStrip({ offices, tone = 'dark' }: { offices: Office[]; tone?: 'dark' | 'light' }) {
  const now = useNow()
  const dark = tone === 'dark'

  return (
    <ul className="grid gap-5 md:grid-cols-3">
      {offices.map((o) => {
        const Illustration = cityIllustrations[o.city.toLowerCase()]
        const time = now && o.timeZone ? localTime(now, o.timeZone) : null
        return (
          <li key={o.city} data-surface={dark ? 'night' : 'paper'}>
            <Card
              variant="elevated"
              className="group h-full justify-between overflow-hidden p-0"
            >
              <div
                className={
                  dark
                    ? 'relative border-b border-border bg-night px-6 pt-6 text-white'
                    : 'relative border-b border-border bg-warm px-6 pt-6 text-ink'
                }
              >
                {Illustration ? (
                  <Illustration className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.03]" />
                ) : (
                  <div className="h-28" />
                )}
              </div>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-2xl font-bold text-card-foreground">{o.city}</h3>
                    {o.detail && (
                      <span className="font-mono text-xs text-muted-foreground">{o.detail}</span>
                    )}
                  </div>
                  {o.address ? (
                    <p className="mt-2 text-[15px] leading-relaxed whitespace-pre-line text-muted-foreground">
                      {o.address}
                    </p>
                  ) : null}
                </div>

                <div className="mt-4 flex min-h-7 items-center justify-between border-t border-border pt-3">
                  {time ? (
                    <Badge variant="magenta" className="font-mono tabular-nums">
                      {time.daytime ? (
                        <Sun className="size-3" aria-hidden />
                      ) : (
                        <Moon className="size-3" aria-hidden />
                      )}
                      {time.label} local
                    </Badge>
                  ) : (
                    <span className="font-mono text-xs text-muted-foreground">Europe</span>
                  )}
                  {time && (
                    <span className="font-mono text-[11px] tracking-[0.12em] text-muted-foreground uppercase">
                      {time.daytime ? 'Studio hours' : 'After hours'}
                    </span>
                  )}
                </div>
              </div>
            </Card>
          </li>
        )
      })}
    </ul>
  )
}
