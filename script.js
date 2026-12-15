/**
 * FRESCO CAPSTAN [G0968] — Sunlit Tuscan & Comical Guild Edition
 * Complete 10-Phase 2D Puzzle Game in Pure HTML5, CSS3 & Vanilla JavaScript
 */

// =========================================================================
// 1. PROCEDURAL COMICAL & RENAISSANCE WEB AUDIO ENGINE (With Live Volume)
// =========================================================================
class SoundEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.volume = 0.75; // 0.0 to 1.0
    this.muted = false;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = this.muted ? 0 : this.volume;
        this.masterGain.connect(this.ctx.destination);
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  setVolume(val0to1) {
    this.volume = Math.max(0, Math.min(1, val0to1));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setValueAtTime(this.muted ? 0 : this.volume, this.ctx.currentTime);
    }
  }

  setMuted(isMuted) {
    this.muted = isMuted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setValueAtTime(this.muted ? 0 : this.volume, this.ctx.currentTime);
    }
  }

  // Playful chime when user tests/adjusts volume slider
  playVolumePop() {
    if (this.muted || this.volume <= 0.01) return;
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(780, now + 0.08);
    gain.gain.setValueAtTime(0.22, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.11);
  }

  // Bouncy wooden ratchet clack-clack-clack
  playRatchet(pitchShift = 0) {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    [0, 0.04, 0.08].forEach((offset, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(280 + idx * 70 + pitchShift, now + offset);
      osc.frequency.exponentialRampToValueAtTime(110, now + offset + 0.035);

      gain.gain.setValueAtTime(0.26, now + offset);
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.04);

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now + offset);
      osc.stop(now + offset + 0.045);
    });
  }

  // Bubbly cartoon water splash for Slaked Lime Water
  playSplash() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;

    // Water noise burst
    const bufferSize = this.ctx.sampleRate * 0.28;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.35));
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(750, now);
    filter.frequency.exponentialRampToValueAtTime(1600, now + 0.25);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.32, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.28);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    noise.start(now);

    // Two comical water droplet "bloop-bloop" pitches
    [0.06, 0.14].forEach((t, idx) => {
      const osc = this.ctx.createOscillator();
      const bGain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(420 + idx * 140, now + t);
      osc.frequency.exponentialRampToValueAtTime(880 + idx * 160, now + t + 0.09);
      bGain.gain.setValueAtTime(0.24, now + t);
      bGain.gain.exponentialRampToValueAtTime(0.001, now + t + 0.1);
      osc.connect(bGain);
      bGain.connect(this.masterGain);
      osc.start(now + t);
      osc.stop(now + t + 0.11);
    });
  }

  // Dramatic cartoon electric zap + trombone slide on same-charge collision
  playSparkError() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.linearRampToValueAtTime(140, now + 0.14);
    osc.frequency.linearRampToValueAtTime(185, now + 0.22);
    osc.frequency.linearRampToValueAtTime(65, now + 0.45);

    gain.gain.setValueAtTime(0.28, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.47);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.48);
  }

  // Comical "Boing-Bonk" when clicking hardened stone plaster
  playLockedBoing() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(150, now);
    osc.frequency.exponentialRampToValueAtTime(340, now + 0.09);
    osc.frequency.exponentialRampToValueAtTime(95, now + 0.22);

    gain.gain.setValueAtTime(0.28, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.25);
  }

  // Festive Renaissance brass fanfare on Phase Victory
  playVictory() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const notes = [392.00, 493.88, 587.33, 783.99]; // G4 B4 D5 G5
    notes.forEach((freq, i) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + i * 0.1);

      gain.gain.setValueAtTime(0.26, now + i * 0.1);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.1 + 0.55);

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now + i * 0.1);
      osc.stop(now + i * 0.1 + 0.56);
    });
  }
}

const sfx = new SoundEngine();

// =========================================================================
// 2. HUMOROUS FOREMAN GIOVANNI QUIPS & VIBRANT COLOR CHARGE PALETTE
// =========================================================================
const FOREMAN_QUIPS = {
  goodHaul: [
    "Mama mia! Look at that barge glide like buttered focaccia!",
    "Bellissimo! Even the river ducks are applauding!",
    "Put your back into it! Gelato breaks at 100%!",
    "Smooth as olive oil on a marble statue!"
  ],
  surgeHaul: [
    "OOF! You're cranking into a tidal wave, noodle-arms!",
    "The Arno River is angry today! Wait for calm waters!",
    "Careful! That current pulls harder than my Nonna!"
  ],
  sparkFault: [
    "MAMA MIA!! Two matching stones kissed on the rail!",
    "ZAP!! My eyebrows are medium-rare now! Watch the colors!",
    "By Brunelleschi’s bald head! Keep identical charges apart!"
  ],
  hardened: [
    "BONK! That plaster is harder than stale biscotti! Splash some water!",
    "It's frozen solid! Grab the Wet Lime Splash [W] bucket!",
    "No budging that stone! Needs a refreshing lime shower!"
  ],
  waterSplash: [
    "Splish-splash! That capstan is fresher than morning ricotta!",
    "Ooh, refreshing! Spin it before the Tuscan sun bakes it!",
    "Hydrated and ready to crank!"
  ]
};

function pickQuip(category) {
  const list = FOREMAN_QUIPS[category] || ["Crank away, artisan!"];
  return list[Math.floor(Math.random() * list.length)];
}

// Vibrant Mosaic Charges: Coral (+), Ultramarine (-), Emerald (~), Neutral (·)
const CHARGE_META = {
  T: { label: 'Coral (+)',       symbol: '+', color: '#f94144', border: '#ffe5e5' },
  L: { label: 'Ultramarine (−)', symbol: '−', color: '#2563eb', border: '#dbeafe' },
  O: { label: 'Emerald (~)',     symbol: '~', color: '#10b981', border: '#d1fae5' },
  N: { label: 'Travertine (·)',  symbol: '·', color: '#94a3b8', border: '#f8fafc' }
};

// =========================================================================
// 3. ALL 10 PROGRESSIVE PHASES
// =========================================================================
const PHASES = [
  {
    id: 1,
    title: "The Baptistery Pilings",
    subtitle: "Warm-up cranks! Don't let two matching stones touch the wooden rail.",
    difficulty: "Apprentice",
    targetDistance: 100,
    haulPerTurn: 20,
    cureDuration: 42,
    waterCharges: 3,
    currentBase: 0.4,
    currentAmp: 0.3,
    currentPeriod: 12,
    parMoves: 6,
    capstans: [
      { id: 0, x: 0.35, y: 0.41, nodes: ['T', 'L', 'N', 'O'], initialMoisture: 1.0 },
      { id: 1, x: 0.65, y: 0.41, nodes: ['N', 'O', 'T', 'L'], initialMoisture: 0.9 }
    ],
    rails: [
      { a: 0, sideA: 1, b: 1, sideB: 3 }
    ]
  },
  {
    id: 2,
    title: "Arno Gelato Lockworks",
    subtitle: "Afternoon sun dries the plaster faster—keep your lime bucket handy!",
    difficulty: "Apprentice",
    targetDistance: 100,
    haulPerTurn: 16,
    cureDuration: 28,
    waterCharges: 3,
    currentBase: 0.6,
    currentAmp: 0.45,
    currentPeriod: 10,
    parMoves: 7,
    capstans: [
      { id: 0, x: 0.28, y: 0.45, nodes: ['T', 'L', 'O', 'N'], initialMoisture: 0.95 },
      { id: 1, x: 0.50, y: 0.31, nodes: ['O', 'T', 'L', 'N'], initialMoisture: 0.72 },
      { id: 2, x: 0.72, y: 0.45, nodes: ['L', 'N', 'T', 'O'], initialMoisture: 0.85 }
    ],
    rails: [
      { a: 0, sideA: 1, b: 1, sideB: 3 },
      { a: 1, sideA: 1, b: 2, sideB: 3 }
    ]
  },
  {
    id: 3,
    title: "Triangle of Terracotta",
    subtitle: "Three interconnected wheels in a spicy geometric triangle!",
    difficulty: "Journeyman",
    targetDistance: 100,
    haulPerTurn: 15,
    cureDuration: 25,
    waterCharges: 3,
    currentBase: 0.75,
    currentAmp: 0.5,
    currentPeriod: 9,
    parMoves: 8,
    capstans: [
      { id: 0, x: 0.50, y: 0.24, nodes: ['T', 'L', 'O', 'T'], initialMoisture: 0.85 },
      { id: 1, x: 0.32, y: 0.49, nodes: ['L', 'O', 'T', 'L'], initialMoisture: 0.65 },
      { id: 2, x: 0.68, y: 0.49, nodes: ['O', 'T', 'L', 'O'], initialMoisture: 0.90 }
    ],
    rails: [
      { a: 0, sideA: 2, b: 1, sideB: 0 },
      { a: 0, sideA: 1, b: 2, sideB: 0 },
      { a: 1, sideA: 1, b: 2, sideB: 3 }
    ]
  },
  {
    id: 4,
    title: "Ponte Vecchio Under-Rigging",
    subtitle: "Four-wheel bridge frame above playful river rapids.",
    difficulty: "Journeyman",
    targetDistance: 100,
    haulPerTurn: 13,
    cureDuration: 24,
    waterCharges: 3,
    currentBase: 0.9,
    currentAmp: 0.65,
    currentPeriod: 8.5,
    parMoves: 9,
    capstans: [
      { id: 0, x: 0.24, y: 0.35, nodes: ['T', 'L', 'O', 'L'], initialMoisture: 0.90 },
      { id: 1, x: 0.44, y: 0.25, nodes: ['O', 'T', 'L', 'T'], initialMoisture: 0.60 },
      { id: 2, x: 0.56, y: 0.49, nodes: ['L', 'O', 'T', 'O'], initialMoisture: 0.80 },
      { id: 3, x: 0.76, y: 0.35, nodes: ['T', 'O', 'L', 'N'], initialMoisture: 0.75 }
    ],
    rails: [
      { a: 0, sideA: 1, b: 1, sideB: 3 },
      { a: 1, sideA: 2, b: 2, sideB: 0 },
      { a: 2, sideA: 1, b: 3, sideB: 3 },
      { a: 0, sideA: 2, b: 2, sideB: 3 }
    ]
  },
  {
    id: 5,
    title: "Gilded Drum Scaffolding",
    subtitle: "Pro tip: Right-click (or press [R]) to spin counter-clockwise!",
    difficulty: "Artisan",
    targetDistance: 100,
    haulPerTurn: 12,
    cureDuration: 22,
    waterCharges: 3,
    currentBase: 1.05,
    currentAmp: 0.7,
    currentPeriod: 8,
    parMoves: 10,
    capstans: [
      { id: 0, x: 0.34, y: 0.25, nodes: ['T', 'L', 'T', 'O'], initialMoisture: 0.85 },
      { id: 1, x: 0.66, y: 0.25, nodes: ['L', 'O', 'L', 'T'], initialMoisture: 0.55 },
      { id: 2, x: 0.34, y: 0.51, nodes: ['O', 'T', 'L', 'T'], initialMoisture: 0.70 },
      { id: 3, x: 0.66, y: 0.51, nodes: ['T', 'L', 'O', 'L'], initialMoisture: 0.95 }
    ],
    rails: [
      { a: 0, sideA: 1, b: 1, sideB: 3 },
      { a: 0, sideA: 2, b: 2, sideB: 0 },
      { a: 1, sideA: 2, b: 3, sideB: 0 },
      { a: 2, sideA: 1, b: 3, sideB: 3 }
    ]
  },
  {
    id: 6,
    title: "Ultramarine Mosaic Junction",
    subtitle: "Five wheels dancing above swirling cathedral eddies.",
    difficulty: "Artisan",
    targetDistance: 100,
    haulPerTurn: 11,
    cureDuration: 21,
    waterCharges: 3,
    currentBase: 1.15,
    currentAmp: 0.8,
    currentPeriod: 7.5,
    parMoves: 11,
    capstans: [
      { id: 0, x: 0.22, y: 0.39, nodes: ['T', 'L', 'O', 'L'], initialMoisture: 0.90 },
      { id: 1, x: 0.40, y: 0.23, nodes: ['O', 'T', 'L', 'T'], initialMoisture: 0.55 },
      { id: 2, x: 0.50, y: 0.43, nodes: ['L', 'O', 'T', 'O'], initialMoisture: 0.75 },
      { id: 3, x: 0.60, y: 0.23, nodes: ['T', 'L', 'O', 'L'], initialMoisture: 0.60 },
      { id: 4, x: 0.78, y: 0.39, nodes: ['O', 'T', 'L', 'T'], initialMoisture: 0.85 }
    ],
    rails: [
      { a: 0, sideA: 1, b: 1, sideB: 3 },
      { a: 0, sideA: 2, b: 2, sideB: 3 },
      { a: 1, sideA: 2, b: 2, sideB: 0 },
      { a: 2, sideA: 1, b: 4, sideB: 2 },
      { a: 3, sideA: 1, b: 4, sideB: 3 }
    ]
  },
  {
    id: 7,
    title: "The Spring Floodgate",
    subtitle: "Extra-heavy marble blocks! Time your pulls when the current calms.",
    difficulty: "Master",
    targetDistance: 100,
    haulPerTurn: 10,
    cureDuration: 20,
    waterCharges: 3,
    currentBase: 1.3,
    currentAmp: 0.95,
    currentPeriod: 7,
    parMoves: 12,
    capstans: [
      { id: 0, x: 0.25, y: 0.25, nodes: ['T', 'O', 'L', 'O'], initialMoisture: 0.85 },
      { id: 1, x: 0.50, y: 0.23, nodes: ['L', 'T', 'O', 'T'], initialMoisture: 0.50 },
      { id: 2, x: 0.75, y: 0.25, nodes: ['O', 'L', 'T', 'L'], initialMoisture: 0.80 },
      { id: 3, x: 0.36, y: 0.49, nodes: ['L', 'O', 'T', 'O'], initialMoisture: 0.65 },
      { id: 4, x: 0.64, y: 0.49, nodes: ['T', 'L', 'O', 'L'], initialMoisture: 0.90 }
    ],
    rails: [
      { a: 0, sideA: 1, b: 1, sideB: 3 },
      { a: 1, sideA: 1, b: 2, sideB: 3 },
      { a: 0, sideA: 2, b: 3, sideB: 0 },
      { a: 2, sideA: 2, b: 4, sideB: 0 },
      { a: 3, sideA: 1, b: 4, sideB: 3 }
    ]
  },
  {
    id: 8,
    title: "Cupola Lantern Hoist",
    subtitle: "Six capstans in twin tiers—only 2 buckets of Wet Lime Splash!",
    difficulty: "Master",
    targetDistance: 100,
    haulPerTurn: 9.5,
    cureDuration: 19,
    waterCharges: 2,
    currentBase: 1.4,
    currentAmp: 1.0,
    currentPeriod: 6.8,
    parMoves: 13,
    capstans: [
      { id: 0, x: 0.24, y: 0.23, nodes: ['T', 'L', 'O', 'L'], initialMoisture: 0.95 },
      { id: 1, x: 0.50, y: 0.23, nodes: ['O', 'T', 'L', 'T'], initialMoisture: 0.55 },
      { id: 2, x: 0.76, y: 0.23, nodes: ['L', 'O', 'T', 'O'], initialMoisture: 0.85 },
      { id: 3, x: 0.24, y: 0.49, nodes: ['O', 'T', 'L', 'T'], initialMoisture: 0.60 },
      { id: 4, x: 0.50, y: 0.49, nodes: ['L', 'O', 'T', 'O'], initialMoisture: 0.80 },
      { id: 5, x: 0.76, y: 0.49, nodes: ['T', 'L', 'O', 'L'], initialMoisture: 0.50 }
    ],
    rails: [
      { a: 0, sideA: 1, b: 1, sideB: 3 },
      { a: 1, sideA: 1, b: 2, sideB: 3 },
      { a: 0, sideA: 2, b: 3, sideB: 0 },
      { a: 1, sideA: 2, b: 4, sideB: 0 },
      { a: 2, sideA: 2, b: 5, sideB: 0 },
      { a: 3, sideA: 1, b: 4, sideB: 3 },
      { a: 4, sideA: 1, b: 5, sideB: 3 }
    ]
  },
  {
    id: 9,
    title: "Brunelleschi's Crucible",
    subtitle: "Eight crisscrossing rails and brisk Tuscan wind!",
    difficulty: "Grandmaster",
    targetDistance: 100,
    haulPerTurn: 9,
    cureDuration: 17.5,
    waterCharges: 3,
    currentBase: 1.5,
    currentAmp: 1.1,
    currentPeriod: 6.2,
    parMoves: 14,
    capstans: [
      { id: 0, x: 0.36, y: 0.20, nodes: ['T', 'L', 'O', 'L'], initialMoisture: 0.90 },
      { id: 1, x: 0.64, y: 0.20, nodes: ['O', 'T', 'L', 'T'], initialMoisture: 0.65 },
      { id: 2, x: 0.20, y: 0.37, nodes: ['L', 'O', 'T', 'O'], initialMoisture: 0.50 },
      { id: 3, x: 0.80, y: 0.37, nodes: ['T', 'L', 'O', 'L'], initialMoisture: 0.85 },
      { id: 4, x: 0.36, y: 0.53, nodes: ['O', 'T', 'L', 'T'], initialMoisture: 0.70 },
      { id: 5, x: 0.64, y: 0.53, nodes: ['L', 'O', 'T', 'O'], initialMoisture: 0.55 }
    ],
    rails: [
      { a: 0, sideA: 1, b: 1, sideB: 3 },
      { a: 0, sideA: 3, b: 2, sideB: 0 },
      { a: 1, sideA: 1, b: 3, sideB: 0 },
      { a: 2, sideA: 2, b: 4, sideB: 3 },
      { a: 3, sideA: 2, b: 5, sideB: 1 },
      { a: 4, sideA: 1, b: 5, sideB: 3 },
      { a: 0, sideA: 2, b: 4, sideB: 0 },
      { a: 1, sideA: 2, b: 5, sideB: 0 }
    ]
  },
  {
    id: 10,
    title: "Grand Fresco Ascension",
    subtitle: "Seven-capstan crown finale! Earn the title of Supreme Dome Legend!",
    difficulty: "Grandmaster",
    targetDistance: 100,
    haulPerTurn: 8.5,
    cureDuration: 17,
    waterCharges: 3,
    currentBase: 1.65,
    currentAmp: 1.2,
    currentPeriod: 5.8,
    parMoves: 15,
    capstans: [
      { id: 0, x: 0.50, y: 0.18, nodes: ['T', 'L', 'O', 'L'], initialMoisture: 0.95 },
      { id: 1, x: 0.28, y: 0.30, nodes: ['O', 'T', 'L', 'T'], initialMoisture: 0.65 },
      { id: 2, x: 0.72, y: 0.30, nodes: ['L', 'O', 'T', 'O'], initialMoisture: 0.70 },
      { id: 3, x: 0.50, y: 0.37, nodes: ['T', 'L', 'O', 'L'], initialMoisture: 0.50 },
      { id: 4, x: 0.22, y: 0.51, nodes: ['L', 'O', 'T', 'O'], initialMoisture: 0.85 },
      { id: 5, x: 0.50, y: 0.54, nodes: ['O', 'T', 'L', 'T'], initialMoisture: 0.60 },
      { id: 6, x: 0.78, y: 0.51, nodes: ['T', 'L', 'O', 'L'], initialMoisture: 0.80 }
    ],
    rails: [
      { a: 0, sideA: 3, b: 1, sideB: 0 },
      { a: 0, sideA: 1, b: 2, sideB: 0 },
      { a: 0, sideA: 2, b: 3, sideB: 0 },
      { a: 1, sideA: 1, b: 3, sideB: 3 },
      { a: 2, sideA: 3, b: 3, sideB: 1 },
      { a: 1, sideA: 2, b: 4, sideB: 0 },
      { a: 3, sideA: 2, b: 5, sideB: 0 },
      { a: 2, sideA: 2, b: 6, sideB: 0 },
      { a: 4, sideA: 1, b: 5, sideB: 3 },
      { a: 5, sideA: 1, b: 6, sideB: 3 }
    ]
  }
];

// =========================================================================
// 4. PERSISTENT GUILD LEDGER & SETTINGS
// =========================================================================
const STORAGE_KEY = 'fresco_capstan_g0968_tuscan_v2';

let guildProfile = {
  artisanName: 'Leonardo Da Pinchy',
  artisanRank: 'Apprentice Mud-Mixer',
  unlockedPhase: 1,
  stars: {},
  highScores: {},
  brightness: 100,
  volume: 75
};

function loadGuildProfile() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      guildProfile = { ...guildProfile, ...JSON.parse(raw) };
    }
  } catch (e) {
    console.warn('Could not load saved guild ledger:', e);
  }
}

function saveGuildProfile() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(guildProfile));
  } catch (e) {
    console.warn('Could not save guild ledger:', e);
  }
}

// =========================================================================
// 5. GAME STATE & CORE MECHANICS
// =========================================================================
let currentPhaseIndex = 0;
let gameState = null;
let historyStack = [];
let animFrameId = null;
let lastTimestamp = 0;
let foremanTimeout = null;

let particles = [];
let railSparks = [];
let floatingEmojis = []; // Funny floating notes / zaps / ducks

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

function initPhaseState(phaseIdx) {
  const p = PHASES[phaseIdx];
  currentPhaseIndex = phaseIdx;
  historyStack = [];
  particles = [];
  railSparks = [];
  floatingEmojis = [];

  gameState = {
    phase: p,
    status: 'playing',
    elapsed: 0,
    bargeProgress: 0,
    integrity: 5,
    maxIntegrity: 5,
    waterCharges: p.waterCharges,
    waterBrushActive: false,
    ratchetDir: 1,
    moves: 0,
    score: 0,
    currentForce: p.currentBase,
    hoveredCapstanId: null,
    capstans: p.capstans.map(c => ({
      id: c.id,
      x: c.x,
      y: c.y,
      nodes: [...c.nodes],
      visualAngle: 0,
      targetAngle: 0,
      moisture: c.initialMoisture,
      pulseAnim: 0
    }))
  };

  updateHUD();
}

function pushUndoSnapshot() {
  if (!gameState) return;
  historyStack.push({
    bargeProgress: gameState.bargeProgress,
    integrity: gameState.integrity,
    waterCharges: gameState.waterCharges,
    moves: gameState.moves,
    capstans: gameState.capstans.map(c => ({
      nodes: [...c.nodes],
      targetAngle: c.targetAngle,
      moisture: c.moisture
    }))
  });
  if (historyStack.length > 20) historyStack.shift();
}

function undoLastMove() {
  if (!gameState || gameState.status !== 'playing' || historyStack.length === 0) {
    showForemanSpeech('🤔', 'Nothing to rewind, maestro!');
    return;
  }
  const prev = historyStack.pop();
  gameState.bargeProgress = prev.bargeProgress;
  gameState.integrity = prev.integrity;
  gameState.waterCharges = prev.waterCharges;
  gameState.moves = prev.moves;
  prev.capstans.forEach((saved, idx) => {
    gameState.capstans[idx].nodes = [...saved.nodes];
    gameState.capstans[idx].targetAngle = saved.targetAngle;
    gameState.capstans[idx].moisture = Math.max(saved.moisture, 0.25);
  });
  sfx.playRatchet(-45);
  showForemanSpeech('⏪', 'Time rewound! Pretend nobody saw that!');
  updateHUD();
}

function rotateArray(arr, dir) {
  const copy = [...arr];
  if (dir === 1) {
    copy.unshift(copy.pop());
  } else {
    copy.push(copy.shift());
  }
  return copy;
}

function findConflictingRails(capstansList) {
  const conflicts = [];
  gameState.phase.rails.forEach((rail, rIdx) => {
    const capA = capstansList[rail.a];
    const capB = capstansList[rail.b];
    const chargeA = capA.nodes[rail.sideA];
    const chargeB = capB.nodes[rail.sideB];

    if (chargeA !== 'N' && chargeA === chargeB) {
      conflicts.push({ railIndex: rIdx, charge: chargeA, rail });
    }
  });
  return conflicts;
}

function handleCapstanInteraction(capstanId, overrideDir = null) {
  if (!gameState || gameState.status !== 'playing') return;
  const cap = gameState.capstans[capstanId];
  if (!cap) return;

  // Mode A: Wet Lime Splash Brush
  if (gameState.waterBrushActive) {
    if (gameState.waterCharges <= 0) {
      showForemanSpeech('🪣', 'Your lime bucket is bone-dry!');
      gameState.waterBrushActive = false;
      updateHUD();
      return;
    }
    pushUndoSnapshot();
    cap.moisture = 1.0;
    cap.pulseAnim = 1.0;
    gameState.waterCharges--;
    gameState.waterBrushActive = false;
    sfx.playSplash();
    const sx = cap.x * canvas.width;
    const sy = cap.y * canvas.height;
    spawnWaterParticles(sx, sy);
    spawnFloatingEmoji(sx, sy - 25, '💦');
    showForemanSpeech('💦', pickQuip('waterSplash'));
    updateHUD();
    return;
  }

  // Mode B: Ratchet Turn
  if (cap.moisture <= 0.02) {
    sfx.playLockedBoing();
    cap.pulseAnim = 0.7;
    spawnFloatingEmoji(cap.x * canvas.width, cap.y * canvas.height - 25, '🪨');
    showForemanSpeech('🪨', pickQuip('hardened'));
    return;
  }

  const dir = overrideDir !== null ? overrideDir : gameState.ratchetDir;
  const simulatedCapstans = gameState.capstans.map(c => ({
    ...c,
    nodes: c.id === cap.id ? rotateArray(c.nodes, dir) : [...c.nodes]
  }));

  const conflicts = findConflictingRails(simulatedCapstans);

  if (conflicts.length > 0) {
    sfx.playSparkError();
    gameState.integrity = Math.max(0, gameState.integrity - 1);
    cap.pulseAnim = 1.0;

    conflicts.forEach(cf => {
      railSparks.push({ railIndex: cf.railIndex, timer: 1.1 });
      const cA = gameState.capstans[cf.rail.a];
      const cB = gameState.capstans[cf.rail.b];
      const midX = ((cA.x + cB.x) / 2) * canvas.width;
      const midY = ((cA.y + cB.y) / 2) * canvas.height;
      spawnSparkParticles(midX, midY, CHARGE_META[cf.charge].color);
      spawnFloatingEmoji(midX, midY - 15, '💥');
    });

    showForemanSpeech('😱', pickQuip('sparkFault'));

    if (gameState.integrity <= 0) {
      triggerPhaseEnd(false, 'Too many mosaic sparks! Foreman Giovanni fainted into the plaster barrel!');
    }
    updateHUD();
    return;
  }

  // Valid ratchet spin!
  pushUndoSnapshot();
  cap.nodes = simulatedCapstans[cap.id].nodes;
  cap.targetAngle += dir * (Math.PI / 2);
  cap.pulseAnim = 0.8;
  cap.moisture = Math.min(1.0, cap.moisture + 0.06);

  const p = gameState.phase;
  const surgeRatio = gameState.currentForce / (p.currentBase + p.currentAmp);
  const efficiency = Math.max(0.65, 1.45 - surgeRatio * 0.75);
  const haulGain = p.haulPerTurn * efficiency;

  gameState.bargeProgress = Math.min(100, gameState.bargeProgress + haulGain);
  gameState.moves++;
  gameState.score += Math.round(120 * efficiency);

  sfx.playRatchet(dir === 1 ? 25 : -25);
  spawnFloatingEmoji(cap.x * canvas.width, cap.y * canvas.height - 25, efficiency >= 1.15 ? '🎵' : '⚙️');

  if (efficiency >= 1.15) {
    showForemanSpeech('😄', `${pickQuip('goodHaul')} (+${haulGain.toFixed(0)}%)`);
  } else if (efficiency <= 0.82) {
    showForemanSpeech('😰', `${pickQuip('surgeHaul')} (+${haulGain.toFixed(0)}%)`);
  }

  if (gameState.bargeProgress >= 100) {
    triggerPhaseEnd(true);
  }

  updateHUD();
}

function triggerPhaseEnd(won, failReason = '') {
  gameState.status = won ? 'won' : 'lost';
  const p = gameState.phase;

  const modal = document.getElementById('resultModal');
  const icon = document.getElementById('resultIcon');
  const title = document.getElementById('resultTitle');
  const subtitle = document.getElementById('resultSubtitle');
  const starsEl = document.getElementById('resultStars');
  const scoreEl = document.getElementById('resultScore');
  const integrityEl = document.getElementById('resultIntegrity');
  const movesEl = document.getElementById('resultMoves');
  const nextBtn = document.getElementById('resultNextBtn');

  if (won) {
    sfx.playVictory();
    spawnConfettiExplosion();
    let stars = 1;
    if (gameState.integrity >= 4 && gameState.moves <= p.parMoves + 3) stars = 2;
    if (gameState.integrity === 5 && gameState.moves <= p.parMoves + 1) stars = 3;

    const finalScore = gameState.score + gameState.integrity * 150 + gameState.waterCharges * 100;
    gameState.score = finalScore;

    if (p.id >= guildProfile.unlockedPhase && p.id < PHASES.length) {
      guildProfile.unlockedPhase = p.id + 1;
    }
    guildProfile.stars[p.id] = Math.max(guildProfile.stars[p.id] || 0, stars);
    guildProfile.highScores[p.id] = Math.max(guildProfile.highScores[p.id] || 0, finalScore);
    saveGuildProfile();

    icon.textContent = stars === 3 ? '🏆' : '🎉';
    title.textContent = stars === 3 ? 'Magnifico! 3-Star Masterpiece!' : `Phase ${p.id} Complete!`;
    subtitle.textContent = `Foreman Giovanni treats the crew to pistachio gelato!`;
    starsEl.textContent = '★'.repeat(stars) + '☆'.repeat(3 - stars);
    starsEl.className = 'text-4xl tracking-widest text-amber-500 drop-shadow mb-4';
    scoreEl.textContent = finalScore.toLocaleString();
    integrityEl.textContent = `${gameState.integrity} / ${gameState.maxIntegrity}`;
    movesEl.textContent = `${gameState.moves} (Par: ${p.parMoves})`;

    nextBtn.classList.remove('hidden');
    nextBtn.textContent = p.id < PHASES.length ? `Commission ${p.id + 1} →` : 'Celebrate at Guild Hall 🎊';
  } else {
    sfx.playSparkError();
    icon.textContent = '🦆';
    title.textContent = 'Splashdown! Try Again!';
    subtitle.textContent = failReason || 'The barge drifted back down the Arno River.';
    starsEl.textContent = '☆☆☆';
    starsEl.className = 'text-4xl tracking-widest text-stone-400 mb-4';
    scoreEl.textContent = gameState.score.toLocaleString();
    integrityEl.textContent = `0 / ${gameState.maxIntegrity}`;
    movesEl.textContent = gameState.moves;
    nextBtn.classList.add('hidden');
  }

  modal.classList.remove('hidden');
}

// =========================================================================
// 6. VIBRANT PARTICLES & FLOATING EMOJIS
// =========================================================================
function spawnSparkParticles(x, y, color) {
  for (let i = 0; i < 26; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 70 + Math.random() * 190;
    particles.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 0.6 + Math.random() * 0.35,
      maxLife: 0.95,
      size: 3.5 + Math.random() * 3.5,
      color: i % 2 === 0 ? color : '#fef08a'
    });
  }
}

function spawnWaterParticles(x, y) {
  for (let i = 0; i < 24; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 45 + Math.random() * 130;
    particles.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 35,
      life: 0.65 + Math.random() * 0.3,
      maxLife: 0.95,
      size: 4 + Math.random() * 3,
      color: i % 2 === 0 ? '#00bbf9' : '#a5f3fc'
    });
  }
}

function spawnConfettiExplosion() {
  const colors = ['#ffb703', '#f94144', '#2563eb', '#10b981', '#00bbf9'];
  for (let i = 0; i < 55; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 80 + Math.random() * 240;
    particles.push({
      x: canvas.width * 0.5,
      y: canvas.height * 0.45,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 80,
      life: 1.2 + Math.random() * 0.6,
      maxLife: 1.8,
      size: 5 + Math.random() * 4,
      color: colors[i % colors.length]
    });
  }
}

function spawnFloatingEmoji(x, y, emoji) {
  floatingEmojis.push({
    x, y,
    vy: -42,
    life: 0.95,
    maxLife: 0.95,
    emoji
  });
}

// =========================================================================
// 7. REAL-TIME SIMULATION & VIBRANT SUNLIT CANVAS RENDERER
// =========================================================================
function updateSimulation(dt) {
  if (!gameState) return;

  // Update particles even during celebration
  particles.forEach(pt => {
    pt.x += pt.vx * dt;
    pt.y += pt.vy * dt;
    pt.vy += 140 * dt;
    pt.life -= dt;
  });
  particles = particles.filter(pt => pt.life > 0);

  floatingEmojis.forEach(fe => {
    fe.y += fe.vy * dt;
    fe.life -= dt;
  });
  floatingEmojis = floatingEmojis.filter(fe => fe.life > 0);

  if (gameState.status !== 'playing') return;

  const p = gameState.phase;
  gameState.elapsed += dt;

  // Shifting river currents
  const wave = Math.sin((gameState.elapsed / p.currentPeriod) * Math.PI * 2);
  gameState.currentForce = Math.max(0.2, p.currentBase + wave * p.currentAmp);

  if (gameState.bargeProgress > 0 && gameState.bargeProgress < 100) {
    const slipRate = gameState.currentForce * 0.40;
    gameState.bargeProgress = Math.max(0, gameState.bargeProgress - slipRate * dt);
  }

  // Drying lime plaster
  let hardenedCount = 0;
  gameState.capstans.forEach(cap => {
    const diff = cap.targetAngle - cap.visualAngle;
    cap.visualAngle += diff * Math.min(1, dt * 15);

    if (cap.pulseAnim > 0) {
      cap.pulseAnim = Math.max(0, cap.pulseAnim - dt * 2.2);
    }

    const drySpeed = (1 / p.cureDuration) * (0.85 + (gameState.currentForce / 3));
    cap.moisture = Math.max(0, cap.moisture - drySpeed * dt);
    if (cap.moisture <= 0.02) hardenedCount++;
  });

  if (hardenedCount === gameState.capstans.length && gameState.waterCharges <= 0 && gameState.bargeProgress < 100) {
    triggerPhaseEnd(false, 'All plaster wheels turned into solid Tuscan statues with zero water left!');
  }

  railSparks.forEach(rs => { rs.timer -= dt; });
  railSparks = railSparks.filter(rs => rs.timer > 0);

  updateHUD();
}

function renderCanvas() {
  const w = canvas.width;
  const h = canvas.height;
  if (w === 0 || h === 0) return;

  ctx.clearRect(0, 0, w, h);

  // --- 1. VIBRANT SUNLIT TUSCAN SKY & ULTRAMARINE DOME ---
  const skyGrad = ctx.createLinearGradient(0, 0, 0, h * 0.72);
  skyGrad.addColorStop(0, '#1e3a8a');   // Royal Ultramarine
  skyGrad.addColorStop(0.55, '#2563eb'); // Bright Azure
  skyGrad.addColorStop(1, '#fbbf24');    // Warm Sunlit Tuscan Horizon
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, w, h);

  drawTuscanDomeBackdrop(w, h);

  // --- 2. SPARKLING TURQUOISE ARNO RIVER ---
  const riverTop = h * 0.72;
  drawVibrantRiver(w, h, riverTop);

  if (!gameState) return;

  const capRadius = Math.max(27, Math.min(w, h) * 0.058);

  // --- 3. HAUL ROPES & BARGE ---
  const bargePos = getBargeScreenCoords(w, h, riverTop);
  drawHaulRopes(w, h, bargePos);

  // --- 4. SCAFFOLD & CHARGED RAILS ---
  drawScaffoldAndRails(w, h, capRadius);

  // --- 5. COMICAL CARGO BARGE + RUBBER DUCK MASCOT ---
  drawCargoBarge(bargePos.x, bargePos.y);

  // --- 6. PLASTER-MOSAIC CAPSTAN WHEELS ---
  gameState.capstans.forEach(cap => {
    drawCapstanWheel(cap, w, h, capRadius);
  });

  // --- 7. PARTICLES & FLOATING EMOJIS ---
  particles.forEach(pt => {
    ctx.save();
    ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
    ctx.fillStyle = pt.color;
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });

  floatingEmojis.forEach(fe => {
    ctx.save();
    ctx.globalAlpha = Math.max(0, fe.life / fe.maxLife);
    ctx.font = '22px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(fe.emoji, fe.x, fe.y);
    ctx.restore();
  });
}

function drawTuscanDomeBackdrop(w, h) {
  ctx.save();
  // Glowing Sunburst in Top-Left Corner
  const sunGrad = ctx.createRadialGradient(w * 0.12, h * 0.14, 8, w * 0.12, h * 0.14, 110);
  sunGrad.addColorStop(0, 'rgba(254, 240, 138, 0.85)');
  sunGrad.addColorStop(0.4, 'rgba(255, 183, 3, 0.35)');
  sunGrad.addColorStop(1, 'rgba(255, 183, 3, 0)');
  ctx.fillStyle = sunGrad;
  ctx.beginPath();
  ctx.arc(w * 0.12, h * 0.14, 110, 0, Math.PI * 2);
  ctx.fill();

  // Golden Renaissance Cupola Ribs
  ctx.strokeStyle = 'rgba(254, 240, 138, 0.25)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(w * 0.5, h * 0.74, Math.min(w * 0.46, h * 0.67), Math.PI, 0);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(w * 0.5, h * 0.74, Math.min(w * 0.35, h * 0.53), Math.PI, 0);
  ctx.stroke();

  // Dome Hoist Pier on Right
  const dockX = w * 0.86;
  const dockY = h * 0.69;
  ctx.fillStyle = '#7c2d12';
  ctx.fillRect(dockX - 36, dockY, 100, h * 0.31);
  ctx.fillStyle = '#ffb703';
  ctx.fillRect(dockX - 40, dockY - 6, 108, 8);

  ctx.fillStyle = '#fef08a';
  ctx.font = 'bold 12px Fredoka, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('🏁 DOME HOIST', dockX + 14, dockY - 14);
  ctx.restore();
}

function drawVibrantRiver(w, h, riverTop) {
  ctx.save();
  const waterGrad = ctx.createLinearGradient(0, riverTop, 0, h);
  waterGrad.addColorStop(0, '#00bbf9');
  waterGrad.addColorStop(0.5, '#0284c7');
  waterGrad.addColorStop(1, '#1e3a8a');
  ctx.fillStyle = waterGrad;
  ctx.fillRect(0, riverTop, w, h - riverTop);

  // Animated Current Ripples
  const time = gameState ? gameState.elapsed : performance.now() / 1000;
  const speed = gameState ? (50 + gameState.currentForce * 68) : 60;
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.38)';
  ctx.lineWidth = 2.5;

  for (let row = 0; row < 4; row++) {
    const y = riverTop + 16 + row * ((h - riverTop - 22) / 3.5);
    const spacing = 92;
    const offset = (time * speed + row * 37) % spacing;

    for (let x = w + spacing; x > -spacing; x -= spacing) {
      const drawX = x - offset;
      ctx.beginPath();
      ctx.moveTo(drawX + 18, y - 4);
      ctx.lineTo(drawX, y);
      ctx.lineTo(drawX + 18, y + 4);
      ctx.stroke();
    }
  }

  // Left Pier
  ctx.fillStyle = '#7c2d12';
  ctx.fillRect(0, riverTop - 10, w * 0.11, h - riverTop + 10);
  ctx.restore();
}

function getBargeScreenCoords(w, h, riverTop) {
  const startX = w * 0.16;
  const endX = w * 0.80;
  const pct = gameState ? (gameState.bargeProgress / 100) : 0;
  const x = startX + (endX - startX) * pct;
  const bob = gameState ? Math.sin(gameState.elapsed * 3.8) * 3.5 : 0;
  const y = riverTop + (h - riverTop) * 0.42 + bob;
  return { x, y };
}

function drawCargoBarge(bx, by) {
  ctx.save();
  ctx.translate(bx, by);

  // Hull shadow
  ctx.fillStyle = 'rgba(15, 23, 42, 0.35)';
  ctx.beginPath();
  ctx.ellipse(0, 14, 50, 9, 0, 0, Math.PI * 2);
  ctx.fill();

  // Colorful Tuscan Wooden Barge Hull
  ctx.fillStyle = '#d97706';
  ctx.strokeStyle = '#fef08a';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(-46, -4);
  ctx.lineTo(46, -4);
  ctx.lineTo(35, 14);
  ctx.lineTo(-35, 14);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Marble Crate + Colored Pigment Barrels
  ctx.fillStyle = '#fffbeb';
  ctx.fillRect(-26, -19, 22, 15);
  ctx.strokeStyle = '#b45309';
  ctx.strokeRect(-26, -19, 22, 15);

  ctx.fillStyle = '#f94144';
  ctx.beginPath();
  ctx.arc(4, -11, 7, 0, Math.PI * 2);
  ctx.fill();

  // Comical Rubber Duck Bow Mascot!
  ctx.font = '18px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('🦆', 27, -6);

  // Percentage Pill
  ctx.fillStyle = '#1e1b4b';
  ctx.beginPath();
  ctx.roundRect(-22, -39, 44, 16, 8);
  ctx.fill();
  ctx.fillStyle = '#fef08a';
  ctx.font = 'bold 11px Fredoka, sans-serif';
  ctx.fillText(`${Math.round(gameState.bargeProgress)}%`, 0, -27);

  ctx.restore();
}

function drawHaulRopes(w, h, bargePos) {
  ctx.save();
  const pulleyX = w * 0.85;
  const pulleyY = h * 0.67;

  const leadCap = gameState.capstans[gameState.capstans.length - 1];
  ctx.strokeStyle = '#fef08a';
  ctx.lineWidth = 3;
  ctx.setLineDash([7, 5]);
  ctx.beginPath();
  ctx.moveTo(leadCap.x * w, leadCap.y * h);
  ctx.lineTo(pulleyX, pulleyY);
  ctx.lineTo(bargePos.x + 38, bargePos.y - 4);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = '#fb8500';
  ctx.beginPath();
  ctx.arc(pulleyX, pulleyY, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#fff';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();
}

function getNodeSideOffset(sideIndex, radius) {
  switch (sideIndex) {
    case 0: return { dx: 0, dy: -radius };
    case 1: return { dx: radius, dy: 0 };
    case 2: return { dx: 0, dy: radius };
    case 3: return { dx: -radius, dy: 0 };
    default: return { dx: 0, dy: 0 };
  }
}

function drawScaffoldAndRails(w, h, capRadius) {
  gameState.phase.rails.forEach((rail, rIdx) => {
    const capA = gameState.capstans[rail.a];
    const capB = gameState.capstans[rail.b];
    const offA = getNodeSideOffset(rail.sideA, capRadius * 0.88);
    const offB = getNodeSideOffset(rail.sideB, capRadius * 0.88);

    const x1 = capA.x * w + offA.dx;
    const y1 = capA.y * h + offA.dy;
    const x2 = capB.x * w + offB.dx;
    const y2 = capB.y * h + offB.dy;

    const isSparking = railSparks.some(rs => rs.railIndex === rIdx);

    ctx.save();
    ctx.strokeStyle = isSparking ? '#f94144' : '#78350f';
    ctx.lineWidth = isSparking ? 12 : 10;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    ctx.strokeStyle = isSparking ? '#fef08a' : '#ffb703';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2;
    ctx.fillStyle = isSparking ? '#f94144' : '#1e1b4b';
    ctx.strokeStyle = '#ffb703';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(mx, my, 6.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.restore();
  });
}

function drawCapstanWheel(cap, w, h, radius) {
  const cx = cap.x * w;
  const cy = cap.y * h;
  const isHovered = gameState.hoveredCapstanId === cap.id;
  const isHardened = cap.moisture <= 0.02;

  ctx.save();
  ctx.translate(cx, cy);

  if (isHovered || cap.pulseAnim > 0) {
    const haloRadius = radius + 8 + cap.pulseAnim * 9;
    ctx.strokeStyle = gameState.waterBrushActive
      ? 'rgba(0, 187, 249, 0.95)'
      : (isHardened ? 'rgba(249, 65, 68, 0.8)' : 'rgba(254, 240, 138, 0.9)');
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.arc(0, 0, haloRadius, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Outer Drying Lime Plaster Ring
  ctx.strokeStyle = 'rgba(15, 23, 42, 0.75)';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(0, 0, radius + 3, 0, Math.PI * 2);
  ctx.stroke();

  let plasterColor = '#00f5d4'; // Fresh Turquoise Lime
  if (cap.moisture < 0.45 && cap.moisture > 0.02) plasterColor = '#ffb703'; // Warning Gold
  if (isHardened) plasterColor = '#94a3b8'; // Hardened Rock

  ctx.strokeStyle = plasterColor;
  ctx.lineWidth = 5.5;
  ctx.beginPath();
  ctx.arc(0, 0, radius + 3, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * cap.moisture);
  ctx.stroke();

  // Capstan Body
  const drumGrad = ctx.createRadialGradient(-6, -6, 4, 0, 0, radius);
  drumGrad.addColorStop(0, isHardened ? '#94a3b8' : '#d97706');
  drumGrad.addColorStop(1, isHardened ? '#475569' : '#78350f');
  ctx.fillStyle = drumGrad;
  ctx.beginPath();
  ctx.arc(0, 0, radius - 2, 0, Math.PI * 2);
  ctx.fill();

  // Inner Gilded Ring
  ctx.strokeStyle = isHardened ? '#cbd5e1' : '#fef08a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, 0, radius - 6, 0, Math.PI * 2);
  ctx.stroke();

  // 4 Mosaic Charged Nodes
  const nodeRadius = Math.max(9.5, radius * 0.28);
  for (let side = 0; side < 4; side++) {
    const chargeKey = cap.nodes[side];
    const meta = CHARGE_META[chargeKey];
    const off = getNodeSideOffset(side, radius * 0.76);

    ctx.fillStyle = meta.color;
    ctx.strokeStyle = meta.border;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(off.dx, off.dy, nodeRadius, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.font = `bold ${Math.round(nodeRadius * 1.3)}px Fredoka, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(meta.symbol, off.dx, off.dy + 0.5);
  }

  // Center Ratchet Hub
  ctx.fillStyle = isHardened ? '#64748b' : '#ffb703';
  ctx.strokeStyle = '#fff';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.29, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#1e1b4b';
  ctx.font = 'bold 11px Fredoka, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(isHardened ? '🪨' : `${cap.id + 1}`, 0, 0.5);

  ctx.restore();
}

function gameLoop(timestamp) {
  if (!lastTimestamp) lastTimestamp = timestamp;
  const dt = Math.min(0.1, (timestamp - lastTimestamp) / 1000);
  lastTimestamp = timestamp;

  updateSimulation(dt);
  renderCanvas();

  animFrameId = requestAnimationFrame(gameLoop);
}

// =========================================================================
// 8. CANVAS RESIZING & INPUT CONTROLS
// =========================================================================
function resizeCanvas() {
  const container = document.getElementById('canvasContainer');
  if (!container) return;
  const rect = container.getBoundingClientRect();
  canvas.width = Math.max(300, Math.floor(rect.width));
  canvas.height = Math.max(240, Math.floor(rect.height));
  renderCanvas();
}

function getCapstanAtPoint(clientX, clientY) {
  if (!gameState) return null;
  const rect = canvas.getBoundingClientRect();
  const x = clientX - rect.left;
  const y = clientY - rect.top;
  const hitRadius = Math.max(32, Math.min(canvas.width, canvas.height) * 0.07);

  for (const cap of gameState.capstans) {
    const cx = cap.x * canvas.width;
    const cy = cap.y * canvas.height;
    if (Math.hypot(x - cx, y - cy) <= hitRadius) return cap.id;
  }
  return null;
}

canvas.addEventListener('mousemove', (e) => {
  if (!gameState) return;
  const hovered = getCapstanAtPoint(e.clientX, e.clientY);
  gameState.hoveredCapstanId = hovered;
  canvas.style.cursor = hovered !== null ? 'pointer' : (gameState.waterBrushActive ? 'cell' : 'default');
});

canvas.addEventListener('click', (e) => {
  const capId = getCapstanAtPoint(e.clientX, e.clientY);
  if (capId !== null) {
    handleCapstanInteraction(capId);
  } else if (gameState && gameState.waterBrushActive) {
    gameState.waterBrushActive = false;
    updateHUD();
  }
});

canvas.addEventListener('contextmenu', (e) => {
  e.preventDefault();
  const capId = getCapstanAtPoint(e.clientX, e.clientY);
  if (capId !== null) {
    handleCapstanInteraction(capId, -1);
  }
});

window.addEventListener('keydown', (e) => {
  if (document.getElementById('gameScreen').classList.contains('hidden')) return;
  if (e.key === 'r' || e.key === 'R') toggleRatchetDirection();
  else if (e.key === 'w' || e.key === 'W') toggleWaterBrush();
  else if ((e.ctrlKey || e.metaKey) && (e.key === 'z' || e.key === 'Z')) undoLastMove();
});

window.addEventListener('resize', resizeCanvas);

// =========================================================================
// 9. UI, BRIGHTNESS/SOUND SLIDERS & FOREMAN SPEECH BUBBLE
// =========================================================================
function showForemanSpeech(avatar, message) {
  const bubble = document.getElementById('foremanBubble');
  document.getElementById('foremanAvatar').textContent = avatar;
  document.getElementById('foremanText').textContent = message;

  bubble.classList.remove('speech-bubble-anim');
  void bubble.offsetWidth; // trigger reflow
  bubble.classList.add('speech-bubble-anim');
  bubble.style.opacity = '1';

  clearTimeout(foremanTimeout);
  foremanTimeout = setTimeout(() => {
    bubble.style.opacity = '0';
  }, 3200);
}

function applyBrightness(valPercent) {
  const clamped = Math.max(50, Math.min(140, Number(valPercent) || 100));
  document.documentElement.style.setProperty('--brightness-level', (clamped / 100).toFixed(2));
  document.getElementById('brightnessSlider').value = clamped;
  document.getElementById('brightnessValText').textContent = `${clamped}%`;
  guildProfile.brightness = clamped;
  saveGuildProfile();
}

function applyVolume(valPercent, playTestTone = false) {
  const clamped = Math.max(0, Math.min(100, Number(valPercent)));
  sfx.setVolume(clamped / 100);
  if (clamped === 0) {
    sfx.setMuted(true);
  } else {
    sfx.setMuted(false);
  }
  document.getElementById('volumeSlider').value = clamped;
  document.getElementById('volumeValText').textContent = `${clamped}%`;
  document.getElementById('globalMuteBtn').textContent = (sfx.muted || clamped === 0) ? '🔇' : '🔊';
  guildProfile.volume = clamped;
  saveGuildProfile();
  if (playTestTone && clamped > 0) sfx.playVolumePop();
}

function updateHUD() {
  if (!gameState) return;
  const p = gameState.phase;

  document.getElementById('hudPhaseBadge').textContent = `PHASE ${p.id}/10`;
  document.getElementById('hudPhaseTitle').textContent = p.title;
  document.getElementById('hudArtisanBadge').textContent = `${guildProfile.artisanRank} (${guildProfile.artisanName})`;
  document.getElementById('hudScore').textContent = gameState.score.toLocaleString();

  const pct = Math.min(100, Math.max(0, gameState.bargeProgress));
  document.getElementById('hudProgressText').textContent = `${Math.round(pct)}%`;
  document.getElementById('hudProgressBar').style.width = `${pct}%`;

  const ratio = gameState.currentForce / (p.currentBase + p.currentAmp);
  const currentTextEl = document.getElementById('hudCurrentText');
  if (ratio < 0.52) {
    currentTextEl.textContent = `Calm (${gameState.currentForce.toFixed(1)} kn)`;
    currentTextEl.className = 'text-xs font-playful font-bold text-emerald-300';
  } else if (ratio < 0.8) {
    currentTextEl.textContent = `Steady (${gameState.currentForce.toFixed(1)} kn)`;
    currentTextEl.className = 'text-xs font-playful font-bold text-cyan-200';
  } else {
    currentTextEl.textContent = `SURGE! (${gameState.currentForce.toFixed(1)} kn)`;
    currentTextEl.className = 'text-xs font-playful font-bold text-amber-300';
  }

  const fullHearts = '♥'.repeat(gameState.integrity);
  const emptyHearts = '♡'.repeat(Math.max(0, gameState.maxIntegrity - gameState.integrity));
  document.getElementById('hudIntegrityHearts').textContent = fullHearts + emptyHearts;

  document.getElementById('dirIcon').textContent = gameState.ratchetDir === 1 ? '↻' : '↺';
  document.getElementById('dirLabel').textContent = gameState.ratchetDir === 1 ? 'Clockwise' : 'Counter-CW';

  const waterBtn = document.getElementById('limeWaterBtn');
  document.getElementById('hudWaterCount').textContent = gameState.waterCharges;
  waterBtn.disabled = gameState.waterCharges <= 0;
  if (gameState.waterBrushActive) {
    waterBtn.classList.add('btn-turquoise-active');
  } else {
    waterBtn.classList.remove('btn-turquoise-active');
  }

  document.getElementById('undoMoveBtn').disabled = historyStack.length === 0;
}

function toggleRatchetDirection() {
  if (!gameState) return;
  gameState.ratchetDir *= -1;
  sfx.playRatchet(gameState.ratchetDir * 30);
  updateHUD();
}

function toggleWaterBrush() {
  if (!gameState || gameState.waterCharges <= 0) return;
  gameState.waterBrushActive = !gameState.waterBrushActive;
  if (gameState.waterBrushActive) {
    showForemanSpeech('💦', 'Bucket armed! Click any capstan wheel to splash wet lime!');
  }
  updateHUD();
}

function renderPhaseSelectionGrid() {
  const grid = document.getElementById('phaseGrid');
  grid.innerHTML = '';

  let totalStars = 0;
  let completedCount = 0;

  PHASES.forEach((p, idx) => {
    const isUnlocked = p.id <= guildProfile.unlockedPhase;
    const stars = guildProfile.stars[p.id] || 0;
    if (stars > 0) {
      totalStars += stars;
      completedCount++;
    }

    const card = document.createElement('button');
    card.disabled = !isUnlocked;
    card.className = `text-left p-3.5 rounded-2xl border-2 transition-all flex flex-col justify-between ${
      isUnlocked
        ? 'bg-white hover:bg-amber-50 border-amber-500 shadow-sm hover:shadow-md hover:-translate-y-0.5 cursor-pointer'
        : 'bg-amber-950/10 border-amber-900/20 opacity-60 cursor-not-allowed'
    }`;

    card.innerHTML = `
      <div>
        <div class="flex items-center justify-between mb-1">
          <span class="text-[11px] font-playful font-bold uppercase tracking-wider px-2 py-0.5 rounded-md ${
            isUnlocked ? 'bg-blue-600 text-white' : 'bg-stone-500/30 text-stone-700'
          }">
            Phase ${p.id}
          </span>
          <span class="text-xs font-bold text-amber-500">
            ${isUnlocked ? ('★'.repeat(stars) + '☆'.repeat(3 - stars)) : '🔒'}
          </span>
        </div>
        <div class="font-renaissance font-extrabold text-sm text-amber-950 leading-snug mb-1">
          ${p.title}
        </div>
        <p class="text-[11px] font-playful text-amber-900/85 line-clamp-2 leading-tight">
          ${p.subtitle}
        </p>
      </div>
      <div class="mt-2.5 pt-2 border-t border-amber-400/40 flex items-center justify-between text-[10px] font-playful font-bold text-orange-800">
        <span>🎡 ${p.capstans.length} Wheels</span>
        <span>${p.difficulty}</span>
      </div>
    `;

    if (isUnlocked) {
      card.addEventListener('click', () => startPhase(idx));
    }
    grid.appendChild(card);
  });

  document.getElementById('guildStatsSummary').textContent =
    `${completedCount} / 10 Complete • ${totalStars} ★`;
}

function startPhase(phaseIdx) {
  sfx.init();
  const nameVal = document.getElementById('artisanNameInput').value.trim();
  const rankVal = document.getElementById('artisanRankSelect').value;
  if (nameVal) guildProfile.artisanName = nameVal;
  if (rankVal) guildProfile.artisanRank = rankVal;
  saveGuildProfile();

  document.getElementById('loginScreen').classList.add('hidden');
  document.getElementById('resultModal').classList.add('hidden');
  document.getElementById('gameScreen').classList.remove('hidden');

  initPhaseState(phaseIdx);
  resizeCanvas();

  if (!animFrameId) {
    lastTimestamp = performance.now();
    animFrameId = requestAnimationFrame(gameLoop);
  }

  showForemanSpeech('🧔🏻‍♂️', `Phase ${phaseIdx + 1}: "${PHASES[phaseIdx].title}" — Crank those wheels!`);
}

function returnToLoginScreen() {
  document.getElementById('gameScreen').classList.add('hidden');
  document.getElementById('resultModal').classList.add('hidden');
  document.getElementById('loginScreen').classList.remove('hidden');
  renderPhaseSelectionGrid();
}

// =========================================================================
// 10. INITIALIZATION ON WINDOW LOAD
// =========================================================================
window.addEventListener('DOMContentLoaded', () => {
  loadGuildProfile();
  document.getElementById('artisanNameInput').value = guildProfile.artisanName;
  document.getElementById('artisanRankSelect').value = guildProfile.artisanRank;
  applyBrightness(guildProfile.brightness);
  applyVolume(guildProfile.volume, false);
  renderPhaseSelectionGrid();

  // Brightness & Sound Sliders
  document.getElementById('brightnessSlider').addEventListener('input', (e) => {
    applyBrightness(e.target.value);
  });

  document.getElementById('volumeSlider').addEventListener('input', (e) => {
    applyVolume(e.target.value, true);
  });

  document.getElementById('globalMuteBtn').addEventListener('click', () => {
    const nextMuted = !sfx.muted;
    sfx.setMuted(nextMuted);
    document.getElementById('globalMuteBtn').textContent = nextMuted ? '🔇' : '🔊';
    if (!nextMuted) sfx.playVolumePop();
  });

  // Login screen actions
  document.getElementById('saveArtisanBtn').addEventListener('click', () => {
    const val = document.getElementById('artisanNameInput').value.trim();
    if (val) guildProfile.artisanName = val;
    guildProfile.artisanRank = document.getElementById('artisanRankSelect').value;
    saveGuildProfile();
    sfx.playVolumePop();
    renderPhaseSelectionGrid();
  });

  document.getElementById('quickGuestBtn').addEventListener('click', () => startPhase(0));

  document.getElementById('unlockAllDebugBtn').addEventListener('click', () => {
    guildProfile.unlockedPhase = 10;
    saveGuildProfile();
    sfx.playVolumePop();
    renderPhaseSelectionGrid();
  });

  // Gameplay HUD actions
  document.getElementById('backToGuildBtn').addEventListener('click', returnToLoginScreen);
  document.getElementById('toggleDirBtn').addEventListener('click', toggleRatchetDirection);
  document.getElementById('limeWaterBtn').addEventListener('click', toggleWaterBrush);
  document.getElementById('undoMoveBtn').addEventListener('click', undoLastMove);
  document.getElementById('resetPhaseBtn').addEventListener('click', () => startPhase(currentPhaseIndex));

  // Guide & Result Modals
  document.getElementById('helpModalBtn').addEventListener('click', () => {
    document.getElementById('guideModal').classList.remove('hidden');
  });
  document.getElementById('closeGuideBtn').addEventListener('click', () => {
    document.getElementById('guideModal').classList.add('hidden');
  });

  document.getElementById('resultRetryBtn').addEventListener('click', () => startPhase(currentPhaseIndex));
  document.getElementById('resultNextBtn').addEventListener('click', () => {
    if (currentPhaseIndex + 1 < PHASES.length) {
      startPhase(currentPhaseIndex + 1);
    } else {
      returnToLoginScreen();
    }
  });
});