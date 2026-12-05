"use client";

import { createContext, useCallback, useContext, useState } from "react";
import { LanguageProvider } from "./language";

type SiteContextValue = {
  service: string;
  setService: (slug: string) => void;
  chooseService: (slug: string) => void;
};

const SiteContext = createContext<SiteContextValue | null>(null);

export function Providers({ children }: { children: React.ReactNode }) {
  const [service, setService] = useState("");

  const chooseService = useCallback((slug: string) => {
    setService(slug);
    window.requestAnimationFrame(() => {
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    });
  }, []);

  return (
    <LanguageProvider>
      <SiteContext.Provider value={{ service, setService, chooseService }}>
        {children}
      </SiteContext.Provider>
    </LanguageProvider>
  );
}

export function useSite() {
  const context = useContext(SiteContext);
  if (!context) {
    throw new Error("useSite must be used within Providers");
  }
  return context;
}
