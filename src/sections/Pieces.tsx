import { site } from '../content/site'
import { waLink } from '../lib/whatsapp'
import { Parallax } from '../components/motion/Parallax'
import { Reveal } from '../components/motion/Reveal'
import { SplitText } from '../components/motion/SplitText'
import { SectionHeading } from '../components/ui/SectionHeading'
import { SafeImage } from '../components/ui/SafeImage'

export function Pieces() {
  return (
    <section id="pieces" className="bg-ivory px-6 py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="Signature pieces" title="Details you will remember" />
        <div className="mt-20 space-y-28">
          {site.pieces.map((p, i) => (
            <article key={p.id} className={`grid items-center gap-10 md:grid-cols-2 md:gap-20 ${i % 2 ? 'md:[&>*:first-child]:order-2' : ''}`}>
              <Reveal mask className="relative aspect-[4/5] overflow-hidden rounded-[4px] bg-blush">
                <Parallax speed={8} className="absolute inset-x-0 -top-[10%] h-[120%]">
                  <SafeImage src={p.image} alt={p.alt} width={1100} height={1375} className="h-full w-full" sizes="(min-width:768px) 40vw, 90vw" />
                </Parallax>
              </Reveal>
              <div>
                <Reveal as="p" className="font-display text-7xl text-gold/50">{String(i + 1).padStart(2, '0')}</Reveal>
                <SplitText as="h3" text={p.title} className="mt-2 font-display text-4xl md:text-6xl" />
                <Reveal as="p" delay={0.15} className="mt-6 max-w-md text-lg leading-relaxed text-velvet/70">{p.text}</Reveal>
                <Reveal delay={0.25} className="mt-8">
                  <a href={waLink(p.title)} target="_blank" rel="noopener noreferrer" className="border-b border-gold pb-1 text-sm font-medium uppercase tracking-[0.25em] text-rose">Enquire on WhatsApp &rarr;</a>
                </Reveal>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
