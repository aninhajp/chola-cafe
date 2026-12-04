import { CookingPot, MoonStar, Wheat, type LucideIcon } from 'lucide-react'

type Reason = { icon: LucideIcon; title: string; text: string }

const reasons: Reason[] = [
  {
    icon: Wheat,
    title: 'Seeraga samba, not basmati',
    text: 'Fragrant small-grain rice, the South Indian way.',
  },
  {
    icon: CookingPot,
    title: 'Cooked dum style',
    text: 'Sealed and slow-cooked so every grain soaks up the masala.',
  },
  {
    icon: MoonStar,
    title: 'Open till midnight',
    text: 'Lunch, dinner or a late-night supper in Little India.',
  },
]

export default function WhyUs() {
  return (
    <section aria-labelledby="why-title" className="py-20 md:py-28">
      <div className="container-x">
        <div className="max-w-2xl">
          <p className="eyebrow">Why Chola</p>
          <h2 id="why-title" className="mt-4 text-4xl sm:text-5xl">
            Small grain, <span className="text-leaf">big flavour.</span>
          </h2>
        </div>

        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {reasons.map(({ icon: Icon, title, text }, i) => (
            <li
              key={title}
              className="relative overflow-hidden rounded-[1.75rem] border border-brass/40 bg-cream p-8 transition-shadow hover:shadow-[0_20px_40px_-30px_rgb(28_26_22/0.5)]"
            >
              <span
                className="absolute right-6 top-4 font-serif text-6xl text-brass/25"
                aria-hidden="true"
              >
                0{i + 1}
              </span>
              <span className="grid size-14 place-items-center rounded-full bg-leaf text-turmeric">
                <Icon className="size-7" strokeWidth={1.6} aria-hidden="true" />
              </span>
              <h3 className="mt-6 text-2xl">{title}</h3>
              <p className="mt-2 text-ink/75">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
