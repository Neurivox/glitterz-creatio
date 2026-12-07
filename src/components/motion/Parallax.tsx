import { useEffect, useRef, type ReactNode } from 'react'
import { gsap } from '../../lib/gsap'
import { useMotionMode } from '../../hooks/useMotionMode'

/** Scroll-scrubbed vertical drift. Put an oversized child inside an overflow-hidden parent. */
export function Parallax({ children, speed = 12, className }: { children: ReactNode; speed?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const off = useMotionMode() === 'none'
  useEffect(() => {
    const el = ref.current
    if (off || !el) return
    const ctx = gsap.context(() => {
      gsap.fromTo(el, { yPercent: -speed }, { yPercent: speed, ease: 'none', scrollTrigger: { trigger: el, scrub: true, start: 'top bottom', end: 'bottom top' } })
    }, el)
    return () => ctx.revert()
  }, [off, speed])
  return <div ref={ref} className={className}>{children}</div>
}
