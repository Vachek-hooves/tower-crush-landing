import logoWordmark from '../../assets/logo-wordmark.png'
import { useScrollY } from '../../hooks/useScrollY.js'
import './Header.css'

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Play Demo', href: '#demo' },
  { label: 'Showcase', href: '#showcase' },
  { label: 'Why Tower Crush', href: '#why' },
  { label: 'Reviews', href: '#reviews' },
]

function Header() {
  const scrollY = useScrollY()
  const isScrolled = scrollY > 10

  return (
    <header className={`header ${isScrolled ? 'is-scrolled' : ''}`}>
      <div className="container header__inner">
        <a href="#top" className="header__logo">
          <img src={logoWordmark} alt="Tower Crush" />
        </a>
        <nav className="header__nav">
          {NAV_LINKS.map((link) => (
            <a key={link.label} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <a href="#contact" className="btn btn-primary header__cta">
          Get in touch
        </a>
      </div>
    </header>
  )
}

export default Header
