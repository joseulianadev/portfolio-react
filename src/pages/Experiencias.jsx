import { useLanguage } from '../context/LanguageContext.jsx'
import { experiences, ui } from '../data/content.js'

// "2025-02" -> "02/2025" (pt) ou "Feb 2025" (en)
function formatMonth(yearMonth, lang) {
  if (!yearMonth.includes('-')) return yearMonth // só o ano, ex.: "2026"
  const [year, month] = yearMonth.split('-').map(Number)
  return new Date(year, month - 1, 1).toLocaleDateString(lang === 'en' ? 'en-US' : 'pt-BR', {
    month: 'short',
    year: 'numeric',
  })
}

export default function Experiencias() {
  const { t, lang } = useLanguage()

  // Mais recentes primeiro
  const sorted = [...experiences].sort((a, b) => b.start.localeCompare(a.start))

  return (
    <section className="section container" aria-labelledby="exp-title">
      <h1 id="exp-title" className="section__title">
        {t(ui.experiencesTitle)}
      </h1>
      <p className="section__subtitle">{t(ui.experiencesSubtitle)}</p>

      <ul className="experience-list">
        {sorted.map((exp) => (
          <li key={exp.id} className="card experience">
            <div className="experience__header">
              <div>
                <h2>{t(exp.role)}</h2>
                <p className="experience__company">{t(exp.company)}</p>
              </div>
              <p className="experience__period">
                {exp.period ? (
                  t(exp.period)
                ) : (
                  <>
                    <time dateTime={exp.start}>{formatMonth(exp.start, lang)}</time>
                    {' – '}
                    {exp.end ? (
                      <time dateTime={exp.end}>{formatMonth(exp.end, lang)}</time>
                    ) : (
                      t(ui.present)
                    )}
                  </>
                )}
              </p>
            </div>
            <p>{t(exp.description)}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
