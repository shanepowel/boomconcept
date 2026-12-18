import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { readingMinutes, type Insight } from '@/content/insights'
import { InsightArt } from './insight-art'

export function InsightFeature({ article, showArt = true }: { article: Insight; showArt?: boolean }) {
  return (
    <Link
      href={`/insights/${encodeURIComponent(article.slug)}`}
      className="group block rounded-2xl focus-visible:outline-none"
    >
      <Card
        variant="sleeve"
        className={
          showArt
            ? 'grid gap-0 overflow-hidden bg-warm p-0 transition-all duration-300 hover:ring-magenta/45 group-focus-visible:ring-3 group-focus-visible:ring-ring lg:grid-cols-[1.06fr_1fr]'
            : 'overflow-hidden bg-warm p-0 transition-all duration-300 hover:ring-magenta/45'
        }
      >
        <div className="grid content-center p-[clamp(24px,5vw,64px)]">
          <div className="flex flex-wrap items-center gap-2.5">
            <Badge variant="magenta">{article.topic}</Badge>
            <span className="font-mono text-xs font-medium text-muted-foreground tabular-nums">
              {readingMinutes(article)} min read
            </span>
          </div>
          <h3
            className={`mt-4 type-title text-pretty transition-colors group-hover:text-magenta-dark ${
              showArt ? 'max-w-[19ch]' : 'max-w-[28ch]'
            }`}
          >
            {article.title}
          </h3>
          <p className="mt-4 max-w-[46ch] text-body">{article.summary}</p>
          <span className="mt-6 inline-flex w-fit items-center gap-2 font-bold text-ink link-underline group-hover:text-magenta">
            Read the insight{' '}
            <ArrowRight
              className="size-4 transition-transform duration-200 motion-safe:group-hover:translate-x-1"
              aria-hidden
            />
          </span>
        </div>
        {showArt && (
          <div className="overflow-hidden">
            <InsightArt
              article={article}
              className="h-full min-h-[260px] w-full transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
            />
          </div>
        )}
      </Card>
    </Link>
  )
}
