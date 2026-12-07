import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger } from '../../lib/gsap'
import { useMotionMode } from '../../hooks/useMotionMode'

/** Lenis smooth scroll synced to GSAP's ticker. No-op for reduced motion. */
export function SmoothScroll() {
  const mode = useMotionMode()
  useEffect(() => {
    if (mode === 'none') return
    const lenis = new Lenis({ lerp: mode === 'full' ? 0.09 : 0.14, smoothWheel: true, anchors: true })
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (t: number) => lenis.raf(t * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
    }
  }, [mode])
  return null
}
