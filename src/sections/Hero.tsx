import { site } from '../content/site'
import { waLink } from '../lib/whatsapp'
import { SparkleCanvas } from '../components/fx/SparkleCanvas'
import { GLLayer } from '../components/fx/GLLayer'
import { HeroSlides } from '../components/fx/HeroSlides'
import { SplitText } from '../components/motion/SplitText'
import { Button } from '../components/ui/Button'

export function Hero() {
  return (
    <section id="top" className="relative isolate flex min-h-[100svh] items-end overflow-hidden text-ivory">
      <HeroSlides panels={site.hero.panels} />
      <SparkleCanvas />
      <GLLayer />
      <div className="mx-auto w-full max-w-7xl px-6 pb-14 pt-36 md:pb-20">
        <p className="mb-6 text-xs font-medium uppercase tracking-[0.4em] text-ivory [text-shadow:0_1px_12px_rgba(0,0,0,.7)] md:tracking-[0.45em]">Trousseau packing &middot; Ring platters &middot; Garlands &middot; Resin art</p>
        <h1 className="font-display text-[3.6rem] leading-[0.95] [text-shadow:0_2px_30px_rgba(0,0,0,.65)] sm:text-7xl lg:text-[8rem]">
          <SplitText as="span" onLoad delay={2.1} text="Sparkle your" className="block" />
          <SplitText as="span" onLoad delay={2.35} text="memories" className="block" wordClassName="text-shine italic" />
          <span className="sr-only"> &ndash; Glitterz Creatio, trousseau packing and ring platters in HSR Layout, Bengaluru</span>
        </h1>
        <p className="mt-8 max-w-xl text-lg font-medium leading-relaxed text-ivory [text-shadow:0_1px_14px_rgba(0,0,0,.8)]">
          Handcrafted ring platters, trousseau packing, wedding garlands, umbrellas and resin art from our Bengaluru studio, made so beautiful that guests stop to take photos.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Button href={waLink()} external>Book your date</Button>
          <Button href="#work" variant="light">See our work</Button>
        </div>
        <p className="mt-8 text-sm font-medium text-gold-soft [text-shadow:0_1px_12px_rgba(0,0,0,.8)]">&#9733; 4.9 on Google &middot; 107 reviews &middot; 17K+ on Instagram</p>
      </div>
    </section>
  )
}
