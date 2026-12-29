"use client";
import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { translations, Lang } from "@/lib/i18n";
import { content, type Content } from "@/lib/content";

interface LanguageContextType {
  lang: Lang;
  setLang: (lang: Lang) => void;
  /** Flat key lookup (About and Contact pages) */
  t: (key: string) => string;
  /** Structured copy (Home, Services, footer) */
  c: Content;
}

const LanguageContext = createContext<LanguageContextType>({
  lang: "en",
  setLang: () => {},
  t: (key) => key,
  c: content.en,
});

function detectInitial(): Lang {
  const saved = localStorage.getItem("lang");
  if (saved === "en" || saved === "fr") return saved;
  return navigator.language?.toLowerCase().startsWith("fr") ? "fr" : "en";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  // Pick the saved language, or the browser's, once the page is on the client
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- must run after hydration to avoid a server/client mismatch
    setLangState(detectInitial());
  }, []);

  // Keep <html lang> in step so screen readers and browsers use the right language
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = (newLang: Lang) => {
    setLangState(newLang);
    localStorage.setItem("lang", newLang);
  };

  const t = (key: string): string => translations[lang][key] ?? translations["en"][key] ?? key;

  return <LanguageContext.Provider value={{ lang, setLang, t, c: content[lang] }}>{children}</LanguageContext.Provider>;
}

export const useLanguage = () => useContext(LanguageContext);
