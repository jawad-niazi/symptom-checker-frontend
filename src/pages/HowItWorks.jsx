import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { UseLang } from "../i18n/LanguageContext";

// ── Lang Toggle (same as other pages) ──────────────────
const LangToggleLight = () => {
  const { lang, toggleLang } = UseLang();
  const isUrdu = lang === "ur";
  return (
    <button onClick={toggleLang} className="flex items-center gap-1 transition-all duration-200">
      <span className={`px-2.5 py-1 rounded-full text-xs font-bold transition-all duration-200 ${
        !isUrdu ? "bg-blue-600 text-white" : "text-slate-400 hover:text-slate-600"
      }`}>EN</span>
      <span className="text-slate-300 text-xs">|</span>
      <span className={`px-2.5 py-1 rounded-full text-xs font-bold transition-all duration-200 ${
        isUrdu ? "bg-blue-600 text-white" : "text-slate-400 hover:text-slate-600"
      }`} style={{ fontFamily: "'Noto Nastaliq Urdu', serif" }}>اردو</span>
    </button>
  );
};

// ── DATA ───────────────────────────────────────────────
const STEPS_EN = [
  {
    n: "01",
    icon: "🫀",
    title: "Select Body Part",
    desc: "Choose the region of your body where symptoms are occurring — Head, Chest, Abdomen, Arms, Legs, or Back.",
    color: "bg-blue-50 border-blue-200",
    num: "text-blue-200",
    icon_bg: "bg-blue-100",
  },
  {
    n: "02",
    icon: "✅",
    title: "Choose Your Symptoms",
    desc: "From a curated list of symptoms for that body region, select all that apply. Use the search bar to find specific ones quickly.",
    color: "bg-violet-50 border-violet-200",
    num: "text-violet-200",
    icon_bg: "bg-violet-100",
  },
  {
    n: "03",
    icon: "⚙️",
    title: "Rule Engine Analyzes",
    desc: "Our rule-based expert system compares your selected symptoms against its medical knowledge base and calculates a match score for each condition.",
    color: "bg-amber-50 border-amber-200",
    num: "text-amber-200",
    icon_bg: "bg-amber-100",
  },
  {
    n: "04",
    icon: "📋",
    title: "View Ranked Results",
    desc: "Conditions are ranked by match score. Each result shows disease name, severity, confidence level, matched symptoms, medicines, and home care advice.",
    color: "bg-green-50 border-green-200",
    num: "text-green-200",
    icon_bg: "bg-green-100",
  },
];

const STEPS_UR = [
  {
    n: "۰۱",
    icon: "🫀",
    title: "جسمانی حصہ منتخب کریں",
    desc: "وہ علاقہ چنیں جہاں علامات ہیں — سر، سینہ، پیٹ، بازو، پاؤں یا کمر۔",
    color: "bg-blue-50 border-blue-200",
    num: "text-blue-200",
    icon_bg: "bg-blue-100",
  },
  {
    n: "۰۲",
    icon: "✅",
    title: "علامات منتخب کریں",
    desc: "اس جسمانی حصے سے متعلق علامات کی فہرست میں سے تمام موزوں علامات چنیں۔ تلاش کی مدد سے جلدی ڈھونڈیں۔",
    color: "bg-violet-50 border-violet-200",
    num: "text-violet-200",
    icon_bg: "bg-violet-100",
  },
  {
    n: "۰۳",
    icon: "⚙️",
    title: "نظام تجزیہ کرتا ہے",
    desc: "ہمارا اصول پر مبنی ماہر نظام آپ کی علامات کو طبی معلوماتی ذخیرے سے موازنہ کرتا ہے اور ہر بیماری کے لیے ملاپ اسکور حساب کرتا ہے۔",
    color: "bg-amber-50 border-amber-200",
    num: "text-amber-200",
    icon_bg: "bg-amber-100",
  },
  {
    n: "۰۴",
    icon: "📋",
    title: "درجہ بند نتائج دیکھیں",
    desc: "بیماریاں ملاپ اسکور کے مطابق ترتیب دی جاتی ہیں۔ ہر نتیجے میں بیماری کا نام، شدت، اعتماد، ملی ہوئی علامات، ادویات اور گھریلو علاج شامل ہوتا ہے۔",
    color: "bg-green-50 border-green-200",
    num: "text-green-200",
    icon_bg: "bg-green-100",
  },
];

const SCORING_EN = [
  { label: "Severity Weight", icon: "⚖️", desc: "Each symptom is weighted by severity — critical symptoms contribute more to the score than minor ones." },
  { label: "Match Ratio",     icon: "🎯", desc: "Score = (matched symptoms / total disease symptoms) × 100. A higher ratio means a stronger match." },
  { label: "Confidence Level",icon: "📊", desc: "High (≥80%) · Moderate (55–79%) · Low (<55%). Reflects how reliably the symptoms point to that condition." },
  { label: "Threshold Gates", icon: "🔒", desc: "A minimum match count AND ratio must be met before a disease appears in results — preventing false positives." },
];

const SCORING_UR = [
  { label: "شدت کا وزن",    icon: "⚖️", desc: "ہر علامت کو شدت کے مطابق وزن دیا جاتا ہے — اہم علامات اسکور میں زیادہ حصہ ڈالتی ہیں۔" },
  { label: "ملاپ تناسب",   icon: "🎯", desc: "اسکور = (ملی ہوئی علامات ÷ کل بیماری کی علامات) × ۱۰۰۔ زیادہ تناسب مضبوط ملاپ کی علامت ہے۔" },
  { label: "اعتماد کی سطح", icon: "📊", desc: "زیادہ (۸۰٪+) · اعتدال (۵۵–۷۹٪) · کم (۵۵٪ سے کم)۔ یہ ظاہر کرتا ہے کہ علامات کتنی یقین سے اس بیماری کی طرف اشارہ کرتی ہیں۔" },
  { label: "حد دروازے",     icon: "🔒", desc: "نتائج میں آنے سے پہلے کم از کم ملاپ تعداد اور تناسب کی شرط پوری ہونی چاہیے — غلط نتائج سے بچاؤ کے لیے۔" },
];

// ── MAIN PAGE ──────────────────────────────────────────
const HowItWorks = () => {
  const navigate = useNavigate();
  const { isUrdu } = UseLang();

  const uf = isUrdu ? { fontFamily: "'Noto Nastaliq Urdu', serif" } : {};
  const steps   = isUrdu ? STEPS_UR   : STEPS_EN;
  const scoring = isUrdu ? SCORING_UR : SCORING_EN;

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-blue-50 via-slate-50 to-blue-50" dir="ltr">

      {/* ── TOPBAR ── */}
      <nav className="sticky top-0 z-50 flex items-center justify-between px-8 py-4 border-b border-slate-200/60 bg-white/70 backdrop-blur-md shadow-sm">
        <div className="flex items-center gap-3">
          {/* Logo */}
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shadow-md shadow-blue-200 flex-shrink-0">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M12 5v14M5 12h14" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          </div>
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-1.5 text-slate-500 hover:text-blue-600 border border-slate-200 hover:border-blue-300 rounded-lg px-3 py-1.5 text-sm font-medium transition-all"
          >
            ← {isUrdu ? <span style={uf}>واپس</span> : "Back"}
          </button>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 bg-slate-100 border border-slate-200 rounded-full px-1 py-1">
            <LangToggleLight />
          </div>
          <button
            onClick={() => navigate("/body")}
            className="hidden sm:flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-5 py-2 rounded-xl text-sm font-semibold shadow-md shadow-blue-200 hover:-translate-y-0.5 hover:shadow-lg transition-all"
          >
            <span style={uf}>
              {isUrdu ? "تشخیص شروع کریں ←" : "Start Diagnosis →"}
            </span>
          </button>
        </div>
      </nav>

      {/* ── HERO BANNER ── */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white text-center px-6 py-14">
        <div className="inline-flex items-center gap-2 bg-white/15 border border-white/25 rounded-full px-4 py-1.5 text-xs font-medium mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
          <span style={uf}>
            {isUrdu ? "مکمل رہنمائی" : "Complete Guide"}
          </span>
        </div>
        <h1
          className="font-bold text-white mb-4 leading-tight"
          style={{
            ...uf,
            fontSize: isUrdu ? "clamp(24px, 3.5vw, 36px)" : "clamp(28px, 4vw, 48px)",
            lineHeight: isUrdu ? 1.8 : 1.1,
          }}
        >
          {isUrdu ? "یہ کیسے کام کرتا ہے؟" : "How It Works"}
        </h1>
        <p
          className="text-blue-100 max-w-xl mx-auto"
          style={{
            ...uf,
            fontSize: isUrdu ? "14px" : "16px",
            lineHeight: isUrdu ? 2.1 : 1.65,
          }}
        >
          {isUrdu
            ? "ذہین علامات جانچنے والے میں علامات سے نتائج تک کا مکمل سفر سمجھیں"
            : "Understand the complete journey from symptoms to results in our Smart Symptom Checker"}
        </p>
      </div>

      <div className="flex-1 max-w-4xl mx-auto w-full px-6 py-14 flex flex-col gap-16">

        {/* ══ SECTION 1 — STEP BY STEP ══ */}
        <section>
          <SectionHeading
            badge={isUrdu ? "طریقہ کار" : "Procedure"}
            title={isUrdu ? "مرحلہ وار رہنمائی" : "Step-by-Step Guide"}
            sub={isUrdu ? "چار آسان مراحل میں تشخیص حاصل کریں" : "Get your diagnosis in four simple steps"}
            isUrdu={isUrdu}
          />

          <div className="grid sm:grid-cols-2 gap-4 mt-8">
            {steps.map((step, i) => (
              <div
                key={i}
                className={`relative border rounded-2xl p-6 overflow-hidden transition-all hover:shadow-md hover:-translate-y-0.5 ${step.color}`}
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                {/* Big number watermark */}
                <span className={`absolute top-3 right-4 text-6xl font-black select-none pointer-events-none ${step.num}`}
                  style={{ fontFamily: "serif", lineHeight: 1 }}>
                  {step.n}
                </span>

                <div className={`w-10 h-10 rounded-xl ${step.icon_bg} flex items-center justify-center text-xl mb-4`}>
                  {step.icon}
                </div>

                <h3
                  className="font-bold text-slate-800 mb-2"
                  style={{ ...uf, fontSize: isUrdu ? "15px" : "16px", lineHeight: isUrdu ? 1.8 : 1.3 }}
                >
                  {step.title}
                </h3>
                <p
                  className="text-slate-500 leading-relaxed"
                  style={{ ...uf, fontSize: isUrdu ? "13px" : "14px", lineHeight: isUrdu ? 2 : 1.65 }}
                >
                  {step.desc}
                </p>

                {/* Connector arrow (not on last) */}
                {i < steps.length - 1 && (
                  <div className="hidden sm:block absolute -right-3 top-1/2 -translate-y-1/2 z-10 text-slate-300 text-lg">
                    {i % 2 === 0 ? "→" : ""}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* ══ SECTION 2 — RULE-BASED SYSTEM ══ */}
        <section>
          <SectionHeading
            badge={isUrdu ? "نظام" : "System"}
            title={isUrdu ? "اصول پر مبنی ماہر نظام" : "Rule-Based Expert System"}
            sub={isUrdu ? "مشین لرننگ نہیں — قابلِ وضاحت منطق" : "No machine learning — transparent, explainable logic"}
            isUrdu={isUrdu}
          />

          <div className="mt-8 grid sm:grid-cols-3 gap-4">
            {(isUrdu ? [
              { icon: "📖", title: "علم کا ذخیرہ", desc: "۱۱ جسمانی علاقوں میں ۳۳۰ سے زیادہ پاکستان-مخصوص بیماریاں، ہر ایک میں علامات، شدت اور علاج شامل ہے۔" },
              { icon: "🔍", title: "ملاپ انجن", desc: "ہر بیماری کو آپ کی منتخب علامات سے موازنہ کیا جاتا ہے — بالکل ویسے جیسے ایک ڈاکٹر سوچتا ہے۔" },
              { icon: "📊", title: "درجہ بندی", desc: "بیماریاں صرف اسکور کے مطابق نہیں بلکہ کم از کم ملاپ کی شرط پوری کرنے کے بعد دکھائی جاتی ہیں۔" },
            ] : [
              { icon: "📖", title: "Knowledge Base", desc: "330+ Pakistan-specific diseases across 11 body regions, each with symptoms, severity, and treatment data." },
              { icon: "🔍", title: "Matching Engine", desc: "Every disease is compared against your selected symptoms — the same logical process a doctor uses." },
              { icon: "📊", title: "Ranked Output", desc: "Diseases are shown only after meeting minimum match thresholds — not just by score alone." },
            ]).map((item, i) => (
              <div key={i} className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all">
                <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-xl mb-4">
                  {item.icon}
                </div>
                <h3
                  className="font-bold text-slate-800 mb-2"
                  style={{ ...uf, fontSize: isUrdu ? "14px" : "15px", lineHeight: isUrdu ? 1.8 : 1.3 }}
                >
                  {item.title}
                </h3>
                <p
                  className="text-slate-500"
                  style={{ ...uf, fontSize: isUrdu ? "12px" : "13.5px", lineHeight: isUrdu ? 2 : 1.65 }}
                >
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Why rule-based box */}
          <div className="mt-5 bg-blue-50 border border-blue-200 rounded-2xl p-6 flex gap-4 items-start">
            <span className="text-2xl flex-shrink-0">💡</span>
            <div>
              <h4
                className="font-bold text-blue-800 mb-1.5"
                style={{ ...uf, fontSize: isUrdu ? "14px" : "15px", lineHeight: isUrdu ? 1.8 : 1.3 }}
              >
                {isUrdu ? "اصول پر مبنی نظام کیوں؟" : "Why Rule-Based?"}
              </h4>
              <p
                className="text-blue-700"
                style={{ ...uf, fontSize: isUrdu ? "12px" : "13.5px", lineHeight: isUrdu ? 2 : 1.65 }}
              >
                {isUrdu
                  ? "مشین لرننگ کے برعکس، اصول پر مبنی نظام مکمل طور پر قابلِ وضاحت ہے — ہر نتیجے کی وجہ واضح ہوتی ہے۔ لیبل شدہ ڈیٹاسیٹ کی ضرورت نہیں، اور ڈاکٹروں کے لیے سمجھنا آسان ہے۔ MYCIN جیسے کلاسک طبی ماہر نظاموں سے متاثر۔"
                  : "Unlike machine learning, a rule-based system is fully transparent — every result has a clear, traceable reason. No labeled training data required, easy for doctors to verify, and inspired by classical medical expert systems like MYCIN."}
              </p>
            </div>
          </div>
        </section>

        {/* ══ SECTION 3 — SCORING ══ */}
        <section>
          <SectionHeading
            badge={isUrdu ? "اسکورنگ" : "Scoring"}
            title={isUrdu ? "ملاپ اور اسکورنگ کیسے کام کرتی ہے" : "How Matching & Scoring Works"}
            sub={isUrdu ? "ہر فیصلے کے پیچھے کا حساب" : "The calculation behind every result"}
            isUrdu={isUrdu}
          />

          {/* Score formula box */}
          <div className="mt-8 bg-slate-900 rounded-2xl p-6 text-center mb-6">
            <p className="text-slate-400 text-xs font-bold tracking-widest uppercase mb-3">
              {isUrdu ? <span style={uf}>اسکور فارمولا</span> : "Score Formula"}
            </p>
            <div className="text-white font-mono text-lg sm:text-xl font-bold">
              scorePercent = (matchedCount / totalSymptoms) × 100
            </div>
            <p className="text-slate-400 text-xs mt-3" style={isUrdu ? { ...uf, fontSize: "12px" } : {}}>
              {isUrdu
                ? "شدت کے وزن سے ایڈجسٹ کیا جاتا ہے"
                : "Adjusted by severity weight of each symptom"}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {scoring.map((item, i) => (
              <div key={i} className="bg-white border border-slate-200 rounded-2xl p-5 flex gap-4 items-start shadow-sm hover:shadow-md transition-all">
                <span className="text-2xl flex-shrink-0">{item.icon}</span>
                <div>
                  <h4
                    className="font-bold text-slate-800 mb-1.5"
                    style={{ ...uf, fontSize: isUrdu ? "14px" : "14px", lineHeight: isUrdu ? 1.8 : 1.3 }}
                  >
                    {item.label}
                  </h4>
                  <p
                    className="text-slate-500"
                    style={{ ...uf, fontSize: isUrdu ? "12px" : "13px", lineHeight: isUrdu ? 2 : 1.6 }}
                  >
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Confidence scale */}
          <div className="mt-5 bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
            <p
              className="text-xs font-bold tracking-widest uppercase text-slate-400 mb-4"
              style={uf}
            >
              {isUrdu ? "اعتماد کی سطح" : "Confidence Scale"}
            </p>
            <div className="flex flex-col gap-2.5">
              {[
                { label: isUrdu ? "زیادہ اعتماد"     : "High Confidence",     range: "≥ 80%",  bar: "w-full",    color: "bg-green-500", text: "text-green-700", bg: "bg-green-50 border-green-200" },
                { label: isUrdu ? "اعتدال کا اعتماد" : "Moderate Confidence", range: "55–79%", bar: "w-3/4",     color: "bg-amber-500", text: "text-amber-700", bg: "bg-amber-50 border-amber-200" },
                { label: isUrdu ? "کم اعتماد"         : "Low Confidence",      range: "< 55%",  bar: "w-2/5",     color: "bg-red-400",   text: "text-red-700",   bg: "bg-red-50 border-red-200"   },
              ].map((c, i) => (
                <div key={i} className={`flex items-center gap-3 border rounded-xl px-4 py-3 ${c.bg}`}>
                  <span className={`text-xs font-bold ${c.text} w-36 flex-shrink-0`} style={uf}>{c.label}</span>
                  <div className="flex-1 h-2 bg-white/60 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full ${c.color} ${c.bar}`} />
                  </div>
                  <span className={`text-xs font-bold ${c.text} w-14 text-right flex-shrink-0`}>{c.range}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══ FAQ BUTTON ══ */}
        <section className="text-center pb-4">
          <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm">
            <div className="text-4xl mb-4">❓</div>
            <h3
              className="font-bold text-slate-900 mb-2"
              style={{ ...uf, fontSize: isUrdu ? "18px" : "22px", lineHeight: isUrdu ? 1.8 : 1.3 }}
            >
              {isUrdu ? "اکثر پوچھے گئے سوالات" : "Frequently Asked Questions"}
            </h3>
            <p
              className="text-slate-400 mb-6 max-w-sm mx-auto"
              style={{ ...uf, fontSize: isUrdu ? "13px" : "14px", lineHeight: isUrdu ? 2 : 1.65 }}
            >
              {isUrdu
                ? "اپنے سوالات کے جواب یہاں تلاش کریں"
                : "Find answers to the most common questions about the app"}
            </p>
            <button
              onClick={() => navigate("/faq")}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-3.5 rounded-xl font-semibold shadow-lg shadow-blue-200 hover:-translate-y-0.5 hover:shadow-xl transition-all"
              style={{ fontSize: isUrdu ? "14px" : "15px" }}
            >
              <span style={uf}>{isUrdu ? "سوالات دیکھیں ←" : "View FAQs →"}</span>
            </button>
          </div>
        </section>

        {/* ══ DISCLAIMER ══ */}
        <div className="flex items-start gap-3 bg-amber-50 border border-amber-200 rounded-2xl px-6 py-4">
          <span className="text-lg flex-shrink-0 mt-0.5">⚠️</span>
          <p
            className="text-amber-800"
            style={{ ...uf, fontSize: isUrdu ? "12px" : "13px", lineHeight: isUrdu ? 2 : 1.65 }}
          >
            {isUrdu
              ? "یہ ایپ صرف تعلیمی مقاصد کے لیے ہے اور پیشہ ور طبی تشخیص کا متبادل نہیں ہے۔ کسی بھی علامت کے لیے ہمیشہ قابل ڈاکٹر سے رجوع کریں۔"
              : "This app is for educational purposes only and is not a substitute for professional medical diagnosis. Always consult a qualified doctor for any health concern."}
          </p>
        </div>

      </div>

      {/* ── FOOTER ── */}
      <footer className="border-t border-slate-200 bg-white/60 py-5 text-center">
        <p className="text-xs text-slate-400" style={uf}>
          {isUrdu ? "میڈچیک — ذہین علامات جانچنے والا © ۲۰۲۵" : "MedCheck — Smart Symptom Checker © 2025"}
        </p>
      </footer>

    </div>
  );
};

// ── Reusable section heading ──
const SectionHeading = ({ badge, title, sub, isUrdu }) => {
  const uf = isUrdu ? { fontFamily: "'Noto Nastaliq Urdu', serif" } : {};
  return (
    <div className="text-center">
      <span className="inline-block bg-blue-100 text-blue-700 text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full mb-3" style={uf}>
        {badge}
      </span>
      <h2
        className="font-bold text-slate-900 mb-2"
        style={{ ...uf, fontSize: isUrdu ? "clamp(18px, 2.5vw, 26px)" : "clamp(22px, 3vw, 32px)", lineHeight: isUrdu ? 1.8 : 1.2 }}
      >
        {title}
      </h2>
      <p
        className="text-slate-400 max-w-lg mx-auto"
        style={{ ...uf, fontSize: isUrdu ? "13px" : "15px", lineHeight: isUrdu ? 2 : 1.6 }}
      >
        {sub}
      </p>
    </div>
  );
};

export default HowItWorks;
