import { useEffect, useState } from 'react'
import { canHover, isNarrow, prefersReducedMotion } from '../lib/env'

export type MotionMode = 'full' | 'lite' | 'none'

export function getMotionMode(): MotionMode {
  if (prefersReducedMotion()) return 'none'
  if (!canHover() || isNarrow()) return 'lite'
  return 'full'
}

/** 'lite' during SSR/first paint, real value after mount (keeps hydration stable). */
export function useMotionMode(): MotionMode {
  const [mode, setMode] = useState<MotionMode>('lite')
  useEffect(() => {
    const update = () => setMode(getMotionMode())
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])
  return mode
}
