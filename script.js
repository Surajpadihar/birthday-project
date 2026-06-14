/* ============================================================
   Happy Birthday Yachika — interactions
   Edit the DATA blocks below to personalise everything 💛
   ============================================================ */

/* ---------- 1. PERSONALISE ME ---------- */

// Reasons you love her — front emoji + the note that flips open.
const LOVE_NOTES = [
  { emoji: "😍", front: "Your smile", back: "Your smile is the first thing I think of in the morning and the last thing I picture at night." },
  { emoji: "🤗", front: "Your hugs", back: "No place in the world feels safer or more like home than your arms, babe." },
  { emoji: "😂", front: "Your laugh", back: "You laugh at my dumbest jokes and somehow that makes me feel like the funniest man alive." },
  { emoji: "💪", front: "Your strength", back: "The way you handle everything life throws at you amazes me every single day." },
  { emoji: "🧠", front: "Your mind", back: "Talking to you for hours never gets old — you make me think, and you make me better." },
  { emoji: "❤️", front: "Your heart", back: "You love so fiercely and so kindly. I'm the luckiest to be loved by you, Yachika." },
  { emoji: "✨", front: "Your magic", back: "You turn ordinary days into memories I'll keep forever. Everything's brighter with you." },
  { emoji: "🫶", front: "Just... you", back: "I could fill a hundred cards and still not finish. I just love YOU, babe. All of you." },
];

// Our real story 💛
const TIMELINE = [
  { date: "14 December 2023", title: "The day I first saw you", body: "I came to your home to meet you — for marriage, they said. But the second you walked in, it stopped feeling arranged. My heart just quietly decided: it's her. From that very day, you were mine and I was yours, babe." },
  { date: "The in-between days", title: "Stolen, imperfect moments", body: "After that we met whenever life let us — never quite long enough, never quite perfect. But honestly? Even those rushed, incomplete moments with you were better than the most perfect day without you." },
  { date: "1 August 2024", title: "Our first perfect day", body: "On your little brother's birthday, we finally got it right. No rush, no nerves — just us, properly together at last. I remember every single second. That was the day my favourite person finally felt close enough to hold." },
  { date: "28 November 2024", title: "The day neither of us can forget", body: "Some days quietly become the ones you carry for the rest of your life. This was ours. I still feel it when I think about it — and I know you do too. That day stitched us together in a way nothing ever could undo." },
  { date: "Every day since", title: "Falling for you, again and again", body: "And then came all the ordinary days that turned extraordinary just because you were in them. Every laugh, every late-night talk, every 'good morning' — I keep falling for you a little more, every single time." },
  { date: "23rd August — your birthday", title: "Celebrating you 🎂", body: "Which brings us right here, to your day — the day the world got lucky and got you. Thank you for walking this journey with me, babe. This is just the beginning of our story. Here's to forever, and I'm not going anywhere. 💛" },
];

// Gallery: drop images named photo1.jpg ... photo6.jpg into assets/photos/
// (or change these filenames). Missing ones show a pretty placeholder.
const PHOTOS = [
  "assets/photos/photo1.jpg",
  "assets/photos/photo2.jpg",
  "assets/photos/photo3.jpg",
  "assets/photos/photo4.jpg",
  "assets/photos/photo5.jpg",
];

// Solo photos of her — files her1.jpg ... herN.jpg in assets/her/
// Bump SOLO_COUNT if you add more (any missing slots just won't show).
const SOLO_COUNT = 41;
const SOLO_PHOTOS = Array.from({ length: SOLO_COUNT }, (_, i) => `assets/her/her${i + 1}.jpg`);

// Childhood photos — files child1.jpg ... childN.jpg in assets/childhood/
const CHILD_COUNT = 6;
const CHILD_PHOTOS = Array.from({ length: CHILD_COUNT }, (_, i) => `assets/childhood/child${i + 1}.jpg`);

/* ---------- 2. INTRO GATE + MUSIC ---------- */
const intro = document.getElementById("intro");
const main = document.getElementById("main");
const enterBtn = document.getElementById("enterBtn");
const bgm = document.getElementById("bgm");
const muteBtn = document.getElementById("muteBtn");
const gateInput = document.getElementById("gateInput");
const gateHint = document.getElementById("gateHint");

// The secret: our most special day — 28 Nov 2024.
// Forgiving check: any sensible way of writing "28 Nov" gets in.
function gateUnlocked(value) {
  const s = (value || "").toLowerCase().replace(/[^a-z0-9]/g, "");
  if (!s) return false;
  const has28 = s.includes("28");
  const hasNov = s.includes("nov") || s.includes("november");
  const has11 = /(^|[^0-9])11([^0-9]|$)/.test(value || "") || s.includes("2811") || s.includes("1128");
  return has28 && (hasNov || has11);
}

let wrongTries = 0;
function tryEnter() {
  if (!gateUnlocked(gateInput && gateInput.value)) {
    wrongTries++;
    if (gateInput) {
      gateInput.classList.remove("wrong");
      void gateInput.offsetWidth; // restart shake animation
      gateInput.classList.add("wrong");
    }
    if (gateHint) {
      gateHint.classList.add("nudge");
      gateHint.textContent = wrongTries === 1
        ? "close, babe… it's a day in November 2024 — try \"28 Nov\" 💕"
        : "the day neither of us can forget — 28th November 2024 💛";
    }
    return;
  }
  // unlocked 💛
  intro.classList.add("gone");
  setTimeout(() => intro.classList.add("hidden"), 800);
  main.classList.remove("hidden");
  muteBtn.classList.remove("hidden");
  burstConfetti(220);
  heartRain(36);
  // try to play music (user gesture satisfied)
  bgm.volume = 0.35;
  bgm.play().then(() => (muteBtn.textContent = "🔊")).catch(() => (muteBtn.textContent = "🔇"));
}

enterBtn.addEventListener("click", tryEnter);
if (gateInput) {
  gateInput.addEventListener("keydown", (e) => { if (e.key === "Enter") tryEnter(); });
}

muteBtn.addEventListener("click", () => {
  if (bgm.paused) { bgm.play(); muteBtn.textContent = "🔊"; }
  else { bgm.pause(); muteBtn.textContent = "🔇"; }
});

/* ---------- 3. FLOATING PETALS / HEARTS ---------- */
const pCanvas = document.getElementById("petals");
const pCtx = pCanvas.getContext("2d");
let petals = [];
function sizeCanvas(c) { c.width = innerWidth; c.height = innerHeight; }
sizeCanvas(pCanvas);
addEventListener("resize", () => { sizeCanvas(pCanvas); sizeCanvas(cCanvas); });

const HEARTS = ["💗", "💛", "🌸", "💕", "🌷"];
function makePetal() {
  return {
    x: Math.random() * pCanvas.width,
    y: -20 - Math.random() * pCanvas.height,
    s: 12 + Math.random() * 18,
    spd: 0.6 + Math.random() * 1.2,
    sway: Math.random() * 2 * Math.PI,
    swaySpd: 0.01 + Math.random() * 0.02,
    char: HEARTS[(Math.random() * HEARTS.length) | 0],
    rot: Math.random() * 360,
  };
}
for (let i = 0; i < 28; i++) petals.push(makePetal());

function drawPetals() {
  pCtx.clearRect(0, 0, pCanvas.width, pCanvas.height);
  petals.forEach((p) => {
    p.y += p.spd;
    p.sway += p.swaySpd;
    p.x += Math.sin(p.sway) * 0.8;
    p.rot += 0.3;
    pCtx.save();
    pCtx.globalAlpha = 0.85;
    pCtx.font = `${p.s}px serif`;
    pCtx.fillText(p.char, p.x, p.y);
    pCtx.restore();
    if (p.y > pCanvas.height + 30) Object.assign(p, makePetal(), { y: -20 });
  });
  requestAnimationFrame(drawPetals);
}
drawPetals();

/* ---------- 4. CONFETTI ---------- */
const cCanvas = document.getElementById("confetti");
const cCtx = cCanvas.getContext("2d");
sizeCanvas(cCanvas);
let confetti = [];
const COLORS = ["#ff8fab", "#d6336c", "#d4af37", "#f3d99b", "#ffd1e0", "#a61e4d"];

function burstConfetti(n = 150) {
  for (let i = 0; i < n; i++) {
    confetti.push({
      x: cCanvas.width / 2 + (Math.random() - 0.5) * 200,
      y: cCanvas.height / 3,
      vx: (Math.random() - 0.5) * 12,
      vy: Math.random() * -14 - 4,
      g: 0.3 + Math.random() * 0.2,
      size: 5 + Math.random() * 7,
      color: COLORS[(Math.random() * COLORS.length) | 0],
      rot: Math.random() * 360,
      vr: (Math.random() - 0.5) * 20,
      life: 0,
    });
  }
  if (!confettiRunning) { confettiRunning = true; drawConfetti(); }
}
let confettiRunning = false;
function drawConfetti() {
  cCtx.clearRect(0, 0, cCanvas.width, cCanvas.height);
  confetti.forEach((c) => {
    c.vy += c.g; c.x += c.vx; c.y += c.vy; c.rot += c.vr; c.life++;
    cCtx.save();
    cCtx.translate(c.x, c.y);
    cCtx.rotate((c.rot * Math.PI) / 180);
    cCtx.fillStyle = c.color;
    cCtx.fillRect(-c.size / 2, -c.size / 2, c.size, c.size * 0.6);
    cCtx.restore();
  });
  confetti = confetti.filter((c) => c.y < cCanvas.height + 40 && c.life < 400);
  if (confetti.length) requestAnimationFrame(drawConfetti);
  else { confettiRunning = false; cCtx.clearRect(0, 0, cCanvas.width, cCanvas.height); }
}

/* ---------- 5. CAKE: blow out the candles ---------- */
const candles = document.querySelectorAll(".candle");
const blowBtn = document.getElementById("blowBtn");
const micBtn = document.getElementById("micBtn");
const wishMsg = document.getElementById("wishMsg");
let blownOut = false;

function blowOutCandles() {
  if (blownOut) return;
  blownOut = true;
  candles.forEach((c, i) => setTimeout(() => c.classList.add("out"), i * 180));
  setTimeout(() => {
    wishMsg.textContent = "Did you make a wish, babe? 🌟 I hope it comes true.";
    wishMsg.classList.add("show");
    burstConfetti(260);
  }, candles.length * 180 + 200);
}

blowBtn.addEventListener("click", blowOutCandles);

micBtn.addEventListener("click", async () => {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const src = ctx.createMediaStreamSource(stream);
    const analyser = ctx.createAnalyser();
    analyser.fftSize = 512;
    src.connect(analyser);
    const data = new Uint8Array(analyser.frequencyBinCount);
    micBtn.textContent = "🎤 Listening… now blow! 💨";
    function listen() {
      analyser.getByteFrequencyData(data);
      let sum = 0;
      for (let i = 0; i < data.length; i++) sum += data[i];
      const avg = sum / data.length;
      if (avg > 45) {            // blow / loud breath detected
        blowOutCandles();
        stream.getTracks().forEach((t) => t.stop());
        ctx.close();
        micBtn.textContent = "🎤 Use my mic to blow";
        return;
      }
      if (!blownOut) requestAnimationFrame(listen);
    }
    listen();
  } catch (e) {
    wishMsg.textContent = "Mic blocked — no worries, just tap the other button 💛";
    wishMsg.classList.add("show");
  }
});

/* ---------- 6. BUILD NOTES ---------- */
const notesGrid = document.getElementById("notesGrid");
LOVE_NOTES.forEach((n) => {
  const card = document.createElement("div");
  card.className = "note-card";
  card.innerHTML = `
    <div class="note-inner">
      <div class="note-face note-front">${n.emoji}<span>${n.front}</span></div>
      <div class="note-face note-back">${n.back}</div>
    </div>`;
  card.addEventListener("click", () => card.classList.toggle("flipped"));
  notesGrid.appendChild(card);
});

/* ---------- 7. BUILD TIMELINE ---------- */
const tl = document.getElementById("timeline-list");
TIMELINE.forEach((t) => {
  const item = document.createElement("div");
  item.className = "tl-item fade-up";
  item.innerHTML = `
    <div class="tl-date">${t.date}</div>
    <div class="tl-body"><h3>${t.title}</h3><p>${t.body}</p></div>`;
  tl.appendChild(item);
});

/* ---------- 8. BUILD GALLERIES ---------- */
function buildGallery(gridEl, photos, label) {
  if (!gridEl) return;
  photos.forEach((src, i) => {
    const tile = document.createElement("div");
    tile.className = "tile";
    const img = new Image();
    img.src = src;
    img.alt = label;
    img.onload = () => { tile.innerHTML = ""; tile.appendChild(img); tile.onclick = () => openLightbox(src); };
    img.onerror = () => {
      tile.innerHTML = `<div class="placeholder"><span class="ph-emoji">📷</span>Photo ${i + 1}<br><small>add ${src.split("/").pop()}</small></div>`;
    };
    gridEl.appendChild(tile);
  });
}
buildGallery(document.getElementById("galleryGrid"), PHOTOS, "our memory");
buildGallery(document.getElementById("childhoodGrid"), CHILD_PHOTOS, "little her");
buildGallery(document.getElementById("soloGrid"), SOLO_PHOTOS, "the birthday girl");

/* ---------- 9. LIGHTBOX ---------- */
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
function openLightbox(src) { lightboxImg.src = src; lightbox.classList.remove("hidden"); }
lightbox.addEventListener("click", () => lightbox.classList.add("hidden"));

/* ---------- 10. SCROLL REVEALS ---------- */
const io = new IntersectionObserver(
  (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("in"); }),
  { threshold: 0.15 }
);
function observeAll() { document.querySelectorAll(".fade-up").forEach((el) => io.observe(el)); }
observeAll();

/* ---------- 11. FINALE BUTTON ---------- */
document.getElementById("celebrateBtn").addEventListener("click", () => {
  burstConfetti(400);
  // a few staggered bursts for a finale feel
  setTimeout(() => burstConfetti(200), 400);
  setTimeout(() => burstConfetti(200), 800);
  heartRain(60);
});

/* ---------- 12. HERO ROTATING SWEET NOTHINGS (typewriter) ---------- */
const ROTATOR = [
  "my forever person",
  "my favourite hello",
  "my best decision",
  "my whole world, babe",
  "the reason I smile like an idiot",
  "still my biggest crush",
];
const rotWord = document.getElementById("rotWord");
if (rotWord) {
  let ri = 0, ci = 0, deleting = false;
  function typeLoop() {
    const word = ROTATOR[ri];
    rotWord.textContent = deleting ? word.slice(0, ci--) : word.slice(0, ci++);
    let delay = deleting ? 45 : 80;
    if (!deleting && ci > word.length) { deleting = true; delay = 1500; }
    else if (deleting && ci < 0) { deleting = false; ci = 0; ri = (ri + 1) % ROTATOR.length; delay = 350; }
    setTimeout(typeLoop, delay);
  }
  typeLoop();
}

/* ---------- 13. PRESS & HOLD MY HEART ---------- */
const holdHeart = document.getElementById("holdHeart");
const holdHint = document.getElementById("holdHint");
const heartReveal = document.getElementById("heartReveal");
const hhFill = document.querySelector(".hh-fill");
const HOLD_MESSAGE = "Every single beat of it is yours, babe. Today, tomorrow, always. 💛";
if (holdHeart && hhFill) {
  const CIRC = 339.292;
  const DURATION = 1800;
  let raf = null, start = 0, done = false;

  function frame(now) {
    if (!start) start = now;
    const p = Math.min((now - start) / DURATION, 1);
    hhFill.style.strokeDashoffset = CIRC * (1 - p);
    if (p < 1) { raf = requestAnimationFrame(frame); }
    else if (!done) {
      done = true;
      holdHeart.classList.remove("holding");
      holdHint.textContent = "you have all of it 💛";
      heartReveal.textContent = HOLD_MESSAGE;
      heartReveal.classList.add("show");
      burstConfetti(120);
      heartRain(30);
    }
  }
  function startHold(e) {
    if (done) return;
    if (e.cancelable) e.preventDefault();
    holdHeart.classList.add("holding");
    holdHint.textContent = "keep holding…";
    start = 0;
    raf = requestAnimationFrame(frame);
  }
  function endHold() {
    if (done) return;
    cancelAnimationFrame(raf);
    holdHeart.classList.remove("holding");
    holdHint.textContent = "hold it…";
    start = 0;
    hhFill.style.strokeDashoffset = CIRC;
  }
  holdHeart.addEventListener("mousedown", startHold);
  holdHeart.addEventListener("touchstart", startHold, { passive: false });
  ["mouseup", "mouseleave", "touchend", "touchcancel"].forEach((ev) =>
    holdHeart.addEventListener(ev, endHold)
  );
}

/* ---------- 14. CLICK ANYWHERE → FLOATING HEARTS ---------- */
const CLICK_HEARTS = ["💕", "💛", "💗", "🌸", "💖", "🥰"];
document.addEventListener("click", (e) => {
  // ignore clicks on real controls so we don't spam during interactions
  if (e.target.closest("button, a, .note-card, .tile, .lightbox")) return;
  for (let i = 0; i < 5; i++) {
    const h = document.createElement("span");
    h.className = "float-heart";
    h.textContent = CLICK_HEARTS[(Math.random() * CLICK_HEARTS.length) | 0];
    const spread = (Math.random() - 0.5) * 60;
    h.style.left = e.clientX + spread + "px";
    h.style.top = e.clientY + "px";
    h.style.fontSize = 1 + Math.random() * 1.2 + "rem";
    h.style.animationDelay = Math.random() * 0.15 + "s";
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 1600);
  }
});

/* ---------- 15. GENTLE HEART CURSOR TRAIL (desktop only) ---------- */
if (matchMedia("(pointer:fine)").matches) {
  let lastTrail = 0;
  document.addEventListener("mousemove", (e) => {
    const now = performance.now();
    if (now - lastTrail < 90) return;       // throttle so it stays subtle
    lastTrail = now;
    const t = document.createElement("span");
    t.className = "cursor-heart";
    t.textContent = "💗";
    t.style.left = e.clientX + "px";
    t.style.top = e.clientY + "px";
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 900);
  });
}

/* ---------- 16. HEART RAIN (finale flourish) ---------- */
function heartRain(n = 40) {
  const emojis = ["💛", "💕", "💗", "🌸", "💖"];
  for (let i = 0; i < n; i++) {
    const h = document.createElement("span");
    h.className = "float-heart";
    h.textContent = emojis[(Math.random() * emojis.length) | 0];
    h.style.left = Math.random() * 100 + "vw";
    h.style.top = 20 + Math.random() * 60 + "vh";
    h.style.fontSize = 1 + Math.random() * 1.6 + "rem";
    h.style.animationDuration = 1.4 + Math.random() * 1.2 + "s";
    h.style.animationDelay = Math.random() * 0.6 + "s";
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 3400);
  }
}

/* ---------- 17. "LOVING YOU FOR…" LIVE COUNTER ---------- */
// The day I first saw you 💛
const TOGETHER_SINCE = new Date(2023, 11, 14, 0, 0, 0); // 14 Dec 2023
const cDays = document.getElementById("cDays");
const cHours = document.getElementById("cHours");
const cMins = document.getElementById("cMins");
const cSecs = document.getElementById("cSecs");
if (cDays && cHours && cMins && cSecs) {
  let lastSec = -1;
  function setVal(el, val) {
    const str = String(val);
    if (el.textContent !== str) {
      el.textContent = str;
      el.classList.add("tick");
      setTimeout(() => el.classList.remove("tick"), 250);
    }
  }
  function tickCounter() {
    let diff = Math.max(0, Date.now() - TOGETHER_SINCE.getTime());
    const days = Math.floor(diff / 86400000); diff -= days * 86400000;
    const hours = Math.floor(diff / 3600000); diff -= hours * 3600000;
    const mins = Math.floor(diff / 60000); diff -= mins * 60000;
    const secs = Math.floor(diff / 1000);
    setVal(cDays, days); setVal(cHours, hours); setVal(cMins, mins);
    if (secs !== lastSec) { setVal(cSecs, secs); lastSec = secs; }
  }
  tickCounter();
  setInterval(tickCounter, 1000);
}

/* ---------- 18. POP A BALLOON → SECRET ABOUT HER ---------- */
const POP_SECRETS = [
  "You have the kind of smile that fixes my whole day. 😊",
  "I still get butterflies right before I see you. Every time. 🦋",
  "You're the calmest, safest place I've ever known. 🏡",
  "The whole world got brighter the day you walked into it. ✨",
  "I'd choose you. Over and over. Without a single pause. 💍",
  "You make the most ordinary days feel like my favourites. 💛",
  "Loving you is the easiest thing I've ever done, babe. ❤️",
  "You + me = my favourite story ever told. 📖",
];
const popRow = document.getElementById("popRow");
const popMsg = document.getElementById("popMsg");
if (popRow && popMsg) {
  const hues = [0, 40, 120, 200, 280, 320, 90, 250];
  POP_SECRETS.forEach((secret, i) => {
    const b = document.createElement("button");
    b.className = "pop-balloon";
    b.type = "button";
    b.textContent = "🎈";
    b.style.filter = `hue-rotate(${hues[i % hues.length]}deg)`;
    b.setAttribute("aria-label", "pop a balloon");
    b.addEventListener("click", (e) => {
      if (b.classList.contains("popped")) return;
      b.classList.add("popped");
      // confetti where it popped
      const r = b.getBoundingClientRect();
      burstAt(r.left + r.width / 2, r.top + r.height / 2);
      popMsg.classList.remove("show");
      // tiny delay so the fade re-triggers even on rapid taps
      setTimeout(() => { popMsg.textContent = secret; popMsg.classList.add("show"); }, 80);
      setTimeout(() => { b.style.visibility = "hidden"; }, 450);
    });
    popRow.appendChild(b);
  });
}

// confetti burst centred on a screen point (x,y in viewport px)
function burstAt(x, y) {
  for (let i = 0; i < 60; i++) {
    confetti.push({
      x, y,
      vx: (Math.random() - 0.5) * 11,
      vy: Math.random() * -12 - 2,
      g: 0.3 + Math.random() * 0.2,
      size: 5 + Math.random() * 6,
      color: COLORS[(Math.random() * COLORS.length) | 0],
      rot: Math.random() * 360,
      vr: (Math.random() - 0.5) * 20,
      life: 0,
    });
  }
  if (!confettiRunning) { confettiRunning = true; drawConfetti(); }
}

/* ---------- 19. THE QUESTION: "Will you be mine, forever?" ---------- */
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const qAnswer = document.getElementById("qAnswer");
const qBtns = document.getElementById("qBtns");
if (yesBtn && noBtn && qAnswer) {
  // playful: the "No" button keeps dodging and shrinking — she can only say Yes 💛
  let noScale = 1;
  const NO_TAUNTS = ["No", "are you sure?", "really?", "think again 😅", "you can't catch me!", "just say yes 💛"];
  let taunt = 0;
  function dodge() {
    noScale = Math.max(0.45, noScale - 0.12);
    const dx = (Math.random() - 0.5) * 240;
    const dy = (Math.random() - 0.5) * 90;
    noBtn.style.transform = `translate(${dx}px, ${dy}px) scale(${noScale})`;
    taunt = Math.min(taunt + 1, NO_TAUNTS.length - 1);
    noBtn.textContent = NO_TAUNTS[taunt];
  }
  noBtn.addEventListener("mouseenter", dodge);
  noBtn.addEventListener("click", (e) => { e.preventDefault(); dodge(); });
  noBtn.addEventListener("touchstart", (e) => { e.preventDefault(); dodge(); }, { passive: false });

  yesBtn.addEventListener("click", () => {
    qBtns.style.display = "none";
    qAnswer.innerHTML = "I was <em>so</em> hoping you'd say that.<br>Forever it is, babe. ❤️";
    qAnswer.classList.add("show");
    burstConfetti(420);
    heartRain(70);
    setTimeout(() => burstConfetti(220), 450);
    setTimeout(() => heartRain(50), 700);
  });
}
