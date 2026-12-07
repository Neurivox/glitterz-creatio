import { useEffect, useRef } from 'react'
import { gsap } from '../../lib/gsap'
import { useMotionMode } from '../../hooks/useMotionMode'

interface Props { to: number; decimals?: number; suffix?: string; className?: string }

const fmt = (n: number, d: number) => n.toLocaleString('en-IN', { minimumFractionDigits: d, maximumFractionDigits: d })

/** Renders the final value in HTML (SEO-safe); counts up from 0 on scroll via direct DOM writes. */
export function Counter({ to, decimals = 0, suffix = '', className }: Props) {
  const ref = useRef<HTMLSpanElement>(null)
  const off = useMotionMode() === 'none'
  useEffect(() => {
    const el = ref.current
    if (off || !el) return
    const o = { v: 0 }
    const ctx = gsap.context(() => {
      el.textContent = fmt(0, decimals) + suffix
      gsap.to(o, {
        v: to, duration: 2, ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 90%', once: true },
        onUpdate: () => { el.textContent = fmt(o.v, decimals) + suffix },
      })
    }, el)
    return () => { ctx.revert(); el.textContent = fmt(to, decimals) + suffix }
  }, [off, to, decimals, suffix])
  return <span ref={ref} className={className}>{fmt(to, decimals)}{suffix}</span>
}
