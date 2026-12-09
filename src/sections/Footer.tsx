import { site } from '../content/site'

export function Footer() {
  return (
    <footer className="bg-sage px-6 pb-10 pt-4 text-center text-velvet/70">
      <div className="mx-auto max-w-4xl border-t border-velvet/15 pt-10">
        <p className="text-gold-gradient font-display text-4xl">{site.brand.name}</p>
        <p className="mt-2 text-sm italic">{site.brand.tagline}</p>
        <nav aria-label="Footer" className="mt-6 flex justify-center gap-6 text-sm">
          <a href="#work">Work</a><a href="#pieces">Pieces</a><a href="#process">Process</a><a href="#book">Book</a>
          <a href={site.instagram.url} target="_blank" rel="noopener noreferrer">Instagram</a>
        </nav>
        <p className="mt-8 text-xs">&copy; {new Date().getFullYear()} {site.brand.name}, {site.contact.locality}. All rights reserved.</p>
      </div>
    </footer>
  )
}
