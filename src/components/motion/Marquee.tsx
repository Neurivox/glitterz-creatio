interface Props { items: string[]; speed?: number; reverse?: boolean; className?: string; itemClassName?: string }

/** Infinite CSS marquee. Duplicate track is aria-hidden. */
export function Marquee({ items, speed = 40, reverse = false, className = '', itemClassName = '' }: Props) {
  const track = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((t) => (
        <li key={t} className={`flex items-center whitespace-nowrap px-6 ${itemClassName}`}>
          {t}
          <span className="ml-12 text-gold" aria-hidden>✦</span>
        </li>
      ))}
    </ul>
  )
  return (
    <div className={`overflow-hidden ${className}`}>
      <div
        className="flex w-max"
        style={{ animation: `marquee ${speed}s linear infinite ${reverse ? 'reverse' : ''}` }}
      >
        {track(false)}
        {track(true)}
      </div>
    </div>
  )
}
