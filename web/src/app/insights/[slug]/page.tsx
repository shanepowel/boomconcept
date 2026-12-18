import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { CatalogueLabel } from '@/components/ds'
import { CtaBand, PageHero, ReadingLayout } from '@/components/site/blocks'
import { BurstFingerprint, InsightArt } from '@/components/site/insight-art'
import { ReadingProgress } from '@/components/site/reading-progress'
import { readingMinutes } from '@/content/insights'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { getInsights } from '@/lib/data'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const article = (await getInsights({ stega: false })).find((item) => item.slug === slug)
  return article ? { title: article.title, description: article.summary } : {}
}

export default async function InsightPage({ params }: Props) {
  const { slug } = await params
  const articles = await getInsights()
  const article = articles.find((item) => item.slug === slug)
  if (!article) notFound()

  const related = articles.filter((item) => item.slug !== slug).slice(0, 2)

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
            seed={article.slug}
            topic={article.topic}
            className="block aspect-[3/2] w-full max-lg:aspect-[5/2]"
          />
        }
      >
        <div className="mt-5 flex flex-wrap items-center gap-2.5">
          {article.byline && <Badge variant="pill">{article.byline}</Badge>}
          <Badge variant="mono">{readingMinutes(article)} min read</Badge>
        </div>
      </PageHero>

      <div id="article-body">
        <ReadingLayout back={{ href: '/insights', label: 'All insights' }} chapters={chapters}>
          <div className="max-w-[66ch] space-y-10">
            {article.example && (
              <Card
                id="compare"
                className="scroll-mt-28 border-t-4 border-t-magenta bg-warm p-[clamp(20px,4vw,38px)]"
              >
                <CatalogueLabel code="BEFORE & AFTER">Claim Craft</CatalogueLabel>
                <h2 className="font-display text-2xl font-bold text-ink">
                  Compare the two versions
                </h2>
                <Tabs defaultValue="revision" className="mt-4">
                  <TabsList aria-label="Example versions" className="bg-white">
                    <TabsTrigger value="original">First draft</TabsTrigger>
                    <TabsTrigger value="revision">Revised claim</TabsTrigger>
                  </TabsList>
                  <TabsContent
                    value="original"
                    className="mt-3 rounded-xl border border-border bg-white p-5 text-lg leading-relaxed text-body"
                  >
                    {article.example.original}
                  </TabsContent>
                  <TabsContent
                    value="revision"
                    className="mt-3 rounded-xl border border-magenta/30 bg-white p-5 font-medium text-lg leading-relaxed text-ink shadow-sm"
                  >
                    {article.example.revision}
                  </TabsContent>
                </Tabs>
                <p className="mt-4 border-t border-border pt-4 text-sm text-muted-foreground">
                  {article.example.note}
                </p>
              </Card>
            )}

            {sections.map((section, idx) => (
              <section id={section.id} key={section.id} className="scroll-mt-28 border-t border-border pt-7">
                <p className="mb-1.5 font-mono text-xs font-bold tracking-[0.14em] text-magenta uppercase tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </p>
                <h2 className="font-display text-2xl font-bold text-ink">{section.heading}</h2>
                <p className="mt-3 text-lg leading-relaxed text-body">{section.text}</p>
              </section>
            ))}
          </div>
        </ReadingLayout>
      </div>

      {related.length > 0 && (
        <aside aria-labelledby="read-next" data-surface="warm" className="surface-grain bg-warm">
          <div className="wrap section-pad">
            <h2 id="read-next" className="type-title">
              Read next
            </h2>
            <ul className="mt-8 grid gap-6 md:grid-cols-2">
              {related.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/insights/${encodeURIComponent(item.slug)}`}
                    className="group block h-full"
                  >
                    <Card variant="elevated" className="h-full overflow-hidden p-0">
                      <div className="overflow-hidden">
                        <InsightArt
                          article={item}
                          className="aspect-[2/1] w-full transition-transform duration-500 motion-safe:group-hover:scale-105"
                        />
                      </div>
                      <div className="p-6">
                        <div className="flex items-center gap-2">
                          <Badge variant="magenta">{item.topic}</Badge>
                          <span className="font-mono text-xs text-muted-foreground tabular-nums">
                            {readingMinutes(item)} min read
                          </span>
                        </div>
                        <h3 className="mt-2.5 font-display text-2xl font-bold text-pretty text-ink transition-colors group-hover:text-magenta-dark">
                          {item.title}
                        </h3>
                      </div>
                    </Card>
                  </Link>
                </li>
              ))}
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
