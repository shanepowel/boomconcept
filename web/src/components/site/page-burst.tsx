/**
 * The burst as a map. Every inner page draws its own BOOM! spark: one long, labelled ray for each
 * section of the page (a pointer shortcut to it), short unlabelled rays for the spark itself, all in
 * the page's own colours. The same page always draws the same burst, so each page has a face of its
 * own while the site stays one system. Server-rendered SVG: no client JavaScript.
 *
 * The text "On this page" nav stays the accessible control, so the drawing is aria-hidden and its
 * links are out of the tab order. It draws once on load and rests; reduced motion shows it at rest.
 */

export type Hue = 'work' | 'services' | 'therapy' | 'insights' | 'sustainability' | 'brand'

/** Taken from the colours of the spark in the BOOM! logo. */
export const HUES: Record<Hue, string[]> = {
  work: ['#ff5fae', '#e5007d', '#ff8a3d', '#e8333c'],
  services: ['#ff5fae', '#4b2bd1', '#7a2fb5', '#e5007d'],
  therapy: ['#ff5fae', '#1fa8e0', '#ff8a3d', '#7a2fb5', '#5fd0f5', '#e8333c'],
  insights: ['#5fd0f5', '#1fa8e0', '#4b2bd1', '#ff5fae'],
  sustainability: ['#5fd0f5', '#1fa8e0', '#ff5fae', '#4b2bd1'],
  brand: ['#ff5fae', '#e5007d', '#7a2fb5', '#1fa8e0', '#ff8a3d'],
}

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
    // Keep every label inside the frame at the largest (phone) label size.
    const room = (W - 18 - 14 - ray.label.length * 13.6 - CX) / cos
    const length = Math.max(96, Math.min(168 + rand() * 46 - Math.abs(angle) * 18, room))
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

/** A quieter echo of the page's spark for the closing band: rays leaning in from the edge. */
export function SparkEdge({ hue = 'brand', seed }: { hue?: Hue; seed: string }) {
  const rand = random(hash(`${seed}-edge`))
  const colours = HUES[hue]
  const cx = 1180
  const cy = 300
  const rays = Array.from({ length: 22 }, (_, i) => {
    const angle = Math.PI * 0.5 + (i / 21) * Math.PI + (rand() - 0.5) * 0.08
    const length = 120 + Math.pow(rand(), 1.3) * 420
    return { angle, length, colour: colours[i % colours.length], width: 1.5 + rand() * 2, dots: 1 + Math.floor(rand() * 3) }
  })
  return (
    <svg viewBox="0 0 1200 600" preserveAspectRatio="xMaxYMid slice" aria-hidden="true" focusable="false" className="spark-edge">
      {rays.map((r, i) => {
        const cos = Math.cos(r.angle)
        const sin = Math.sin(r.angle)
        return (
          <g key={i}>
            <line x1={cx + cos * 40} y1={cy + sin * 40} x2={cx + cos * r.length} y2={cy + sin * r.length} stroke={r.colour} strokeWidth={r.width} strokeLinecap="round" />
            {Array.from({ length: r.dots }, (_, j) => {
              const d = 60 + ((r.length - 60) * (j + 1)) / (r.dots + 0.4)
              return <circle key={j} cx={cx + cos * d} cy={cy + sin * d} r={j === r.dots - 1 ? 4 : 2.6} fill={r.colour} />
            })}
          </g>
        )
      })}
      <circle cx={cx} cy={cy} r="18" fill={colours[0]} />
      <circle cx={cx} cy={cy} r="7" fill="#fff" />
    </svg>
  )
}
