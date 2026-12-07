import { useEffect, useRef } from 'react'
import { site } from '../content/site'
import { gsap } from '../lib/gsap'
import { useMotionMode } from '../hooks/useMotionMode'
import { Reveal } from '../components/motion/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'

export function Process() {
  const list = useRef<HTMLOListElement>(null)
  const line = useRef<HTMLDivElement>(null)
  const off = useMotionMode() === 'none'
  useEffect(() => {
    if (off || !list.current || !line.current) return
    const ctx = gsap.context(() => {
      gsap.fromTo(line.current, { scaleY: 0 }, { scaleY: 1, transformOrigin: 'top', ease: 'none', scrollTrigger: { trigger: list.current, start: 'top 70%', end: 'bottom 70%', scrub: true } })
    }, list)
    return () => ctx.revert()
  }, [off])
  return (
    <section id="process" className="bg-velvet px-6 py-28 text-ivory">
      <div className="mx-auto max-w-4xl">
        <SectionHeading dark eyebrow="How we work" title="From idea to doorstep" />
        <ol ref={list} className="relative mt-20 space-y-16 pl-12 md:pl-20">
          <div aria-hidden className="absolute bottom-0 left-4 top-0 w-px bg-gold/20 md:left-8">
            <div ref={line} className="h-full w-full bg-gold-gradient" />
          </div>
          {site.steps.map((s, i) => (
            <Reveal as="li" key={s.title} className="relative">
              <span aria-hidden className="absolute -left-[3.15rem] top-2 grid h-7 w-7 place-items-center rounded-full bg-velvet text-gold ring-1 ring-gold md:-left-[4.9rem] md:h-9 md:w-9">&#10022;</span>
              <p className="text-xs uppercase tracking-[0.4em] text-gold">Step {i + 1}</p>
              <h3 className="mt-1 font-display text-4xl md:text-5xl">{s.title}</h3>
              <p className="mt-3 max-w-lg text-lg text-ivory/70">{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
