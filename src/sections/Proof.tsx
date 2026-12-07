import { site } from '../content/site'
import { Counter } from '../components/motion/Counter'
import { Reveal } from '../components/motion/Reveal'

export function Proof() {
  return (
    <section aria-label="Glitterz Creatio in numbers" className="bg-ivory px-6 py-24">
      <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-4">
        {site.stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.1} className="text-center">
            <dd className="text-gold-gradient font-display text-6xl md:text-7xl">
              <Counter to={s.value} decimals={s.decimals} suffix={s.suffix} />
            </dd>
            <dt className="mt-2 text-xs uppercase tracking-[0.3em] text-velvet/60">{s.label}</dt>
          </Reveal>
        ))}
      </dl>
    </section>
  )
}
