import { useCallback, useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Doctor from './components/Doctor'
import InteriorBand from './components/InteriorBand'
import Services from './components/Services'
import Contact from './components/Contact'
import Stats from './components/Stats'
import Testimonials from './components/Testimonials'
import CtaBand from './components/CtaBand'
import Footer from './components/Footer'
import FloatingActions from './components/FloatingActions'

export default function App() {
  // "Book Now" anywhere on the page pre-selects a treatment in the booking form and scrolls to it.
  const [prefill, setPrefill] = useState<{ service: string; nonce: number } | null>(null)

  const book = useCallback((service?: string) => {
    if (service) setPrefill({ service, nonce: Date.now() })
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }, [])

  return (
    <>
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <Header onBook={() => book()} />
      <main>
        <Hero onBook={() => book()} />
        <About />
        <Doctor onBook={() => book()} />
        <InteriorBand />
        <Services onBook={book} />
        <Contact prefill={prefill} />
        <Stats />
        <Testimonials />
        <CtaBand onBook={() => book()} />
      </main>
      <Footer />
      <FloatingActions />
    </>
  )
}
