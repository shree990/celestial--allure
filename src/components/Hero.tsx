import heroVideo from '../assets/videos/celestial-allure-main.mp4'
import { SilentVideo } from './SilentVideo'

export function Hero() {
  return (
    <section className="hero" id="home" aria-label="Introduction">
      <div className="media">
        <SilentVideo src={heroVideo} preload="auto" aria-hidden="true" />
      </div>
      <div className="wrap hero-wrap">
        <div className="in">
          <h1>Elysian Scents.<em>Prestige Unveiled.</em></h1>
          <p>Discover the art of extraordinary fragrance, where timeless elegance meets the essence of exclusivity.</p>
          <div className="ctas"><a className="cta fill" href="#collection">Discover the Collection</a><a className="cta" href="#story">Explore Our Story</a></div>
        </div>
      </div>
    </section>
  )
}
