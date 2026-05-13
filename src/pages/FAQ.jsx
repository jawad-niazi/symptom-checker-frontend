import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { UseLang } from "../i18n/LanguageContext";

// ── Lang Toggle ─────────────────────────────────────────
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

// ── FAQ DATA ────────────────────────────────────────────
const FAQ_EN = [
  {
    category: "General",
    icon: "💬",
    items: [
      {
        q: "What is MedCheck?",
        a: "MedCheck is a rule-based expert system that matches your symptoms to possible medical conditions. It is designed for educational and informational purposes only.",
      },
      {
        q: "Is MedCheck a replacement for a doctor?",
        a: "No. MedCheck is not a medical diagnosis tool. It provides informational guidance only. Always consult a qualified healthcare professional for proper diagnosis and treatment.",
      },
      {
        q: "Is my data private?",
        a: "Yes. No personal data is stored. Your symptoms are processed locally and no information is saved after you leave the page.",
      },
    ],
  },
  {
    category: "How It Works",
    icon: "⚙️",
    items: [
      {
        q: "How does the matching work?",
        a: "The system compares your selected symptoms against a database of 330+ conditions. Each condition receives a score based on how many of its symptoms you selected, weighted by severity.",
      },
      {
        q: "What does the confidence level mean?",
        a: "High (≥80%) means your symptoms strongly match the condition. Moderate (55–79%) is a possible match. Low (<55%) is a weak match — consider it only if other results seem unlikely.",
      },
      {
        q: "Why does a condition not appear even if I selected most symptoms?",
        a: "The system uses minimum thresholds — a disease must meet both a minimum match count AND a minimum ratio before appearing. This prevents false positives.",
      },
      {
        q: "Why is it called rule-based?",
        a: "Unlike AI/ML models that learn from data, this system uses predefined medical rules. Every result is fully traceable and explainable — similar to how MYCIN, the first medical expert system, worked.",
      },
    ],
  },
  {
    category: "Results",
    icon: "📋",
    items: [
      {
        q: "Why are there multiple conditions in the results?",
        a: "Many symptoms overlap between conditions. The system shows all matching conditions ranked by score so you can see the most likely possibilities.",
      },
      {
        q: "What are the medicines shown?",
        a: "Medicines shown are common treatments for the condition using Pakistani brand names (e.g. Panadol, Brufen). They are informational only — do not take any medicine without a doctor's advice.",
      },
      {
        q: "What should I do after seeing results?",
        a: "Use the results as a guide to understand what might be happening. Then book an appointment with a doctor, especially if the condition shows 'See a Doctor' warning.",
      },
    ],
  },
  {
    category: "Technical",
    icon: "🔧",
    items: [
      {
        q: "Which body parts are covered?",
        a: "Head, Chest, Abdomen, Left Arm, Right Arm, Left Leg, Right Leg, Upper Back, Lower Back, Left Shoulder, Right Shoulder — 11 regions total.",
      },
      {
        q: "How many diseases are in the system?",
        a: "330+ diseases across all body regions, with 30 diseases per region. All conditions are Pakistan-specific with local terminology and brand names.",
      },
      {
        q: "Does it work on mobile?",
        a: "Yes. MedCheck is fully responsive and works on all screen sizes including mobile phones and tablets.",
      },
    ],
  },
];

const FAQ_UR = [
  {
    category: "عمومی",
    icon: "💬",
    items: [
      {
        q: "میڈچیک کیا ہے؟",
        a: "میڈچیک ایک اصول پر مبنی ماہر نظام ہے جو آپ کی علامات کو ممکنہ طبی حالات سے ملاتا ہے۔ یہ صرف تعلیمی اور معلوماتی مقاصد کے لیے بنایا گیا ہے۔",
      },
      {
        q: "کیا میڈچیک ڈاکٹر کا متبادل ہے؟",
        a: "نہیں۔ میڈچیک طبی تشخیص کا آلہ نہیں ہے۔ یہ صرف معلوماتی رہنمائی فراہم کرتا ہے۔ مناسب تشخیص اور علاج کے لیے ہمیشہ کسی قابل صحت پیشہ ور سے مشورہ کریں۔",
      },
      {
        q: "کیا میرا ڈیٹا محفوظ ہے؟",
        a: "ہاں۔ کوئی ذاتی ڈیٹا محفوظ نہیں کیا جاتا۔ آپ کی علامات مقامی طور پر پروسیس ہوتی ہیں اور صفحہ چھوڑنے کے بعد کوئی معلومات محفوظ نہیں رہتی۔",
      },
    ],
  },
  {
    category: "کام کرنے کا طریقہ",
    icon: "⚙️",
    items: [
      {
        q: "ملاپ کیسے کام کرتا ہے؟",
        a: "نظام آپ کی منتخب علامات کو ۳۳۰+ حالات کے ڈیٹابیس سے موازنہ کرتا ہے۔ ہر حالت کو اسکور ملتا ہے جو اس کی کتنی علامات آپ نے منتخب کی ہیں اور شدت کے مطابق حساب ہوتا ہے۔",
      },
      {
        q: "اعتماد کی سطح کا کیا مطلب ہے؟",
        a: "زیادہ (۸۰٪+) مطلب آپ کی علامات مضبوطی سے حالت سے ملتی ہیں۔ اعتدال (۵۵–۷۹٪) ممکنہ ملاپ ہے۔ کم (۵۵٪ سے کم) کمزور ملاپ ہے۔",
      },
      {
        q: "حالت ظاہر کیوں نہیں ہوتی اگرچہ زیادہ تر علامات منتخب کیں؟",
        a: "نظام کم از کم حد استعمال کرتا ہے — بیماری کو ظاہر ہونے کے لیے کم از کم ملاپ تعداد اور تناسب دونوں شرائط پوری کرنی ہوتی ہیں۔ یہ غلط نتائج سے بچاتا ہے۔",
      },
      {
        q: "اسے اصول پر مبنی کیوں کہتے ہیں؟",
        a: "AI/ML ماڈلز کے برعکس جو ڈیٹا سے سیکھتے ہیں، یہ نظام پہلے سے طے شدہ طبی اصول استعمال کرتا ہے۔ ہر نتیجہ مکمل طور پر قابلِ وضاحت ہے — بالکل ویسے جیسے MYCIN، پہلا طبی ماہر نظام، کام کرتا تھا۔",
      },
    ],
  },
  {
    category: "نتائج",
    icon: "📋",
    items: [
      {
        q: "نتائج میں کئی حالات کیوں ہیں؟",
        a: "بہت سی علامات مختلف حالات میں مشترک ہوتی ہیں۔ نظام تمام ملتے جلتے حالات اسکور کے مطابق ترتیب سے دکھاتا ہے۔",
      },
      {
        q: "دکھائی گئی ادویات کیا ہیں؟",
        a: "دکھائی گئی ادویات پاکستانی برانڈ ناموں (مثلاً پیناڈول، بروفن) کے ساتھ عام علاج ہیں۔ یہ صرف معلوماتی ہیں — ڈاکٹر کے مشورے کے بغیر کوئی دوائی نہ لیں۔",
      },
      {
        q: "نتائج دیکھنے کے بعد کیا کریں؟",
        a: "نتائج کو رہنمائی کے طور پر استعمال کریں۔ پھر ڈاکٹر سے ملاقات کریں، خاص طور پر اگر حالت میں 'ڈاکٹر سے ملیں' کی وارننگ ہو۔",
      },
    ],
  },
  {
    category: "تکنیکی",
    icon: "🔧",
    items: [
      {
        q: "کون سے جسمانی حصے شامل ہیں؟",
        a: "سر، سینہ، پیٹ، بایاں بازو، دایاں بازو، بایاں پاؤں، دایاں پاؤں، اوپری کمر، نچلی کمر، بایاں کندھا، دایاں کندھا — کل ۱۱ علاقے۔",
      },
      {
        q: "نظام میں کتنی بیماریاں ہیں؟",
        a: "تمام جسمانی علاقوں میں ۳۳۰+ بیماریاں، ہر علاقے میں ۳۰ بیماریاں۔ تمام حالات پاکستان-مخصوص اصطلاحات اور برانڈ ناموں کے ساتھ ہیں۔",
      },
      {
        q: "کیا یہ موبائل پر کام کرتا ہے؟",
        a: "ہاں۔ میڈچیک مکمل طور پر ریسپانسو ہے اور موبائل فون اور ٹیبلٹ سمیت تمام اسکرین سائز پر کام کرتا ہے۔",
      },
    ],
  },
];

// ── ACCORDION ITEM ──────────────────────────────────────
const AccordionItem = ({ q, a, isUrdu }) => {
  const [open, setOpen] = useState(false);
  const uf = isUrdu ? { fontFamily: "'Noto Nastaliq Urdu', serif" } : {};

  return (
    <div className={`border rounded-xl overflow-hidden transition-all duration-200 ${
      open ? "border-blue-300 shadow-sm" : "border-slate-200"
    }`}>
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-5 py-4 text-left bg-white hover:bg-slate-50 transition-colors"
      >
        <span
          className="font-semibold text-slate-800 pr-4 leading-snug"
          style={{ ...uf, fontSize: isUrdu ? "14px" : "14.5px", lineHeight: isUrdu ? 1.9 : 1.4 }}
        >
          {q}
        </span>
        <span className={`text-slate-400 flex-shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </span>
      </button>

      {open && (
        <div className="px-5 pb-4 bg-blue-50/40 border-t border-blue-100">
          <p
            className="text-slate-600 pt-3"
            style={{ ...uf, fontSize: isUrdu ? "13px" : "13.5px", lineHeight: isUrdu ? 2 : 1.7 }}
          >
            {a}
          </p>
        </div>
      )}
    </div>
  );
};

// ── MAIN PAGE ──────────────────────────────────────────
const FAQ = () => {
  const navigate = useNavigate();
  const { isUrdu } = UseLang();
  const [activeCategory, setActiveCategory] = useState(null);

  const uf = isUrdu ? { fontFamily: "'Noto Nastaliq Urdu', serif" } : {};
  const faqs = isUrdu ? FAQ_UR : FAQ_EN;

  const filtered = activeCategory
    ? faqs.filter(f => f.category === activeCategory)
    : faqs;

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-blue-50 via-slate-50 to-blue-50" dir="ltr">

      {/* ── TOPBAR ── */}
      <nav className="sticky top-0 z-50 flex items-center justify-between px-8 py-4 border-b border-slate-200/60 bg-white/70 backdrop-blur-md shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shadow-md shadow-blue-200 flex-shrink-0">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M12 5v14M5 12h14" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          </div>
          <button
            onClick={() => navigate("/how-it-works")}
            className="flex items-center gap-1.5 text-slate-500 hover:text-blue-600 border border-slate-200 hover:border-blue-300 rounded-lg px-3 py-1.5 text-sm font-medium transition-all"
          >
            ← <span style={uf}>{isUrdu ? "واپس" : "Back"}</span>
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
            <span style={uf}>{isUrdu ? "تشخیص شروع کریں ←" : "Start Diagnosis →"}</span>
          </button>
        </div>
      </nav>

      {/* ── HERO ── */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white text-center px-6 py-12">
        <div className="text-5xl mb-4">❓</div>
        <h1
          className="font-bold text-white mb-3"
          style={{
            ...uf,
            fontSize: isUrdu ? "clamp(22px, 3vw, 34px)" : "clamp(26px, 4vw, 42px)",
            lineHeight: isUrdu ? 1.8 : 1.15,
          }}
        >
          {isUrdu ? "اکثر پوچھے گئے سوالات" : "Frequently Asked Questions"}
        </h1>
        <p
          className="text-blue-100 max-w-md mx-auto"
          style={{ ...uf, fontSize: isUrdu ? "13px" : "15px", lineHeight: isUrdu ? 2 : 1.65 }}
        >
          {isUrdu
            ? "میڈچیک کے بارے میں عام سوالات کے جوابات"
            : "Answers to the most common questions about MedCheck"}
        </p>
      </div>

      <div className="flex-1 max-w-3xl mx-auto w-full px-6 py-10">

        {/* Category filter tabs */}
        <div className="flex flex-wrap gap-2 mb-8 justify-center">
          <button
            onClick={() => setActiveCategory(null)}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
              activeCategory === null
                ? "bg-blue-600 text-white shadow-md shadow-blue-200"
                : "bg-white border border-slate-200 text-slate-500 hover:border-blue-300 hover:text-blue-600"
            }`}
            style={uf}
          >
            {isUrdu ? "سب" : "All"}
          </button>
          {faqs.map(f => (
            <button
              key={f.category}
              onClick={() => setActiveCategory(f.category === activeCategory ? null : f.category)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeCategory === f.category
                  ? "bg-blue-600 text-white shadow-md shadow-blue-200"
                  : "bg-white border border-slate-200 text-slate-500 hover:border-blue-300 hover:text-blue-600"
              }`}
              style={uf}
            >
              <span>{f.icon}</span>
              <span>{f.category}</span>
            </button>
          ))}
        </div>

        {/* FAQ accordion sections */}
        <div className="flex flex-col gap-8">
          {filtered.map((section, si) => (
            <div key={si}>
              {/* Section heading */}
              <div className="flex items-center gap-2 mb-4">
                <span className="text-xl">{section.icon}</span>
                <h2
                  className="font-bold text-slate-800"
                  style={{ ...uf, fontSize: isUrdu ? "15px" : "17px", lineHeight: isUrdu ? 1.8 : 1.3 }}
                >
                  {section.category}
                </h2>
                <div className="flex-1 h-px bg-slate-200 ml-2" />
              </div>

              {/* Accordion items */}
              <div className="flex flex-col gap-2">
                {section.items.map((item, ii) => (
                  <AccordionItem
                    key={ii}
                    q={item.q}
                    a={item.a}
                    isUrdu={isUrdu}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Still have questions */}
        <div className="mt-10 bg-blue-50 border border-blue-200 rounded-2xl p-6 text-center">
          <p
            className="font-semibold text-blue-800 mb-1"
            style={{ ...uf, fontSize: isUrdu ? "14px" : "15px", lineHeight: isUrdu ? 1.8 : 1.3 }}
          >
            {isUrdu ? "ابھی بھی سوال ہے؟" : "Still have questions?"}
          </p>
          <p
            className="text-blue-600 text-sm"
            style={{ ...uf, fontSize: isUrdu ? "12px" : "13px", lineHeight: isUrdu ? 2 : 1.6 }}
          >
            {isUrdu
              ? "تشخیص شروع کریں اور نظام کو خود آزمائیں"
              : "Start a diagnosis and try the system yourself"}
          </p>
          <button
            onClick={() => navigate("/body")}
            className="mt-4 inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-xl text-sm font-semibold shadow-md shadow-blue-200 hover:-translate-y-0.5 transition-all"
          >
            <span style={uf}>{isUrdu ? "ابھی شروع کریں ←" : "Try it Now →"}</span>
          </button>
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

export default FAQ;
