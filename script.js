/* ==========================================================================
   FRESCO CAPSTAN [G0968] — TUSCAN SCAFFOLD EDITION
   Mechanic: Plaster-Mosaic Capstan Network + Drying Lime + Shifting Currents
   ========================================================================== */

// --- 1. WEB AUDIO PROCEDURAL SOUND ENGINE ---
class TuscanSoundEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.volume = 0.75;
    this.muted = false;
  }

  init() {
    try {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return false;
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = this.muted ? 0 : this.volume;
        this.masterGain.connect(this.ctx.destination);
      }
      if (this.ctx.state === "suspended") {
        this.ctx.resume();
      }
      return true;
    } catch (_) {
      return false;
    }
  }

  setVolume(val) {
    this.volume = Math.max(0, Math.min(1, val));
    if (this.masterGain) {
      this.masterGain.gain.value = this.muted ? 0 : this.volume;
    }
  }

  toggleMute() {
    this.muted = !this.muted;
    if (this.masterGain) {
      this.masterGain.gain.value = this.muted ? 0 : this.volume;
    }
    return this.muted;
  }

  playTone(type, startFreq, endFreq, duration, delay = 0, peakGain = 0.28) {
    if (!this.init() || !this.ctx || !this.masterGain) return;
    try {
      const now = this.ctx.currentTime + delay;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(startFreq, now);
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration);

      gain.gain.setValueAtTime(peakGain, now);
      gain.gain.exponentialRampToValueAtTime(0.005, now + duration + 0.01);

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    } catch (_) {
      // Ignore audio errors on restricted devices
    }
  }

  playRatchet(dir = 1) {
    const base = dir > 0 ? 320 : 260;
    this.playTone("triangle", base, base * 1.45, 0.08, 0, 0.3);
  }

  playSplash() {
    [420, 630, 840].forEach((freq, i) => {
      this.playTone("sine", freq, freq * 1.45, 0.1, i * 0.04, 0.22);
    });
  }

  playBoingBonk() {
    this.playTone("sawtooth", 170, 92, 0.22, 0, 0.3);
  }

  playRailZap() {
    this.playTone("square", 520, 130, 0.3, 0, 0.25);
  }

  playFanfare() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      this.playTone("triangle", n, n * 1.03, 0.22, idx * 0.11, 0.26);
    });
  }
}

const sfx = new TuscanSoundEngine();

// --- 2. 10 PROGRESSIVE RENAISSANCE PHASES ---
// Slots: [0: Top, 1: Right, 2: Bottom, 3: Left]
// 'C' = Coral (+), 'R' = Royal (-), 'G' = Gold (~)
const PHASES = [
  {
    id: 1,
    name: "The Baptistery Pilings",
    desc: "Warm-up haul! Keep opposite colors facing across the center rail.",
    timeLimit: 90,
    dryRate: 0.02,
    waterCharges: 5,
    baseCurrent: 0.35,
    surgeAmp: 0.15,
    capstans: [
      { id: 0, x: 370, y: 245, slots: ["C", "R", "G", "R"], wet: 1.0 },
      { id: 1, x: 730, y: 245, slots: ["G", "C", "R", "C"], wet: 1.0 }
    ],
    rails: [{ a: 0, slotA: 1, b: 1, slotB: 3 }]
  },
  {
    id: 2,
    name: "Arno River Timber Truss",
    desc: "Three linked capstans! Watch out when river gusts pick up.",
    timeLimit: 95,
    dryRate: 0.025,
    waterCharges: 5,
    baseCurrent: 0.42,
    surgeAmp: 0.22,
    capstans: [
      { id: 0, x: 270, y: 245, slots: ["C", "R", "G", "C"], wet: 1.0 },
      { id: 1, x: 550, y: 245, slots: ["R", "G", "C", "C"], wet: 1.0 },
      { id: 2, x: 830, y: 245, slots: ["G", "C", "R", "R"], wet: 1.0 }
    ],
    rails: [
      { a: 0, slotA: 1, b: 1, slotB: 3 },
      { a: 1, slotA: 1, b: 2, slotB: 3 }
    ]
  },
  {
    id: 3,
    name: "Terracotta Lantern Hoist",
    desc: "Triangle scaffold! Two rails meet at the upper apex wheel.",
    timeLimit: 100,
    dryRate: 0.028,
    waterCharges: 5,
    baseCurrent: 0.48,
    surgeAmp: 0.25,
    capstans: [
      { id: 0, x: 550, y: 145, slots: ["C", "R", "G", "R"], wet: 1.0 },
      { id: 1, x: 340, y: 315, slots: ["G", "R", "C", "C"], wet: 1.0 },
      { id: 2, x: 760, y: 315, slots: ["G", "C", "R", "C"], wet: 1.0 }
    ],
    rails: [
      { a: 0, slotA: 3, b: 1, slotB: 0 },
      { a: 0, slotA: 1, b: 2, slotB: 0 },
      { a: 1, slotA: 1, b: 2, slotB: 3 }
    ]
  },
  {
    id: 4,
    name: "Ponte Vecchio Pulley Span",
    desc: "Hot Tuscan sun dries lime plaster faster—keep your bucket handy!",
    timeLimit: 100,
    dryRate: 0.034,
    waterCharges: 6,
    baseCurrent: 0.52,
    surgeAmp: 0.28,
    capstans: [
      { id: 0, x: 310, y: 155, slots: ["C", "R", "G", "R"], wet: 1.0 },
      { id: 1, x: 790, y: 155, slots: ["R", "G", "C", "C"], wet: 1.0 },
      { id: 2, x: 310, y: 325, slots: ["R", "C", "G", "C"], wet: 1.0 },
      { id: 3, x: 790, y: 325, slots: ["C", "R", "G", "R"], wet: 1.0 }
    ],
    rails: [
      { a: 0, slotA: 1, b: 1, slotB: 3 },
      { a: 2, slotA: 1, b: 3, slotB: 3 },
      { a: 0, slotA: 2, b: 2, slotB: 0 }
    ]
  },
  {
    id: 5,
    name: "Medici Marble Winch",
    desc: "Full 4-rail square loop! Every rotation affects two neighbors.",
    timeLimit: 105,
    dryRate: 0.036,
    waterCharges: 6,
    baseCurrent: 0.56,
    surgeAmp: 0.32,
    capstans: [
      { id: 0, x: 340, y: 150, slots: ["C", "C", "R", "G"], wet: 1.0 },
      { id: 1, x: 760, y: 150, slots: ["R", "G", "C", "R"], wet: 1.0 },
      { id: 2, x: 340, y: 325, slots: ["G", "R", "C", "R"], wet: 1.0 },
      { id: 3, x: 760, y: 325, slots: ["G", "C", "R", "C"], wet: 1.0 }
    ],
    rails: [
      { a: 0, slotA: 1, b: 1, slotB: 3 },
      { a: 1, slotA: 2, b: 3, slotB: 0 },
      { a: 2, slotA: 1, b: 3, slotB: 3 },
      { a: 0, slotA: 2, b: 2, slotB: 0 }
    ]
  },
  {
    id: 6,
    name: "Brunelleschi Herringbone",
    desc: "Central hub capstan connects to four outer scaffold spokes.",
    timeLimit: 110,
    dryRate: 0.038,
    waterCharges: 6,
    baseCurrent: 0.6,
    surgeAmp: 0.34,
    capstans: [
      { id: 0, x: 550, y: 240, slots: ["C", "R", "G", "C"], wet: 1.0 },
      { id: 1, x: 550, y: 105, slots: ["R", "G", "R", "C"], wet: 1.0 },
      { id: 2, x: 820, y: 240, slots: ["G", "C", "R", "G"], wet: 1.0 },
      { id: 3, x: 550, y: 375, slots: ["C", "R", "C", "G"], wet: 1.0 },
      { id: 4, x: 280, y: 240, slots: ["R", "G", "C", "R"], wet: 1.0 }
    ],
    rails: [
      { a: 0, slotA: 0, b: 1, slotB: 2 },
      { a: 0, slotA: 1, b: 2, slotB: 3 },
      { a: 0, slotA: 2, b: 3, slotB: 0 },
      { a: 0, slotA: 3, b: 4, slotB: 1 }
    ]
  },
  {
    id: 7,
    name: "Giotto Belltower Counterweight",
    desc: "Heavy porphyry stone cargo—strong river surges push back hard!",
    timeLimit: 115,
    dryRate: 0.042,
    waterCharges: 7,
    baseCurrent: 0.64,
    surgeAmp: 0.38,
    capstans: [
      { id: 0, x: 240, y: 165, slots: ["C", "R", "G", "R"], wet: 1.0 },
      { id: 1, x: 550, y: 165, slots: ["R", "G", "C", "C"], wet: 1.0 },
      { id: 2, x: 860, y: 165, slots: ["G", "C", "R", "R"], wet: 1.0 },
      { id: 3, x: 395, y: 325, slots: ["R", "G", "C", "C"], wet: 1.0 },
      { id: 4, x: 705, y: 325, slots: ["R", "C", "G", "R"], wet: 1.0 }
    ],
    rails: [
      { a: 0, slotA: 1, b: 1, slotB: 3 },
      { a: 1, slotA: 1, b: 2, slotB: 3 },
      { a: 1, slotA: 2, b: 3, slotB: 0 },
      { a: 3, slotA: 1, b: 4, slotB: 3 }
    ]
  },
  {
    id: 8,
    name: "Ochre Dome Ribbing",
    desc: "Fast-curing lime mortar! Re-wet capstans before they hit 0%.",
    timeLimit: 115,
    dryRate: 0.046,
    waterCharges: 7,
    baseCurrent: 0.68,
    surgeAmp: 0.4,
    capstans: [
      { id: 0, x: 250, y: 245, slots: ["C", "R", "G", "C"], wet: 1.0 },
      { id: 1, x: 450, y: 145, slots: ["R", "G", "C", "R"], wet: 1.0 },
      { id: 2, x: 450, y: 345, slots: ["G", "C", "R", "C"], wet: 1.0 },
      { id: 3, x: 650, y: 145, slots: ["C", "R", "G", "C"], wet: 1.0 },
      { id: 4, x: 650, y: 345, slots: ["R", "G", "C", "R"], wet: 1.0 },
      { id: 5, x: 850, y: 245, slots: ["G", "C", "R", "G"], wet: 1.0 }
    ],
    rails: [
      { a: 0, slotA: 0, b: 1, slotB: 3 },
      { a: 0, slotA: 2, b: 2, slotB: 3 },
      { a: 1, slotA: 1, b: 3, slotB: 3 },
      { a: 2, slotA: 1, b: 4, slotB: 3 },
      { a: 3, slotA: 1, b: 5, slotB: 0 },
      { a: 4, slotA: 1, b: 5, slotB: 2 }
    ]
  },
  {
    id: 9,
    name: "Cupola Drum Gantry",
    desc: "6-capstan interlaced truss over roaring floodwaters!",
    timeLimit: 120,
    dryRate: 0.05,
    waterCharges: 8,
    baseCurrent: 0.72,
    surgeAmp: 0.42,
    capstans: [
      { id: 0, x: 260, y: 150, slots: ["C", "R", "G", "R"], wet: 1.0 },
      { id: 1, x: 550, y: 150, slots: ["R", "G", "C", "C"], wet: 1.0 },
      { id: 2, x: 840, y: 150, slots: ["G", "C", "R", "R"], wet: 1.0 },
      { id: 3, x: 260, y: 330, slots: ["C", "G", "R", "C"], wet: 1.0 },
      { id: 4, x: 550, y: 330, slots: ["G", "R", "C", "R"], wet: 1.0 },
      { id: 5, x: 840, y: 330, slots: ["C", "G", "R", "G"], wet: 1.0 }
    ],
    rails: [
      { a: 0, slotA: 1, b: 1, slotB: 3 },
      { a: 1, slotA: 1, b: 2, slotB: 3 },
      { a: 3, slotA: 1, b: 4, slotB: 3 },
      { a: 4, slotA: 1, b: 5, slotB: 3 },
      { a: 0, slotA: 2, b: 3, slotB: 0 },
      { a: 1, slotA: 2, b: 4, slotB: 0 },
      { a: 2, slotA: 2, b: 5, slotB: 0 }
    ]
  },
  {
    id: 10,
    name: "Grand Fresco Ascension",
    desc: "The final masterpiece! 7 capstans, rapid plaster cure, and mega barge.",
    timeLimit: 130,
    dryRate: 0.052,
    waterCharges: 9,
    baseCurrent: 0.76,
    surgeAmp: 0.45,
    capstans: [
      { id: 0, x: 550, y: 240, slots: ["C", "R", "G", "C"], wet: 1.0 },
      { id: 1, x: 360, y: 135, slots: ["R", "G", "C", "R"], wet: 1.0 },
      { id: 2, x: 740, y: 135, slots: ["G", "C", "R", "G"], wet: 1.0 },
      { id: 3, x: 360, y: 345, slots: ["G", "R", "C", "R"], wet: 1.0 },
      { id: 4, x: 740, y: 345, slots: ["C", "G", "R", "C"], wet: 1.0 },
      { id: 5, x: 185, y: 240, slots: ["C", "R", "G", "C"], wet: 1.0 },
      { id: 6, x: 915, y: 240, slots: ["R", "G", "C", "R"], wet: 1.0 }
    ],
    rails: [
      { a: 0, slotA: 3, b: 5, slotB: 1 },
      { a: 0, slotA: 1, b: 6, slotB: 3 },
      { a: 1, slotA: 1, b: 2, slotB: 3 },
      { a: 3, slotA: 1, b: 4, slotB: 3 },
      { a: 1, slotA: 2, b: 3, slotB: 0 },
      { a: 2, slotA: 2, b: 4, slotB: 0 },
      { a: 5, slotA: 0, b: 1, slotB: 3 },
      { a: 4, slotA: 1, b: 6, slotB: 2 }
    ]
  }
];

// --- 3. FUNNY FOREMAN GIOVANNI QUOTES ---
const QUOTES = {
  start: [
    "Give those capstans a spin! My cousin Luigi bet three cannoli we'd sink the barge!",
    "Keep the lime wet and the colors mismatched—just like my Sunday waistcoat!",
    "Heave-ho! That marble block is heavier than Nonna's lasagna!"
  ],
  zap: [
    "MAMA MIA! Two matching stones kissed on the rail! My mustache is smoking!",
    "ZAP! Same colors on one beam?! Who trained you, a Venetian pigeon?!",
    "BZZZT! Sparks flying everywhere! Quick, twist one of those wheels!"
  ],
  hardened: [
    "BONK! That plaster is harder than stale biscotti! Grab the water bucket!",
    "Clunk! Petrifaction! Splash some Slaked Lime Water [W] on that stiff wheel!",
    "It won't budge! Even Michelangelo couldn't chisel that dry mortar!"
  ],
  splash: [
    "SPLASH! Ahh, fresh Tuscan lime water—smooth as olive oil!",
    "Sploosh! That capstan is hydrated and ready to boogie!",
    "Nice aim! Almost got my boots wet, though!"
  ],
  surge: [
    "WHOA! River surge incoming! Hang onto your paintbrushes!",
    "The Arno is angry today! Crank faster before we drift back to Pisa!"
  ]
};

// --- 4. GAME STATE & PERSISTENCE ---
const STORAGE_KEY = "fresco_capstan_g0968_save_v4";

let saveState = {
  artisanName: "",
  guildTitle: "🪣 Apprentice Mud-Mixer",
  unlockedPhase: 1,
  stars: {},
  scores: {}
};

function loadSave() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      saveState = { ...saveState, ...JSON.parse(raw) };
    }
  } catch (_) {
    // Ignore storage errors
  }
}

function writeSave() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saveState));
  } catch (_) {
    // Ignore storage errors
  }
}

let currentPhaseIdx = 0;
let activeCapstans = [];
let activeRails = [];
let haulProgress = 0;
let integrity = 100;
let timeRemaining = 90;
let phaseScore = 0;
let waterCharges = 5;
let waterBrushMode = false;
let gameRunning = false;
let animFrameId = null;
let lastTimestamp = 0;
let riverWavePhase = 0;
let particles = [];
let lastZapCooldown = 0;
let surgeAnnounced = false;

// --- 5. DOM REFERENCES ---
const brightnessWrapper = document.getElementById("brightness-wrapper");
const brightnessSlider = document.getElementById("brightness-slider");
const brightnessVal = document.getElementById("brightness-val");
const volumeSlider = document.getElementById("volume-slider");
const volumeVal = document.getElementById("volume-val");
const muteBtn = document.getElementById("mute-btn");

const loginScreen = document.getElementById("login-screen");
const levelScreen = document.getElementById("level-screen");
const gameScreen = document.getElementById("game-screen");

const canvas = document.getElementById("game-canvas");
const ctx = canvas.getContext("2d");

// --- 6. BRIGHTNESS & VOLUME SLIDER HANDLERS ---
brightnessSlider.addEventListener("input", (e) => {
  const val = e.target.value;
  brightnessVal.textContent = `${val}%`;
  brightnessWrapper.style.filter = `brightness(${val}%)`;
});

volumeSlider.addEventListener("input", (e) => {
  const val = Number(e.target.value);
  volumeVal.textContent = `${val}%`;
  sfx.setVolume(val / 100);
  if (val > 0 && sfx.muted) {
    sfx.toggleMute();
    muteBtn.textContent = "🔊";
  }
  sfx.playRatchet(1);
});

muteBtn.addEventListener("click", () => {
  const isMuted = sfx.toggleMute();
  muteBtn.textContent = isMuted ? "🔇" : "🔊";
});

// --- 7. SCREEN NAVIGATION & LOGIN ---
function showScreen(screenEl) {
  [loginScreen, levelScreen, gameScreen].forEach((s) => s.classList.remove("active"));
  screenEl.classList.add("active");
}

document.getElementById("login-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const nameInput = document.getElementById("artisan-name").value.trim();
  const titleSelect = document.getElementById("guild-title").value;
  if (!nameInput) return;

  saveState.artisanName = nameInput;
  saveState.guildTitle = titleSelect;
  writeSave();
  sfx.playFanfare();
  openLedger();
});

document.getElementById("logout-btn").addEventListener("click", () => {
  showScreen(loginScreen);
});

document.getElementById("back-ledger-btn").addEventListener("click", () => {
  gameRunning = false;
  cancelAnimationFrame(animFrameId);
  openLedger();
});

function openLedger() {
  document.getElementById("display-artisan").textContent = saveState.artisanName;
  document.getElementById("display-title").textContent = saveState.guildTitle;

  const totalStars = Object.values(saveState.stars).reduce((a, b) => a + b, 0);
  const totalScore = Object.values(saveState.scores).reduce((a, b) => a + b, 0);
  document.getElementById("total-stars").textContent = `${totalStars} / 30`;
  document.getElementById("total-score").textContent = totalScore;

  const grid = document.getElementById("phase-grid");
  grid.innerHTML = "";

  PHASES.forEach((p, index) => {
    const unlocked = p.id <= saveState.unlockedPhase;
    const earnedStars = saveState.stars[p.id] || 0;
    const bestScore = saveState.scores[p.id] || 0;

    const card = document.createElement("div");
    card.className = `phase-card ${unlocked ? "" : "locked"} ${earnedStars > 0 ? "completed" : ""}`;
    card.innerHTML = `
      <div>
        <div class="phase-num">Phase ${p.id} ${unlocked ? "" : "🔒"}</div>
        <div class="phase-name">${p.name}</div>
        <div class="phase-meta">${p.capstans.length} Capstans • ${p.rails.length} Rails</div>
      </div>
      <div class="phase-bottom">
        <span>${"⭐".repeat(earnedStars)}${"☆".repeat(3 - earnedStars)}</span>
        <span>${bestScore > 0 ? bestScore + " pts" : unlocked ? "Play ➡️" : "Locked"}</span>
      </div>
    `;

    if (unlocked) {
      card.addEventListener("click", () => {
        sfx.playRatchet(1);
        startPhase(index);
      });
    }
    grid.appendChild(card);
  });

  showScreen(levelScreen);
}

// --- 8. PHASE INITIALIZATION ---
function setGiovanniQuote(category, face = "😄") {
  const list = QUOTES[category] || QUOTES.start;
  const pick = list[Math.floor(Math.random() * list.length)];
  document.getElementById("giovanni-face").textContent = face;
  document.getElementById("giovanni-quote").textContent = `"${pick}"`;
}

function startPhase(idx) {
  currentPhaseIdx = idx;
  const template = PHASES[idx];

  activeCapstans = template.capstans.map((c) => ({
    ...c,
    slots: [...c.slots],
    visualAngle: 0,
    targetAngle: 0,
    shake: 0
  }));
  activeRails = template.rails.map((r) => ({ ...r, fault: false }));

  haulProgress = 0;
  integrity = 100;
  timeRemaining = template.timeLimit;
  phaseScore = 0;
  waterCharges = template.waterCharges;
  waterBrushMode = false;
  particles = [];
  lastZapCooldown = 0;
  surgeAnnounced = false;

  document.getElementById("hud-phase-title").textContent = `Phase ${template.id}: ${template.name}`;
  document.getElementById("hud-phase-desc").textContent = template.desc;
  updateWaterButton();
  setGiovanniQuote("start", "😄");
  document.getElementById("result-modal").classList.add("hidden");

  showScreen(gameScreen);
  gameRunning = true;
  lastTimestamp = performance.now();
  cancelAnimationFrame(animFrameId);
  animFrameId = requestAnimationFrame(gameLoop);
}

function updateWaterButton() {
  const btn = document.getElementById("water-tool-btn");
  document.getElementById("water-charges").textContent = waterCharges;
  btn.classList.toggle("active-brush", waterBrushMode);
}

document.getElementById("water-tool-btn").addEventListener("click", () => {
  if (waterCharges <= 0) return;
  waterBrushMode = !waterBrushMode;
  updateWaterButton();
});

document.getElementById("restart-phase-btn").addEventListener("click", () => {
  startPhase(currentPhaseIdx);
});

window.addEventListener("keydown", (e) => {
  if (!gameRunning) return;
  if (e.key.toLowerCase() === "w" && waterCharges > 0) {
    waterBrushMode = !waterBrushMode;
    updateWaterButton();
  } else if (e.key.toLowerCase() === "r") {
    startPhase(currentPhaseIdx);
  }
});

// --- 9. CAPSTAN INTERACTION ---
function getSlotWorldPos(cap, slotIdx) {
  const offsets = [
    { dx: 0, dy: -46 },
    { dx: 46, dy: 0 },
    { dx: 0, dy: 46 },
    { dx: -46, dy: 0 }
  ];
  return {
    x: cap.x + offsets[slotIdx].dx,
    y: cap.y + offsets[slotIdx].dy
  };
}

function rotateCapstan(cap, dir) {
  if (cap.wet <= 0.04) {
    cap.shake = 12;
    sfx.playBoingBonk();
    setGiovanniQuote("hardened", "😱");
    spawnParticles(cap.x, cap.y, "#94a3b8", 12);
    return;
  }

  if (dir === 1) {
    const last = cap.slots.pop();
    cap.slots.unshift(last);
    cap.targetAngle += Math.PI / 2;
  } else {
    const first = cap.slots.shift();
    cap.slots.push(first);
    cap.targetAngle -= Math.PI / 2;
  }

  sfx.playRatchet(dir);
  phaseScore += 15;
  spawnParticles(cap.x, cap.y, "#ffb703", 8);
}

function handleCanvasClick(e, dir) {
  if (!gameRunning) return;
  const rect = canvas.getBoundingClientRect();
  if (!rect.width || !rect.height) return;

  const scaleX = canvas.width / rect.width;
  const scaleY = canvas.height / rect.height;
  const mx = (e.clientX - rect.left) * scaleX;
  const my = (e.clientY - rect.top) * scaleY;

  for (const cap of activeCapstans) {
    const dist = Math.hypot(mx - cap.x, my - cap.y);
    if (dist <= 65) {
      if (waterBrushMode && waterCharges > 0) {
        cap.wet = 1.0;
        waterCharges--;
        waterBrushMode = false;
        updateWaterButton();
        sfx.playSplash();
        setGiovanniQuote("splash", "💦");
        spawnParticles(cap.x, cap.y, "#00bbf9", 20);
      } else {
        rotateCapstan(cap, dir);
      }
      break;
    }
  }
}

canvas.addEventListener("click", (e) => handleCanvasClick(e, 1));
canvas.addEventListener("contextmenu", (e) => {
  e.preventDefault();
  handleCanvasClick(e, -1);
});

// --- 10. PARTICLES ---
function spawnParticles(x, y, color, count) {
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 1.2 + Math.random() * 3.4;
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 1.0,
      color
    });
  }
}

// --- 11. MAIN SIMULATION & RENDER LOOP ---
function gameLoop(timestamp) {
  if (!gameRunning) return;
  const dt = Math.min(0.05, Math.max(0.001, (timestamp - lastTimestamp) / 1000));
  lastTimestamp = timestamp;

  updateSimulation(dt);
  renderScene();

  if (gameRunning) {
    animFrameId = requestAnimationFrame(gameLoop);
  }
}

function updateSimulation(dt) {
  const template = PHASES[currentPhaseIdx];
  riverWavePhase += dt * 2.1;

  timeRemaining -= dt;
  if (timeRemaining <= 0) {
    timeRemaining = 0;
    endPhase(false, "Time ran out! The barge drifted back to the docks!");
    return;
  }

  for (const cap of activeCapstans) {
    cap.wet = Math.max(0, cap.wet - template.dryRate * dt);
    cap.visualAngle += (cap.targetAngle - cap.visualAngle) * 0.28;
    if (cap.shake > 0) cap.shake *= 0.85;
  }

  let faultCount = 0;
  for (const rail of activeRails) {
    const capA = activeCapstans[rail.a];
    const capB = activeCapstans[rail.b];
    if (!capA || !capB) continue;

    const chargeA = capA.slots[rail.slotA];
    const chargeB = capB.slots[rail.slotB];
    rail.fault = chargeA === chargeB;
    if (rail.fault) {
      faultCount++;
      const posA = getSlotWorldPos(capA, rail.slotA);
      const posB = getSlotWorldPos(capB, rail.slotB);
      if (Math.random() < 0.35) {
        spawnParticles((posA.x + posB.x) / 2, (posA.y + posB.y) / 2, "#f94144", 3);
      }
    }
  }

  const wave = Math.sin(riverWavePhase);
  const currentStrength = Math.max(0.1, template.baseCurrent + wave * template.surgeAmp);

  if (wave > 0.88 && !surgeAnnounced) {
    surgeAnnounced = true;
    setGiovanniQuote("surge", "🌊");
  } else if (wave < 0) {
    surgeAnnounced = false;
  }

  lastZapCooldown = Math.max(0, lastZapCooldown - dt);
  if (faultCount > 0) {
    integrity -= faultCount * 11.5 * dt;
    haulProgress = Math.max(0, haulProgress - currentStrength * 3.2 * dt);
    if (lastZapCooldown <= 0) {
      sfx.playRailZap();
      setGiovanniQuote("zap", "⚡");
      lastZapCooldown = 2.6;
    }
  } else {
    const avgWet =
      activeCapstans.reduce((sum, c) => sum + (c.wet > 0.05 ? 1 : 0.4), 0) /
      Math.max(1, activeCapstans.length);
    const netPull = 4.8 * avgWet - currentStrength * 2.1;
    haulProgress = Math.max(0, Math.min(100, haulProgress + netPull * dt));
    phaseScore += Math.round(12 * dt);
  }

  particles.forEach((p) => {
    p.x += p.vx;
    p.y += p.vy;
    p.life -= dt * 1.8;
  });
  particles = particles.filter((p) => p.life > 0);

  document.getElementById("haul-pct").textContent = `${Math.floor(haulProgress)}%`;
  document.getElementById("haul-bar").style.width = `${haulProgress}%`;

  const safeIntegrity = Math.max(0, Math.ceil(integrity));
  document.getElementById("integrity-pct").textContent = `${safeIntegrity}%`;
  document.getElementById("integrity-bar").style.width = `${safeIntegrity}%`;

  const surgePct = Math.min(100, Math.round(currentStrength * 100));
  document.getElementById("current-bar").style.width = `${surgePct}%`;
  document.getElementById("current-label").textContent =
    surgePct > 75 ? "Raging!" : surgePct > 50 ? "Brisk" : "Calm";

  const mins = Math.floor(timeRemaining / 60);
  const secs = Math.floor(timeRemaining % 60);
  document.getElementById("hud-timer").textContent =
    `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  document.getElementById("hud-score").textContent = phaseScore;

  if (integrity <= 0) {
    endPhase(false, "Scaffold snapped from rail sparks! Giovanni's eyebrows need ice!");
  } else if (haulProgress >= 100) {
    endPhase(true, "Bellissimo! The marble barge docked safely under the cupola!");
  }
}

function endPhase(victory, funnyLine) {
  gameRunning = false;
  cancelAnimationFrame(animFrameId);
  const template = PHASES[currentPhaseIdx];
  const modal = document.getElementById("result-modal");

  if (victory) {
    sfx.playFanfare();
    const bonus = Math.round(integrity * 5 + timeRemaining * 4);
    const finalScore = phaseScore + bonus;
    const stars = integrity >= 80 ? 3 : integrity >= 45 ? 2 : 1;

    saveState.stars[template.id] = Math.max(saveState.stars[template.id] || 0, stars);
    saveState.scores[template.id] = Math.max(saveState.scores[template.id] || 0, finalScore);
    if (template.id === saveState.unlockedPhase && template.id < PHASES.length) {
      saveState.unlockedPhase = template.id + 1;
    }
    writeSave();

    document.getElementById("modal-emoji").textContent = "🎉";
    document.getElementById("modal-title").textContent = `Phase ${template.id} Complete!`;
    document.getElementById("modal-funny-line").textContent = `"${funnyLine}"`;
    document.getElementById("modal-stars").textContent =
      "⭐".repeat(stars) + "☆".repeat(3 - stars);
    document.getElementById("modal-score").textContent = finalScore;
    document.getElementById("modal-bonus").textContent = `+${bonus}`;
    document.getElementById("modal-next-btn").style.display =
      currentPhaseIdx < PHASES.length - 1 ? "inline-block" : "none";
  } else {
    sfx.playBoingBonk();
    document.getElementById("modal-emoji").textContent = "💥";
    document.getElementById("modal-title").textContent = "Scaffold Collapse!";
    document.getElementById("modal-funny-line").textContent = `"${funnyLine}"`;
    document.getElementById("modal-stars").textContent = "☆☆☆";
    document.getElementById("modal-score").textContent = phaseScore;
    document.getElementById("modal-bonus").textContent = "+0";
    document.getElementById("modal-next-btn").style.display = "none";
  }

  modal.classList.remove("hidden");
}

document.getElementById("modal-retry-btn").addEventListener("click", () => {
  startPhase(currentPhaseIdx);
});
document.getElementById("modal-ledger-btn").addEventListener("click", () => {
  document.getElementById("result-modal").classList.add("hidden");
  openLedger();
});
document.getElementById("modal-next-btn").addEventListener("click", () => {
  if (currentPhaseIdx < PHASES.length - 1) {
    startPhase(currentPhaseIdx + 1);
  }
});

// --- 12. CANVAS RENDERING ---
function renderScene() {
  const W = canvas.width;
  const H = canvas.height;

  const skyGrad = ctx.createLinearGradient(0, 0, 0, H - 105);
  skyGrad.addColorStop(0, "#fff3b0");
  skyGrad.addColorStop(0.55, "#ffe5ec");
  skyGrad.addColorStop(1, "#dbeafe");
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, W, H);

  ctx.save();
  ctx.fillStyle = "rgba(255, 183, 3, 0.16)";
  ctx.beginPath();
  ctx.arc(W / 2, H - 105, 290, Math.PI, 0);
  ctx.fill();
  ctx.fillRect(W / 2 - 22, H - 425, 44, 35);
  ctx.restore();

  ctx.strokeStyle = "#b45309";
  ctx.lineWidth = 10;
  ctx.strokeRect(48, 36, W - 96, H - 152);

  for (const rail of activeRails) {
    const capA = activeCapstans[rail.a];
    const capB = activeCapstans[rail.b];
    if (!capA || !capB) continue;

    const pA = getSlotWorldPos(capA, rail.slotA);
    const pB = getSlotWorldPos(capB, rail.slotB);

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(pA.x, pA.y);
    ctx.lineTo(pB.x, pB.y);
    ctx.lineWidth = rail.fault ? 10 : 7;
    ctx.strokeStyle = rail.fault ? "#f94144" : "#10b981";
    ctx.stroke();

    if (rail.fault) {
      ctx.strokeStyle = "#fde047";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(pA.x, pA.y);
      const midX = (pA.x + pB.x) / 2 + (Math.random() - 0.5) * 24;
      const midY = (pA.y + pB.y) / 2 + (Math.random() - 0.5) * 24;
      ctx.lineTo(midX, midY);
      ctx.lineTo(pB.x, pB.y);
      ctx.stroke();
    }
    ctx.restore();
  }

  for (const cap of activeCapstans) {
    drawCapstan(cap);
  }

  const waterY = H - 100;
  const riverGrad = ctx.createLinearGradient(0, waterY, 0, H);
  riverGrad.addColorStop(0, "#00bbf9");
  riverGrad.addColorStop(1, "#2563eb");
  ctx.fillStyle = riverGrad;
  ctx.fillRect(0, waterY, W, 100);

  ctx.strokeStyle = "rgba(255,255,255,0.55)";
  ctx.lineWidth = 3;
  for (let row = 0; row < 2; row++) {
    ctx.beginPath();
    for (let x = 0; x <= W; x += 30) {
      const y = waterY + 22 + row * 34 + Math.sin(x * 0.03 + riverWavePhase * 2 + row) * 5;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  const bargeX = 95 + (haulProgress / 100) * (W - 250);
  const bobY = waterY - 12 + Math.sin(riverWavePhase * 2.5) * 3;
  drawBarge(bargeX, bobY);

  ctx.fillStyle = "#78350f";
  ctx.fillRect(W - 95, waterY - 38, 14, 42);
  ctx.fillStyle = "#10b981";
  ctx.beginPath();
  ctx.moveTo(W - 81, waterY - 38);
  ctx.lineTo(W - 42, waterY - 26);
  ctx.lineTo(W - 81, waterY - 14);
  ctx.fill();

  for (const p of particles) {
    ctx.globalAlpha = Math.max(0, p.life);
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, 5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function drawCapstan(cap) {
  const shakeX = cap.shake ? (Math.random() - 0.5) * cap.shake : 0;
  const cx = cap.x + shakeX;
  const cy = cap.y;

  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, 62, 0, Math.PI * 2);
  ctx.fillStyle = cap.wet > 0.35 ? "#ccfbf1" : cap.wet > 0.05 ? "#fef3c7" : "#cbd5e1";
  ctx.fill();

  ctx.beginPath();
  ctx.arc(cx, cy, 62, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * cap.wet);
  ctx.lineWidth = 7;
  ctx.strokeStyle = cap.wet > 0.35 ? "#00bbf9" : cap.wet > 0.05 ? "#f59e0b" : "#64748b";
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(cx, cy, 46, 0, Math.PI * 2);
  ctx.fillStyle = "#92400e";
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = "#fde68a";
  ctx.stroke();

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(cap.visualAngle);
  ctx.strokeStyle = "rgba(253, 230, 138, 0.45)";
  ctx.lineWidth = 3;
  for (let s = 0; s < 4; s++) {
    const ang = (s * Math.PI) / 2 + Math.PI / 4;
    ctx.beginPath();
    ctx.moveTo(Math.cos(ang) * 14, Math.sin(ang) * 14);
    ctx.lineTo(Math.cos(ang) * 32, Math.sin(ang) * 32);
    ctx.stroke();
  }
  ctx.restore();

  const colorMap = {
    C: { bg: "#f94144", sym: "+" },
    R: { bg: "#2563eb", sym: "−" },
    G: { bg: "#f59e0b", sym: "~" }
  };

  for (let i = 0; i < 4; i++) {
    const pos = getSlotWorldPos({ x: cx, y: cy }, i);
    const info = colorMap[cap.slots[i]] || colorMap.G;

    ctx.beginPath();
    ctx.arc(pos.x, pos.y, 16, 0, Math.PI * 2);
    ctx.fillStyle = info.bg;
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = "#ffffff";
    ctx.stroke();

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 16px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(info.sym, pos.x, pos.y + 1);
  }

  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 11px sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const statusText = cap.wet <= 0.04 ? "ROCK!" : `${Math.round(cap.wet * 100)}%`;
  ctx.fillText(statusText, cx, cy);

  ctx.restore();
}

function drawBarge(x, y) {
  ctx.save();
  ctx.strokeStyle = "#fef08a";
  ctx.lineWidth = 3;
  ctx.setLineDash([6, 4]);
  ctx.beginPath();
  ctx.moveTo(x + 45, y - 10);
  ctx.lineTo(canvas.width - 90, 420);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = "#78350f";
  ctx.beginPath();
  ctx.moveTo(x - 45, y);
  ctx.lineTo(x + 65, y);
  ctx.lineTo(x + 50, y + 22);
  ctx.lineTo(x - 30, y + 22);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#f8fafc";
  ctx.strokeStyle = "#94a3b8";
  ctx.lineWidth = 2;
  ctx.fillRect(x - 22, y - 22, 44, 22);
  ctx.strokeRect(x - 22, y - 22, 44, 22);

  ctx.font = "22px sans-serif";
  ctx.fillText("🦆", x + 32, y - 4);
  ctx.restore();
}

// --- 13. BOOTSTRAP ---
loadSave();
if (saveState.artisanName) {
  document.getElementById("artisan-name").value = saveState.artisanName;
  const titleDropdown = document.getElementById("guild-title");
  if ([...titleDropdown.options].some((opt) => opt.value === saveState.guildTitle)) {
    titleDropdown.value = saveState.guildTitle;
  }
}