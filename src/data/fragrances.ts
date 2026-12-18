import type { Family, Product, Volume } from '../types'
import goldenMuseVideo from '../assets/videos/golden-muse.mp4'
import velvetBloomVideo from '../assets/videos/velvet-bloom.mp4'
import rougeReignVideo from '../assets/videos/rouge-reign.mp4'
import afterHoursVideo from '../assets/videos/after-hours.mp4'
import royalReserveVideo from '../assets/videos/royal-reserve.mp4'
import goldenMuseImg from '../assets/featured/golden-muse.jpg'
import rougeReignImg from '../assets/featured/rouge-reign.jpg'
import royalReserveImg from '../assets/featured/royal-reserve.jpg'
import orientalImg from '../assets/families/oriental.jpg'
import freshImg from '../assets/families/fresh.jpg'
import floralImg from '../assets/families/floral.jpg'
import woodyImg from '../assets/families/woody.jpg'

export const fmt = (n: number): string => '₹' + n.toLocaleString('en-IN')

export const products: Product[] = [
  {
    id: 'golden-muse',
    families: ['Floral', 'Oriental'],
    name: 'Golden Muse',
    identity: 'Feminine · Elegant · Luxurious',
    notes: 'Jasmine, Amber, Musk',
    was: 799,
    now: 599,
    desc: 'Luminous night-blooming jasmine draped in molten amber and skin-warm musk.',
    top: 'White jasmine, Neroli',
    heart: 'Golden amber, Ylang-ylang',
    base: 'Velvet musk, Cashmere wood',
    video: goldenMuseVideo,
    videoLabel: 'Golden Muse 360-degree perfume bottle animation by Celestial Allure',
    image: goldenMuseImg,
    imageAlt: 'Golden Muse faceted champagne-gold crystal Eau de Parfum bottle by Celestial Allure',
    accent: 'rgba(212, 175, 55, 0.24)',
  },
  {
    id: 'velvet-bloom',
    families: ['Floral', 'Fresh'],
    name: 'Velvet Bloom',
    identity: 'Romantic · Soft · Floral',
    notes: 'Iris, Violet, Vanilla',
    was: 849,
    now: 699,
    desc: 'Powdery Florentine iris and crushed violet veiled in warm Madagascar vanilla.',
    top: 'Violet leaf, Soft pear',
    heart: 'Florentine iris, Heliotrope',
    base: 'Madagascar vanilla, White musk',
    video: velvetBloomVideo,
    videoLabel: 'Velvet Bloom 360-degree perfume bottle animation by Celestial Allure',
    accent: 'rgba(186, 152, 184, 0.22)',
  },
  {
    id: 'rouge-reign',
    families: ['Oriental', 'Floral'],
    name: 'Rouge Reign',
    identity: 'Bold · Bossy · Feminine',
    notes: 'Saffron, Rose, Amber',
    was: 949,
    now: 799,
    desc: 'Commanding red saffron and velvety dark rose anchored by deep resinous amber.',
    top: 'Red saffron, Pink pepper',
    heart: 'Damask rose, Crimson peony',
    base: 'Resinous amber, Benzoin',
    video: rougeReignVideo,
    videoLabel: 'Rouge Reign 360-degree perfume bottle animation by Celestial Allure',
    image: rougeReignImg,
    imageAlt: 'Rouge Reign deep crimson beveled glass Eau de Parfum bottle by Celestial Allure',
    accent: 'rgba(176, 46, 58, 0.26)',
  },
  {
    id: 'after-hours',
    families: ['Woody', 'Oriental'],
    name: 'After Hours',
    identity: 'Masculine · Dark · Powerful',
    notes: 'Woody Notes, Musk, Spice',
    was: 979,
    now: 849,
    desc: 'Smoked dark woods cut with black pepper, warm spice, and magnetic dark musk.',
    top: 'Black pepper, Cardamom',
    heart: 'Charred cedar, Nutmeg',
    base: 'Dark musk, Guaiac wood',
    video: afterHoursVideo,
    videoLabel: 'After Hours 360-degree perfume bottle animation by Celestial Allure',
    accent: 'rgba(166, 106, 53, 0.24)',
  },
  {
    id: 'royal-reserve',
    families: ['Woody', 'Oriental', 'Fresh'],
    name: 'Royal Reserve',
    identity: 'Rich · Classy · Old-Money',
    notes: 'Bergamot, Vetiver, Oud',
    was: 999,
    now: 949,
    desc: 'Crisp Calabrian bergamot and earthy vetiver aged over rare, aristocratic oud.',
    top: 'Calabrian bergamot, Bitter orange',
    heart: 'Haitian vetiver, Orris root',
    base: 'Aged oud, Oakmoss',
    video: royalReserveVideo,
    videoLabel: 'Royal Reserve 360-degree perfume bottle animation by Celestial Allure',
    image: royalReserveImg,
    imageAlt: 'Royal Reserve smoked black and antique-gold decanter Eau de Parfum bottle by Celestial Allure',
    accent: 'rgba(212, 175, 55, 0.28)',
  },
]

export const featuredIds = ['golden-muse', 'rouge-reign', 'royal-reserve']
export const byId = (id: string): Product => products.find(p => p.id === id)!

export const families: { name: Family; blurb: string; image: string; imageAlt: string }[] = [
  {
    name: 'Floral',
    blurb: 'Jasmine, iris and damask rose, worn like silk against the skin.',
    image: floralImg,
    imageAlt: 'Floral fragrance bottle surrounded by fresh white jasmine blossoms',
  },
  {
    name: 'Woody',
    blurb: 'Haitian vetiver, charred cedar and aged oud: grounded and assured.',
    image: woodyImg,
    imageAlt: 'Woody amber fragrance bottle framed by sandalwood and incense smoke',
  },
  {
    name: 'Oriental',
    blurb: 'Amber, saffron and warm spice, rich enough to linger until morning.',
    image: orientalImg,
    imageAlt: 'Oriental amber fragrance bottle with crimson saffron threads and roses',
  },
  {
    name: 'Fresh',
    blurb: 'Calabrian bergamot, violet leaf and clean musk: crisp light through dusk.',
    image: freshImg,
    imageAlt: 'Fresh citrus fragrance bottle surrounded by bergamot fruit, white blossoms, and sunlit water',
  },
]

export const unit = (p: Product, v: Volume) => { const k = v === 50 ? 0.85 : 1; return { now: Math.round(p.now * k), was: Math.round(p.was * k) } }
export const lineKey = (id: string, vol: Volume): string => `${id}-${vol}`
