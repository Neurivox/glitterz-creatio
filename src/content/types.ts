export interface Occasion {
  id: string
  name: string
  blurb: string
  cover: string
  photos: string[]
  placeholder: boolean
}
export interface Piece { id: string; title: string; text: string; image: string; alt: string }
export interface Step { title: string; text: string }
export interface Review { name: string; occasion: string; text: string; placeholder: boolean }
