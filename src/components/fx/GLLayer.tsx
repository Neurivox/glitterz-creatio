import { Component, lazy, Suspense, type ReactNode } from 'react'
import { hasWebGL } from '../../lib/env'
import { useMotionMode } from '../../hooks/useMotionMode'

const HeroGL = lazy(() => import('./HeroGL'))

class Boundary extends Component<{ children: ReactNode }, { bad: boolean }> {
  state = { bad: false }
  static getDerivedStateFromError() { return { bad: true } }
  render() { return this.state.bad ? null : this.props.children }
}

/** Mounts WebGL only on desktop + WebGL + full motion; any failure renders nothing (2D layer remains). */
export function GLLayer() {
  const full = useMotionMode() === 'full'
  if (!full || !hasWebGL()) return null
  return (
    <Boundary>
      <Suspense fallback={null}>
        <HeroGL />
      </Suspense>
    </Boundary>
  )
}
