import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { ImageResponse } from 'next/og'
import { boomColors } from '@/lib/design-tokens'

export const alt = 'BOOM! Healthcare Communications press kit'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

/** Share image for the press page: the reversed logo on the stage background. */
export default async function Image() {
  const logo = await readFile(path.join(process.cwd(), 'public/images/boom-logo-reversed.png'))
  const src = `data:image/png;base64,${logo.toString('base64')}`
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 80,
          color: '#fff',
          background: `radial-gradient(circle at 85% 10%, rgba(255,45,149,0.55), rgba(122,47,181,0.3) 35%, ${boomColors.stage} 65%)`,
        }}
      >
        <img src={src} width={320} height={169} alt="" />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ fontSize: 28, letterSpacing: 6, color: boomColors.magentaSoft, textTransform: 'uppercase' }}>Press kit</div>
          <div style={{ fontSize: 72, fontWeight: 800, lineHeight: 1.05 }}>Logos, facts, colours and a media contact</div>
        </div>
      </div>
    ),
    size,
  )
}
