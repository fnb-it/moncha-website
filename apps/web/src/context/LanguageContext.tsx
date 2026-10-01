"use client";

import React, { createContext, useContext } from "react";
import { useRouter, usePathname } from "next/navigation";
import { Language } from "../types";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined
);

export const LanguageProvider: React.FC<{
  children: React.ReactNode;
  initialLocale: Language;
}> = ({ children, initialLocale }) => {
  const router = useRouter();
  const pathname = usePathname();

  const setLanguage = (newLang: Language) => {
    if (newLang === initialLocale) return;
    // Replace the first locale segment in pathname e.g. /vi/... to /en/...
    const segments = pathname.split("/").filter(Boolean);
    if (segments.length > 0 && (segments[0] === "vi" || segments[0] === "en")) {
      segments[0] = newLang;
    } else {
      segments.unshift(newLang);
    }
    const newPath = `/${segments.join("/")}`;
    router.push(newPath);
  };

  const toggleLanguage = () => {
    const nextLang = initialLocale === "vi" ? "en" : "vi";
    setLanguage(nextLang);
  };

  return (
    <LanguageContext.Provider
      value={{
        language: initialLocale,
        setLanguage,
        toggleLanguage,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
