import { useEffect, useRef } from 'react'
import { site } from '../content/site'
import { waLink } from '../lib/whatsapp'
import { gsap } from '../lib/gsap'
import { useMotionMode } from '../hooks/useMotionMode'
import { SparkleCanvas } from '../components/fx/SparkleCanvas'
import { GLLayer } from '../components/fx/GLLayer'
import { SplitText } from '../components/motion/SplitText'
import { Button } from '../components/ui/Button'
import { SafeImage } from '../components/ui/SafeImage'

export function Hero() {
  const frame = useRef<HTMLDivElement>(null)
  const full = useMotionMode() === 'full'
  useEffect(() => {
    const el = frame.current
    if (!full || !el) return
    const x = gsap.quickTo(el, 'x', { duration: 1.2, ease: 'power3' })
    const y = gsap.quickTo(el, 'y', { duration: 1.2, ease: 'power3' })
    const move = (e: MouseEvent) => { x((e.clientX / window.innerWidth - 0.5) * -34); y((e.clientY / window.innerHeight - 0.5) * -34) }
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [full])

  return (
    <section id="top" className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-[linear-gradient(135deg,#f4c2c2_0%,#f8dcd0_45%,#d1e3b8_100%)] text-velvet">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(60%_70%_at_75%_40%,rgba(255,255,255,.6),transparent_70%),radial-gradient(40%_50%_at_10%_90%,rgba(209,227,184,.8),transparent_70%)]" />
      <SparkleCanvas />
      <GLLayer />
      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-6 pb-16 pt-32 md:grid-cols-[1.1fr_.9fr] md:pt-32">
        <div>
          <p className="mb-6 text-xs uppercase tracking-[0.45em] text-rose">Trousseau packing &middot; Ring platters &middot; Garlands &middot; Resin art</p>
          <h1 className="font-display text-[3.6rem] leading-[0.95] sm:text-7xl lg:text-[6.5rem] xl:text-[7rem]">
            <SplitText as="span" onLoad delay={2.1} text="Sparkle your" className="block" />
            <SplitText as="span" onLoad delay={2.35} text="memories" className="block" wordClassName="text-gold-gradient italic" />
            <span className="sr-only"> &ndash; Glitterz Creatio, trousseau packing and engagement ring platters in HSR Layout, Bengaluru</span>
          </h1>
          <p className="mt-8 max-w-lg text-lg leading-relaxed text-velvet/75">
            Handcrafted ring platters, trousseau packing, wedding garlands, umbrellas and resin art from our Bengaluru studio, made so beautiful that guests stop to take photos.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button href={waLink()} external>Book your date</Button>
            <Button href="#work" variant="ghost">See our work</Button>
          </div>
          <p className="mt-8 text-sm text-rose">&#9733; 4.9 on Google &middot; 107 reviews &middot; 17K+ on Instagram</p>
        </div>
        <div ref={frame} className="relative mx-auto w-full max-w-md">
          <div aria-hidden className="absolute -inset-6 rounded-t-full border border-gold/40" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-full shadow-[0_40px_120px_-20px_rgba(142,27,46,.35)] [animation:float_7s_ease-in-out_infinite]">
            <SafeImage src={site.hero.image} alt={site.hero.alt} eager width={900} height={1125} className="h-full w-full" sizes="(min-width:768px) 28rem, 90vw" />
            <div aria-hidden className="sweep absolute inset-0 after:[animation:sweepauto_5s_ease-in-out_infinite_3s]" />
          </div>
        </div>
      </div>
    </section>
  )
}
