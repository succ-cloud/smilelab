"use client";

import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState } from "react";
import { type Locale, messages } from "@/lib/i18n";

type LanguageValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (typeof messages)["en"];
};

const LanguageContext = createContext<LanguageValue | null>(null);
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");
  const [ready, setReady] = useState(false);
  const chosen = useRef(false);

  function setLocale(next: Locale) {
    chosen.current = true;
    setLocaleState(next);
  }

  useIsoLayoutEffect(() => {
    if (!chosen.current) {
      const saved = window.localStorage.getItem("smile-lang");
      if (saved === "fr" || saved === "en") setLocaleState(saved);
      else if (window.navigator.language.toLowerCase().startsWith("fr")) setLocaleState("fr");
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    const title = messages[locale].metaTitle;
    const apply = () => {
      document.documentElement.lang = locale;
      if (document.documentElement.dataset.keepTitle === "true") return;
      if (document.title !== title) document.title = title;
    };
    apply();
    window.localStorage.setItem("smile-lang", locale);
    const titleNode = document.querySelector("title");
    const observer = new MutationObserver(apply);
    if (titleNode) observer.observe(titleNode, { childList: true, subtree: true, characterData: true });
    return () => observer.disconnect();
  }, [locale, ready]);

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t: messages[locale] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLocale() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLocale must be used within LanguageProvider");
  }
  return context;
}
