import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { CartLine, Volume } from '../types'
import { byId, lineKey, products, unit } from '../data/fragrances'

interface CartCtx { lines: CartLine[]; count: number; subtotal: number; savings: number; add(id: string, vol?: Volume, q?: number): void; inc(k: string): void; dec(k: string): void; remove(k: string): void; clear(): void }
const Ctx = createContext<CartCtx | null>(null)
const KEY = 'ca-cart-v2'
const is = (k: string) => (l: CartLine) => lineKey(l.id, l.vol) === k

function load(): CartLine[] {
  try {
    const a = JSON.parse(localStorage.getItem(KEY) ?? '[]') as CartLine[]
    return a.filter(l => products.some(p => p.id === l.id) && (l.vol === 50 || l.vol === 100) && l.q > 0)
  } catch { return [] }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>(load)
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(lines)) } catch { /* storage unavailable */ } }, [lines])
  const value = useMemo<CartCtx>(() => ({
    lines,
    count: lines.reduce((a, l) => a + l.q, 0),
    subtotal: lines.reduce((a, l) => a + unit(byId(l.id), l.vol).now * l.q, 0),
    savings: lines.reduce((a, l) => { const u = unit(byId(l.id), l.vol); return a + (u.was - u.now) * l.q }, 0),
    add: (id, vol = 100, q = 1) => setLines(ls => { const k = lineKey(id, vol); return ls.some(is(k)) ? ls.map(l => is(k)(l) ? { ...l, q: l.q + q } : l) : [...ls, { id, vol, q }] }),
    inc: k => setLines(ls => ls.map(l => is(k)(l) ? { ...l, q: l.q + 1 } : l)),
    dec: k => setLines(ls => ls.flatMap(l => !is(k)(l) ? [l] : l.q > 1 ? [{ ...l, q: l.q - 1 }] : [])),
    remove: k => setLines(ls => ls.filter(l => !is(k)(l))),
    clear: () => setLines([]),
  }), [lines])
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useCart(): CartCtx {
  const c = useContext(Ctx)
  if (!c) throw new Error('useCart must be used inside CartProvider')
  return c
}
