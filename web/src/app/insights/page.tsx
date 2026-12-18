import { stegaClean } from '@sanity/client/stega'
import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, BookOpen, Sparkles } from 'lucide-react'
import { CatalogueLabel } from '@/components/ds'
import { CtaBand, PageHero } from '@/components/site/blocks'
import { InsightArt } from '@/components/site/insight-art'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { insightTopics, readingMinutes } from '@/content/insights'
import { getInsights, getPage } from '@/lib/data'
import { cn } from '@/lib/utils'

function topicBadgeVariant(topic: string): 'magenta' | 'violet' | 'cyan' {
  const clean = stegaClean(topic)
  if (clean === 'Strategy') return 'violet'
  if (clean === 'Technology') return 'cyan'
  return 'magenta'
}

export async function generateMetadata(): Promise<Metadata> {
  const copy = await getPage('insights', { stega: false })
  return { title: copy.seoTitle || 'Insights', description: copy.seoDescription }
}

export default async function InsightsPage({
  searchParams,
}: {
  searchParams: Promise<{ topic?: string }>
}) {
  const [articles, copy, { topic }] = await Promise.all([
    getInsights(),
    getPage('insights'),
    searchParams,
  ])

  const selected = insightTopics.find((item) => item.toLowerCase() === topic?.toLowerCase())
  const featured = articles.find((article) => article.featured) ?? articles[0]
  const list = selected
    ? articles.filter((article) => stegaClean(article.topic) === selected)
    : articles.filter((article) => article !== featured)
  const counts = Object.fromEntries(
    insightTopics.map((t) => [t, articles.filter((a) => stegaClean(a.topic) === t).length]),
  )

  return (
    <>
      <PageHero
        copy={copy}
        hue="insights"
        map={insightTopics.map((t) => ({
          id: t.toLowerCase(),
          label: t,
          href: `/insights?topic=${t.toLowerCase()}`,
        }))}
      />

      <section data-surface="paper" className="wrap pt-8 pb-[clamp(64px,8vw,120px)]">
        {/* Editorial Filter & Masthead Strip */}
        <div className="mb-10 flex flex-col gap-4 border-b border-border pb-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold tracking-[0.16em] text-magenta-dark uppercase">
              THE BOOM! JOURNAL · FIELD NOTES ON EVIDENCE, STRATEGY &amp; AI
            </p>
          </div>

          <nav
            aria-label="Filter insights by topic"
            className="no-scrollbar -mx-4 flex items-center gap-2 overflow-x-auto px-4 pb-1 text-sm font-bold sm:mx-0 sm:flex-wrap sm:px-0 sm:pb-0"
          >
            {['All', ...insightTopics].map((label) => {
              const active = label === (selected || 'All')
              const count = label === 'All' ? articles.length : counts[label]
              return (
                <Link
                  key={label}
                  aria-current={active ? 'page' : undefined}
                  href={label === 'All' ? '/insights' : `/insights?topic=${label.toLowerCase()}`}
                  className={cn(
                    'inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full border px-4 py-1.5 transition-colors',
                    active
                      ? 'border-transparent bg-ink text-white shadow-xs'
                      : 'border-border bg-warm text-ink hover:border-magenta/40 hover:bg-magenta-tint',
                  )}
                >
                  <span>{label}</span>
                  <span
                    className={cn(
                      'font-mono text-xs tabular-nums',
                      active ? 'text-white/75' : 'text-muted-foreground',
                    )}
                  >
                    {count}
                  </span>
                </Link>
              )
            })}
          </nav>
        </div>

        {/* Cover Story Feature */}
        {!selected && featured && (
          <Link
            href={`/insights/${encodeURIComponent(stegaClean(featured.slug))}`}
            data-surface="night"
            className="insight-lead surface-grain group grid overflow-hidden rounded-3xl border border-white/10 bg-night text-white shadow-2xl lg:grid-cols-[1.08fr_1fr]"
          >
            <div className="flex flex-col justify-between p-[clamp(24px,4.5vw,56px)]">
              <div>
                <CatalogueLabel code="ISSUE LEAD" tone="light" className="mb-4">
                  Cover Story
                </CatalogueLabel>

                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant={topicBadgeVariant(featured.topic)}>{featured.topic}</Badge>
                  <span className="font-mono text-xs text-white/70 tabular-nums">
                    {readingMinutes(featured)} min read
                  </span>
                  <span aria-hidden className="text-white/30">·</span>
                  <span className="font-mono text-xs text-white/70 tabular-nums">
                    {featured.sections.length} chapters
                  </span>
                  {featured.example && (
                    <Badge variant="outline" className="border-magenta-soft/45 bg-magenta/15 font-mono text-[10px] text-magenta-soft uppercase">
                      <Sparkles className="size-2.5" aria-hidden />
                      Includes Claim Lab
                    </Badge>
                  )}
                </div>

                <h2 className="mt-5 font-display text-[clamp(2rem,3.8vw,3.2rem)] leading-[1.02] font-extrabold tracking-[-0.04em] text-pretty text-white">
                  {featured.title}
                </h2>
                <p className="mt-4 max-w-[48ch] text-base leading-relaxed text-white/80 sm:text-lg">
                  {featured.summary}
                </p>
              </div>

              {/* Chapter Syllabus Preview */}
              <div className="mt-8 border-t border-white/12 pt-5">
                {featured.sections.length > 0 && (
                  <ol className="mb-5 grid gap-2 sm:grid-cols-3">
                    {featured.sections.slice(0, 3).map((s, idx) => (
                      <li key={stegaClean(s.heading) || idx} className="min-w-0">
                        <span className="block font-mono text-[10px] font-bold tracking-[0.14em] text-magenta-soft">
                          0{idx + 1}
                        </span>
                        <span className="mt-0.5 line-clamp-2 block text-xs leading-snug font-medium text-white/80">
                          {s.heading}
                        </span>
                      </li>
                    ))}
                  </ol>
                )}

                <span className="inline-flex w-fit items-center gap-2 font-bold text-white link-underline">
                  Read the cover story
                  <ArrowRight
                    className="size-4 transition-transform motion-safe:group-hover:translate-x-1"
                    aria-hidden
                  />
                </span>
              </div>
            </div>

            <div className="relative min-h-[240px] overflow-hidden border-t border-white/10 lg:min-h-[380px] lg:border-t-0 lg:border-l">
              <InsightArt
                article={featured}
                className="h-full w-full transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
              />
            </div>
          </Link>
        )}

        {/* Editorial Magazine Bento Grid */}
        {list.length > 0 && (
          <div className={cn(!selected && featured && 'mt-14')}>
            <div className="mb-6 flex items-center justify-between border-b-2 border-ink pb-3">
              <h2 className="font-mono text-xs font-bold tracking-[0.16em] text-ink uppercase">
                {selected ? `${selected} Notes (${list.length})` : 'More from the journal'}
              </h2>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                <BookOpen className="size-3.5 text-magenta" aria-hidden />
                Practical healthcare communications craft
              </span>
            </div>

            <ol className="grid gap-6 md:grid-cols-2">
              {list.map((article, i) => {
                const cleanSlug = stegaClean(article.slug)
                const number = String(i + (selected ? 1 : 2)).padStart(2, '0')
                return (
                  <li key={cleanSlug || i} className="flex">
                    <Link
                      href={`/insights/${encodeURIComponent(cleanSlug)}`}
                      className="insight-row group flex w-full rounded-3xl focus-visible:outline-none"
                    >
                      <Card
                        variant="elevated"
                        className="flex w-full flex-col justify-between overflow-hidden rounded-3xl p-0 transition-all duration-300 hover:border-magenta/45 hover:shadow-xl"
                      >
                        <div>
                          {/* Generative Cover Frame */}
                          <div className="relative overflow-hidden border-b border-border bg-night">
                            <InsightArt
                              article={article}
                              className="aspect-[16/9] w-full transition-transform duration-500 motion-safe:group-hover:scale-105"
                            />
                            <div className="pointer-events-none absolute top-3.5 right-3.5 left-3.5 flex items-center justify-between gap-2">
                              <span className="rounded-full border border-white/15 bg-night/80 px-3 py-1 font-mono text-[11px] font-bold tracking-[0.12em] text-white backdrop-blur-md tabular-nums">
                                NO. {number}
                              </span>
                              {article.example && (
                                <span className="inline-flex items-center gap-1 rounded-full border border-magenta-soft/45 bg-night/85 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-[0.1em] text-magenta-soft uppercase backdrop-blur-md">
                                  <Sparkles className="size-2.5" aria-hidden />
                                  Claim Lab
                                </span>
                              )}
                            </div>
                          </div>

                          {/* Card Editorial Body */}
                          <div className="p-6 sm:p-7">
                            <div className="flex flex-wrap items-center gap-2">
                              <Badge variant={topicBadgeVariant(article.topic)}>
                                {article.topic}
                              </Badge>
                              <span className="font-mono text-xs text-muted-foreground tabular-nums">
                                {readingMinutes(article)} min read
                              </span>
                              <span aria-hidden className="text-muted-foreground/40">·</span>
                              <span className="font-mono text-xs text-muted-foreground tabular-nums">
                                {article.sections.length} chapters
                              </span>
                            </div>

                            <h3 className="mt-3.5 font-display text-[clamp(1.5rem,2.3vw,2rem)] leading-[1.08] font-bold text-pretty text-ink transition-colors group-hover:text-magenta-dark">
                              {article.title}
                            </h3>
                            <p className="mt-2.5 text-base leading-relaxed text-body">
                              {article.summary}
                            </p>

                            {/* Inside This Essay Syllabus */}
                            {article.sections.length > 0 && (
                              <div className="mt-5 rounded-2xl border border-border/80 bg-warm/70 p-4">
                                <p className="font-mono text-[10px] font-bold tracking-[0.15em] text-muted-foreground uppercase">
                                  Inside this note
                                </p>
                                <ol className="mt-2 space-y-1.5">
                                  {article.sections.slice(0, 3).map((sec, sIdx) => (
                                    <li
                                      key={stegaClean(sec.heading) || sIdx}
                                      className="flex items-baseline gap-2 text-xs font-semibold text-ink/90"
                                    >
                                      <span className="font-mono text-[10px] text-magenta-dark tabular-nums">
                                        0{sIdx + 1}
                                      </span>
                                      <span className="truncate">{sec.heading}</span>
                                    </li>
                                  ))}
                                </ol>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Card Footer */}
                        <div className="flex items-center justify-between border-t border-border/75 bg-muted/30 px-6 py-4 text-sm font-bold text-ink sm:px-7">
                          <span>Read article</span>
                          <ArrowRight
                            className="size-4 text-magenta transition-transform duration-200 motion-safe:group-hover:translate-x-1"
                            aria-hidden
                          />
                        </div>
                      </Card>
                    </Link>
                  </li>
                )
              })}
            </ol>
          </div>
        )}

        {selected && list.length === 0 && (
          <Card className="p-8 text-center">
            <p className="text-lg font-medium text-ink">
              No insights in {selected.toLowerCase()} yet.
            </p>
            <p className="mt-2">
              <Link href="/insights" className="font-bold text-magenta-dark link-underline">
                Browse all insights
              </Link>
            </p>
          </Card>
        )}
      </section>

      <CtaBand
        hue="insights"
        title="Working on a complex scientific or brand story?"
        body="Bring us the draft, the data or the brief—we’ll help you shape a line that holds up in review."
      />
    </>
  )
}
