import { useEffect, useState } from 'react'
import { useCart } from '../context/CartContext'
import { byId, fmt, lineKey, unit } from '../data/fragrances'
type Step = 'bag' | 'review' | 'done'
export function CartDrawer({ open, onClose }: { open: boolean; onClose(): void }) {
  const { lines, subtotal, savings, inc, dec, remove, clear } = useCart()
  const [step, setStep] = useState<Step>('bag')
  useEffect(() => { if (!open) { const t = window.setTimeout(() => setStep('bag'), 500); return () => window.clearTimeout(t) } }, [open])
  const ghost = { background: 'none', border: 0, color: 'var(--text-muted)', textAlign: 'right', fontSize: 12 } as const
  return (
    <aside className={`bag${open ? ' open' : ''}`} aria-label="Shopping bag" aria-hidden={!open}>
      <button className="x" onClick={onClose} aria-label="Close bag">×</button>
      {step === 'done' ? (<>
        <h3>Order confirmed</h3>
        <p className="empty" style={{ flex: 1 }}>Thank you. This is a demo checkout, so no payment was taken. Your fragrances would arrive in signature gift packaging within three to five days.</p>
        <button className="cta fill" onClick={onClose}>Continue exploring</button>
      </>) : (<>
        <h3>{step === 'bag' ? 'Your bag' : 'Review your order'}</h3>
        <div className="items">
          {lines.length === 0 && <p className="empty">Your bag is empty. Choose a fragrance from the collection to begin.</p>}
          {lines.map(l => { const p = byId(l.id), k = lineKey(l.id, l.vol), u = unit(p, l.vol); return (
            <div className="it" key={k}>
              <h4>{p.name} <span className="empty" style={{ fontSize: 12 }}>{l.vol} ml</span></h4><b style={{ fontWeight: 400 }}>{fmt(u.now * l.q)}</b>
              {step === 'bag' ? (<>
                <div className="qty"><button onClick={() => dec(k)} aria-label={`Decrease ${p.name}`}>−</button>{l.q}<button onClick={() => inc(k)} aria-label={`Increase ${p.name}`}>+</button></div>
                <button onClick={() => remove(k)} style={ghost}>Remove</button>
              </>) : <span className="empty">Quantity {l.q}</span>}
            </div>) })}
        </div>
        <div>
          {savings > 0 && <div className="row"><span>You save</span><b>{fmt(savings)}</b></div>}
          {step === 'review' && <div className="row"><span>Shipping</span><b>Complimentary</b></div>}
          <div className="tot"><span>{step === 'bag' ? 'Subtotal' : 'Total'}</span><b style={{ fontWeight: 400 }}>{fmt(subtotal)}</b></div>
          {step === 'bag'
            ? <button className="cta fill" disabled={!lines.length} onClick={() => setStep('review')}>Review order</button>
            : <><button className="cta fill" onClick={() => { clear(); setStep('done') }}>Confirm order</button><button className="cta" style={{ marginTop: 12 }} onClick={() => setStep('bag')}>Back to bag</button></>}
        </div>
      </>)}
    </aside>
  )
}
