import { quoteItems, site } from '../data/site.js'

/**
 * Orçamento sob medida. O botão "Solicitar orçamento técnico" leva direto
 * para o link de contato definido em src/data/site.js.
 */
export default function Quote() {
  const openContact = (event) => {
    event.preventDefault()
    window.open(site.contactLink, '_blank', 'noopener,noreferrer')
  }

  return (
    <section className="quote" id="orcamento">
      <div className="quote__intro">
        <p className="eyebrow" data-reveal>
          <span className="eyebrow__dot" aria-hidden="true" />
          Orçamento
        </p>
        <h2 className="section-title" data-reveal style={{ '--delay': '80ms' }}>
          Orçamento sob medida
        </h2>
        <p className="section-lead" data-reveal style={{ '--delay': '150ms' }}>
          Conte o que você quer criar. Respondemos com o prazo e o valor do seu projeto.
        </p>

        <ul className="quote__list">
          {quoteItems.map((item, index) => (
            <li key={item} data-reveal style={{ '--delay': `${200 + index * 60}ms` }}>
              {item}
            </li>
          ))}
        </ul>
      </div>

      <form className="quote__form" onSubmit={openContact} data-reveal>
        <div className="field">
          <label htmlFor="nome">Nome</label>
          <input id="nome" name="nome" type="text" placeholder="Seu nome" required />
        </div>

        <div className="field">
          <label htmlFor="whatsapp">WhatsApp</label>
          <input
            id="whatsapp"
            name="whatsapp"
            type="tel"
            placeholder="(00) 00000-0000"
            required
          />
        </div>

        <div className="field">
          <label htmlFor="tipo">O que você quer criar?</label>
          <select id="tipo" name="tipo" defaultValue="chaveiro">
            <option value="chaveiro">Chaveiro personalizado</option>
            <option value="caneca">Caneca de time</option>
            <option value="sensorial">Brinquedo sensorial</option>
            <option value="outro">Outra peça</option>
          </select>
        </div>

        <div className="field">
          <label htmlFor="quantidade">Quantidade</label>
          <input id="quantidade" name="quantidade" type="number" min="1" placeholder="1" />
        </div>

        <div className="field field--wide">
          <label htmlFor="detalhes">Detalhes da ideia</label>
          <textarea
            id="detalhes"
            name="detalhes"
            rows="3"
            placeholder="Conte o tema, as cores ou envie uma referência."
          />
        </div>

        <button type="submit" className="quote__submit">
          <span>Solicitar orçamento técnico</span>
          <span className="quote__arrow" aria-hidden="true">
            →
          </span>
        </button>
        <p className="quote__note">Ao solicitar, você é direcionado para o nosso contato direto.</p>
      </form>
    </section>
  )
}
