import * as React from 'react'
import Link from 'next/link'
import { ArrowRight, Sparkles } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { HoverCard, HoverCardContent, HoverCardTrigger } from '@/components/ui/hover-card'
import type { TeamMember } from '@/content/types'
import { disciplineAccents, type SurfaceTone } from '@/lib/design-tokens'
import { cn } from '@/lib/utils'

/**
 * BOOM! Domain Design System Compositions (`@/components/ds`)
 * Built strictly on semantic surface tokens + `shadcn` UI primitives.
 */

export function Surface({
  as = 'section',
  surface = 'paper',
  grain = false,
  pad = 'default',
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLElement> & {
  as?: 'section' | 'div' | 'aside'
  surface?: SurfaceTone
  grain?: boolean
  pad?: 'default' | 'compact' | 'none'
}) {
  const classes = cn(
    'relative isolate',
    grain && 'surface-grain',
    pad === 'default' && 'section-pad',
    pad === 'compact' && 'py-[clamp(40px,5vw,72px)]',
    className,
  )
  if (as === 'div') {
    return (
      <div data-surface={surface} className={classes} {...props}>
        {children}
      </div>
    )
  }
  if (as === 'aside') {
    return (
      <aside data-surface={surface} className={classes} {...props}>
        {children}
      </aside>
    )
  }
  return (
    <section data-surface={surface} className={classes} {...props}>
      {children}
    </section>
  )
}

export function CatalogueLabel({
  code,
  children,
  tone = 'auto',
  className,
}: {
  code?: string
  children: React.ReactNode
  tone?: 'auto' | 'light' | 'magenta'
  className?: string
}) {
  return (
    <p
      className={cn(
        'mb-3 inline-flex items-center gap-2.5 font-mono text-xs font-semibold tracking-[0.18em] uppercase',
        tone === 'light'
          ? 'text-magenta-soft'
          : tone === 'magenta'
            ? 'text-magenta-dark'
            : 'text-magenta-dark in-data-[surface=night]:text-magenta-soft in-data-[surface=stage]:text-magenta-soft',
        className,
      )}
    >
      <span
        aria-hidden
        className="inline-block size-2 rounded-full bg-current shadow-[0_0_10px_currentColor]"
      />
      {code && (
        <>
          <span className="opacity-80">{code}</span>
          <span aria-hidden className="opacity-45">·</span>
        </>
      )}
      <span>{children}</span>
    </p>
  )
}

export function MetricCard({
  value,
  label,
  detail,
  accent = 'magenta',
  className,
}: {
  value: string
  label: string
  detail?: string
  accent?: 'magenta' | 'violet' | 'cyan'
  className?: string
}) {
  const topBorder = {
    magenta: 'border-t-magenta',
    violet: 'border-t-violet',
    cyan: 'border-t-cyan-brand',
  }[accent]

  return (
    <Card variant="metric" className={cn(topBorder, 'justify-between', className)}>
      <CardHeader className="pb-0">
        <p className="font-display text-[clamp(2.35rem,4vw,3.4rem)] leading-none font-extrabold tracking-[-0.045em] text-card-foreground tabular-nums">
          {value}
        </p>
      </CardHeader>
      <CardContent className="pt-1">
        <p className="font-semibold text-card-foreground">{label}</p>
        {detail && <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{detail}</p>}
      </CardContent>
    </Card>
  )
}

export function DisciplineCard({
  index,
  id,
  name,
  services,
  href,
}: {
  index: number
  id: string
  name: string
  services: string[]
  href?: string
}) {
  const theme = disciplineAccents[id] ?? disciplineAccents.insights
  const target = href ?? `/services#${id}`

  return (
    <Link href={target} className="group block h-full min-w-0 rounded-2xl focus-visible:outline-none">
      <Card
        variant="elevated"
        className={cn(
          'relative h-full min-w-0 justify-between overflow-hidden p-0 transition-all duration-300 group-focus-visible:ring-3 group-focus-visible:ring-ring',
          theme.borderHover,
        )}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute -top-20 -right-20 size-48 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
          style={{ background: theme.glowColor }}
        />
        <CardHeader className="p-6 pb-2 md:p-7 md:pb-3">
          <div className="flex items-center justify-between gap-3">
            <Badge variant={theme.badgeVariant} className="font-mono tracking-[0.14em] uppercase">
              {String(index + 1).padStart(2, '0')} · Discipline
            </Badge>
            <span aria-hidden className={cn(theme.dotClass, 'size-6 transition-transform duration-300 motion-safe:group-hover:scale-110')} />
          </div>
          <CardTitle className="mt-4 font-display text-[clamp(1.75rem,2.6vw,2.5rem)] leading-[0.96] [overflow-wrap:anywhere] hyphens-auto font-extrabold tracking-[-0.04em] text-card-foreground transition-colors group-hover:text-magenta-dark in-data-[surface=night]:group-hover:text-magenta-soft">
            {name}
          </CardTitle>
        </CardHeader>

        <CardContent className="px-6 pb-6 md:px-7">
          <ul className="flex flex-wrap gap-1.5 pt-2">
            {services.map((service) => (
              <li key={service}>
                <Badge variant="outline" className="h-auto max-w-full justify-start bg-muted/55 text-left font-medium whitespace-normal text-foreground/90">
                  {service}
                </Badge>
              </li>
            ))}
          </ul>
        </CardContent>

        <CardFooter className="justify-between gap-3 bg-muted/35 px-6 py-4 text-sm font-bold text-card-foreground md:px-7">
          <span>Explore {name.toLowerCase()}</span>
          <ArrowRight
            aria-hidden
            className="size-4 shrink-0 text-magenta transition-transform duration-200 motion-safe:group-hover:translate-x-1"
          />
        </CardFooter>
      </Card>
    </Link>
  )
}

export function SpecialistHoverCard({
  person,
  surface = 'night',
  children,
}: {
  person: TeamMember
  surface?: SurfaceTone
  children: React.ReactNode
}) {
  const initials = person.fullName
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)

  return (
    <HoverCard openDelay={140} closeDelay={90}>
      <HoverCardTrigger asChild>{children}</HoverCardTrigger>
      <HoverCardContent
        data-surface={surface}
        className="w-80 border-white/15 bg-night-2 p-4 text-white shadow-2xl"
      >
        <div className="flex items-start gap-3.5">
          <Avatar className="size-12 ring-2 ring-magenta-soft/50">
            <AvatarImage src={person.photo.src} alt={person.photo.alt || person.fullName} className="object-[center_28%]" />
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1">
            <Badge variant="magenta" className="mb-1.5 text-[10px] tracking-[0.12em] uppercase">
              <Sparkles className="size-2.5" aria-hidden />
              {person.discipline}
            </Badge>
            <p className="font-display text-base leading-tight font-bold text-white">
              {person.fullName}
            </p>
            <p className="mt-0.5 text-xs text-muted-foreground">{person.role}</p>
          </div>
        </div>
        {person.bio && (
          <p className="mt-3 line-clamp-3 text-xs leading-relaxed text-white/80">
            {person.bio}
          </p>
        )}
        <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2.5 text-xs font-semibold text-magenta-soft">
          <span>View full profile</span>
          <ArrowRight className="size-3.5" aria-hidden />
        </div>
      </HoverCardContent>
    </HoverCard>
  )
}
