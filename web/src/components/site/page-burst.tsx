/**
 * The burst as a map. Every inner page draws its own BOOM! spark: one long, labelled ray for each
 * section of the page (a pointer shortcut to it), short unlabelled rays for the spark itself, all in
 * the page's own colours. The same page always draws the same burst, so each page has a face of its
 * own while the site stays one system. Server-rendered SVG: no client JavaScript.
 *
 * The text "On this page" nav stays the accessible control, so the drawing is aria-hidden and its
 * links are out of the tab order. It draws once on load and rests; reduced motion shows it at rest.
 */

import { huePalettes, type BrandHue } from '@/lib/design-tokens'

export type Hue = BrandHue

/** Taken from the canonical BOOM! design system token palette. */
export const HUES = huePalettes

type Ray = { id: string; label: string; href?: string }

function hash(text: string) {
  let h = 2166136261
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619)
  return h >>> 0
}

function random(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const W = 640
const H = 440
const MAP_CX = 150
const CY = 226
const CORE = 30

export function PageBurst({ map = [], hue = 'brand', seed, className }: { map?: Ray[]; hue?: Hue; seed: string; className?: string }) {
  const rand = random(hash(seed))
  const colours = HUES[hue]
  const rays = map.slice(0, 7)
  // With nothing to map, the spark sits in the middle of its frame and reaches further.
  const CX = rays.length ? MAP_CX : W / 2
  const reach = rays.length ? 120 : 150

  // Labelled rays fan across the right-hand side, top to bottom, in page order.
  const spread = rays.length > 1 ? Math.min(1.9, 0.38 * (rays.length - 1) + 0.5) : 0
  const labelled = rays.map((ray, i) => {
    const angle = rays.length > 1 ? -spread / 2 + (spread * i) / (rays.length - 1) : -0.18
    const cos = Math.cos(angle)
    const sin = Math.sin(angle)
    // Keep every label comfortably inside the 640px frame on both mobile and desktop.
    const room = (W - 24 - 16 - ray.label.length * 10.2 - CX) / Math.max(0.35, cos)
    const length = Math.max(82, Math.min(162 + rand() * 38 - Math.abs(angle) * 18, room))
    const x = CX + cos * length
    const y = CY + sin * length
    return { ...ray, cos, sin, length, x, y, colour: colours[i % colours.length] }
  })

  // The spark: short rays all the way round, kept clear of the labelled ones.
  const sparks = Array.from({ length: 26 }, (_, i) => {
    const angle = (i / 26) * Math.PI * 2 + (rand() - 0.5) * 0.18
    const clash = labelled.some((ray) => Math.abs(Math.atan2(Math.sin(angle - Math.atan2(ray.sin, ray.cos)), Math.cos(angle - Math.atan2(ray.sin, ray.cos)))) < 0.12)
    const length = (clash ? 46 : 58) + Math.pow(rand(), 1.6) * (clash ? 30 : reach)
    return { angle, length, colour: colours[Math.floor(rand() * colours.length)], width: 1.5 + rand() * 1.8, dot: rand() < 0.55 }
  })

  const id = `pb-${hash(seed).toString(36)}`

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={`page-burst ${className ?? ''}`} aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid meet">
      <defs>
        <radialGradient id={`${id}-core`}>
          <stop offset="0%" stopColor="#fff" />
          <stop offset="45%" stopColor={colours[0]} />
          <stop offset="100%" stopColor={colours[0]} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width={W} height={H} fill="var(--night)" />

      <g className="page-burst__sparks">
        {sparks.map((s, i) => {
          const cos = Math.cos(s.angle)
          const sin = Math.sin(s.angle)
          return (
            <g key={i} style={{ '--i': i % 9 } as React.CSSProperties}>
              <line x1={CX + cos * CORE} y1={CY + sin * CORE} x2={CX + cos * s.length} y2={CY + sin * s.length} stroke={s.colour} strokeWidth={s.width} strokeLinecap="round" pathLength={1} className="page-burst__line" opacity="0.7" />
              {s.dot && <circle cx={CX + cos * (s.length + 9)} cy={CY + sin * (s.length + 9)} r="2.6" fill={s.colour} className="page-burst__dot" />}
            </g>
          )
        })}
      </g>

      {labelled.map((ray, i) => {
        const anchorX = ray.x + 14
        return (
          <a key={ray.id} href={ray.href ?? `#${ray.id}`} tabIndex={-1} className="page-burst__ray" style={{ '--i': i, '--c': ray.colour } as React.CSSProperties}>
            <line x1={CX + ray.cos * CORE} y1={CY + ray.sin * CORE} x2={ray.x} y2={ray.y} stroke={ray.colour} strokeWidth="3.5" strokeLinecap="round" pathLength={1} className="page-burst__line" />
            {[0.42, 0.62, 0.8].map((t) => (
              <circle key={t} cx={CX + ray.cos * ray.length * t} cy={CY + ray.sin * ray.length * t} r="3.4" fill={ray.colour} className="page-burst__dot" />
            ))}
            <circle cx={ray.x} cy={ray.y} r="7" fill={ray.colour} className="page-burst__dot page-burst__end" />
            <text x={anchorX} y={ray.y + 6} className="page-burst__label">{ray.label}</text>
            {/* A wide invisible hit area so the whole ray is easy to point at. */}
            <line x1={CX + ray.cos * CORE} y1={CY + ray.sin * CORE} x2={ray.x + 120} y2={ray.y} stroke="transparent" strokeWidth="26" />
          </a>
        )
      })}

      <circle cx={CX} cy={CY} r={CORE * 1.7} fill={`url(#${id}-core)`} className="page-burst__core" />
    </svg>
  )
}
