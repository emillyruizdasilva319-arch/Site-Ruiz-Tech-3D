import { useEffect, useState } from 'react'
import { site } from '../data/site.js'

const links = [
  { href: '#inicio', label: 'Início' },
  { href: '#exemplos', label: 'Exemplos' },
  { href: '#processo', label: 'Como funciona' },
  { href: '#orcamento', label: 'Orçamento' },
]

export default function Nav() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('is-locked', open)
    return () => document.body.classList.remove('is-locked')
  }, [open])

  return (
    <>
      <header className="nav">
        <a className="nav__brand" href="#inicio" onClick={() => setOpen(false)}>
          <span className="nav__mark" aria-hidden="true" />
          {site.name}
        </a>
        <button
          type="button"
          className={`nav__toggle ${open ? 'is-open' : ''}`}
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="nav__toggle-label">{open ? 'Fechar' : 'Menu'}</span>
          <span className="nav__toggle-lines" aria-hidden="true">
            <i />
            <i />
          </span>
        </button>
      </header>

      <div id="menu" className={`menu ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        <nav className="menu__inner">
          {links.map((link, index) => (
            <a
              key={link.href}
              className="menu__link"
              href={link.href}
              style={{ '--index': index }}
              tabIndex={open ? 0 : -1}
              onClick={() => setOpen(false)}
            >
              <span className="menu__index">0{index + 1}</span>
              {link.label}
            </a>
          ))}
          <a
            className="menu__link menu__link--accent"
            href={site.instagram}
            target="_blank"
            rel="noopener noreferrer"
            style={{ '--index': links.length }}
            tabIndex={open ? 0 : -1}
            onClick={() => setOpen(false)}
          >
            <span className="menu__index">05</span>
            Instagram
          </a>
        </nav>
        <p className="menu__foot">Impressão 3D personalizada · {site.name}</p>
      </div>
    </>
  )
}
