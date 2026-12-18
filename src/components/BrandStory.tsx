import { useScrollReveal } from '../hooks/useScrollReveal'
import backgroundAnimation from '../assets/videos/background-animation.mp4'
import { SilentVideo } from './SilentVideo'

export function BrandStory() {
  const r = useScrollReveal<HTMLDivElement>()
  return (
    <section id="maison"><div className="wrap">
      <div className="brandbox rv" ref={r}>
        <SilentVideo src={backgroundAnimation} preload="auto" aria-hidden="true" />
        <div className="tx">
          <h2>Crafted for the Extraordinary.</h2>
          <p>Every bottle is filled by hand, numbered and sealed in wax, then wrapped in midnight linen. Nothing leaves the atelier unless we would wear it ourselves.</p>
        </div>
      </div>
    </div></section>
  )
}
