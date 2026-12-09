import { useEffect, useRef } from 'react'
import { useMotionMode } from '../../hooks/useMotionMode'

interface P { x: number; y: number; vx: number; vy: number; life: number; max: number; r: number; rot: number; blush: boolean; ambient: boolean }

const MAX = 160

/**
 * Page-wide sparkle layer (fixed canvas, never blocks clicks).
 * Ambient twinkles everywhere + reacts to mouse move, touch drag, taps/clicks and scrolling, on desktop and mobile.
 */
export function GlobalSparkles() {
  const ref = useRef<HTMLCanvasElement>(null)
  const mode = useMotionMode()

  useEffect(() => {
    const c = ref.current
    const ctx = c?.getContext('2d')
    if (mode === 'none' || !c || !ctx) return
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const ambientCount = mode === 'lite' ? 16 : 30
    let w = 0, h = 0, raf = 0, lastEmit = 0, lastY = window.scrollY
    const ps: P[] = []

    const resize = () => {
      w = window.innerWidth; h = window.innerHeight
      c.width = w * dpr; c.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    const ambient = (): P => ({
      x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - 0.5) * 0.15, vy: -0.05 - Math.random() * 0.2,
      life: Math.random() * 200, max: 160 + Math.random() * 200, r: 0.8 + Math.random() * 1.6, rot: 0, blush: false, ambient: true,
    })
    const emit = (x: number, y: number, n = 1, speed = 1.2, burst = false) => {
      for (let k = 0; k < n && ps.length < MAX; k++) {
        const a = burst ? (k / n) * 6.283 + Math.random() * 0.4 : Math.random() * 6.283
        const s = burst ? speed * (0.6 + Math.random() * 1.1) : Math.random() * speed
        ps.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - (burst ? 0.4 : 0.1), life: 0, max: 40 + Math.random() * 40, r: 1.2 + Math.random() * 2.2, rot: Math.random() * 6.283, blush: Math.random() < 0.2, ambient: false })
      }
    }
    for (let i = 0; i < ambientCount; i++) ps.push(ambient())

    const star = (x: number, y: number, r: number) => {
      ctx.beginPath()
      ctx.moveTo(x, y - r * 3); ctx.quadraticCurveTo(x, y, x + r * 3, y)
      ctx.quadraticCurveTo(x, y, x, y + r * 3); ctx.quadraticCurveTo(x, y, x - r * 3, y)
      ctx.quadraticCurveTo(x, y, x, y - r * 3); ctx.fill()
    }
    const loop = () => {
      ctx.clearRect(0, 0, w, h)
      for (let i = ps.length - 1; i >= 0; i--) {
        const p = ps[i]
        p.life++; p.x += p.vx; p.y += p.vy
        if (!p.ambient) { p.vy += 0.03; p.vx *= 0.985; p.rot += 0.08 }
        const t = p.life / p.max
        if (t >= 1) {
          if (p.ambient) Object.assign(p, ambient(), { life: 0 })
          else ps.splice(i, 1)
          continue
        }
        const a = p.ambient ? Math.sin(t * Math.PI) * 0.75 : 1 - t
        ctx.fillStyle = p.blush ? `rgba(255,214,214,${a})` : `rgba(240,214,140,${a})`
        ctx.shadowColor = 'rgba(232,200,110,.9)'; ctx.shadowBlur = p.ambient ? 6 : 10
        star(p.x, p.y, p.r * (p.ambient ? 0.9 : 1 - t * 0.5))
      }
      raf = requestAnimationFrame(loop)
    }

    const throttled = (x: number, y: number, n = 1) => {
      const now = performance.now()
      if (now - lastEmit < 45) return
      lastEmit = now
      emit(x, y, n, 1)
    }
    const onMove = (e: PointerEvent) => throttled(e.clientX, e.clientY)
    const onDown = (e: PointerEvent) => emit(e.clientX, e.clientY, mode === 'lite' ? 12 : 18, 2.4, true)
    const onTouch = (e: TouchEvent) => { const t = e.touches[0]; if (t) throttled(t.clientX, t.clientY, 2) }
    const onScroll = () => {
      const d = Math.abs(window.scrollY - lastY); lastY = window.scrollY
      const n = Math.min(3, Math.floor(d / 40))
      for (let k = 0; k < n; k++) emit(Math.random() * w, Math.random() * h, 1, 0.6)
    }
    const onVis = () => { cancelAnimationFrame(raf); if (!document.hidden) loop() }

    resize(); loop()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown, { passive: true })
    window.addEventListener('touchmove', onTouch, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    document.addEventListener('visibilitychange', onVis)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('touchmove', onTouch)
      window.removeEventListener('scroll', onScroll)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [mode])

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-[80] h-full w-full" />
}
