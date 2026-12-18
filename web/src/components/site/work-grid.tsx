'use client'

import { useMemo, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { stegaClean } from '@sanity/client/stega'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import type { CaseStudy } from '@/content/types'

export function WorkGrid({ cases }: { cases: CaseStudy[] }) {
  const [filter, setFilter] = useState('all')

  const areas = useMemo(() => {
    const set = new Set<string>()
    for (const c of cases) {
      const clean = stegaClean(c.therapyArea || '').trim()
      if (clean) set.add(clean)
    }
    return Array.from(set)
  }, [cases])

  const filtered = useMemo(() => {
    if (filter === 'all') return cases
    return cases.filter((c) => stegaClean(c.therapyArea || '').trim() === filter)
  }, [cases, filter])

  return (
    <div>
      {areas.length > 1 && (
        <div className="mb-8">
          <ToggleGroup
            type="single"
            value={filter}
            onValueChange={(val) => setFilter(val || 'all')}
            aria-label="Filter work by therapy area"
          >
            <ToggleGroupItem value="all">
              All briefs <span className="ml-1 font-mono text-xs opacity-70">{cases.length}</span>
            </ToggleGroupItem>
            {areas.map((area) => (
              <ToggleGroupItem key={area} value={area}>
                {area}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </div>
      )}

      <div className="grid gap-7 md:grid-cols-2">
        {filtered.map((study, idx) => (
          <Link
            key={study.slug}
            href={`/work/${encodeURIComponent(study.slug)}`}
            className="group block h-full rounded-2xl focus-visible:outline-none"
          >
            <Card
              variant="elevated"
              className="h-full justify-between overflow-hidden p-0 group-focus-visible:ring-3 group-focus-visible:ring-ring"
            >
              <div>
                {study.image ? (
                  <div className="overflow-hidden bg-night-2">
                    <Image
                      src={study.image.src}
                      alt={study.image.alt}
                      width={1440}
                      height={900}
                      sizes="(min-width: 768px) 44vw, 90vw"
                      className="aspect-[8/5] w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
                    />
                  </div>
                ) : (
                  <div
                    data-surface="night"
                    className="flex aspect-[16/7] items-end justify-between border-b border-border bg-night p-6 text-white"
                  >
                    <Badge variant="magenta">
                      {study.therapyArea || 'Healthcare'}
                    </Badge>
                    <span className="font-mono text-xs tracking-[0.16em] text-white/45 uppercase">
                      BRIEF · {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                )}

                <CardHeader className="p-6 pb-2 sm:p-7 sm:pb-3">
                  <div className="flex flex-wrap items-center gap-2">
                    {study.therapyArea && <Badge variant="magenta">{study.therapyArea}</Badge>}
                    {study.isExample && <Badge variant="mono">Example brief</Badge>}
                  </div>
                  <h3 className="mt-3 font-display text-2xl leading-tight font-bold text-pretty text-ink transition-colors group-hover:text-magenta-dark">
                    {study.title}
                  </h3>
                </CardHeader>

                <CardContent className="px-6 pb-6 sm:px-7">
                  <p className="max-w-[55ch] text-body">{study.challenge}</p>
                </CardContent>
              </div>

              <CardFooter className="justify-between bg-muted/35 px-6 py-4 text-sm font-bold text-ink sm:px-7">
                <span>{study.isExample ? 'Read the example brief' : 'Read the case study'}</span>
                <ArrowRight
                  className="size-4 text-magenta transition-transform duration-200 motion-safe:group-hover:translate-x-1"
                  aria-hidden
                />
              </CardFooter>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  )
}
