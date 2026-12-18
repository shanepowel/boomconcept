import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { PageHero } from '@/components/site/blocks'
import { InsightArt } from '@/components/site/insight-art'
import { Badge } from '@/components/ui/badge'
import { insightTopics, readingMinutes } from '@/content/insights'
import { getInsights, getPage } from '@/lib/data'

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
  const selected = insightTopics.find((item) => item.toLowerCase() === topic)
  const featured = articles.find((article) => article.featured) ?? articles[0]
  const list = selected
    ? articles.filter((article) => article.topic === selected)
    : articles.filter((article) => article !== featured)
  const counts = Object.fromEntries(
    insightTopics.map((t) => [t, articles.filter((a) => a.topic === t).length]),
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
      <div className="wrap pt-8 pb-[clamp(64px,8vw,120px)]">
        <nav
          aria-label="Filter insights by topic"
          className="mb-10 flex flex-wrap items-center gap-2 border-b border-border pb-5 text-sm font-bold"
        >
          {['All', ...insightTopics].map((label) => {
            const active = label === (selected || 'All')
            const count = label === 'All' ? articles.length : counts[label]
            return (
              <Link
                key={label}
                aria-current={active ? 'page' : undefined}
                href={label === 'All' ? '/insights' : `/insights?topic=${label.toLowerCase()}`}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 transition-colors ${
                  active
                    ? 'border-transparent bg-ink text-white'
                    : 'border-border bg-warm text-ink hover:border-magenta/40 hover:bg-magenta-tint'
                }`}
              >
                <span>{label}</span>
                <span
                  className={`font-mono text-xs tabular-nums ${
                    active ? 'text-white/75' : 'text-muted-foreground'
                  }`}
                >
                  {count}
                </span>
              </Link>
            )
          })}
        </nav>

        {!selected && featured && (
          <Link
            href={`/insights/${encodeURIComponent(featured.slug)}`}
            data-surface="night"
            className="insight-lead surface-grain group grid overflow-hidden rounded-2xl border border-white/10 bg-night text-white shadow-xl lg:grid-cols-[1fr_1.15fr]"
          >
            <div className="flex flex-col justify-center p-[clamp(24px,5vw,64px)]">
              <div className="flex flex-wrap items-center gap-2.5">
                <Badge variant="magenta">{featured.topic}</Badge>
                <span className="font-mono text-xs text-white/70 tabular-nums">
                  {readingMinutes(featured)} min read
                </span>
              </div>
              <h2 className="mt-4 type-title max-w-[18ch] text-pretty text-white">
                {featured.title}
              </h2>
              <p className="mt-4 max-w-[46ch] text-lg text-white/80">{featured.summary}</p>
              <span className="mt-7 inline-flex w-fit items-center gap-2 font-bold text-white link-underline">
                Read the insight{' '}
                <ArrowRight
                  className="size-4 transition-transform group-hover:translate-x-1"
                  aria-hidden
                />
              </span>
            </div>
            <div className="overflow-hidden">
              <InsightArt
                article={featured}
                className="h-full min-h-[260px] w-full transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
              />
            </div>
          </Link>
        )}

        {list.length > 0 && (
          <ol className="mt-12 border-t-2 border-ink">
            {list.map((article, i) => (
              <li key={article.slug} className="border-b border-border">
                <Link
                  href={`/insights/${encodeURIComponent(article.slug)}`}
                  className="insight-row group grid items-center gap-x-8 gap-y-4 py-7 md:grid-cols-[4rem_1fr_minmax(0,260px)]"
                >
                  <span
                    aria-hidden
                    className="font-mono text-[clamp(1.6rem,2.4vw,2.1rem)] leading-none font-bold text-ink/40 transition-colors group-hover:text-magenta tabular-nums"
                  >
                    {String(i + (selected ? 1 : 2)).padStart(2, '0')}
                  </span>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="magenta">{article.topic}</Badge>
                      <span className="font-mono text-xs text-muted-foreground tabular-nums">
                        {readingMinutes(article)} min read
                      </span>
                    </div>
                    <h2 className="mt-2 font-display text-[clamp(1.5rem,2.4vw,2rem)] leading-tight font-bold text-pretty text-ink transition-colors group-hover:text-magenta-dark">
                      {article.title}
                    </h2>
                    <p className="mt-2 max-w-[60ch] text-body">{article.summary}</p>
                  </div>
                  <div className="overflow-hidden rounded-xl ring-1 ring-border">
                    <InsightArt
                      article={article}
                      className="aspect-[8/5] w-full transition-transform duration-500 motion-safe:group-hover:scale-105"
                    />
                  </div>
                </Link>
              </li>
            ))}
          </ol>
        )}
        {selected && list.length === 0 && (
          <p>
            No insights in {selected.toLowerCase()} yet.{' '}
            <Link href="/insights" className="link-underline">
              Browse all insights
            </Link>
            .
          </p>
        )}
      </div>
    </>
  )
}
