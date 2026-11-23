import { FaEnvelope, FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa'
import ContactForm from '../components/ContactForm.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'
import { profile, ui } from '../data/content.js'

export default function Contato() {
  const { t } = useLanguage()

  const channels = [
    { label: 'E-mail', href: `mailto:${profile.email}`, Icon: FaEnvelope, external: false },
    {
      label: 'WhatsApp',
      href: `https://wa.me/${profile.whatsapp}`,
      Icon: FaWhatsapp,
      external: true,
    },
    { label: 'LinkedIn', href: profile.linkedin, Icon: FaLinkedin, external: true },
    { label: 'GitHub', href: profile.github, Icon: FaGithub, external: true },
  ]

  return (
    <section className="section container" aria-labelledby="contact-title">
      <h1 id="contact-title" className="section__title">
        {t(ui.contactTitle)}
      </h1>
      <p className="section__subtitle">{t(ui.contactSubtitle)}</p>

      <div className="contact-layout">
        <ul className="social-list" aria-label={t(ui.contactTitle)}>
          {channels.map(({ label, href, Icon, external }) => (
            <li key={label}>
              <a
                className="social-link"
                href={href}
                aria-label={label}
                {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
              >
                <Icon aria-hidden="true" />
                <span>{label}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="card">
          <ContactForm />
        </div>
      </div>
    </section>
  )
}
