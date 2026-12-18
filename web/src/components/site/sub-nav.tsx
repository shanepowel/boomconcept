'use client'

import { useEffect, useRef, useState } from 'react'
import { ChevronDown } from 'lucide-react'

type SectionLink = { id: string; label: string; number?: string }

export function SubNav({ items, label = 'On this page' }: { items: SectionLink[]; label?: string }) {
  const [current, setCurrent] = useState('')
  const nav = useRef<HTMLElement>(null)
  const disclosure = useRef<HTMLDetailsElement>(null)

  useEffect(() => {
    let frame = 0
    function update() {
      frame = 0
      const threshold = 82 + (window.matchMedia('(min-width: 64rem)').matches ? nav.current?.offsetHeight ?? 0 : 0) + 24
      const sections = items.map(({ id }) => document.getElementById(id)).filter((node) => node !== null)
      setCurrent(sections.filter((node) => node.getBoundingClientRect().top <= threshold).at(-1)?.id ?? '')
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update)
    }
    const observer = new ResizeObserver(schedule)
    observer.observe(document.body)
    schedule()
    window.addEventListener('hashchange', schedule)
    window.addEventListener('pageshow', schedule)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('hashchange', schedule)
      window.removeEventListener('pageshow', schedule)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [items])

  const links = items.map(({ id, label: name, number }, idx) => {
    const code = number ?? String(idx + 1).padStart(2, '0')
    const isCurrent = current === id
    return (
      <li key={id}>
        <a
          href={`#${id}`}
          aria-current={isCurrent ? 'location' : undefined}
          onClick={() => {
            if (disclosure.current?.open) {
              disclosure.current.open = false
              const target = document.getElementById(id)
              target?.setAttribute('tabindex', '-1')
              target?.focus({ preventScroll: true })
            }
          }}
          className={`flex items-baseline gap-2 border-b-2 py-2.5 text-sm font-semibold transition-colors ${
            isCurrent
              ? 'border-magenta text-magenta-dark'
              : 'border-transparent text-ink/80 hover:text-magenta-dark'
          }`}
        >
          <span className="font-mono text-[11px] font-bold text-magenta/80 tabular-nums">{code}</span>
          <span>{name}</span>
        </a>
      </li>
    )
  })

  return (
    <nav
      ref={nav}
      aria-label={label}
      className="border-b border-border bg-white/95 backdrop-blur-md lg:sticky lg:top-[77px] lg:z-30"
    >
      <details ref={disclosure} className="group wrap lg:hidden">
        <summary className="flex cursor-pointer list-none items-center justify-between py-3.5 text-sm font-bold text-ink [&::-webkit-details-marker]:hidden">
          <span className="inline-flex items-center gap-2">
            <span className="inline-block size-2 rounded-full bg-magenta" aria-hidden />
            {label}
          </span>
          <ChevronDown aria-hidden className="size-4 transition-transform group-open:rotate-180" />
        </summary>
        <ul className="grid gap-x-6 pb-3 text-[15px] font-semibold text-ink sm:grid-cols-2">{links}</ul>
      </details>
      <ul className="wrap hidden flex-wrap items-center gap-x-7 py-1 text-sm font-semibold text-ink lg:flex">{links}</ul>
    </nav>
  )
}
