import { X } from 'lucide-react'
import { useState } from 'react'

const STORAGE_KEY = 'chola-concept-bar-dismissed'

function readDismissed(): boolean {
  try {
    return sessionStorage.getItem(STORAGE_KEY) === '1'
  } catch {
    return false
  }
}

export default function ConceptBar() {
  const [dismissed, setDismissed] = useState(readDismissed)

  if (dismissed) return null

  const dismiss = () => {
    setDismissed(true)
    try {
      sessionStorage.setItem(STORAGE_KEY, '1')
    } catch {
      /* storage unavailable: dismiss for this view only */
    }
  }

  return (
    <aside aria-label="About this page" className="on-dark relative z-50 bg-ink text-cream">
      <div className="container-x flex items-center justify-center gap-3 py-2 pr-12 text-center text-[13px] leading-snug">
        <p>
          <span className="font-semibold text-turmeric">Concept preview</span>
          <span aria-hidden="true"> · </span>
          prepared for Chola Cafe. Photos, prices and reviews are samples.
        </p>
        <button
          type="button"
          onClick={dismiss}
          className="absolute right-2 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full text-cream/80 transition hover:bg-cream/10 hover:text-cream"
          aria-label="Dismiss concept preview notice"
        >
          <X className="size-4" aria-hidden="true" />
        </button>
      </div>
    </aside>
  )
}
