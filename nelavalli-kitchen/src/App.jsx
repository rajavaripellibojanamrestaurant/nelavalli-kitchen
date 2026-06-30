import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import MenuApp from './components/MenuApp.jsx'
import OrderSection from './components/OrderSection.jsx'
import { Visit, Footer } from './components/Visit.jsx'

export default function App() {
  return (
    <div>
      <Nav />
      <Hero />
      <About />
      <MenuApp />
      <OrderSection />
      <Visit />
      <Footer />
    </div>
  )
}
