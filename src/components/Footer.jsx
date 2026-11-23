import { FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa'
import { useLanguage } from '../context/LanguageContext.jsx'
import { profile, ui } from '../data/content.js'

export default function Footer() {
  const { t } = useLanguage()
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__social">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <FaGithub aria-hidden="true" />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <FaLinkedin aria-hidden="true" />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="E-mail">
            <FaEnvelope aria-hidden="true" />
          </a>
        </div>
        <p>
          © {year} {profile.name}. {t(ui.footer.rights)}
        </p>
        <p className="footer__small">{t(ui.footer.builtWith)}</p>
      </div>
    </footer>
  )
}
