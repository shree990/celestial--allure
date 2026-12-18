import { useScrollReveal } from '../hooks/useScrollReveal'
import botanicalsImg from '../assets/botanicals.jpg'

export function Philosophy() {
  const r = useScrollReveal<HTMLDivElement>()
  return (
    <section id="story"><div className="wrap split">
      <div>
        <span className="label">The House</span>
        <h2>Beyond Fragrance. An Identity.</h2>
        <div className="rule" />
        <p>Each Celestial Allure composition begins with a single raw material: Grasse jasmine picked before sunrise, Haitian vetiver, Omani frankincense tears dried in the sun.</p>
        <p>We compose in small batches and let every formula rest for ninety days. The result is a scent that settles into the skin and stays your own.</p>
      </div>
      <div className="slot rv" ref={r}>
        <img src={botanicalsImg} alt="Raw perfumery botanicals including Grasse jasmine, crimson saffron, vetiver roots, Damascus rose petals, and golden amber resin tears" loading="lazy" />
      </div>
    </div></section>
  )
}
