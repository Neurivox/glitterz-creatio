import gallery from './gallery.json'
import type { Occasion, Piece, Review, Step } from './types'

/**
 * Photos live in public/images/<slug>/<slug>-NN.jpg (1200px) and -NN-sm.jpg (640px).
 * Generate them from ./assets with `bash scripts/process-images.sh` (also rewrites gallery.json).
 */
type Slug = keyof typeof gallery
// Relative on purpose (no leading slash): works on a GitHub Pages sub-path and on a custom domain, in SSR and in the browser.
const pad = (n: number) => String(n).padStart(2, '0')
const photo = (slug: Slug, n: number, small = false) => `images/${slug}/${slug}-${pad(n)}${small ? '-sm' : ''}.jpg`
const all = (slug: Slug) => Array.from({ length: gallery[slug] }, (_, i) => photo(slug, i + 1))

const seg = (id: Slug, name: string, blurb: string, coverIndex = 1): Occasion => ({
  id, name, blurb, cover: photo(id, coverIndex, true), photos: all(id), placeholder: false,
})

/** The 8 business segments, in display order. */
const segments: Occasion[] = [
  seg('trousseau-packing', 'Trousseau Packing', 'Sarees, lehengas and gifts arranged in layered trays, trunks and baskets that look like treasure when opened.'),
  seg('ring-platter', 'Ring Platter', 'Engagement ring platters with names, dates and handmade flowers, made to be photographed.'),
  seg('plate-decoration', 'Plate Decoration', 'Beautifully decorated plates and thalis for ceremonies, rituals and gifting.'),
  seg('real-flowers-trousseau-packing', 'Fresh Flowers Trousseau Packing', 'Fresh blooms woven into trousseau trays and baskets for a fragrant, natural look.'),
  seg('event-decoration', 'Event Decoration', 'Entrances, backdrops and tables styled to match your theme.'),
  seg('wedding-umbrella', 'Wedding Umbrella', 'Embellished ceremonial umbrellas finished with flowers and gold details.'),
  seg('wedding-garland', 'Wedding Garland', 'Jaimala and milni malas in roses, pearls and fresh blooms.'),
  seg('resin-art', 'Resin Art', 'Handmade resin keepsakes in custom colours and finishes.'),
  seg('fresh-flower-garland', 'Fresh Flower Garland', 'Garlands of fresh flowers, strung the same day for the sweetest fragrance.'),
  seg('fresh-flower-bouquet', 'Fresh Flower Bouquet', 'Hand-tied fresh bouquets for brides, gifting and celebrations.'),
  seg('decorative-coconut', 'Decorative Coconut', 'Auspicious coconuts dressed with ribbons, flowers and gold for pujas and ceremonies.'),
  seg('baarat-swagat-mala', 'Baarat Swagat Mala', 'Welcome garlands for the baarat, made to make a grand first impression.'),
  seg('toran-bandanvaar', 'Toran / Bandanvaar', 'Door hangings in flowers and beads to bless the entrance.'),
  seg('aarti-thali', 'Aarti Thali', 'Beautifully decorated aarti thalis for weddings, pujas and festive welcomes.'),
]

/** All segments show; ones without photos yet render as WhatsApp-enquiry cards until photos are added. */
export const occasions: Occasion[] = segments

const heroSlide = (slug: Slug, n: number, alt: string) => ({ src: photo(slug, n), alt: `${alt} by Glitterz Creatio, Bengaluru` })

const piece = (slug: Slug, title: string, text: string, n = 2): Piece => ({
  id: slug, title, text, image: photo(slug, n), alt: `${title} by Glitterz Creatio, Bengaluru`,
})

/** Featured rows. Change the last number to pick a different photo (01 to the segment's count). */
export const pieces: Piece[] = [
  piece('ring-platter', 'Ring platters', 'Mirror and acrylic platters with your names and date, framed in handmade flowers and pearls.', 1),
  piece('trousseau-packing', 'Trousseau packing', 'Sarees, lehengas and sherwanis arranged in layered trays that look like treasure when opened.', 2),
  piece('wedding-garland', 'Wedding garlands', 'Rose and pearl jaimala and milni malas with a long-lasting finish for the big walk.', 2),
  piece('wedding-umbrella', 'Wedding umbrellas', 'Ceremonial umbrellas embellished to match your outfits and theme.', 2),
  piece('resin-art', 'Resin art', 'Keepsakes made by hand in colours chosen for you.', 2),
]

export const steps: Step[] = [
  { title: 'Concept', text: 'Tell us the occasion, colours and mood on WhatsApp.' },
  { title: 'Custom design', text: 'We share a design idea for your items and theme.' },
  { title: 'Handcrafted', text: 'Every platter, tray and garland is made by hand in our HSR Layout studio.' },
  { title: 'Delivered', text: 'On time, every time. We have even delivered at 1 am to make the ceremony.' },
]

export const reviews: Review[] = [
  { name: 'Placeholder Customer', occasion: 'Ring Platter', text: 'The ring platter looked straight out of a magazine. Everyone asked who made it!', placeholder: true },
  { name: 'Placeholder Customer', occasion: 'Trousseau Packing', text: 'Trousseau packing was so elegant that my family did not want to open it.', placeholder: true },
  { name: 'Placeholder Customer', occasion: 'Wedding Garland', text: 'Beautiful garlands, on time, and exactly the colours I wanted.', placeholder: true },
  { name: 'Placeholder Customer', occasion: 'Event Decoration', text: 'Such care in every detail. Highly recommended.', placeholder: true },
]

export const site = {
  brand: {
    name: 'Glitterz Creatio',
    tagline: 'Sparkle your memories',
    title: 'Glitterz Creatio | Trousseau Packing, Ring Platters, Wedding Garlands & Resin Art in Bengaluru',
    description:
      'Glitterz Creatio, HSR Layout, Bengaluru: trousseau packing, ring platters, plate decoration, fresh flowers trousseau packing, event decoration, wedding umbrellas, wedding garlands and resin art, fresh flower garlands and bouquets, decorative coconuts, baarat swagat malas, torans and aarti thalis. Rated 4.9 by 107 Google reviews.',
  },
  contact: {
    phone: '+91 99020 11137',
    whatsapp: '919902011137',
    address: '424, Mahaveer Season, 24th Main Rd, ITI Layout, Sector 2, HSR Layout, Bengaluru 560102',
    street: '424, Mahaveer Season, 24th Main Rd, ITI Layout, Sector 2',
    locality: 'HSR Layout, Bengaluru',
    postalCode: '560102',
    hours: 'Open until 7:30 PM',
  },
  instagram: { handle: '@glitterz_creatio', url: 'https://www.instagram.com/glitterz_creatio/' },
  stats: [
    { label: 'Google rating', value: 4.9, decimals: 1, suffix: '★' },
    { label: 'Google reviews', value: 107, decimals: 0, suffix: '' },
    { label: 'Instagram followers', value: 17, decimals: 0, suffix: 'K+' },
    { label: 'Creations delivered', value: 1000, decimals: 0, suffix: '+' },
  ],
  /** Full-bleed hero: 3 panels on desktop, only the first on mobile. Each panel crossfades through its photos. */
  hero: {
    panels: [
      [heroSlide('ring-platter', 1, 'Engagement ring platter with peacock feather and flowers'), heroSlide('trousseau-packing', 1, 'Trousseau packing trays with flowers and tulle'), heroSlide('wedding-garland', 1, 'Pearl and kundan wedding garlands')],
      [heroSlide('event-decoration', 1, 'Fresh flower entrance decoration'), heroSlide('ring-platter', 3, 'Decorated ring platter'), heroSlide('real-flowers-trousseau-packing', 1, 'Fresh flowers and fruit trousseau tiers')],
      [heroSlide('wedding-garland', 2, 'Wedding garland'), heroSlide('trousseau-packing', 3, 'Decorated trousseau tray'), heroSlide('event-decoration', 2, 'Floral event decoration')],
    ],
  },
  instagramGrid: [
    photo('ring-platter', 3, true), photo('wedding-garland', 4, true), photo('trousseau-packing', 4, true),
    photo('resin-art', 3, true), photo('real-flowers-trousseau-packing', 3, true), photo('plate-decoration', 3, true),
  ],
  occasions,
  pieces,
  steps,
  reviews,
}
