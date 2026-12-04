import { ArrowRight } from 'lucide-react'
import { useRef, type KeyboardEvent, type PointerEvent } from 'react'
import { whatsappOrderLink } from '../data/business'
import { formatPrice, type Biryani } from '../data/menu'
import SampleChip from './SampleChip'
import SmartImage from './SmartImage'

type Props = {
  item: Biryani
  active: boolean
  /** Mouse hover in / out. */
  onHover: (id: string | null) => void
  /** Tap, click or Enter / Space. */
  onToggle: (id: string) => void
}

/** Concentric-ring "live photo" mark with a dot that pulses while active. */
function LiveBadge({ active }: { active: boolean }) {
  return (
    <span
      className={`absolute left-3 top-3 z-10 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold tracking-[0.14em] backdrop-blur-sm transition-colors duration-500 ${
        active ? 'bg-cream/95 text-chili' : 'bg-ink/55 text-cream'
      }`}
    >
      <span className="relative grid size-3.5 place-items-center" aria-hidden="true">
        <span className="absolute inset-0 rounded-full border border-current opacity-70" />
        {active && (
          <span className="absolute inset-0 rounded-full bg-current opacity-60 motion-safe:animate-ping" />
        )}
        <span className="relative size-1.5 rounded-full bg-current" />
      </span>
      LIVE
    </span>
  )
}

export default function LiveCard({ item, active, onHover, onToggle }: Props) {
  const lastPointer = useRef<string>('mouse')
  const hintId = `${item.id}-hint`

  const handlePointerEnter = (e: PointerEvent) => {
    lastPointer.current = e.pointerType
    if (e.pointerType === 'mouse') onHover(item.id)
  }
  const handlePointerLeave = (e: PointerEvent) => {
    if (e.pointerType === 'mouse') onHover(null)
  }
  const handlePointerDown = (e: PointerEvent) => {
    lastPointer.current = e.pointerType
  }
  const handleClick = () => {
    // With a mouse the hover already revealed it: a click shouldn't close it again.
    if (lastPointer.current === 'mouse' && active) return
    onToggle(item.id)
  }
  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      lastPointer.current = 'keyboard'
      onToggle(item.id)
    }
  }

  const ease = 'ease-[cubic-bezier(.22,.61,.36,1)]'

  return (
    <article
      className={`group flex w-full flex-col rounded-[1.75rem] bg-cream p-3 ring-1 transition-all duration-500 ${ease} motion-reduce:transition-none ${
        active
          ? '-translate-y-2 shadow-[0_28px_50px_-24px_rgb(28_26_22/0.45)] ring-brass/70'
          : 'shadow-[0_10px_30px_-24px_rgb(28_26_22/0.4)] ring-brass/30'
      }`}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
    >
      <div
        role="button"
        tabIndex={0}
        aria-pressed={active}
        aria-label={`${item.name}: ${active ? 'showing close-up' : 'show close-up'}`}
        aria-describedby={hintId}
        onPointerDown={handlePointerDown}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        className={`relative aspect-[4/5] cursor-pointer overflow-hidden rounded-[1.35rem] select-none [-webkit-tap-highlight-color:transparent] ${
          active ? 'is-live' : ''
        }`}
      >
        {/* A: the dish as served */}
        <div
          className={`absolute inset-0 transition-transform duration-[900ms] ${ease} motion-reduce:transition-none ${
            active ? 'scale-[1.06]' : 'scale-100'
          }`}
        >
          <SmartImage
            src={item.imageA.src}
            alt={item.imageA.alt}
            label={item.name}
            chip={false}
            width={1000}
            height={1250}
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"
            className="h-full w-full"
          />
        </div>

        {/* B: the close-up, crossfaded in */}
        <div
          className={`absolute inset-0 transition-[opacity,transform] duration-[600ms] ${ease} motion-reduce:transition-none ${
            active ? 'scale-100 opacity-100' : 'scale-[1.08] opacity-0'
          }`}
          aria-hidden={!active}
        >
          <SmartImage
            src={item.imageB.src}
            alt={item.imageB.alt}
            label={item.name}
            chip={false}
            width={1000}
            height={1250}
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"
            className="h-full w-full"
          />
        </div>

        {/* steam (motion only) */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <span className="steam-wisp left-[22%]" style={{ animationDelay: '0s' }} />
          <span className="steam-wisp left-[42%]" style={{ animationDelay: '0.8s' }} />
          <span className="steam-wisp left-[60%]" style={{ animationDelay: '1.6s' }} />
        </div>

        {/* soft bottom shade for the hint pill */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-ink/55 to-transparent"
          aria-hidden="true"
        />

        <LiveBadge active={active} />
        <SampleChip position="top-right" />

        <span
          id={hintId}
          className="pointer-events-none absolute bottom-4 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full bg-cream/95 px-4 py-1.5 text-[13px] font-semibold text-ink shadow-sm"
          aria-live="polite"
        >
          <span className={`transition-opacity duration-300 ${active ? 'hidden' : 'inline'}`}>
            Lift the lid
          </span>
          <span className={`text-leaf ${active ? 'inline' : 'hidden'}`}>Freshly served</span>
        </span>
      </div>

      <div className="flex flex-1 flex-col px-2 pb-2 pt-5">
        <div className="flex items-center justify-between gap-3">
          <span className="rounded-full border border-brass/50 px-2.5 py-0.5 text-xs font-semibold uppercase tracking-[0.12em] text-leaf">
            {item.tag}
          </span>
          <span className="text-sm text-ink/70">
            from <span className="font-serif text-xl text-ink">{formatPrice(item.priceFrom)}</span>
          </span>
        </div>
        <h3 className="mt-3 text-[1.65rem]">{item.name}</h3>
        <p className="mt-2 flex-1 text-ink/75">{item.description}</p>
        <a
          href={whatsappOrderLink(item.name)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-1.5 self-start font-semibold text-chili transition-colors hover:text-chili-deep"
          aria-label={`Order ${item.name} on WhatsApp`}
        >
          Order this
          <ArrowRight
            className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
            aria-hidden="true"
          />
        </a>
      </div>
    </article>
  )
}
