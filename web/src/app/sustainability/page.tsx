import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight, Download, ShieldCheck } from 'lucide-react'
import { MetricCard } from '@/components/ds'
import { CtaBand, Eyebrow, PageHero, SectionHead } from '@/components/site/blocks'
import { WorkplaceBadges } from '@/components/site/badges'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { people2025, sustainability } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Sustainability',
  description: "BOOM!'s sustainability commitments, people and data security practices, and 2025 reporting against SASB standards.",
}

export default function SustainabilityPage() {
  return (
    <>
      <PageHero
        copy={{
          eyebrow: 'Sustainability',
          title: 'Doing the work the right way.',
          lede: sustainability.intro,
        }}
        hue="sustainability"
      >
        <div className="mt-8">
          <Button asChild variant="magenta" size="xl">
            <a href={sustainability.reportUrl}>
              Download the 2026 report <Download aria-hidden />
            </a>
          </Button>
        </div>
      </PageHero>

      <section data-surface="paper" className="wrap section-pad">
        <SectionHead eyebrow="Our commitments" title="Four pillars, built into everyday work." />
        <ul className="grid gap-5 md:grid-cols-2">
          {sustainability.pillars.map((p, i) => (
            <li key={p.title}>
              <Card variant="elevated" className="h-full p-7">
                <span className="font-mono text-xs font-bold tracking-[0.14em] text-magenta tabular-nums">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-2 font-display text-2xl font-bold text-ink">{p.title}</h3>
                <p className="mt-2 text-body">{p.body}</p>
              </Card>
            </li>
          ))}
        </ul>
      </section>

      <section data-surface="warm" className="surface-grain bg-warm">
        <div className="wrap section-pad">
          <SectionHead
            eyebrow="People"
            title="A people-first culture, in numbers."
            intro="From our 2025 reporting. Social sustainability starts with the team."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {people2025.map((m, idx) => (
              <MetricCard
                key={m.label}
                value={m.value}
                label={m.label}
                accent={idx % 3 === 0 ? 'magenta' : idx % 3 === 1 ? 'violet' : 'cyan'}
              />
            ))}
          </div>
          <div className="mt-10 flex flex-wrap items-end justify-between gap-6">
            <WorkplaceBadges size="sm" />
            <Link href="/careers" className="font-bold text-ink link-underline">
              Life at BOOM!
            </Link>
          </div>
        </div>
      </section>

      <section data-surface="night" className="surface-grain bg-night">
        <div className="wrap section-pad grid gap-[clamp(32px,6vw,96px)] md:grid-cols-[5fr_7fr]">
          <div>
            <Eyebrow tone="light">Data security and ethics</Eyebrow>
            <h2 className="type-title text-white">Your data, handled properly.</h2>
            <p className="mt-4 text-muted-foreground">
              We take a proactive approach to security across our systems, platforms and processes.
            </p>
            <dl className="mt-8 grid grid-cols-2 gap-4">
              {sustainability.metrics2025.map((m) => (
                <Card key={m.label} variant="glass" className="p-5">
                  <dt className="sr-only">{m.label}</dt>
                  <dd>
                    <span className="block font-display text-3xl font-extrabold text-white tabular-nums">
                      {m.value}
                    </span>
                    <span className="mt-1 block text-sm text-muted-foreground">
                      {m.label} in 2025
                    </span>
                  </dd>
                </Card>
              ))}
            </dl>
          </div>
          <ul className="self-center divide-y divide-white/12">
            {sustainability.security.map((item) => (
              <li key={item} className="flex gap-3 py-4 text-white">
                <ShieldCheck className="mt-0.5 size-5 shrink-0 text-magenta-soft" aria-hidden />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section data-surface="paper" className="wrap section-pad grid gap-[clamp(32px,6vw,96px)] md:grid-cols-[5fr_7fr]">
        <div>
          <Eyebrow>How we report</Eyebrow>
          <h2 className="type-title">Measured against recognised standards.</h2>
        </div>
        <div>
          <ul>
            {sustainability.standards.map((s) => (
              <li
                key={s}
                className="relative border-b border-border py-4 pl-7 text-ink before:absolute before:top-[1.6rem] before:left-0 before:h-0.5 before:w-4 before:bg-magenta"
              >
                {s}
              </li>
            ))}
          </ul>
          <Card className="mt-8 border-magenta/20 bg-magenta-tint p-5 text-ink">
            <p>
              <strong>What&apos;s next.</strong> {sustainability.next}
            </p>
          </Card>
          <div className="mt-8 flex flex-wrap gap-6">
            <a
              href={sustainability.reportUrl}
              className="inline-flex items-center gap-2 font-bold text-ink link-underline"
            >
              Download the full report <Download className="size-4" aria-hidden />
            </a>
            <Link
              href="/services#procurement"
              className="inline-flex items-center gap-2 font-bold text-ink link-underline"
            >
              Procurement information <ArrowUpRight className="size-4" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        hue="sustainability"
        title="Need this for a supplier review?"
        body="We can share our policies, certifications and reporting with your procurement team."
        href="/contact?topic=procurement"
        label="Request our supplier pack"
      />
    </>
  )
}
