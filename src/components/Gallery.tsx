import { galleryImages } from '../data/images'
import SmartImage from './SmartImage'

export default function Gallery() {
  return (
    <section aria-labelledby="gallery-title" className="bg-sand/70 py-20 md:py-28">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="eyebrow">From the kitchen</p>
            <h2 id="gallery-title" className="mt-4 text-4xl sm:text-5xl">
              Steam, spice &amp; banana leaf
            </h2>
          </div>
          <p className="max-w-sm text-ink/70">
            A taste of the room and the table. The restaurant’s own photography is coming soon.
          </p>
        </div>

        <ul className="mt-12 columns-2 gap-3 sm:gap-5 lg:columns-3">
          {galleryImages.map((img) => (
            <li key={img.src} className="group mb-3 break-inside-avoid sm:mb-5">
              <SmartImage
                src={img.src}
                alt={img.alt}
                label={img.label}
                width={img.width}
                height={img.height}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="rounded-2xl sm:rounded-[1.5rem]"
                style={{ aspectRatio: `${img.width} / ${img.height}` }}
                imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
