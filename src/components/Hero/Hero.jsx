import heroBg from '../../assets/hero-bg.jpg'
import heroTitle from '../../assets/hero-title.png'
import { useScrollY } from '../../hooks/useScrollY.js'
import './Hero.css'

function Hero() {
  const scrollY = useScrollY()
  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  // Clamp so the parallax only runs while the hero is plausibly in view —
  // beyond that the offset would just keep growing for no visible benefit.
  const parallax = reducedMotion ? 0 : Math.min(scrollY, 900) * 0.18

  return (
    <section className="hero" id="top">
      <div
        className="hero__bg"
        aria-hidden="true"
        style={{ transform: `translateY(${parallax}px)` }}
      >
        <img src={heroBg} alt="" />
        <div className="hero__scrim" />
      </div>
      <div className="container hero__inner">
        <div className="hero__content">
          <p className="eyebrow hero__in hero__in-1">Social arcade game</p>
          <h1 className="hero__title hero__in hero__in-2">
            <img src={heroTitle} alt="Big impact. Bold entertainment." />
          </h1>
          <p className="hero__desc hero__in hero__in-3">
            Meet Tower Crush — a dynamic arcade experience built around powerful visuals,
            satisfying destruction and accessible entertainment.
          </p>
          <div className="hero__actions hero__in hero__in-4">
            <a href="#contact" className="btn btn-primary">
              Become a partner
            </a>
            <a href="#demo" className="btn btn-outline hero__btn-ghost">
              Explore the game ↓
            </a>
          </div>
          <a href="#demo" className="hero__scroll hero__in hero__in-5">
            <span className="hero__scroll-dot" />
            Scroll to explore
          </a>
        </div>
      </div>
    </section>
  )
}

export default Hero
