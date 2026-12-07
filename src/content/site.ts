import type { Occasion, Piece, Review, Step } from './types'

/** Placeholder stock photos — replace with real work in /public/images. */
export const img = (id: string, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=70`

const P = {
  rose: '1490750967868-88aa4486c946', bloom: '1487530811176-3780de880c2d', peony: '1478146896981-b80fe463b330',
  bouquet: '1507290439931-a861b5a38200', gift: '1513201099705-a9746e1e201f', box: '1549465220-1a8b9238cd48',
  gift2: '1512909006721-3d6018887383', gift3: '1607344645866-009c320b63e0', party: '1530103862676-de8c9debad1d',
  cake: '1464347744102-11db6282f854', wed1: '1519225421980-715cb0215aed', wed2: '1522673607200-164d1b6ce486',
  table: '1511285560929-80b456fea0bc', arch: '1465495976277-4387d4b0b4c6', ring: '1606800052052-a08af7148866',
  rings: '1519741497674-611481863552', fl1: '1523438885200-e635ba2c371e', fl2: '1457089328109-e5d9bd499191',
  fl3: '1455659817273-f96807779a8a', fl4: '1525310072745-f49212b5ac6d', fl5: '1561181286-d3fee7d55364',
  wed3: '1469371670807-013ccf25f16a', wed4: '1583939003579-730e3918a45a', wed5: '1515934751635-c81c6bc9a2d8',
  fl6: '1520854221256-17451cc331bf', fl7: '1526047932273-341f2a7631f9', gift4: '1558636508-e0db3814bd1d',
  candle: '1481391243133-f96216dcb5d2', deco: '1522748906645-95d8adfd52c7', deco2: '1517457373958-b7bdd4587205',
  deco3: '1519671482749-fd09be7ccebf', deco4: '1487700160041-babef9c3cb55', deco5: '1563241527-3004b7be0ffd',
  fl8: '1490806843957-31f4c9a91c65', fl9: '1502920917128-1aa500764cbd', fl10: '1508610048659-a06b669e3321',
  fl11: '1498049794561-7780e7231661',
}
const set = (...ids: string[]) => ids.map((i) => img(i))

export const occasions: Occasion[] = [
  { id: 'engagement', name: 'Engagement', blurb: 'Ring platters and ceremony trays, hand-finished with blooms, mirrors and gold.', cover: img(P.rings, 1000), photos: set(P.rings, P.ring, P.wed1, P.fl1, P.rose, P.bloom), placeholder: true },
  { id: 'wedding', name: 'Wedding', blurb: 'Jaimala, shagun envelopes and entry décor made to match your colours.', cover: img(P.wed2, 1000), photos: set(P.wed2, P.arch, P.table, P.wed3, P.wed4, P.wed5), placeholder: true },
  { id: 'trousseau', name: 'Trousseau', blurb: 'Saree, lehenga and sherwani trays, trunks and baskets packed like a gift.', cover: img(P.box, 1000), photos: set(P.box, P.gift2, P.gift3, P.fl2, P.gift4, P.deco), placeholder: true },
  { id: 'baby-shower', name: 'Baby Shower', blurb: 'Soft pastel hampers and return gifts that feel as sweet as the occasion.', cover: img(P.peony, 1000), photos: set(P.peony, P.fl3, P.fl4, P.party, P.deco2), placeholder: true },
  { id: 'housewarming', name: 'Housewarming', blurb: 'Auspicious thalis, kalash and gift baskets to bless a new home.', cover: img(P.candle, 1000), photos: set(P.candle, P.deco3, P.fl5, P.gift, P.fl6), placeholder: true },
  { id: 'naming-ceremony', name: 'Naming Ceremony', blurb: 'Cradle-side décor and keepsake hampers for a baby’s first celebration.', cover: img(P.fl7, 1000), photos: set(P.fl7, P.deco4, P.fl8, P.bouquet, P.party), placeholder: true },
  { id: 'birthday', name: 'Birthday', blurb: 'Playful, sparkling hampers wrapped for the birthday star.', cover: img(P.cake, 1000), photos: set(P.cake, P.party, P.gift, P.fl9, P.gift3), placeholder: true },
  { id: 'festive-corporate', name: 'Festive & Corporate', blurb: 'Dry fruit trays, chocolate boxes and festive hampers in bulk, beautifully branded.', cover: img(P.gift4, 1000), photos: set(P.gift4, P.deco5, P.fl10, P.gift2, P.fl11, P.box), placeholder: true },
]

export const pieces: Piece[] = [
  { id: 'ring-platters', title: 'Engagement ring platters', text: 'Mirror and acrylic platters with your names and date, framed in handmade flowers and pearls.', image: img(P.rings, 1100), alt: 'Engagement ring platter with flower wreath (placeholder)' },
  { id: 'trousseau-trunks', title: 'Trousseau trunks & trays', text: 'Sarees, lehengas and sherwanis arranged in layered trays that look like treasure when opened.', image: img(P.box, 1100), alt: 'Trousseau gift tray with ribbons (placeholder)' },
  { id: 'malas', title: 'Jaimala & milni malas', text: 'Fresh-look rose and pearl garlands with a long-lasting finish for the big walk.', image: img(P.rose, 1100), alt: 'Rose and pearl wedding garland (placeholder)' },
  { id: 'shagun', title: 'Shagun envelopes & boxes', text: 'Small details, big impact: embellished envelopes and boxes for blessings and gifts.', image: img(P.gift3, 1100), alt: 'Decorated shagun gift box (placeholder)' },
  { id: 'hampers', title: 'Hampers for every occasion', text: 'Dry fruits, chocolates, candles and keepsakes, packed to be photographed.', image: img(P.gift2, 1100), alt: 'Festive gift hamper with ribbon (placeholder)' },
]

export const steps: Step[] = [
  { title: 'Concept', text: 'Tell us the occasion, colours and mood on WhatsApp.' },
  { title: 'Custom design', text: 'We share a design idea for your items and theme.' },
  { title: 'Handcrafted', text: 'Every platter, tray and garland is made by hand in our HSR Layout studio.' },
  { title: 'Delivered', text: 'On time, every time. We have even delivered at 1 am to make the ceremony.' },
]

export const reviews: Review[] = [
  { name: 'Placeholder Customer', occasion: 'Engagement', text: 'The ring platter looked straight out of a magazine. Everyone asked who made it!', placeholder: true },
  { name: 'Placeholder Customer', occasion: 'Wedding', text: 'Trousseau packing was so elegant that my family did not want to open it.', placeholder: true },
  { name: 'Placeholder Customer', occasion: 'Baby Shower', text: 'Beautiful hampers, on time, and exactly the pastel theme I wanted.', placeholder: true },
  { name: 'Placeholder Customer', occasion: 'Housewarming', text: 'Such care in every detail. Highly recommended for gifting.', placeholder: true },
]

export const site = {
  brand: {
    name: 'Glitterz Creatio',
    tagline: 'sparkle your memories',
    title: 'Glitterz Creatio | Trousseau Packing, Engagement Ring Platters & Wedding Hampers in Bengaluru',
    description:
      'Glitterz Creatio is a Bengaluru studio in HSR Layout for trousseau packing, engagement ring platters, wedding & baby shower hampers, malas and festive gifting. Rated 4.9 by 107 Google reviews.',
  },
  contact: {
    phone: '+91 99020 11137',
    whatsapp: '919902011137',
    address: 'Flat No 424, Mahaveer Season Apartment, 24th Main Rd, ITI Layout, Sector 2, HSR Layout, Bengaluru 560102',
    street: 'Flat No 424, Mahaveer Season Apartment, 24th Main Rd, ITI Layout, Sector 2',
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
  hero: { image: img(P.rings, 1400), alt: 'Engagement ring platter with ivory flowers (placeholder)' },
  instagramGrid: set(P.rose, P.fl1, P.gift, P.arch, P.fl3, P.box),
  occasions,
  pieces,
  steps,
  reviews,
}
