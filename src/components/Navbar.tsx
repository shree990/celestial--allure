import { useEffect, useState } from 'react'
import { useCart } from '../context/CartContext'
import { useActiveSection } from '../hooks/useScrollReveal'
export const NAV = [['Home', '#home'], ['Collection', '#collection'], ['Our Story', '#story'], ['Contact', '#contact']] as const
const SECTIONS = ['home', 'story', 'collection', 'maison', 'contact']
export function Navbar({ onBag, onMenu }: { onBag(): void; onMenu(): void }) {
  const { count } = useCart()
  const [solid, setSolid] = useState(false)
  const act = useActiveSection(SECTIONS)
  useEffect(() => {
    const f = () => setSolid(window.scrollY > 40)
    f(); window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  return (
    <header><nav className={solid ? 'solid' : ''} aria-label="Primary"><div className="wrap">
      <a href="#home" className="mark">CELESTIAL ALLURE</a>
      <div className="links">{NAV.map(([t, h]) => { const on = act === h.slice(1) || (h === '#story' && act === 'maison'); return <a key={h} href={h} className={on ? 'on' : ''} aria-current={on ? 'true' : undefined}>{t}</a> })}</div>
      <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
        <button className="bagbtn" onClick={onBag} aria-label={`Open shopping bag, ${count} items`}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M5 8h14l-1 12H6L5 8z" /><path d="M9 8V6a3 3 0 016 0v2" /></svg>
          <span className="badge">{count || ''}</span>
        </button>
        <button className="burger" onClick={onMenu} aria-label="Open menu"><svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.2"><path d="M3 8h18M3 16h18" /></svg></button>
      </div>
    </div></nav></header>
  )
}
export function MenuDrawer({ open, onClose }: { open: boolean; onClose(): void }) {
  return (
    <aside className={`drawer${open ? ' open' : ''}`} aria-label="Menu" aria-hidden={!open}>
      <button className="x" onClick={onClose} aria-label="Close menu">×</button>
      {NAV.map(([t, h]) => <a key={h} href={h} onClick={onClose}>{t}</a>)}
    </aside>
  )
}
