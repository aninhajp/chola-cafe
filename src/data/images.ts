/**
 * Sample photography (Pexels, free licence). See public/images/CREDITS.md.
 * The restaurant's own photos will replace these: keep the same file names.
 */

export type Photo = {
  src: string
  alt: string
  /** Short label shown on the placeholder if the photo is missing. */
  label: string
  width: number
  height: number
}

const photo = (file: string, alt: string, label: string, width: number, height: number): Photo => ({
  src: `/images/${file}`,
  alt,
  label,
  width,
  height,
})

export const heroImage = photo(
  'hero.jpg',
  'Biryani served in a terracotta pot, surrounded by marigolds and side dishes',
  'Dum biryani',
  1600,
  2000,
)

export const galleryImages: Photo[] = [
  photo('gallery-1.jpg', 'Top view of a wide pan of biryani garnished with cashews, mint and onion rings', 'Biryani', 1000, 874),
  photo('gallery-2.jpg', 'Steam curling up from a hot pot in warm low light', 'Steam', 1000, 1498),
  photo('gallery-3.jpg', 'Flaky layered parotta beside a bowl of spicy curry and sliced onions', 'Parotta', 1000, 1500),
  photo('gallery-4.jpg', 'Bowls of turmeric, fennel and pepper with cinnamon sticks and star anise', 'Spices', 1000, 667),
  photo('gallery-5.jpg', 'A South Indian spread on a banana leaf with rice, curries and fried fish', 'Table spread', 1000, 1333),
  photo('gallery-6.jpg', 'Banana-leaf parcel, roasted nuts and glasses of milky tea on a wooden table', 'Tea time', 1000, 1412),
]

export const visitImage = photo(
  'visit.jpg',
  'Warm restaurant interior with long wooden tables and hanging Edison bulbs',
  'Dining room',
  1200,
  831,
)
