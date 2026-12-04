import { useEffect, useRef, useState, type CSSProperties } from 'react'
import PotIcon from './PotIcon'
import SampleChip, { type ChipPosition } from './SampleChip'

type Props = {
  src: string
  alt: string
  /** Shown on the placeholder when the photo is missing. */
  label: string
  /** Wrapper classes: size, aspect ratio, rounding. */
  className?: string
  /** Extra classes for the <img> itself (e.g. hover zoom). */
  imgClassName?: string
  /** Above-the-fold image: load eagerly with high priority. */
  priority?: boolean
  /** Where to show the "Sample photo" chip, or false to hide it. */
  chip?: ChipPosition | false
  width?: number
  height?: number
  sizes?: string
  style?: CSSProperties
}

type Status = 'loading' | 'loaded' | 'error'

/**
 * Lazy-loaded photo that never looks broken: until it loads (or if it fails)
 * a leaf → turmeric placeholder with the pot icon is shown instead.
 */
export default function SmartImage({
  src,
  alt,
  label,
  className = '',
  imgClassName = '',
  priority = false,
  chip = 'bottom-left',
  width,
  height,
  sizes,
  style,
}: Props) {
  const [status, setStatus] = useState<Status>('loading')
  const imgRef = useRef<HTMLImageElement>(null)

  // Images served from cache can finish before React attaches onLoad.
  useEffect(() => {
    const img = imgRef.current
    if (img?.complete) setStatus(img.naturalWidth > 0 ? 'loaded' : 'error')
  }, [src])

  return (
    <div style={style} className={`relative overflow-hidden bg-linear-to-br from-leaf via-leaf-deep to-turmeric ${className}`}>
      {status !== 'loaded' && (
        <div
          className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-cream"
          role={status === 'error' ? 'img' : undefined}
          aria-label={status === 'error' ? alt : undefined}
        >
          <PotIcon className={`size-12 text-turmeric ${status === 'loading' ? 'opacity-40' : 'opacity-90'}`} />
          {status === 'error' && (
            <span className="font-serif text-xl text-cream/95">{label}</span>
          )}
        </div>
      )}

      {status !== 'error' && (
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes={sizes}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          decoding="async"
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('error')}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
            status === 'loaded' ? 'opacity-100' : 'opacity-0'
          } ${imgClassName}`}
        />
      )}

      {chip && <SampleChip position={chip} />}
    </div>
  )
}
