import { site } from '../content/site'
import { waLink } from '../lib/whatsapp'

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 flex items-center justify-between bg-velvet/60 px-5 py-4 text-ivory backdrop-blur-md md:px-10">
      <a href="#top" className="font-display text-3xl md:text-4xl">Glitterz Creatio</a>
      <nav aria-label="Primary" className="flex items-center gap-6 text-xs uppercase tracking-[0.25em]">
        <a href="#work" className="hidden md:inline">Work</a>
        <a href="#pieces" className="hidden md:inline">Pieces</a>
        <a href="#process" className="hidden md:inline">Process</a>
        <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" aria-label="Glitterz Creatio on Instagram" className="grid h-9 w-9 place-items-center">
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" /></svg>
        </a>
        <a href={waLink()} target="_blank" rel="noopener noreferrer" className="rounded-full border border-current px-4 py-2">Book</a>
      </nav>
    </header>
  )
}
