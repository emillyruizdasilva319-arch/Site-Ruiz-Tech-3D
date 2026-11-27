import { useEffect, useRef } from 'react'
import Piece3D from './Piece3D.jsx'
import { site } from '../data/site.js'

/**
 * Entrada do site: texto fixo em tela enquanto a peça 3D gira.
 * O progresso do scroll da seção é escrito em --p (0 → 1) e usado no CSS.
 */
export default function Hero() {
  const sectionRef = useRef(null)
  const progressRef = useRef(0)

  useEffect(() => {
    const section = sectionRef.current
    let frame = 0
    const update = () => {
      frame = 0
      const rect = section.getBoundingClientRect()
      const distance = rect.height - window.innerHeight
      const progress = distance > 0 ? -rect.top / distance : 0
      const clamped = Math.min(1, Math.max(0, progress))
      progressRef.current = clamped
      section.style.setProperty('--p', clamped.toFixed(4))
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

  return (
    <section className="hero" id="inicio" ref={sectionRef}>
      <div className="hero__sticky">
        <div className="hero__grid" aria-hidden="true" />

        <div className="hero__content">
          <p className="eyebrow">
            <span className="eyebrow__dot" aria-hidden="true" />
            {site.name} · impressão 3D
          </p>
          <h1 className="hero__title">
            Serviço de impressão 3D <em>personalizada</em>
          </h1>
          <p className="hero__subtitle">Sua imaginação pode se tornar realidade</p>
          <div className="hero__actions">
            <a className="btn btn--solid" href="#orcamento">
              Entre em contato
            </a>
            <a className="btn btn--ghost" href="#exemplos">
              Ver exemplos
            </a>
          </div>
        </div>

        <div className="hero__stage">
          <Piece3D progressRef={progressRef} />
          <span className="hero__stage-hint" aria-hidden="true">
            Role para girar a peça
          </span>
        </div>
      </div>
    </section>
  )
}
