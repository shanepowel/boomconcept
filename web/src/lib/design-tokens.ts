/**
 * BOOM! Design System — Canonical Brand & Visualization Tokens
 *
 * Single source of truth mirrored with `src/styles/tokens.css`.
 * Imported by Canvas & SVG visualizers (`Fireworks`, `BoomAssembly`,
 * `PageBurst`, `TherapyDirectory`, `InsightArt`) and domain components so
 * interactive graphics and `shadcn` UI controls never drift out of tune.
 */

export const boomColors = {
  magenta: '#d90070',
  magentaBright: '#ff2d95',
  magentaSoft: '#ff5fae',
  magentaDark: '#b0005a',
  magentaTint: '#fbe6f1',

  violet: '#7a2fb5',
  violetDeep: '#5b2a86',
  violetSoft: '#b36bff',
  indigo: '#4b2bd1',
  periwinkle: '#7f8bff',

  cyan: '#1fa8e0',
  cyanSoft: '#5fd0f5',
  cyanIce: '#a6e9ff',

  coral: '#e8333c',
  amber: '#ff8a3d',
  gold: '#ffd27a',
  goldSoft: '#ffe7b0',
  goldWarm: '#ffb347',

  ink: '#111111',
  body: '#3d3d3d',
  warm: '#f6f3ef',
  night: '#0e0d14',
  nightElevated: '#171521',
  stage: '#08070d',
} as const

/** Full fuse spectrum used by particle assemblies & bursts */
export const fuseSpectrum = [
  boomColors.magenta,
  boomColors.magentaSoft,
  boomColors.violet,
  boomColors.indigo,
  boomColors.cyan,
  boomColors.cyanSoft,
  boomColors.coral,
  boomColors.amber,
] as const

/** High-luminance pyrotechnic palette for dark stage canvases */
export const fireworkSpectrum = [
  boomColors.magentaBright,
  boomColors.magentaSoft,
  boomColors.violetSoft,
  '#6d4dff',
  '#29b6f6',
  '#7fe3ff',
  '#ff4a4a',
  boomColors.amber,
] as const

export const fireworkGold = [
  boomColors.gold,
  boomColors.goldSoft,
  boomColors.goldWarm,
] as const

export type BrandHue = 'work' | 'services' | 'therapy' | 'insights' | 'sustainability' | 'brand'

export const huePalettes: Record<BrandHue, readonly string[]> = {
  work: [boomColors.magentaSoft, boomColors.magenta, boomColors.amber, boomColors.coral],
  services: [boomColors.magentaSoft, boomColors.indigo, boomColors.violet, boomColors.magenta],
  therapy: [boomColors.magentaSoft, boomColors.cyan, boomColors.amber, boomColors.violet, boomColors.cyanSoft, boomColors.coral],
  insights: [boomColors.cyanSoft, boomColors.cyan, boomColors.indigo, boomColors.magentaSoft],
  sustainability: [boomColors.cyanSoft, boomColors.cyan, boomColors.magentaSoft, boomColors.indigo],
  brand: [boomColors.magentaSoft, boomColors.magenta, boomColors.violet, boomColors.cyan, boomColors.amber],
}

export const therapyRayPalette = [
  boomColors.magentaSoft,
  boomColors.violetSoft,
  boomColors.cyanSoft,
  boomColors.amber,
  boomColors.magenta,
  boomColors.periwinkle,
] as const

export const insightTopicPalettes: Record<string, readonly string[]> = {
  Science: [boomColors.magentaSoft, boomColors.magenta, '#ff9fcf', boomColors.violetSoft],
  Strategy: [boomColors.violetSoft, boomColors.periwinkle, boomColors.magentaSoft, '#d5b6ff'],
  Technology: [boomColors.cyanSoft, boomColors.periwinkle, '#b9ecff', boomColors.magentaSoft],
}

export type SurfaceTone = 'paper' | 'warm' | 'night' | 'stage'

export type DisciplineAccent = 'magenta' | 'violet' | 'cyan'

export const disciplineAccents: Record<string, {
  accent: DisciplineAccent
  badgeVariant: 'magenta' | 'violet' | 'cyan'
  dotClass: string
  numberColor: string
  borderHover: string
  glowColor: string
  code: string
}> = {
  insights: {
    accent: 'magenta',
    badgeVariant: 'magenta',
    dotClass: 'discipline-dot',
    numberColor: 'text-magenta',
    borderHover: 'hover:border-magenta/50',
    glowColor: 'rgba(217, 0, 112, 0.14)',
    code: 'DISC · 01',
  },
  strategy: {
    accent: 'violet',
    badgeVariant: 'violet',
    dotClass: 'discipline-dot discipline-dot--violet',
    numberColor: 'text-violet',
    borderHover: 'hover:border-violet/50',
    glowColor: 'rgba(122, 47, 181, 0.14)',
    code: 'DISC · 02',
  },
  communications: {
    accent: 'cyan',
    badgeVariant: 'cyan',
    dotClass: 'discipline-dot discipline-dot--cyan',
    numberColor: 'text-cyan-brand',
    borderHover: 'hover:border-cyan-brand/50',
    glowColor: 'rgba(31, 168, 224, 0.14)',
    code: 'DISC · 03',
  },
}
