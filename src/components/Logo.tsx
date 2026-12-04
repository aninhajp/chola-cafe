import PotIcon from './PotIcon'

type Props = {
  tone?: 'dark' | 'light'
  className?: string
}

export default function Logo({ tone = 'dark', className = '' }: Props) {
  const light = tone === 'light'
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span
        className={`grid size-9 place-items-center rounded-full ring-1 ${
          light ? 'bg-cream/10 ring-turmeric/50' : 'bg-leaf ring-brass/40'
        }`}
      >
        <PotIcon className="size-6 text-turmeric" />
      </span>
      <span className={`font-serif text-2xl leading-none ${light ? 'text-cream' : 'text-ink'}`}>
        Chola Cafe
      </span>
    </span>
  )
}
