'use client'

import { useState } from 'react'
import { Pause, Play } from 'lucide-react'

/** Pause control for the moving facts ticker (WCAG 2.2.2 Pause, Stop, Hide). */
export function TickerToggle() {
  const [paused, setPaused] = useState(false)
  return (
    <button
      type="button"
      className="ticker__toggle"
      aria-pressed={paused}
      onClick={(event) => {
        const next = !paused
        setPaused(next)
        event.currentTarget.closest('.ticker')?.toggleAttribute('data-paused', next)
      }}
    >
      {paused ? <Play aria-hidden className="size-4" /> : <Pause aria-hidden className="size-4" />}
      <span className="sr-only">Pause the scrolling facts</span>
    </button>
  )
}
