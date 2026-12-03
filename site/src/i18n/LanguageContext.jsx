import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { SUPPORTED_LANGUAGES, TRANSLATIONS } from './translations';

export const DEFAULT_LANGUAGE = 'fr';
export const LANGUAGE_STORAGE_KEY = 'musee-humanite-lang';

const LanguageContext = createContext(null);

export function resolveInitialLanguage() {
  try {
    const saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (saved && Object.prototype.hasOwnProperty.call(TRANSLATIONS, saved)) {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted environments
  }
  return DEFAULT_LANGUAGE;
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(resolveInitialLanguage);

  const copy = TRANSLATIONS[lang] || TRANSLATIONS[DEFAULT_LANGUAGE];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = copy.documentTitle;

    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
    } catch {
      // Ignore storage write errors in restricted environments
    }
  }, [lang, copy.documentTitle]);

  function setLanguage(nextLang) {
    if (Object.prototype.hasOwnProperty.call(TRANSLATIONS, nextLang)) {
      setLangState(nextLang);
    }
  }

  const value = useMemo(
    () => ({
      lang,
      setLanguage,
      copy,
      supportedLanguages: SUPPORTED_LANGUAGES,
    }),
    [lang, copy]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
