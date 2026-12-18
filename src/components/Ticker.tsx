const W = ['Grasse jasmine', 'Florentine iris', 'Red saffron', 'Damask rose', 'Haitian vetiver', 'Aged oud', 'Calabrian bergamot', 'Warm amber']
export function Ticker() {
  return <div className="ticker" aria-hidden="true"><div>{[...W, ...W].map((w, i) => <span key={i}>{w}</span>)}</div></div>
}
