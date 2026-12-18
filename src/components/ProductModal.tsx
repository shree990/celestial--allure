import { useEffect, useRef, useState } from 'react'
import type { Volume } from '../types'
import { byId, fmt, unit } from '../data/fragrances'
import { SilentVideo } from './SilentVideo'

export function ProductModal({ id, onClose, onAdd }: { id: string | null; onClose(): void; onAdd(id: string, vol: Volume, q: number): void }) {
  const p = id ? byId(id) : null
  const [vol, setVol] = useState<Volume>(100), [q, setQ] = useState(1)
  const btn = useRef<HTMLButtonElement>(null)
  useEffect(() => { if (id) { setVol(100); setQ(1); btn.current?.focus() } }, [id])
  const u = p ? unit(p, vol) : null
  return (
    <div className={`modal${p ? ' open' : ''}`} role="dialog" aria-modal="true" aria-label={p?.name} onClick={e => { if (e.target === e.currentTarget) onClose() }}>
      {p && u && <div className="box">
        <button className="x" ref={btn} onClick={onClose} aria-label="Close">×</button>
        <div className="modal-head">
          <div className="slot modal-thumb"><SilentVideo key={p.id} src={p.video} preload="auto" aria-label={p.videoLabel} /></div>
          <div>
            <div className="label">{p.identity}</div>
            <h3>{p.name}</h3>
            <p className="modal-notes">{p.notes}</p>
          </div>
        </div>
        <p>{p.desc} Composed in Grasse and rested for ninety days before bottling, it opens luminous and settles into a long, personal trail.</p>
        <div className="pyr">{([['Top', p.top], ['Heart', p.heart], ['Base', p.base]] as const).map(([k, v]) => <div key={k}><b className="label" style={{ alignSelf: 'center' }}>{k}</b><span>{v}</span></div>)}</div>
        <div className="opts" role="group" aria-label="Volume">
          {([50, 100] as const).map(v => <button key={v} className="opt" aria-pressed={vol === v} onClick={() => setVol(v)}>{v} ml</button>)}
          <div className="qty" style={{ marginLeft: 'auto' }}><button onClick={() => setQ(Math.max(1, q - 1))} aria-label="Decrease quantity">−</button>{q}<button onClick={() => setQ(Math.min(9, q + 1))} aria-label="Increase quantity">+</button></div>
        </div>
        <div className="price" style={{ marginBottom: 24 }}><s>{fmt(u.was)}</s><b>{fmt(u.now)}</b></div>
        <button className="cta fill" style={{ width: '100%' }} onClick={() => { onAdd(p.id, vol, q); onClose() }}>Add to bag</button>
      </div>}
    </div>
  )
}
