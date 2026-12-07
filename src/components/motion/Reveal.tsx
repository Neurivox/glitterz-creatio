import { useEffect, useRef, type ElementType, type ReactNode } from 'react'
import { gsap } from '../../lib/gsap'
import { useMotionMode } from '../../hooks/useMotionMode'

interface Props {
  children: ReactNode
  as?: ElementType
  className?: string
  delay?: number
  y?: number
  mask?: boolean
}

/** Scroll reveal. Hidden state is applied in an effect only, so SSR HTML stays fully visible for crawlers. */
export function Reveal({ children, as: Tag = 'div', className, delay = 0, y = 40, mask = false }: Props) {
  const ref = useRef<HTMLElement>(null)
  const off = useMotionMode() === 'none'
  useEffect(() => {
    const el = ref.current
    if (off || !el) return
    const ctx = gsap.context(() => {
      const scrollTrigger = { trigger: el, start: 'top 88%', once: true }
      gsap.from(
        el,
        mask
          ? { clipPath: 'inset(100% 0% 0% 0%)', scale: 1.08, duration: 1.3, ease: 'power4.out', delay, scrollTrigger }
          : { y, opacity: 0, duration: 1, ease: 'power3.out', delay, scrollTrigger },
      )
    }, el)
    return () => ctx.revert()
  }, [off, delay, y, mask])
  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  )
}
