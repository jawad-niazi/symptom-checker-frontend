// src/components/LangToggle.jsx
import { UseLang } from "../i18n/LanguageContext";

const LangToggle = () => {
  const { lang, toggleLang } = UseLang();
  const isUrdu = lang === "ur";

  return (
    <button
      onClick={toggleLang}
      className="flex items-center gap-1 bg-white/10 hover:bg-white/20 border border-white/20 rounded-full px-1 py-1 transition-all duration-200 group"
      title={isUrdu ? "Switch to English" : "اردو میں تبدیل کریں"}
    >
      {/* EN pill */}
      <span className={`px-2.5 py-1 rounded-full text-xs font-bold transition-all duration-200 ${
        !isUrdu
          ? "bg-white text-slate-900 shadow-sm"
          : "text-white/40 group-hover:text-white/60"
      }`}>
        EN
      </span>

      {/* Divider */}
      <span className="text-white/20 text-xs">|</span>

      {/* Urdu pill */}
      <span className={`px-2.5 py-1 rounded-full text-xs font-bold transition-all duration-200 ${
        isUrdu
          ? "bg-white text-slate-900 shadow-sm"
          : "text-white/40 group-hover:text-white/60"
      }`}
        style={{ fontFamily: "'Noto Nastaliq Urdu', serif" }}
      >
        اردو
      </span>
    </button>
  );
};

export default LangToggle;