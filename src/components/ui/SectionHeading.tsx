import { Reveal } from '../motion/Reveal'
import { SplitText } from '../motion/SplitText'

export function SectionHeading({ eyebrow, title, dark = false, center = false }: { eyebrow: string; title: string; dark?: boolean; center?: boolean }) {
  return (
    <div className={center ? 'text-center' : ''}>
      <Reveal as="p" className="mb-4 text-xs font-medium uppercase tracking-[0.4em] text-gold">{eyebrow}</Reveal>
      <SplitText as="h2" text={title} className={`font-display text-5xl leading-[1.05] md:text-7xl ${dark ? 'text-ivory' : 'text-velvet'}`} />
    </div>
  )
}
