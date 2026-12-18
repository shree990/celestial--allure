import { useState, type FormEvent } from 'react'
export function Footer() {
  const [email, setEmail] = useState(''), [tried, setTried] = useState(false), [ok, setOk] = useState(false)
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)
  const bad = (email !== '' || tried) && !valid
  const submit = (e: FormEvent) => { e.preventDefault(); setTried(true); if (valid) setOk(true) }
  const ic = { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.3 } as const
  return (
    <footer id="contact"><div className="wrap">
      <div className="fgrid">
        <div><div className="mark" style={{ marginBottom: 10 }}>CELESTIAL ALLURE</div><p>A Fragrance for Every Side of You.</p>
          <div className="soc">
            <a href="#contact" aria-label="Instagram"><svg {...ic}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r=".6" fill="currentColor" /></svg></a>
            <a href="#contact" aria-label="Pinterest"><svg {...ic}><circle cx="12" cy="12" r="9" /><path d="M10.5 20l2-8M9.5 12.5c-.5-3 3-4.5 4.5-3 1.4 1.5.2 4.5-2 4.5-.8 0-1.2-.5-1.2-.5" /></svg></a>
          </div>
        </div>
        <form onSubmit={submit} noValidate>
          <label htmlFor="nl" className="label">Letters from the Manor</label>
          <p className="nl-desc">Private invitations to limited-batch releases, seasonal compositions, and notes from our perfumery atelier.</p>
          {ok ? <p className="msg ok" role="status">Thank you. Your first letter from the Manor arrives soon.</p> : (<>
            <div className="news"><input id="nl" type="email" placeholder="Your email address" value={email} onChange={e => setEmail(e.target.value)} aria-invalid={bad} aria-describedby="nl-msg" autoComplete="email" /><button className="cta fill" type="submit">Subscribe</button></div>
            <p id="nl-msg" className="msg err" role="status">{bad ? 'Enter a valid email address, such as name@example.com.' : ''}</p>
          </>)}
        </form>
      </div>
      <div className="fbar"><div className="flinks"><a href="#story">About</a><a href="#contact">Contact</a><a href="#contact">Privacy Policy</a><a href="#contact">Terms &amp; Conditions</a></div><span>© {new Date().getFullYear()} Celestial Allure. All rights reserved.</span></div>
      <p className="credit">Crafted with elegance by <strong>SHREEMAI MUNGI</strong></p>
    </div></footer>
  )
}
