"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";

export type Language = "en" | "es";

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
};

const storageKey = "verneda-language";
const LanguageContext = createContext<LanguageContextValue>({ language: "es", setLanguage: () => undefined });

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("es");

  const setLanguage = useCallback((next: Language) => {
    setLanguageState(next);
    document.documentElement.dataset.lang = next;
    document.documentElement.lang = next;
    window.localStorage.setItem(storageKey, next);
  }, []);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const initial = document.documentElement.dataset.lang === "en" ? "en" : "es";
      setLanguageState(initial);
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  return <LanguageContext.Provider value={{ language, setLanguage }}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  return useContext(LanguageContext);
}

export function T({ en, es }: { en: ReactNode; es: ReactNode }) {
  return (
    <>
      <span className="lang-en">{en}</span>
      <span className="lang-es">{es}</span>
    </>
  );
}

export function LanguageSelector() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="language-selector" role="group" aria-label={language === "es" ? "Seleccionar idioma" : "Choose language"}>
      <button type="button" className={language === "en" ? "active" : ""} aria-pressed={language === "en"} aria-label="Switch to English" onClick={() => setLanguage("en")}>EN</button>
      <button type="button" className={language === "es" ? "active" : ""} aria-pressed={language === "es"} aria-label="Cambiar a español" onClick={() => setLanguage("es")}>ES</button>
    </div>
  );
}
