// =========================================================================
// 1. PERSONALIZE THESE SETTINGS BEFORE UPLOADING TO GITHUB
// =========================================================================
const CONFIG = {
  herName: "HER_NAME_HERE", // Replace with her name

  // Your WhatsApp number with country code, no '+' or spaces (e.g., "919876543210")
  yourWhatsAppNumber: "919876543210",

  // Image filenames inside the same GitHub repository folder
  photo1Url: "Pics/pic1.jpg",
  photo2Url: "Pics/pic2.jpg",
  photo3Url: "Pics/pic3.jpg",

  // Hardcoded Ice Cream coordinates (% from top and left of each photo box)
  // Adjust these numbers after previewing so the cone sits right at her mouth
  iceCream1Pos: { top: "62%", left: "50%" },
  iceCream2Pos: { top: "60%", left: "52%" },

  // Warm birthday message shown on the final card
  warmWishMessage:
    "Happy Birthday to the brightest, most cheerful person! Onek valo katuk tomar din. Etodur e thekeo karor sathe eto comfortable feel kora jay eta jantam na tomar sathe alap na hole! You have no idea tumi amar life e kotota contribute korecho. Ekta rough somoye amar life e enter korechile out of the blue. Ar janina kivabe etogulo mas kete gelo. Tomar theke ami onek kichu sikhechi. Ekhon nijeke onek better express korte pari without hesitation. Tomay haste dekhle mon valo hoye jay. May you stay happy and blessed for the rest of your life. Jotodurei thaki, amar blessings ar prayers sob somoy tomar opor thakbe. I wish the happiest birthday to the sweetest girl. Happy birthday ✨🎂. Ar nicher box tay lekho ki khete chao. It's good je zomato exist kore nahole to kichu khawateo partam na."
};
// =========================================================================

// Populate DOM from CONFIG
document.getElementById("name-slot").textContent = CONFIG.herName;
document.getElementById("photo-1-img").src = CONFIG.photo1Url;
document.getElementById("photo-2-img").src = CONFIG.photo2Url;
document.getElementById("photo-3-img").src = CONFIG.photo3Url;
document.getElementById("warm-wish").textContent = CONFIG.warmWishMessage;

const ic1 = document.getElementById("icecream-1");
const t1 = document.getElementById("tongue-1");
ic1.style.top = CONFIG.iceCream1Pos.top;
ic1.style.left = CONFIG.iceCream1Pos.left;
t1.style.top = CONFIG.iceCream1Pos.top;
t1.style.left = CONFIG.iceCream1Pos.left;

const ic2 = document.getElementById("icecream-2");
const t2 = document.getElementById("tongue-2");
ic2.style.top = CONFIG.iceCream2Pos.top;
ic2.style.left = CONFIG.iceCream2Pos.left;
t2.style.top = CONFIG.iceCream2Pos.top;
t2.style.left = CONFIG.iceCream2Pos.left;

// Generate Floating Bokeh Background Lights
const bokehLayer = document.getElementById("bokeh-layer");
for (let i = 0; i < 18; i++) {
  const dot = document.createElement("div");
  dot.className = "bokeh-dot";
  const size = Math.random() * 45 + 15;
  dot.style.width = `${size}px`;
  dot.style.height = `${size}px`;
  dot.style.left = `${Math.random() * 100}%`;
  dot.style.animationDuration = `${Math.random() * 10 + 9}s`;
  dot.style.animationDelay = `${Math.random() * 8}s`;
  bokehLayer.appendChild(dot);
}

// Interactive State
let stage = 1; // 1 = candles, 2 = ice cream, 3 = final wish
let isHolding = false;
let blowProgress = 0;
let eatProgress = 0;
let candlesOut = false;
let iceCreamDone = false;
let nomTimer = 0;

const blowBar = document.getElementById("blow-progress");
const eatBar = document.getElementById("eat-progress");
const candleGlow = document.getElementById("candle-glow");
const flames = [
  document.getElementById("flame-1"),
  document.getElementById("flame-2"),
  document.getElementById("flame-3")
];
const smokes = [
  document.getElementById("smoke-1"),
  document.getElementById("smoke-2"),
  document.getElementById("smoke-3")
];
const song = document.getElementById("bday-song");

// Touch & Mouse Hold Handlers
function onPressStart(e) {
  if (e.target.closest("input, button")) return;
  isHolding = true;
  if (stage === 2 && !iceCreamDone) {
    t1.classList.add("licking");
    t2.classList.add("licking");
  }
}

function onPressEnd() {
  isHolding = false;
  t1.classList.remove("licking");
  t2.classList.remove("licking");
}

window.addEventListener("touchstart", onPressStart, { passive: true });
window.addEventListener("touchend", onPressEnd);
window.addEventListener("mousedown", onPressStart);
window.addEventListener("mouseup", onPressEnd);

// Spawn playful "nom!" / "yum!" text over the photos
function spawnNomText(layerId, pos) {
  const words = ["nom!", "yum!", "lick!", "sweet!"];
  const el = document.createElement("span");
  el.className = "nom-pop";
  el.textContent = words[Math.floor(Math.random() * words.length)];
  const offsetX = (Math.random() - 0.5) * 40;
  el.style.left = `calc(${pos.left} + ${offsetX}px)`;
  el.style.top = `calc(${pos.top} - 20px)`;
  document.getElementById(layerId).appendChild(el);
  setTimeout(() => el.remove(), 800);
}

// Main Animation Loop
function tick() {
  // STAGE 1: Blowing out the candles
  if (stage === 1 && !candlesOut) {
    if (isHolding) {
      blowProgress += 1.35;
      const ratio = Math.min(1, blowProgress / 100);
      candleGlow.style.opacity = `${Math.max(0.1, 1 - ratio)}`;

      flames.forEach((f) => {
        const scale = Math.max(0.25, 1 - ratio * 0.75);
        const tilt = (Math.random() - 0.5) * 38;
        f.style.transform = `translateX(-50%) scale(${scale}) rotate(${tilt}deg)`;
      });
    } else if (blowProgress > 0) {
      blowProgress = Math.max(0, blowProgress - 0.8);
      candleGlow.style.opacity = "1";
      flames.forEach((f) => {
        f.style.transform = "translateX(-50%) scale(1)";
      });
    }

    blowBar.style.width = `${Math.min(100, blowProgress)}%`;

    if (blowProgress >= 100) {
      candlesOut = true;
      extinguishCandles();
    }
  }

  // STAGE 2: Eating the ice cream
  if (stage === 2 && !iceCreamDone) {
    if (isHolding) {
      eatProgress += 0.85;
      const eaten = Math.min(100, eatProgress);
      ic1.style.clipPath = `inset(${eaten}% 0% 0% 0%)`;
      ic2.style.clipPath = `inset(${eaten}% 0% 0% 0%)`;

      nomTimer++;
      if (nomTimer % 18 === 0) {
        spawnNomText("nom-layer-1", CONFIG.iceCream1Pos);
        spawnNomText("nom-layer-2", CONFIG.iceCream2Pos);
      }
    }

    eatBar.style.width = `${Math.min(100, eatProgress)}%`;

    if (eatProgress >= 100) {
      iceCreamDone = true;
      finishIceCream();
    }
  }

  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);

// Transition: Scene 1 -> Scene 2
function extinguishCandles() {
  candleGlow.style.opacity = "0";
  flames.forEach((f) => (f.style.opacity = "0"));
  smokes.forEach((s) => s.classList.add("puff"));

  document.getElementById("blow-controls").style.opacity = "0";
  document.getElementById("birthday-banner").classList.add("show");

  song.play().catch(() => {});
  launchConfetti();

  setTimeout(() => {
    document.getElementById("cake-wrapper").classList.add("drop-down");
    setTimeout(() => {
      document.getElementById("scene-1").classList.add("hidden");
      document.getElementById("scene-2").classList.remove("hidden");
      stage = 2;
      isHolding = false;
    }, 950);
  }, 4000);
}

// Transition: Scene 2 -> Scene 3
function finishIceCream() {
  t1.classList.remove("licking");
  t2.classList.remove("licking");
  ic1.style.opacity = "0";
  ic2.style.opacity = "0";
  document.getElementById("eat-prompt").textContent = "All gone! Yum! 😋✨";

  setTimeout(() => {
    document.getElementById("scene-2").classList.add("hidden");
    document.getElementById("scene-3").classList.remove("hidden");
    stage = 3;
    launchConfetti();
  }, 1050);
}

// Quick-pick Craving Chips
document.querySelectorAll(".chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    document.getElementById("food-input").value = chip.dataset.food;
  });
});

// Send Food Request via WhatsApp
document.getElementById("send-treat-btn").addEventListener("click", () => {
  const craving = document.getElementById("food-input").value.trim();
  if (!craving) {
    document.getElementById("food-input").focus();
    return;
  }
  const message = encodeURIComponent(
    `Hey! For my birthday treat, I want to eat: ${craving} 🎂✨`
  );
  window.open(`https://wa.me/${CONFIG.yourWhatsAppNumber}?text=${message}`, "_blank");
});

// Confetti Burst
function launchConfetti() {
  const canvas = document.getElementById("confetti-canvas");
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const palette = ["#ffde59", "#ff758f", "#72efdd", "#ffffff", "#c77dff"];
  const pieces = Array.from({ length: 95 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height - canvas.height,
    w: Math.random() * 9 + 5,
    h: Math.random() * 5 + 3,
    color: palette[Math.floor(Math.random() * palette.length)],
    vy: Math.random() * 3.2 + 2.2,
    vx: (Math.random() - 0.5) * 2.2,
    rot: Math.random() * 360,
    vRot: (Math.random() - 0.5) * 8
  }));

  let frames = 0;
  function render() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach((p) => {
      p.y += p.vy;
      p.x += p.vx;
      p.rot += p.vRot;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rot * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });
    frames++;
    if (frames < 190) {
      requestAnimationFrame(render);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }
  render();
}