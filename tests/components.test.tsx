import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { Counter } from '../src/components/motion/Counter'
import { SafeImage } from '../src/components/ui/SafeImage'
import { Lightbox } from '../src/sections/Lightbox'
import { waLink } from '../src/lib/whatsapp'
import type { Occasion } from '../src/content/types'

const occ: Occasion = { id: 'x', name: 'Baby Shower', blurb: '', cover: 'c.jpg', photos: ['a.jpg', 'b.jpg', 'c.jpg'], placeholder: false }

describe('Counter', () => {
  it('renders the final value in static HTML', () => {
    render(<Counter to={107} />)
    expect(screen.getByText('107')).toBeTruthy()
  })
})

describe('SafeImage', () => {
  it('is lazy and survives an error', () => {
    render(<SafeImage src="x.jpg" alt="pic" />)
    const img = screen.getByAltText('pic')
    expect(img.getAttribute('loading')).toBe('lazy')
    fireEvent.error(img)
    expect(screen.getByRole('img', { name: 'pic' })).toBeTruthy()
  })
})

describe('Lightbox', () => {
  it('navigates, closes on Escape and links enquiry', () => {
    const onClose = vi.fn()
    render(<Lightbox occasion={occ} onClose={onClose} />)
    expect(screen.getByRole('img').getAttribute('src')).toBe('a.jpg')
    fireEvent.keyDown(window, { key: 'ArrowRight' })
    expect(screen.getByRole('img').getAttribute('src')).toBe('b.jpg')
    fireEvent.keyDown(window, { key: 'Escape' })
    expect(onClose).toHaveBeenCalled()
    expect(screen.getByText('Enquire about this').getAttribute('href')).toBe(waLink('Baby Shower'))
  })
})
