import logoWordmark from '../../assets/logo-wordmark.png'
import Reveal from '../Reveal/Reveal.jsx'
import './Footer.css'

const LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Play Demo', href: '#demo' },
  { label: 'Showcase', href: '#showcase' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
]

function Footer() {
  return (
    <footer className="footer">
      <Reveal as="div" className="container footer__inner">
        <div className="footer__brand">
          <img src={logoWordmark} alt="Tower Crush" />
          <p>A bold social arcade experience.</p>
        </div>
        <nav className="footer__nav">
          {LINKS.map((link) => (
            <a key={link.label} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <a className="footer__email" href="#contact">
          Get in touch ↗
        </a>
      </Reveal>
      <div className="container footer__bottom">
        © {new Date().getFullYear()} Tower Crush. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer
