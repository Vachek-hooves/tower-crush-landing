import Header from './components/Header/Header.jsx'
import Hero from './components/Hero/Hero.jsx'
import GameDemo from './components/GameDemo/GameDemo.jsx'
import About from './components/About/About.jsx'
import WhyTowerCrush from './components/WhyTowerCrush/WhyTowerCrush.jsx'
import Testimonials from './components/Testimonials/Testimonials.jsx'
import CtaBanner from './components/CtaBanner/CtaBanner.jsx'
import ContactForm from './components/ContactForm/ContactForm.jsx'
import Footer from './components/Footer/Footer.jsx'
import ScrollProgress from './components/ScrollProgress/ScrollProgress.jsx'

function App() {
  return (
    <>
      <ScrollProgress />
      <Header />
      <main>
        <Hero />
        <GameDemo />
        <About />
        <WhyTowerCrush />
        <Testimonials />
        <CtaBanner />
        <ContactForm />
      </main>
      <Footer />
    </>
  )
}

export default App
