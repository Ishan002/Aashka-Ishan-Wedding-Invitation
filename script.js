// ================= SVG art: royal palace — peacock, elephant, kalash, paisley =================
let gid = 0;
const G = "#e6c36e", GD = "#a8771f";
function goldDefs(id) {
  return `<defs><linearGradient id="g${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff1b8"/><stop offset=".45" stop-color="#e6c36e"/><stop offset="1" stop-color="#9a6b1c"/></linearGradient>
  <radialGradient id="eye${id}" cx=".5" cy=".5"><stop offset="0" stop-color="#0a1f6b"/><stop offset=".35" stop-color="#1546b0"/><stop offset=".55" stop-color="#11a39a"/><stop offset=".78" stop-color="#e6c36e"/><stop offset="1" stop-color="#1f7a4a"/></radialGradient>
  <linearGradient id="pb${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2a7fe0"/><stop offset="1" stop-color="#0b2f8a"/></linearGradient></defs>`;
}
// Peacock with fanned tail (front-facing display)
function peacockSVG() {
  const id = ++gid; let s = `<svg viewBox="0 0 200 170" xmlns="http://www.w3.org/2000/svg">${goldDefs(id)}`;
  const N = 15;
  for (let i = 0; i < N; i++) {
    const a = -80 + i * (160 / (N - 1)), r = a * Math.PI / 180;
    const x = 100 + Math.sin(r) * 78, y = 128 - Math.cos(r) * 78;
    s += `<line x1="100" y1="128" x2="${x}" y2="${y}" stroke="#1f7a4a" stroke-width="1.2"/>`;
    s += `<ellipse cx="${x}" cy="${y}" rx="11" ry="14" transform="rotate(${a} ${x} ${y})" fill="url(#eye${id})" stroke="${GD}" stroke-width=".6"/>`;
    const x2 = 100 + Math.sin(r) * 50, y2 = 128 - Math.cos(r) * 50;
    if (i % 2) s += `<ellipse cx="${x2}" cy="${y2}" rx="7" ry="9" transform="rotate(${a} ${x2} ${y2})" fill="url(#eye${id})" opacity=".9"/>`;
  }
  s += `<path d="M100 150 C82 148 80 118 92 104 C96 96 92 82 96 70 C98 62 106 62 107 70 C108 82 104 96 108 104 C120 118 118 148 100 150Z" fill="url(#pb${id})" stroke="${GD}" stroke-width="1"/>
  <path d="M96 70 L88 72 L96 75Z" fill="${G}"/><circle cx="100" cy="69" r="1.6" fill="#fff"/>
  <path d="M100 63 L96 52 M100 63 L100 50 M100 63 L104 52" stroke="#0b2f8a" stroke-width="1"/><circle cx="96" cy="51" r="2" fill="${G}"/><circle cx="100" cy="49" r="2" fill="${G}"/><circle cx="104" cy="51" r="2" fill="${G}"/>
  <path d="M86 150 L80 166 M114 150 L120 166" stroke="${GD}" stroke-width="2"/>
  <path d="M70 166 L130 166" stroke="url(#g${id})" stroke-width="3" stroke-linecap="round"/>`;
  return s + "</svg>";
}
// Side-view peacock (for pairs)
function peacockSide(flip) {
  const id = ++gid;
  let s = `<svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg" style="${flip ? "transform:scaleX(-1)" : ""}">${goldDefs(id)}
  <path d="M40 58 Q10 70 2 86 Q30 80 60 70Z" fill="#1f7a4a"/>`;
  for (let i = 0; i < 5; i++) s += `<ellipse cx="${10 + i * 10}" cy="${82 - i * 4}" rx="4" ry="5" fill="url(#eye${id})"/>`;
  s += `<path d="M40 60 C40 40 60 36 72 44 C78 30 76 20 82 14 C86 10 92 12 92 18 C90 26 86 34 86 46 C86 62 70 72 52 70 C46 70 40 66 40 60Z" fill="url(#pb${id})" stroke="${GD}" stroke-width=".8"/>
  <path d="M92 16 L100 18 L92 21Z" fill="${G}"/><circle cx="88" cy="16" r="1.3" fill="#fff"/>
  <path d="M86 12 L82 3 M86 12 L86 2 M86 12 L90 4" stroke="#0b2f8a" stroke-width=".8"/><circle cx="82" cy="3" r="1.6" fill="${G}"/><circle cx="86" cy="2" r="1.6" fill="${G}"/><circle cx="90" cy="4" r="1.6" fill="${G}"/>
  <path d="M58 52 C64 46 72 50 70 58" stroke="${G}" stroke-width="1.2" fill="none"/>
  <path d="M58 70 L56 84 M68 68 L70 84" stroke="${GD}" stroke-width="1.6"/></svg>`;
  return s;
}
// Decorated elephant (side view)
function elephantSVG(flip) {
  const id = ++gid;
  return `<svg viewBox="0 0 140 110" xmlns="http://www.w3.org/2000/svg" style="${flip ? "transform:scaleX(-1)" : ""}">${goldDefs(id)}
  <ellipse cx="62" cy="58" rx="44" ry="30" fill="#8a8fa3"/>
  <rect x="26" y="70" width="14" height="32" rx="5" fill="#7d8296"/><rect x="46" y="74" width="13" height="28" rx="5" fill="#8a8fa3"/>
  <rect x="72" y="74" width="13" height="28" rx="5" fill="#7d8296"/><rect x="88" y="70" width="14" height="32" rx="5" fill="#8a8fa3"/>
  <circle cx="106" cy="46" r="22" fill="#8a8fa3"/>
  <path d="M120 54 C132 64 128 84 136 98 C138 102 132 104 130 100 C122 88 124 72 112 64Z" fill="#8a8fa3"/>
  <path d="M96 34 C82 30 78 52 86 64 C92 70 102 64 100 52Z" fill="#7d8296"/>
  <circle cx="114" cy="42" r="2.2" fill="#222"/>
  <path d="M118 60 C124 64 124 70 120 72" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>
  <path d="M24 36 Q62 24 92 36 L96 78 Q62 92 26 80Z" fill="#9c1c3a" stroke="url(#g${id})" stroke-width="3"/>
  <path d="M30 76 Q62 88 92 74" stroke="${G}" stroke-width="1.5" fill="none" stroke-dasharray="2 3"/>
  <circle cx="60" cy="56" r="9" fill="none" stroke="${G}" stroke-width="1.6"/><circle cx="60" cy="56" r="3" fill="${G}"/>
  ${[0,1,2,3,4,5,6].map(i=>`<circle cx="${30+i*10}" cy="${84+Math.sin(i)*2}" r="2" fill="${G}"/>`).join("")}
  <path d="M100 26 Q110 16 120 26 L116 34 Q110 30 104 34Z" fill="url(#g${id})"/><circle cx="110" cy="22" r="3" fill="#9c1c3a"/>
  <path d="M110 36 L110 52" stroke="${G}" stroke-width="2"/><circle cx="110" cy="54" r="3" fill="#9c1c3a" stroke="${G}"/>
  <path d="M30 42 L40 22 Q62 14 84 22 L92 42" fill="url(#g${id})" stroke="${GD}"/>
  <path d="M44 22 Q62 4 80 22" fill="#9c1c3a" stroke="${G}" stroke-width="1.5"/><circle cx="62" cy="9" r="3" fill="${G}"/></svg>`;
}
// Kalash with mango leaves & coconut
function kalashSVG() {
  const id = ++gid;
  return `<svg viewBox="0 0 100 110" xmlns="http://www.w3.org/2000/svg">${goldDefs(id)}
  ${[-60,-35,-12,12,35,60].map(a=>`<path d="M50 38 q-6 -18 0 -34 q6 16 0 34Z" fill="#2f8a3e" stroke="#1e5e2a" stroke-width=".6" transform="rotate(${a} 50 38)"/>`).join("")}
  <ellipse cx="50" cy="26" rx="13" ry="15" fill="#8a5a22"/><path d="M42 16 Q50 8 58 16" stroke="#5a3a12" stroke-width="2" fill="none"/>
  <rect x="34" y="36" width="32" height="8" rx="3" fill="url(#g${id})"/>
  <path d="M38 44 C14 52 16 92 36 100 L64 100 C84 92 86 52 62 44Z" fill="url(#g${id})" stroke="${GD}"/>
  <path d="M26 66 Q50 74 74 66" stroke="#9c1c3a" stroke-width="3" fill="none"/>
  <path d="M50 78 V90 M44 84 H56 M50 78 H55 M56 84 V79 M50 90 H45 M44 84 V89" stroke="#9c1c3a" stroke-width="1.6" fill="none"/>
  <rect x="32" y="100" width="36" height="6" rx="2" fill="${GD}"/></svg>`;
}
// Paisley / keri buta
function paisleySVG() {
  const id = ++gid;
  return `<svg viewBox="0 0 40 50" xmlns="http://www.w3.org/2000/svg">${goldDefs(id)}
  <path d="M20 48 C4 44 2 22 14 12 C22 5 34 8 30 18 C26 26 16 22 20 14" fill="none" stroke="url(#g${id})" stroke-width="2.4"/>
  <path d="M20 44 C10 40 9 26 16 18" fill="none" stroke="${G}" stroke-width="1" stroke-dasharray="2 2"/><circle cx="20" cy="34" r="3" fill="#9c1c3a"/></svg>`;
}

// paint the art
document.getElementById("kkGanesh").innerHTML = peacockSVG();
document.getElementById("feather").innerHTML = `<svg viewBox="0 0 100 140" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="fe" cx=".5" cy=".4"><stop offset="0" stop-color="#0b2a6b"/><stop offset=".35" stop-color="#1c5fb8"/><stop offset=".55" stop-color="#1aa38a"/><stop offset=".8" stop-color="#d9b23a"/><stop offset="1" stop-color="#3f7a2a"/></radialGradient></defs>
<path d="M50 138 Q49 90 50 20" stroke="#7a5612" stroke-width="2" fill="none"/>
${Array.from({length:22},(_,i)=>{const y=30+i*4.6,l=10+Math.sin(i/22*Math.PI)*30;return `<path d="M50 ${y} q-${l} -6 -${l+4} -16 M50 ${y} q${l} -6 ${l+4} -16" stroke="#4f8a33" stroke-width="1" fill="none" opacity=".7"/>`}).join("")}
<ellipse cx="50" cy="42" rx="26" ry="34" fill="url(#fe)" opacity=".95"/><ellipse cx="50" cy="40" rx="12" ry="16" fill="#0b2a6b"/><ellipse cx="50" cy="38" rx="6" ry="8" fill="#123f9a"/></svg>`;
document.getElementById("crest").innerHTML = peacockSVG();
document.getElementById("vcLotus").innerHTML = `<div class="ele-pair">${elephantSVG(false)}${elephantSVG(true)}</div>`;
document.getElementById("footLotus").innerHTML = `<div class="pea-pair">${peacockSide(false)}${kalashSVG()}${peacockSide(true)}</div>`;
document.getElementById("knot").innerHTML = kalashSVG();
document.querySelectorAll(".cd-lotus").forEach(el => el.innerHTML = paisleySVG());
document.querySelectorAll(".fc-lotus").forEach((el, i) => el.innerHTML = elephantSVG(i === 1));
["bTop", "bBot"].forEach(id => {
  const el = document.getElementById(id), n = Math.max(8, Math.floor(Math.min(innerWidth, 600) / 34));
  let h = ""; for (let i = 0; i < n; i++) h += paisleySVG();
  el.innerHTML = h;
});
function small() { return innerWidth < 600; }
// elephants procession on the hero base & footer
(function () {
  const hp = document.getElementById("heroPads");
  if (hp) hp.innerHTML = `<div class="procession">${elephantSVG(false)}${peacockSide(false)}${kalashSVG()}${peacockSide(true)}${elephantSVG(true)}</div>`;
  const fp = document.getElementById("footPads");
  if (fp) fp.innerHTML = "";
})();

// marigold toran (genda phool garland with mango leaves)
(function () {
  const m = document.getElementById("mogra"), n = Math.max(10, Math.floor(innerWidth / 30));
  for (let i = 0; i < n; i++) {
    const s = document.createElement("div"); s.className = "m-strand"; s.style.animationDelay = (Math.random() * -4) + "s";
    const len = i % 2 ? 5 : 8; let h = "";
    for (let k = 0; k < len; k++) h += `<i class="${k % 2 ? "y" : "o"}"></i>`;
    s.innerHTML = h + "<b></b>"; m.appendChild(s);
  }
  const leaves = document.createElement("div"); leaves.className = "toran-leaves";
  let lh = ""; for (let i = 0; i < n * 2; i++) lh += "<span></span>"; leaves.innerHTML = lh; m.appendChild(leaves);
})();
document.querySelectorAll(".hero-inner > *").forEach((el, i) => el.style.setProperty("--i", i));

// palace doors for the date reveal
(function () {
  const wrap = document.getElementById("rlPetals");
  ["dl", "dr"].forEach(side => {
    const d = document.createElement("div"); d.className = "door " + side;
    d.innerHTML = `<div class="door-arch"></div><div class="door-panel p1"></div><div class="door-panel p2"></div><span class="knob"></span>`;
    wrap.appendChild(d);
  });
})();

// ================= Intro: darshan -> envelope -> kankotri =================
const site = document.getElementById("site");
const music = document.getElementById("music"), musicBtn = document.getElementById("musicBtn");
const COLORS = ["#e6c36e", "#fff0b8", "#f39c12", "#ffffff", "#1546b0", "#ffd34d"];
const darshan = document.getElementById("darshan"), envStage = document.getElementById("envStage"), kk = document.getElementById("kankotri");
const envelope = document.getElementById("envelope");
setTimeout(() => darshan.classList.add("open"), 300);
let toEnvDone = false;
function toEnvelope() {
  if (toEnvDone) return; toEnvDone = true;
  envStage.classList.add("on"); darshan.classList.add("hide");
  setTimeout(() => darshan.style.display = "none", 1300);
}
setTimeout(toEnvelope, 5200);
darshan.addEventListener("click", () => { if (darshan.classList.contains("open")) setTimeout(toEnvelope, 600); });
let opened = false;
function openEnvelope() {
  if (opened) return; opened = true;
  try { music.play().then(() => musicBtn.classList.add("playing")).catch(() => {}); } catch (e) {}
  envelope.classList.add("open");
  document.getElementById("envTap").textContent = "With love…";
  if (navigator.vibrate) navigator.vibrate([60, 40, 60]);
  setTimeout(() => { if (typeof confetti === "function") confetti({ particleCount: 110, spread: 90, startVelocity: 32, origin: { y: .45 }, colors: COLORS }); }, 1400);
  setTimeout(() => { kk.classList.add("on"); envStage.classList.add("hide"); envStage.classList.remove("on"); }, 2700);
  setTimeout(() => envStage.style.display = "none", 4000);
}
document.getElementById("seal").addEventListener("click", e => { e.stopPropagation(); openEnvelope(); });
envelope.addEventListener("click", openEnvelope);
document.getElementById("kkBtn").addEventListener("click", () => {
  site.classList.add("show"); kk.classList.remove("on"); kk.classList.add("hide");
  for (let i = 0; i < 50; i++) setTimeout(() => petal(rand(0, innerWidth), rand(-60, -10), true), i * 25);
  setTimeout(() => {
    kk.style.display = "none"; document.body.classList.remove("locked"); scrollTo(0, 0);
    reveal(); watchLotus(); startPetals();
  }, 1200);
});
musicBtn.addEventListener("click", () => {
  if (music.paused) { music.play(); musicBtn.classList.add("playing"); }
  else { music.pause(); musicBtn.classList.remove("playing"); }
});

// ================= Fireflies =================
const sky = document.getElementById("sky"), sx = sky.getContext("2d");
let W, H; const DPR = Math.min(devicePixelRatio || 1, 2);
function rs() { W = innerWidth; H = innerHeight; sky.width = W * DPR; sky.height = H * DPR; sx.setTransform(DPR, 0, 0, DPR, 0, 0); }
rs(); addEventListener("resize", rs);
function rand(a, b) { return a + Math.random() * (b - a); }
const flies = [];
for (let i = 0; i < (small() ? 34 : 60); i++) flies.push({ x: rand(0, W), y: rand(0, H), vx: rand(-.3, .3), vy: rand(-.3, .3), t: rand(0, 6), s: rand(.02, .05), r: rand(1.2, 2.6) });
let run = true;
document.addEventListener("visibilitychange", () => { run = !document.hidden; if (run) requestAnimationFrame(frame); });
function frame() {
  if (!run) return;
  sx.clearRect(0, 0, W, H);
  flies.forEach(f => {
    f.t += f.s; f.vx += rand(-.03, .03); f.vy += rand(-.03, .03);
    f.vx = Math.max(-.5, Math.min(.5, f.vx)); f.vy = Math.max(-.5, Math.min(.5, f.vy));
    f.x += f.vx; f.y += f.vy;
    if (f.x < -10) f.x = W + 10; if (f.x > W + 10) f.x = -10; if (f.y < -10) f.y = H + 10; if (f.y > H + 10) f.y = -10;
    const a = (.2 + Math.max(0, Math.sin(f.t)) * .8) * .85;
    const g = sx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r * 3.5);
    g.addColorStop(0, `rgba(255,244,200,${a})`); g.addColorStop(.35, `rgba(255,214,120,${a * .45})`); g.addColorStop(1, "rgba(255,200,100,0)");
    sx.fillStyle = g; sx.beginPath(); sx.arc(f.x, f.y, f.r * 3.5, 0, 7); sx.fill();
  });
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// ================= Lotus petals falling =================
const petalBg = ["radial-gradient(circle,#ffd34d,#f39c12)", "radial-gradient(circle,#ffb347,#e8740c)", "radial-gradient(circle,#fff6d6,#e6c36e)", "radial-gradient(circle,#e0364f,#9c1c3a)"];
function petal(x, y, burst) {
  const p = document.createElement("div"); p.className = "petal";
  const z = rand(9, 15); p.style.width = z + "px"; p.style.height = z * 1.7 + "px";
  p.style.left = (x ?? rand(0, innerWidth)) + "px"; p.style.top = (y ?? -30) + "px";
  p.style.background = petalBg[Math.floor(Math.random() * petalBg.length)];
  p.style.setProperty("--dx", rand(-140, 140) + "px");
  p.style.setProperty("--dy", (burst ? rand(300, 800) : innerHeight + 60) + "px");
  p.style.setProperty("--rot", rand(-500, 500) + "deg");
  const d = burst ? rand(2.8, 4.8) : rand(9, 14); p.style.animationDuration = d + "s";
  document.getElementById("petals").appendChild(p); setTimeout(() => p.remove(), d * 1000);
}
function startPetals() { setInterval(() => petal(), 1500); }
document.getElementById("showerBtn").addEventListener("click", () => {
  for (let i = 0; i < 70; i++) setTimeout(() => petal(rand(0, innerWidth), rand(-80, -10), true), i * 22);
  if (navigator.vibrate) navigator.vibrate(60);
});

// ================= Muhurat lotus opens on scroll =================
let lotusOpened = false;
function openLotus() {
  if (lotusOpened) return; lotusOpened = true;
  const rl = document.getElementById("revealLotus"); rl.classList.add("open");
  document.getElementById("muhuratHint").textContent = "Mark your calendar";
  setTimeout(() => {
    const r = rl.getBoundingClientRect();
    if (typeof confetti === "function") confetti({ particleCount: 130, spread: 100, startVelocity: 34, origin: { y: Math.min(.9, Math.max(.1, (r.top + r.height / 2) / innerHeight)) }, colors: COLORS });
  }, 1400);
}
document.getElementById("revealLotus").addEventListener("click", openLotus);
function watchLotus() {
  const el = document.getElementById("revealLotus");
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { setTimeout(openLotus, 300); io.disconnect(); } }), { threshold: .55 });
  io.observe(el);
}

// ================= Countdown (11:30 AM IST, 24 Dec 2026) =================
const target = new Date("2026-12-24T11:30:00+05:30").getTime(), pad = n => String(n).padStart(2, "0");
function tick() {
  const d = Math.max(0, target - Date.now());
  document.getElementById("days").textContent = pad(Math.floor(d / 864e5));
  document.getElementById("hours").textContent = pad(Math.floor(d % 864e5 / 36e5));
  document.getElementById("minutes").textContent = pad(Math.floor(d % 36e5 / 6e4));
  document.getElementById("seconds").textContent = pad(Math.floor(d % 6e4 / 1e3));
}
tick(); setInterval(tick, 1000);

// ================= Deepdaan: float diyas on the river =================
const river = document.getElementById("river");
const wishes = ["Sending our blessings ♥", "May their love glow forever", "Thank you for your blessings ♥"];
let diyaCount = 0;
function floatDiya(y) {
  const d = document.createElement("div"); d.className = "float-diya";
  d.style.left = "-40px"; d.style.top = Math.max(50, Math.min(170, y)) + "px";
  const dur = rand(9, 13); d.style.animationDuration = dur + "s";
  river.appendChild(d); setTimeout(() => d.remove(), dur * 1000);
}
river.addEventListener("click", e => {
  const r = river.getBoundingClientRect();
  floatDiya(e.clientY - r.top);
  document.getElementById("riverMsg").textContent = wishes[diyaCount++ % wishes.length];
  if (navigator.vibrate) navigator.vibrate(50);
});
// a few diyas already floating
setInterval(() => { if (site.classList.contains("show")) floatDiya(rand(60, 170)); }, 3500);

// ================= Share =================
document.getElementById("shareBtn").href = "https://wa.me/?text=" + encodeURIComponent("💍 Engagement Programme 💍\nYou're invited to the engagement programme of Aashka & Ishan — Thursday, 24 December 2026, 11:30 AM onwards at Taste Carnival, Vadodara.\nOpen the invite: " + location.href.split("?")[0]);

// ================= Reveal =================
const items = document.querySelectorAll(".reveal");
function reveal() { items.forEach(el => { if (el.getBoundingClientRect().top < innerHeight - 70) el.classList.add("show"); }); }
addEventListener("scroll", reveal, { passive: true });
