import { useCallback, useEffect, useRef, useState } from 'react'
import { useCart } from './context/CartContext'
import { byId } from './data/fragrances'
import type { Family, Volume } from './types'
import { MenuDrawer, Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { Ticker } from './components/Ticker'
import { Philosophy } from './components/Philosophy'
import { Collection } from './components/Collection'
import { FeaturedFragrances } from './components/FeaturedFragrances'
import { VerticalNav } from './components/VerticalNav'
import { Discovery } from './components/Discovery'
import { BrandStory } from './components/BrandStory'
import { ProductModal } from './components/ProductModal'
import { CartDrawer } from './components/CartDrawer'
import { Footer } from './components/Footer'

export default function App() {
  const { add } = useCart()
  const [bag, setBag] = useState(false), [menu, setMenu] = useState(false)
  const [view, setView] = useState<string | null>(null), [toast, setToast] = useState('')
  const [fam, setFam] = useState<Family | null>(null)
  const timer = useRef<number>()
  const notify = useCallback((m: string) => { setToast(m); window.clearTimeout(timer.current); timer.current = window.setTimeout(() => setToast(''), 1800) }, [])
  const addItem = (id: string, vol: Volume = 100, q = 1) => { add(id, vol, q); notify(`${byId(id).name} added to bag`) }
  const closeAll = () => { setBag(false); setMenu(false) }
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') { setBag(false); setMenu(false); setView(null) } }
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k)
  }, [])
  return (
    <>
      <a className="skip" href="#collection">Skip to the collection</a>
      <Navbar onBag={() => setBag(true)} onMenu={() => setMenu(true)} />
      <div className={`scrim${bag || menu ? ' open' : ''}`} onClick={closeAll} />
      <MenuDrawer open={menu} onClose={closeAll} />
      <CartDrawer open={bag} onClose={closeAll} />
      <ProductModal id={view} onClose={() => setView(null)} onAdd={addItem} />
      <main>
        <Hero /><Ticker /><Philosophy />
        <Collection active={fam} onView={setView} onAdd={addItem} />
        <FeaturedFragrances onView={setView} />
        <Discovery active={fam} onSelect={setFam} />
        <BrandStory />
      </main>
      <Footer /><VerticalNav />
      <div className={`toast${toast ? ' on' : ''}`} role="status">{toast}</div>
    </>
  )
}
