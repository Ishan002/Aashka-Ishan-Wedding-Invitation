// ================= SVG art: Pichwai-style lotus, pads =================
let gid = 0;
const PETAL = "M0 0 C -15 -18 -14 -50 0 -72 C 14 -50 15 -18 0 0 Z";
function petalDefs(id) {
  return `<defs>
    <linearGradient id="pb${id}" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#c94a72"/><stop offset=".7" stop-color="#ef8fac"/><stop offset="1" stop-color="#fde3ea"/></linearGradient>
    <linearGradient id="pf${id}" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#e46f94"/><stop offset=".6" stop-color="#f7b3c7"/><stop offset="1" stop-color="#fff4f7"/></linearGradient>
  </defs>`;
}
function sideLotus(opts = {}) {
  const id = ++gid, leaves = opts.leaves !== false;
  let s = `<svg viewBox="0 0 120 92" xmlns="http://www.w3.org/2000/svg">${petalDefs(id)}`;
  if (leaves) s += `<path d="M6 88 Q30 70 60 86 Q90 70 114 88 Q60 96 6 88Z" fill="#2f7d5b"/><path d="M14 87 Q60 80 106 87" stroke="#1d5a40" stroke-width="1" fill="none"/>`;
  const back = [-62, -38, 38, 62], mid = [-22, 22], front = [-48, 0, 48];
  back.forEach(a => s += `<path d="${PETAL}" transform="translate(60,84) rotate(${a}) scale(.85)" fill="url(#pb${id})" stroke="#b83f66" stroke-width=".6"/>`);
  mid.forEach(a => s += `<path d="${PETAL}" transform="translate(60,84) rotate(${a}) scale(.95)" fill="url(#pb${id})" stroke="#b83f66" stroke-width=".6"/>`);
  front.forEach(a => s += `<path d="${PETAL}" transform="translate(60,86) rotate(${a}) scale(${a === 0 ? 1 : .78})" fill="url(#pf${id})" stroke="#d2557d" stroke-width=".6"/>`);
  s += `<ellipse cx="60" cy="80" rx="9" ry="4" fill="#e3c16f"/>`;
  return s + "</svg>";
}
function bloomSVG() {
  const id = ++gid;
  // petals as groups we can rotate from closed bud -> open flower
  const layers = [
    { a: [-70, -45, 45, 70], s: .95, fill: `url(#pb${id})` },
    { a: [-28, 28], s: 1.05, fill: `url(#pb${id})` },
    { a: [-52, 0, 52], s: .9, fill: `url(#pf${id})` }
  ];
  let s = `<svg viewBox="0 0 240 200" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%">${petalDefs(id)}
    <path d="M20 192 Q70 160 120 186 Q170 160 220 192 Q120 206 20 192Z" fill="#2f7d5b"/>
    <path d="M30 190 Q120 176 210 190" stroke="#1d5a40" stroke-width="1.2" fill="none"/>`;
  layers.forEach(L => L.a.forEach(a => {
    s += `<g transform="translate(120,184)"><g class="petal-g" data-open="${a}" style="transform:rotate(${a * 0.12}deg)"><path d="${PETAL}" transform="scale(${L.s * 1.5})" fill="${L.fill}" stroke="#b83f66" stroke-width=".5"/></g></g>`;
  }));
  s += `<ellipse cx="120" cy="176" rx="16" ry="6" fill="#e3c16f" opacity=".9"/></svg>`;
  return s;
}
function padSVG(withFlower) {
  const id = ++gid;
  let s = `<svg viewBox="0 0 100 60" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="50" cy="40" rx="46" ry="16" fill="#2f7d5b"/>
    <path d="M50 40 L96 36 A46 16 0 0 0 90 32 Z" fill="#0f3a44"/>
    <path d="M50 40 L12 34 M50 40 L30 52 M50 40 L72 54 M50 40 L80 28" stroke="#1d5a40" stroke-width="1"/>`;
  if (withFlower) s += `<g transform="translate(30,-10) scale(.33)">${sideLotus({ leaves: false }).replace(/^<svg[^>]*>|<\/svg>$/g, "")}</g>`;
  return s + "</svg>";
}
function placePads(el, n, scaleMax) {
  if (!el) return;
  for (let i = 0; i < n; i++) {
    const d = document.createElement("div");
    d.className = "pad";
    const w = 60 + Math.random() * (scaleMax || 70);
    d.style.width = w + "px";
    d.style.left = (i / n * 100 + Math.random() * 6 - 3) + "%";
    d.style.top = (20 + Math.random() * 55) + "%";
    d.style.setProperty("--r", (Math.random() * 16 - 8) + "deg");
    d.style.animationDelay = (Math.random() * -5) + "s";
    d.innerHTML = padSVG(Math.random() < .55);
    el.appendChild(d);
  }
}

// paint the art
document.getElementById("kkGanesh").innerHTML = sideLotus();
document.getElementById("feather").innerHTML = `<svg viewBox="0 0 100 140" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="fe" cx=".5" cy=".4"><stop offset="0" stop-color="#0b2a6b"/><stop offset=".35" stop-color="#1c5fb8"/><stop offset=".55" stop-color="#1aa38a"/><stop offset=".8" stop-color="#d9b23a"/><stop offset="1" stop-color="#3f7a2a"/></radialGradient></defs>
<path d="M50 138 Q49 90 50 20" stroke="#7a5612" stroke-width="2" fill="none"/>
${Array.from({length:22},(_,i)=>{const y=30+i*4.6,l=10+Math.sin(i/22*Math.PI)*30;return `<path d="M50 ${y} q-${l} -6 -${l+4} -16 M50 ${y} q${l} -6 ${l+4} -16" stroke="#4f8a33" stroke-width="1" fill="none" opacity=".7"/>`}).join("")}
<ellipse cx="50" cy="42" rx="26" ry="34" fill="url(#fe)" opacity=".95"/><ellipse cx="50" cy="40" rx="12" ry="16" fill="#0b2a6b"/><ellipse cx="50" cy="38" rx="6" ry="8" fill="#123f9a"/></svg>`;
["crest", "vcLotus", "footLotus"].forEach(id => document.getElementById(id).innerHTML = sideLotus());
document.getElementById("knot").innerHTML = sideLotus({ leaves: false });
document.querySelectorAll(".cd-lotus,.fc-lotus").forEach(el => el.innerHTML = sideLotus({ leaves: false }));
["bTop", "bBot"].forEach(id => {
  const el = document.getElementById(id), n = Math.max(8, Math.floor(Math.min(innerWidth, 600) / 40));
  let h = ""; for (let i = 0; i < n; i++) h += sideLotus({ leaves: false });
  el.innerHTML = h;
});
placePads(document.getElementById("introPads"), small() ? 6 : 9, 80);
placePads(document.getElementById("heroPads"), small() ? 6 : 10, 60);
placePads(document.getElementById("footPads"), small() ? 5 : 8, 50);
function small() { return innerWidth < 600; }

// mogra garland
(function () {
  const m = document.getElementById("mogra"), n = Math.max(10, Math.floor(innerWidth / 30));
  for (let i = 0; i < n; i++) {
    const s = document.createElement("div"); s.className = "m-strand"; s.style.animationDelay = (Math.random() * -4) + "s";
    const len = i % 2 ? 6 : 9; let h = "";
    for (let k = 0; k < len; k++) h += "<i></i>";
    s.innerHTML = h + "<b></b>"; m.appendChild(s);
  }
})();
document.querySelectorAll(".hero-inner > *").forEach((el, i) => el.style.setProperty("--i", i));

// muhurat reveal petals
(function () {
  const wrap = document.getElementById("rlPetals");
  const angles = [-80, -55, -30, -10, 10, 30, 55, 80];
  angles.forEach((a, i) => {
    const d = document.createElement("div"); d.className = "rp";
    d.dataset.open = a;
    d.style.transform = `rotate(${a * 0.08}deg) scale(1.05)`;
    d.style.zIndex = 10 - Math.abs(i - 3.5);
    d.innerHTML = `<svg viewBox="-20 -75 40 77" style="width:100%;height:100%">${petalDefs(++gid)}<path d="${PETAL}" fill="url(#${i % 2 ? "pf" : "pb"}${gid})" stroke="#b83f66" stroke-width=".4"/></svg>`;
    wrap.appendChild(d);
  });
})();

// ================= Intro: darshan -> envelope -> kankotri =================
const site = document.getElementById("site");
const music = document.getElementById("music"), musicBtn = document.getElementById("musicBtn");
const COLORS = ["#e6c36e", "#fff0b8", "#9c1c3a", "#ffffff", "#b8862a", "#f5dca0"];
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
const petalBg = ["linear-gradient(180deg,#e0364f,#9c1c3a)", "linear-gradient(180deg,#ffcf5a,#f08a12)", "linear-gradient(180deg,#fff6d6,#e6c36e)", "linear-gradient(180deg,#c8183a,#7a0f24)"];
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
  rl.querySelectorAll(".rp").forEach(p => {
    const a = +p.dataset.open;
    p.style.transform = `rotate(${a * 1.15}deg) translateY(${Math.abs(a) > 40 ? 10 : 30}px) scale(${Math.abs(a) > 40 ? .95 : .75})`;
    p.style.opacity = Math.abs(a) > 20 ? ".95" : ".0";
  });
  document.getElementById("muhuratHint").textContent = "Mark your calendar";
  setTimeout(() => {
    const r = rl.getBoundingClientRect();
    if (typeof confetti === "function") confetti({ particleCount: 130, spread: 100, startVelocity: 34, origin: { y: Math.min(.9, Math.max(.1, (r.top + r.height / 2) / innerHeight)) }, colors: COLORS });
  }, 1500);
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
