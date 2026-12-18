import { useEffect, useState } from 'react'
import { byId, featuredIds } from '../data/fragrances'
export function VerticalNav() {
  const [on, setOn] = useState(featuredIds[0]), [show, setShow] = useState(false)
  useEffect(() => {
    const f = () => setShow(window.scrollY > window.innerHeight * 0.6)
    f(); window.addEventListener('scroll', f, { passive: true })
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) setOn(e.target.id.slice(2)) }), { rootMargin: '-45% 0px -45% 0px' })
    featuredIds.forEach(id => { const el = document.getElementById(`f-${id}`); if (el) io.observe(el) })
    return () => { window.removeEventListener('scroll', f); io.disconnect() }
  }, [])
  return (
    <nav className={`rail${show ? ' show' : ''}`} aria-label="Fragrances">
      {featuredIds.map(id => <a key={id} href={`#f-${id}`} className={on === id ? 'on' : ''}><span>{byId(id).name}</span></a>)}
    </nav>
  )
}
