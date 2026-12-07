import { useState } from 'react'

interface Props { src: string; alt: string; className?: string; eager?: boolean; width?: number; height?: number; sizes?: string }

/** Lazy image with fade-in (CSS) and a blush fallback when it fails. Always give it a sized parent or width/height. */
export function SafeImage({ src, alt, className = '', eager = false, width, height, sizes }: Props) {
  const [failed, setFailed] = useState(false)
  if (failed) return <div role="img" aria-label={alt} className={`bg-blush ${className}`} />
  return (
    <img
      src={src} alt={alt} width={width} height={height} sizes={sizes}
      loading={eager ? 'eager' : 'lazy'} decoding="async" fetchPriority={eager ? 'high' : 'auto'}
      onError={() => setFailed(true)}
      className={`bg-blush object-cover [animation:fadein_.9s_ease_both] ${className}`}
    />
  )
}
