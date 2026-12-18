import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { strToU8, zipSync } from 'fflate'
import { boomColors } from '@/lib/design-tokens'
import { getPressKit, getSettings, getTeam } from '@/lib/data'
import { boilerplateFor, pressEmail } from '@/lib/press'

/** The whole press kit in one download: logos, spokesperson headshots and a fact sheet. */
export const revalidate = 3600

async function load(src: string) {
  if (/^https:\/\//.test(src)) {
    const response = await fetch(src)
    if (!response.ok) throw new Error(`Could not fetch ${src}`)
    return new Uint8Array(await response.arrayBuffer())
  }
  return new Uint8Array(await readFile(path.join(process.cwd(), 'public', src)))
}

export async function GET() {
  const [settings, press, team] = await Promise.all([getSettings({ stega: false }), getPressKit(), getTeam({ stega: false })])
  const people = press.spokespeople.map((slug) => team.find((member) => member.slug === slug)).filter((member) => member !== undefined)

  const factSheet = [
    `${settings.name}: press information`,
    '',
    'ABOUT',
    boilerplateFor(press, settings),
    '',
    'KEY FACTS',
    ...settings.stats.map((stat) => `- ${stat.value}+ ${stat.label}`),
    ...settings.proofPoints.map((point) => `- ${point}`),
    '',
    'SPOKESPEOPLE',
    ...people.map((person) => `- ${person.fullName}, ${person.role}`),
    '',
    'MEDIA CONTACT',
    ...[press.contactName && `${press.contactName}${press.contactRole ? `, ${press.contactRole}` : ''}`, pressEmail(press, settings), press.contactPhone].filter(Boolean),
    '',
    'USING OUR NAME AND LOGO',
    'Our name is styled BOOM!, in capitals with an exclamation mark.',
    'Use the full-colour logo on light backgrounds and the reversed logo on dark ones.',
    'Leave clear space around the logo at least the height of the "B". Please do not recolour, stretch or add effects.',
    '',
    'BRAND COLOURS',
    `- BOOM! Magenta ${boomColors.magenta.toUpperCase()}`,
    `- Electric Violet ${boomColors.violet.toUpperCase()}`,
    `- Spark Cyan ${boomColors.cyan.toUpperCase()}`,
    `- Studio Ink ${boomColors.ink.toUpperCase()}`,
    '',
    `Company: ${settings.name} Limited, registered in England and Wales, no. ${settings.companyNumber}`,
  ].join('\r\n')

  const files: Record<string, Uint8Array> = {
    // A byte-order mark so older Windows editors read the curly quotes correctly.
    'BOOM-press-information.txt': strToU8(`\uFEFF${factSheet}`),
    'logos/BOOM-logo-for-light-backgrounds.png': await load('/images/boom-logo.png'),
    'logos/BOOM-logo-for-dark-backgrounds.png': await load('/images/boom-logo-reversed.png'),
  }
  for (const person of people) {
    try {
      const extension = person.photo.src.startsWith('/') ? path.extname(person.photo.src) || '.webp' : '.jpg'
      files[`spokespeople/${person.fullName.replace(/[^\w-]+/g, '-')}${extension}`] = await load(person.photo.src)
    } catch (error) {
      console.error('[press-kit] headshot skipped', error)
    }
  }

  const zip = zipSync(files, { level: 6 })
  return new Response(zip as unknown as BodyInit, {
    headers: {
      'Content-Type': 'application/zip',
      'Content-Disposition': 'attachment; filename="BOOM-press-kit.zip"',
      'Cache-Control': 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400',
    },
  })
}
