// src/pages/Symptoms.jsx
import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../services/api";
import { UseLang } from "../i18n/LanguageContext";
import LangToggle from "../components/LangToggle";

const Symptoms = () => {
  
  const { bodyPart } = useParams(); // "head,chest,abdomen"
  const bodyParts = bodyPart.split(","); // ["head","chest","abdomen"]
  console.log("Fetching for bodyPart:", bodyPart);
  const navigate = useNavigate();
  const { t, isUrdu } = UseLang();
  const [urduMap, setUrduMap] = useState({});
  const [allSymptoms,      setAllSymptoms]      = useState([]);
  const [selectedSymptoms, setSelectedSymptoms] = useState([]);
  const [searchQuery,      setSearchQuery]      = useState("");
  const [loading,          setLoading]          = useState(false);

  const urduFont = isUrdu ? { fontFamily: "'Noto Nastaliq Urdu', serif" } : {};

  // ── ALL ORIGINAL LOGIC UNCHANGED ──
  useEffect(() => {
    if (!bodyPart) return;
    const fetchConditions = async () => {
      setLoading(true);
      try {
        const { data } = await API.get(`/conditions/${bodyPart}`);
        const symptomSet = new Set();
const map = {};

// Map mein English symptom ko exactly match karo
data.forEach((condition) => {
  condition.symptoms.forEach((symptom, index) => {
    symptomSet.add(symptom);
    if (condition.symptoms_ur?.[index] && !map[symptom]) {
      map[symptom] = condition.symptoms_ur[index];
    }
  });
});

setAllSymptoms([...symptomSet]);
setUrduMap(map);
      } catch (error) {
        console.error("Error fetching symptoms:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchConditions();
  }, [bodyPart]);

  const toggleSymptom = (symptom) => {
    setSelectedSymptoms((prev) =>
      prev.includes(symptom) ? prev.filter((s) => s !== symptom) : [...prev, symptom]
    );
  };

  const handleSubmit = async () => {
    console.log("Selected Symptoms:", selectedSymptoms);
    try {
      const { data } = await API.post("/check", {
  bodyParts,          // ← array
  symptoms: selectedSymptoms,
});
      navigate("/result", { state: { results: data } });
    } catch (error) {
      console.error("Error checking symptoms:", error);
    }
  };

  // Derived filtered list — does NOT mutate allSymptoms
  const filteredSymptoms = allSymptoms.filter((sym) =>
    sym.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Translated body part name for display
  const bodyPartLabel = t(`bodySelect.parts.${bodyPart}`) !== `bodySelect.parts.${bodyPart}`
    ? t(`bodySelect.parts.${bodyPart}`)
    : bodyPart;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-blue-50 flex flex-col">

      {/* ── TOPBAR ── */}
      <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">

          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate("/body")}
              className="flex items-center gap-1.5 text-slate-500 hover:text-blue-600 border border-slate-200 hover:border-blue-300 rounded-lg px-3 py-1.5 text-sm font-medium transition-all"
            >
              {isUrdu ? "→" : "←"}
              <span style={urduFont}>{t("nav.back")}</span>
            </button>
            <span className="text-slate-300">|</span>
            <span className="font-semibold text-slate-800 text-base">
              <span style={urduFont}>{t("steps.symptoms")}</span>
              {" — "}
              <span className="italic text-blue-600 font-normal" style={urduFont}>
                {bodyPartLabel}
              </span>
            </span>
          </div>

          <div className="flex items-center gap-3">
            {/* Step indicator */}
            <div className="hidden sm:flex items-center gap-2 text-xs font-medium">
              {[
                { key: "steps.bodyPart", n: "1", done: true,   active: false },
                { key: "steps.symptoms", n: "2", done: false,  active: true  },
                { key: "steps.results",  n: "3", done: false,  active: false },
              ].map((s, i) => (
                <div key={s.n} className="flex items-center gap-1.5">
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                    s.done ? "bg-blue-100 text-blue-600" : s.active ? "bg-blue-600 text-white" : "bg-slate-200 text-slate-400"
                  }`}>
                    {s.done ? "✓" : s.n}
                  </span>
                  <span className={s.active ? "text-blue-600 font-semibold" : s.done ? "text-blue-400" : "text-slate-400"}
                    style={urduFont}>
                    {t(s.key)}
                  </span>
                  {i < 2 && <div className="w-6 h-px bg-slate-300" />}
                </div>
              ))}
            </div>
            {/* Lang toggle */}
            <div className="flex items-center gap-1 bg-slate-100 border border-slate-200 rounded-full px-1 py-1">
              <LangToggleLight />
            </div>
          </div>
        </div>
      </div>

      {/* ── MAIN CONTENT ── */}
      <div className="flex-1 max-w-5xl mx-auto w-full px-6 py-8 flex flex-col">

        <div className="mb-6">
          <h2 className="text-3xl font-serif font-semibold text-slate-900 tracking-tight mb-1" style={urduFont}>
            {t("symptoms.heading")}
          </h2>
          <p className="text-slate-400 font-light text-sm" style={urduFont}>
            {t("symptoms.sub")}{" "}
            <span className="font-medium text-slate-600">{bodyPartLabel}</span>
          </p>
        </div>

        {/* ── TWO COLUMN LAYOUT ── */}
        <div className="flex flex-col lg:flex-row gap-6 flex-1">

          {/* LEFT — Search + List */}
          <div className="flex-1 flex flex-col min-h-0">

            {/* Search bar */}
            <div className="relative mb-4">
              <div className={`absolute ${isUrdu ? "right-3.5" : "left-3.5"} top-1/2 -translate-y-1/2 text-slate-400`}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="1.8"/>
                  <path d="M21 21l-4.35-4.35" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
                </svg>
              </div>
              <input
                type="text"
                placeholder={t("symptoms.searchPlaceholder")}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`w-full ${isUrdu ? "pr-10 pl-4 text-right" : "pl-10 pr-4"} py-3 bg-white border border-slate-200 rounded-xl text-sm text-slate-700 placeholder-slate-300 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 shadow-sm transition-all`}
                style={urduFont}
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery("")}
                  className={`absolute ${isUrdu ? "left-3.5" : "right-3.5"} top-1/2 -translate-y-1/2 text-slate-300 hover:text-slate-500`}>
                  ✕
                </button>
              )}
            </div>

            {/* Count bar */}
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400" style={urduFont}>
                {searchQuery
                  ? `${filteredSymptoms.length} ${t("symptoms.resultsFor")} "${searchQuery}"`
                  : `${allSymptoms.length} ${t("symptoms.available")}`}
              </span>
              {selectedSymptoms.length > 0 && (
                <button onClick={() => setSelectedSymptoms([])}
                  className="text-xs text-red-400 hover:text-red-600 font-medium transition-colors"
                  style={urduFont}>
                  {t("symptoms.clearAll")}
                </button>
              )}
            </div>

            {/* Symptom list */}
            <div className="flex-1 overflow-y-auto pr-1" style={{ maxHeight: "420px" }}>
              {loading ? (
                <div className="flex flex-col items-center justify-center py-16 gap-3">
                  <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
                  <p className="text-sm text-slate-400" style={urduFont}>{t("symptoms.loading")}</p>
                </div>
              ) : filteredSymptoms.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 text-slate-400 gap-2">
                  <span className="text-3xl">🔍</span>
                  <p className="text-sm" style={urduFont}>{t("symptoms.noMatch")} "{searchQuery}"</p>
                </div>
              ) : (
                <div className="grid md:grid-cols-2 gap-2.5">
                  {filteredSymptoms.map((symptom, index) => {
                    const isChecked = selectedSymptoms.includes(symptom);
                    return (
                      <label key={index}
                        className={`flex items-center gap-3 p-3.5 rounded-xl border cursor-pointer transition-all duration-150 select-none ${
                          isChecked
                            ? "bg-blue-50 border-blue-300 shadow-sm"
                            : "bg-white border-slate-200 hover:border-blue-300 hover:bg-slate-50"
                        } ${isUrdu ? "flex-row-reverse" : ""}`}>
                        <div onClick={() => toggleSymptom(symptom)}
                          className={`w-5 h-5 rounded-md border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                            isChecked ? "bg-blue-600 border-blue-600" : "border-slate-300 bg-white"
                          }`}>
                          {isChecked && (
                            <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                              <path d="M2 6l3 3 5-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                          )}
                        </div>
                        <input type="checkbox" className="hidden" checked={isChecked} onChange={() => toggleSymptom(symptom)}/>
                        <span className={`text-sm font-medium ${isChecked ? "text-blue-700" : "text-slate-600"}`}>
                         {isUrdu ? (urduMap[symptom] || "") : symptom}
                        </span>
                      </label>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* RIGHT — Selected panel */}
          <div className="w-full lg:w-72 flex-shrink-0">
            <div className="bg-white/80 backdrop-blur-sm border border-slate-200 rounded-2xl p-5 shadow-sm sticky top-20">

              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-bold text-slate-800" style={urduFont}>
                  {t("symptoms.panelTitle")}
                </span>
                {selectedSymptoms.length > 0 && (
                  <span className="bg-slate-900 text-white text-xs font-bold px-2.5 py-0.5 rounded-full">
                    {selectedSymptoms.length}
                  </span>
                )}
              </div>

              {selectedSymptoms.length === 0 ? (
                <div className="text-center py-6">
                  <p className="text-2xl mb-2">🩺</p>
                  <p className="text-xs text-slate-400 leading-relaxed" style={urduFont}>
                    {t("symptoms.panelEmpty")}
                  </p>
                </div>
              ) : (
                <div className="flex flex-col gap-1.5 mb-4 max-h-64 overflow-y-auto">
                  {selectedSymptoms.map((s, i) => (
                    <div key={i} className={`flex items-center justify-between bg-blue-50 border border-blue-100 rounded-lg px-3 py-2 ${isUrdu ? "flex-row-reverse" : ""}`}>
                      <span className="text-xs font-medium text-blue-700 leading-tight">{isUrdu ? (urduMap[s] || "") : s}</span>
                      <button onClick={() => toggleSymptom(s)}
                        className="text-blue-300 hover:text-red-400 transition-colors ml-2 flex-shrink-0 text-base leading-none">
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {selectedSymptoms.length > 0 && (
                <button onClick={() => setSelectedSymptoms([])}
                  className="w-full mb-3 py-2 border border-red-200 text-red-400 hover:bg-red-50 rounded-lg text-xs font-medium transition-all"
                  style={urduFont}>
                  {t("symptoms.clearAll")}
                </button>
              )}

              {/* ── SAME handleSubmit logic ── */}
              <button
                onClick={handleSubmit}
                disabled={selectedSymptoms.length === 0}
                className={`w-full py-3.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
                  selectedSymptoms.length > 0
                    ? "bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg shadow-blue-200 hover:shadow-xl hover:shadow-blue-300 hover:-translate-y-0.5"
                    : "bg-slate-100 text-slate-400 cursor-not-allowed"
                }`}
                style={urduFont}
              >
                {selectedSymptoms.length > 0
                  ? `${t("symptoms.analyzeBtn")} ${selectedSymptoms.length} ${
                      selectedSymptoms.length === 1
                        ? t("symptoms.analyzeBtn2")
                        : t("symptoms.analyzeBtn3")
                    } →`
                  : t("symptoms.selectFirst")}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const LangToggleLight = () => {
  const { lang, toggleLang } = UseLang();
  const isUrdu = lang === "ur";
  return (
    <button onClick={toggleLang} className="flex items-center gap-1 transition-all duration-200">
      <span className={`px-2.5 py-1 rounded-full text-xs font-bold transition-all duration-200 ${!isUrdu ? "bg-blue-600 text-white" : "text-slate-400 hover:text-slate-600"}`}>EN</span>
      <span className="text-slate-300 text-xs">|</span>
      <span className={`px-2.5 py-1 rounded-full text-xs font-bold transition-all duration-200 ${isUrdu ? "bg-blue-600 text-white" : "text-slate-400 hover:text-slate-600"}`}
        style={{ fontFamily: "'Noto Nastaliq Urdu', serif" }}>اردو</span>
    </button>
  );
};

export default Symptoms;