import { ArrowRight, Star } from 'lucide-react'
import { business } from '../data/business'
import { avatarUrl, reviews } from '../data/reviews'

function Stars({ count }: { count: number }) {
  return (
    <span className="flex gap-0.5" role="img" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          className={`size-4 ${i < count ? 'fill-turmeric text-turmeric' : 'text-brass/40'}`}
          aria-hidden="true"
        />
      ))}
    </span>
  )
}

export default function Reviews() {
  return (
    <section id="reviews" aria-labelledby="reviews-title" className="py-20 md:py-28">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Guests say</p>
          <h2 id="reviews-title" className="mt-4 text-4xl sm:text-5xl">
            Loved in Little India
          </h2>
          <p className="mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-lg">
            <span className="font-semibold">
              <span className="text-turmeric" aria-hidden="true">
                ★
              </span>{' '}
              {business.rating.value} on Google
            </span>
            <span className="hidden text-brass sm:inline" aria-hidden="true">
              ·
            </span>
            <a
              href={business.links.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link inline-flex items-center gap-1"
            >
              Read reviews on Google <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          </p>
        </div>

        <ul
          className="no-scrollbar -mx-5 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 md:mx-0 md:grid md:snap-none md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 lg:grid-cols-6"
          aria-label="Sample reviews"
        >
          {reviews.map((review, i) => (
            <li
              key={review.name}
              className={`flex w-[84%] shrink-0 snap-center flex-col rounded-[1.5rem] border border-brass/40 bg-cream p-6 sm:w-[60%] md:w-auto lg:col-span-2 ${
                i === 3 ? 'lg:col-start-2' : ''
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <Stars count={review.rating} />
                <span className="whitespace-nowrap rounded-full bg-sand px-2.5 py-1 text-xs font-semibold tracking-[0.1em] text-ink/75">
                  SAMPLE REVIEW
                </span>
              </div>
              <blockquote className="mt-4 flex-1 text-ink/85">
                <p>“{review.text}”</p>
              </blockquote>
              <div className="mt-6 flex items-center gap-3 border-t border-brass/25 pt-4">
                <img
                  src={avatarUrl(review.name)}
                  alt={`Illustrated avatar for ${review.name}`}
                  width={44}
                  height={44}
                  loading="lazy"
                  className="size-11 rounded-full bg-sand ring-1 ring-brass/40"
                />
                <span className="font-semibold">{review.name}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
