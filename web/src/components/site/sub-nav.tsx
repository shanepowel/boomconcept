'use client'

import { useEffect, useRef, useState } from 'react'

type SectionLink = { id: string; label: string; number?: string }

/**
 * Sticky chapter bar on both mobile and desktop.
 * On mobile it renders a smooth horizontal swipeable pill strip that auto-scrolls
 * the active chapter pill into view so users always know where they are on long pages.
 */
export function SubNav({ items, label = 'On this page' }: { items: SectionLink[]; label?: string }) {
  const [current, setCurrent] = useState('')
  const nav = useRef<HTMLElement>(null)
  const scroller = useRef<HTMLUListElement>(null)

  useEffect(() => {
    let frame = 0
    function update() {
      frame = 0
      const headerHeight = 78
      const subHeight = nav.current?.offsetHeight ?? 48
      const threshold = headerHeight + subHeight + 28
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

  // Keep active pill visible inside horizontal mobile scroller without vertical page scrolling.
  useEffect(() => {
    if (!current || !scroller.current) return
    const activeEl = scroller.current.querySelector<HTMLElement>(`[data-chapter="${CSS.escape(current)}"]`)
    if (!activeEl) return
    const container = scroller.current
    const targetLeft = activeEl.offsetLeft - container.clientWidth / 2 + activeEl.offsetWidth / 2
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    container.scrollTo({ left: Math.max(0, targetLeft), behavior: still ? 'auto' : 'smooth' })
  }, [current])

  return (
    <nav
      ref={nav}
      aria-label={label}
      className="sticky top-[calc(var(--site-header-height)-1px)] z-30 border-b border-border bg-white/92 backdrop-blur-md"
    >
      <ul
        ref={scroller}
        className="wrap flex items-center gap-1.5 overflow-x-auto py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:flex-wrap lg:gap-x-6 lg:py-1"
      >
        {items.map(({ id, label: name, number }, idx) => {
          const code = number ?? String(idx + 1).padStart(2, '0')
          const isCurrent = current === id
          return (
            <li key={id} data-chapter={id} className="shrink-0">
              <a
                href={`#${id}`}
                aria-current={isCurrent ? 'location' : undefined}
                className={`flex items-baseline gap-1.5 whitespace-nowrap transition-all max-lg:rounded-full max-lg:px-3.5 max-lg:py-1.5 max-lg:text-xs max-lg:font-semibold lg:border-b-2 lg:py-2.5 lg:text-sm lg:font-semibold ${
                  isCurrent
                    ? 'max-lg:bg-ink max-lg:text-white lg:border-magenta lg:text-magenta-dark'
                    : 'max-lg:bg-warm max-lg:text-ink/85 lg:border-transparent lg:text-ink/80 lg:hover:text-magenta-dark'
                }`}
              >
                <span
                  className={`font-mono text-[10.5px] font-bold tabular-nums ${
                    isCurrent ? 'max-lg:text-magenta-soft lg:text-magenta-dark' : 'text-magenta-dark'
                  }`}
                >
                  {code}
                </span>
                <span>{name}</span>
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
