import type { Family } from '../types'
import { products } from '../data/fragrances'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { ProductCard } from './ProductCard'

export function Collection({ active, onView, onAdd }: { active: Family | null; onView(id: string): void; onAdd(id: string): void }) {
  const r = useScrollReveal<HTMLDivElement>()
  return (
    <section id="collection" style={{ background: 'linear-gradient(180deg,var(--bg-primary),#0f0d0a)' }}>
      <div className="wrap">
        <div className="head rv" ref={r}>
          <div>
            <span className="label">Signature Collection</span>
            <h2>Five Signature Fragrances</h2>
          </div>
          <p style={{ color: 'var(--text-muted)', maxWidth: '38ch' }}>
            A Fragrance for Every Side of You. Eau de Parfum, 100 ml — hand-poured and numbered.
          </p>
        </div>
        <div className="grid collection-grid">
          {products.map(p => (
            <ProductCard
              key={p.id}
              p={p}
              dim={!!active && !p.families.includes(active)}
              onView={onView}
              onAdd={onAdd}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
