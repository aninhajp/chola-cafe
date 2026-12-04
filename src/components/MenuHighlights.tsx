import { ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { business } from '../data/business'
import { formatPrice, menuHighlights } from '../data/menu'

export default function MenuHighlights() {
  // Mobile accordion state; on md+ every group is always open.
  const [openId, setOpenId] = useState<string>(menuHighlights[0].id)

  return (
    <section id="menu" aria-labelledby="menu-title" className="bg-sand/70 py-20 md:py-28">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Beyond the biryani</p>
          <h2 id="menu-title" className="mt-4 text-4xl sm:text-5xl">
            Menu highlights
          </h2>
        </div>

        <div className="relative mx-auto mt-12 max-w-5xl rounded-[2rem] border border-brass/50 bg-cream px-5 py-4 shadow-[0_20px_50px_-35px_rgb(28_26_22/0.5)] md:mt-14 md:px-10 md:py-12">
          {/* inner hairline, like a printed menu card */}
          <div
            className="pointer-events-none absolute inset-2 hidden rounded-[1.6rem] border border-brass/25 md:block"
            aria-hidden="true"
          />
          <div className="relative grid md:grid-cols-3 md:gap-10 lg:gap-14">
            {menuHighlights.map((group) => {
              const open = openId === group.id
              const panelId = `menu-panel-${group.id}`
              const buttonId = `menu-button-${group.id}`
              return (
                <div key={group.id} className="border-b border-brass/30 last:border-b-0 md:border-b-0">
                  {/* Mobile: accordion header */}
                  <h3 className="md:hidden">
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={open}
                      aria-controls={panelId}
                      onClick={() => setOpenId(open ? '' : group.id)}
                      className="flex w-full items-center justify-between gap-4 py-4 text-left font-serif text-2xl"
                    >
                      {group.title}
                      <ChevronDown
                        className={`size-5 shrink-0 text-brass transition-transform ${open ? 'rotate-180' : ''}`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  {/* Desktop: static header */}
                  <div className="hidden text-center md:block">
                    <h3 className="text-[1.75rem]">{group.title}</h3>
                    <p className="mt-1 text-sm italic text-ink/65">{group.subtitle}</p>
                    <div className="mx-auto mt-4 flex items-center justify-center gap-2 text-brass" aria-hidden="true">
                      <span className="h-px w-10 bg-brass/60" />
                      <span className="size-1.5 rotate-45 bg-brass/80" />
                      <span className="h-px w-10 bg-brass/60" />
                    </div>
                  </div>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className={`${open ? 'block' : 'hidden'} pb-5 md:block md:pb-0`}
                  >
                    <ul className="space-y-5 md:mt-7">
                      {group.items.map((item) => (
                        <li key={item.name}>
                          <div className="flex items-baseline gap-2">
                            <span className="font-semibold text-ink">{item.name}</span>
                            <span
                              className="mx-1 min-w-6 flex-1 translate-y-[-3px] border-b-2 border-dotted border-brass/60"
                              aria-hidden="true"
                            />
                            {item.price !== undefined ? (
                              <span className="font-serif text-lg text-leaf">{formatPrice(item.price)}</span>
                            ) : (
                              <span className="sr-only">Price in store</span>
                            )}
                          </div>
                          {item.note && <p className="mt-0.5 text-[15px] text-ink/65">{item.note}</p>}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <p className="mt-8 text-center text-ink/70">
          Prices are indicative. Full menu in store and on{' '}
          <a href={business.links.foodpanda} target="_blank" rel="noopener noreferrer" className="text-link">
            Foodpanda
          </a>
          .
        </p>
      </div>
    </section>
  )
}
