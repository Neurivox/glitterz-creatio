import { describe, expect, it } from 'vitest'
import { waLink } from '../src/lib/whatsapp'

describe('waLink', () => {
  it('uses generic message with no occasion', () => {
    expect(waLink()).toBe(
      'https://wa.me/919902011137?text=' +
        encodeURIComponent("Hi Glitterz Creatio, I'd like to enquire about your packing and hampers."),
    )
  })
  it('encodes special characters in occasion', () => {
    expect(waLink('Baby Shower & Naming')).toContain('Baby%20Shower%20%26%20Naming')
  })
})
