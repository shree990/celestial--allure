import type { Family } from '../types'
import { families, products } from '../data/fragrances'
import { useScrollReveal } from '../hooks/useScrollReveal'
export function Discovery({ active, onSelect }: { active: Family | null; onSelect(f: Family | null): void }) {
  const r = useScrollReveal<HTMLDivElement>()
  const n = active ? products.filter(p => p.families.includes(active)).length : 0
  return (
    <section id="discovery"><div className="wrap">
      <div className="head rv" ref={r}><div><span className="label">Discovery</span><h2>Find Your Signature Scent.</h2></div><p style={{ color: 'var(--text-muted)', maxWidth: '36ch' }}>Choose a family and the matching fragrances light up in the collection.</p></div>
      <div className="fam">
        {families.map(f => (
          <button key={f.name} className={`fam-card${active === f.name ? ' on' : ''}`} aria-pressed={active === f.name} onClick={() => onSelect(active === f.name ? null : f.name)}>
            <div className="slot" style={{ aspectRatio: '3/2' }}>
              <img src={f.image} alt={f.imageAlt} loading="lazy" />
            </div>
            <h3>{f.name}</h3><p>{f.blurb}</p>
          </button>
        ))}
      </div>
      <p className="hint" role="status">{active ? <>{n} fragrances in the {active} family.<a href="#collection">View in the collection</a><button onClick={() => onSelect(null)}>Clear selection</button></> : 'No family selected.'}</p>
    </div></section>
  )
}
