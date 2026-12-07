import { site } from '../content/site'
import { SectionHeading } from '../components/ui/SectionHeading'
import { SafeImage } from '../components/ui/SafeImage'
import { Reveal } from '../components/motion/Reveal'

export function InstagramStrip() {
  return (
    <section aria-labelledby="ig" className="bg-ivory px-6 py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow={`Follow ${site.instagram.handle}`} title="Fresh from the studio" />
        <ul className="mt-14 grid grid-cols-2 gap-3 md:grid-cols-6">
          {site.instagramGrid.map((src, i) => (
            <Reveal as="li" key={src} delay={i * 0.06}>
              <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="group block aspect-square overflow-hidden rounded-xl bg-blush">
                <SafeImage src={src} alt={`Glitterz Creatio creation ${i + 1} on Instagram (placeholder)`} width={400} height={400} className="h-full w-full transition-transform duration-700 group-hover:scale-110" sizes="(min-width:768px) 16vw, 45vw" />
              </a>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
