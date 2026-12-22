import cardTower from '../../assets/about-card-1.jpg'
import cardWreckingBall from '../../assets/about-card-2.jpg'
import cardTrophy from '../../assets/about-card-3.jpg'
import Reveal from '../Reveal/Reveal.jsx'
import './About.css'

const CARDS = [
  {
    image: cardTower,
    title: 'Distinctive visual identity',
    desc: 'A recognizable world built around powerful industrial visuals.',
  },
  {
    image: cardWreckingBall,
    title: 'Arcade entertainment',
    desc: 'An accessible experience with an emphasis on timing, impact and progression.',
  },
  {
    image: cardTrophy,
    title: 'Social experience',
    desc: 'Virtual rewards, achievements and competitive leaderboards.',
  },
]

function About() {
  return (
    <section className="about" id="about">
      <div className="container">
        <Reveal className="about__intro">
          <p className="eyebrow">About the game</p>
          <h2 className="section-title">
            Introducing <span className="accent">Tower Crush</span>
          </h2>
          <p className="section-desc">
            Tower Crush brings together bold visuals, an industrial cartoon aesthetic and an
            engaging arcade experience. Designed to deliver an instantly recognizable identity and
            memorable entertainment.
          </p>
        </Reveal>
        <div className="about__cards" id="showcase">
          {CARDS.map((card, i) => (
            <Reveal as="article" className="about-card" key={card.title} delay={i * 100}>
              <div className="about-card__image">
                <img src={card.image} alt="" />
              </div>
              <div className="about-card__body">
                <h3>{card.title}</h3>
                <p>{card.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About
