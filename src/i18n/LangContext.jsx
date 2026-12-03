import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import * as en from '../data/content.js';
import fr from '../data/fr/index.js';
import { mergeTranslation, frenchTypography } from './merge.js';
import { ui } from './ui.js';

// French is the default view; English is one click away. The
// visitor's choice is remembered on this device.
export const LANGS = ['fr', 'en'];
export const DEFAULT_LANG = 'fr';
const STORAGE_KEY = 'dnb-lang';

const contentEn = { ...en };
const contentFr = mergeTranslation(contentEn, fr, frenchTypography);
const CONTENT = { en: contentEn, fr: contentFr };

function initialLang() {
  // ?lang=en / ?lang=fr in a shared link wins over the stored choice
  try {
    const q = new URLSearchParams(window.location.search).get('lang');
    if (LANGS.includes(q)) return q;
    const saved = localStorage.getItem(STORAGE_KEY);
    if (LANGS.includes(saved)) return saved;
  } catch {
    /* storage unavailable — fall through */
  }
  return DEFAULT_LANG;
}

const LangContext = createContext(null);

export function LangProvider({ children }) {
  const [lang, setLangState] = useState(initialLang);

  const setLang = useCallback((next) => {
    if (!LANGS.includes(next)) return;
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo(
    () => ({ lang, setLang, t: ui[lang], content: CONTENT[lang] }),
    [lang, setLang]
  );
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  return useContext(LangContext);
}

// The content tree (profile, projects, …) in the current language.
export function useContent() {
  return useContext(LangContext).content;
}
