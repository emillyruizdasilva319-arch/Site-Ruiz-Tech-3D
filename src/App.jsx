import { useEffect } from 'react'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import PhotoStrip from './components/PhotoStrip.jsx'
import Showcase from './components/Showcase.jsx'
import Steps from './components/Steps.jsx'
import Quote from './components/Quote.jsx'
import Footer from './components/Footer.jsx'

/** Revela os elementos [data-reveal] conforme entram na tela. */
function useReveal() {
  useEffect(() => {
    const elements = document.querySelectorAll('[data-reveal]')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    )
    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

/** Linha branca de progresso no topo da página. */
function useScrollBar() {
  useEffect(() => {
    const bar = document.querySelector('.scroll-bar')
    let frame = 0
    const update = () => {
      frame = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      const progress = max > 0 ? window.scrollY / max : 0
      bar.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])
}

export default function App() {
  useReveal()
  useScrollBar()

  return (
    <div className="app">
      <div className="scroll-bar" aria-hidden="true" />
      <Nav />
      <main>
        <Hero />
        <PhotoStrip />
        <Showcase />
        <Steps />
        <Quote />
      </main>
      <Footer />
    </div>
  )
}
