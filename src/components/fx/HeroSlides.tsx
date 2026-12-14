import { useEffect, useState } from 'react'
import { useMotionMode } from '../../hooks/useMotionMode'

interface Slide { src: string; alt: string }

function Panel({ slides, offset, className }: { slides: Slide[]; offset: number; className: string }) {
  const [{ i, prev }, setPos] = useState({ i: 0, prev: -1 })
  const off = useMotionMode() === 'none'
  useEffect(() => {
    if (off) return
    const next = () => setPos((p) => ({ i: (p.i + 1) % slides.length, prev: p.i }))
    let iv: ReturnType<typeof setInterval> | undefined
    const t = setTimeout(() => { next(); iv = setInterval(next, 5200) }, 2800 + offset)
    return () => { clearTimeout(t); if (iv) clearInterval(iv) }
  }, [off, offset, slides.length])
  return (
    <div className={`relative overflow-hidden bg-blush ${className}`}>
      {slides.map((s, k) => (
        <img
          key={s.src} src={s.src} alt={s.alt} width={1200} height={1800}
          loading={k === 0 ? 'eager' : 'lazy'} decoding="async" fetchPriority={k === 0 ? 'high' : 'auto'}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1600ms] ${k === i ? 'opacity-100' : 'opacity-0'}`}
          // Active and fading-out slides keep the same steady zoom (5.2s visible + 1.6s fade = 6.8s), so nothing ever snaps.
          style={off ? undefined : k === i || k === prev ? { animation: 'kenburns 6.8s linear forwards' } : { transform: 'scale(1.12)' }}
        />
      ))}
    </div>
  )
}

/** Full-screen photo background: 3 side-by-side panels on desktop, 1 on mobile. Crossfade plus slow zoom. */
export function HeroSlides({ panels }: { panels: Slide[][] }) {
  return (
    <div className="absolute inset-0 -z-10 grid grid-cols-1 gap-[3px] bg-ivory md:grid-cols-3">
      {panels.map((p, k) => (
        <Panel key={k} slides={p} offset={k * 1700} className={k === 0 ? '' : 'hidden md:block'} />
      ))}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(30,16,21,.92),rgba(30,16,21,.55)_55%,rgba(30,16,21,.5)),linear-gradient(to_right,rgba(30,16,21,.65),rgba(30,16,21,.25)_80%)]" />
    </div>
  )
}
