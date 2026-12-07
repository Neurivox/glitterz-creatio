const w = typeof window !== 'undefined' && typeof window.matchMedia === 'function'
export const prefersReducedMotion = () => w && window.matchMedia('(prefers-reduced-motion: reduce)').matches
export const canHover = () => w && window.matchMedia('(hover: hover) and (pointer: fine)').matches
export const isNarrow = () => w && window.innerWidth < 768
export function hasWebGL(): boolean {
  if (!w) return false
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}
