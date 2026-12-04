/**
 * SAMPLE reviews for the concept preview. Names are fictional and the text is
 * illustrative. Replace with real, permitted Google reviews before launch.
 */

export type Review = {
  name: string
  rating: number
  text: string
}

export const reviews: Review[] = [
  {
    name: 'Arjun M.',
    rating: 5,
    text: 'The seeraga samba biryani is the real deal: light, fragrant rice and mutton that falls off the bone. Tastes like home.',
  },
  {
    name: 'Priya S.',
    rating: 5,
    text: 'Came for the biryani, stayed for the parotta. Flaky, buttery layers, and the chilli parotta has a proper kick.',
  },
  {
    name: 'Daniel T.',
    rating: 5,
    text: 'First time trying seeraga samba instead of basmati and I’m converted. Friendly staff walked us through the menu.',
  },
  {
    name: 'Farah N.',
    rating: 5,
    text: 'Rare to find biryani this good at 11 pm. Perfect late supper after a long shift: quick service and generous portions.',
  },
  {
    name: 'Karthik R.',
    rating: 5,
    text: 'Chicken 65 biryani is my go-to. Spicy, crisp, and the rice soaks up all that masala. Worth the trip to Clive Street.',
  },
]

export const avatarUrl = (name: string): string =>
  `https://api.dicebear.com/9.x/notionists/svg?seed=${encodeURIComponent(name)}&backgroundColor=f4e9d2`
