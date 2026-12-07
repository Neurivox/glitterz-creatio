import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'
afterEach(cleanup)
// jsdom lacks matchMedia/ResizeObserver; stub them (reduced-motion = true so animations are skipped).
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: (q: string) => ({ matches: q.includes('reduce'), media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {}, dispatchEvent: () => false, onchange: null }),
})
;(globalThis as any).ResizeObserver = class { observe() {} unobserve() {} disconnect() {} }
