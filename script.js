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
  { emoji: "🫶", front: "Just... you", back: "I could fill a hundred cards and still not finish. I just love YOU, betuu. All of you." },
];

// Your story timeline — change the dates and moments to your real ones.
const TIMELINE = [
  { date: "The day we met", title: "Where it all began", body: "I didn't know it yet, but my whole world was about to change for the better." },
  { date: "Our first date", title: "Butterflies", body: "I was so nervous — and so happy. I knew there was something special about you." },
  { date: "The day I knew", title: "Falling for you", body: "Somewhere between the laughs and the long talks, I completely fell for you." },
  { date: "Today", title: "Your birthday 🎂", body: "Celebrating you — the best thing that ever happened to me. Here's to forever." },
];

// Gallery: drop images named photo1.jpg ... photo6.jpg into assets/photos/
// (or change these filenames). Missing ones show a pretty placeholder.
const PHOTOS = [
  "assets/photos/photo1.jpg",
  "assets/photos/photo2.jpg",
  "assets/photos/photo3.jpg",
  "assets/photos/photo4.jpg",
  "assets/photos/photo5.jpg",
  "assets/photos/photo6.jpg",
];

/* ---------- 2. INTRO GATE + MUSIC ---------- */
const intro = document.getElementById("intro");
const main = document.getElementById("main");
const enterBtn = document.getElementById("enterBtn");
const bgm = document.getElementById("bgm");
const muteBtn = document.getElementById("muteBtn");

enterBtn.addEventListener("click", () => {
  intro.classList.add("gone");
  setTimeout(() => intro.classList.add("hidden"), 800);
  main.classList.remove("hidden");
  muteBtn.classList.remove("hidden");
  burstConfetti(220);
  // try to play music (user gesture satisfied)
  bgm.volume = 0.35;
  bgm.play().then(() => (muteBtn.textContent = "🔊")).catch(() => (muteBtn.textContent = "🔇"));
});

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
    wishMsg.textContent = "Did you make a wish, betuu? 🌟 I hope it comes true.";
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

/* ---------- 8. BUILD GALLERY ---------- */
const galleryGrid = document.getElementById("galleryGrid");
PHOTOS.forEach((src, i) => {
  const tile = document.createElement("div");
  tile.className = "tile";
  const img = new Image();
  img.src = src;
  img.alt = "our memory";
  img.onload = () => { tile.innerHTML = ""; tile.appendChild(img); tile.onclick = () => openLightbox(src); };
  img.onerror = () => {
    tile.innerHTML = `<div class="placeholder"><span class="ph-emoji">📷</span>Photo ${i + 1}<br><small>add ${src.split("/").pop()}</small></div>`;
  };
  galleryGrid.appendChild(tile);
});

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
});
