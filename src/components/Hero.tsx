import { ArrowRight, Bike, MessageCircle, Star } from 'lucide-react'
import { business } from '../data/business'
import { heroImage } from '../data/images'
import PotIcon from './PotIcon'
import SmartImage from './SmartImage'

const SEAL_TEXT = 'SEERAGA SAMBA · DUM STYLE · OPEN TILL MIDNIGHT · '

function Seal() {
  return (
    <div className="absolute -bottom-6 -left-2 grid size-40 place-items-center rounded-full bg-leaf text-cream shadow-[0_18px_40px_-18px_rgb(22_58_40/0.8)] ring-4 ring-cream sm:-left-8 sm:size-44">
      <svg
        viewBox="0 0 200 200"
        className="absolute inset-0 size-full motion-safe:animate-spin-slow"
        aria-hidden="true"
      >
        <defs>
          <path id="seal-path" d="M100,100 m-72,0 a72,72 0 1,1 144,0 a72,72 0 1,1 -144,0" />
        </defs>
        <circle cx="100" cy="100" r="92" fill="none" stroke="var(--color-brass)" strokeWidth="1" opacity=".7" />
        <circle cx="100" cy="100" r="52" fill="none" stroke="var(--color-brass)" strokeWidth="1" opacity=".7" />
        <text
          fill="currentColor"
          fontSize="15"
          fontWeight="600"
          fontFamily="Inter, system-ui, sans-serif"
          textLength="448"
          lengthAdjust="spacing"
        >
          <textPath href="#seal-path">{SEAL_TEXT}</textPath>
        </text>
      </svg>
      <PotIcon className="relative size-11 text-turmeric" />
      <span className="sr-only">Seeraga samba, dum style, open till midnight.</span>
    </div>
  )
}

export default function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden">
      <div className="container-x grid items-center gap-14 pb-20 pt-8 md:pt-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pb-28 lg:pt-14">
        <div className="max-w-xl">
          <p className="eyebrow flex items-center gap-3">
            <span className="h-px w-8 bg-brass" aria-hidden="true" />
            Little India, Singapore
          </p>
          <h1
            id="hero-title"
            className="mt-5 text-[2.75rem] text-ink sm:text-6xl lg:text-[4.4rem]"
          >
            Seeraga samba biryani, <em className="whitespace-nowrap italic text-leaf">slow-cooked</em> dum style.
          </h1>
          <p className="mt-6 max-w-lg text-lg text-ink/80">
            South Indian biryani, flaky Malabar parotta and Kongu-style specials, served till midnight on
            Clive Street.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={business.links.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-chili"
            >
              <MessageCircle className="size-5" aria-hidden="true" />
              Order on WhatsApp
            </a>
            <a
              href={business.links.foodpanda}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              <Bike className="size-5" aria-hidden="true" />
              Order on Foodpanda
            </a>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a
              href={business.links.chope}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link inline-flex items-center gap-1.5"
            >
              Reserve on Chope <ArrowRight className="size-4" aria-hidden="true" />
            </a>
            <span className="hidden h-5 w-px bg-brass/50 sm:block" aria-hidden="true" />
            <a
              href={business.links.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-ink hover:text-leaf"
              aria-label={`Rated ${business.rating.value} out of 5 on Google`}
            >
              <Star className="size-4 fill-turmeric text-turmeric" aria-hidden="true" />
              4.8 on Google
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          {/* brass arch outline behind the photo */}
          <div
            className="absolute inset-0 translate-x-3 translate-y-3 rounded-tl-[50%_40%] rounded-tr-[50%_40%] rounded-b-3xl border border-brass/70 sm:translate-x-5 sm:translate-y-5"
            aria-hidden="true"
          />
          <SmartImage
            src={heroImage.src}
            alt={heroImage.alt}
            label={heroImage.label}
            width={heroImage.width}
            height={heroImage.height}
            priority
            chip="bottom-right"
            sizes="(min-width: 1024px) 40vw, 90vw"
            className="aspect-[4/5] rounded-tl-[50%_40%] rounded-tr-[50%_40%] rounded-b-3xl shadow-[0_30px_60px_-30px_rgb(28_26_22/0.55)]"
          />
          <Seal />
        </div>
      </div>
      <div className="container-x"><hr className="brass-rule" /></div>
    </section>
  )
}
