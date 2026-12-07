import { useEffect, useRef } from 'react'
import { useMotionMode } from '../../hooks/useMotionMode'

interface P { x: number; y: number; r: number; vy: number; vx: number; tw: number; petal: boolean; rot: number }

/** 2D gold glitter + blush petals drifting down. Baseline hero effect on every device. */
export function SparkleCanvas({ density = 70 }: { density?: number }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const mode = useMotionMode()
  useEffect(() => {
    const c = ref.current
    const ctx = c?.getContext('2d')
    if (mode === 'none' || !c || !ctx) return
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let w = 0, h = 0, raf = 0
    const spawn = (initial: boolean): P => ({
      x: Math.random() * w, y: initial ? Math.random() * h : -12, r: 0.8 + Math.random() * 2.4,
      vy: 0.15 + Math.random() * 0.55, vx: (Math.random() - 0.5) * 0.35, tw: Math.random() * 6.28,
      petal: Math.random() < 0.16, rot: Math.random() * 6.28,
    })
    const resize = () => {
      w = c.clientWidth; h = c.clientHeight
      c.width = w * dpr; c.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    const ps = Array.from({ length: mode === 'lite' ? Math.round(density * 0.45) : density }, () => spawn(true))
    const star = (x: number, y: number, r: number) => {
      ctx.beginPath()
      ctx.moveTo(x, y - r * 3); ctx.quadraticCurveTo(x, y, x + r * 3, y)
      ctx.quadraticCurveTo(x, y, x, y + r * 3); ctx.quadraticCurveTo(x, y, x - r * 3, y)
      ctx.quadraticCurveTo(x, y, x, y - r * 3); ctx.fill()
    }
    const loop = () => {
      ctx.clearRect(0, 0, w, h)
      for (const p of ps) {
        p.y += p.vy; p.x += p.vx + Math.sin(p.y / 60 + p.tw) * 0.2; p.tw += 0.05; p.rot += 0.02
        if (p.y > h + 12) Object.assign(p, spawn(false))
        if (p.petal) {
          ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot)
          ctx.fillStyle = 'rgba(243,217,214,.55)'
          ctx.beginPath(); ctx.ellipse(0, 0, p.r * 3, p.r * 1.6, 0, 0, 6.28); ctx.fill(); ctx.restore()
        } else {
          ctx.fillStyle = `rgba(232,211,154,${0.35 + 0.65 * Math.abs(Math.sin(p.tw))})`
          star(p.x, p.y, p.r * 0.7)
        }
      }
      raf = requestAnimationFrame(loop)
    }
    const onVis = () => { cancelAnimationFrame(raf); if (!document.hidden) loop() }
    const ro = new ResizeObserver(resize)
    ro.observe(c)
    document.addEventListener('visibilitychange', onVis)
    loop()
    return () => { cancelAnimationFrame(raf); ro.disconnect(); document.removeEventListener('visibilitychange', onVis) }
  }, [mode, density])
  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" />
}
