import type { ReactNode } from 'react'
import { Magnetic } from '../motion/Magnetic'

interface Props { href: string; variant?: 'gold' | 'ghost'; children: ReactNode; external?: boolean; className?: string }

export function Button({ href, variant = 'gold', children, external, className = '' }: Props) {
  const base = 'sweep inline-flex items-center gap-2 rounded-full px-8 py-4 text-sm font-medium uppercase tracking-[0.18em] transition-transform duration-300 hover:scale-[1.03]'
  const look = variant === 'gold' ? 'bg-gold-gradient text-velvet shadow-[0_8px_40px_-8px_rgba(201,162,75,.7)]' : 'border border-velvet/40 text-velvet hover:bg-velvet/5'
  return (
    <Magnetic>
      <a href={href} className={`${base} ${look} ${className}`} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
        {children}
      </a>
    </Magnetic>
  )
}
