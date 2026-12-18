'use client'

import { useState } from 'react'
import { ArrowRight, Sparkles, Terminal, Layers, Zap } from 'lucide-react'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Kbd } from '@/components/ui/kbd'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import type { SurfaceTone } from '@/lib/design-tokens'

export function SpecimenShowcase() {
  const [filter, setFilter] = useState('oncology')
  const [specialism, setSpecialism] = useState('Oncology')

  const surfaces: { id: SurfaceTone; name: string; code: string; note: string }[] = [
    { id: 'paper', name: 'Paper', code: 'data-surface="paper"', note: 'Crisp gallery white for high-contrast reading and editorial grids.' },
    { id: 'warm', name: 'Warm Stock', code: 'data-surface="warm"', note: 'Tactile uncoated stock (#f6f3ef) with lifted white cards.' },
    { id: 'night', name: 'Concert Night', code: 'data-surface="night"', note: 'Deep backstage indigo-obsidian with specular card borders.' },
    { id: 'stage', name: 'Stage Theatre', code: 'data-surface="stage"', note: 'Full-bleed pyrotechnic hero canvas with translucent glass cards.' },
  ]

  return (
    <div className="space-y-16">
      {/* Surface Matrix */}
      <div>
        <h3 className="font-mono text-xs font-semibold tracking-[0.16em] text-magenta-dark uppercase">
          Automatic Surface Inheritance (Zero Hardcoded Overrides)
        </h3>
        <div className="mt-4 grid gap-5 md:grid-cols-2">
          {surfaces.map((s) => (
            <div
              key={s.id}
              data-surface={s.id}
              className="surface-grain rounded-2xl border border-border p-6 transition-shadow"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Badge variant="magenta">{s.name}</Badge>
                <code className="font-mono text-xs text-muted-foreground">{s.code}</code>
              </div>
              <h4 className="mt-4 text-2xl">Same shadcn Card, four moods.</h4>
              <p className="mt-1.5 text-sm text-muted-foreground">{s.note}</p>

              <Card variant={s.id === 'stage' ? 'glass' : 'default'} className="mt-5">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <Badge variant="mono">BRIEF · 01</Badge>
                    <Badge variant="violet">Strategy</Badge>
                  </div>
                  <CardTitle className="mt-2">Launch in a crowded category</CardTitle>
                  <CardDescription>
                    Semantic foreground, muted, border, and ring tokens adapt automatically.
                  </CardDescription>
                </CardHeader>
                <CardFooter className="justify-between">
                  <Button size="sm" variant="magenta">
                    Inspect brief <ArrowRight aria-hidden />
                  </Button>
                  <Button size="sm" variant="outline">
                    Secondary
                  </Button>
                </CardFooter>
              </Card>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Primitives */}
      <div className="grid gap-8 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <Badge variant="mono">CONTROLS</Badge>
            <CardTitle>Buttons, Badges & Shortcuts</CardTitle>
            <CardDescription>
              Built on Radix Slot + CVA with tactile lift, focus rings, and reduced-motion safety.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="magenta" size="xl">
                Bring us a brief <ArrowRight aria-hidden />
              </Button>
              <Button variant="brand" size="lg">
                Brand Ink
              </Button>
              <Button variant="outlineBrand" size="lg">
                Outline Ink
              </Button>
              <Button variant="secondary" size="lg">
                Secondary
              </Button>
              <Button variant="ghost" size="lg">
                Ghost
              </Button>
            </div>

            <div className="flex flex-wrap items-center gap-2 border-t border-border pt-5">
              <Badge variant="magenta">01 · Insights</Badge>
              <Badge variant="violet">02 · Strategy</Badge>
              <Badge variant="cyan">03 · Communications</Badge>
              <Badge variant="pill">Veeva PromoMats</Badge>
              <Badge variant="mono">SIDE A · 04:12</Badge>
              <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                Quick Finder <Kbd>⌘K</Kbd>
              </span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <Badge variant="mono">INTERACTIVE RADIX PRIMITIVES</Badge>
            <CardTitle>Select, ToggleGroup, Dialog & Tooltip</CardTitle>
            <CardDescription>
              Accessible keyboard-navigable controls replacing raw browser inputs.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="ds-search" className="mb-1.5 block text-xs font-semibold text-foreground">
                  Filter condition
                </label>
                <Input id="ds-search" placeholder="Try migraine, AML, oncology…" className="h-10 rounded-xl" />
              </div>
              <div>
                <span className="mb-1.5 block text-xs font-semibold text-foreground">
                  Specialism (shadcn Select)
                </span>
                <Select value={specialism} onValueChange={setSpecialism}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Choose specialism" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Oncology">Oncology (18 conditions)</SelectItem>
                    <SelectItem value="Neurology">Neurology (11 conditions)</SelectItem>
                    <SelectItem value="Immunology">Immunology (9 conditions)</SelectItem>
                    <SelectItem value="Rare disease">Rare disease (14 conditions)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <span className="mb-2 block text-xs font-semibold text-foreground">
                Topic ToggleGroup
              </span>
              <ToggleGroup
                type="single"
                value={filter}
                onValueChange={(val) => val && setFilter(val)}
              >
                <ToggleGroupItem value="oncology">Oncology</ToggleGroupItem>
                <ToggleGroupItem value="rare">Rare Disease</ToggleGroupItem>
                <ToggleGroupItem value="launch">Brand Launch</ToggleGroupItem>
              </ToggleGroup>
            </div>

            <div className="flex flex-wrap items-center gap-3 border-t border-border pt-4">
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline">
                    <Sparkles className="size-4 text-magenta" aria-hidden /> Open Dialog Modal
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <Badge variant="magenta" className="w-fit">ABPI & Veeva Ready</Badge>
                    <DialogTitle className="mt-1">Structured Medical Review</DialogTitle>
                    <DialogDescription>
                      Every claim is referenced cleanly before creative touches PromoMats, cutting approval cycles without blunting the story.
                    </DialogDescription>
                  </DialogHeader>
                  <DialogFooter>
                    <Button variant="magenta">Got it</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>

              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost">Hover for Tooltip</Button>
                </TooltipTrigger>
                <TooltipContent>
                  Instant Radix Tooltip with zero layout shift
                </TooltipContent>
              </Tooltip>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs + Accordion + Carousel */}
      <div className="grid gap-8 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <Badge variant="mono">DISCLOSURE</Badge>
            <CardTitle>Tabs & Accordion</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <Tabs defaultValue="first">
              <TabsList>
                <TabsTrigger value="first">First draft</TabsTrigger>
                <TabsTrigger value="revised">Revised claim</TabsTrigger>
                <TabsTrigger value="evidence">Evidence pack</TabsTrigger>
              </TabsList>
              <TabsContent value="first" className="mt-3 rounded-xl bg-muted p-4 text-sm">
                “Demonstrated statistically significant improvement across secondary endpoints in Phase III.”
              </TabsContent>
              <TabsContent value="revised" className="mt-3 rounded-xl border border-magenta/25 bg-magenta-tint/60 p-4 text-sm font-medium text-ink">
                “Gives time-pressed clinicians a clear reason to reconsider second-line habits.”
              </TabsContent>
              <TabsContent value="evidence" className="mt-3 rounded-xl bg-muted p-4 text-sm">
                Anchored to peer-reviewed subgroup data and formatted directly for PromoMats sign-off.
              </TabsContent>
            </Tabs>

            <Accordion type="single" collapsible className="border-t border-border">
              <AccordionItem value="q1">
                <AccordionTrigger className="py-3.5 text-sm font-semibold">
                  How do surface tokens interact with Sanity Studio?
                </AccordionTrigger>
                <AccordionContent className="pb-3.5 text-sm text-muted-foreground">
                  Sanity owns editorial copy, lists, and imagery while presentation flows strictly through semantic tokens—keeping Visual Editing (`stega`) 100% intact.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="q2">
                <AccordionTrigger className="py-3.5 text-sm font-semibold">
                  How is reduced motion handled?
                </AccordionTrigger>
                <AccordionContent className="pb-3.5 text-sm text-muted-foreground">
                  Canvas visualizers settle onto static keyframe compositions and CSS transitions collapse under `prefers-reduced-motion: reduce`.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <Badge variant="mono">EMBLA CAROUSEL</Badge>
            <CardTitle>Touch & Keyboard Artefact Carousel</CardTitle>
          </CardHeader>
          <CardContent>
            <Carousel opts={{ align: 'start', loop: true }} className="w-full">
              <CarouselContent>
                {[
                  { icon: Sparkles, code: 'SLIDE · 01', title: 'Congress Experience', body: 'Booth narrative, symposium decks, and medical affairs briefing packs.' },
                  { icon: Layers, code: 'SLIDE · 02', title: 'Veeva CLM & Email', body: 'Modular story flows built to pass PromoMats first time.' },
                  { icon: Zap, code: 'SLIDE · 03', title: 'Global-to-Local Launch', body: 'Core brand architecture with room for local market nuance.' },
                  { icon: Terminal, code: 'SLIDE · 04', title: 'Scientific Platform', body: 'Turning complex MoA data into a single shared narrative.' },
                ].map((slide) => (
                  <CarouselItem key={slide.code} className="sm:basis-1/2">
                    <div data-surface="night" className="flex h-48 flex-col justify-between rounded-2xl border border-white/12 bg-night p-5 text-white">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[11px] tracking-[0.14em] text-magenta-soft">{slide.code}</span>
                        <slide.icon className="size-4 text-magenta-soft" aria-hidden />
                      </div>
                      <div>
                        <p className="font-display text-lg font-bold text-white">{slide.title}</p>
                        <p className="mt-1 text-xs leading-relaxed text-white/75">{slide.body}</p>
                      </div>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <div className="mt-4 flex items-center justify-end gap-2">
                <CarouselPrevious className="static translate-y-0" />
                <CarouselNext className="static translate-y-0" />
              </div>
            </Carousel>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
