import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight, Sparkles, Target, Users, Wrench } from 'lucide-react'
import { CatalogueLabel, SpecialistHoverCard } from '@/components/ds'
import { CtaBand, PageHero, ReadingLayout } from '@/components/site/blocks'
import { ReadingProgress } from '@/components/site/reading-progress'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { getCaseStudies, getTeam } from '@/lib/data'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const study = (await getCaseStudies({ stega: false })).find((item) => item.slug === slug)
  if (!study) return {}
  return {
    title: study.title,
    description: study.challenge,
    robots: study.isExample ? { index: false } : undefined,
  }
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params
  const [cases, team] = await Promise.all([getCaseStudies(), getTeam()])
  const study = cases.find((item) => item.slug === slug)
  if (!study) notFound()

  const nextStudies = cases.filter((item) => item.slug !== slug).slice(0, 2)
  const leads = team.slice(0, 3)

  const eyebrow = study.isExample
    ? ['Example brief', study.therapyArea].filter(Boolean).join(' · ')
    : study.therapyArea || 'Work'

  const chapters = [
    { id: 'challenge', code: '01', icon: Target, title: 'The challenge', body: study.challenge },
    { id: 'people', code: '02', icon: Users, title: 'The people', body: study.audience },
    { id: 'work', code: '03', icon: Wrench, title: 'The work', body: study.work },
    {
      id: 'outcome',
      code: '04',
      icon: Sparkles,
      title: study.isExample ? 'Intended outcome' : 'What changed',
      body: study.outcome,
    },
  ].filter(({ body }) => body)

  return (
    <>
      <ReadingProgress target="#case-study-body" />
      <PageHero
        copy={{ eyebrow, title: study.title, lede: study.challenge, image: study.image }}
        hue="work"
        map={chapters.map(({ id, title }) => ({ id, label: title }))}
      >
        <div className="mt-6 flex flex-wrap items-center gap-2.5">
          {study.therapyArea && <Badge variant="magenta">{study.therapyArea}</Badge>}
          <Badge variant="mono">
            {study.isExample ? 'Illustrative Scenario' : 'Approved Client Work'}
          </Badge>
        </div>
      </PageHero>

      {/* Executive Summary Bento Strip */}
      <section data-surface="paper" className="border-b border-border bg-background py-8">
        <div className="wrap grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl bg-warm p-4">
            <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-magenta-dark uppercase">
              Therapy Area
            </p>
            <p className="mt-1 font-display text-lg font-bold text-ink">
              {study.therapyArea || 'Cross-portfolio healthcare'}
            </p>
          </div>
          <div className="rounded-xl bg-warm p-4">
            <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-magenta-dark uppercase">
              Key Audience
            </p>
            <p className="mt-1 line-clamp-2 text-sm font-medium text-ink">
              {study.audience || 'Clinicians, medical affairs & field teams'}
            </p>
          </div>
          <div className="rounded-xl bg-warm p-4">
            <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-magenta-dark uppercase">
              Engagement Type
            </p>
            <p className="mt-1 text-sm font-semibold text-ink">
              {study.isExample ? 'Strategic & Creative Brief Blueprint' : 'End-to-End Agency Partnership'}
            </p>
          </div>
        </div>
      </section>

      <div id="case-study-body">
        <ReadingLayout back={{ href: '/work', label: 'All work' }} chapters={chapters}>
          <div className="space-y-8">
            {study.isExample && (
              <Card className="border-l-4 border-l-magenta bg-warm p-5">
                <p className="font-display text-base font-bold text-ink">Illustrative case study</p>
                <p className="mt-1 text-sm text-body">
                  Client work in pharma is often under strict confidentiality. This scenario shows how BOOM! structures the thinking, team, and deliverables on a brief like this.
                </p>
              </Card>
            )}

            <div className="space-y-6">
              {chapters.map(({ id, code, icon: Icon, title, body }) => {
                const isOutcome = id === 'outcome'
                return isOutcome ? (
                  <section
                    id={id}
                    key={id}
                    data-surface="night"
                    className="surface-grain scroll-mt-28 overflow-hidden rounded-2xl border border-white/12 bg-night p-7 text-white shadow-xl sm:p-9"
                  >
                    <CatalogueLabel code={`CHAPTER ${code}`} tone="light">
                      Impact & Resolution
                    </CatalogueLabel>
                    <h2 className="type-title text-white">{title}</h2>
                    <p className="mt-4 max-w-[60ch] text-lg leading-relaxed text-white/88">{body}</p>
                    <div className="mt-6 border-t border-white/10 pt-5">
                      <Button asChild variant="magenta" size="lg">
                        <Link href="/contact#form">
                          Discuss a brief like this <ArrowRight aria-hidden />
                        </Link>
                      </Button>
                    </div>
                  </section>
                ) : (
                  <Card key={id} id={id} className="scroll-mt-28 p-6 sm:p-8">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-xs font-bold tracking-[0.16em] text-magenta uppercase">
                        {code} · {title}
                      </span>
                      <Icon className="size-4 text-magenta/70" aria-hidden />
                    </div>
                    <h2 className="mt-2 font-display text-2xl font-bold text-ink">{title}</h2>
                    <p className="mt-3 max-w-[62ch] text-lg leading-relaxed text-body">{body}</p>
                  </Card>
                )
              })}
            </div>

            {/* Senior Leads Strip */}
            {leads.length > 0 && (
              <Card className="bg-warm p-6 sm:p-8">
                <CatalogueLabel code="THE BAND">Senior Specialists</CatalogueLabel>
                <h3 className="font-display text-2xl font-bold text-ink">
                  Who leads work like this at BOOM!
                </h3>
                <ul className="mt-5 grid gap-4 sm:grid-cols-3">
                  {leads.map((person) => (
                    <li key={person.slug}>
                      <SpecialistHoverCard person={person}>
                        <Link
                          href={`/about#person-${person.slug}`}
                          className="group flex items-center gap-3 rounded-xl border border-border bg-white p-3 transition-colors hover:border-magenta/45"
                        >
                          <Image
                            src={person.photo.src}
                            alt=""
                            width={96}
                            height={96}
                            className="size-12 shrink-0 rounded-full object-cover object-[center_28%]"
                          />
                          <div className="min-w-0">
                            <p className="truncate font-display text-sm font-bold text-ink group-hover:text-magenta-dark">
                              {person.fullName}
                            </p>
                            <p className="truncate text-xs text-muted-foreground">{person.role}</p>
                          </div>
                        </Link>
                      </SpecialistHoverCard>
                    </li>
                  ))}
                </ul>
              </Card>
            )}
          </div>
        </ReadingLayout>
      </div>

      {/* Next Case Studies */}
      {nextStudies.length > 0 && (
        <aside aria-labelledby="more-briefs" data-surface="warm" className="surface-grain bg-warm">
          <div className="wrap section-pad">
            <h2 id="more-briefs" className="type-title">
              More work & briefs
            </h2>
            <ul className="mt-8 grid gap-6 md:grid-cols-2">
              {nextStudies.map((item) => (
                <li key={item.slug}>
                  <Link href={`/work/${encodeURIComponent(item.slug)}`} className="group block h-full">
                    <Card variant="elevated" className="h-full justify-between p-6 sm:p-7">
                      <CardHeader className="p-0">
                        <div className="flex flex-wrap items-center gap-2">
                          {item.therapyArea && <Badge variant="magenta">{item.therapyArea}</Badge>}
                          {item.isExample && <Badge variant="mono">Example brief</Badge>}
                        </div>
                        <CardTitle className="mt-3 text-2xl group-hover:text-magenta-dark">
                          {item.title}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="p-0 pt-3">
                        <p className="line-clamp-2 text-body">{item.challenge}</p>
                        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-ink group-hover:text-magenta">
                          Read brief <ArrowRight className="size-4" aria-hidden />
                        </span>
                      </CardContent>
                    </Card>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      )}

      <CtaBand
        hue="work"
        title="Working on something similar?"
        body="Tell us about the challenge and where you need support."
      />
    </>
  )
}
