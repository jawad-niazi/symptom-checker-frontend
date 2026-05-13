// src/pages/Result.jsx
import { useLocation, useNavigate } from "react-router-dom";
import { UseLang } from "../i18n/LanguageContext";
import HospitalMap from "../components/HospitalMap";

const Result = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { t, isUrdu } = UseLang();

  // ── SAME ORIGINAL LOGIC ──
  const results = location.state?.results || [];

  const urduFont = isUrdu ? { fontFamily: "'Noto Nastaliq Urdu', serif" } : {};

  const confidenceConfig = {
    High: {
      text: "text-green-700",
      bg: "bg-green-50",
      border: "border-green-200",
      dot: "bg-green-500",
    },
    Moderate: {
      text: "text-amber-700",
      bg: "bg-amber-50",
      border: "border-amber-200",
      dot: "bg-amber-500",
    },
    Low: {
      text: "text-slate-600",
      bg: "bg-slate-100",
      border: "border-slate-200",
      dot: "bg-slate-400",
    },
  };

  const severityConfig = {
    Mild: {
      text: "text-green-700",
      bg: "bg-green-50",
      border: "border-green-200",
      dot: "bg-green-500",
    },
    Moderate: {
      text: "text-amber-700",
      bg: "bg-amber-50",
      border: "border-amber-200",
      dot: "bg-amber-500",
    },
    Severe: {
      text: "text-red-700",
      bg: "bg-red-50",
      border: "border-red-200",
      dot: "bg-red-500",
    },
  };

  const scoreBarColor = (s) =>
    s >= 75 ? "bg-green-500" : s >= 45 ? "bg-amber-500" : "bg-red-400";
  const scoreTextColor = (s) =>
    s >= 75 ? "text-green-700" : s >= 45 ? "text-amber-700" : "text-red-600";

  const confLabel = (c) => t(`results.${c.toLowerCase()}`) || c;
  const sevLabel = (s) => t(`results.${s.toLowerCase()}`) || s;

  // ── SAME EMPTY STATE ──
  if (results.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-blue-50 flex items-center justify-center px-6">
        <div className="text-center">
          <div className="text-5xl mb-4">🔍</div>
          <h3
            className="text-xl font-semibold text-slate-700 mb-2"
            style={urduFont}
          >
            {t("results.noResults")}
          </h3>
          <p className="text-slate-400 text-sm mb-6" style={urduFont}>
            {t("results.noResultsSub")}
          </p>
          <button
            onClick={() => navigate("/body")}
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl text-sm font-semibold transition-all"
            style={urduFont}
          >
            {t("results.startOver")}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-blue-50 flex flex-col">
      {/* ── TOPBAR ── */}
      <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="max-w-4xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate(-1)}
              className="flex items-center gap-1.5 text-slate-500 hover:text-blue-600 border border-slate-200 hover:border-blue-300 rounded-lg px-3 py-1.5 text-sm font-medium transition-all"
              style={urduFont}
            >
              {isUrdu ? "→" : "←"} {t("results.modifyBtn")}
            </button>
            <span className="text-slate-300">|</span>
            <span
              className="font-semibold text-slate-800 text-base"
              style={urduFont}
            >
              {t("steps.results")}
            </span>
          </div>

          <div className="flex items-center gap-3">
            {/* Step indicator */}
            <div className="hidden sm:flex items-center gap-2 text-xs font-medium">
              {[
                { key: "steps.bodyPart", n: "1", done: true },
                { key: "steps.symptoms", n: "2", done: true },
                { key: "steps.results", n: "3", done: false, active: true },
              ].map((s, i) => (
                <div key={s.n} className="flex items-center gap-1.5">
                  <span
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                      s.done
                        ? "bg-blue-100 text-blue-600"
                        : "bg-blue-600 text-white"
                    }`}
                  >
                    {s.done ? "✓" : s.n}
                  </span>
                  <span
                    className={
                      s.active ? "text-blue-600 font-semibold" : "text-blue-400"
                    }
                    style={urduFont}
                  >
                    {t(s.key)}
                  </span>
                  {i < 2 && <div className="w-6 h-px bg-blue-300" />}
                </div>
              ))}
            </div>

            {/* Lang toggle */}
            <div className="flex items-center gap-1 bg-slate-100 border border-slate-200 rounded-full px-1 py-1">
              <LangToggleLight />
            </div>

            <button
              onClick={() => navigate("/body")}
              className="hidden sm:flex items-center gap-1.5 text-slate-500 hover:text-blue-600 border border-slate-200 hover:border-blue-300 rounded-lg px-3 py-1.5 text-sm font-medium transition-all"
              style={urduFont}
            >
              ↺ {t("results.newCheckBtn")}
            </button>
          </div>
        </div>
      </div>

      {/* ── CONTENT ── */}
      <div className="flex-1 max-w-4xl mx-auto w-full px-6 py-10">
        {/* Heading */}
        <div className="flex items-start justify-between mb-6">
          <div>
            <h2
              className="text-3xl font-serif font-semibold text-slate-900 tracking-tight mb-1"
              style={urduFont}
            >
              {t("results.heading")}
            </h2>
            <p className="text-slate-400 text-sm font-light" style={urduFont}>
              {results.length}{" "}
              {results.length === 1 ? t("results.sub1") : t("results.sub2")}
            </p>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="flex items-start gap-2.5 bg-amber-50 border border-amber-200 rounded-xl px-5 py-3.5 mb-8 text-amber-800 text-sm leading-relaxed">
          <span className="mt-0.5 flex-shrink-0">⚠️</span>
          <span style={urduFont}>{t("results.disclaimer")}</span>
        </div>

        {/* ── RESULT CARDS — all original fields ── */}
        <div className="flex flex-col gap-5">
          {results.map((condition, index) => {
            const conf =
              confidenceConfig[condition.confidence] || confidenceConfig.Low;
            const sev =
              severityConfig[condition.severity] || severityConfig.Mild;

            return (
              <div
                key={index}
                className={`bg-white/80 backdrop-blur-sm rounded-2xl border shadow-sm overflow-hidden transition-shadow hover:shadow-md ${
                  index === 0 ? "border-blue-300 border-2" : "border-slate-200"
                }`}
              >
                {/* Card header */}
                <div className="px-6 pt-5 pb-4 border-b border-slate-100">
                  <div
                    className={`flex items-start justify-between gap-4 mb-4 ${isUrdu ? "flex-row-reverse" : ""}`}
                  >
                    <div className={isUrdu ? "text-right" : ""}>
                      <h3 className="text-xl font-serif font-semibold text-slate-900 leading-tight mb-0.5">
                        {isUrdu
                          ? condition.disease.common_ur
                          : condition.disease.common}
                      </h3>
                      <p className="text-xs text-slate-400 italic">
                        {isUrdu
                          ? condition.disease.medical_ur
                          : condition.disease.medical}
                      </p>
                    </div>
                    {index === 0 && (
                      <span
                        className="flex-shrink-0 bg-blue-50 text-blue-700 border border-blue-200 text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-md"
                        style={urduFont}
                      >
                        {t("results.topMatch")}
                      </span>
                    )}
                  </div>

                  {/* Score bar */}
                  <div className="mb-4">
                    <div
                      className={`flex items-center justify-between mb-1.5 ${isUrdu ? "flex-row-reverse" : ""}`}
                    >
                      <span
                        className="text-xs font-semibold uppercase tracking-wider text-slate-400"
                        style={urduFont}
                      >
                        {t("results.matchScore")}
                      </span>
                      <span
                        className={`text-base font-bold ${scoreTextColor(condition.scorePercent)}`}
                      >
                        {condition.scorePercent}%
                      </span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-700 ${scoreBarColor(condition.scorePercent)}`}
                        style={{ width: `${condition.scorePercent}%` }}
                      />
                    </div>
                  </div>

                  {/* Badges */}
                  <div
                    className={`flex flex-wrap gap-2 ${isUrdu ? "flex-row-reverse" : ""}`}
                  >
                    <span
                      className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg border ${sev.text} ${sev.bg} ${sev.border}`}
                    >
                      <span className={`w-2 h-2 rounded-full ${sev.dot}`} />
                      <span style={urduFont}>
                        {sevLabel(condition.severity)} {t("results.severity")}
                      </span>
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg border ${conf.text} ${conf.bg} ${conf.border}`}
                    >
                      <span className={`w-2 h-2 rounded-full ${conf.dot}`} />
                      <span style={urduFont}>
                        {confLabel(condition.confidence)}{" "}
                        {t("results.confidence")}
                      </span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-slate-600">
                      <span style={urduFont}>
                        ✓ {condition.matchedCount}{" "}
                        {t("results.symptomsMatched")}
                      </span>
                    </span>
                  </div>
                </div>

                {/* Card body */}
                <div className="px-6 py-5 flex flex-col gap-5">
                  {/* Symptoms */}
                  <div>
                    <h4
                      className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3"
                      style={urduFont}
                    >
                      {t("results.symptomsLabel")}
                    </h4>
                    <div
                      className={`flex flex-wrap gap-2 ${isUrdu ? "flex-row-reverse" : ""}`}
                    >
                      {(isUrdu
                        ? condition.symptoms_ur
                        : condition.symptoms
                      ).map((symptom, i) => (
                        <span
                          key={i}
                          className="bg-slate-50 border border-slate-200 text-slate-600 text-xs font-medium px-3 py-1.5 rounded-lg"
                        >
                          {symptom}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Medicines */}
                  <div>
                    <h4
                      className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3"
                      style={urduFont}
                    >
                      {t("results.medicinesLabel")}
                    </h4>
                    <div className="flex flex-col gap-2">
                      {condition.treatment.medicines.map((med, i) => (
                        <div
                          key={i}
                          className={`flex items-start gap-3 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 ${isUrdu ? "flex-row-reverse" : ""}`}
                        >
                          <div className="w-7 h-7 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                            <span className="text-sm">💊</span>
                          </div>
                          <div className={isUrdu ? "text-right" : ""}>
                            <p className="text-sm font-semibold text-slate-800">
                              {med.name}
                              <span className="text-slate-400 font-normal ml-1.5">
                                ({med.brandName})
                              </span>
                            </p>
                            <p className="text-xs text-slate-400 mt-0.5">
                              {isUrdu ? med.note_ur : med.note}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Home care */}
                  <div>
                    <h4
                      className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3"
                      style={urduFont}
                    >
                      {t("results.homeCareLabel")}
                    </h4>

                    <div className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3">
                      <ul className="flex flex-col gap-2">
                        {(isUrdu
                          ? condition.treatment.homeCare_ur
                          : condition.treatment.homeCare
                        ).map((care, i) => (
                          <li
                            key={i}
                            className={`flex items-start gap-2.5 text-sm text-slate-600 ${isUrdu ? "flex-row-reverse" : ""}`}
                          >
                            <span className="w-5 h-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-bold">
                              ✓
                            </span>
                            {care}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Doctor warning — same condition check */}
                  {condition.treatment.seeDoctor && (
                    <div
                      className={`flex items-start gap-3 bg-red-50 border border-red-200 rounded-xl px-4 py-3.5 ${isUrdu ? "flex-row-reverse" : ""}`}
                    >
                      <span className="text-lg flex-shrink-0">⚠️</span>

                      <div className={isUrdu ? "text-right" : ""}>
                        <p
                          className="text-sm font-bold text-red-700 mb-0.5"
                          style={urduFont}
                        >
                          {t("results.seeDoctor")}
                        </p>

                        <p className="text-sm text-red-600">
                          {isUrdu
                            ? condition.treatment.warning_ur
                            : condition.treatment.warning}
                        </p>
                      </div>
                      
                    </div>
                  )}
                  <div className="mt-2">
                        <HospitalMap isUrdu={isUrdu} urduFont={urduFont} />
                      </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom actions */}
        <div
          className={`flex flex-wrap justify-between items-center gap-4 mt-8 pt-6 border-t border-slate-200 ${isUrdu ? "flex-row-reverse" : ""}`}
        >
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 bg-white border border-slate-200 hover:border-blue-300 text-slate-600 hover:text-blue-600 px-6 py-3 rounded-xl text-sm font-medium transition-all"
            style={urduFont}
          >
            {isUrdu ? "→" : "←"} {t("results.modifyBtn")}
          </button>
          <button
            onClick={() => navigate("/body")}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-6 py-3 rounded-xl text-sm font-semibold shadow-md shadow-blue-200 hover:-translate-y-0.5 transition-all"
            style={urduFont}
          >
            ↺ {t("results.newCheckBtn")}
          </button>
        </div>
      </div>
    </div>
  );
};

const LangToggleLight = () => {
  const { lang, toggleLang } = UseLang();
  const isUrdu = lang === "ur";
  return (
    <button
      onClick={toggleLang}
      className="flex items-center gap-1 transition-all duration-200"
    >
      <span
        className={`px-2.5 py-1 rounded-full text-xs font-bold transition-all duration-200 ${!isUrdu ? "bg-blue-600 text-white" : "text-slate-400 hover:text-slate-600"}`}
      >
        EN
      </span>
      <span className="text-slate-300 text-xs">|</span>
      <span
        className={`px-2.5 py-1 rounded-full text-xs font-bold transition-all duration-200 ${isUrdu ? "bg-blue-600 text-white" : "text-slate-400 hover:text-slate-600"}`}
        style={{ fontFamily: "'Noto Nastaliq Urdu', serif" }}
      >
        اردو
      </span>
    </button>
  );
};

export default Result;
