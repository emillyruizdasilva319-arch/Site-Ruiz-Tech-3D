import { steps } from '../data/site.js'

export default function Steps() {
  return (
    <section className="steps" id="processo">
      <div className="steps__head">
        <p className="eyebrow" data-reveal>
          <span className="eyebrow__dot" aria-hidden="true" />
          Como funciona
        </p>
        <h2 className="section-title" data-reveal style={{ '--delay': '80ms' }}>
          Da ideia à peça na sua mão
        </h2>
      </div>

      <ol className="steps__list">
        {steps.map((step, index) => (
          <li
            className="steps__item"
            key={step.number}
            data-reveal
            style={{ '--delay': `${index * 110}ms` }}
          >
            <span className="steps__number">{step.number}</span>
            <h3 className="steps__title">{step.title}</h3>
            <p className="steps__text">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
