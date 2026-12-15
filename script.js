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
    this.volume = 0.75;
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
      this.masterGain.gain.setValueAtTime(
        this.muted ? 0 : this.volume,
        this.ctx.currentTime
      );
    }
  }

  setMuted(isMuted) {
    this.muted = isMuted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setValueAtTime(
        this.muted ? 0 : this.volume,
        this.ctx.currentTime
      );
    }
  }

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

  playRatchet(pitchShift = 0) {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    [0, 0.04, 0.08].forEach((offset, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(
        280 + idx * 70 + pitchShift,
        now + offset
      );
      osc.frequency.exponentialRampToValueAtTime(
        110,
        now + offset + 0.035
      );
      gain.gain.setValueAtTime(0.26, now + offset);
      gain.gain.exponentialRampToValueAtTime(
        0.001,
        now + offset + 0.04
      );
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now + offset);
      osc.stop(now + offset + 0.045);
    });
  }

  playSplash() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;

    const bufferSize = this.ctx.sampleRate * 0.28;
    const buffer = this.ctx.createBuffer(
      1,
      bufferSize,
      this.ctx.sampleRate
    );
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      data[i] =
        (Math.random() * 2 - 1) *
        Math.exp(-i / (bufferSize * 0.35));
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

    [0.06, 0.14].forEach((t, idx) => {
      const osc = this.ctx.createOscillator();
      const bGain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(420 + idx * 140, now + t);
      osc.frequency.exponentialRampToValueAtTime(
        880 + idx * 160,
        now + t + 0.09
      );
      bGain.gain.setValueAtTime(0.24, now + t);
      bGain.gain.exponentialRampToValueAtTime(
        0.001,
        now + t + 0.1
      );
      osc.connect(bGain);
      bGain.connect(this.masterGain);
      osc.start(now + t);
      osc.stop(now + t + 0.11);
    });
  }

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

  playVictory() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const notes = [392.00, 493.88, 587.33, 783.99];

    notes.forEach((freq, i) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + i * 0.1);

      gain.gain.setValueAtTime(0.26, now + i * 0.1);
      gain.gain.exponentialRampToValueAtTime(
        0.001,
        now + i * 0.1 + 0.55
      );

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
  ]
};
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