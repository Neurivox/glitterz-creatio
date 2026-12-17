import { useEffect, useRef, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { site } from '../content/site'
import type { Occasion } from '../content/types'
import { gsap } from '../lib/gsap'
import { waLink } from '../lib/whatsapp'
import { useMotionMode } from '../hooks/useMotionMode'
import { SectionHeading } from '../components/ui/SectionHeading'
import { SafeImage } from '../components/ui/SafeImage'
import { Lightbox } from './Lightbox'

function Card({ o, onOpen }: { o: Occasion; onOpen: () => void }) {
  const has = o.photos.length > 0
  const inner = (
    <>
      {has ? (
        <SafeImage src={o.cover} alt={`${o.name} by Glitterz Creatio, Bengaluru`} width={800} height={1000} className="sweep absolute inset-0 h-full w-full transition-transform duration-[1200ms] group-hover:scale-110" sizes="(min-width:768px) 34vw, 78vw" />
      ) : (
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_30%,rgba(255,255,255,.7),transparent_70%),linear-gradient(160deg,#f2c9c9,#e9b9ae_55%,#c4807a)]">
          <span className="absolute left-1/2 top-[34%] -translate-x-1/2 text-7xl text-gold/70">&#10022;</span>
        </div>
      )}
      <div aria-hidden className={`absolute inset-0 bg-gradient-to-t ${has ? 'from-velvet/85 via-velvet/10' : 'from-velvet/70 via-transparent'} to-transparent`} />
      <div className="absolute inset-x-0 bottom-0 p-6 text-left text-ivory">
        <h3 className="font-display text-4xl">{o.name}</h3>
        <p className="mt-2 text-sm text-ivory/80">{o.blurb}</p>
        <p className="mt-3 text-xs uppercase tracking-[0.3em] text-gold-soft">{has ? `View ${o.photos.length} photos →` : 'Enquire on WhatsApp →'}</p>
      </div>
    </>
  )
  const cls = 'group relative block h-[62vh] w-[78vw] shrink-0 snap-center overflow-hidden rounded-[4px] bg-blush md:h-[68vh] md:w-[30vw]'
  return has ? (
    <button data-hot onClick={onOpen} className={cls} aria-label={`Open ${o.name} gallery`}>{inner}</button>
  ) : (
    <a data-hot href={waLink(o.name)} target="_blank" rel="noopener noreferrer" className={cls} aria-label={`Enquire about ${o.name} on WhatsApp`}>{inner}</a>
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
    <section id="work" className="bg-nude">
      <div ref={wrap} className={pinned ? 'flex h-screen flex-col justify-center overflow-hidden' : 'py-24'}>
        <div className="mx-auto w-full max-w-7xl px-6 pb-10">
          <SectionHeading eyebrow="Our work" title="Made for your big day" />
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
