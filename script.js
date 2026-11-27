// ================= Mandala generator =================
function mandalaSVG(stroke, fill) {
  const c = 100;
  let s = `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="${stroke}" stroke-width="0.8">`;
  const ring = (n, r1, r2, w, f) => {
    for (let i = 0; i < n; i++) {
      const a = (360 / n) * i;
      s += `<path transform="rotate(${a} ${c} ${c})" d="M${c} ${c - r1} C ${c + w} ${c - (r1 + r2) / 2}, ${c + w * 0.4} ${c - r2}, ${c} ${c - r2} C ${c - w * 0.4} ${c - r2}, ${c - w} ${c - (r1 + r2) / 2}, ${c} ${c - r1} Z" ${f ? `fill="${fill}"` : ""}/>`;
    }
  };
  [8, 14, 22, 40, 62, 84, 96].forEach(r => s += `<circle cx="${c}" cy="${c}" r="${r}"/>`);
  ring(8, 8, 22, 7, true); ring(16, 22, 40, 6, false); ring(16, 26, 38, 3, true);
  ring(24, 40, 62, 6, false); ring(32, 62, 84, 5, true);
  for (let i = 0; i < 48; i++) { const a = Math.PI * 2 / 48 * i; s += `<circle cx="${c + Math.cos(a) * 90}" cy="${c + Math.sin(a) * 90}" r="2" fill="${fill}"/>`; }
  return s + "</svg>";
}
const G = "#d4a537";
document.querySelectorAll(".m-door,.m-seal,.m-hero,.m-footer").forEach(el => el.innerHTML = mandalaSVG(G, "rgba(212,165,55,.35)"));
document.querySelectorAll(".m-small").forEach(el => el.innerHTML = mandalaSVG("#8e1b2c", "rgba(212,165,55,.55)"));

// stagger hero entrance
document.querySelectorAll(".royal-card > *").forEach((el, i) => el.style.setProperty("--i", i));

// ================= Toran + hanging diyas =================
(function () {
  const t = document.getElementById("toran");
  const n = Math.max(9, Math.floor(window.innerWidth / 32));
  for (let i = 0; i < n; i++) {
    const s = document.createElement("div");
    s.className = "strand"; s.style.animationDelay = (Math.random() * -4) + "s";
    const len = i % 3 === 0 ? 6 : (i % 2 ? 3 : 4);
    let h = '<div class="leaf"></div>';
    for (let b = 0; b < len; b++) h += `<div class="bead ${b % 3 === 1 ? "y" : b % 3 === 2 ? "r" : ""}"></div>`;
    s.innerHTML = h + '<div class="bell"></div>';
    t.appendChild(s);
  }
  ["dsL", "dsR"].forEach(id => {
    const el = document.getElementById(id); let h = "";
    for (let i = 0; i < 4; i++) h += '<div class="chain"></div><div class="hang-diya"></div>';
    el.innerHTML = h;
  });
})();

// ================= Gate =================
const gate = document.getElementById("gate");
const site = document.getElementById("site");
const music = document.getElementById("music");
const musicBtn = document.getElementById("musicBtn");
const COLORS = ["#d4a537", "#f7dc8b", "#c2185b", "#f08a24", "#ffffff", "#8e1b2c"];

document.getElementById("openGate").addEventListener("click", () => {
  try { music.play().then(() => musicBtn.classList.add("playing")).catch(() => {}); } catch (e) {}
  gate.classList.add("opening");
  if (navigator.vibrate) navigator.vibrate([100, 60, 100]);
  setTimeout(() => site.classList.add("show"), 1200);
  setTimeout(() => { gate.style.opacity = "0"; }, 2000);
  setTimeout(() => {
    gate.style.display = "none";
    document.body.classList.remove("locked");
    grandEntrance(); reveal(); watchScroll(); startPetals();
  }, 3100);
});

musicBtn.addEventListener("click", () => {
  if (music.paused) { music.play(); musicBtn.classList.add("playing"); }
  else { music.pause(); musicBtn.classList.remove("playing"); }
});

function grandEntrance() {
  if (typeof confetti !== "function") return;
  const end = Date.now() + 1600;
  (function frame() {
    confetti({ particleCount: 6, angle: 60, spread: 70, origin: { x: 0, y: .7 }, colors: COLORS });
    confetti({ particleCount: 6, angle: 120, spread: 70, origin: { x: 1, y: .7 }, colors: COLORS });
    if (Date.now() < end) requestAnimationFrame(frame);
  })();
  for (let i = 0; i < 70; i++) setTimeout(() => petal(rand(0, innerWidth), rand(-80, -10), true), i * 22);
  fireworks(3);
}

// ================= Live sky: lanterns, glitter, fireworks =================
const sky = document.getElementById("sky"), sx = sky.getContext("2d");
let W, H, DPR = Math.min(devicePixelRatio || 1, 2);
function rs() { W = innerWidth; H = innerHeight; sky.width = W * DPR; sky.height = H * DPR; sx.setTransform(DPR, 0, 0, DPR, 0, 0); }
rs(); addEventListener("resize", rs);
const rand = (a, b) => a + Math.random() * (b - a);
const small = innerWidth < 600;
const lanterns = [], glitter = [], sparks = [];
for (let i = 0; i < (small ? 10 : 18); i++) lanterns.push(newL(true));
for (let i = 0; i < (small ? 45 : 80); i++) glitter.push({ x: rand(0, W), y: rand(0, H), r: rand(.6, 2.2), t: rand(0, 6), s: rand(.02, .06), vy: rand(-.15, -.03) });
function newL(init) { const s = rand(9, 20); return { x: rand(0, W), y: init ? rand(0, H) : H + rand(20, 120), s, vy: rand(.25, .55) * (s / 15), sw: rand(0, 6), a: rand(.4, .75), f: rand(0, 10) }; }
function drawL(l, t) {
  const x = l.x + Math.sin(l.sw + t * .7) * 10, y = l.y, s = l.s, fl = .85 + Math.sin(t * 8 + l.f) * .08;
  const g = sx.createRadialGradient(x, y, 0, x, y, s * 3);
  g.addColorStop(0, `rgba(255,190,90,${.33 * l.a * fl})`); g.addColorStop(1, "rgba(255,150,60,0)");
  sx.fillStyle = g; sx.beginPath(); sx.arc(x, y, s * 3, 0, 7); sx.fill();
  sx.save(); sx.translate(x, y);
  const b = sx.createLinearGradient(0, -s, 0, s);
  b.addColorStop(0, `rgba(255,230,170,${l.a})`); b.addColorStop(.6, `rgba(255,160,70,${l.a})`); b.addColorStop(1, `rgba(200,60,40,${l.a})`);
  sx.fillStyle = b; sx.beginPath();
  sx.moveTo(-s * .55, -s * .9); sx.quadraticCurveTo(0, -s * 1.15, s * .55, -s * .9);
  sx.lineTo(s * .42, s * .8); sx.quadraticCurveTo(0, s * .95, -s * .42, s * .8); sx.closePath(); sx.fill();
  sx.fillStyle = `rgba(255,255,220,${.7 * fl})`; sx.beginPath(); sx.ellipse(0, s * .55, s * .14, s * .2, 0, 0, 7); sx.fill();
  sx.restore();
}
function fireworks(n) {
  for (let k = 0; k < n; k++) setTimeout(() => {
    const cx = rand(W * .15, W * .85), cy = rand(H * .12, H * .4);
    const col = ["255,215,120", "255,150,190", "255,255,230", "255,170,80"][k % 4];
    for (let i = 0; i < 60; i++) { const a = Math.PI * 2 * i / 60, sp = rand(1.5, 4); sparks.push({ x: cx, y: cy, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1, col }); }
  }, k * 450);
}
let run = true;
document.addEventListener("visibilitychange", () => { run = !document.hidden; if (run) requestAnimationFrame(frame); });
function frame(ts) {
  if (!run) return;
  const t = ts / 1000; sx.clearRect(0, 0, W, H);
  glitter.forEach(g => {
    g.t += g.s; g.y += g.vy; if (g.y < -5) { g.y = H + 5; g.x = rand(0, W); }
    const a = Math.max(0, Math.sin(g.t)) * .9;
    sx.fillStyle = `rgba(255,225,150,${a})`; sx.beginPath(); sx.arc(g.x, g.y, g.r, 0, 7); sx.fill();
    if (a > .75 && g.r > 1.6) { sx.strokeStyle = `rgba(255,240,200,${a * .6})`; sx.lineWidth = .6; sx.beginPath(); sx.moveTo(g.x - 5, g.y); sx.lineTo(g.x + 5, g.y); sx.moveTo(g.x, g.y - 5); sx.lineTo(g.x, g.y + 5); sx.stroke(); }
  });
  lanterns.forEach((l, i) => { l.y -= l.vy; if (l.y < -60) lanterns[i] = newL(false); drawL(l, t); });
  for (let i = sparks.length - 1; i >= 0; i--) {
    const p = sparks[i]; p.x += p.vx; p.y += p.vy; p.vy += .04; p.vx *= .985; p.life -= .012;
    if (p.life <= 0) { sparks.splice(i, 1); continue; }
    sx.fillStyle = `rgba(${p.col},${p.life})`; sx.beginPath(); sx.arc(p.x, p.y, 1.8, 0, 7); sx.fill();
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// ================= Petals =================
const petalBg = ["linear-gradient(135deg,#ff9ab5,#c2185b)", "linear-gradient(135deg,#ffd56b,#f08a24)", "linear-gradient(135deg,#fff0a0,#f7b733)", "linear-gradient(135deg,#ff6b6b,#8e1b2c)"];
function petal(x, y, burst) {
  const p = document.createElement("div"); p.className = "petal";
  const z = rand(9, 17); p.style.width = z + "px"; p.style.height = z * 1.3 + "px";
  p.style.left = (x ?? rand(0, innerWidth)) + "px"; p.style.top = (y ?? -30) + "px";
  p.style.background = petalBg[Math.floor(Math.random() * petalBg.length)];
  p.style.setProperty("--dx", rand(-130, 130) + "px");
  p.style.setProperty("--dy", (burst ? rand(300, 800) : innerHeight + 60) + "px");
  p.style.setProperty("--rot", rand(-540, 540) + "deg");
  const d = burst ? rand(2.5, 4.5) : rand(8, 13); p.style.animationDuration = d + "s";
  document.getElementById("petals").appendChild(p); setTimeout(() => p.remove(), d * 1000);
}
function startPetals() { setInterval(() => petal(), 1300); }
document.getElementById("showerBtn").addEventListener("click", () => {
  for (let i = 0; i < 70; i++) setTimeout(() => petal(rand(0, innerWidth), rand(-80, -10), true), i * 22);
  fireworks(2);
  if (navigator.vibrate) navigator.vibrate(60);
});

// ================= Royal scroll =================
let scrollOpened = false;
function openScroll() {
  if (scrollOpened) return; scrollOpened = true;
  document.getElementById("royalScroll").classList.add("open");
  document.getElementById("scrollHint").textContent = "Save the date";
  setTimeout(() => {
    const r = document.getElementById("royalScroll").getBoundingClientRect();
    if (typeof confetti === "function") confetti({ particleCount: 140, spread: 100, startVelocity: 38, origin: { y: Math.min(.9, Math.max(.1, (r.top + r.height / 2) / innerHeight)) }, colors: COLORS });
  }, 1800);
}
document.getElementById("royalScroll").addEventListener("click", openScroll);
function watchScroll() {
  const el = document.getElementById("royalScroll");
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { setTimeout(openScroll, 300); io.disconnect(); } }), { threshold: .6 });
  io.observe(el);
}

// ================= Countdown (11:30 AM IST, 24 Dec 2026) =================
const target = new Date("2026-12-24T11:30:00+05:30").getTime();
const C = 276.5, pad = n => String(n).padStart(2, "0");
function setRing(id, frac) { document.getElementById(id).style.strokeDashoffset = C * (1 - Math.max(0, Math.min(1, frac))); }
function tick() {
  const d = Math.max(0, target - Date.now());
  const days = Math.floor(d / 864e5), hrs = Math.floor(d % 864e5 / 36e5), min = Math.floor(d % 36e5 / 6e4), sec = Math.floor(d % 6e4 / 1e3);
  document.getElementById("days").textContent = pad(days);
  document.getElementById("hours").textContent = pad(hrs);
  document.getElementById("minutes").textContent = pad(min);
  document.getElementById("seconds").textContent = pad(sec);
  setRing("rDays", days / 60); setRing("rHours", hrs / 24); setRing("rMin", min / 60); setRing("rSec", sec / 60);
}
tick(); setInterval(tick, 1000);

// ================= Diya =================
const diya = document.getElementById("diya");
const msgs = ["Thank you for your blessings ♥", "Shubh Aashirwad ♥", "Your love means the world ♥"];
diya.addEventListener("click", () => {
  diya.classList.add("lit");
  document.getElementById("blessMsg").textContent = msgs[Math.floor(Math.random() * msgs.length)];
  const r = diya.getBoundingClientRect();
  if (typeof confetti === "function") confetti({ particleCount: 70, spread: 70, startVelocity: 30, origin: { x: (r.left + r.width / 2) / innerWidth, y: r.top / innerHeight }, colors: ["#ffd56b", "#ff9f43", "#fff3c4"] });
  fireworks(1);
});

// ================= Share =================
document.getElementById("shareBtn").href = "https://wa.me/?text=" + encodeURIComponent("🪔 Shubh Vivah 🪔\nYou're invited to the wedding of Aashka & Ishan — Thursday, 24 December 2026, 11:30 AM onwards at Taste Carnival, Vadodara.\nOpen the invite: " + location.href.split("?")[0]);

// ================= Reveal =================
const items = document.querySelectorAll(".reveal");
function reveal() { items.forEach(el => { if (el.getBoundingClientRect().top < innerHeight - 70) el.classList.add("show"); }); }
addEventListener("scroll", reveal, { passive: true });
