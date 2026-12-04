import { useId } from 'react'

type Props = {
  className?: string
  title?: string
}

/** Brass biryani handi with lid. Uses currentColor. */
export default function PotIcon({ className, title }: Props) {
  // useId output contains characters that are awkward inside url(#…)
  const maskId = `pot-band-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      fill="currentColor"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
    >
      {title ? <title>{title}</title> : null}
      <mask id={maskId}>
        <rect width="32" height="32" fill="#fff" />
        <path d="M7 20.6h18" stroke="#000" strokeWidth="1.3" strokeLinecap="round" />
      </mask>
      <circle cx="16" cy="7.6" r="1.4" />
      <path d="M9.2 12.4c0-2.3 3-3.7 6.8-3.7s6.8 1.4 6.8 3.7z" />
      <rect x="7.4" y="12.6" width="17.2" height="2.3" rx="1.15" />
      <path
        mask={`url(#${maskId})`}
        d="M9 15.6h14c1.9 1.8 2.9 3.8 2.9 6 0 3.9-4.4 6.6-9.9 6.6s-9.9-2.7-9.9-6.6c0-2.2 1-4.2 2.9-6z"
      />
    </svg>
  )
}
