import { useEffect, useRef, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { site } from '../content/site'
import type { Occasion } from '../content/types'
import { gsap } from '../lib/gsap'
import { useMotionMode } from '../hooks/useMotionMode'
import { SectionHeading } from '../components/ui/SectionHeading'
import { SafeImage } from '../components/ui/SafeImage'
import { Lightbox } from './Lightbox'

function Card({ o, onOpen }: { o: Occasion; onOpen: () => void }) {
  const has = o.photos.length > 0
  const inner = (
    <>
      <SafeImage src={o.cover} alt={`${o.name} packing and décor by Glitterz Creatio${o.placeholder ? ' (placeholder)' : ''}`} width={800} height={1000} className="sweep absolute inset-0 h-full w-full transition-transform duration-[1200ms] group-hover:scale-110" sizes="(min-width:768px) 34vw, 78vw" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-velvet/85 via-velvet/10 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-6 text-left text-ivory">
        <h3 className="font-display text-4xl">{o.name}</h3>
        <p className="mt-2 text-sm text-ivory/80">{o.blurb}</p>
        {has && <p className="mt-3 text-xs uppercase tracking-[0.3em] text-gold-soft">View {o.photos.length} photos &rarr;</p>}
      </div>
    </>
  )
  const cls = 'group relative block h-[62vh] w-[78vw] shrink-0 snap-center overflow-hidden rounded-t-[8rem] bg-blush md:h-[68vh] md:w-[30vw]'
  return has ? (
    <button data-hot onClick={onOpen} className={cls} aria-label={`Open ${o.name} gallery`}>{inner}</button>
  ) : (
    <div className={cls}>{inner}</div>
  )
}

export function Occasions() {
  const pinned = useMotionMode() === 'full'
  const [open, setOpen] = useState<Occasion | null>(null)
  const wrap = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!pinned || !wrap.current || !track.current) return
    const ctx = gsap.context(() => {
      const dist = () => Math.max(0, track.current!.scrollWidth - window.innerWidth + 96)
      gsap.to(track.current, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: wrap.current, pin: true, scrub: 0.6, start: 'top top', end: () => '+=' + dist(), invalidateOnRefresh: true } })
    }, wrap)
    return () => ctx.revert()
  }, [pinned])

  return (
    <section id="work" className="bg-blush/40">
      <div ref={wrap} className={pinned ? 'flex h-screen flex-col justify-center overflow-hidden' : 'py-24'}>
        <div className="mx-auto w-full max-w-7xl px-6 pb-10">
          <SectionHeading eyebrow="Our work, by occasion" title="Made for your big day" />
        </div>
        <div className={pinned ? 'pl-6 md:pl-12' : 'overflow-x-auto px-6 pb-4 [scrollbar-width:none]'}>
          <div ref={track} className={`flex gap-6 ${pinned ? 'w-max pr-24' : 'snap-x snap-mandatory'}`}>
            {site.occasions.map((o) => (
              <Card key={o.id} o={o} onOpen={() => setOpen(o)} />
            ))}
          </div>
        </div>
      </div>
      <AnimatePresence>{open && <Lightbox occasion={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </section>
  )
}
