/**
 * Real business data for Chola Cafe.
 * Everything customer-facing about the business (address, hours, links, rating)
 * comes from this file only. Do not add details that haven't been confirmed.
 */

const WHATSAPP_NUMBER = '6584544404'

export const business = {
  name: 'Chola Cafe',
  tagline: 'Biryani worth crossing the island for.',
  speciality:
    'Seeraga samba dum biryani, South Indian style, made with small-grain seeraga samba rice instead of basmati. Chicken and mutton options.',

  address: {
    street: '20 Clive Street',
    postalCode: '209778',
    city: 'Singapore',
    country: 'SG',
    area: 'Little India',
    full: '20 Clive Street, Singapore 209778',
  },

  phone: {
    display: '+65 8454 4404',
    tel: '+6584544404',
  },

  hours: {
    display: 'Daily 12:30 pm – 12:00 am (midnight)',
    days: 'Every day',
    time: '12:30 pm – 12:00 am',
    opens: '12:30',
    closes: '24:00',
  },

  rating: {
    value: 4.8,
    count: 578,
    asOf: 'Dec 2026',
    label: '★ 4.8 on Google',
  },

  geo: {
    latitude: 1.3053029,
    longitude: 103.8522395,
  },

  links: {
    whatsapp:
      'https://wa.me/6584544404?text=Hi%20Chola%20Cafe!%20I%27d%20like%20to%20order%20%2F%20reserve%20a%20table.',
    googleMaps: 'https://www.google.com/maps/place/?q=place_id:ChIJxf_ZdSYZ2jERWHDSce6Gwow',
    foodpanda:
      'https://www.foodpanda.sg/restaurant/rna0/chola-cafe-and-restaurant-pte-ltd-clive-street',
    chope: 'https://www.chope.co/singapore-restaurants/restaurant/chola-cafe-restaurant',
    mapEmbed:
      'https://www.google.com/maps?q=Chola%20Cafe%2C%2020%20Clive%20Street%2C%20Singapore%20209778&output=embed',
  },

  siteUrl: 'https://chola-cafe.vercel.app',
} as const

/** WhatsApp deep link with a prefilled order for one dish. */
export function whatsappOrderLink(dish: string): string {
  const text = `Hi Chola Cafe! I'd like to order: ${dish}`
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
}
