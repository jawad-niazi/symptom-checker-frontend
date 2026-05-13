// src/i18n/LanguageContext.jsx
import { createContext, useContext, useState } from "react";
import translations from "./translations";

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState("en"); // "en" | "ur"

  // t("landing.title1") → looks up translations[lang].landing.title1
  const t = (key) => {
    const keys = key.split(".");
    let val = translations[lang];
    for (const k of keys) {
      if (val === undefined) return key;
      val = val[k];
    }
    return val ?? key;
  };

  const toggleLang = () => setLang(l => l === "en" ? "ur" : "en");
  const isUrdu = lang === "ur";

  return (
    <LanguageContext.Provider value={{ lang, t, toggleLang, isUrdu }}>
      {/* Apply RTL direction for Urdu */}
      <div dir={isUrdu ? "rtl" : "ltr"} className={isUrdu ? "font-urdu" : ""}>
        {children}
      </div>
    </LanguageContext.Provider>
  );
};

// Hook — use in any component: const { t, toggleLang, isUrdu } = useLang();
export const UseLang = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang must be used inside <LanguageProvider>");
  return ctx;
};