import { showcaseItems, site } from '../data/site.js'

export default function Showcase() {
  return (
    <section className="showcase" id="exemplos">
      <header className="section-head">
        <p className="eyebrow" data-reveal>
          <span className="eyebrow__dot" aria-hidden="true" />
          Exemplos
        </p>
        <h2 className="section-title" data-reveal style={{ '--delay': '80ms' }}>
          Chaveiros, canecas de time e brinquedos sensoriais
        </h2>
        <p className="section-lead" data-reveal style={{ '--delay': '160ms' }}>
          Cada peça nasce de uma ideia sua. Escolha um exemplo e fale com a gente.
        </p>
      </header>

      <div className="showcase__grid">
        {showcaseItems.map((item, index) => (
          <article
            className="card"
            key={item.id}
            data-reveal
            style={{ '--delay': `${index * 70}ms` }}
          >
            <img className="card__image" src={item.image} alt={item.alt} loading="lazy" />
            <div className="card__veil" aria-hidden="true" />
            <div className="card__body">
              <h3 className="card__title">{item.label}</h3>
              <a
                className="card__cta"
                href={site.contactLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                Entre em contato
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
