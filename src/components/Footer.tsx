import { business } from '../data/business'
import Logo from './Logo'

const links = [
  { label: 'WhatsApp', href: business.links.whatsapp },
  { label: 'Foodpanda', href: business.links.foodpanda },
  { label: 'Chope', href: business.links.chope },
  { label: 'Google Maps', href: business.links.googleMaps },
]

export default function Footer() {
  return (
    <footer id="site-footer" className="on-dark relative overflow-hidden bg-leaf text-cream">
      {/* faint banana-leaf vein pattern */}
      <svg
        className="pointer-events-none absolute -right-24 -top-24 size-[28rem] text-cream/[0.05]"
        viewBox="0 0 200 200"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        aria-hidden="true"
      >
        <path d="M10 190 C 60 120, 120 60, 190 10" />
        {Array.from({ length: 12 }, (_, i) => {
          const t = 20 + i * 14
          return <path key={i} d={`M${t} ${200 - t} q 30 -4 ${46 - i} -38`} />
        })}
      </svg>

      <div className="container-x relative grid gap-12 pb-14 pt-16 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <Logo tone="light" />
          <p className="mt-5 max-w-xs font-serif text-2xl leading-snug text-turmeric">{business.tagline}</p>
        </div>

        <div>
          <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-cream/70">Find us</h2>
          <address className="mt-4 not-italic leading-relaxed">
            {business.address.street}
            <br />
            {business.address.city} {business.address.postalCode}
            <br />
            {business.address.area}
          </address>
          <p className="mt-4">
            {business.hours.days}
            <br />
            {business.hours.time}
          </p>
          <p className="mt-4">
            <a href={`tel:${business.phone.tel}`} className="underline decoration-turmeric/60 underline-offset-4 hover:text-turmeric">
              {business.phone.display}
            </a>
          </p>
        </div>

        <div>
          <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-cream/70">Order &amp; book</h2>
          <ul className="mt-4 space-y-2.5">
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-cream/30 underline-offset-4 transition-colors hover:text-turmeric hover:decoration-turmeric"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container-x relative">
        <hr className="brass-rule" />
        <p className="py-6 text-sm text-cream/75">
          © 2026 Chola Cafe · Concept design by Ana Júlia Faria
        </p>
      </div>
    </footer>
  )
}
