import { site } from '../data/site.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__grid" aria-hidden="true" />

      <div className="footer__inner">
        <h2 className="footer__title" data-reveal>
          Serviço de impressão 3D personalizada
        </h2>
        <p className="footer__subtitle" data-reveal style={{ '--delay': '100ms' }}>
          Com o {site.name} a sua imaginação pode se tornar realidade
        </p>

        <div className="footer__card" data-reveal style={{ '--delay': '180ms' }}>
          <p>
            Criamos chaveiros exclusivos, canecas de time em alto-relevo e brinquedos sensoriais
            articulados feitos sob medida para chamar atenção em cada detalhe.
          </p>
        </div>

        <a
          className="footer__cta"
          href={site.instagram}
          target="_blank"
          rel="noopener noreferrer"
          data-reveal
          style={{ '--delay': '240ms' }}
        >
          <span className="footer__cta-icon" aria-hidden="true">
            @
          </span>
          <span className="footer__cta-text">
            <strong>Acesse esse link para ver mais opções</strong>
            <small>Instagram · @ruizimpressao3d</small>
          </span>
          <span className="footer__cta-arrow" aria-hidden="true">
            →
          </span>
        </a>

        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} {site.name}</span>
          <span>Impressão 3D personalizada</span>
        </div>
      </div>
    </footer>
  )
}
