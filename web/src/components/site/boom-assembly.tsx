'use client'

import { useEffect, useRef, useState } from 'react'
import { fuseSpectrum } from '@/lib/design-tokens'

/**
 * The home page's scroll moment. A burst of sparks in the colours of the BOOM! fuse pulls
 * together into the word BOOM! as you read down "how we succeed": many specialists, one band.
 * Also illuminates the active track in the adjacent tracklist (`data-playing="true"`) in sync.
 */

type Spark = { sx: number; sy: number; tx: number; ty: number; c: string; s: number; d: number }

function rng(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function BoomAssembly({ className }: { className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [percent, setPercent] = useState(100)

  useEffect(() => {
    const el = canvas.current
    if (!el) return
    const ctx = el.getContext('2d')
    if (!ctx) return
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const section = el.closest('section') ?? el.parentElement!
    let sparks: Spark[] = []
    let w = 0
    let h = 0
    let frame = 0
    let last = -1

    function build() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = el!.clientWidth
      h = el!.clientHeight
      el!.width = Math.round(w * dpr)
      el!.height = Math.round(h * dpr)
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0)

      const off = document.createElement('canvas')
      off.width = w
      off.height = h
      const o = off.getContext('2d')!
      const rootStyle = getComputedStyle(document.documentElement)
      const displayFont = rootStyle.getPropertyValue('--font-display').trim()
      const family = displayFont || getComputedStyle(document.body).fontFamily
      let size = Math.min(w * 0.3, h * 0.62)
      o.font = `800 ${size}px ${family}`
      const measured = o.measureText('BOOM!').width
      size *= Math.min(1, (w * 0.92) / measured)
      o.font = `800 ${size}px ${family}`
      o.fillStyle = '#fff'
      o.textAlign = 'center'
      o.textBaseline = 'middle'
      o.fillText('BOOM!', w / 2, h / 2)
      const data = o.getImageData(0, 0, w, h).data
      const step = Math.max(3, Math.round(Math.min(w, 900) / 210))
      const targets: [number, number][] = []
      for (let y = 0; y < h; y += step) for (let x = 0; x < w; x += step) if (data[(y * w + x) * 4 + 3] > 140) targets.push([x, y])

      const rand = rng(18)
      const jets = 26
      sparks = targets.map(([tx, ty], i) => {
        const jet = Math.floor(rand() * jets)
        const a = (jet / jets) * Math.PI * 2 + (rand() - 0.5) * 0.14
        const r = Math.pow(rand(), 1.4) * Math.max(w, h) * 0.62
        return {
          sx: w / 2 + Math.cos(a) * r,
          sy: h / 2 + Math.sin(a) * r,
          tx,
          ty,
          c: fuseSpectrum[i % fuseSpectrum.length],
          s: 1.4 + rand() * 1.6,
          d: rand() * 0.25,
        }
      })
    }

    function draw(p: number) {
      ctx!.clearRect(0, 0, w, h)
      for (const s of sparks) {
        const local = Math.min(1, Math.max(0, (p - s.d) / (1 - s.d)))
        const e = 1 - Math.pow(1 - local, 3)
        ctx!.globalAlpha = 0.5 + 0.5 * e
        ctx!.fillStyle = s.c
        ctx!.fillRect(s.sx + (s.tx - s.sx) * e, s.sy + (s.ty - s.sy) * e, s.s, s.s)
      }
      ctx!.globalAlpha = 1
    }

    function syncTracklist(p: number) {
      const tracks = section.querySelectorAll<HTMLLIElement>('.tracklist > li')
      if (!tracks.length) return
      const activeIdx = still ? -1 : Math.min(tracks.length - 1, Math.floor(p * tracks.length))
      tracks.forEach((li, idx) => {
        if (p > 0.02 && idx === activeIdx) li.setAttribute('data-playing', 'true')
        else li.removeAttribute('data-playing')
      })
    }

    function progress() {
      const r = section.getBoundingClientRect()
      const span = Math.max(1, r.height - window.innerHeight * 0.5)
      return Math.min(1, Math.max(0, (window.innerHeight * 0.55 - r.top) / span))
    }

    function tick() {
      frame = 0
      const p = still ? 1 : Math.round(progress() * 400) / 400
      if (p !== last) {
        last = p
        draw(p)
        syncTracklist(p)
        setPercent(Math.round(p * 100))
      }
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(tick)
    }
    function rebuild() {
      build()
      last = -1
      schedule()
    }

    let cancelled = false
    document.fonts.ready.then(() => {
      if (cancelled) return
      rebuild()
    })
    const resize = new ResizeObserver(rebuild)
    resize.observe(el)
    window.addEventListener('scroll', schedule, { passive: true })
    return () => {
      cancelled = true
      resize.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
    }
  }, [])

  return (
    <div className="relative flex h-full w-full flex-col">
      <canvas ref={canvas} aria-hidden="true" className={className} />
      <div
        aria-hidden="true"
        className="mt-3 hidden items-center justify-between border-t border-white/10 pt-3 font-mono text-[11px] tracking-[0.16em] text-white/55 uppercase lg:flex"
      >
        <span>{percent >= 98 ? 'SIDE A · LOCKED IN' : 'SIDE A · ASSEMBLING THE BAND'}</span>
        <span className="text-magenta-soft tabular-nums">{String(percent).padStart(3, '0')}%</span>
      </div>
    </div>
  )
}
