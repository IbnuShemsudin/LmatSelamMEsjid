import { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import en from '../locales/en.json';
import am from '../locales/am.json';
import settings from '../data/settings.json';

const LOCALES = { en, am };

export const LanguageContext = createContext(null);

function resolvePath(obj, path) {
  return path.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);
}

export function LanguageProvider({ children }) {
  const initialLang = settings.supportedLanguages?.includes(settings.defaultLanguage)
    ? settings.defaultLanguage
    : 'en';

  const [language, setLanguageState] = useState(() => {
    try {
      const saved = window.localStorage.getItem('amu_msj_lang');
      if (saved && settings.supportedLanguages?.includes(saved)) {
        return saved;
      }
    } catch {
      // Ignore storage restrictions
    }
    return initialLang;
  });

  useEffect(() => {
    document.documentElement.lang = language;
    const dict = LOCALES[language] || en;
    if (dict?.meta?.siteTitle) {
      document.title = dict.meta.siteTitle;
    }
    try {
      window.localStorage.setItem('amu_msj_lang', language);
    } catch {
      // Ignore storage restrictions
    }
  }, [language]);

  const setLanguage = useCallback((nextLang) => {
    if (LOCALES[nextLang]) {
      setLanguageState(nextLang);
    }
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguageState((prev) => (prev === 'en' ? 'am' : 'en'));
  }, []);

  const t = useCallback(
    (key, vars = {}) => {
      const dict = LOCALES[language] || en;
      let text = resolvePath(dict, key);
      if (text === undefined) {
        text = resolvePath(en, key);
      }
      if (typeof text !== 'string') {
        return key;
      }
      return Object.entries(vars).reduce(
        (str, [varKey, varVal]) => str.replace(new RegExp(`\\{\\{${varKey}\\}\\}`, 'g'), String(varVal)),
        text
      );
    },
    [language]
  );

  const pick = useCallback(
    (bilingualObj, fallback = '') => {
      if (!bilingualObj) return fallback;
      if (typeof bilingualObj === 'string') return bilingualObj;
      return bilingualObj[language] || bilingualObj.en || bilingualObj.am || fallback;
    },
    [language]
  );

  const value = useMemo(
    () => ({
      language,
      isAmharic: language === 'am',
      isAmharicReviewed: Boolean(am.reviewed),
      setLanguage,
      toggleLanguage,
      t,
      pick,
    }),
    [language, setLanguage, toggleLanguage, t, pick]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
