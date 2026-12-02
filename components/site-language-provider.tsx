"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { SITE_LANGUAGES, translate, type LanguageKey, type SiteLocale } from "@/lib/site-language";

type LanguageContextValue = {
  locale: SiteLocale;
  setLocale: (locale: SiteLocale) => void;
  t: (key: LanguageKey, values?: Record<string, string | number>) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function SiteLanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<SiteLocale>("en");

  useEffect(() => {
    const saved = window.localStorage.getItem("top-arena-locale");
    if (SITE_LANGUAGES.some((language) => language.code === saved)) {
      setLocale(saved as SiteLocale);
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    window.localStorage.setItem("top-arena-locale", locale);
  }, [locale]);

  const t = useCallback((key: LanguageKey, values?: Record<string, string | number>) => translate(locale, key, values), [locale]);

  return <LanguageContext.Provider value={{ locale, setLocale, t }}>{children}</LanguageContext.Provider>;
}

export function useSiteLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useSiteLanguage must be used inside SiteLanguageProvider");
  return context;
}
