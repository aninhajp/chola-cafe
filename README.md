# Chola Cafe: concept website

A single-page concept website for **Chola Cafe**, a South Indian biryani restaurant at 20 Clive Street, Little India, Singapore. It was made as a preview for the owners.

> Photos, prices and reviews on this site are **samples**. Photo credits are in [`public/images/CREDITS.md`](public/images/CREDITS.md).

## Stack

- [Vite](https://vite.dev) + React + TypeScript
- Tailwind CSS v4 (palette tokens in `src/index.css`)
- [lucide-react](https://lucide.dev) icons

## Project structure

```
src/
  components/   Header, Hero, SignatureBiryani, LiveCard, MenuHighlights, WhyUs,
                Gallery, Reviews, Visit, Footer, MobileOrderBar, ConceptBar,
                SmartImage, SampleChip, Logo, PotIcon
  data/         business.ts (real business data), menu.ts, reviews.ts, images.ts
public/
  images/       sample photos + CREDITS.md
  og-image.png, favicon.svg, robots.txt, sitemap.xml
```

All business details (address, hours, phone, links) live in `src/data/business.ts`.
To use real photos, overwrite the files in `public/images/` and keep the same names.
If a photo is missing, `SmartImage` shows a styled placeholder instead of a broken image.

## Run locally

Requires Node.js 20+.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check + production build into dist/
npm run preview   # serve the production build
```

## Deploy on Vercel

1. Push this repository to GitHub.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Vercel detects Vite automatically (build command `npm run build`, output directory `dist`). Click **Deploy**.

`vercel.json` rewrites all routes to `index.html`. Open Graph tags, the canonical URL and the sitemap use `https://chola-cafe.vercel.app`. If the site gets a different domain, update those URLs in `index.html`, `public/robots.txt` and `public/sitemap.xml`.
