import { useNavigate } from "react-router-dom";
import { UseLang } from "../i18n/LanguageContext";

const LangToggleLight = () => {
  const { lang, toggleLang } = UseLang();
  const isUrdu = lang === "ur";
  return (
    <button
      onClick={toggleLang}
      className="flex items-center gap-1 transition-all duration-200"
      title={isUrdu ? "Switch to English" : "اردو میں تبدیل کریں"}
    >
      <span className={`px-2.5 py-1 rounded-full text-xs font-bold transition-all duration-200 ${
        !isUrdu ? "bg-blue-600 text-white" : "text-slate-400 hover:text-slate-600"
      }`}>EN</span>
      <span className="text-slate-300 text-xs">|</span>
      <span
        className={`px-2.5 py-1 rounded-full text-xs font-bold transition-all duration-200 ${
          isUrdu ? "bg-blue-600 text-white" : "text-slate-400 hover:text-slate-600"
        }`}
        style={{ fontFamily: "'Noto Nastaliq Urdu', serif" }}
      >اردو</span>
    </button>
  );
};

const LandingPage = () => {
  const navigate = useNavigate();
  const { t, isUrdu } = UseLang();

  const uf = isUrdu ? { fontFamily: "'Noto Nastaliq Urdu', serif" } : {};

  return (
    // h-screen + overflow-hidden = exactly one screen, no scroll
    <div
      className="h-screen overflow-hidden flex flex-col bg-gradient-to-b from-blue-50 via-white to-blue-50"
      dir="ltr"
    >

      {/* ── NAV ── compact height ── */}
      <nav className="flex-shrink-0 flex items-center justify-between px-6 md:px-10 py-3 border-b border-slate-200/60 bg-white/70 backdrop-blur-sm">
        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shadow-sm shadow-blue-300 flex-shrink-0">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <path d="M12 5v14M5 12h14" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          </div>
          <span className="text-base font-semibold text-slate-900" style={uf}>
            {t("nav.appName")}
          </span>
        </div>

        {/* Right — toggle + badge */}
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1 bg-slate-100 border border-slate-200 rounded-full px-1 py-1">
            <LangToggleLight />
          </div>
          <span
            className="hidden sm:block text-xs font-semibold tracking-widest uppercase text-blue-600 bg-blue-50 border border-blue-200 px-3 py-1 rounded-full"
            style={uf}
          >
            {t("nav.badge")}
          </span>
        </div>
      </nav>

      {/* ── HERO — fills remaining space ── */}
      <main className="flex-1 flex flex-col items-center justify-center text-center px-6 gap-6">

        {/* Live chip */}
        <div className="inline-flex items-center gap-2 bg-white border border-blue-200 rounded-full px-4 py-1.5 shadow-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse flex shrink-0" />
          <span
            className="text-xs font-medium text-blue-700"
            style={uf}
          >
            {t("landing.chip")}
          </span>
        </div>

        {/* Title */}
        <h1
          className="font-bold text-slate-900 leading-tight tracking-tight"
          style={{
            ...uf,
            fontSize: isUrdu ? "clamp(24px, 3.8vw, 40px)" : "clamp(32px, 5vw, 58px)",
            lineHeight: isUrdu ? 1.85 : 1.1,
          }}
        >
          {t("landing.title1")}
          <br />
          <span className="italic text-blue-600">{t("landing.title2")}</span>
        </h1>

        {/* Subtitle */}
        <p
          className="text-slate-500 font-light max-w-md"
          style={{
            ...uf,
            fontSize: isUrdu ? "13px" : "16px",
            lineHeight: isUrdu ? 2.1 : 1.65,
          }}
        >
          {t("landing.subtitle")}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={() => navigate("/body")}
            className="inline-flex items-center gap-2 bg-linear-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-7 py-3.5 rounded-xl font-semibold shadow-lg shadow-blue-200 hover:shadow-xl hover:shadow-blue-300 hover:-translate-y-0.5 transition-all duration-200"
            style={{ fontSize: isUrdu ? "13px" : "15px" }}
          >
            {isUrdu ? (
              <><span style={uf}>{t("landing.startBtn")}</span><span>←</span></>
            ) : (
              <><svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M5 3l14 9-14 9V3z" fill="white" /></svg><span>{t("landing.startBtn")}</span></>
            )}
          </button>

          <button
            onClick={() => navigate("/how-it-works")}
            className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-600 hover:text-blue-600 border border-slate-200 hover:border-blue-300 px-6 py-3.5 rounded-xl font-medium hover:-translate-y-0.5 transition-all duration-200"
            style={{ fontSize: isUrdu ? "13px" : "15px" }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="flexshrink-0">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.8" />
              <path d="M12 8v4M12 16h.01" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
            <span style={uf}>{t("landing.howBtn")}</span>
          </button>
        </div>

        {/* Stats + disclaimer — combined compact row ── */}
        <div className="flex flex-wrap items-center justify-center gap-4 mt-1">
          {[
            { num: t("landing.stat1Num"), label: t("landing.stat1Label") },
            { num: t("landing.stat2Num"), label: t("landing.stat2Label") },
            { num: t("landing.stat3Num"), label: t("landing.stat3Label") },
          ].map((s, i) => (
            <div key={i} className="flex items-center gap-4">
              <div className="text-center">
                <div className="text-lg font-bold text-slate-800">{s.num}</div>
                <div
                  className="text-slate-400"
                  style={{ ...uf, fontSize: isUrdu ? "10px" : "10px" }}
                >
                  {s.label}
                </div>
              </div>
              {i < 2 && <div className="w-px h-6 bg-slate-200" />}
            </div>
          ))}
        </div>

        {/* Disclaimer — inline, compact ── */}
        <div className="inline-flex items-center gap-4 bg-amber-50 border border-amber-200 text-amber-700 px-4 py-2 rounded-xl max-w-md">
          <span className="text-sm flex shrink-0">⚠️</span>
          <span
            style={{ ...uf, fontSize: isUrdu ? "11px" : "11px", lineHeight: isUrdu ? 1.8 : 1.5 }}
          >
            {t("disclaimer")}
          </span>
        </div>

      </main>

    </div>
  );
};

export default LandingPage;