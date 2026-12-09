import { useEffect, useRef, type ElementType } from 'react'
import { gsap } from '../../lib/gsap'
import { useMotionMode } from '../../hooks/useMotionMode'

interface Props { text: string; as?: ElementType; className?: string; delay?: number; stagger?: number; onLoad?: boolean; wordClassName?: string }

/** Word-by-word masked rise. Words stay in the DOM as plain text (SEO + a11y safe). */
export function SplitText({ text, as: Tag = 'span', className, delay = 0, stagger = 0.07, onLoad = false, wordClassName = '' }: Props) {
  const ref = useRef<HTMLElement>(null)
  const off = useMotionMode() === 'none'
  useEffect(() => {
    const el = ref.current
    if (off || !el) return
    const ctx = gsap.context(() => {
      gsap.from(el.querySelectorAll('[data-w]'), {
        yPercent: 115, rotate: 4, duration: 1.1, ease: 'power4.out', stagger, delay,
        scrollTrigger: onLoad ? undefined : { trigger: el, start: 'top 88%', once: true },
      })
    }, el)
    return () => ctx.revert()
  }, [off, delay, stagger, onLoad])
  return (
    <Tag ref={ref} className={className}>
      {text.split(' ').map((w, i) => (
        <span key={i} className="-mb-[0.2em] inline-block overflow-hidden pb-[0.25em] pr-[0.06em] align-bottom">
          <span data-w className={`inline-block will-change-transform ${wordClassName}`}>
            {w}&nbsp;
          </span>
        </span>
      ))}
    </Tag>
  )
}
