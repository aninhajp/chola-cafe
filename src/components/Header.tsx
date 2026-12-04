import { Menu, MessageCircle, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { business } from '../data/business'

const navLinks = [
  { href: '#menu', label: 'Menu' },
  { href: '#biryani', label: 'Biryani' },
  { href: '#visit', label: 'Visit' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  const solid = scrolled || open

  return (
    <header
      className={`sticky top-0 z-40 transition-[background-color,box-shadow,backdrop-filter] duration-300 ${
        solid
          ? 'bg-cream/85 shadow-[0_1px_0_0_rgb(176_138_74/0.35)] backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <div className="container-x flex h-18 items-center justify-end gap-4">
        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative font-medium text-ink/85 transition-colors hover:text-leaf after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-brass after:transition-transform hover:after:scale-x-100"
            >
              {link.label}
            </a>
          ))}
          <a
            href={business.links.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-chili btn-sm"
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            Order on WhatsApp
          </a>
        </nav>

        <button
          type="button"
          className="grid size-11 place-items-center rounded-full text-ink transition hover:bg-brass/15 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-6" aria-hidden="true" /> : <Menu className="size-6" aria-hidden="true" />}
        </button>
      </div>

      <nav
        id="mobile-nav"
        aria-label="Mobile"
        hidden={!open}
        className="border-t border-brass/30 bg-cream/95 backdrop-blur-md md:hidden"
      >
        <ul className="container-x flex flex-col py-3">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block border-b border-brass/20 py-3.5 font-serif text-2xl text-ink"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="pb-2 pt-4">
            <a
              href={business.links.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-chili w-full"
              onClick={() => setOpen(false)}
            >
              <MessageCircle className="size-5" aria-hidden="true" />
              Order on WhatsApp
            </a>
          </li>
        </ul>
      </nav>
    </header>
  )
}
