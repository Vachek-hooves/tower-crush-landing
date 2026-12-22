import heroBg from '../../assets/hero-bg.jpg'
import heroTitle from '../../assets/hero-title.png'
import './Hero.css'

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__bg" aria-hidden="true">
        <img src={heroBg} alt="" />
        <div className="hero__scrim" />
      </div>
      <div className="container hero__inner">
        <div className="hero__content">
          <p className="eyebrow">Social arcade game</p>
          <h1 className="hero__title">
            <img src={heroTitle} alt="Big impact. Bold entertainment." />
          </h1>
          <p className="hero__desc">
            Meet Tower Crush — a dynamic arcade experience built around powerful visuals,
            satisfying destruction and accessible entertainment.
          </p>
          <div className="hero__actions">
            <a href="#contact" className="btn btn-primary">
              Become a partner
            </a>
            <a href="#demo" className="btn btn-outline hero__btn-ghost">
              Explore the game ↓
            </a>
          </div>
          <a href="#demo" className="hero__scroll">
            <span className="hero__scroll-dot" />
            Scroll to explore
          </a>
        </div>
      </div>
    </section>
  )
}

export default Hero
