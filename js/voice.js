// Speech output (Web Speech synthesis) and input (Web Speech recognition).
// Built around iOS Safari's limits:
//  - synthesis must be unlocked by a tap before it will speak
//  - recognition is single-shot and stops on silence, so hands-free mode restarts it
//  - the mic and speaker conflict, so we never listen while speaking (half duplex)

// Novelty and Eloquence voices sound robotic. Never use them.
const NOVELTY = /(bells|bubbles|zarvox|whisper|bad news|good news|boing|cellos|organ|trinoids|wobble|jester|superstar|bahh|albert|hysterical|deranged|pipe|fred|junior|kathy|princess|ralph|eddy|flo\b|grandma|grandpa|reed|rocko|sandy|shelley|nora|compact)/i;
const FEMALE = /(samantha|karen|moira|tessa|fiona|victoria|serena|kate|martha|catherine|allison|ava|susan|zoe|nicky|veena|female|zira|hazel|libby|sonia|aria|jenny|natasha|clara|emma|amy|joanna|salli|kimberly|ivy|olivia|isha|lekha|sangeeta|karen|shelley|sandy|flo|grandma)/i;
const MALE = /(daniel|alex|fred|arthur|oliver|rishi|aaron|tom|gordon|lee|male|david|mark|george|ryan|guy|ralph|evan|nathan|thomas|james|brian|matthew|joey|justin|russell|william|liam|eddy|reed|rocko|grandpa|noah)/i;

export class Voice {
  constructor() {
    this.synth = typeof window !== 'undefined' ? window.speechSynthesis : null;
    this.voices = [];
    this.enabled = true;
    this.rate = 1;
    this.controlVoiceName = '';
    this.assigned = {};
    this.unlocked = false;
    this.Rec = typeof window !== 'undefined' ? (window.SpeechRecognition || window.webkitSpeechRecognition) : null;
    this.lang = 'en-US';
    this.rec = null;
    this.listening = false;
    this.speaking = false;
    if (this.synth) {
      this.loadVoices();
      this.synth.onvoiceschanged = () => this.loadVoices();
    }
  }

  get ttsSupported() { return !!this.synth; }
  get sttSupported() { return !!this.Rec; }

  loadVoices() {
    try {
      this.voices = (this.synth.getVoices() || []).filter(v => /^en(-|_|$)/i.test(v.lang) && !NOVELTY.test(v.name));
    } catch { this.voices = []; }
    this.assigned = {};
  }

  englishVoices() { return this.voices.slice().sort((a, b) => this.quality(b) - this.quality(a)).map(v => ({ name: v.name, lang: v.lang })); }

  // iOS requires the first utterance inside a user gesture.
  unlock() {
    if (!this.synth || this.unlocked) return;
    try {
      const u = new SpeechSynthesisUtterance(' ');
      u.volume = 0;
      this.synth.speak(u);
      this.unlocked = true;
    } catch { /* ignore */ }
  }

  score(v, prof) {
    let s = 0;
    const lang = v.lang.replace('_', '-');
    (prof.accent || []).forEach((a, i) => { if (lang.toLowerCase() === a.toLowerCase()) s += 10 - i * 2; });
    if (prof.gender === 'f' && FEMALE.test(v.name)) s += 6;
    if (prof.gender === 'm' && MALE.test(v.name)) s += 6;
    if (prof.gender === 'f' && MALE.test(v.name)) s -= 8;
    if (prof.gender === 'm' && FEMALE.test(v.name)) s -= 8;
    // quality first: a good voice with the wrong accent beats a robotic one
    if (/premium/i.test(v.name)) s += 30;
    else if (/(enhanced|neural|natural)/i.test(v.name)) s += 24;
    else if (/^google/i.test(v.name) || /online/i.test(v.name)) s += 14;
    if (/^(daniel|arthur|serena|kate|karen|samantha|ava|evan|zoe|tom|allison|susan|jamie|matilda|lee)\b/i.test(v.name)) s += 4;
    return s;
  }

  quality(v) { return /premium/i.test(v.name) ? 3 : /(enhanced|neural|natural)/i.test(v.name) ? 2 : /^google|online/i.test(v.name) ? 1 : 0; }

  // Control gets the best voice on the device. Characters get a different voice only
  // when one of similar quality exists; otherwise they share Control's voice.
  voiceFor(key, prof) {
    if (!this.voices.length) return null;
    if (this.assigned[key]) return this.assigned[key];
    const ranked = this.voices.slice().sort((a, b) => this.score(b, prof) - this.score(a, prof));
    if (key === 'control') {
      const chosen = this.controlVoiceName && this.voices.find(x => x.name === this.controlVoiceName);
      return (this.assigned.control = chosen || ranked[0]);
    }
    const control = this.voiceFor('control', { gender: 'm', accent: ['en-GB', 'en-AU', 'en-IE', 'en-US'] });
    const used = new Set(Object.values(this.assigned).map(v => v.name));
    const good = ranked.filter(v => this.quality(v) >= Math.max(1, this.quality(control)) && !used.has(v.name));
    const pick = good.find(v => this.score(v, prof) > 0) || control;
    this.assigned[key] = pick;
    return pick;
  }

  // Short sample for the settings screen.
  preview(name) {
    const v = this.voices.find(x => x.name === name);
    const save = this.assigned.control;
    if (v) this.assigned.control = v;
    const p = this.speak('Good evening, detectives. This is Control. Your mission, should you choose to accept it, starts now.', 'control', { pitch: 1, rate: 0.95 });
    this.assigned.control = save;
    return p;
  }

  resetCast() { this.assigned = {}; }

  chunk(text) {
    const parts = String(text).match(/[^.!?]+[.!?]*["']?\s*/g) || [String(text)];
    const out = [];
    let cur = '';
    for (const p of parts) {
      if ((cur + p).length > 220 && cur) { out.push(cur.trim()); cur = p; } else cur += p;
    }
    if (cur.trim()) out.push(cur.trim());
    return out;
  }

  // Speak text with a character profile. Resolves when done or cancelled.
  speak(text, key = 'control', prof = { gender: 'm', accent: ['en-GB'], pitch: 1, rate: 1 }) {
    if (!this.enabled || !this.synth) {
      // reading time fallback so pacing still works with narration off
      return new Promise(r => { this._silentTimer = setTimeout(r, this.fast ? 5 : Math.min(2500, 400 + String(text).length * 12)); });
    }
    const chunks = this.chunk(text);
    const voice = this.voiceFor(key, prof);
    const gen = (this._gen = (this._gen || 0) + 1);
    this.speaking = true;
    return chunks.reduce((p, c) => p.then(() => (gen === this._gen ? this.speakOne(c, voice, prof) : null)), Promise.resolve())
      .finally(() => { if (gen === this._gen) this.speaking = false; });
  }

  speakOne(text, voice, prof) {
    return new Promise(resolve => {
      let done = false;
      const finish = () => { if (!done) { done = true; clearTimeout(t); resolve(); } };
      const u = new SpeechSynthesisUtterance(text);
      if (voice) { u.voice = voice; u.lang = voice.lang; } else u.lang = 'en-GB';
      u.rate = Math.max(0.6, Math.min(1.6, (prof.rate || 1) * this.rate));
      u.pitch = 1;
      u.onend = finish;
      u.onerror = finish;
      // Safari sometimes never fires onend. Fall back to an estimate.
      const t = setTimeout(finish, 2500 + (text.length * 95) / u.rate);
      this._current = finish;
      try { this.synth.speak(u); } catch { finish(); }
    });
  }

  cancel() {
    this._gen = (this._gen || 0) + 1;
    clearTimeout(this._silentTimer);
    try { this.synth?.cancel(); } catch { /* ignore */ }
    this._current?.();
    this.speaking = false;
  }

  // ---------- recognition ----------
  // Single-shot listen. Calls onInterim(text), resolves {text, alts} or {error}.
  listen({ onInterim } = {}) {
    if (!this.Rec) return Promise.resolve({ error: 'unsupported' });
    this.stopListening();
    return new Promise(resolve => {
      let rec;
      try { rec = new this.Rec(); } catch { resolve({ error: 'unsupported' }); return; }
      this.rec = rec;
      rec.lang = this.lang;
      rec.interimResults = true;
      rec.continuous = false;
      rec.maxAlternatives = 3;
      let final = '';
      let alts = [];
      let interim = '';
      let settled = false;
      const settle = v => { if (!settled) { settled = true; this.listening = false; clearTimeout(cap); resolve(v); } };
      rec.onresult = e => {
        interim = '';
        for (let i = e.resultIndex; i < e.results.length; i++) {
          const r = e.results[i];
          if (r.isFinal) { final += r[0].transcript + ' '; alts = Array.from(r).map(a => a.transcript); }
          else interim += r[0].transcript;
        }
        onInterim?.((final + interim).trim());
      };
      rec.onerror = e => settle({ error: e.error || 'error', text: (final || interim).trim() });
      rec.onend = () => settle({ text: (final || interim).trim(), alts });
      // hard cap so a stuck session never blocks the game
      const cap = setTimeout(() => { try { rec.stop(); } catch { /* */ } }, 15000);
      try { rec.start(); this.listening = true; } catch (err) { settle({ error: 'start-failed' }); }
    });
  }

  stopListening() {
    if (this.rec) { try { this.rec.abort(); } catch { /* ignore */ } }
    this.rec = null;
    this.listening = false;
  }
}

// Capability report used by settings and the setup screen.
export function voiceCapabilities() {
  const ua = navigator.userAgent;
  const iOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const standalone = window.matchMedia?.('(display-mode: standalone)').matches || navigator.standalone;
  const hasRec = !!(window.SpeechRecognition || window.webkitSpeechRecognition);
  return {
    iOS, standalone, tts: 'speechSynthesis' in window, stt: hasRec,
    // iOS: recognition stops after each phrase and needs Siri & Dictation enabled.
    handsFreeReliable: hasRec && !iOS,
    wakeLock: 'wakeLock' in navigator,
  };
}
