import { useState } from 'react'
import { signatureBiryani } from '../data/menu'
import LiveCard from './LiveCard'

export default function SignatureBiryani() {
  // Only one card is "live" at a time.
  const [activeId, setActiveId] = useState<string | null>(null)

  const toggle = (id: string) => setActiveId((current) => (current === id ? null : id))

  return (
    <section id="biryani" aria-labelledby="biryani-title" className="py-20 md:py-28">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">The dum reveal</p>
          <h2 id="biryani-title" className="mt-4 text-4xl sm:text-5xl">
            Our signature biryani
          </h2>
          <p className="mt-5 text-lg text-ink/75">
            Every pot is sealed and slow-cooked with small-grain seeraga samba rice.
            <span className="hidden md:inline"> Hover a dish to lift the lid.</span>
            <span className="md:hidden"> Tap a dish to lift the lid.</span>
          </p>
        </div>

        <ul className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {signatureBiryani.map((item) => (
            <li key={item.id} className="flex">
              <LiveCard
                item={item}
                active={activeId === item.id}
                onHover={(id) => setActiveId((current) => (id ? id : current === item.id ? null : current))}
                onToggle={toggle}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
