'use client'

import { useEffect, useRef } from 'react'

/**
 * A firework show for the home hero, drawn on canvas with simple physics: rockets climb with a
 * sparkling trail and burst at the top of their arc into peonies, willows, rings and crackling
 * crossettes in the colours of the BOOM! fuse, plus gold. Light adds up where sparks overlap and
 * each frame leaves a short trail behind it, which is what makes it read as real fire.
 * Tap or click the sky to launch one. It pauses off screen and in a hidden tab. Under reduced
 * motion it draws one still frame of a few bursts and does nothing else.
 */

const BRAND = ['#ff2d95', '#ff5fae', '#b44bff', '#6d4dff', '#29b6f6', '#7fe3ff', '#ff4a4a', '#ff9a3d']
const GOLD = ['#ffd27a', '#ffe7b0', '#ffb347']

type Spark = { x: number; y: number; vx: number; vy: number; life: number; max: number; c: string; size: number; drag: number; g: number; flicker: boolean; crackle: boolean; trail: boolean; split?: boolean }
type Rocket = { x: number; y: number; vx: number; vy: number; c: string; burst: Kind; tx: number }
type Kind = 'peony' | 'willow' | 'ring' | 'crossette' | 'chrysanthemum'

export function Fireworks({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d', { alpha: false })
    if (!ctx) return
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const sprites = new Map<string, HTMLCanvasElement>()
    let w = 0
    let h = 0
    let dpr = 1
    let sparks: Spark[] = []
    let rockets: Rocket[] = []
    let raf = 0
    let running = false
    let visible = true
    let nextLaunch = 0
    let last = 0
    let first = true

    const rand = (a: number, b: number) => a + Math.random() * (b - a)
    const pick = <T,>(list: T[]) => list[Math.floor(Math.random() * list.length)]
    const budget = () => (w < 700 ? 900 : 2200)

    // A soft round glow per colour, drawn once and stamped for every spark.
    function sprite(colour: string) {
      let s = sprites.get(colour)
      if (s) return s
      s = document.createElement('canvas')
      s.width = s.height = 32
      const g = s.getContext('2d')!
      const grad = g.createRadialGradient(16, 16, 0, 16, 16, 16)
      grad.addColorStop(0, '#ffffff')
      grad.addColorStop(0.18, colour)
      grad.addColorStop(0.45, colour + '66')
      grad.addColorStop(1, colour + '00')
      g.fillStyle = grad
      g.fillRect(0, 0, 32, 32)
      sprites.set(colour, s)
      return s
    }

    function paintSky(alpha = 1) {
      const sky = ctx!.createLinearGradient(0, 0, 0, h)
      sky.addColorStop(0, `rgba(9, 8, 14, ${alpha})`)
      sky.addColorStop(0.7, `rgba(14, 12, 22, ${alpha})`)
      sky.addColorStop(1, `rgba(32, 16, 38, ${alpha})`)
      ctx!.fillStyle = sky
      ctx!.fillRect(0, 0, w, h)
    }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas!.clientWidth
      h = canvas!.clientHeight
      canvas!.width = Math.round(w * dpr)
      canvas!.height = Math.round(h * dpr)
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0)
      paintSky()
    }

    function launch(x?: number, targetY?: number) {
      const phone = w < 700
      const sx = x ?? (phone ? rand(w * 0.1, w * 0.9) : rand(w * 0.45, w * 0.95))
      const ty = targetY ?? (phone ? rand(50, Math.min(h * 0.24, 260)) : rand(h * 0.12, h * 0.4))
      // Speed to just reach the target height under gravity.
      const g = 0.06
      const vy = -Math.sqrt(2 * g * (h - ty))
      rockets.push({ x: sx, y: h + 4, vx: rand(-0.6, 0.6), vy, c: pick([...BRAND, ...GOLD]), burst: pick<Kind>(['peony', 'peony', 'willow', 'ring', 'crossette', 'chrysanthemum']), tx: ty })
    }

    function burst(x: number, y: number, kind: Kind, colour: string) {
      const room = budget() - sparks.length
      if (room < 40) return
      const second = pick(BRAND)
      const n = Math.min(room, kind === 'willow' ? 90 : kind === 'ring' ? 70 : kind === 'chrysanthemum' ? 150 : 120)
      const power = rand(4.4, 6.2) * Math.min(1.2, Math.max(0.62, w / 1300))
      const tilt = rand(0, Math.PI)
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + rand(-0.04, 0.04)
        let speed = power * (kind === 'ring' ? 1 : Math.cbrt(Math.random()))
        let vx = Math.cos(a) * speed
        let vy = Math.sin(a) * speed
        if (kind === 'ring') {
          // A ring seen at an angle: squash one axis and turn it.
          const ox = vx
          const oy = vy * 0.35
          vx = ox * Math.cos(tilt) - oy * Math.sin(tilt)
          vy = ox * Math.sin(tilt) + oy * Math.cos(tilt)
          speed = 1
        }
        const willow = kind === 'willow'
        sparks.push({
          x, y, vx, vy,
          life: 0,
          max: willow ? rand(110, 150) : rand(60, 95),
          c: willow ? pick(GOLD) : i % 5 === 0 ? second : colour,
          size: willow ? rand(1.6, 2.4) : rand(1.8, 3),
          drag: willow ? 0.965 : 0.975,
          g: willow ? 0.035 : 0.045,
          flicker: kind === 'chrysanthemum' || Math.random() < 0.15,
          crackle: kind === 'crossette',
          trail: willow || kind === 'chrysanthemum',
        })
      }
      // The flash of the break.
      sparks.push({ x, y, vx: 0, vy: 0, life: 0, max: 10, c: '#ffffff', size: 26, drag: 1, g: 0, flicker: false, crackle: false, trail: false })
    }

    function step(dt: number) {
      for (const r of rockets) {
        r.x += r.vx * dt
        r.y += r.vy * dt
        r.vy += 0.06 * dt
        if (sparks.length < budget() && Math.random() < 0.8) {
          sparks.push({ x: r.x + rand(-1, 1), y: r.y + 2, vx: rand(-0.3, 0.3), vy: rand(0.4, 1.2), life: 0, max: rand(14, 26), c: pick(GOLD), size: rand(1, 1.8), drag: 0.95, g: 0.02, flicker: true, crackle: false, trail: false })
        }
      }
      for (const r of rockets.filter((r) => r.vy >= -0.4 || r.y <= r.tx)) burst(r.x, r.y, r.burst, r.c)
      rockets = rockets.filter((r) => !(r.vy >= -0.4 || r.y <= r.tx))

      const born: Spark[] = []
      for (const s of sparks) {
        s.vx *= Math.pow(s.drag, dt)
        s.vy = s.vy * Math.pow(s.drag, dt) + s.g * dt
        s.x += s.vx * dt
        s.y += s.vy * dt
        s.life += dt
        if (s.crackle && s.life > s.max * 0.55 && !s.split) {
          s.split = true
          for (let k = 0; k < 4; k++) {
            const a = (k / 4) * Math.PI * 2 + rand(0, 1)
            born.push({ x: s.x, y: s.y, vx: Math.cos(a) * 1.4, vy: Math.sin(a) * 1.4, life: 0, max: rand(18, 28), c: '#ffffff', size: 1.4, drag: 0.94, g: 0.03, flicker: true, crackle: false, trail: false })
          }
          s.life = s.max
        }
        if (s.trail && Math.random() < 0.18 && sparks.length + born.length < budget()) {
          born.push({ x: s.x, y: s.y, vx: 0, vy: 0.2, life: 0, max: rand(10, 22), c: s.c, size: s.size * 0.6, drag: 0.9, g: 0.01, flicker: false, crackle: false, trail: false })
        }
      }
      sparks = sparks.filter((s) => s.life < s.max).concat(born)
    }

    function draw() {
      // Each frame dims the last one rather than wiping it: the trails are what reads as fire.
      ctx!.globalCompositeOperation = 'source-over'
      paintSky(0.22)
      ctx!.globalCompositeOperation = 'lighter'
      for (const r of rockets) ctx!.drawImage(sprite('#ffe7b0'), r.x - 5, r.y - 5, 10, 10)
      for (const s of sparks) {
        const t = s.life / s.max
        let a = t < 0.1 ? 1 : 1 - (t - 0.1) / 0.9
        if (s.flicker) a *= 0.55 + Math.random() * 0.45
        if (a <= 0) continue
        ctx!.globalAlpha = Math.min(1, a)
        const size = s.size * (s.size > 20 ? 1 - t : 3.2)
        ctx!.drawImage(sprite(s.c), s.x - size / 2, s.y - size / 2, size, size)
      }
      ctx!.globalAlpha = 1
    }

    function frame(now: number) {
      raf = 0
      if (!running) return
      const dt = Math.min(2.2, last ? (now - last) / 16.67 : 1)
      last = now
      if (first) {
        // Open the show with three at once, the biggest over the headline's right.
        first = false
        if (w < 700) {
          launch(w * 0.5, 110)
          launch(w * 0.2, 170)
          launch(w * 0.8, 150)
        } else {
          launch(w * 0.72, h * 0.26)
          launch(w * 0.88, h * 0.36)
          launch(w * 0.6, h * 0.18)
        }
        nextLaunch = now + 1400
      } else if (now > nextLaunch) {
        launch()
        if (Math.random() < 0.3) launch()
        nextLaunch = now + rand(650, 1500)
      }
      step(dt)
      draw()
      raf = requestAnimationFrame(frame)
    }

    function start() {
      if (running || still || !visible || document.hidden) return
      running = true
      last = 0
      raf = requestAnimationFrame(frame)
    }
    function stop() {
      running = false
      cancelAnimationFrame(raf)
      raf = 0
    }

    function stillFrame() {
      // Settle a few bursts off screen, then draw the moment just after they break.
      paintSky()
      const phone = w < 700
      burst(phone ? w * 0.5 : w * 0.72, phone ? 120 : h * 0.26, 'peony', BRAND[0])
      burst(phone ? w * 0.2 : w * 0.88, phone ? 170 : h * 0.36, 'chrysanthemum', BRAND[4])
      burst(phone ? w * 0.8 : w * 0.6, phone ? 150 : h * 0.18, 'willow', GOLD[0])
      for (let i = 0; i < 22; i++) step(1)
      ctx!.globalCompositeOperation = 'lighter'
      draw()
    }

    resize()
    if (still) stillFrame()

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) start()
      else stop()
    })
    observer.observe(canvas)
    const onVisibility = () => (document.hidden ? stop() : start())
    document.addEventListener('visibilitychange', onVisibility)
    const onResize = () => {
      resize()
      if (still) stillFrame()
    }
    window.addEventListener('resize', onResize)
    const host = canvas.parentElement
    const onPointer = (e: PointerEvent) => {
      if (still || (e.target as HTMLElement).closest('a, button')) return
      const box = canvas.getBoundingClientRect()
      launch(e.clientX - box.left, e.clientY - box.top)
    }
    host?.addEventListener('pointerdown', onPointer)
    start()

    return () => {
      stop()
      observer.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('resize', onResize)
      host?.removeEventListener('pointerdown', onPointer)
    }
  }, [])

  return <canvas ref={ref} aria-hidden="true" className={className} />
}
