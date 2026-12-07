import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import type { Occasion } from '../content/types'
import { waLink } from '../lib/whatsapp'

interface Props { occasion: Occasion; startIndex?: number; onClose: () => void }

export function Lightbox({ occasion, startIndex = 0, onClose }: Props) {
  const [i, setI] = useState(startIndex)
  const root = useRef<HTMLDivElement>(null)
  const n = occasion.photos.length
  const go = (d: number) => setI((v) => (v + d + n) % n)

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    root.current?.querySelector<HTMLElement>('button')?.focus()
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowRight') setI((v) => (v + 1) % n)
      else if (e.key === 'ArrowLeft') setI((v) => (v - 1 + n) % n)
      else if (e.key === 'Tab' && root.current) {
        const f = [...root.current.querySelectorAll<HTMLElement>('button,a[href]')]
        const first = f[0], last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    window.addEventListener('keydown', key)
    return () => { window.removeEventListener('keydown', key); document.body.style.overflow = overflow; prev?.focus() }
  }, [n, onClose])

  return (
    <motion.div
      ref={root} role="dialog" aria-modal="true" aria-label={`${occasion.name} gallery`} data-lenis-prevent
      className="fixed inset-0 z-[110] flex flex-col bg-velvet/95 backdrop-blur-md"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
    >
      <div className="flex items-center justify-between p-5 text-ivory">
        <p className="font-display text-3xl">{occasion.name} <span className="text-base text-gold-soft">{i + 1} / {n}</span></p>
        <button onClick={onClose} aria-label="Close gallery" className="grid h-11 w-11 place-items-center rounded-full border border-gold/60 text-xl text-gold-soft">&times;</button>
      </div>
      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4">
        <button onClick={() => go(-1)} aria-label="Previous photo" className="absolute left-3 z-10 grid h-11 w-11 place-items-center rounded-full bg-velvet/60 text-2xl text-gold-soft md:left-8">&lsaquo;</button>
        <motion.img
          key={i} src={occasion.photos[i]} alt={`${occasion.name} creation ${i + 1}${occasion.placeholder ? ' (placeholder)' : ''}`}
          className="max-h-full max-w-full rounded-lg object-contain shadow-2xl"
          drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={0.4}
          onDragEnd={(_, info) => { if (info.offset.x < -60) go(1); else if (info.offset.x > 60) go(-1) }}
          initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.35 }}
        />
        <button onClick={() => go(1)} aria-label="Next photo" className="absolute right-3 z-10 grid h-11 w-11 place-items-center rounded-full bg-velvet/60 text-2xl text-gold-soft md:right-8">&rsaquo;</button>
      </div>
      <div className="p-5 text-center">
        <a href={waLink(occasion.name)} target="_blank" rel="noopener noreferrer" className="bg-gold-gradient inline-block rounded-full px-8 py-3 text-sm font-medium uppercase tracking-[0.18em] text-velvet">
          Enquire about this
        </a>
      </div>
    </motion.div>
  )
}
