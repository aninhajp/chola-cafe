import { Bike, MessageCircle } from 'lucide-react'
import { useEffect, useState } from 'react'
import { business } from '../data/business'

/** Fixed order bar for phones; slides away while the footer is on screen. */
export default function MobileOrderBar() {
  const [footerVisible, setFooterVisible] = useState(false)

  useEffect(() => {
    const footer = document.getElementById('site-footer')
    if (!footer || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(([entry]) => setFooterVisible(entry.isIntersecting), {
      threshold: 0,
    })
    observer.observe(footer)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-brass/40 bg-cream/95 px-4 pt-3 shadow-[0_-10px_30px_-20px_rgb(28_26_22/0.5)] backdrop-blur-md transition-transform duration-300 md:hidden ${
        footerVisible ? 'pointer-events-none translate-y-full' : 'translate-y-0'
      }`}
      style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}
      aria-hidden={footerVisible}
      inert={footerVisible}
    >
      <nav aria-label="Quick order" className="grid grid-cols-2 gap-3">
        <a
          href={business.links.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-chili btn-sm w-full"
        >
          <MessageCircle className="size-4" aria-hidden="true" />
          WhatsApp
        </a>
        <a
          href={business.links.foodpanda}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-leaf btn-sm w-full"
        >
          <Bike className="size-4" aria-hidden="true" />
          Foodpanda
        </a>
      </nav>
    </div>
  )
}
