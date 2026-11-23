import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext.jsx'
import { ui } from '../data/content.js'

const links = [
  { to: '/sobre', key: 'about' },
  { to: '/projetos', key: 'projects' },
  { to: '/experiencias', key: 'experiences' },
  { to: '/contato', key: 'contact' },
]

export default function Header() {
  const { t, toggleLang } = useLanguage()
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="header">
      <div className="header__inner container">
        <NavLink to="/sobre" className="brand" onClick={closeMenu}>
          &lt;SN /&gt;
        </NavLink>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="main-nav"
          aria-label={t(ui.menuLabel)}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span aria-hidden="true">{menuOpen ? '✕' : '☰'}</span>
        </button>

        <nav id="main-nav" className={`nav ${menuOpen ? 'nav--open' : ''}`} aria-label="Principal">
          <ul className="nav__list">
            {links.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  className={({ isActive }) => `nav__link ${isActive ? 'nav__link--active' : ''}`}
                  onClick={closeMenu}
                >
                  {t(ui.nav[link.key])}
                </NavLink>
              </li>
            ))}
          </ul>
          <button
            type="button"
            className="lang-toggle"
            onClick={toggleLang}
            aria-label={t(ui.langToggleLabel)}
          >
            {t(ui.langToggle)}
          </button>
        </nav>
      </div>
    </header>
  )
}
