import { site } from '../content/site'
import { Marquee } from '../components/motion/Marquee'

export function MarqueeBand() {
  return (
    <div className="border-y border-gold/30 bg-sage/60 py-8" role="presentation">
      <Marquee items={site.occasions.map((o) => o.name)} speed={45} itemClassName="font-display text-5xl italic outline-text md:text-7xl" />
    </div>
  )
}
