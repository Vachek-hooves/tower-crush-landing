import iconCamera from '../../assets/icon-camera.png'
import iconJoystick from '../../assets/icon-joystick.png'
import iconMedal from '../../assets/icon-medal.png'
import iconLink from '../../assets/icon-link.png'
import Reveal from '../Reveal/Reveal.jsx'
import './WhyTowerCrush.css'

const FEATURES = [
  {
    icon: iconCamera,
    title: 'Recognizable art direction',
    desc: 'A bold visual style designed to stand out.',
  },
  {
    icon: iconJoystick,
    title: 'Accessible concept',
    desc: 'An easy-to-understand arcade experience.',
  },
  {
    icon: iconMedal,
    title: 'Social features',
    desc: 'Leaderboards, achievements and virtual rewards.',
  },
  {
    icon: iconLink,
    title: 'Partner-oriented approach',
    desc: 'Open to collaboration and new distribution opportunities.',
  },
]

function WhyTowerCrush() {
  return (
    <section className="why" id="why">
      <div className="container">
        <Reveal className="why__intro">
          <p className="eyebrow">Why Tower Crush</p>
          <h2 className="section-title">
            A game with a <span className="accent">strong identity</span>
          </h2>
        </Reveal>
        <div className="why__grid">
          {FEATURES.map(({ icon, title, desc }, i) => (
            <Reveal className="why-card" key={title} delay={i * 90}>
              <span className="why-card__icon">
                <img src={icon} alt="" />
              </span>
              <h3>{title}</h3>
              <p>{desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WhyTowerCrush
