import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import type { PageCopy, Stat } from '@/content/types'
import type { SectionCopy } from '@/content/page-sections'
import { cn } from '@/lib/utils'
import { PageBurst, SparkEdge, type Hue } from './page-burst'

export function Eyebrow({ children, tone = 'magenta', className }: { children: React.ReactNode; tone?: 'magenta' | 'light'; className?: string }) {
  return (
    <p
      className={cn(
        'mb-4 inline-flex items-center gap-2.5 font-mono text-xs font-bold uppercase tracking-[0.16em] before:h-0.5 before:w-5 before:bg-current',
        tone === 'magenta' ? 'text-magenta-dark' : 'text-magenta-soft',
        className,
      )}
    >
      {children}
    </p>
  )
}

export function PageHero({ copy, children, art, map, hue = 'brand' }: { copy: PageCopy; children?: React.ReactNode; art?: React.ReactNode; map?: { id: string; label: string; href?: string }[]; hue?: Hue }) {
  return (
    <section data-surface="warm" className="page-masthead surface-grain border-b border-border bg-warm">
      <div className="wrap masthead-grid">
        <div>
          {copy.eyebrow && <Eyebrow>{copy.eyebrow}</Eyebrow>}
          <h1 className="editorial-display max-w-[18ch]">{copy.title}</h1>
          {copy.lede && <p className="mt-6 max-w-[58ch] text-lg leading-relaxed">{copy.lede}</p>}
          {children}
        </div>
        {copy.image ? (
          <figure>
            <div className="relative aspect-[4/3] overflow-hidden masthead-photo bg-night-2 shadow-[0_20px_50px_-28px_rgba(17,17,17,0.4)]">
              <Image src={copy.image.src} alt={copy.image.alt} fill sizes="(min-width: 1024px) 44vw, 90vw" className="object-cover" />
            </div>
            {(copy.image.caption || copy.image.credit) && <figcaption className="mt-2.5 font-mono text-xs text-muted-foreground">{[copy.image.caption, copy.image.credit].filter(Boolean).join(' · ')}</figcaption>}
          </figure>
        ) : art ? (
          <div className="overflow-hidden masthead-photo shadow-[0_20px_50px_-28px_rgba(17,17,17,0.35)]">{art}</div>
        ) : (
          <div className="aspect-[16/10] max-lg:max-h-60 overflow-hidden masthead-photo bg-night shadow-[0_24px_56px_-28px_rgba(8,7,13,0.65)] ring-1 ring-white/10 lg:aspect-[16/11]">
            <PageBurst map={map} hue={hue} seed={copy.title} />
          </div>
        )}
      </div>
    </section>
  )
}

export function ReadingLayout({ back, chapters, children }: {
  back: { href: string; label: string }
  chapters: { id: string; title: string }[]
  children: React.ReactNode
}) {
  return (
    <article className="wrap section-pad reading-layout">
      <aside className="reading-index min-w-0">
        <TextLink href={back.href}>{back.label}</TextLink>
        {chapters.length > 0 && (
          <>
            {/* Mobile / Tablet: Compact horizontal scrollable chapter pills */}
            <nav aria-label="Article sections" className="mt-4 lg:hidden">
              <ul className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0">
                {chapters.map(({ id, title }, idx) => (
                  <li key={id} className="shrink-0">
                    <a
                      href={`#${id}`}
                      className="inline-flex min-h-10 items-center gap-2 rounded-full border border-border bg-warm px-3.5 py-1.5 text-xs font-bold text-ink transition-colors hover:border-magenta/45 hover:bg-magenta-tint"
                    >
                      <span className="font-mono text-[11px] text-magenta-dark tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>{title}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Desktop: Sticky architectural chapter rail */}
            <nav aria-label="Article sections" className="mt-5 hidden border-t-2 border-ink lg:block">
              <ul className="divide-y divide-border">
                {chapters.map(({ id, title }, idx) => (
                  <li key={id}>
                    <a href={`#${id}`} className="group flex items-baseline gap-2.5 py-2.5 text-sm font-semibold text-ink transition-colors hover:text-magenta-dark">
                      <span className="font-mono text-[11px] text-magenta tabular-nums">{String(idx + 1).padStart(2, '0')}</span>
                      <span>{title}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </>
        )}
      </aside>
      <div className="min-w-0">{children}</div>
    </article>
  )
}

export function SectionHead({
  eyebrow,
  title,
  intro,
  action,
  tone = 'magenta',
  className,
}: {
  eyebrow?: string
  title: React.ReactNode
  intro?: React.ReactNode
  action?: React.ReactNode
  tone?: 'magenta' | 'light'
  className?: string
}) {
  return (
    <div className={cn('mb-[clamp(36px,4vw,56px)] flex flex-wrap items-end justify-between gap-x-10 gap-y-5', className)}>
      <div className="max-w-[720px]">
        {eyebrow ? <Eyebrow tone={tone}>{eyebrow}</Eyebrow> : null}
        <h2 className={cn('type-title', tone === 'light' && 'text-white')}>{title}</h2>
        {intro ? <p className={cn('mt-4 max-w-[600px] text-lg', tone === 'light' && 'text-muted-foreground')}>{intro}</p> : null}
      </div>
      {action}
    </div>
  )
}

export function EditableSectionHead({
  page,
  id,
  defaults,
  ...props
}: Omit<React.ComponentProps<typeof SectionHead>, keyof SectionCopy> & { page: PageCopy; id: string; defaults: SectionCopy }) {
  const copy = page.sections?.[id]

  return (
    <SectionHead
      eyebrow={copy?.eyebrow ?? defaults.eyebrow}
      title={copy?.title?.trim() ? copy.title : defaults.title}
      intro={copy?.intro ?? defaults.intro}
      {...props}
    />
  )
}

export function TextLink({ href, children, light }: { href: string; children: React.ReactNode; light?: boolean }) {
  return (
    <Link href={href} className={cn('group inline-flex items-center gap-2 font-bold link-underline hover:text-magenta max-lg:min-h-11', light ? 'text-white hover:text-magenta-soft' : 'text-ink')}>
      {children}
      {/^https?:\/\//.test(href)
        ? <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
        : <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />}
    </Link>
  )
}

export function Stats({ stats, dark }: { stats: Stat[]; dark?: boolean }) {
  return (
    <dl className="grid grid-cols-2 lg:grid-cols-4">
      {stats.map((stat, i) => (
        <div
          key={stat.label}
          className={cn(
            'border-t-2 py-5 pr-4',
            dark ? 'border-white' : 'border-ink',
            i % 2 === 1 && 'border-l pl-4 lg:pl-6',
            i >= 2 && 'lg:border-l lg:pl-6',
            dark ? 'border-l-white/12' : 'border-l-border',
          )}
        >
          <div className="flex flex-col-reverse">
            <dt className="mt-2 text-[15px]">{stat.label}</dt>
            <dd className={cn('font-display text-[clamp(2rem,3.4vw,3rem)] leading-none font-extrabold tracking-[-0.04em] tabular-nums', dark ? 'text-white' : 'text-ink')}>
              {stat.value}+
            </dd>
          </div>
        </div>
      ))}
    </dl>
  )
}

export function CtaBand({ title, body, href = '/contact', label = 'Contact us', hue = 'brand' }: { title: string; body: string; href?: string; label?: string; hue?: Hue }) {
  return (
    <section data-surface="night" className="surface-grain relative isolate overflow-hidden border-t border-white/10 bg-night text-white">
      <SparkEdge hue={hue} seed={title} />
      <div className="wrap grid items-center gap-x-16 gap-y-6 py-[clamp(64px,8vw,112px)] md:grid-cols-[7fr_5fr]">
        <div>
          <p className="mb-3 font-mono text-xs font-semibold tracking-[0.18em] text-magenta-soft uppercase">
            Ready when you are
          </p>
          <h2 className="type-title text-white">{title}</h2>
        </div>
        <div>
          <p className="text-lg text-white/85">{body}</p>
          <Button asChild variant="magenta" size="xl" className="mt-6">
            <Link href={href}>
              {label} <ArrowRight aria-hidden />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}

export function Tags({ items, dark }: { items: string[]; dark?: boolean }) {
  return (
    <ul className="mt-4 flex flex-wrap gap-2">
      {items.map((t) => (
        <li key={t}>
          <Badge
            variant="pill"
            className={cn(
              dark && 'border-white/15 bg-white/[0.06] text-white',
            )}
          >
            {t}
          </Badge>
        </li>
      ))}
    </ul>
  )
}
