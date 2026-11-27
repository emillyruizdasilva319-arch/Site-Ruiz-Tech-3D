import { stripImages } from '../data/site.js'

export default function PhotoStrip() {
  const items = [...stripImages, ...stripImages]

  return (
    <section className="strip" aria-label="Exemplos de impressão 3D">
      <div className="strip__track">
        {items.map((item, index) => (
          <figure className="strip__item" key={`${item.id}-${index}`}>
            <img src={item.image} alt={item.alt} loading="lazy" />
          </figure>
        ))}
      </div>
    </section>
  )
}
