/* ===== Shared portfolio projects data ===== */
const GH = "https://github.com/adharv-afk";

const PROJECTS = [
  {
    n: "01",
    t: "AI Animal Detection",
    k: "Computer vision",
    s: "Built",
    featured: true,
    d: "A computer-vision project using YOLO to detect animals from visual input, developed and experimented with using Python notebooks and cloud-based workflows.",
    tech: ["YOLO", "Python", "Jupyter Notebook", "Google Colab"],
    repo: GH,
    art: "detect"
  },
  {
    n: "02",
    t: "Voice Clone Detector",
    k: "AI / ML",
    s: "Built",
    featured: true,
    d: "A project focused on identifying potentially AI-generated or voice-cloned audio.",
    tech: ["Python"],
    repo: "https://github.com/adharv-afk/voice-clone-detector",
    art: "voice"
  },
  {
    n: "03",
    t: "AI Knowledge Assistant",
    k: "AI / ML",
    s: "Built",
    featured: true,
    d: "An AI-powered knowledge assistant designed to answer questions from PDFs, retrieve relevant document information, and maintain conversation history.",
    tech: ["Python", "LangChain", "Google Gemini", "FAISS", "RAG"],
    repo: "https://github.com/adharv-afk/knowledge-assistant",
    art: "rag"
  },
  {
    n: "04",
    t: "Pentesting on ColdBox",
    k: "Cybersecurity",
    s: "Built",
    featured: false,
    d: "A cybersecurity minor project demonstrating SQL Injection, XSS, and Session Fixation using ColdBox in a controlled environment.",
    tech: ["ColdBox", "ColdFusion"],
    repo: "https://github.com/adharv-afk/Pentesting-on-ColdBox",
    art: "pentest"
  },
  {
    n: "05",
    t: "Smart Weather Monitoring Station",
    k: "Embedded systems",
    s: "Concept",
    featured: false,
    d: "An STM32-based environmental monitoring concept designed to track weather conditions and provide email alerts when readings cross configured limits.",
    tech: ["STM32", "Embedded C", "Sensors", "Email alerts"],
    repo: "https://github.com/adharv-afk/Weather_Monitoring_system_Based_On_STM32-ESP32",
    art: "weather"
  }
];

/* ===== Project art (inline SVG) ===== */
const R = "#e11d2e";
const W = "#f4f2ee";
const G = "#2a2a2a";

const ART = {
  detect: `<rect width="320" height="200" fill="#0f0f0f"/><path d="M70 150l30-60 40 30 40-50 50 80z" fill="${G}"/><rect x="95" y="60" width="130" height="90" fill="none" stroke="${R}" stroke-width="3"/><rect x="95" y="44" width="70" height="16" fill="${R}"/><text x="100" y="56" font-size="11" fill="#fff" font-family="monospace">ANIMAL 0.94</text>`,
  weather: `<rect width="320" height="200" fill="#0f0f0f"/><polyline points="20,150 70,110 120,130 170,70 220,95 300,40" fill="none" stroke="${R}" stroke-width="3"/><line x1="20" y1="60" x2="300" y2="60" stroke="${W}" stroke-dasharray="4 4"/><circle cx="170" cy="70" r="6" fill="${W}"/>`,
  voice: `<rect width="320" height="200" fill="#0f0f0f"/><line x1="28" y1="100" x2="292" y2="100" stroke="${G}" stroke-width="2"/><rect x="52" y="72" width="10" height="56" fill="${W}"/><rect x="76" y="48" width="10" height="104" fill="${R}"/><rect x="100" y="64" width="10" height="72" fill="${W}"/><rect x="124" y="34" width="10" height="132" fill="${R}"/><rect x="148" y="58" width="10" height="84" fill="${W}"/><rect x="172" y="42" width="10" height="116" fill="${R}"/><rect x="196" y="68" width="10" height="64" fill="${W}"/><rect x="220" y="50" width="10" height="100" fill="${R}"/><rect x="244" y="78" width="10" height="44" fill="${W}"/>`,
  rag: `<rect width="320" height="200" fill="#0f0f0f"/><rect x="38" y="44" width="74" height="112" fill="none" stroke="${G}" stroke-width="2"/><line x1="52" y1="70" x2="98" y2="70" stroke="${W}" stroke-width="2"/><line x1="52" y1="90" x2="92" y2="90" stroke="${G}" stroke-width="2"/><line x1="52" y1="110" x2="96" y2="110" stroke="${G}" stroke-width="2"/><line x1="112" y1="100" x2="178" y2="100" stroke="${R}" stroke-width="2" stroke-dasharray="5 4"/><rect x="178" y="62" width="104" height="76" fill="none" stroke="${R}" stroke-width="3"/><circle cx="204" cy="100" r="6" fill="${R}"/><line x1="220" y1="92" x2="264" y2="92" stroke="${W}" stroke-width="2"/><line x1="220" y1="108" x2="254" y2="108" stroke="${G}" stroke-width="2"/>`,
  pentest: `<rect width="320" height="200" fill="#0f0f0f"/><rect x="44" y="42" width="232" height="116" fill="none" stroke="${G}" stroke-width="2"/><line x1="44" y1="68" x2="276" y2="68" stroke="${G}" stroke-width="2"/><circle cx="62" cy="55" r="4" fill="${R}"/><circle cx="78" cy="55" r="4" fill="${G}"/><circle cx="94" cy="55" r="4" fill="${G}"/><text x="64" y="102" font-size="13" fill="${W}" font-family="monospace">&gt; SCAN TARGET</text><text x="64" y="128" font-size="13" fill="${R}" font-family="monospace">[!] SQLi / XSS</text>`
};

const art = k =>
  `<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${ART[k]}</svg>`;
