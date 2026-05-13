// src/i18n/translations.js

const translations = {
  en: {
    // ── SHARED ──
    nav: {
      back: "Back",
      appName: "MedChk",
      badge: "Symptom Checker",
    },
    steps: {
      bodyPart: "Body Part",
      symptoms: "Symptoms",
      results: "Results",
    },
    disclaimer:
      "For educational purposes only. Not a substitute for professional medical advice.",

    // ── LANDING PAGE ──
    landing: {
      chip: "Rule-based Diagnostic System",
      title1: "Smart Symptom",
      title2: "Checker",
      subtitle:
        "Select your symptoms and get rule-based medical condition matching. Fast, structured and professional.",
      startBtn: "Start Check",
      howBtn: "How It Works",
      stat1Num: "100+",
      stat1Label: "Symptoms",
      stat2Num: "11",
      stat2Label: "Body Parts",
      stat3Num: "Rule",
      stat3Label: "Based Engine",
      feat1: "⚡ Instant Results",
      feat2: "🔒 Private & Secure",
      feat3: "🩺 Medically Structured",
      feat4: "📱 Mobile Friendly",
    },

    // ── BODY SELECT ──
    bodySelect: {
      heading: "Where are your symptoms?",
      sub: "Choose the body part where your symptoms are located.",
      noSelection: "No part selected yet",
      selectedLabel: "Selected",
      continueBtn: "Continue with",
      selectPrompt: "Select a body part",
      parts: {
        Head:            "Head",
        Chest:           "Chest",
        Abdomen:         "Abdomen",
        "Left Arm":      "Left Arm",
        "Right Arm":     "Right Arm",
        "Left Leg":      "Left Leg",
        "Right Leg":     "Right Leg",
        "Upper Back":    "Upper Back",
        "Lower Back":    "Lower Back",
        "Left Shoulder": "Left Shoulder",
        "Right Shoulder":"Right Shoulder",
      },
      subs: {
        Head:            "Neurological",
        Chest:           "Cardio / Pulm",
        Abdomen:         "Digestive",
        "Left Arm":      "Musculoskeletal",
        "Right Arm":     "Musculoskeletal",
        "Left Leg":      "Lower Limb",
        "Right Leg":     "Lower Limb",
        "Upper Back":    "Spine / Muscle",
        "Lower Back":    "Lumbar Region",
        "Left Shoulder": "Joint",
        "Right Shoulder":"Joint",
      },
    },

    // ── SYMPTOMS PAGE ──
    symptoms: {
      heading: "Select Your Symptoms",
      sub: "Choose all symptoms that apply for",
      searchPlaceholder: "Search symptoms…",
      available: "symptoms available",
      results: "result",
      resultsFor: "results for",
      clearAll: "Clear all",
      panelTitle: "Selected",
      panelEmpty: "Select symptoms from the list to begin",
      analyzeBtn: "Check",
      analyzeBtn2: "Symptom",
      analyzeBtn3: "Symptoms",
      selectFirst: "Select symptoms first",
      noMatch: "No symptoms match",
      loading: "Loading symptoms…",
    },

    // ── RESULTS PAGE ──
    results: {
      heading: "Possible Conditions",
      sub1: "condition matched based on your symptoms",
      sub2: "conditions matched based on your symptoms",
      disclaimer:
        "These results are informational only. Always consult a qualified doctor.",
      matchScore: "Match Score",
      severity: "Severity",
      confidence: "Confidence",
      symptomsMatched: "symptoms matched",
      symptomsLabel: "Symptoms",
      medicinesLabel: "Medicines",
      homeCareLabel: "Home Care",
      seeDoctor: "See Doctor",
      topMatch: "Top Match",
      modifyBtn: "Edit Symptoms",
      newCheckBtn: "New Check",
      noResults: "No matching conditions found.",
      noResultsSub: "Try selecting different symptoms or a different body part.",
      startOver: "Start Over",
      high: "High",
      moderate: "Moderate",
      low: "Low",
      mild: "Mild",
      severe: "Severe",
    },
  },

  // ══════════════════════════════════════════════
  ur: {
    // ── SHARED ──
    nav: {
      back: "واپس جائیں",
      appName: "میڈچیک",
      badge: "سمپٹم چیکر",
    },
    steps: {
      bodyPart: "جسم کا حصہ",
      symptoms: "علامات",
      results: "نتائج",
    },
    disclaimer:
      "یہ صرف معلومات کے لیے ہے، درست تشخیص کے لیے ڈاکٹر سے رجوع کریں۔",

    // ── LANDING PAGE ──
    landing: {
      chip: "سمپل میڈیکل سسٹم",
      title1: "سمپٹم",
      title2: "چیکر",
      subtitle:
        "اپنی علامات منتخب کریں اور ممکنہ بیماری کے بارے میں آسانی سے جانیں۔",
      startBtn: "چیک شروع کریں",
      howBtn: "یہ کیسے کام کرتا ہے",
      stat1Num: "١٠٠+",
      stat1Label: "علامات",
      stat2Num: "١١",
      stat2Label: "جسم کے حصے",
      stat3Num: "سمپل",
      stat3Label: "سسٹم",
      feat1: "⚡ فوری نتیجہ",
      feat2: "🔒 محفوظ اور نجی",
      feat3: "🩺 آسان رہنمائی",
      feat4: "📱 موبائل کے لیے آسان",
    },

    // ── BODY SELECT ──
    bodySelect: {
      heading: "آپ کو تکلیف کہاں ہے؟",
      sub: "جسم کا وہ حصہ منتخب کریں جہاں مسئلہ ہے۔",
      noSelection: "ابھی کچھ منتخب نہیں کیا",
      selectedLabel: "منتخب حصہ",
      continueBtn: "آگے بڑھیں",
      selectPrompt: "کوئی حصہ منتخب کریں",
      searchPlaceholder: "جسم کا حصہ تلاش کریں...",

      parts: {
        Head: "سر",
        Chest: "سینہ",
        Abdomen: "پیٹ",
        "Left Arm": "بایاں بازو",
        "Right Arm": "دایاں بازو",
        "Left Leg": "بائیں ٹانگ",
        "Right Leg": "دائیں ٹانگ",
        "Upper Back": "اوپری کمر",
        "Lower Back": "نچلی کمر",
        "Left Shoulder": "بایاں کندھا",
        "Right Shoulder": "دایاں کندھا",
      },

      subs: {
        Head: "دماغ / اعصاب",
        Chest: "دل / سانس",
        Abdomen: "معدہ / ہاضمہ",
        "Left Arm": "پٹھے / ہڈی",
        "Right Arm": "پٹھے / ہڈی",
        "Left Leg": "ٹانگ",
        "Right Leg": "ٹانگ",
        "Upper Back": "کمر",
        "Lower Back": "کمر",
        "Left Shoulder": "جوڑ",
        "Right Shoulder": "جوڑ",
      },
    },

    // ── SYMPTOMS PAGE ──
    symptoms: {
      heading: "اپنی علامات منتخب کریں",
      sub: "جسم کے اس حصے کے لیے علامات منتخب کریں",
      searchPlaceholder: "علامت تلاش کریں...",
      available: "علامات موجود ہیں",
      results: "نتیجہ",
      resultsFor: "کے نتائج",
      clearAll: "سب ہٹائیں",
      panelTitle: "منتخب علامات",
      panelEmpty: "ابھی کوئی علامت منتخب نہیں کی",
      analyzeBtn: "نتائج دیکھیں",
      analyzeBtn2: "علامت",
      analyzeBtn3: "علامات",
      selectFirst: "پہلے کم از کم ایک علامت منتخب کریں",
      noMatch: "کوئی علامت نہیں ملی",
      loading: "علامات لوڈ ہو رہی ہیں...",
    },

    // ── RESULTS PAGE ──
    results: {
      heading: "ممکنہ بیماریاں",
      sub1: "ایک ممکنہ بیماری سامنے آئی",
      sub2: "کئی ممکنہ بیماریاں سامنے آئیں",
      disclaimer:
        "یہ نتائج صرف معلومات کے لیے ہیں، درست تشخیص کے لیے ڈاکٹر سے رجوع کریں۔",
      matchScore: "میل کی شرح",
      severity: "حالت کی شدت",
      confidence: "یقین کی سطح",
      symptomsMatched: "ملتی ہوئی علامات",
      symptomsLabel: "علامات",
      medicinesLabel: "دوائیں",
      homeCareLabel: "گھر پر احتیاط",
      seeDoctor: "ڈاکٹر سے فوراً رابطہ کریں",
      topMatch: "سب سے زیادہ ممکن",
      modifyBtn: "علامات تبدیل کریں",
      newCheckBtn: "نیا چیک کریں",
      noResults: "کوئی نتیجہ نہیں ملا",
      noResultsSub: "دوسری علامات یا جسم کا حصہ منتخب کریں",
      startOver: "دوبارہ شروع کریں",
      high: "زیادہ",
      moderate: "درمیانہ",
      low: "کم",
      mild: "ہلکی",
      severe: "شدید",
    },

    // ── HOW IT WORKS ──
    howItWorks: {
      title: "یہ کیسے کام کرتا ہے؟",
      subtitle: "علامات سے نتائج تک مکمل عمل کو سمجھیں",

      step1Title: "جسم کا حصہ منتخب کریں",
      step1Desc: "جسم کا وہ حصہ منتخب کریں جہاں آپ کو مسئلہ ہے",

      step2Title: "علامات منتخب کریں",
      step2Desc: "فہرست میں سے اپنی علامات منتخب کریں",

      step3Title: "سسٹم تجزیہ کرتا ہے",
      step3Desc: "سسٹم آپ کی علامات کو بیماریوں سے ملا کر نتیجہ بناتا ہے",

      step4Title: "نتائج دیکھیں",
      step4Desc: "آپ کو ممکنہ بیماری، شدت اور رہنمائی ملتی ہے",
    },

    // ── FAQ ──
    faq: {
      title: "اکثر پوچھے گئے سوالات",
      subtitle: "ایپ کے بارے میں عام سوالات کے جواب",

      q1: "میڈچیک کیا ہے؟",
      a1: "یہ ایک سمپٹم چیکر ہے جو علامات کے مطابق رہنمائی دیتا ہے",

      q2: "کیا یہ ڈاکٹر کا متبادل ہے؟",
      a2: "نہیں، درست تشخیص کے لیے ڈاکٹر سے رجوع کریں",

      q3: "کیا میری معلومات محفوظ ہیں؟",
      a3: "جی ہاں، کوئی ڈیٹا محفوظ نہیں کیا جاتا",

      q4: "یہ کیسے کام کرتا ہے؟",
      a4: "یہ آپ کی علامات کو بیماریوں سے ملا کر نتائج دیتا ہے",

      q5: "نتائج کے بعد کیا کریں؟",
      a5: "ضرورت ہو تو ڈاکٹر سے رابطہ کریں",
    },
  },
};

export default translations;