import { byId, featuredIds, fmt } from '../data/fragrances'
import { useScrollReveal } from '../hooks/useScrollReveal'

function Row({ id, flip, onView }: { id: string; flip: boolean; onView(id: string): void }) {
  const p = byId(id), r = useScrollReveal<HTMLDivElement>()
  return (
    <div className={`feat card rv${flip ? ' flip' : ''}`} id={`f-${id}`} ref={r} style={{ background: 'none', border: 0, padding: 0, backdropFilter: 'none' }}>
      <div className="slot wide feat-photo">
        <img src={p.image} alt={p.imageAlt ?? p.name} loading="lazy" />
      </div>
      <div>
        <span className="label">Featured fragrance · {p.identity}</span><h3>{p.name}</h3><p>{p.desc}</p>
        <div className="pyr">
          {([['Top', p.top], ['Heart', p.heart], ['Base', p.base]] as const).map(([k, v]) => <div key={k}><b className="label" style={{ alignSelf: 'center' }}>{k}</b><span>{v}</span></div>)}
        </div>
        <div className="price"><s>{fmt(p.was)}</s><b>{fmt(p.now)}</b></div>
        <button className="cta fill" onClick={() => onView(id)}>Explore fragrance</button>
      </div>
    </div>
  )
}

export function FeaturedFragrances({ onView }: { onView(id: string): void }) {
  return <section id="featured"><div className="wrap">{featuredIds.map((id, i) => <Row key={id} id={id} flip={i % 2 === 1} onView={onView} />)}</div></section>
}
