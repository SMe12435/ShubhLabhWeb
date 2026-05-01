"use client";

import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import translations, { type Language, type Translations } from "@/lib/translations";

interface LanguageContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
  hasChosen: boolean;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");
  const [hasChosen, setHasChosen] = useState(true); // default true to avoid flash

  useEffect(() => {
    const stored = localStorage.getItem("sl-language") as Language | null;
    if (stored === "en" || stored === "hi") {
      setLanguageState(stored);
      setHasChosen(true);
    } else {
      setHasChosen(false); // no prior choice → show popup
    }
  }, []);

  function setLanguage(lang: Language) {
    setLanguageState(lang);
    setHasChosen(true);
    localStorage.setItem("sl-language", lang);
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t: translations[language], hasChosen }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used inside LanguageProvider");
  return ctx;
}
