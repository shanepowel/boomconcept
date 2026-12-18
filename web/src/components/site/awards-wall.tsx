'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

type Award = { src: string; alt: string; rank?: string; label: string }

/**
 * The Great Place To Work® wall: the certification and the five 2026 Best Workplaces badges,
 * large, each with its rank. A badge grows when it is pointed at or focused. On a phone the
 * badges sit in a swipeable row and the one in the middle grows. Under reduced motion they
 * stay still and the active badge is marked by its ring alone.
 */
export function AwardsWall({ certification, badges, source }: { certification: Award; badges: Award[]; source: string }) {
  const awards = [certification, ...badges]
  const list = useRef<HTMLUListElement>(null)
  const [centred, setCentred] = useState<number | null>(null)

  useEffect(() => {
    const row = list.current
    if (!row) return
    const phone = window.matchMedia('(max-width: 47.99rem)')
    let observer: IntersectionObserver | null = null
    function watch() {
      observer?.disconnect()
      observer = null
      if (!phone.matches || !row) {
        setCentred(null)
        return
      }
      // Only the middle fifth of the row counts as "in the middle".
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) setCentred(Number((entry.target as HTMLElement).dataset.index))
          }
        },
        { root: row, rootMargin: '0px -40% 0px -40%', threshold: 0 },
      )
      row.querySelectorAll('li').forEach((item) => observer?.observe(item))
    }
    watch()
    phone.addEventListener('change', watch)
    return () => {
      observer?.disconnect()
      phone.removeEventListener('change', watch)
    }
  }, [])

  return (
    <ul ref={list} className="awards-wall" aria-label="Great Place To Work® recognition, 2026">
      {awards.map((award, i) => (
        <li key={award.src} data-index={i} className={cn('awards-wall__item', i === 0 && 'awards-wall__item--cert', centred === i && 'is-centred')}>
          <a href={source} className="awards-wall__link">
            <span className="awards-wall__badge">
              <Image src={award.src} alt={award.alt} width={i === 0 ? 400 : 554} height={i === 0 ? 682 : 554} sizes="(min-width: 64rem) 180px, 44vw" className="h-full w-auto max-w-full object-contain" />
            </span>
            <span className="awards-wall__caption">
              {award.rank && <strong>{award.rank}</strong>}
              <span>{award.label}</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  )
}
