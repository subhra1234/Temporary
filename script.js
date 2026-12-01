// =========================================================================
// 1. PERSONALIZE THESE SETTINGS BEFORE UPLOADING TO GITHUB
//  "Happy Birthday to the brightest, most cheerful person! Onek valo katuk tomar din. Etodur e thekeo karor sathe eto comfortable feel kora jay eta jantam na tomar sathe alap na hole! You have no idea tumi amar life e kotota contribute korecho. Ekta rough somoye amar life e enter korechile out of the blue. Ar janina kivabe etogulo mas kete gelo. Tomar theke ami onek kichu sikhechi. Ekhon nijeke onek better express korte pari without hesitation. Tomay haste dekhle mon valo hoye jay. May you stay happy and blessed for the rest of your life. Jotodurei thaki, amar blessings ar prayers sob somoy tomar opor thakbe. I wish the happiest birthday to the sweetest girl. Happy birthday ✨🎂. Ar nicher box tay lekho ki khete chao. It's good je zomato exist kore nahole to kichu khawateo partam na."=========================================================================// =========================================================================
// 1. PERSONALIZE THESE SETTINGS BEFORE UPLOADING TO GITHUB
// =========================================================================
const CONFIG = {
  herName: "Nilakshiiii", // Replace with her name

  // Your WhatsApp number with country code, no '+' or spaces (e.g., "919876543210")
  yourWhatsAppNumber: "919051142970",

  // Photo filenames inside the same GitHub repository folder
  fullScreenPhotoUrl: "Pics/Pic1.jpg", // Slide 2 full-screen photo (for ice cream)
  finalWishPhotoUrl: "Pics/Pic2.jpg",  // Slide 3 circular avatar photo

  // Your custom song filename in the same folder (plays automatically on Slide 3)
  bdaySongurl: "Sounds/bdaysong.mp3",
  finalSongUrl: "Sounds/foreverYoung.mp3",
  blowSoundUrl: "Sounds/airblow.mp3",
  slurpSoundUrl: "Sounds/slurp.mp3",

  // Hardcoded Ice Cream coordinates (% from top and left of the full screen)
  // Adjust these numbers on your phone preview so the cone sits right at her mouth!
  iceCreamPos: { top: "50%", left: "53%" },
  tonguePos:{top:"45%", left:"53% "},

  // Warm birthday message shown on the final card
  warmWishMessage:
    "appy Birthday to the brightest, most cheerful person! Onek valo katuk tomar din. Etodur e thekeo karor sathe eto comfortable feel kora jay eta jantam na tomar sathe alap na hole! You have no idea tumi amar life e kotota contribute korecho. Ekta rough somoye amar life e enter korechile out of the blue. Ar janina kivabe etogulo mas kete gelo. Tomar theke ami onek kichu sikhechi. Ekhon nijeke onek better express korte pari without hesitation. Tomay haste dekhle mon valo hoye jay. May you stay happy and blessed for the rest of your life. Jotodurei thaki, amar blessings ar prayers sob somoy tomar opor thakbe. I wish the happiest birthday to the sweetest girl. Happy birthday ✨🎂. Ar nicher box tay lekho ki khete chao. It's good je zomato exist kore nahole to kichu khawateo partam na."
};
// =========================================================================

// Populate DOM from CONFIG
document.getElementById("name-slot").textContent = CONFIG.herName;
document.getElementById("photo-1-img").src = CONFIG.fullScreenPhotoUrl;
document.getElementById("photo-2-img").src = CONFIG.finalWishPhotoUrl;
document.getElementById("warm-wish").textContent = CONFIG.warmWishMessage;

const finalSong = document.getElementById("final-song");
finalSong.src = CONFIG.finalSongUrl;
const bdaySong =document.getElementById("bday-song");
bdaySong.src=CONFIG.bdaySongurl;
const blow= document.getElementById("blow");
blow.src= CONFIG.blowSoundUrl;
const slurp= document.getElementById("slurp");
slurp.src=CONFIG.slurpSoundUrl;

const ic1 = document.getElementById("icecream-1");
const t1 = document.getElementById("tongue-1");
ic1.style.top = CONFIG.iceCreamPos.top;
ic1.style.left = CONFIG.iceCreamPos.left;
t1.style.top = CONFIG.tonguePos.top;
t1.style.left = CONFIG.tonguePos.left;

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
let stage = 1; // 1 = candles, 2 = full-screen ice cream, 3 = final wish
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

// Touch & Mouse Hold Handlers
function onPressStart(e) {
  if (e.target.closest("input, button")) return;
  isHolding = true;
  if (stage === 2 && !iceCreamDone) {
    t1.classList.add("licking");
  }
}

function onPressEnd() {
  isHolding = false;
  t1.classList.remove("licking");
}

window.addEventListener("touchstart", onPressStart, { passive: true });
window.addEventListener("touchend", onPressEnd);
window.addEventListener("mousedown", onPressStart);
window.addEventListener("mouseup", onPressEnd);

// Spawn playful "nom!" / "yum!" text
function spawnNomText(layerId, pos) {
  const words = ["nom!", "yum!", "lick!", "sweet!"];
  const el = document.createElement("span");
  el.className = "nom-pop";
  el.textContent = words[Math.floor(Math.random() * words.length)];
  const offsetX = (Math.random() - 0.5) * 60;
  el.style.left = `calc(${pos.left} + ${offsetX}px)`;
  el.style.top = `calc(${pos.top} - 30px)`;
  document.getElementById(layerId).appendChild(el);
  setTimeout(() => el.remove(), 800);
}

// Main Animation Loop
function tick() {
  // STAGE 1: Blowing out the candles
  if (stage === 1 && !candlesOut) {
    if (isHolding) {
      blowProgress += 1.35;
      blow.play().catch(() => {});;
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
      slurp.play().catch(() => {});;
      const eaten = Math.min(100, eatProgress);
      ic1.style.clipPath = `inset(${eaten}% 0% 0% 0%)`;

      nomTimer++;
      if (nomTimer % 16 === 0) {
        spawnNomText("nom-layer-1", CONFIG.iceCreamPos);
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

  bdaySong.play().catch(() => {});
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

// Transition: Scene 2 -> Scene 3 (Switch to Custom Song)
function finishIceCream() {
  t1.classList.remove("licking");
  ic1.style.opacity = "0";
  document.getElementById("eat-prompt").textContent = "All gone! Yum! 😋✨";

  setTimeout(() => {
    // Stop the birthday piano track and play your custom song
    bdaySong.pause();
    bdaySong.currentTime = 0;
    finalSong.play().catch(() => {});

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