import { CalendarCheck, Clock, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react'
import { business } from '../data/business'
import { visitImage } from '../data/images'
import SmartImage from './SmartImage'

export default function Visit() {
  return (
    <section id="visit" aria-labelledby="visit-title" className="bg-sand/70 py-20 md:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <p className="eyebrow">Visit us · {business.address.area}</p>
          <h2 id="visit-title" className="mt-4 text-5xl sm:text-6xl">
            Come hungry.
          </h2>
          <p className="mt-5 max-w-md text-lg text-ink/75">
            Pull up a chair on Clive Street for lunch, dinner or a midnight plate of biryani.
          </p>

          <dl className="mt-10 space-y-7">
            <div className="flex gap-4">
              <dt className="mt-1 text-leaf">
                <MapPin className="size-5" aria-hidden="true" />
                <span className="sr-only">Address</span>
              </dt>
              <dd>
                <address className="not-italic">
                  <span className="font-semibold">{business.address.street}</span>
                  <br />
                  {business.address.city} {business.address.postalCode} ({business.address.area})
                </address>
              </dd>
            </div>

            <div className="flex gap-4">
              <dt className="mt-1 text-leaf">
                <Clock className="size-5" aria-hidden="true" />
                <span className="sr-only">Opening hours</span>
              </dt>
              <dd className="flex-1">
                <table className="w-full max-w-sm text-left">
                  <caption className="sr-only">Opening hours</caption>
                  <tbody>
                    <tr className="border-b border-brass/30">
                      <th scope="row" className="py-1.5 pr-4 font-semibold">
                        {business.hours.days}
                      </th>
                      <td className="py-1.5 text-right tabular-nums">{business.hours.time}</td>
                    </tr>
                  </tbody>
                </table>
                <p className="mt-2 text-sm text-ink/65">Open till midnight, seven days a week.</p>
              </dd>
            </div>

            <div className="flex gap-4">
              <dt className="mt-1 text-leaf">
                <Phone className="size-5" aria-hidden="true" />
                <span className="sr-only">Phone and WhatsApp</span>
              </dt>
              <dd>
                <a href={`tel:${business.phone.tel}`} className="text-link">
                  {business.phone.display}
                </a>
                <span className="text-ink/65"> · call or WhatsApp</span>
              </dd>
            </div>
          </dl>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={business.links.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-leaf"
            >
              <Navigation className="size-5" aria-hidden="true" />
              Get directions
            </a>
            <a
              href={business.links.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-chili"
            >
              <MessageCircle className="size-5" aria-hidden="true" />
              WhatsApp
            </a>
            <a
              href={business.links.chope}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              <CalendarCheck className="size-5" aria-hidden="true" />
              Reserve on Chope
            </a>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-[1.15fr_0.85fr]">
          <div className="overflow-hidden rounded-[1.75rem] border border-brass/40 bg-sand shadow-[0_20px_50px_-35px_rgb(28_26_22/0.5)]">
            <iframe
              title="Map showing Chola Cafe at 20 Clive Street, Singapore 209778"
              src={business.links.mapEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block h-80 w-full border-0 sm:h-full sm:min-h-96"
            />
          </div>
          <SmartImage
            src={visitImage.src}
            alt={visitImage.alt}
            label={visitImage.label}
            width={visitImage.width}
            height={visitImage.height}
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="min-h-72 rounded-[1.75rem] sm:min-h-96"
          />
        </div>
      </div>
    </section>
  )
}
