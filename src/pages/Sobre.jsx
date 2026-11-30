import { useLanguage } from '../context/LanguageContext.jsx'
import { about, profile, ui } from '../data/content.js'

export default function Sobre() {
  const { t } = useLanguage()

  return (
    <>
      <section className="hero container">
        {profile.photo ? (
          <img
            className="hero__avatar hero__avatar--photo"
            src={`${import.meta.env.BASE_URL}${profile.photo.replace(/^\//, '')}`}
            alt={t({ pt: `Foto de ${profile.name}`, en: `Photo of ${profile.name}` })}
            width="120"
            height="120"
          />
        ) : (
          <div className="hero__avatar" aria-hidden="true">
            {profile.initials}
          </div>
        )}
        <div>
          <p className="eyebrow">{t(profile.location)}</p>
          <h1>{profile.name}</h1>
          <p className="hero__role">{t(profile.role)}</p>
        </div>
      </section>

      <section className="section container" aria-labelledby="about-title">
        <h2 id="about-title" className="section__title">
          {t(ui.aboutTitle)}
        </h2>
        <div className="about-text">
          {t(about.intro).map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <div className="about-grid">
          <div className="card">
            <h3>{t(ui.interestsTitle)}</h3>
            <ul className="chips">
              {t(about.interests).map((item) => (
                <li key={item} className="chip">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="card">
            <h3>{t(ui.goalsTitle)}</h3>
            <p>{t(about.goals)}</p>
          </div>
        </div>
      </section>
    </>
  )
}
