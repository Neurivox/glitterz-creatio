import { waLink } from '../lib/whatsapp'

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 flex items-center justify-between bg-ivory/60 px-5 py-4 text-velvet backdrop-blur-md md:px-10">
      <a href="#top" className="font-display text-2xl">Glitterz Creatio</a>
      <nav aria-label="Primary" className="flex items-center gap-6 text-xs uppercase tracking-[0.25em]">
        <a href="#work" className="hidden md:inline">Work</a>
        <a href="#pieces" className="hidden md:inline">Pieces</a>
        <a href="#process" className="hidden md:inline">Process</a>
        <a href={waLink()} target="_blank" rel="noopener noreferrer" className="rounded-full border border-current px-4 py-2">Book</a>
      </nav>
    </header>
  )
}
