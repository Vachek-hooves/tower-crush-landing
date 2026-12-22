import ctaArt from '../../assets/cta-art.jpg'
import Reveal from '../Reveal/Reveal.jsx'
import './CtaBanner.css'

function CtaBanner() {
  return (
    <section className="cta-banner">
      <div className="cta-banner__glow" aria-hidden="true" />
      <div className="cta-banner__inner">
        <Reveal as="div" className="cta-banner__text">
          <h2 className="section-title">
            Let's build something <span className="accent">powerful.</span>
          </h2>
          <p className="section-desc">
            Interested in Tower Crush? Let's discuss publishing, distribution and potential
            collaboration opportunities.
          </p>
          <a href="#contact" className="btn btn-primary">
            Start a conversation ↗
          </a>
        </Reveal>
        <Reveal as="div" className="cta-banner__image" delay={120}>
          <img src={ctaArt} alt="" />
        </Reveal>
      </div>
    </section>
  )
}

export default CtaBanner
