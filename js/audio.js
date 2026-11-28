// Original procedural spy score and sound effects. Web Audio only, no files.
// Music ducks under narration and stops completely under clues and character dialogue.

const N = n => 440 * Math.pow(2, (n - 69) / 12); // MIDI to Hz
const MOODS = {
  // bass: MIDI per eighth note (null = rest); chords: per bar; tempo in BPM
  briefing: { tempo: 84, bass: [38, null, 45, null, 41, null, 45, null, 34, null, 41, null, 38, null, 41, null, 31, null, 38, null, 34, null, 38, null, 33, null, 40, null, 37, null, 40, 41], chords: [[62, 65, 69], [58, 62, 65], [55, 58, 62], [57, 61, 64]], hat: 'off', lead: [null, null, null, null, 74, null, 72, null] },
  pursuit: { tempo: 124, bass: [38, 38, 50, 38, 38, 48, 38, 49, 36, 36, 48, 36, 36, 46, 36, 47], chords: [[62, 65, 69], [60, 64, 67]], hat: 'all', snare: true, lead: [74, null, 77, null, 76, 74, null, null] },
  investigation: { tempo: 72, bass: [38, null, null, 45, null, null, 41, null, 36, null, null, 43, null, null, 40, null], chords: [[62, 65, 69, 72], [60, 64, 67, 71]], hat: 'sparse', vibes: [74, 77, 81, 77, 72, 76, 79, 76] },
  tension: { tempo: 60, bass: [26, null, null, null, null, null, null, null, 27, null, null, null, null, null, null, null], chords: [[50, 51], [50, 56]], hat: 'tick', ping: true },
  showdown: { tempo: 132, bass: [38, null, 38, 41, null, 38, 43, 44, 38, null, 38, 41, null, 38, 36, 37], chords: [[62, 65, 68], [61, 64, 68]], hat: 'all', snare: true, toms: true, stab: true },
  finale: { tempo: 96, bass: [38, null, 45, null, 43, null, 45, null, 41, null, 48, null, 43, null, 45, null], chords: [[62, 66, 69], [59, 62, 66], [55, 59, 62], [57, 61, 64]], hat: 'off', vibes: [74, 78, 81, 86, 81, 78, 74, 69] },
};

export class Audio {
  constructor() {
    this.ctx = null;
    this.musicOn = true;
    this.sfxOn = true;
    this.musicVol = 0.5;
    this.mood = null;
    this.duckLevel = 1;
    this.paused = false;
  }

  ensure() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {}); return this.ctx; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    this.ctx = new AC();
    this.master = this.ctx.createGain(); this.master.gain.value = 0.9; this.master.connect(this.ctx.destination);
    this.musicBus = this.ctx.createGain(); this.musicBus.gain.value = 0; this.musicBus.connect(this.master);
    this.sfxBus = this.ctx.createGain(); this.sfxBus.gain.value = 0.6; this.sfxBus.connect(this.master);
    // shared noise buffer
    const len = this.ctx.sampleRate;
    this.noise = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const d = this.noise.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    // light reverb via feedback delay
    this.delay = this.ctx.createDelay(); this.delay.delayTime.value = 0.23;
    const fb = this.ctx.createGain(); fb.gain.value = 0.25;
    const wet = this.ctx.createGain(); wet.gain.value = 0.25;
    this.delay.connect(fb); fb.connect(this.delay); this.delay.connect(wet); wet.connect(this.musicBus);
    return this.ctx;
  }

  // ---------- music ----------
  setMood(name) {
    if (name === 'off') { this.musicOn = false; this.applyGain(); return; }
    if (name === 'on') { this.musicOn = true; this.applyGain(); return; }
    if (name === 'pause') { this.paused = true; this.applyGain(); return; }
    if (name === 'resume') { this.paused = false; this.applyGain(); return; }
    if (!MOODS[name] || !this.ensure()) return;
    this.mood = name;
    this.step = 0;
    this.nextTime = this.ctx.currentTime + 0.1;
    if (!this.timer) this.timer = setInterval(() => this.schedule(), 30);
    this.applyGain();
  }
  stop() { clearInterval(this.timer); this.timer = null; this.mood = null; if (this.musicBus) this.musicBus.gain.setTargetAtTime(0, this.ctx.currentTime, 0.2); }

  // duck: 1 = full, 0.3 = under narration, 0 = silent for dialogue
  duck(level) { this.duckLevel = level; this.applyGain(); }
  applyGain() {
    if (!this.ctx) return;
    const target = this.musicOn && !this.paused && this.mood ? this.musicVol * 0.35 * this.duckLevel : 0;
    this.musicBus.gain.cancelScheduledValues(this.ctx.currentTime);
    this.musicBus.gain.setTargetAtTime(target, this.ctx.currentTime, target < this.musicBus.gain.value ? 0.08 : 0.6);
  }

  schedule() {
    const m = MOODS[this.mood];
    if (!m || !this.ctx) return;
    const eighth = 60 / m.tempo / 2;
    while (this.nextTime < this.ctx.currentTime + 0.15) {
      const t = this.nextTime, i = this.step;
      const b = m.bass[i % m.bass.length];
      if (b) this.tone(N(b), t, eighth * 0.9, 'triangle', 0.5, this.musicBus, 900);
      const barLen = 8;
      if (i % barLen === 0) {
        const ch = m.chords[Math.floor(i / barLen) % m.chords.length];
        ch.forEach(n => this.tone(N(n), t, eighth * barLen * 0.95, 'sawtooth', 0.05, this.musicBus, 1200, 0.4));
      }
      if (m.hat === 'all' || (m.hat === 'off' && i % 2 === 1) || (m.hat === 'sparse' && i % 4 === 2)) this.hit(t, 0.06, 7000, 0.04);
      if (m.hat === 'tick' && i % 2 === 0) this.hit(t, 0.02, 3000, 0.08);
      if (m.snare && i % 4 === 2) this.hit(t, 0.12, 1800, 0.18);
      if (m.toms && (i % 16 === 14 || i % 16 === 15)) this.tone(N(45 - (i % 2) * 3), t, 0.25, 'sine', 0.5, this.musicBus, 400);
      if (m.stab && i % 16 === 0) [62, 65, 68].forEach(n => this.tone(N(n), t, 0.18, 'sawtooth', 0.09, this.musicBus, 2200));
      if (m.vibes && i % 2 === 0) { const v = m.vibes[(i / 2) % m.vibes.length]; this.tone(N(v), t, eighth * 1.8, 'sine', 0.12, this.delay, 5000); this.tone(N(v), t, eighth * 1.8, 'sine', 0.06, this.musicBus, 5000); }
      if (m.lead && i % 32 >= 24) { const v = m.lead[i % 8]; if (v) this.tone(N(v), t, eighth * 0.9, 'square', 0.04, this.delay, 1500); }
      if (m.ping && i % 16 === 7) this.tone(N(86 + (i % 32 === 7 ? 0 : 1)), t, 0.6, 'sine', 0.08, this.delay, 6000);
      this.nextTime += eighth;
      this.step++;
    }
  }

  tone(freq, t, dur, type, vol, dest, cutoff = 4000, attack = 0.005) {
    const c = this.ctx;
    const o = c.createOscillator(); o.type = type; o.frequency.value = freq;
    const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = cutoff;
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + Math.max(0.005, Math.min(attack, dur / 2)));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(f); f.connect(g); g.connect(dest);
    o.start(t); o.stop(t + dur + 0.05);
  }
  hit(t, dur, freq, vol, dest = this.musicBus) {
    const c = this.ctx;
    const s = c.createBufferSource(); s.buffer = this.noise;
    const f = c.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = freq;
    const g = c.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(dest);
    s.start(t, Math.random() * 0.5); s.stop(t + dur + 0.02);
  }

  // ---------- sound effects ----------
  sfx(name) {
    if (!this.sfxOn || !this.ensure()) return 0;
    const t = this.ctx.currentTime + 0.02, B = this.sfxBus;
    switch (name) {
      case 'typewriter': for (let i = 0; i < 9; i++) this.hit(t + i * 0.07 + Math.random() * 0.03, 0.03, 2500, 0.5, B); this.tone(N(96), t + 0.75, 0.25, 'sine', 0.15, B); return 900;
      case 'stamp': this.tone(70, t, 0.25, 'sine', 0.9, B, 300); this.hit(t, 0.15, 400, 0.6, B); return 350;
      case 'plane': {
        const c = this.ctx, s = c.createBufferSource(); s.buffer = this.noise; s.loop = true;
        const f = c.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = 2; f.frequency.setValueAtTime(300, t); f.frequency.exponentialRampToValueAtTime(2500, t + 1.4);
        const g = c.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.5, t + 0.6); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.8);
        s.connect(f); f.connect(g); g.connect(B); s.start(t); s.stop(t + 1.9); return 1500;
      }
      case 'clue': this.tone(N(81), t, 0.18, 'sine', 0.3, B); this.tone(N(88), t + 0.12, 0.35, 'sine', 0.3, B); return 400;
      case 'evidence': this.hit(t, 0.05, 1500, 0.7, B); this.hit(t + 0.08, 0.08, 3000, 0.5, B); return 200;
      case 'success': [72, 76, 79, 84].forEach((n, i) => this.tone(N(n), t + i * 0.09, 0.4, 'triangle', 0.35, B)); return 600;
      case 'reveal': [74, 70, 67].forEach((n, i) => this.tone(N(n), t + i * 0.15, 0.4, 'sine', 0.3, B)); return 500;
      case 'wrong': this.tone(N(50), t, 0.18, 'square', 0.12, B, 900); this.tone(N(49), t + 0.18, 0.3, 'square', 0.12, B, 900); return 450;
      case 'hint': this.tone(N(84), t, 0.5, 'sine', 0.2, B); this.tone(N(91), t + 0.1, 0.5, 'sine', 0.15, B); return 300;
      case 'listen': this.tone(N(88), t, 0.08, 'sine', 0.2, B); return 100;
      case 'achievement': [79, 84, 88, 91].forEach((n, i) => this.tone(N(n), t + i * 0.08, 0.5, 'triangle', 0.3, B)); return 600;
    }
    return 0;
  }
}
