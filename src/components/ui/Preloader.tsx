/** Pure-CSS curtain: no JS, no hydration risk, content stays in the DOM beneath it. */
export function Preloader() {
  return (
    <div aria-hidden className="preloader">
      <div className="text-center">
        <p className="font-display text-5xl text-gold-gradient md:text-7xl">Glitterz Creatio</p>
        <p className="mt-3 text-xs uppercase tracking-[0.5em] text-gold-soft/80">sparkle your memories</p>
      </div>
    </div>
  )
}
