/* ===== Editable content ===== */
const EXPLORING = [
  "Cybersecurity",
  "Agentic AI",
  "Cloud computing",
  "Software development",
  "Embedded systems"
];

const STACK = {
  "Programming": ["Python", "C", "Java", "SQL"],
  "Web": ["HTML", "CSS", "JavaScript", "Git / GitHub"],
  "AI / ML": ["YOLO", "Python", "Jupyter Notebook", "Google Colab", "Pandas", "scikit-learn"],
  "Embedded": ["STM32", "Embedded C", "ARM Cortex-M"]
};

const PROJECTS = [
  {
    n: "01",
    t: "AI Animal Detection",
    k: "Computer vision",
    s: "Built",
    d: "A computer-vision project using YOLO to detect animals from visual input, developed and experimented with using Python notebooks and cloud-based workflows.",
    tech: ["YOLO", "Python", "Jupyter Notebook", "Google Colab"],
    art: "detect"
  },
  {
    n: "02",
    t: "Smart Weather Monitoring Station",
    k: "Embedded systems",
    s: "Concept",
    d: "An STM32-based environmental monitoring concept designed to track weather conditions and provide email alerts when readings cross configured limits.",
    tech: ["STM32", "Embedded C", "Sensors", "Email alerts"],
    art: "weather"
  }
];

const STEPS = [
  ["01", "Discover", "Understand the problem."],
  ["02", "Plan", "Explore solutions and technologies."],
  ["03", "Build", "Develop and experiment."],
  ["04", "Test", "Debug and improve."],
  ["05", "Deploy", "Launch, share and learn."]
];

const GH = "https://github.com/adharv-afk";

/* ===== Project art (inline SVG) ===== */
const R = "#e11d2e";
const W = "#f4f2ee";
const G = "#2a2a2a";

const ART = {
  detect: `<rect width="320" height="200" fill="#0f0f0f"/><path d="M70 150l30-60 40 30 40-50 50 80z" fill="${G}"/><rect x="95" y="60" width="130" height="90" fill="none" stroke="${R}" stroke-width="3"/><rect x="95" y="44" width="70" height="16" fill="${R}"/><text x="100" y="56" font-size="11" fill="#fff" font-family="monospace">ANIMAL 0.94</text>`,
  weather: `<rect width="320" height="200" fill="#0f0f0f"/><polyline points="20,150 70,110 120,130 170,70 220,95 300,40" fill="none" stroke="${R}" stroke-width="3"/><line x1="20" y1="60" x2="300" y2="60" stroke="${W}" stroke-dasharray="4 4"/><circle cx="170" cy="70" r="6" fill="${W}"/>`
};

const art = k =>
  `<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${ART[k]}</svg>`;

const $ = s => document.querySelector(s);

/* ===== Projects ===== */
$("#plist").innerHTML = PROJECTS.map(
  (p, i) => `
  <article class="proj rv" tabindex="0" role="button" data-i="${i}" aria-label="Open ${p.t} details">
    <div class="num">${p.n}</div>
    <div>
      <span class="lab">${p.k}</span>
      <h3>${p.t}</h3>
      <p class="mut">${p.d}</p>
      <div class="tags">${p.tech.map(t => `<span>${t}</span>`).join("")}</div>
      <span class="more">View details &rarr;</span>
    </div>
    <div class="vis">${art(p.art)}</div>
  </article>`
).join("");

const pd = $("#pd");

function openP(i) {
  const p = PROJECTS[i];
  $("#pdb").innerHTML = `
    <button class="btn x" type="button" id="cl">Close &times;</button>
    <span class="lab">${p.n} / ${p.k}</span>
    <h3 id="pdt">${p.t}</h3>
    <div class="vis">${art(p.art)}</div>
    <p>${p.d}</p>
    <p class="stat">Status: ${p.s}</p>
    <div class="tags">${p.tech.map(t => `<span>${t}</span>`).join("")}</div>
    <div class="cta"><a class="btn red" href="${GH}" target="_blank" rel="noopener">My GitHub &uarr;</a></div>
  `;
  pd.showModal();
  $("#cl").onclick = () => pd.close();
}

document.querySelectorAll(".proj").forEach(el => {
  el.onclick = () => openP(el.dataset.i);
  el.onkeydown = e => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openP(el.dataset.i);
    }
  };
});

pd.addEventListener("click", e => {
  if (e.target === pd) pd.close();
});

/* ===== Stack ===== */
const tabs = $("#tabs");
let cur = Object.keys(STACK)[0];

function drawStack() {
  tabs.innerHTML = Object.keys(STACK)
    .map(
      k =>
        `<button class="tab" role="tab" aria-selected="${k === cur}" data-k="${k}">${k}</button>`
    )
    .join("");
  $("#skills").innerHTML = STACK[cur]
    .map((s, i) => `<div style="animation-delay:${i * 50}ms">${s}</div>`)
    .join("");
  tabs.querySelectorAll(".tab").forEach(b => {
    b.onclick = () => {
      cur = b.dataset.k;
      drawStack();
    };
  });
}

drawStack();

/* ===== Exploring / Process ===== */
$("#xp-list").innerHTML = EXPLORING.map(
  (x, i) => `<li><span>0${i + 1}</span>${x}</li>`
).join("");

$("#steps").innerHTML = STEPS.map(
  s => `<div class="step rv"><b>${s[0]}</b><h3>${s[1]}</h3><p>${s[2]}</p></div>`
).join("");

/* ===== Nav ===== */
const burger = $("#burger");
const links = $("#links");

burger.onclick = () => {
  const o = links.classList.toggle("open");
  burger.setAttribute("aria-expanded", o);
};

links.querySelectorAll("a").forEach(a => {
  a.onclick = () => {
    links.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
  };
});

addEventListener(
  "scroll",
  () => {
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    $("#prog").style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%";
  },
  { passive: true }
);

/* ===== Reveals ===== */
const io = new IntersectionObserver(
  es =>
    es.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    }),
  { threshold: 0.12 }
);

document.querySelectorAll(".rv").forEach(el => io.observe(el));
document.querySelectorAll(".step").forEach((s, i) => {
  s.style.transitionDelay = i * 90 + "ms";
});

/* ===== Intro ===== */
const intro = $("#intro");
const reduce = matchMedia("(prefers-reduced-motion:reduce)").matches;
let done = false;
let timer;

function sessionStorageSafe() {
  try {
    sessionStorage.setItem("seen", "1");
  } catch (e) {}
}

function seen() {
  try {
    return sessionStorage.getItem("seen");
  } catch (e) {
    return null;
  }
}

function finish() {
  if (done) return;
  done = true;
  clearTimeout(timer);
  intro.classList.add("out");
  intro.setAttribute("aria-hidden", "true");
  sessionStorageSafe();
}

$("#skip").onclick = finish;
addEventListener("keydown", e => {
  if (e.key === "Escape" && !done) finish();
});

if (seen()) {
  intro.classList.add("out");
  intro.setAttribute("aria-hidden", "true");
  done = true;
} else {
  const txt = "Who is Adharv Krishna?";
  const out = $("#typed");
  let i = 0;
  const cursor = '<span class="cur"></span>';
  if (reduce) {
    out.innerHTML = txt + cursor;
    timer = setTimeout(finish, 1200);
  } else {
    (function tick() {
      out.innerHTML = txt.slice(0, ++i) + cursor;
      if (i < txt.length) {
        timer = setTimeout(tick, 65);
      } else {
        timer = setTimeout(finish, 900);
      }
    })();
  }
}

/* ===== Hero search loop ===== */
(function () {
  const el = document.getElementById("hq");
  if (!el) return;
  const T = "Who is Adharv?";
  const cur = '<span class="cur"></span>';
  if (matchMedia("(prefers-reduced-motion:reduce)").matches) {
    el.textContent = T;
    return;
  }
  let i = 0;
  function type() {
    el.innerHTML = T.slice(0, ++i) + cur;
    setTimeout(i < T.length ? type : erase, i < T.length ? 75 : 1500);
  }
  function erase() {
    el.innerHTML = T.slice(0, --i) + cur;
    setTimeout(i > 0 ? erase : type, i > 0 ? 26 : 1200);
  }
  el.innerHTML = cur;
  setTimeout(type, 500);
})();

/* ===== Ambient background particles ===== */
(function () {
  const host = document.getElementById("bg-particles");
  if (!host) return;
  const mobile = matchMedia("(max-width: 768px)").matches;
  const cols = mobile ? 3 : 6;
  const rows = 4;
  const types = ["dim-sq", "dim-sq", "red-sq", "frag", "cross", "ring"];
  const rand = (a, b) => a + Math.random() * (b - a);
  const frag = document.createDocumentFragment();

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const p = document.createElement("span");
      const kind = types[Math.floor(Math.random() * types.length)];
      const x = ((c + rand(0.15, 0.85)) / cols) * 100;
      const y = ((r + rand(0.15, 0.85)) / rows) * 100;
      const dx = rand(-36, 36).toFixed(1) + "px";
      const dy = rand(-36, 36).toFixed(1) + "px";
      const sz = Math.round(rand(2, 4)) + "px";
      const op = rand(kind === "red-sq" ? 0.22 : 0.16, kind === "red-sq" ? 0.42 : 0.3).toFixed(2);
      const dur = rand(18, 34).toFixed(1) + "s";
      const delay = (-rand(0, 32)).toFixed(1) + "s";

      p.className = "bg-p " + kind;
      p.style.setProperty("--x", x.toFixed(2) + "%");
      p.style.setProperty("--y", y.toFixed(2) + "%");
      p.style.setProperty("--dx", dx);
      p.style.setProperty("--dy", dy);
      p.style.setProperty("--sz", sz);
      p.style.setProperty("--op", op);
      p.style.setProperty("--dur", dur);
      p.style.setProperty("--delay", delay);
      frag.appendChild(p);
    }
  }

  host.appendChild(frag);
})();
