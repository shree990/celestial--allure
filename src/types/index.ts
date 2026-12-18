export type Family = 'Floral' | 'Woody' | 'Oriental' | 'Fresh'
export type Volume = 50 | 100
export interface Product {
  id: string
  name: string
  identity: string
  notes: string
  was: number
  now: number
  desc: string
  top: string
  heart: string
  base: string
  families: Family[]
  video: string
  videoLabel: string
  image?: string
  imageAlt?: string
  accent: string
}
export interface CartLine { id: string; vol: Volume; q: number }
