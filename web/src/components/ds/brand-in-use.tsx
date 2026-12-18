import { ArrowRight } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { buttonVariants } from '@/components/ui/button'
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import type { SurfaceTone } from '@/lib/design-tokens'
import { cn } from '@/lib/utils'

/**
 * Static examples of the BOOM! look on each background, for the press page.
 * The sample buttons are drawn with the real button styles but rendered as plain text,
 * so keyboard and screen reader users are not offered controls that do nothing.
 */

const surfaces: { id: SurfaceTone; name: string; note: string }[] = [
  { id: 'paper', name: 'Paper', note: 'Clean white for reading-heavy pages and editorial grids.' },
  { id: 'warm', name: 'Warm stock', note: 'An off-white paper tone that lifts white cards.' },
  { id: 'night', name: 'Concert night', note: 'Deep night tone for feature bands and the footer.' },
  { id: 'stage', name: 'Stage', note: 'Near-black canvas behind hero headlines and fireworks.' },
]

function SampleButton({ variant, children }: { variant: 'magenta' | 'outline' | 'brand' | 'outlineBrand' | 'secondary' | 'ghost'; children: React.ReactNode }) {
  return (
    <span className={cn(buttonVariants({ variant, size: 'sm' }), 'pointer-events-none')}>
      {children}
    </span>
  )
}

export function BrandInUse() {
  return (
    <div className="space-y-14">
      <div>
        <h3 className="font-display text-xl font-bold tracking-tight text-foreground">Four backgrounds, one card</h3>
        <p className="mt-2 max-w-[60ch] text-muted-foreground">
          Type, borders and accents adjust to the background they sit on, so the same card works anywhere on the site.
        </p>
        <ul className="mt-6 grid gap-5 md:grid-cols-2">
          {surfaces.map((s) => (
            <li
              key={s.id}
              data-surface={s.id}
              className="surface-grain min-w-0 rounded-2xl border border-border p-5 sm:p-6"
            >
              <Badge variant="magenta">{s.name}</Badge>
              <p className="mt-3 text-sm text-muted-foreground">{s.note}</p>

              <Card variant={s.id === 'stage' ? 'glass' : 'default'} className="mt-5" aria-hidden>
                <CardHeader>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Badge variant="mono">Brief · 01</Badge>
                    <Badge variant="violet">Strategy</Badge>
                  </div>
                  <CardTitle className="mt-2">Launch in a crowded category</CardTitle>
                  <CardDescription>Find the one message clinicians remember after the congress.</CardDescription>
                </CardHeader>
                <CardFooter className="flex-wrap gap-3">
                  <SampleButton variant="magenta">
                    Read the brief <ArrowRight aria-hidden />
                  </SampleButton>
                  <SampleButton variant="outline">Share</SampleButton>
                </CardFooter>
              </Card>
            </li>
          ))}
        </ul>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="min-w-0">
          <h3 className="font-display text-xl font-bold tracking-tight text-foreground">Buttons</h3>
          <p className="mt-2 max-w-[52ch] text-muted-foreground">
            Magenta is kept for the one action that matters most on a page. Everything else steps back.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3" aria-hidden>
            <SampleButton variant="magenta">
              Bring us a brief <ArrowRight aria-hidden />
            </SampleButton>
            <SampleButton variant="brand">Ink</SampleButton>
            <SampleButton variant="outlineBrand">Outline</SampleButton>
            <SampleButton variant="secondary">Secondary</SampleButton>
            <SampleButton variant="ghost">Quiet</SampleButton>
          </div>
        </div>
        <div className="min-w-0">
          <h3 className="font-display text-xl font-bold tracking-tight text-foreground">Labels</h3>
          <p className="mt-2 max-w-[52ch] text-muted-foreground">
            Each discipline has its own colour, used for tags and small markers rather than large areas.
          </p>
          <ul className="mt-5 flex flex-wrap items-center gap-2">
            <li><Badge variant="magenta">01 · Insights</Badge></li>
            <li><Badge variant="violet">02 · Strategy</Badge></li>
            <li><Badge variant="cyan">03 · Communications</Badge></li>
            <li><Badge variant="pill">Veeva PromoMats</Badge></li>
            <li><Badge variant="mono">Side A · 04:12</Badge></li>
          </ul>
        </div>
      </div>
    </div>
  )
}
