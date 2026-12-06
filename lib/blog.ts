export type BlogPost = {
  slug: string
  title: string
  excerpt: string
  date: string // YYYY-MM-DD
  image: string
  imageAlt: string
  body: { heading?: string; text: string }[]
}

export const posts: BlogPost[] = [
  {
    slug: 'bridal-makeup-timeline',
    title: 'Your bridal makeup timeline: what to do and when',
    excerpt: 'A simple month-by-month plan, from booking your artist to the wedding morning.',
    date: '2026-12-01',
    image: '/images/gallery-1.png',
    imageAlt: 'Bride with finished bridal makeup',
    body: [
      {
        text: 'A calm wedding morning begins months earlier. This timeline covers the steps most brides find useful. Adjust it to your own date.',
      },
      {
        heading: '6 to 9 months before',
        text: 'Book your makeup artist, especially if your wedding falls in peak season. Share your wedding date, venue and the ceremonies you want covered, so the right dates are held for you.',
      },
      {
        heading: '2 to 3 months before',
        text: 'Start a simple skin routine and book your trial. Bring photos of looks you like, your outfit colours and your jewellery, so your artist can plan around them.',
      },
      {
        heading: 'The last month',
        text: 'Avoid trying new products or treatments close to the wedding. If you want a facial or any treatment, have it well in advance so your skin has time to settle.',
      },
      {
        heading: 'The wedding morning',
        text: 'Arrive with clean, moisturised skin and wear a front-opening top so your look is not disturbed when you change. Eat something light and drink water. Allow plenty of time, and let your artist set the schedule.',
      },
    ],
  },
  {
    slug: 'skin-prep-before-the-wedding',
    title: 'Skin preparation before the wedding: keep it simple',
    excerpt: 'Gentle habits that help your makeup sit well, without risky last-minute changes.',
    date: '2026-12-03',
    image: '/images/gallery-2.png',
    imageAlt: 'Close-up of bridal makeup on glowing skin',
    body: [
      {
        text: 'Makeup looks best on skin that is calm and hydrated. The good news is that the basics matter more than any special product.',
      },
      {
        heading: 'Stick to a gentle routine',
        text: 'Cleanse, moisturise and use sunscreen every day. Drink enough water and get regular sleep. Consistency over several weeks beats any quick fix.',
      },
      {
        heading: 'Avoid surprises',
        text: 'Do not start strong new products or treatments just before the wedding. Always patch test anything new, and keep any treatment well away from your wedding week.',
      },
      {
        heading: 'Talk to a professional about concerns',
        text: 'If you have a specific skin concern or sensitivity, speak to a dermatologist early. Tell your makeup artist about any allergies at your consultation, so she can choose suitable products.',
      },
    ],
  },
  {
    slug: 'choosing-your-saree-drape',
    title: 'How to choose the right saree drape for your ceremony',
    excerpt: 'Fabric, comfort and movement: what to think about before your drape is decided.',
    date: '2026-12-05',
    image: '/images/service-saree.png',
    imageAlt: 'Bridal saree pleats being arranged',
    body: [
      {
        text: 'A saree drape is more than style. You will sit, walk, perform rituals and dance in it, so comfort matters as much as looks.',
      },
      {
        heading: 'Think about the fabric',
        text: 'A heavy silk holds pleats well but needs careful pinning. A lighter fabric moves more easily. Your draper can suggest what works for your saree.',
      },
      {
        heading: 'Match the drape to the ceremony',
        text: 'Consider how long you will stand, sit and travel. Some drapes suit a long ritual day, while others suit a short reception. Share your schedule with your draper.',
      },
      {
        heading: 'Rehearse at your trial',
        text: 'Bring the saree, blouse, petticoat and footwear you will wear on the day. Practising the full drape helps you check comfort and fix any pin or length problem in advance.',
      },
    ],
  },
]

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug)
}

export function formatPostDate(date: string) {
  return new Date(date).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}