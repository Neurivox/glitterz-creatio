import { site } from '../content/site'

export function waLink(occasion?: string): string {
  const msg = occasion
    ? `Hi Glitterz Creatio, I'd like to enquire about ${occasion} packing.`
    : `Hi Glitterz Creatio, I'd like to enquire about your packing and hampers.`
  return `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(msg)}`
}
