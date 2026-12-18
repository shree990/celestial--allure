import type { CSSProperties, PointerEvent } from 'react'
import type { Product } from '../types'
import { fmt } from '../data/fragrances'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { SilentVideo } from './SilentVideo'

export function ProductCard({ p, dim, onView, onAdd }: { p: Product; dim: boolean; onView(id: string): void; onAdd(id: string): void }) {
  const ref = useScrollReveal<HTMLElement>()
  const move = (e: PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
  }
  const style = { '--card-glow': p.accent } as CSSProperties
  return (
    <article className={`card rv${dim ? ' dim' : ''}`} ref={ref} style={style} onPointerMove={move}>
      <div className="slot">
        <SilentVideo src={p.video} preload="auto" aria-label={p.videoLabel} />
      </div>
      <span className="card-id">{p.identity}</span>
      <h3>{p.name}</h3>
      <p className="card-desc">{p.desc}</p>
      <p className="profile"><span>Notes:</span> {p.notes}</p>
      <div className="meta">
        <span className="rating">★ 5.0</span>
        <span className="price"><s>{fmt(p.was)}</s><b>{fmt(p.now)}</b></span>
      </div>
      <div className="row2">
        <button className="cta" onClick={() => onView(p.id)}>View details</button>
        <button className="cta fill" onClick={() => onAdd(p.id)}>Add to bag</button>
      </div>
    </article>
  )
}
