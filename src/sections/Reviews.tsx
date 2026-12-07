import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { site } from '../content/site'
import { SectionHeading } from '../components/ui/SectionHeading'
import { Button } from '../components/ui/Button'

const GOOGLE = 'https://www.google.com/maps/search/?api=1&query=Glitterz+Creatio+HSR+Layout+Bengaluru'

export function Reviews() {
  // Placeholder quotes are dev-only; production shows only real reviews.
  const shown = site.reviews.filter((r) => !r.placeholder || import.meta.env.DEV)
  const outer = useRef<HTMLDivElement>(null)
  const inner = useRef<HTMLUListElement>(null)
  const [limit, setLimit] = useState(0)
  useEffect(() => {
    const calc = () => setLimit(Math.max(0, (inner.current?.scrollWidth ?? 0) - (outer.current?.clientWidth ?? 0)))
    calc(); window.addEventListener('resize', calc)
    return () => window.removeEventListener('resize', calc)
  }, [shown.length])
  return (
    <section id="reviews" className="overflow-hidden bg-blush/50 px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Loved by families" title="4.9 stars on Google" />
        <p className="mt-6 max-w-xl text-lg text-velvet/70">Rated 4.9 from 107 Google reviews and trusted by couples and families across Bengaluru.</p>
        {shown.length > 0 && (
          <div ref={outer} className="mt-14 overflow-hidden">
            <motion.ul ref={inner} drag="x" dragConstraints={{ left: -limit, right: 0 }} className="flex w-max cursor-grab gap-6 active:cursor-grabbing">
              {shown.map((r, i) => (
                <li key={i} className="w-[80vw] max-w-sm select-none rounded-3xl bg-ivory p-8 shadow-xl">
                  <p aria-label="5 out of 5 stars" className="text-gold">&#9733;&#9733;&#9733;&#9733;&#9733;</p>
                  <blockquote className="mt-4 font-display text-2xl leading-snug">&ldquo;{r.text}&rdquo;</blockquote>
                  <p className="mt-6 text-xs uppercase tracking-[0.25em] text-velvet/60">{r.name} &middot; {r.occasion}{r.placeholder ? ' · PLACEHOLDER' : ''}</p>
                </li>
              ))}
            </motion.ul>
          </div>
        )}
        <div className="mt-12">
          <Button href={GOOGLE} external>Read our Google reviews</Button>
        </div>
      </div>
    </section>
  )
}
