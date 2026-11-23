import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const LanguageContext = createContext(null)
const STORAGE_KEY = 'portfolio-lang'

function readStoredLang() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored === 'en' || stored === 'pt' ? stored : 'pt'
  } catch {
    // localStorage pode estar bloqueado (modo privado, políticas do navegador)
    return 'pt'
  }
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(readStoredLang)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      /* ignora: a preferência só não será lembrada */
    }
    document.documentElement.lang = lang === 'en' ? 'en' : 'pt-BR'
  }, [lang])

  const value = useMemo(
    () => ({
      lang,
      toggleLang: () => setLang((current) => (current === 'pt' ? 'en' : 'pt')),
      // Escolhe a versão do texto conforme o idioma atual: t({ pt: '...', en: '...' })
      t: (texts) => (texts && typeof texts === 'object' ? texts[lang] ?? texts.pt : texts),
    }),
    [lang],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) throw new Error('useLanguage deve ser usado dentro de LanguageProvider')
  return context
}
