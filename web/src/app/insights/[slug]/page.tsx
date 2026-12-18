import { stegaClean } from '@sanity/client/stega'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowRight, Sparkles } from 'lucide-react'
import { ArticleShare } from '@/components/site/article-share'
import { CtaBand, PageHero, ReadingLayout } from '@/components/site/blocks'
import { ClaimLab } from '@/components/site/claim-lab'
import { BurstFingerprint, InsightArt } from '@/components/site/insight-art'
import { ReadingProgress } from '@/components/site/reading-progress'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { readingMinutes } from '@/content/insights'
import { getInsights } from '@/lib/data'

type Props = { params: Promise<{ slug: string }> }

function topicBadgeVariant(topic: string): 'magenta' | 'violet' | 'cyan' {
  const clean = stegaClean(topic)
  if (clean === 'Strategy') return 'violet'
  if (clean === 'Technology') return 'cyan'
  return 'magenta'
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const article = (await getInsights({ stega: false })).find(
    (item) => stegaClean(item.slug) === slug,
  )
  return article ? { title: article.title, description: article.summary } : {}
}

export default async function InsightPage({ params }: Props) {
  const { slug } = await params
  const articles = await getInsights()
  const article = articles.find((item) => stegaClean(item.slug) === slug)
  if (!article) notFound()

  const related = articles.filter((item) => stegaClean(item.slug) !== slug).slice(0, 2)

  const sections = article.sections.map((section, index) => ({
    ...section,
    id: `section-${index + 1}`,
  }))
  const chapters = [
    ...(article.example ? [{ id: 'compare', title: 'Compare the two versions' }] : []),
    ...sections.map(({ id, heading }) => ({ id, title: heading })),
  ]

  return (
    <>
      <ReadingProgress target="#article-body" />
      <PageHero
        copy={{
          eyebrow: article.topic,
          title: article.title,
          lede: article.summary,
          image: article.image,
        }}
        art={
          <BurstFingerprint
            seed={stegaClean(article.slug)}
            topic={stegaClean(article.topic)}
            className="block aspect-[3/2] w-full max-lg:aspect-[5/2]"
          />
        }
      >
        <div className="mt-5 flex flex-wrap items-center gap-2.5">
          <Badge variant={topicBadgeVariant(article.topic)}>{article.topic}</Badge>
          {article.byline && <Badge variant="pill">{article.byline}</Badge>}
          <Badge variant="mono">{readingMinutes(article)} min read</Badge>
          <Badge variant="mono">{sections.length} chapters</Badge>
          {article.example && (
            <Badge variant="outline" className="border-magenta/35 bg-magenta-tint/60 text-magenta-dark">
              <Sparkles className="size-3" aria-hidden />
              Claim Lab
            </Badge>
          )}
        </div>
      </PageHero>

      <div id="article-body">
        <ReadingLayout back={{ href: '/insights', label: 'All insights' }} chapters={chapters}>
          <div className="max-w-[68ch] space-y-12">
            {article.example && <ClaimLab example={article.example} />}

            <div className="space-y-10">
              {sections.map((section, idx) => (
                <section
                  id={section.id}
                  key={section.id}
                  className="scroll-mt-28 rounded-2xl border border-border/80 bg-background p-6 shadow-2xs sm:p-8"
                >
                  <div className="flex items-center gap-3 border-b border-border/70 pb-3.5">
                    <span className="inline-flex size-7 items-center justify-center rounded-full bg-magenta-tint font-mono text-xs font-bold text-magenta-dark tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
                      Chapter {idx + 1} of {sections.length}
                    </span>
                  </div>

                  <h2 className="mt-4 font-display text-2xl leading-snug font-extrabold text-ink sm:text-[1.75rem]">
                    {section.heading}
                  </h2>
                  <p className="mt-3.5 text-lg leading-[1.72] text-body sm:text-[19px]">
                    {section.text}
                  </p>
                </section>
              ))}
            </div>

            <ArticleShare title={article.title} topic={article.topic} />
          </div>
        </ReadingLayout>
      </div>

      {related.length > 0 && (
        <aside aria-labelledby="read-next" data-surface="warm" className="surface-grain bg-warm">
          <div className="wrap section-pad">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="mb-2 font-mono text-xs font-semibold tracking-[0.16em] text-magenta-dark uppercase">
                  CONTINUE READING
                </p>
                <h2 id="read-next" className="type-title">
                  Read next
                </h2>
              </div>
              <Link
                href="/insights"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-ink link-underline"
              >
                All journal notes
                <ArrowRight className="size-4 text-magenta" aria-hidden />
              </Link>
            </div>

            <ul className="mt-8 grid gap-6 md:grid-cols-2">
              {related.map((item) => {
                const cleanItemSlug = stegaClean(item.slug)
                return (
                  <li key={cleanItemSlug} className="flex">
                    <Link
                      href={`/insights/${encodeURIComponent(cleanItemSlug)}`}
                      className="group flex w-full"
                    >
                      <Card
                        variant="elevated"
                        className="flex w-full flex-col justify-between overflow-hidden rounded-2xl p-0 transition-all duration-300 hover:border-magenta/45"
                      >
                        <div>
                          <div className="overflow-hidden border-b border-border bg-night">
                            <InsightArt
                              article={item}
                              className="aspect-[2/1] w-full transition-transform duration-500 motion-safe:group-hover:scale-105"
                            />
                          </div>
                          <div className="p-6">
                            <div className="flex flex-wrap items-center gap-2">
                              <Badge variant={topicBadgeVariant(item.topic)}>{item.topic}</Badge>
                              <span className="font-mono text-xs text-muted-foreground tabular-nums">
                                {readingMinutes(item)} min read
                              </span>
                            </div>
                            <h3 className="mt-3 font-display text-2xl leading-snug font-bold text-pretty text-ink transition-colors group-hover:text-magenta-dark">
                              {item.title}
                            </h3>
                            <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-body">
                              {item.summary}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center justify-between border-t border-border/75 bg-muted/30 px-6 py-3.5 text-xs font-bold text-ink">
                          <span>Read article</span>
                          <ArrowRight
                            className="size-3.5 text-magenta transition-transform motion-safe:group-hover:translate-x-1"
                            aria-hidden
                          />
                        </div>
                      </Card>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        </aside>
      )}

      <CtaBand
        hue="insights"
        title="Have a brief we can help with?"
        body="Tell us what you need people to understand or do differently."
      />
    </>
  )
}
