import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { site } from '../src/content/site'
import gallery from '../src/content/gallery.json'

describe('content', () => {
  it('has one unique occasion per photo set with string photos', () => {
    const total = Object.keys(gallery).length
    expect(total).toBeGreaterThanOrEqual(14)
    expect(site.occasions).toHaveLength(total)
    expect(new Set(site.occasions.map((o) => o.id)).size).toBe(total)
    site.occasions.forEach((o) => o.photos.forEach((p) => expect(typeof p).toBe('string')))
  })
  it('uses the correct brand spelling and hides owner name', () => {
    expect(site.brand.name).toBe('Glitterz Creatio')
    const blob = JSON.stringify(site) + readFileSync('index.html', 'utf8')
    expect(blob).not.toMatch(/Glitterzz/)
    expect(blob).not.toMatch(/Neha/)
  })
  it('has unique alt text for every piece', () => {
    expect(new Set(site.pieces.map((p) => p.alt)).size).toBe(site.pieces.length)
  })
})
