/* ================= MAGICAL PERSONAL PRODUCTIVITY PLANNER - APPLICATION ENGINE ================= */

// ================= DATA DATABASES =================
const INSPIRATIONAL_QUOTES = [
  { text: "One small step today creates a brighter tomorrow.", author: "Serene Wisdom" },
  { text: "You don't have to be perfect to make progress.", author: "Calm Guidance" },
  { text: "Be gentle with yourself. You are growing at your own pace.", author: "Graceful Heart" },
  { text: "Every day is a fresh opportunity to bloom.", author: "Sanctuary Whispers" },
  { text: "Your focus is a form of self-love and devotion.", author: "Inner Focus" },
  { text: "Believe in the magic that rests within you.", author: "Fairy Spark" },
  { text: "With calm determination, mountains are moved.", author: "Gentle Strength" },
  { text: "Rest is not laziness; it is the soil from which focus grows.", author: "Peaceful Balance" },
  { text: "You are capable of doing hard things with grace.", author: "Calm Encouragement" },
  { text: "Let your light shine, one small spark at a time.", author: "Daily Radiance" }
];

const DAILY_AFFIRMATIONS = [
  "I am doing my best, and that is more than enough.",
  "I am focused, calm, and capable of understanding complex things.",
  "My mind is peaceful, my heart is light, and my focus is clear.",
  "I choose progress over perfection today.",
  "I give myself permission to learn, grow, and take breaks.",
  "I am the architect of my future; I build it with patience.",
  "Every effort I make brings me closer to my dreams.",
  "My concentration flows easily, and I absorb knowledge gracefully.",
  "I trust the timing of my life and the path of my studies.",
  "I radiate confidence, strength, and quiet determination."
];

const MASCOT_ADVICE = [
  "Remember to take a deep breath! Unclench your jaw and drop your shoulders. 🌸",
  "Focus on just the next ten minutes. You can do anything for ten minutes!",
  "Make sure you have a glass of water nearby. Hydrated brains learn faster! 💧",
  "If a topic feels too big, slice it up into tiny, bite-sized pieces.",
  "Celebrate your small wins! Every task checked off is a victory.",
  "Stuck on a problem? Try explaining it to me! Simplifying helps the mind. 🐇",
  "Learning is like growing a garden. It takes rain, sun, and time."
];

const MASCOT_CHEERS = [
  "You are doing incredibly well! I am so proud of your efforts! ✨",
  "Keep going, you superstar! Your future self will thank you.",
  "I believe in you! Even on days that feel slow, you are making progress.",
  "Sending you a sprinkle of magic and focus for your studies! 🌟",
  "You've got this! One step, one page, one task at a time.",
  "You are capable of wonderful things. Never forget that! 🌸",
  "No effort is wasted. You are building something beautiful."
];

// ================= CORE STATE MANAGEMENT =================
let state = {
  tasks: [],
  plans: [],
  streak: 0,
  lastCheckedDate: "",
  unlockedBadges: [],
  sessionsToday: 0,
  tasksCompletedToday: 0,
  lastActivityDate: "",
  theme: "light"
};

// Sync state with LocalStorage
function loadState() {
  const stored = localStorage.getItem("pawsitivee_state");
  if (stored) {
    try {
      state = JSON.parse(stored);
    } catch (e) {
      console.error("Failed to parse state, using defaults", e);
    }
  } else {
    // Populate some default plans to showcase the timetable
    const today = new Date().toISOString().split('T')[0];
    state.plans = [
      { id: "def-1", title: "Pawsitivee Space Setup 🌸", time: "09:00", date: today, subject: "art" },
      { id: "def-2", title: "Math Revision Exam Prep 📖", time: "14:00", date: today, subject: "exams" }
    ];
    state.tasks = [
      { id: "def-t1", text: "Create my planner agenda", priority: "Medium", completed: false },
      { id: "def-t2", text: "Complete one Pomodoro session", priority: "High", completed: false }
    ];
    saveState();
  }

  // Ensure fields exist
  if (!state.tasks) state.tasks = [];
  if (!state.plans) state.plans = [];
  if (state.streak === undefined) state.streak = 0;
  if (!state.unlockedBadges) state.unlockedBadges = [];
  if (state.sessionsToday === undefined) state.sessionsToday = 0;
  if (state.tasksCompletedToday === undefined) state.tasksCompletedToday = 0;
  
  // Daily reset checks
  const todayStr = new Date().toISOString().split('T')[0];
  if (state.lastActivityDate !== todayStr) {
    state.sessionsToday = 0;
    state.tasksCompletedToday = 0;
    state.lastActivityDate = todayStr;
    saveState();
  }

  // Set theme initial state
  document.documentElement.setAttribute("data-theme", state.theme || "light");
  const themeBtn = document.getElementById("theme-toggle");
  if (themeBtn) themeBtn.innerText = state.theme === "dark" ? "☀️" : "🌙";
}

function saveState() {
  localStorage.setItem("pawsitivee_state", JSON.stringify(state));
}

// ================= BACKGROUND CANVAS ENGINE =================
class AnimationCanvas {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    this.ctx = this.canvas.getContext("2d");
    this.waves = [];
    this.sparkles = [];
    this.butterflies = [];
    
    this.resize();
    window.addEventListener("resize", () => this.resize());
    
    this.initElements();
    this.animate();
  }
  
  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }
  
  initElements() {
    // Create soft waves
    this.waves = [
      {
        y: this.canvas.height * 0.85,
        length: 0.002,
        amplitude: 25,
        speed: 0.008,
        phase: 0,
        color: "rgba(230, 225, 245, 0.28)" // Soft Lavender wave
      },
      {
        y: this.canvas.height * 0.9,
        length: 0.0015,
        amplitude: 35,
        speed: 0.005,
        phase: Math.PI / 2,
        color: "rgba(253, 236, 239, 0.35)" // Soft Pink wave
      },
      {
        y: this.canvas.height * 0.88,
        length: 0.0025,
        amplitude: 18,
        speed: 0.012,
        phase: Math.PI,
        color: "rgba(250, 245, 237, 0.3)" // Soft Cream wave
      }
    ];
    
    // Create sparkles
    for (let i = 0; i < 25; i++) {
      this.sparkles.push(this.createSparkle(true));
    }
    
    // Create butterflies
    const colors = [
      { c1: "rgba(180, 160, 230, 0.65)", c2: "rgba(240, 210, 230, 0.45)" }, // Lavender/Pink
      { c1: "rgba(250, 180, 195, 0.65)", c2: "rgba(255, 230, 200, 0.45)" }, // Pink/Peach
      { c1: "rgba(235, 210, 160, 0.65)", c2: "rgba(200, 235, 220, 0.45)" }  // Gold/Mint
    ];
    for (let i = 0; i < 3; i++) {
      const col = colors[i % colors.length];
      this.butterflies.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height * 0.8 + 100,
        targetX: Math.random() * this.canvas.width,
        targetY: Math.random() * this.canvas.height * 0.8 + 100,
        size: Math.random() * 8 + 10,
        speed: Math.random() * 0.4 + 0.35,
        color1: col.c1,
        color2: col.c2,
        flapTimer: Math.random() * Math.PI * 2,
        flapSpeed: Math.random() * 0.12 + 0.14,
        angle: 0
      });
    }
  }
  
  createSparkle(randomY = false) {
    return {
      x: Math.random() * this.canvas.width,
      y: randomY ? Math.random() * this.canvas.height : this.canvas.height + 20,
      size: Math.random() * 3 + 2,
      speedX: (Math.random() - 0.5) * 0.3,
      speedY: -(Math.random() * 0.6 + 0.4),
      alpha: 0,
      maxAlpha: Math.random() * 0.65 + 0.25,
      fadeInSpeed: Math.random() * 0.02 + 0.01,
      decay: Math.random() * 0.004 + 0.002,
      rotation: Math.random() * Math.PI
    };
  }
  
  drawSparkle(sp) {
    this.ctx.save();
    this.ctx.translate(sp.x, sp.y);
    this.ctx.rotate(sp.rotation);
    this.ctx.fillStyle = `rgba(207, 171, 43, ${sp.alpha})`; // Elegant Gold color
    
    // Draw 4-point star/diamond
    this.ctx.beginPath();
    this.ctx.moveTo(0, -sp.size * 2);
    this.ctx.lineTo(sp.size * 0.6, -sp.size * 0.6);
    this.ctx.lineTo(sp.size * 2, 0);
    this.ctx.lineTo(sp.size * 0.6, sp.size * 0.6);
    this.ctx.lineTo(0, sp.size * 2);
    this.ctx.lineTo(-sp.size * 0.6, sp.size * 0.6);
    this.ctx.lineTo(-sp.size * 2, 0);
    this.ctx.lineTo(-sp.size * 0.6, -sp.size * 0.6);
    this.ctx.closePath();
    this.ctx.fill();
    this.ctx.restore();
  }
  
  drawButterfly(bf) {
    this.ctx.save();
    this.ctx.translate(bf.x, bf.y);
    this.ctx.rotate(bf.angle);
    
    const flap = Math.abs(Math.sin(bf.flapTimer));
    const size = bf.size;
    
    // Left wings
    this.ctx.fillStyle = bf.color1;
    this.ctx.beginPath();
    // Upper wing
    this.ctx.ellipse(-size * flap * 0.5, -size * 0.35, size * flap * 0.6, size * 0.45, -0.2, 0, Math.PI * 2);
    this.ctx.fill();
    // Lower wing
    this.ctx.fillStyle = bf.color2;
    this.ctx.beginPath();
    this.ctx.ellipse(-size * flap * 0.4, size * 0.2, size * flap * 0.45, size * 0.3, 0.2, 0, Math.PI * 2);
    this.ctx.fill();
    
    // Right wings
    this.ctx.fillStyle = bf.color1;
    this.ctx.beginPath();
    // Upper wing
    this.ctx.ellipse(size * flap * 0.5, -size * 0.35, size * flap * 0.6, size * 0.45, 0.2, 0, Math.PI * 2);
    this.ctx.fill();
    // Lower wing
    this.ctx.fillStyle = bf.color2;
    this.ctx.beginPath();
    this.ctx.ellipse(size * flap * 0.4, size * 0.2, size * flap * 0.45, size * 0.3, -0.2, 0, Math.PI * 2);
    this.ctx.fill();
    
    // Body
    this.ctx.fillStyle = "rgba(61, 47, 90, 0.55)";
    this.ctx.beginPath();
    this.ctx.ellipse(0, 0, size * 0.08, size * 0.5, 0, 0, Math.PI * 2);
    this.ctx.fill();
    
    this.ctx.restore();
  }
  
  animate() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    
    // Update and draw sparkles
    for (let i = 0; i < this.sparkles.length; i++) {
      let sp = this.sparkles[i];
      sp.x += sp.speedX;
      sp.y += sp.speedY;
      sp.rotation += 0.01;
      
      if (sp.alpha < sp.maxAlpha && sp.decay > 0) {
        sp.alpha += sp.fadeInSpeed;
      } else {
        sp.alpha -= sp.decay;
      }
      
      if (sp.alpha <= 0 || sp.y < -10 || sp.x < -10 || sp.x > this.canvas.width + 10) {
        this.sparkles[i] = this.createSparkle(false);
      } else {
        this.drawSparkle(sp);
      }
    }
    
    // Update and draw waves at the bottom (slow, graceful moving)
    this.waves.forEach(wave => {
      wave.phase += wave.speed;
      
      this.ctx.beginPath();
      this.ctx.moveTo(0, this.canvas.height);
      
      for (let x = 0; x < this.canvas.width; x++) {
        let y = wave.y + Math.sin(x * wave.length + wave.phase) * wave.amplitude;
        this.ctx.lineTo(x, y);
      }
      
      this.ctx.lineTo(this.canvas.width, this.canvas.height);
      this.ctx.fillStyle = wave.color;
      this.ctx.fill();
    });
    
    // Update and draw butterflies
    this.butterflies.forEach(bf => {
      bf.flapTimer += bf.flapSpeed;
      
      // Fly towards target
      let dx = bf.targetX - bf.x;
      let dy = bf.targetY - bf.y;
      let dist = Math.sqrt(dx * dx + dy * dy);
      
      if (dist < 15) {
        bf.targetX = Math.random() * this.canvas.width;
        bf.targetY = Math.random() * this.canvas.height * 0.8 + 100;
      } else {
        bf.angle = Math.atan2(dy, dx) + Math.PI / 2;
        bf.x += (dx / dist) * bf.speed;
        bf.y += (dy / dist) * bf.speed;
      }
      
      this.drawButterfly(bf);
    });
    
    requestAnimationFrame(() => this.animate());
  }
}

// ================= CONFETTI CELEBRATION ENGINE =================
class ConfettiEngine {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    this.ctx = this.canvas.getContext("2d");
    this.particles = [];
    this.active = false;
    
    this.resize();
    window.addEventListener("resize", () => this.resize());
  }
  
  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }
  
  burst() {
    this.particles = [];
    this.active = true;
    const colors = [
      "#cfab2b", // Gold
      "#b19ae6", // Lavender
      "#f095ad", // Pink
      "#e8c1ff", // Soft Purple
      "#faf5ed"  // Cream
    ];
    
    // Spawn 120 particles
    for (let i = 0; i < 120; i++) {
      this.particles.push({
        x: window.innerWidth / 2,
        y: window.innerHeight * 0.45,
        radius: Math.random() * 5 + 3,
        color: colors[Math.floor(Math.random() * colors.length)],
        vx: (Math.random() - 0.5) * 12,
        vy: (Math.random() - 0.6) * 15,
        gravity: 0.28,
        alpha: 1,
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 10
      });
    }
    
    this.animate();
  }
  
  animate() {
    if (!this.active) return;
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    
    let activeParticles = false;
    
    this.particles.forEach(p => {
      p.vy += p.gravity;
      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.rotationSpeed;
      
      if (p.vy > 0) {
        p.alpha -= 0.015;
      }
      
      if (p.alpha > 0 && p.y < this.canvas.height) {
        activeParticles = true;
        this.ctx.save();
        this.ctx.translate(p.x, p.y);
        this.ctx.rotate((p.rotation * Math.PI) / 180);
        this.ctx.fillStyle = p.color;
        this.ctx.globalAlpha = p.alpha;
        
        // Draw squares or circles
        if (Math.random() > 0.5) {
          this.ctx.fillRect(-p.radius, -p.radius, p.radius * 2, p.radius * 2);
        } else {
          this.ctx.beginPath();
          this.ctx.arc(0, 0, p.radius, 0, Math.PI * 2);
          this.ctx.fill();
        }
        this.ctx.restore();
      }
    });
    
    if (activeParticles) {
      requestAnimationFrame(() => this.animate());
    } else {
      this.active = false;
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }
  }
}

// ================= WEB AUDIO API SOUNDSCAPE SYNTHESIZER =================
class CalmAudioSynth {
  constructor() {
    this.ctx = null;
    
    // Audio Nodes
    this.masterGain = null;
    this.padOscs = [];
    this.padGain = null;
    
    this.rainGain = null;
    this.rainSource = null;
    
    this.bellGain = null;
    this.spaceGain = null;
    this.spaceOsc1 = null;
    this.spaceOsc2 = null;
    
    this.isPlaying = false;
    this.chimeTimer = null;
    this.chordTimer = null;
    
    this.activeLayers = {
      music: false,
      rain: false,
      bells: false,
      space: false
    };
    
    this.chords = [
      [130.81, 164.81, 196.00, 246.94], // C major 7 (C3, E3, G3, B3)
      [174.61, 220.00, 261.63, 329.63], // F major 7 (F3, A3, C4, E4)
      [110.00, 146.83, 196.00, 220.00], // A minor 7 (A2, D3, G3, A3)
      [196.00, 246.94, 293.66, 392.00]  // G dominant 7 (G3, B3, D4, G4)
    ];
    this.currentChordIndex = 0;
  }
  
  initContext() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
      
      // Master Gain
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.5, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
      
      // Sub-gains
      this.padGain = this.ctx.createGain();
      this.padGain.gain.setValueAtTime(0, this.ctx.currentTime);
      this.padGain.connect(this.masterGain);
      
      this.rainGain = this.ctx.createGain();
      this.rainGain.gain.setValueAtTime(0, this.ctx.currentTime);
      this.rainGain.connect(this.masterGain);
      
      this.bellGain = this.ctx.createGain();
      this.bellGain.gain.setValueAtTime(0.18, this.ctx.currentTime);
      this.bellGain.connect(this.masterGain);
      
      this.spaceGain = this.ctx.createGain();
      this.spaceGain.gain.setValueAtTime(0, this.ctx.currentTime);
      this.spaceGain.connect(this.masterGain);
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  }
  
  // Synthesize relaxing major-seventh pads
  playChordPad() {
    if (!this.isPlaying || !this.activeLayers.music) return;
    
    const now = this.ctx.currentTime;
    const chord = this.chords[this.currentChordIndex];
    this.currentChordIndex = (this.currentChordIndex + 1) % this.chords.length;
    
    // Stop previous oscillators slowly
    this.padOscs.forEach(osc => {
      try {
        osc.stop(now + 1.2);
      } catch (e) {}
    });
    this.padOscs = [];
    
    // Soft fade in pad gain
    this.padGain.gain.cancelScheduledValues(now);
    this.padGain.gain.setValueAtTime(0.08, now);
    
    // Create oscillators for chord frequencies
    chord.forEach(freq => {
      const osc = this.ctx.createOscillator();
      // Triangle waves have a lovely, soft, flutey tone
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, now);
      
      // Slight pitch wobble for chorus/liveness
      const detuneAmount = (Math.random() - 0.5) * 8;
      osc.detune.setValueAtTime(detuneAmount, now);
      
      // Connect through filter to take off high harshness
      const filter = this.ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(500, now);
      
      osc.connect(filter).connect(this.padGain);
      osc.start(now);
      this.padOscs.push(osc);
    });
    
    // Schedule next chord change in 7 seconds
    this.chordTimer = setTimeout(() => this.playChordPad(), 7000);
  }
  
  // Random glittering bells logic
  triggerTwinklingBell() {
    if (!this.isPlaying || !this.activeLayers.bells) return;
    
    const now = this.ctx.currentTime;
    
    // Random high pentatonic frequency (C major pentatonic scales)
    const baseFreqs = [523.25, 587.33, 659.25, 783.99, 880.00, 1046.50, 1174.66, 1318.51];
    const freq = baseFreqs[Math.floor(Math.random() * baseFreqs.length)];
    
    const osc = this.ctx.createOscillator();
    const oscGain = this.ctx.createGain();
    
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);
    
    // Quick attack, long slow decay
    oscGain.gain.setValueAtTime(0, now);
    oscGain.gain.linearRampToValueAtTime(0.14, now + 0.05);
    oscGain.gain.exponentialRampToValueAtTime(0.0001, now + 3.0);
    
    // Connect to bell gain
    osc.connect(oscGain).connect(this.bellGain);
    osc.start(now);
    osc.stop(now + 3.2);
    
    // Schedule next random bell chime in 3 to 7 seconds
    this.chimeTimer = setTimeout(() => this.triggerTwinklingBell(), Math.random() * 4000 + 3000);
  }
  
  // Synthesize rain using lowpass filtered white noise
  toggleRain(isActive) {
    this.initContext();
    this.activeLayers.rain = isActive;
    
    if (isActive && this.isPlaying) {
      if (this.rainSource) return;
      
      const bufferSize = 2 * this.ctx.sampleRate;
      const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        output[i] = Math.random() * 2 - 1;
      }
      
      this.rainSource = this.ctx.createBufferSource();
      this.rainSource.buffer = noiseBuffer;
      this.rainSource.loop = true;
      
      const filter = this.ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(320, this.ctx.currentTime); // Low muffled rain
      
      this.rainSource.connect(filter).connect(this.rainGain);
      this.rainGain.gain.setValueAtTime(0.32, this.ctx.currentTime);
      this.rainSource.start();
    } else {
      if (this.rainSource) {
        try {
          this.rainSource.stop();
        } catch (e) {}
        this.rainSource.disconnect();
        this.rainSource = null;
      }
    }
  }
  
  // Cosmic beat / concentration binaural wave (binaural alpha beats)
  toggleSpace(isActive) {
    this.initContext();
    this.activeLayers.space = isActive;
    
    if (isActive && this.isPlaying) {
      if (this.spaceOsc1) return;
      
      this.spaceGain.gain.setValueAtTime(0.14, this.ctx.currentTime);
      
      // 140Hz Left, 148Hz Right => 8Hz Alpha beat (highly conducive to focus and calm)
      this.spaceOsc1 = this.ctx.createOscillator();
      this.spaceOsc1.type = "sine";
      this.spaceOsc1.frequency.setValueAtTime(140, this.ctx.currentTime);
      
      this.spaceOsc2 = this.ctx.createOscillator();
      this.spaceOsc2.type = "sine";
      this.spaceOsc2.frequency.setValueAtTime(148, this.ctx.currentTime);
      
      const pan1 = this.ctx.createStereoPanner ? this.ctx.createStereoPanner() : null;
      const pan2 = this.ctx.createStereoPanner ? this.ctx.createStereoPanner() : null;
      
      if (pan1 && pan2) {
        pan1.pan.setValueAtTime(-1, this.ctx.currentTime);
        pan2.pan.setValueAtTime(1, this.ctx.currentTime);
        this.spaceOsc1.connect(pan1).connect(this.spaceGain);
        this.spaceOsc2.connect(pan2).connect(this.spaceGain);
      } else {
        this.spaceOsc1.connect(this.spaceGain);
        this.spaceOsc2.connect(this.spaceGain);
      }
      
      this.spaceOsc1.start();
      this.spaceOsc2.start();
    } else {
      if (this.spaceOsc1) {
        try {
          this.spaceOsc1.stop();
          this.spaceOsc2.stop();
        } catch (e) {}
        this.spaceOsc1.disconnect();
        this.spaceOsc2.disconnect();
        this.spaceOsc1 = null;
        this.spaceOsc2 = null;
      }
    }
  }
  
  togglePlay(playState) {
    this.initContext();
    this.isPlaying = playState;
    
    if (this.isPlaying) {
      this.activeLayers.music = true;
      this.activeLayers.bells = true;
      
      // Soft fade in pad gain
      this.padGain.gain.setValueAtTime(0.08, this.ctx.currentTime);
      
      this.playChordPad();
      this.triggerTwinklingBell();
      
      // Update rain & space to match if toggled on
      this.toggleRain(this.activeLayers.rain);
      this.toggleSpace(this.activeLayers.space);
    } else {
      // Clear timers
      clearTimeout(this.chimeTimer);
      clearTimeout(this.chordTimer);
      
      // Fade out and stop pad oscs
      this.padOscs.forEach(osc => {
        try {
          osc.stop();
        } catch (e) {}
      });
      this.padOscs = [];
      this.padGain.gain.setValueAtTime(0, this.ctx.currentTime);
      
      // Stop rain and space oscillators
      this.toggleRain(false);
      this.toggleSpace(false);
      // Restore flags for panel UI state matching
      this.activeLayers.rain = document.getElementById("toggle-ambient-rain").classList.contains("active");
      this.activeLayers.space = document.getElementById("toggle-ambient-space").classList.contains("active");
    }
  }
  
  setVolume(pct) {
    if (!this.ctx) return;
    this.masterGain.gain.setValueAtTime(pct / 100, this.ctx.currentTime);
  }
  
  // Synthesize task achievement sound chimes (nice ascending bell arpeggio)
  playChimeSuccess() {
    this.initContext();
    const now = this.ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
    
    notes.forEach((freq, i) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const t = now + i * 0.08;
      
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, t);
      
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.08, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.35);
      
      osc.connect(gain).connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 0.4);
    });
  }
}

const sanctuarySynth = new CalmAudioSynth();

// ================= FLOATING MUSIC PLAYER UI CONTROL =================
function initMusicPlayer() {
  const bubble = document.getElementById("music-player-bubble");
  const player = document.getElementById("floating-music-player");
  const panelClose = document.getElementById("music-panel-close");
  
  const playBtn = document.getElementById("btn-audio-play-pause");
  const volSlider = document.getElementById("audio-volume");
  const trackName = document.getElementById("current-track-name");
  const musicIndicator = document.getElementById("music-indicator");
  
  const toggleRain = document.getElementById("toggle-ambient-rain");
  const toggleBells = document.getElementById("toggle-ambient-bells");
  const toggleSpace = document.getElementById("toggle-ambient-space");
  
  // Expand/collapse panel
  bubble.addEventListener("click", () => {
    player.classList.toggle("expanded");
  });
  
  panelClose.addEventListener("click", (e) => {
    e.stopPropagation();
    player.classList.remove("expanded");
  });
  
  // Close player when clicking outside
  document.addEventListener("click", (e) => {
    if (!player.contains(e.target) && player.classList.contains("expanded")) {
      player.classList.remove("expanded");
    }
  });
  
  // Play/Pause synthesizer
  playBtn.addEventListener("click", () => {
    if (sanctuarySynth.isPlaying) {
      sanctuarySynth.togglePlay(false);
      playBtn.innerText = "▶ Play";
      trackName.innerText = "Synthesizer Paused";
      musicIndicator.classList.add("hidden");
    } else {
      sanctuarySynth.togglePlay(true);
      playBtn.innerText = "⏸ Pause";
      trackName.innerText = "Melodious Chords & Pad loops 🌸";
      musicIndicator.classList.remove("hidden");
    }
  });
  
  // Volume slider
  volSlider.addEventListener("input", (e) => {
    sanctuarySynth.setVolume(e.target.value);
  });
  
  // Ambient toggles
  toggleRain.addEventListener("click", () => {
    const isActive = toggleRain.classList.toggle("active");
    toggleRain.innerText = isActive ? "ON" : "OFF";
    sanctuarySynth.toggleRain(isActive);
  });
  
  toggleBells.addEventListener("click", () => {
    const isActive = toggleBells.classList.toggle("active");
    toggleBells.innerText = isActive ? "ON" : "OFF";
    sanctuarySynth.activeLayers.bells = isActive;
    if (isActive && sanctuarySynth.isPlaying && !sanctuarySynth.chimeTimer) {
      sanctuarySynth.triggerTwinklingBell();
    }
  });
  
  toggleSpace.addEventListener("click", () => {
    const isActive = toggleSpace.classList.toggle("active");
    toggleSpace.innerText = isActive ? "ON" : "OFF";
    sanctuarySynth.toggleSpace(isActive);
  });
  
  // Prev/Next chord shuffle triggers
  document.getElementById("btn-audio-prev").addEventListener("click", () => {
    if (sanctuarySynth.isPlaying) {
      sanctuarySynth.currentChordIndex = (sanctuarySynth.currentChordIndex - 1 + sanctuarySynth.chords.length) % sanctuarySynth.chords.length;
      sanctuarySynth.playChordPad();
    }
  });
  document.getElementById("btn-audio-next").addEventListener("click", () => {
    if (sanctuarySynth.isPlaying) {
      sanctuarySynth.playChordPad();
    }
  });
}

// ================= PAGE NAVIGATION & TRANSITIONS =================
function initNavigation() {
  const focusBtn = document.getElementById("tab-focus-btn");
  const motivationBtn = document.getElementById("tab-motivation-btn");
  const motivationOverlay = document.getElementById("page-motivation-overlay");
  const closeMotivation = document.getElementById("motivation-close");
  
  motivationBtn.addEventListener("click", () => {
    motivationOverlay.classList.add("active");
    triggerSparklesBurst();
    speakMascot("Welcome to Pawsitivee! What can I help you with today? 💖");
  });
  
  closeMotivation.addEventListener("click", () => {
    motivationOverlay.classList.remove("active");
  });
  
  // Setup mascot trigger buttons inside motivation page
  const talkBtn = document.getElementById("mascot-talk-btn");
  const jokeBtn = document.getElementById("mascot-joke-btn");
  const breatheBtn = document.getElementById("mascot-breathe-btn");
  
  talkBtn.addEventListener("click", () => {
    const advice = MASCOT_ADVICE[Math.floor(Math.random() * MASCOT_ADVICE.length)];
    speakMascot(advice);
  });
  
  jokeBtn.addEventListener("click", () => {
    const cheer = MASCOT_CHEERS[Math.floor(Math.random() * MASCOT_CHEERS.length)];
    speakMascot(cheer);
    triggerSparklesBurst();
  });
  
  breatheBtn.addEventListener("click", () => {
    startBreatheSync();
  });
}

function triggerSparklesBurst() {
  // Triggers minor canvas sparkles
  for (let i = 0; i < 15; i++) {
    window.bgCanvas.sparkles.push(window.bgCanvas.createSparkle(true));
  }
}

// ================= MASCOT COMPANION ENGINE =================
let breatheInterval = null;
function speakMascot(text) {
  const mascotText = document.getElementById("mascot-speech-text");
  const speechBubble = document.querySelector(".mascot-speech-bubble");
  
  // Apply visual speak animation
  speechBubble.animate([
    { transform: "scale(0.96) translateY(3px)", opacity: 0.8 },
    { transform: "scale(1) translateY(0)", opacity: 1 }
  ], { duration: 300, easing: "ease-out" });
  
  mascotText.innerText = text;
}

// Mascot 4-7-8 Breathing Guide Integration
function startBreatheSync() {
  if (breatheInterval) clearInterval(breatheInterval);
  
  const mascotText = document.getElementById("mascot-speech-text");
  const bunnyLeftEye = document.getElementById("bunny-eye-l");
  const bunnyRightEye = document.getElementById("bunny-eye-r");
  
  let step = 0; // 0 = Inhale, 1 = Hold, 2 = Exhale
  let counter = 0;
  
  // Set happy eyes
  bunnyLeftEye.setAttribute("d", "M 39 46 C 42 42, 45 42, 48 46");
  bunnyRightEye.setAttribute("d", "M 52 46 C 55 42, 58 42, 61 46");
  
  function updateBreath() {
    if (step === 0) { // Inhale for 4
      mascotText.innerHTML = `🌿 Breathe In... <b style="color:var(--color-pink-dark); font-size:1.2rem;">${4 - counter}</b>`;
      counter++;
      if (counter >= 4) {
        step = 1;
        counter = 0;
      }
    } else if (step === 1) { // Hold for 7
      mascotText.innerHTML = `🧘 Hold Breath... <b style="color:var(--color-gold-hover); font-size:1.2rem;">${7 - counter}</b>`;
      counter++;
      if (counter >= 7) {
        step = 2;
        counter = 0;
      }
    } else if (step === 2) { // Exhale for 8
      mascotText.innerHTML = `💨 Breathe Out... <b style="color:var(--color-lavender-dark); font-size:1.2rem;">${8 - counter}</b>`;
      counter++;
      if (counter >= 8) {
        step = 0;
        counter = 0;
      }
    }
  }
  
  updateBreath();
  breatheInterval = setInterval(() => {
    updateBreath();
    // Allow cancellation of breathe session by click on other mascot button
    if (!document.getElementById("page-motivation-overlay").classList.contains("active")) {
      clearInterval(breatheInterval);
      restoreMascotEyes();
    }
  }, 1000);
  
  // Add stop button helper
  const cancelBtn = document.createElement("button");
  cancelBtn.innerText = "✕ Stop Guide";
  cancelBtn.className = "mascot-btn";
  cancelBtn.style.marginTop = "8px";
  cancelBtn.onclick = () => {
    clearInterval(breatheInterval);
    speakMascot("I hope that made you feel a little lighter! 🌸");
    restoreMascotEyes();
  };
  mascotText.appendChild(document.createElement("br"));
  mascotText.appendChild(cancelBtn);
}

function restoreMascotEyes() {
  const bunnyLeftEye = document.getElementById("bunny-eye-l");
  const bunnyRightEye = document.getElementById("bunny-eye-r");
  bunnyLeftEye.setAttribute("d", "M 41 45 Q 44 48, 47 45");
  bunnyRightEye.setAttribute("d", "M 53 45 Q 56 48, 59 45");
}

// Mascot eye blink tick
function startMascotBlinks() {
  const lEye = document.getElementById("bunny-eye-l");
  const rEye = document.getElementById("bunny-eye-r");
  
  setInterval(() => {
    // If not breathing, blink eyes
    if (!breatheInterval) {
      lEye.setAttribute("d", "M 41 46 L 47 46"); // Flat blink lines
      rEye.setAttribute("d", "M 53 46 L 59 46");
      
      setTimeout(() => {
        lEye.setAttribute("d", "M 41 45 Q 44 48, 47 45");
        rEye.setAttribute("d", "M 53 45 Q 56 48, 59 45");
      }, 180);
    }
  }, Math.random() * 5000 + 4000);
}

// Click mascot avatar
document.getElementById("mascot-avatar").addEventListener("click", () => {
  if (breatheInterval) {
    clearInterval(breatheInterval);
    restoreMascotEyes();
  }
  const greetings = [
    "You are doing amazingly well today! 🌸",
    "Staring at the screen too long? Look at something green for a moment!",
    "I'm here for you! Let's do some study magic together.",
    "Did you complete your quests yet? Checked items make me happy! 🐇",
    "Keep growing, keep shining!"
  ];
  speakMascot(greetings[Math.floor(Math.random() * greetings.length)]);
  triggerSparklesBurst();
});

// ================= STREAK SYSTEM =================
function updateStreak() {
  const counterVal = document.getElementById("streak-counter-val");
  const descMsg = document.getElementById("streak-desc-msg");
  
  const todayStr = new Date().toISOString().split('T')[0];
  
  if (state.lastCheckedDate) {
    const todayDateObj = new Date(todayStr + "T00:00:00");
    const lastCheckedObj = new Date(state.lastCheckedDate + "T00:00:00");
    const diffTime = Math.abs(todayDateObj - lastCheckedObj);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) {
      // Login consecutive day!
      state.streak += 1;
      state.lastCheckedDate = todayStr;
      saveState();
    } else if (diffDays > 1) {
      // Streak broken
      state.streak = 1;
      state.lastCheckedDate = todayStr;
      saveState();
    }
  } else {
    // First time check-in
    state.streak = 1;
    state.lastCheckedDate = todayStr;
    saveState();
  }
  
  counterVal.innerText = state.streak;
  
  if (state.streak >= 3) {
    descMsg.innerText = "Consistency Queen! You have maintained a 3+ day streak. The flowers in Pawsitivee are in full bloom! 🌸";
  } else {
    descMsg.innerText = "Check in tomorrow to build your streak and unlock beautiful garden achievements!";
  }
  
  checkBadges();
}

// ================= ACHIEVEMENT BADGES ENGINE =================
function checkBadges() {
  let newlyUnlocked = [];
  
  // 1. First Step: completed 1 task
  const hasFinishedATask = state.tasks.some(t => t.completed);
  if (hasFinishedATask && !state.unlockedBadges.includes("badge-first-step")) {
    state.unlockedBadges.push("badge-first-step");
    newlyUnlocked.push("First Step 🌱");
  }
  
  // 2. Focus Apprentice: finished 1 study session
  if (state.sessionsToday >= 1 && !state.unlockedBadges.includes("badge-focus-apprentice")) {
    state.unlockedBadges.push("badge-focus-apprentice");
    newlyUnlocked.push("Focus Apprentice ⏳");
  }
  
  // 3. Consistency Queen (streak warrior): streak >= 3
  if (state.streak >= 3 && !state.unlockedBadges.includes("badge-streak-warrior")) {
    state.unlockedBadges.push("badge-streak-warrior");
    newlyUnlocked.push("Consistency Queen 🔥");
  }
  
  // 4. Planner Princess: book 3 plans in calendar
  if (state.plans.length >= 3 && !state.unlockedBadges.includes("badge-planner-princess")) {
    state.unlockedBadges.push("badge-planner-princess");
    newlyUnlocked.push("Planner Princess 🎀");
  }
  
  // 5. Quest Master: complete 5 tasks in a single day
  if (state.tasksCompletedToday >= 5 && !state.unlockedBadges.includes("badge-quest-master")) {
    state.unlockedBadges.push("badge-quest-master");
    newlyUnlocked.push("Quest Master 👑");
  }
  
  // 6. Zen Master: finish 4 focus sessions today
  if (state.sessionsToday >= 4 && !state.unlockedBadges.includes("badge-super-focused")) {
    state.unlockedBadges.push("badge-super-focused");
    newlyUnlocked.push("Zen Master 🧘");
  }
  
  if (newlyUnlocked.length > 0) {
    saveState();
    triggerSparklesBurst();
    speakMascot(`Oh my! You just unlocked new achievements: ${newlyUnlocked.join(", ")}! You are awesome! 👑💖`);
  }
  
  // Draw unlocked badges in UI
  state.unlockedBadges.forEach(badgeId => {
    const card = document.getElementById(badgeId);
    if (card) card.classList.add("unlocked");
  });
}

// ================= DAILY QUOTES ENGINE =================
function initQuotes() {
  const textEl = document.getElementById("quote-text");
  const authorEl = document.getElementById("quote-author");
  const btn = document.getElementById("refresh-quote-btn");
  
  function drawQuote() {
    const q = INSPIRATIONAL_QUOTES[Math.floor(Math.random() * INSPIRATIONAL_QUOTES.length)];
    textEl.style.opacity = 0;
    authorEl.style.opacity = 0;
    
    setTimeout(() => {
      textEl.innerText = `"${q.text}"`;
      authorEl.innerText = `— ${q.author}`;
      textEl.style.opacity = 1;
      authorEl.style.opacity = 1;
    }, 200);
  }
  
  btn.addEventListener("click", () => {
    drawQuote();
    triggerSparklesBurst();
  });
  
  // Draw initial
  drawQuote();
}

// Affirmation Drawer inside motivation popup
document.getElementById("refresh-affirmation").addEventListener("click", () => {
  const affText = document.getElementById("affirmation-text");
  const list = DAILY_AFFIRMATIONS;
  const item = list[Math.floor(Math.random() * list.length)];
  
  affText.animate([
    { opacity: 0.3, transform: "scale(0.98)" },
    { opacity: 1, transform: "scale(1)" }
  ], { duration: 300 });
  
  affText.innerText = `"${item}"`;
  triggerSparklesBurst();
});

// ================= TO-DO TASK SYSTEM =================
function renderTasks() {
  const listEl = document.getElementById("todo-list");
  const progressPercent = document.getElementById("todo-progress-percent");
  const progressBar = document.getElementById("todo-progress-bar");
  
  listEl.innerHTML = "";
  
  if (state.tasks.length === 0) {
    listEl.innerHTML = `
      <div class="todo-placeholder-box">
        No active tasks. Write a task above to begin your journey! ✨
      </div>`;
    progressPercent.innerText = "0%";
    progressBar.style.width = "0%";
    return;
  }
  
  // Sort tasks: Incomplete first, then by priority (High -> Medium -> Low)
  const priorityWeight = { High: 3, Medium: 2, Low: 1 };
  const sortedTasks = [...state.tasks].sort((a, b) => {
    if (a.completed !== b.completed) {
      return a.completed ? 1 : -1;
    }
    return priorityWeight[b.priority] - priorityWeight[a.priority];
  });
  
  let completedCount = 0;
  
  sortedTasks.forEach(task => {
    if (task.completed) completedCount++;
    
    const card = document.createElement("div");
    card.className = `todo-item-card ${task.completed ? "completed-card" : ""}`;
    
    // Set variable color border left
    let priColor = "var(--priority-low)";
    if (task.priority === "High") priColor = "var(--priority-high)";
    else if (task.priority === "Medium") priColor = "var(--priority-medium)";
    card.style.setProperty("--priority-color", priColor);
    
    card.innerHTML = `
      <div class="todo-item-left">
        <div class="todo-checkbox ${task.completed ? "completed" : ""}" onclick="toggleTaskCompletion('${task.id}')"></div>
        <div class="todo-item-content">
          <span class="todo-item-title">${task.text}</span>
          <div class="todo-item-tags">
            <span class="todo-badge badge-${task.priority.toLowerCase()}">${task.priority} Priority</span>
          </div>
        </div>
      </div>
      <div class="todo-actions">
        <button class="todo-btn btn-delete" onclick="deleteTask('${task.id}')" title="Delete Task">🗑️</button>
      </div>
    `;
    listEl.appendChild(card);
  });
  
  // Calculate completion percentage
  const pct = Math.round((completedCount / state.tasks.length) * 100);
  progressPercent.innerText = `${pct}%`;
  progressBar.style.width = `${pct}%`;
  
  // Check badges for completed tasks
  checkBadges();
}

// Add task
document.getElementById("todo-add-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const inputEl = document.getElementById("todo-input");
  const priEl = document.getElementById("todo-priority");
  
  const text = inputEl.value.trim();
  const priority = priEl.value;
  
  if (!text) return;
  
  const newTask = {
    id: "task-" + Date.now(),
    text,
    priority,
    completed: false
  };
  
  state.tasks.push(newTask);
  saveState();
  renderTasks();
  
  inputEl.value = "";
  speakMascot("New quest summond! Let's do our best! 🌸");
});

window.toggleTaskCompletion = function(id) {
  const idx = state.tasks.findIndex(t => t.id === id);
  if (idx > -1) {
    const wasCompleted = state.tasks[idx].completed;
    state.tasks[idx].completed = !wasCompleted;
    
    if (state.tasks[idx].completed) {
      state.tasksCompletedToday += 1;
      sanctuarySynth.playChimeSuccess();
      triggerSparklesBurst();
      speakMascot("Wonderful! Task completed! Keep that momentum going. ✨");
      
      // Check if ALL tasks in list are now completed
      const allDone = state.tasks.every(t => t.completed);
      if (allDone && state.tasks.length > 0) {
        speakMascot("Magical celebration! All Pawsitivee quests completed! You are incredible! 🌸👑");
        window.confetti.burst();
      }
    }
    
    saveState();
    renderTasks();
  }
};

window.deleteTask = function(id) {
  state.tasks = state.tasks.filter(t => t.id !== id);
  saveState();
  renderTasks();
};

// ================= STUDY TIMERS SECTION =================
let timerRemaining = 1500; // default 25m
let timerDuration = 1500;
let timerInterval = null;
let isTimerRunning = false;
let currentTimerMode = "focus"; // focus, short-break, long-break

const progressRingBar = document.getElementById("progress-ring-bar");
const startBtn = document.getElementById("timer-start-btn");
const resetBtn = document.getElementById("timer-reset-btn");
const timeClock = document.getElementById("timer-clock");
const timerStateLbl = document.getElementById("timer-state-lbl");

const radius = 150;
const circumference = 2 * Math.PI * radius;
progressRingBar.style.strokeDasharray = circumference;

function updateClock() {
  const hrs = Math.floor(timerRemaining / 3600);
  const mins = Math.floor((timerRemaining % 3600) / 60);
  const secs = timerRemaining % 60;
  
  let timeStr = "";
  if (hrs > 0) {
    timeStr = `${hrs}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  } else {
    timeStr = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }
  
  timeClock.innerText = timeStr;
  
  // Set tab document title
  document.title = `(${timeStr}) Pawsitivee`;
  
  // SVG progress offset calculation
  const offset = circumference - (timerRemaining / timerDuration) * circumference;
  progressRingBar.style.strokeDashoffset = offset;
}

function startTimer() {
  if (isTimerRunning) return;
  isTimerRunning = true;
  startBtn.innerText = "⏸ Pause Timer";
  
  timerInterval = setInterval(() => {
    timerRemaining -= 1;
    updateClock();
    
    if (timerRemaining <= 0) {
      clearInterval(timerInterval);
      timerInterval = null;
      isTimerRunning = false;
      handleTimerFinish();
    }
  }, 1000);
  
  speakMascot("Study flow initiated. Let's block out distractions. You are safe here. 🐇");
}

function pauseTimer() {
  if (!isTimerRunning) return;
  isTimerRunning = false;
  clearInterval(timerInterval);
  timerInterval = null;
  startBtn.innerText = "▶ Resume Timer";
  speakMascot("Flow paused. Take a deep breath before jumping back in! 🌸");
}

function resetTimer() {
  pauseTimer();
  timerRemaining = timerDuration;
  updateClock();
  startBtn.innerText = "▶ Start Session";
}

function handleTimerFinish() {
  // Session finished chime alarm
  sanctuarySynth.playChimeSuccess();
  window.confetti.burst();
  
  if (currentTimerMode === "focus") {
    state.sessionsToday += 1;
    saveState();
    
    speakMascot("Beautiful work! Focus session finished! Take a well-deserved rest now. 🌸");
    alert("Focus Period finished! Awarded achievement tokens!");
    
    // Switch to Short break automatically
    setTimerMode("short-break", 300);
  } else {
    speakMascot("Rest period over! Ready to summon another focus session? 🐇");
    alert("Break period finished! Ready to focus?");
    setTimerMode("focus", 1500);
  }
  
  checkBadges();
}

function setTimerMode(mode, seconds) {
  pauseTimer();
  currentTimerMode = mode;
  timerDuration = seconds;
  timerRemaining = seconds;
  
  // Update modes UI
  document.querySelectorAll(".mode-btn").forEach(btn => {
    btn.classList.remove("active");
    if (btn.getAttribute("data-mode") === mode) {
      btn.classList.add("active");
    }
  });
  
  let label = "Focus Period";
  if (mode === "short-break") label = "Short Rest";
  else if (mode === "long-break") label = "Deep Rest";
  timerStateLbl.innerText = label;
  
  resetTimer();
}

// Modes button listeners
document.querySelectorAll(".mode-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const time = parseInt(btn.getAttribute("data-time"));
    const mode = btn.getAttribute("data-mode");
    setTimerMode(mode, time);
  });
});

startBtn.addEventListener("click", () => {
  if (isTimerRunning) {
    pauseTimer();
  } else {
    startTimer();
  }
});

resetBtn.addEventListener("click", resetTimer);

// Custom timer drawer toggles
const toggleCustomBtn = document.getElementById("toggle-custom-timer");
const customInputsDiv = document.getElementById("custom-timer-inputs");
const applyCustomBtn = document.getElementById("apply-custom-timer");

toggleCustomBtn.addEventListener("click", () => {
  customInputsDiv.classList.toggle("hidden");
});

applyCustomBtn.addEventListener("click", () => {
  const hrs = parseInt(document.getElementById("custom-hours").value) || 0;
  const mins = parseInt(document.getElementById("custom-minutes").value) || 0;
  const secs = parseInt(document.getElementById("custom-seconds").value) || 0;
  
  const totalSecs = hrs * 3600 + mins * 60 + secs;
  if (totalSecs <= 0) {
    alert("Please enter a duration greater than zero.");
    return;
  }
  
  // Custom mode
  currentTimerMode = "focus";
  timerStateLbl.innerText = "Custom Flow";
  
  // Remove modes active class
  document.querySelectorAll(".mode-btn").forEach(btn => btn.classList.remove("active"));
  
  setTimerMode("custom", totalSecs);
  customInputsDiv.classList.add("hidden");
});

// Space bar play/pause listener (focus timer shortcuts)
document.addEventListener("keydown", (e) => {
  if (e.code === "Space" && e.target === document.body) {
    e.preventDefault();
    if (isTimerRunning) {
      pauseTimer();
    } else {
      startTimer();
    }
  }
});

// ================= EXAM PLANNER & CALENDAR TIMETABLE =================
let calendarDateObj = new Date(); // keeps month year state
let selectedDateStr = new Date().toISOString().split('T')[0]; // keeps active cell state
let currentPlannerView = "month"; // month, week

function renderPlanner() {
  const monthYearEl = document.getElementById("planner-month-year");
  const calGrid = document.getElementById("calendar-grid");
  const weekGrid = document.getElementById("week-grid");
  
  if (currentPlannerView === "month") {
    calGrid.style.display = "grid";
    weekGrid.style.display = "none";
    
    calGrid.innerHTML = "";
    
    const year = calendarDateObj.getFullYear();
    const month = calendarDateObj.getMonth();
    
    // Set title e.g. June 2026
    const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    monthYearEl.innerText = `${monthNames[month]} ${year}`;
    
    const firstDayIndex = new Date(year, month, 1).getDay();
    const lastDayDate = new Date(year, month + 1, 0).getDate();
    const prevLastDayDate = new Date(year, month, 0).getDate();
    
    // Days from prev month padding
    for (let x = firstDayIndex; x > 0; x--) {
      const dayNum = prevLastDayDate - x + 1;
      const cellDateStr = formatDateStr(year, month - 1, dayNum);
      const cell = createCalendarCell(dayNum, cellDateStr, true);
      calGrid.appendChild(cell);
    }
    
    // Days of current month
    for (let i = 1; i <= lastDayDate; i++) {
      const cellDateStr = formatDateStr(year, month, i);
      const cell = createCalendarCell(i, cellDateStr, false);
      calGrid.appendChild(cell);
    }
    
    // Days of next month padding to fill grid
    const totalCells = calGrid.children.length;
    const remainingCells = 42 - totalCells; // Standard 6-row grid
    for (let j = 1; j <= remainingCells; j++) {
      const cellDateStr = formatDateStr(year, month + 1, j);
      const cell = createCalendarCell(j, cellDateStr, true);
      calGrid.appendChild(cell);
    }
  } else {
    // Week view render
    calGrid.style.display = "none";
    weekGrid.style.display = "flex";
    weekGrid.innerHTML = "";
    
    // Get start of the week of calendarDateObj (Sunday)
    const year = calendarDateObj.getFullYear();
    const month = calendarDateObj.getMonth();
    
    const day = calendarDateObj.getDay();
    const startOfWeek = new Date(calendarDateObj);
    startOfWeek.setDate(calendarDateObj.getDate() - day);
    
    const endOfWeek = new Date(startOfWeek);
    endOfWeek.setDate(startOfWeek.getDate() + 6);
    
    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    monthYearEl.innerText = `${startOfWeek.getDate()} ${monthNames[startOfWeek.getMonth()]} - ${endOfWeek.getDate()} ${monthNames[endOfWeek.getMonth()]} ${endOfWeek.getFullYear()}`;
    
    const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    
    for (let i = 0; i < 7; i++) {
      const currentDay = new Date(startOfWeek);
      currentDay.setDate(startOfWeek.getDate() + i);
      const cellDateStr = currentDay.toISOString().split('T')[0];
      
      const row = document.createElement("div");
      row.className = `week-row ${selectedDateStr === cellDateStr ? "selected" : ""}`;
      row.style.cursor = "pointer";
      row.onclick = () => {
        selectedDateStr = cellDateStr;
        document.querySelectorAll(".week-row").forEach(r => r.classList.remove("selected"));
        row.classList.add("selected");
        updatePlanFormTitle();
        renderAgenda();
      };
      
      const dayPlans = state.plans.filter(p => p.date === cellDateStr);
      let eventsHTML = "";
      
      if (dayPlans.length === 0) {
        eventsHTML = `<span class="week-no-events">No plans scheduled</span>`;
      } else {
        // Sort plans by time
        dayPlans.sort((a,b) => a.time.localeCompare(b.time)).forEach(p => {
          eventsHTML += `
            <div class="agenda-item" style="margin: 0; padding: 4px 10px; border-left-width: 3px; --subject-color: var(--subj-${p.subject}); font-size: 0.8rem;">
              <strong>${p.time}</strong> ${p.title}
            </div>
          `;
        });
      }
      
      row.innerHTML = `
        <div class="week-day-badge">
          <span class="week-day-name">${weekDays[i]}</span>
          <span class="week-day-num">${currentDay.getDate()}</span>
        </div>
        <div class="week-events-list">
          ${eventsHTML}
        </div>
      `;
      weekGrid.appendChild(row);
    }
  }
  
  // Set planner variables subject colors
  const root = document.documentElement;
  root.style.setProperty("--subj-math", "#cfab2b");    // Soft Gold
  root.style.setProperty("--subj-science", "#66c2a5"); // Mint
  root.style.setProperty("--subj-english", "#fc8d62"); // Peach
  root.style.setProperty("--subj-history", "#8da0cb"); // Blue/Lavender
  root.style.setProperty("--subj-art", "#e78ac3");     // Pink
  root.style.setProperty("--subj-exams", "#bf4360");   // Red/Exam
  
  updatePlanFormTitle();
  renderAgenda();
}

function formatDateStr(year, month, day) {
  const date = new Date(year, month, day);
  return date.toISOString().split('T')[0];
}

function createCalendarCell(dayNum, dateStr, isOtherMonth) {
  const cell = document.createElement("div");
  cell.className = `calendar-cell ${isOtherMonth ? "other-month" : ""} ${dateStr === selectedDateStr ? "selected" : ""}`;
  
  const todayStr = new Date().toISOString().split('T')[0];
  if (dateStr === todayStr) {
    cell.classList.add("today");
  }
  
  cell.innerHTML = `<span class="cell-number">${dayNum}</span>`;
  
  // Filter events scheduled for this day to draw indicator dots
  const dayPlans = state.plans.filter(p => p.date === dateStr);
  if (dayPlans.length > 0) {
    const indicators = document.createElement("div");
    indicators.className = "cell-indicators";
    
    // Draw dots for the first 3 events
    dayPlans.slice(0, 3).forEach(p => {
      const dot = document.createElement("div");
      dot.className = "cell-dot";
      
      let color = "var(--color-gold)";
      if (p.subject === "exams") color = "var(--priority-high)";
      else if (p.subject === "science") color = "#66c2a5";
      else if (p.subject === "english") color = "#fc8d62";
      else if (p.subject === "history") color = "#8da0cb";
      else if (p.subject === "art") color = "#e78ac3";
      
      dot.style.setProperty("--dot-color", color);
      indicators.appendChild(dot);
    });
    cell.appendChild(indicators);
  }
  
  cell.onclick = () => {
    selectedDateStr = dateStr;
    document.querySelectorAll(".calendar-cell").forEach(c => c.classList.remove("selected"));
    cell.classList.add("selected");
    updatePlanFormTitle();
    renderAgenda();
  };
  
  return cell;
}

function updatePlanFormTitle() {
  const titleEl = document.getElementById("plan-form-title");
  const d = new Date(selectedDateStr + "T00:00:00");
  const options = { weekday: 'short', month: 'short', day: 'numeric' };
  titleEl.innerText = `Plan Event for ${d.toLocaleDateString('en-US', options)}`;
}

// Render agenda for selectedDateStr
function renderAgenda() {
  const agendaList = document.getElementById("agenda-list");
  agendaList.innerHTML = "";
  
  const dayPlans = state.plans.filter(p => p.date === selectedDateStr);
  
  if (dayPlans.length === 0) {
    agendaList.innerHTML = `<div class="todo-placeholder-box">No events scheduled. Choose a date above to book your studies!</div>`;
    return;
  }
  
  // Sort by time ascending
  dayPlans.sort((a, b) => a.time.localeCompare(b.time));
  
  dayPlans.forEach(p => {
    const item = document.createElement("div");
    item.className = "agenda-item";
    
    let color = "var(--color-gold)";
    let isExam = false;
    if (p.subject === "exams") {
      color = "var(--priority-high)";
      isExam = true;
    } else if (p.subject === "science") color = "#66c2a5";
    else if (p.subject === "english") color = "#fc8d62";
    else if (p.subject === "history") color = "#8da0cb";
    else if (p.subject === "art") color = "#e78ac3";
    
    item.style.setProperty("--subject-color", color);
    
    item.innerHTML = `
      <div class="agenda-info">
        <span class="agenda-title">${isExam ? "🔴 EXAM: " : ""}${p.title}</span>
        <span class="agenda-time">🕒 ${p.time}</span>
      </div>
      <button class="agenda-delete-btn" onclick="deletePlan('${p.id}')">🗑️</button>
    `;
    agendaList.appendChild(item);
  });
}

// Calendar Navigation listeners
document.getElementById("planner-prev-month").addEventListener("click", () => {
  if (currentPlannerView === "month") {
    calendarDateObj.setMonth(calendarDateObj.getMonth() - 1);
  } else {
    calendarDateObj.setDate(calendarDateObj.getDate() - 7);
  }
  renderPlanner();
});

document.getElementById("planner-next-month").addEventListener("click", () => {
  if (currentPlannerView === "month") {
    calendarDateObj.setMonth(calendarDateObj.getMonth() + 1);
  } else {
    calendarDateObj.setDate(calendarDateObj.getDate() + 7);
  }
  renderPlanner();
});

// Monthly/Weekly View toggles
document.getElementById("btn-view-month").addEventListener("click", () => {
  currentPlannerView = "month";
  document.getElementById("btn-view-month").classList.add("active");
  document.getElementById("btn-view-week").classList.remove("active");
  renderPlanner();
});

document.getElementById("btn-view-week").addEventListener("click", () => {
  currentPlannerView = "week";
  document.getElementById("btn-view-week").classList.add("active");
  document.getElementById("btn-view-month").classList.remove("active");
  renderPlanner();
});

// Plan Form submission listener
document.getElementById("planner-add-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const titleEl = document.getElementById("plan-title");
  const timeEl = document.getElementById("plan-time");
  const subjEl = document.getElementById("plan-subject");
  
  const title = titleEl.value.trim();
  const time = timeEl.value;
  const subject = subjEl.value;
  
  if (!title || !time) return;
  
  const newPlan = {
    id: "plan-" + Date.now(),
    title,
    time,
    date: selectedDateStr,
    subject
  };
  
  state.plans.push(newPlan);
  saveState();
  renderPlanner();
  
  // Reset fields
  titleEl.value = "";
  timeEl.value = "";
  
  speakMascot("Scheduled successfully! A productive path is drawn. 🌸");
  triggerSparklesBurst();
  checkBadges();
});

window.deletePlan = function(id) {
  state.plans = state.plans.filter(p => p.id !== id);
  saveState();
  renderPlanner();
};

// ================= THEME TOGGLE CONTROL =================
function initThemeToggle() {
  const btn = document.getElementById("theme-toggle");
  
  btn.addEventListener("click", () => {
    const currentTheme = document.documentElement.getAttribute("data-theme") || "light";
    const newTheme = currentTheme === "light" ? "dark" : "light";
    
    document.documentElement.setAttribute("data-theme", newTheme);
    state.theme = newTheme;
    saveState();
    
    btn.innerText = newTheme === "dark" ? "☀️" : "🌙";
    speakMascot(newTheme === "dark" ? "Velvet night mode activated. Peaceful dreaming and studying! 🌙" : "Warm morning sunshine active. Let's grow together! ☀️");
    triggerSparklesBurst();
  });
}

// ================= APPLICATION BOOTSTRAPPING =================
window.addEventListener("DOMContentLoaded", () => {
  loadState();
  
  // Start canvas animations
  window.bgCanvas = new AnimationCanvas("bg-canvas-layer");
  window.confetti = new ConfettiEngine("confetti-layer");
  
  // Start mascot blink loop
  startMascotBlinks();
  
  // Start feature managers
  initThemeToggle();
  initQuotes();
  initNavigation();
  initMusicPlayer();
  
  // Render modules
  renderTasks();
  updateClock();
  renderPlanner();
  updateStreak();
});
