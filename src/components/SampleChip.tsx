export type ChipPosition = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'

const positions: Record<ChipPosition, string> = {
  'top-left': 'left-3 top-3',
  'top-right': 'right-3 top-3',
  'bottom-left': 'bottom-3 left-3',
  'bottom-right': 'bottom-3 right-3',
}

/** Discreet label marking a stock photo used for the concept preview. */
export default function SampleChip({ position = 'bottom-left' }: { position?: ChipPosition }) {
  return (
    <span
      className={`pointer-events-none absolute z-10 rounded-full bg-ink/60 px-2.5 py-1 text-xs font-medium leading-none tracking-wide text-cream backdrop-blur-sm ${positions[position]}`}
    >
      Sample photo
    </span>
  )
}
