import { FaGithub } from 'react-icons/fa'
import { useLanguage } from '../context/LanguageContext.jsx'
import { projects, ui } from '../data/content.js'

// Formata "2024-03-01" como "03/2024" (pt) ou "Mar 2024" (en)
function formatDate(isoDate, lang) {
  const [year, month] = isoDate.split('-').map(Number)
  const date = new Date(year, month - 1, 1)
  return date.toLocaleDateString(lang === 'en' ? 'en-US' : 'pt-BR', { month: 'short', year: 'numeric' })
}

export default function Projetos() {
  const { t, lang } = useLanguage()

  // Linha do tempo: do mais antigo ao mais recente
  const sorted = [...projects].sort((a, b) => a.date.localeCompare(b.date))

  return (
    <section className="section container" aria-labelledby="projects-title">
      <h1 id="projects-title" className="section__title">
        {t(ui.projectsTitle)}
      </h1>
      <p className="section__subtitle">{t(ui.projectsSubtitle)}</p>

      <ol className="timeline">
        {sorted.map((project) => (
          <li key={project.id} className="timeline__item">
            <time className="timeline__date" dateTime={project.date.slice(0, 7)}>
              {formatDate(project.date, lang)}
            </time>

            <article className="card project">
              <div className="project__media">
                <img
                  src={`${import.meta.env.BASE_URL}${project.media.replace(/^\//, '')}`}
                  alt={t(project.mediaAlt)}
                  loading="lazy"
                />
              </div>

              <div className="project__body">
                <h2>{project.name}</h2>
                <p>{t(project.description)}</p>

                {project.technologies.length > 0 && (
                  <>
                    <h3 className="project__label">{t(ui.techLabel)}</h3>
                    <ul className="chips">
                      {project.technologies.map((tech) => (
                        <li key={tech} className="chip">
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </>
                )}

                {project.repo && (
                  <a
                    className="btn btn--outline"
                    href={project.repo}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <FaGithub aria-hidden="true" /> {t(ui.repoLabel)}
                  </a>
                )}
              </div>
            </article>
          </li>
        ))}
      </ol>
    </section>
  )
}
