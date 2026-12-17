import type { ReactNode } from 'react'
import { Magnetic } from '../motion/Magnetic'

interface Props { href: string; variant?: 'gold' | 'ghost' | 'light'; children: ReactNode; external?: boolean; className?: string }

const looks = {
  gold: 'bg-gold-gradient text-velvet shadow-[0_8px_40px_-8px_rgba(196,128,122,.6)]',
  ghost: 'border border-velvet/40 text-velvet hover:bg-velvet/5',
  light: 'border border-ivory/70 text-ivory backdrop-blur-sm hover:bg-ivory/15',
}

export function Button({ href, variant = 'gold', children, external, className = '' }: Props) {
  const base = 'sweep inline-flex items-center gap-2 rounded-full px-8 py-4 text-sm font-medium uppercase tracking-[0.18em] transition-transform duration-300 hover:scale-[1.03]'
  return (
    <Magnetic>
      <a href={href} className={`${base} ${looks[variant]} ${className}`} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
        {children}
      </a>
    </Magnetic>
  )
}
