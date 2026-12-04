/**
 * Sample menu content for the concept preview.
 * Prices are indicative; items without a confirmed price have no `price`.
 */

export type Biryani = {
  id: string
  name: string
  description: string
  /** Starting price in SGD. */
  priceFrom: number
  tag: string
  /** A = the dish as served, B = the close-up revealed on hover / tap. */
  imageA: { src: string; alt: string }
  imageB: { src: string; alt: string }
}

export const signatureBiryani: Biryani[] = [
  {
    id: 'chicken',
    name: 'Chicken Dum Biryani',
    description: 'Tender chicken layered with seeraga samba, mint and fried onions, sealed and slow-cooked.',
    priceFrom: 11.5,
    tag: 'Classic',
    imageA: { src: '/images/chicken-a.jpg', alt: 'Chicken biryani in a clay pot with small bowls of sides' },
    imageB: { src: '/images/chicken-b.jpg', alt: 'Close-up of chicken, curry leaves and spiced rice grains' },
  },
  {
    id: 'chicken-65',
    name: 'Chicken 65 Dum Biryani',
    description: 'Fiery, crisp-fried Chicken 65 piled on fragrant dum rice. Bring your appetite.',
    priceFrom: 14,
    tag: 'Spicy',
    imageA: { src: '/images/chicken65-a.jpg', alt: 'Plate of red, crisp-fried chicken with onion rings and lime' },
    imageB: { src: '/images/chicken65-b.jpg', alt: 'Close-up of spicy fried chicken pieces with lime and onion' },
  },
  {
    id: 'mutton-chukka',
    name: 'Mutton Chukka Dum Biryani',
    description: 'Pepper-roasted mutton chukka with curry leaves, folded through seeraga samba rice.',
    priceFrom: 16.9,
    tag: 'Signature',
    imageA: { src: '/images/mutton-a.jpg', alt: 'Mutton biryani served in a black clay handi on a wooden table' },
    imageB: { src: '/images/mutton-b.jpg', alt: 'Close-up of dark, glossy mutton pieces on the bone in masala' },
  },
  {
    id: 'mutton-ribs',
    name: 'Mutton Ribs Dum Biryani',
    description: 'Mutton ribs cooked low under the seal until they fall off the bone into the rice.',
    priceFrom: 16.9,
    tag: 'Slow-cooked',
    imageA: { src: '/images/ribs-a.jpg', alt: 'Mutton biryani with crispy onions on a blue patterned plate' },
    imageB: { src: '/images/ribs-b.jpg', alt: 'Close-up of soft mutton pieces nestled in long spiced grains' },
  },
  {
    id: 'prawn-roast',
    name: 'Prawn Roast Biryani',
    description: 'Juicy prawns roasted in a deep, coastal masala and layered with fragrant rice.',
    priceFrom: 16.4,
    tag: 'Seafood',
    imageA: { src: '/images/prawn-a.jpg', alt: 'Prawns in a rich red masala in a black pan with mint leaves' },
    imageB: { src: '/images/prawn-b.jpg', alt: 'Close-up of whole prawns in thick masala with fresh mint' },
  },
  {
    id: 'egg',
    name: 'Egg Dum Biryani',
    description: 'Boiled eggs in a gentle masala over dum rice: the lighter way to a biryani fix.',
    priceFrom: 10.5,
    tag: 'Light',
    imageA: { src: '/images/egg-a.jpg', alt: 'Bowl of yellow biryani topped with halved boiled eggs' },
    imageB: { src: '/images/egg-b.jpg', alt: 'Close-up of boiled eggs resting on masala and saffron rice' },
  },
]

export type MenuItem = {
  name: string
  note?: string
  /** SGD. Omit when the price isn't confirmed. */
  price?: number
}

export type MenuGroup = {
  id: string
  title: string
  subtitle: string
  items: MenuItem[]
}

export const menuHighlights: MenuGroup[] = [
  {
    id: 'parotta',
    title: 'Parotta',
    subtitle: 'Hand-layered, griddle-crisp',
    items: [
      { name: 'Malabar Parotta', note: 'Flaky, buttery layers' },
      { name: 'Chilli Parotta', note: 'Tossed with chilli, onion and spice', price: 11.5 },
    ],
  },
  {
    id: 'kongu',
    title: 'Kongu specials',
    subtitle: 'From the Kongu Nadu kitchen',
    items: [
      { name: 'Chicken Chinthamani', note: 'Dry red-chilli chicken' },
      { name: 'Mutton Milagu Varuval', note: 'Black-pepper mutton fry' },
    ],
  },
  {
    id: 'sides',
    title: 'Sides & drinks',
    subtitle: 'To cool down, or warm up',
    items: [
      { name: 'Mango Lassi', note: 'Thick, chilled and sweet' },
      { name: 'Masala Tea', note: 'Spiced, milky, pulled hot' },
    ],
  },
]

export const formatPrice = (value: number): string => `S$${value.toFixed(2)}`
