import { useEffect, useRef } from 'react'
import { gsap } from '../../lib/gsap'
import { useMotionMode } from '../../hooks/useMotionMode'

/** Gold ring + sparkle trail. Desktop (fine pointer, full motion) only. */
export function Cursor() {
  const ring = useRef<HTMLDivElement>(null)
  const full = useMotionMode() === 'full'
  useEffect(() => {
    if (!full || !ring.current) return
    const el = ring.current
    const x = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3' })
    const y = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3' })
    let last = 0
    const move = (e: MouseEvent) => {
      x(e.clientX); y(e.clientY)
      const now = performance.now()
      if (now - last < 55) return
      last = now
      const s = document.createElement('span')
      s.textContent = '✦'
      s.setAttribute('aria-hidden', 'true')
      s.style.cssText = `position:fixed;left:${e.clientX}px;top:${e.clientY}px;z-index:95;pointer-events:none;color:#e8d39a;font-size:${8 + Math.random() * 10}px`
      document.body.appendChild(s)
      gsap.to(s, { y: 24 + Math.random() * 20, x: (Math.random() - 0.5) * 30, opacity: 0, rotate: 90, duration: 0.9, ease: 'power1.out', onComplete: () => s.remove() })
    }
    const over = (e: MouseEvent) => {
      const hot = (e.target as HTMLElement).closest('a,button,[data-hot]')
      gsap.to(el, { scale: hot ? 1.8 : 1, duration: 0.3 })
    }
    window.addEventListener('mousemove', move)
    window.addEventListener('mouseover', over)
    return () => { window.removeEventListener('mousemove', move); window.removeEventListener('mouseover', over) }
  }, [full])
  if (!full) return null
  return <div ref={ring} aria-hidden className="pointer-events-none fixed left-0 top-0 z-[95] -ml-4 -mt-4 h-8 w-8 rounded-full border border-gold mix-blend-difference" />
}
