import { useState } from 'react'
import { site } from '../content/site'
import { waLink } from '../lib/whatsapp'
import { Reveal } from '../components/motion/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { Button } from '../components/ui/Button'
import { SparkleCanvas } from '../components/fx/SparkleCanvas'

export function Book() {
  const [pick, setPick] = useState<string | undefined>()
  const c = site.contact
  const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Glitterz Creatio ' + c.address)}`
  return (
    <section id="book" className="relative isolate overflow-hidden bg-blush px-6 py-32 text-velvet">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(50%_60%_at_50%_0%,rgba(255,255,255,.65),transparent_70%)]" />
      <SparkleCanvas density={40} />
      <div className="mx-auto max-w-4xl text-center">
        <SectionHeading center eyebrow="Let's create together" title="Book your date" />
        <Reveal as="p" className="mx-auto mt-6 max-w-xl text-lg text-velvet/70">Tell us the occasion and the date. We will reply on WhatsApp with design ideas and a custom quote.</Reveal>
        <Reveal className="mt-10 flex flex-wrap justify-center gap-3">
          {site.occasions.map((o) => (
            <button key={o.id} onClick={() => setPick(pick === o.name ? undefined : o.name)} aria-pressed={pick === o.name}
              className={`rounded-full border px-5 py-2 text-sm transition ${pick === o.name ? 'border-gold bg-gold text-velvet' : 'border-velvet/30 bg-ivory/40 text-velvet hover:border-gold'}`}>
              {o.name}
            </button>
          ))}
        </Reveal>
        <Reveal className="mt-10"><Button href={waLink(pick)} external>{pick ? `Enquire about ${pick}` : 'Chat on WhatsApp'}</Button></Reveal>
        <address className="mt-16 grid gap-8 text-left not-italic md:grid-cols-3">
          <div><p className="text-xs uppercase tracking-[0.3em] text-gold">Call</p><a href="tel:+919902011137" className="mt-2 block font-display text-2xl">{c.phone}</a><p className="mt-1 text-sm text-velvet/60">{c.hours}</p><a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block border-b border-rose text-sm text-rose">Instagram {site.instagram.handle} &rarr;</a></div>
          <div className="md:col-span-2"><p className="text-xs uppercase tracking-[0.3em] text-gold">Studio</p><p className="mt-2 text-velvet/85">{c.address}</p><a href={maps} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block border-b border-rose text-sm text-rose">Open in Google Maps &rarr;</a></div>
        </address>
      </div>
    </section>
  )
}
