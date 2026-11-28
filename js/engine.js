// The World Is Our Witness: mystery engine.
// DOM-free. Talks to the outside world through `io`:
//   io.say(lines) -> Promise   lines: [{who,text,important}|{sfx}|{music}|{travel}|{chapter}|{pause}]
//   io.update(view)            view-state for the UI
//   io.complete(summary)
//   io.interrupt()             stop speech now (barge-in)
// The solution of every mission is fixed in data. The engine never alters it.

import { norm, words, matchAny, keywordScore, pickOption, parseCommand, addressInfo, isQuestionLike, speakerPrefix } from './matcher.js';

// ---------- seeded randomness ----------
export function hashStr(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const pick = (r, arr) => arr[Math.floor(r() * arr.length)];
function shuffle(r, arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
const alt = (r, v) => (Array.isArray(v) ? pick(r, v) : v);

// ---------- tuning ----------
export const DIFFICULTY = {
  rookie: { label: 'Rookie', initialClues: 2, autoHintAfter: 2, q20: 20, interrogMax: 14, oddCount: 3, mult: 0.8 },
  detective: { label: 'Detective', initialClues: 1, autoHintAfter: 3, q20: 20, interrogMax: 12, oddCount: 4, mult: 1 },
  master: { label: 'Master Detective', initialClues: 1, autoHintAfter: 99, q20: 15, interrogMax: 10, oddCount: 4, mult: 1.5 },
};
export const DURATION_TIER = { 15: 1, 30: 2, 45: 3, 60: 4 };
export const CHAPTER_NAMES = ['The Crime', 'The Pursuit', 'The Investigation', 'The Twist', 'The Showdown'];
export const TYPE_LABEL = {
  twenty_questions: 'Twenty Questions', where_in_world: 'Where in the World', two_truths_lie: 'Two Truths and a Lie',
  who_am_i: 'Who Am I', codebreaker: 'Codebreaker', odd_one_out: 'Odd One Out', interrogation: 'Interrogation',
  deduction: 'Deduction', choose_path: 'Choose Your Path',
};

const YES = ['Yes.', 'Affirmative.', 'Yes, it is.', 'Correct, yes.', 'That\'s a yes.'];
const NO = ['No.', 'Negative.', 'No, it isn\'t.', 'That\'s a no.', 'Nope.'];
const RIGHT = ['Spot on.', 'Correct.', 'Textbook detective work.', 'Exactly right.', 'Bang on. Nicely done.', 'Correct. I\'d applaud, but I\'m a voice in a phone.', 'That\'s it. The Chameleon will not enjoy hearing about this.'];
const WRONG = ['Negative.', 'Not quite.', 'No. Somewhere, a villain just smirked.', 'Not that one.', 'Close only counts in horseshoes. Not it.', 'Negative. The Chameleon would be delighted.'];
const LEAD_COOP = ['{lead}, take point on this one. {other}, back them up.', '{lead}, you lead this one.', '{other}, sit tight. {lead} has the first crack at this.', 'Both of you, put your heads together. {lead}, you give me the final answer.'];
const LEAD_COMP = ['{lead}, this one is yours. {other}, no help unless it comes back around.', '{lead}, you\'re up. {other}, stay quiet. Easier said than done, I know.'];

export class Engine {
  constructor({ mission, settings, io, profile = {}, seed, clock }) {
    this.m = mission;
    this.s = Object.assign({ duration: 45, difficulty: 'detective', mode: 'coop', players: ['Dad', 'Sienna'], wakeWord: true }, settings);
    this.players = this.s.players.filter(Boolean).length ? this.s.players.filter(Boolean) : ['Dad', 'Sienna'];
    this.io = io;
    this.profile = profile;
    this.clock = clock || (() => Date.now());
    this.seed = seed ?? Math.floor(Math.random() * 1e9);
    this.r = rng(this.seed);
    this.diff = DIFFICULTY[this.s.difficulty] || DIFFICULTY.detective;
    this.tier = DURATION_TIER[this.s.duration] || 3;
    this.state = 'idle';
    this.evidence = [];
    this.results = [];
    this.visited = [];
    this.points = 0;
    this.playerPoints = Object.fromEntries(this.players.map(p => [p, 0]));
    this.stats = { correct: 0, wrong: 0, hints: 0, streak: 0, bestStreak: 0 };
    this.perf = [];
    this.turn = 0;
    this.queue = mission.flow.slice();
    this.done = 0;
    this.chapter = 0;
    this.cur = null;
    this.lastLines = [];
    this.elapsedMs = 0;
    this.runningSince = null;
    this.lastType = null;
  }

  // ---------- time ----------
  elapsed() { return this.elapsedMs + (this.runningSince != null ? this.clock() - this.runningSince : 0); }
  startClock() { if (this.runningSince == null) this.runningSince = this.clock(); }
  stopClock() { if (this.runningSince != null) { this.elapsedMs += this.clock() - this.runningSince; this.runningSince = null; } }

  // ---------- helpers ----------
  fmt(t) {
    const [p1, p2] = [this.players[0], this.players[1] || this.players[0]];
    const lead = this.leadPlayer();
    const other = this.players.find(p => p !== lead) || lead;
    const team = this.players.length > 1 ? `${p1} and ${p2}` : p1;
    return String(t).replace(/\{p1\}/g, p1).replace(/\{p2\}/g, p2).replace(/\{lead\}/g, lead).replace(/\{other\}/g, other).replace(/\{team\}/g, team);
  }
  L(text, who = 'control', extra = {}) { return { who, text: this.fmt(alt(this.r, text)), ...extra }; }
  leadPlayer() { return this.cur?.owner || this.players[this.turn % this.players.length]; }
  def(id) { const d = this.m.challenges[id]; if (!d) throw new Error(`Unknown challenge ${id} in ${this.m.id}`); return d; }
  skill() {
    if (this.perf.length < 2) return 0.6;
    const recent = this.perf.slice(-4);
    return recent.reduce((a, b) => a + b, 0) / recent.length;
  }
  tuning() {
    const d = { ...this.diff };
    const sk = this.skill();
    if (sk < 0.4) { d.initialClues += 1; d.autoHintAfter = Math.max(1, d.autoHintAfter - 1); d.q20 += 3; d.interrogMax += 2; d.adapt = 'easier'; }
    else if (sk > 0.85 && this.perf.length >= 3) { d.q20 = Math.max(10, d.q20 - 3); d.adapt = 'harder'; }
    return d;
  }
  location(id) { return (this.m.locations || []).find(l => l.id === id); }

  // ---------- lifecycle ----------
  start() {
    this.state = 'running';
    this.startClock();
    const lines = [{ music: 'briefing' }, { sfx: 'typewriter' }];
    const prev = (this.profile.history || []).filter(h => h.missionId !== this.m.id);
    const cb = this.m.callbacks || {};
    lines.push(this.L(this.m.briefing[0]));
    for (const h of prev.slice(-3).reverse()) {
      if (cb[h.missionId]) { lines.push(this.L(cb[h.missionId])); break; }
    }
    if (!prev.length && cb.first) lines.push(this.L(cb.first));
    this.m.briefing.slice(1).forEach(t => lines.push(this.L(t)));
    if (this.m.start) lines.push({ travel: this.m.start });
    if (this.m.start) this.visit(this.m.start);
    lines.push(this.L(this.s.mode === 'competitive'
      ? 'This is a competitive mission. I\'ll alternate who leads each challenge, and points go to whoever cracks it. If the lead gets stuck, the other detective can steal.'
      : 'This is a joint operation. Discuss everything out loud. When you\'re ready to answer, start with the word Control, so I know it\'s official.'));
    this.say(lines.concat(this.advance()));
  }

  visit(locId) {
    const loc = this.location(locId);
    if (loc && !this.visited.includes(locId)) this.visited.push(locId);
    return loc;
  }

  // Decide whether to play, fast-track, or pull in the next queued challenge.
  plannedAhead() {
    let n = 0;
    for (const id of this.queue) if ((this.def(id).tier || 1) <= this.tier) n++;
    return n;
  }
  shouldPlay(id) {
    const d = this.def(id);
    const tier = d.tier || 1;
    const targetMs = this.s.duration * 60000;
    const el = this.elapsed();
    const plannedTotal = this.done + this.plannedAhead();
    const expected = plannedTotal ? this.done / plannedTotal : 0;
    const timeFrac = el / targetMs;
    // the next challenge that will play if this one is skipped
    const nextId = this.queue.find(q => (this.def(q).tier || 1) <= this.tier);
    const wouldRepeat = nextId && this.lastType && this.def(nextId).type === this.lastType;
    if (tier === 1 || d.type === 'choose_path' && tier <= this.tier && timeFrac < 0.9) return { play: true };
    if (tier <= this.tier) {
      if (!wouldRepeat && (timeFrac > 0.9 || timeFrac > expected + 0.15)) return { play: false, why: 'time' };
      return { play: true };
    }
    // Reserve challenge. Pull it in only when well ahead of schedule.
    const clash = d.type === this.lastType || (nextId && this.def(nextId).type === d.type);
    if (!clash && tier === this.tier + 1 && timeFrac + 0.08 < expected - 0.2 && el < targetMs * 0.75) return { play: true, bonus: true };
    return { play: false, why: 'tier' };
  }

  advance() {
    const lines = [];
    while (this.queue.length) {
      const id = this.queue.shift();
      const d = this.def(id);
      const ch = d.chapter || this.chapter || 1;
      // a skipped challenge must not create a repeat; check against the challenge that would follow it
      const decision = this.shouldPlay(id);
      if (ch !== this.chapter) {
        this.chapter = ch;
        const chap = this.m.chapters[ch - 1];
        lines.push({ chapter: ch }, { sfx: 'stamp' });
        if (chap?.music) lines.push({ music: chap.music });
        lines.push(this.L(`Chapter ${ch}. ${CHAPTER_NAMES[ch - 1]}.`, 'control', { important: true }));
        if (chap?.intro) lines.push(this.L(chap.intro));
      }
      if (d.travel) {
        const loc = this.visit(d.travel);
        lines.push({ travel: d.travel }, { sfx: 'plane' });
        if (d.travelLine) lines.push(this.L(d.travelLine));
        else if (loc) lines.push(this.L(`Destination confirmed: ${loc.name}, ${loc.country}.`));
      }
      if (!decision.play) {
        if (decision.why === 'time') lines.push(this.L(['We\'re racing the clock, so I\'ll fast-track this lead.', 'Time is tight. I\'ll summarise this part for you.']));
        if (d.brief) lines.push(this.L(d.brief));
        this.gainEvidence(d, lines);
        if (d.type === 'choose_path') this.route(d, d.options[0]);
        this.results.push({ id, type: d.type, outcome: 'briefed', points: 0 });
        continue;
      }
      if (decision.bonus) lines.push(this.L('You\'re ahead of schedule. I\'ve got time for a bonus lead.'));
      this.begin(id, lines);
      return lines;
    }
    this.finish(lines);
    return lines;
  }

  begin(id, lines) {
    const d = this.def(id);
    const H = HANDLERS[d.type];
    const r = rng(this.seed ^ hashStr(id));
    this.cur = { id, d, H, r, attempts: 0, wrong: 0, hints: 0, hintIdx: 0, startedAt: this.elapsed(), owner: null, stolen: false, data: {} };
    this.cur.owner = this.players[this.turn % this.players.length];
    H.init(this, this.cur);
    lines.push({ sfx: 'clue' }, { challenge: true });
    if (this.players.length > 1 && d.type !== 'choose_path') {
      if (this.s.mode === 'competitive') lines.push(this.L(LEAD_COMP));
      else if (this.r() < 0.45) lines.push(this.L(LEAD_COOP));
    }
    const pres = H.present(this, this.cur);
    lines.push(...pres);
    this.state = 'awaiting';
    this.update();
  }

  route(d, opt) {
    if (opt?.then?.length) this.queue.unshift(...opt.then);
  }

  gainEvidence(d, lines) {
    const ev = d.evidence ? (Array.isArray(d.evidence) ? d.evidence : [d.evidence]) : [];
    for (const e of ev) {
      if (!this.evidence.find(x => x.id === e.id)) {
        this.evidence.push({ ...e, name: this.fmt(e.name), note: this.fmt(e.note || '') });
        lines?.push({ sfx: 'evidence', evidence: e.id });
      }
    }
  }

  award(base) {
    const c = this.cur;
    let pts = Math.round(Math.max(25, base) * this.diff.mult);
    this.points += pts;
    const by = c.owner || this.players[0];
    if (this.s.mode === 'competitive') this.playerPoints[by] = (this.playerPoints[by] || 0) + pts;
    else for (const p of this.players) this.playerPoints[p] += pts;
    return pts;
  }

  // Close the current challenge. outcome: solved | revealed
  close(outcome, lines, basePoints = 100) {
    const c = this.cur;
    const d = c.d;
    let pts = 0;
    if (outcome === 'solved') {
      pts = this.award(basePoints);
      this.perf.push(c.wrong === 0 && c.hints === 0 ? 1 : c.wrong + c.hints <= 2 ? 0.6 : 0.3);
      lines.push({ sfx: 'success' });
    } else {
      this.perf.push(0);
      lines.push({ sfx: 'reveal' });
    }
    this.gainEvidence(d, lines);
    this.results.push({ id: c.id, type: d.type, outcome, points: pts, hints: c.hints, wrong: c.wrong, firstTry: outcome === 'solved' && c.wrong === 0 && c.hints === 0, by: c.owner, chapter: d.chapter, questions: c.data.used, final: !!d.final, keysAll: c.data.keysAll });
    this.done++;
    this.lastType = d.type;
    this.turn++;
    this.cur = null;
    lines.push(...this.advance());
    return lines;
  }

  finish(lines) {
    this.stopClock();
    this.state = 'complete';
    const final = this.results.find(r => r.final);
    const solved = final ? final.outcome === 'solved' : true;
    lines.push({ music: 'finale' });
    if (solved) (this.m.finale || []).forEach(t => lines.push(this.L(t)));
    else (this.m.finaleRevealed || this.m.finale || []).forEach(t => lines.push(this.L(t)));
    lines.push(this.L('Here\'s the full solution.', 'control', { important: true }));
    (this.m.solution || []).forEach(t => lines.push(this.L(t, 'control', { important: true })));
    const summary = this.summary(solved);
    lines.push({ complete: summary });
    this.summaryData = summary;
    this.update();
  }

  summary(solved) {
    const countries = [...new Set(this.visited.map(id => this.location(id)?.country).filter(Boolean))];
    return {
      missionId: this.m.id, title: this.m.title, solved, captured: solved ? this.m.captured : null,
      points: this.points, playerPoints: this.playerPoints, players: this.players,
      correct: this.stats.correct, wrong: this.stats.wrong, hints: this.stats.hints, bestStreak: this.stats.bestStreak,
      evidence: this.evidence.length, countries, cities: this.visited.map(id => this.location(id)?.name),
      results: this.results, minutes: Math.round(this.elapsed() / 60000), duration: this.s.duration,
      difficulty: this.s.difficulty, mode: this.s.mode, date: new Date().toISOString(),
    };
  }

  // ---------- input ----------
  input(raw, meta = {}) {
    if (this.state === 'complete' || this.state === 'idle') return { kind: 'ignored' };
    const strict = !!(meta.handsfree && this.s.wakeWord);
    const addr = addressInfo(raw);
    let text = addr.text;
    const who = speakerPrefix(text, this.players);
    const addressed = addr.addressed || !strict;
    const cmd = parseCommand(text);
    if (cmd) {
      const handled = this.command(cmd, { addressed, short: words(text).length <= 3, strict });
      if (handled) return { kind: 'command', cmd };
    }
    if (this.state === 'paused') {
      if (addressed) this.say([this.L('We\'re paused. Say continue when you\'re ready.')]);
      return { kind: 'ignored' };
    }
    if (!this.cur) return { kind: 'ignored' };
    const c = this.cur;
    if (who && this.s.mode === 'competitive' && who !== c.owner && !c.stolen) {
      this.say([this.L(`Hold on. It's ${c.owner}'s turn.`)]);
      return { kind: 'ignored' };
    }
    const res = c.H.answer(this, c, text, { addressed, strict, question: isQuestionLike(raw) || isQuestionLike(text) });
    return this.handleResult(res);
  }

  handleResult(res) {
    const c = this.cur;
    if (!c) return res;
    const lines = res.lines ? res.lines.slice() : [];
    if (res.kind === 'ignored') { this.update(); return res; }
    if (res.kind === 'correct') {
      this.stats.correct++; this.stats.streak++; this.stats.bestStreak = Math.max(this.stats.bestStreak, this.stats.streak);
      this.say(this.close('solved', lines, res.points ?? 100));
      return res;
    }
    if (res.kind === 'wrong') {
      lines.unshift({ sfx: 'wrong' });
      this.stats.wrong++; this.stats.streak = 0;
      c.wrong++;
      if (res.reveal) { this.say(this.close('revealed', lines.concat(c.H.reveal(this, c)))); return res; }
      // competitive steal
      if (this.s.mode === 'competitive' && this.players.length > 1 && c.wrong >= 2 && !c.stolen && c.d.type !== 'choose_path') {
        c.stolen = true;
        c.owner = this.players.find(p => p !== c.owner);
        lines.push(this.L(`${c.owner}, you can steal this one.`));
      }
      const t = this.tuning();
      if (c.wrong >= t.autoHintAfter && !res.noAutoHint) {
        const h = c.H.hint(this, c);
        if (h) { lines.push(this.L('Let me help.')); lines.push(...h); }
      }
    }
    this.say(lines);
    this.update();
    return res;
  }

  command(cmd, { addressed, short, strict }) {
    const c = this.cur;
    const destructive = cmd === 'skip' || cmd === 'quit';
    if (destructive && strict && !addressed && !short) return false;
    switch (cmd) {
      case 'repeat': this.say(this.lastPrompt()); return true;
      case 'hint': return this.hint();
      case 'recap': this.say(this.recap()); return true;
      case 'evidence': this.say(this.evidenceLines()); return true;
      case 'suspects': this.say(this.suspectLines()); return true;
      case 'score': this.say([this.L(this.scoreText())]); return true;
      case 'help': this.say([this.L('You can say: repeat, hint, recap, evidence, suspects, score, pause, continue, or skip. Discuss freely. When you want to lock in an answer, start with the word Control.')]); return true;
      case 'pause': this.pause(); return true;
      case 'resume':
        if (this.state === 'paused') { this.resume(); return true; }
        return false;
      case 'skip':
        if (!c || this.state === 'paused') return false;
        if (c.d.type === 'choose_path') {
          const lines = [this.L('I\'ll choose, then.')];
          lines.push(...c.H.choose(this, c, 0));
          this.say(this.close('solved', lines, 0));
          return true;
        }
        this.stats.streak = 0;
        this.say(this.close('revealed', [this.L(['Understood. Here\'s what we were looking for.', 'Skipping. Here\'s the answer.'])].concat(c.H.reveal(this, c))));
        return true;
      case 'done':
        if (c && c.H.done) { this.handleResult(c.H.done(this, c)); return true; }
        return false;
      case 'musicoff': this.say([{ music: 'off' }, this.L('Music off.')]); return true;
      case 'musicon': this.say([{ music: 'on' }, this.L('Music on.')]); return true;
      case 'quit': this.pause(true); return true;
    }
    return false;
  }

  // Called by the UI after long silence while awaiting an answer.
  nudge(level) {
    if (this.state !== 'awaiting' || !this.cur) return;
    if (level === 1) this.say([this.L(['Take your time, detectives. Say repeat to hear it again, or hint for a nudge.', 'Still with me? Say hint if you want a push in the right direction.'])]);
    else this.hint();
  }

  hint() {
    const c = this.cur;
    if (!c) return false;
    const h = c.H.hint(this, c);
    if (h && h.length) {
      this.say([{ sfx: 'hint' }, ...h]);
    } else this.say([this.L('That\'s every hint I have. Take a guess, or say skip and I\'ll reveal it.')]);
    this.update();
    return true;
  }
  countHint() { this.cur.hints++; this.stats.hints++; this.cur.hintIdx++; }

  pause(quit = false) {
    if (this.state === 'paused') return;
    this.prevState = this.state;
    this.state = 'paused';
    this.stopClock();
    this.io.interrupt?.();
    this.say([{ music: 'pause' }, this.L(quit ? 'Mission suspended. Your progress is saved. Say continue or press resume to pick it back up.' : 'Paused. Say continue when you\'re ready.')]);
    this.update();
    if (quit) this.io.quit?.();
  }
  resume() {
    if (this.state !== 'paused') return;
    this.state = this.prevState === 'complete' ? 'complete' : (this.cur ? 'awaiting' : 'running');
    this.startClock();
    this.say([{ music: 'resume' }, this.L('Resuming.'), ...this.lastPrompt()]);
    this.update();
  }

  lastPrompt() {
    const c = this.cur;
    if (!c) return [this.L('Nothing to repeat right now.')];
    return c.H.repeat(this, c);
  }

  recap() {
    const lines = [this.L(`Recap. We're in chapter ${this.chapter}, ${CHAPTER_NAMES[this.chapter - 1]}. The case: ${this.m.recap || this.m.tagline}`)];
    const ev = this.evidence.slice(-4);
    if (ev.length) lines.push(this.L(`Key evidence so far: ${ev.map(e => e.name).join('; ')}.`));
    if (this.cur) lines.push(this.L(`Right now: ${this.fmt(this.cur.d.title)}.`), ...this.cur.H.repeat(this, this.cur));
    return lines;
  }
  evidenceLines() {
    if (!this.evidence.length) return [this.L('The case file is empty so far.')];
    return [this.L(`Case file. ${this.evidence.map(e => `${e.name}. ${e.note}`).join(' ')}`)];
  }
  suspectLines() {
    const s = (this.m.suspects || []).map(id => this.m.cast[id]).filter(Boolean);
    return [this.L(`Suspects: ${s.map(x => `${x.name}, ${x.role}`).join('. ')}.`)];
  }
  scoreText() {
    if (this.s.mode === 'competitive') return `Score: ${this.players.map(p => `${p}, ${this.playerPoints[p]}`).join('. ')}.`;
    return `Team score: ${this.points} detective points. ${this.stats.correct} correct, ${this.stats.hints} hints used.`;
  }

  say(lines) {
    const flat = lines.filter(Boolean);
    const spoken = flat.filter(l => l.text);
    if (spoken.length) this.lastSaid = spoken;
    this.update();
    return this.io.say(flat);
  }

  // ---------- view model ----------
  view() {
    const c = this.cur;
    return {
      state: this.state, chapter: this.chapter, chapterName: CHAPTER_NAMES[this.chapter - 1] || '',
      elapsed: this.elapsed(), duration: this.s.duration, points: this.points, playerPoints: this.playerPoints,
      players: this.players, mode: this.s.mode, evidence: this.evidence, visited: this.visited,
      challenge: c ? { id: c.id, type: c.d.type, typeLabel: TYPE_LABEL[c.d.type], title: this.fmt(c.d.title || ''), lead: c.owner, ...c.H.view(this, c) } : null,
      done: this.done, adapt: this.tuning().adapt || null, summary: this.summaryData || null,
    };
  }
  update() { this.io.update?.(this.view()); }

  // ---------- persistence ----------
  snapshot() {
    return {
      missionId: this.m.id, seed: this.seed, settings: this.s, evidence: this.evidence, results: this.results, visited: this.visited,
      points: this.points, playerPoints: this.playerPoints, stats: this.stats, perf: this.perf, turn: this.turn,
      queue: this.cur ? [this.cur.id, ...this.queue] : this.queue, done: this.done, chapter: this.chapter, elapsedMs: this.elapsed(), lastType: this.lastType,
    };
  }
  restore(snap) {
    Object.assign(this, {
      seed: snap.seed, evidence: snap.evidence, results: snap.results, visited: snap.visited, points: snap.points,
      playerPoints: snap.playerPoints, stats: snap.stats, perf: snap.perf, turn: snap.turn, queue: snap.queue.slice(),
      done: snap.done, chapter: snap.chapter, elapsedMs: snap.elapsedMs, lastType: snap.lastType,
    });
    this.r = rng(this.seed + snap.done);
  }
  resumeFromSnapshot() {
    this.state = 'running';
    this.startClock();
    const lines = [{ music: this.m.chapters[this.chapter - 1]?.music || 'briefing' }, this.L(`Welcome back, detectives. Resuming ${this.m.title}, chapter ${this.chapter}.`)];
    if (this.evidence.length) lines.push(this.L(`Last thing in the case file: ${this.evidence[this.evidence.length - 1].name}.`));
    const id = this.queue.shift();
    if (!id) { this.finish(lines); this.say(lines); return; }
    if (this.def(id).chapter !== this.chapter) { this.queue.unshift(id); lines.push(...this.advance()); }
    else this.begin(id, lines);
    this.say(lines);
  }
}

// ======================================================================
// Challenge handlers
// ======================================================================

function hintFrom(E, c, list) {
  const hs = (list || c.d.hints || []);
  if (c.hintIdx >= hs.length) return null;
  const h = hs[c.hintIdx];
  E.countHint();
  return [E.L(`Hint: ${h}`)];
}
function speakerOf(c) { return c.d.speaker || 'control'; }
function introLines(E, c) {
  const out = [];
  const intro = c.d.intro ? (Array.isArray(c.d.intro) ? c.d.intro : [c.d.intro]) : [];
  intro.forEach(t => out.push(E.L(t, 'control')));
  return out;
}
function explain(E, c, key = 'explain') {
  const t = c.data.variant?.[key] ?? c.d[key];
  if (!t) return [];
  return (Array.isArray(t) ? t : [t]).map(x => E.L(x));
}
function success(E, c) {
  const t = c.data.variant?.success ?? c.d.success;
  const out = [E.L(RIGHT)];
  if (t) (Array.isArray(t) ? t : [t]).forEach(x => out.push(E.L(x, x.startsWith?.('@') ? 'control' : 'control')));
  return out;
}

// ---- progressive clue types: where_in_world, who_am_i ----
const progressive = {
  init(E, c) {
    c.data.clues = c.d.clues.map(x => alt(c.r, x));
    c.data.shown = Math.min(E.tuning().initialClues, c.data.clues.length);
    c.data.accept = c.d.accept;
  },
  clueLines(E, c, from, to) {
    const out = [];
    for (let i = from; i < to; i++) out.push(E.L(`Clue ${i + 1}: ${c.data.clues[i]}`, speakerOf(c), { important: true }));
    return out;
  },
  present(E, c) {
    const out = introLines(E, c);
    out.push(...progressive.clueLines(E, c, 0, c.data.shown));
    out.push(E.L(c.d.prompt || (c.d.type === 'who_am_i' ? 'Who am I?' : 'Where in the world?')));
    return out;
  },
  repeat(E, c) {
    return [...progressive.clueLines(E, c, 0, c.data.shown), E.L(c.d.prompt || 'Your answer?')];
  },
  answer(E, c, text, m) {
    if (matchAny(text, c.data.accept)) {
      const extra = Math.max(0, c.data.shown - E.tuning().initialClues);
      return { kind: 'correct', lines: success(E, c), points: 130 - extra * 15 - c.hints * 10 - c.wrong * 5 };
    }
    if (!m.addressed) return { kind: 'ignored' };
    if (m.question && !/^(is it|its|it is|are we|is that|could it be|maybe)/.test(norm(text))) {
      return { kind: 'unknown', lines: [E.L('I can only confirm guesses on this one. Want another clue? Say hint.')] };
    }
    if (c.data.shown < c.data.clues.length) {
      c.data.shown++;
      return { kind: 'wrong', noAutoHint: true, lines: [E.L(WRONG), E.L('Next clue.'), ...progressive.clueLines(E, c, c.data.shown - 1, c.data.shown)] };
    }
    if (c.data.lastChance) return { kind: 'wrong', reveal: true, lines: [E.L(WRONG)] };
    c.data.lastChance = true;
    const hs = c.d.hints || [];
    const h = hs[c.hintIdx];
    if (h) { E.countHint(); return { kind: 'wrong', noAutoHint: true, lines: [E.L('Not it, and that was my last clue. One final nudge: ' + h + ' Last chance.')] }; }
    return { kind: 'wrong', noAutoHint: true, lines: [E.L('Not it, and that was my last clue. One more try.')] };
  },
  hint(E, c) {
    if (c.data.shown < c.data.clues.length) {
      c.data.shown++; E.countHint();
      return progressive.clueLines(E, c, c.data.shown - 1, c.data.shown);
    }
    return hintFrom(E, c);
  },
  reveal(E, c) {
    return [E.L(`The answer: ${c.d.answer}.`, 'control', { important: true }), ...explain(E, c)];
  },
  view(E, c) { return { clues: c.data.clues.slice(0, c.data.shown), totalClues: c.data.clues.length, prompt: c.d.prompt }; },
};

// ---- twenty questions ----
const twenty = {
  init(E, c) {
    c.data.limit = E.tuning().q20;
    c.data.used = 0;
    c.data.asked = new Set();
    c.data.log = [];
  },
  present(E, c) {
    const out = introLines(E, c);
    out.push(E.L(`You have ${c.data.limit} yes or no questions. Ask away. When you think you know, make your guess.`));
    return out;
  },
  repeat(E, c) {
    const out = [E.L(c.d.subject || c.d.title)];
    const known = c.data.log.slice(-5).map(l => `${l.q}: ${l.a}`);
    if (known.length) out.push(E.L(`Recent answers. ${known.join('. ')}.`));
    out.push(E.L(`${c.data.limit - c.data.used} questions left.`));
    return out;
  },
  answer(E, c, text, m) {
    if (matchAny(text, c.d.accept)) {
      return { kind: 'correct', lines: success(E, c), points: 80 + (c.data.limit - c.data.used) * 6 - c.hints * 15 };
    }
    let best = null, bestScore = 0;
    for (const f of c.d.facts) {
      const s = keywordScore(text, f.k);
      if (s > bestScore) { best = f; bestScore = s; }
    }
    const guessy = /^(is it|its|it is|we think|i think|our guess|we guess|maybe|could it be|it must be|is the answer)\b/.test(norm(text));
    if (!best) {
      if (!m.addressed) return { kind: 'ignored' };
      if (guessy || !m.question) {
        c.data.used++;
        c.data.log.push({ q: text, a: 'no' });
        const out = [E.L(['No, it\'s not that.', 'Negative. Not that.', 'Good guess, wrong answer.'])];
        if (c.data.used >= c.data.limit) return { kind: 'wrong', reveal: true, lines: out };
        out.push(...twenty.remain(E, c));
        return { kind: 'wrong', noAutoHint: c.wrong < 2, lines: out };
      }
      return { kind: 'unknown', lines: [E.L(['My files don\'t cover that. Try another yes or no question.', 'Can\'t answer that one. Rephrase it as a yes or no question.'])] };
    }
    const key = c.d.facts.indexOf(best);
    const reply = best.say || (best.a ? pick(c.r, YES) : pick(c.r, NO));
    if (c.data.asked.has(key)) return { kind: 'reply', lines: [E.L(`You asked that already. ${reply}`)] };
    c.data.asked.add(key);
    c.data.used++;
    c.data.log.push({ q: best.label || text, a: best.a === undefined ? reply : (best.a ? 'yes' : 'no') });
    const out = [E.L(reply, speakerOf(c))];
    if (c.data.used >= c.data.limit) {
      return { kind: 'wrong', reveal: true, lines: [...out, E.L('That was your last question.')] };
    }
    out.push(...twenty.remain(E, c));
    return { kind: 'reply', lines: out };
  },
  remain(E, c) {
    const left = c.data.limit - c.data.used;
    if ([10, 5, 3, 1].includes(left)) return [E.L(left === 1 ? 'One question left. Make it count.' : `${left} questions left.`)];
    return [];
  },
  hint(E, c) {
    const unasked = c.d.facts.map((f, i) => ({ f, i })).filter(x => x.f.hint && !c.data.asked.has(x.i));
    if (unasked.length) {
      const x = unasked[0];
      c.data.asked.add(x.i); E.countHint();
      return [E.L(`Free clue: ${x.f.hint}`)];
    }
    return hintFrom(E, c);
  },
  reveal(E, c) { return [E.L(`It was ${c.d.answer}.`, 'control', { important: true }), ...explain(E, c)]; },
  view(E, c) { return { questionsLeft: c.data.limit - c.data.used, limit: c.data.limit, log: c.data.log.slice(-6), prompt: c.d.subject }; },
};

// ---- options-based: two truths & a lie, odd one out, choose path ----
const twoTruths = {
  init(E, c) {
    let st;
    if (c.d.statements) st = shuffle(c.r, c.d.statements.map(s => ({ ...s, lie: !!s.lie, text: alt(c.r, s.text) })));
    else {
      const truths = shuffle(c.r, c.d.truths).slice(0, 2).map(t => ({ ...t, lie: false }));
      const lie = { ...pick(c.r, c.d.lies), lie: true };
      st = shuffle(c.r, [...truths, lie]);
    }
    c.data.st = st;
    c.data.misses = new Set();
  },
  stLines(E, c) {
    const who = speakerOf(c);
    return c.data.st.map((s, i) => E.L(`${['One', 'Two', 'Three'][i]}. ${s.text}`, who, { important: true }));
  },
  present(E, c) {
    return [...introLines(E, c), ...twoTruths.stLines(E, c), E.L(c.d.prompt || 'Two of those are true. One is a lie. Which is the lie?')];
  },
  repeat(E, c) { return [...twoTruths.stLines(E, c), E.L('Which one is the lie?')]; },
  answer(E, c, text, m) {
    const i = pickOption(text, c.data.st);
    const lieIdx = c.data.st.findIndex(s => s.lie);
    if (i === lieIdx) return { kind: 'correct', lines: [...success(E, c), ...(c.data.st[lieIdx].why ? [E.L(c.data.st[lieIdx].why)] : [])], points: c.wrong ? 50 : 110 - c.hints * 20 };
    if (!m.addressed) return { kind: 'ignored' };
    if (i < 0) return { kind: 'unknown', lines: [E.L('Which number? One, two, or three?')] };
    c.data.misses.add(i);
    if (c.wrong >= 1) return { kind: 'wrong', reveal: true, lines: [E.L(`Statement ${i + 1} checks out. That was your second miss.`)] };
    const why = c.data.st[i].proof ? ' ' + c.data.st[i].proof : '';
    return { kind: 'wrong', lines: [E.L(`Statement ${i + 1} is true.${why} One more shot.`)] };
  },
  hint: (E, c) => hintFrom(E, c),
  reveal(E, c) {
    const lieIdx = c.data.st.findIndex(s => s.lie);
    const s = c.data.st[lieIdx];
    return [E.L(`The lie was statement ${lieIdx + 1}: ${s.text}`, 'control', { important: true }), ...(s.why ? [E.L(s.why)] : []), ...explain(E, c)];
  },
  view(E, c) { return { options: c.data.st.map((s, i) => ({ label: `${i + 1}. ${s.text}`, value: `statement ${['one', 'two', 'three'][i]}`, crossed: c.data.misses.has(i) })) }; },
};

const oddOne = {
  init(E, c) {
    const n = Math.min(E.tuning().oddCount, c.d.fits.length + 1);
    const fits = shuffle(c.r, c.d.fits).slice(0, n - 1).map(x => ({ ...x, odd: false }));
    const odd = { ...pick(c.r, c.d.odd), odd: true };
    c.data.items = shuffle(c.r, [...fits, odd]);
    c.data.misses = new Set();
  },
  itemLines(E, c) {
    return [E.L(c.data.items.map((x, i) => `${['One', 'Two', 'Three', 'Four', 'Five'][i]}: ${x.label}.`).join(' '), speakerOf(c), { important: true })];
  },
  present(E, c) { return [...introLines(E, c), ...oddOne.itemLines(E, c), E.L(c.d.prompt || 'Which one is the odd one out?')]; },
  repeat(E, c) { return [...oddOne.itemLines(E, c), E.L(c.d.prompt || 'Which one is the odd one out?')]; },
  answer(E, c, text, m) {
    const i = pickOption(text, c.data.items);
    const oi = c.data.items.findIndex(x => x.odd);
    if (i === oi) return { kind: 'correct', lines: [...success(E, c), ...(c.data.items[oi].why ? [E.L(c.data.items[oi].why)] : [])], points: c.wrong ? 50 : 110 - c.hints * 20 };
    if (!m.addressed) return { kind: 'ignored' };
    if (i < 0) return { kind: 'unknown', lines: [E.L('Which item? Give me the number or name it.')] };
    c.data.misses.add(i);
    if (c.wrong >= 1) return { kind: 'wrong', reveal: true, lines: [E.L(WRONG)] };
    return { kind: 'wrong', lines: [E.L(`${c.data.items[i].label} fits the case. Try again.`)] };
  },
  hint: (E, c) => hintFrom(E, c),
  reveal(E, c) {
    const o = c.data.items.find(x => x.odd);
    return [E.L(`The odd one out: ${o.label}.`, 'control', { important: true }), ...(o.why ? [E.L(o.why)] : []), ...explain(E, c)];
  },
  view(E, c) { return { options: c.data.items.map((x, i) => ({ label: x.label, value: x.label, crossed: c.data.misses.has(i) })) }; },
};

const choosePath = {
  init(E, c) { c.data.opts = c.d.options; },
  optLines(E, c) { return c.data.opts.map((o, i) => E.L(`Option ${i + 1}: ${o.label}.`)); },
  present(E, c) {
    return [...introLines(E, c), ...choosePath.optLines(E, c), E.L(c.d.prompt || `${E.leadPlayer()}, ${E.players.length > 1 ? 'you two decide' : 'you decide'}. Which lead do we follow?`)];
  },
  repeat(E, c) { return [...choosePath.optLines(E, c), E.L('Which lead do we follow?')]; },
  choose(E, c, i) {
    const o = c.data.opts[i];
    E.route(c.d, o);
    c.data.chosen = i;
    return [E.L(o.say || `Following lead ${i + 1}.`)];
  },
  answer(E, c, text, m) {
    const i = pickOption(text, c.data.opts);
    if (i < 0) return m.addressed ? { kind: 'unknown', lines: [E.L('Which option? Say the number or the place.')] } : { kind: 'ignored' };
    if (!m.addressed) return { kind: 'ignored' };
    return { kind: 'correct', lines: choosePath.choose(E, c, i), points: 40 };
  },
  hint(E, c) { return [E.L(c.d.hintLine || 'There\'s no wrong choice here. Both leads crack the case. Pick the one that sounds more fun.')]; },
  reveal(E, c) { return choosePath.choose(E, c, 0); },
  view(E, c) { return { options: c.data.opts.map((o, i) => ({ label: o.label, value: `option ${['one', 'two', 'three'][i]}` })) }; },
};

// ---- codebreaker ----
const codebreaker = {
  init(E, c) {
    c.data.variant = c.d.variants ? pick(c.r, c.d.variants) : c.d;
  },
  present(E, c) {
    const v = c.data.variant;
    const out = introLines(E, c);
    (Array.isArray(v.prompt) ? v.prompt : [v.prompt]).forEach(t => out.push(E.L(t, v.speaker || speakerOf(c), { important: true })));
    out.push(E.L(v.ask || 'Crack it.'));
    return out;
  },
  repeat(E, c) {
    const v = c.data.variant;
    return [...(Array.isArray(v.prompt) ? v.prompt : [v.prompt]).map(t => E.L(t, v.speaker || speakerOf(c), { important: true })), E.L(v.ask || 'What does it say?')];
  },
  answer(E, c, text, m) {
    const v = c.data.variant;
    if (matchAny(text, v.accept)) return { kind: 'correct', lines: success(E, c), points: 120 - c.hints * 20 - c.wrong * 10 };
    if (!m.addressed) return { kind: 'ignored' };
    if (c.wrong >= 4) return { kind: 'wrong', reveal: true, lines: [E.L(WRONG)] };
    return { kind: 'wrong', lines: [E.L(WRONG)] };
  },
  hint: (E, c) => hintFrom(E, c, c.data.variant.hints || c.d.hints),
  reveal(E, c) { return [E.L(`It decodes to: ${c.data.variant.answer}.`, 'control', { important: true }), ...explain(E, c)]; },
  view(E, c) { return { prompt: c.data.variant.display || (Array.isArray(c.data.variant.prompt) ? c.data.variant.prompt.join(' ') : c.data.variant.prompt) }; },
};

// ---- deduction (possibly multi-part) ----
const deduction = {
  init(E, c) {
    c.data.parts = c.d.parts || [{ label: 'answer', accept: c.d.accept }];
    c.data.got = new Set();
  },
  present(E, c) { return [...introLines(E, c), E.L(c.d.question, 'control', { important: true })]; },
  repeat(E, c) {
    const out = [E.L(c.d.question, 'control', { important: true })];
    if (c.data.got.size) out.push(E.L(`You already have: ${[...c.data.got].map(i => c.data.parts[i].label).join(' and ')}.`));
    return out;
  },
  answer(E, c, text, m) {
    const newly = [];
    c.data.parts.forEach((p, i) => { if (!c.data.got.has(i) && matchAny(text, p.accept)) newly.push(i); });
    // wrong-suspect check for "who" parts
    const wrongWho = (c.d.decoys || []).some(dz => matchAny(text, dz)) && !newly.some(i => c.data.parts[i].who);
    if (!m.addressed && newly.length < c.data.parts.length - c.data.got.size) return { kind: 'ignored' };
    newly.forEach(i => c.data.got.add(i));
    if (c.data.got.size === c.data.parts.length && !wrongWho) {
      return { kind: 'correct', lines: success(E, c), points: 140 - c.hints * 20 - c.wrong * 15 };
    }
    if (newly.length) {
      const missing = c.data.parts.filter((p, i) => !c.data.got.has(i)).map(p => p.label);
      return { kind: 'partial', lines: [E.L(`Correct on the ${newly.map(i => c.data.parts[i].label).join(' and ')}. Now give me the ${missing.join(' and ')}.`)] };
    }
    if (c.wrong >= 3) return { kind: 'wrong', reveal: true, lines: [E.L(WRONG)] };
    const missing = c.data.parts.filter((p, i) => !c.data.got.has(i)).map(p => p.label);
    return { kind: 'wrong', lines: [E.L(wrongWho ? 'That suspect has an alibi that holds up. Think again.' : `${pick(c.r, WRONG)} I still need the ${missing.join(' and ')}.`)] };
  },
  hint: (E, c) => hintFrom(E, c),
  reveal(E, c) { return [E.L(c.d.answer, 'control', { important: true }), ...explain(E, c)]; },
  view(E, c) { return { prompt: E.fmt(c.d.question), parts: c.data.parts.map((p, i) => ({ label: p.label, got: c.data.got.has(i) })) }; },
};

// ---- interrogation ----
const interrogation = {
  init(E, c) {
    c.data.found = new Set();
    c.data.askedTopics = new Set();
    c.data.used = 0;
    c.data.max = E.tuning().interrogMax;
    c.data.keys = c.d.topics.filter(t => t.key).map(t => t.id);
  },
  present(E, c) {
    const out = introLines(E, c);
    if (c.d.opener) out.push(E.L(c.d.opener, c.d.character));
    out.push(E.L(`Your goal: ${c.d.goal} Ask ${E.cast(c.d.character)?.short || 'them'} anything. Say done when you're finished.`));
    return out;
  },
  repeat(E, c) {
    const out = [E.L(`You're questioning ${E.cast(c.d.character)?.name}. Goal: ${c.d.goal}`)];
    const got = c.d.topics.filter(t => c.data.found.has(t.id));
    if (got.length) out.push(E.L(`So far you've learned: ${got.map(t => t.note).join('; ')}.`));
    out.push(E.L(`You've found ${c.data.found.size} of ${c.data.keys.length} key facts.`));
    return out;
  },
  answer(E, c, text, m) {
    let best = null, bestScore = 0;
    for (const t of c.d.topics) {
      const s = keywordScore(text, t.k);
      if (s > bestScore) { best = t; bestScore = s; }
    }
    if (!best) {
      if (!m.addressed) return { kind: 'ignored' };
      c.data.used++;
      if (E.ai && text.length > 6) {
        const ch = E.cast(c.d.character) || {};
        const facts = c.d.topics.filter(t => !t.key || c.data.found.has(t.id)).map(t => t.say);
        const id = c.id;
        E.ai({ character: ch.name, role: ch.role, facts, question: text }).then(reply => {
          if (reply && E.cur && E.cur.id === id) E.say([E.L(reply, c.d.character)]);
          else if (E.cur && E.cur.id === id) E.say([E.L(pick(c.r, c.d.evasive || ['No comment.']), c.d.character)]);
        }).catch(() => {});
        return interrogation.checkMax(E, c, [], 'reply');
      }
      const ev = c.d.evasive || ['I don\'t see what that has to do with anything.', 'No comment.', 'Ask me something useful, detective.'];
      const out = [E.L(pick(c.r, ev), c.d.character)];
      return interrogation.checkMax(E, c, out, 'unknown');
    }
    c.data.used++;
    const again = c.data.askedTopics.has(best.id);
    c.data.askedTopics.add(best.id);
    const out = [E.L(again && best.again ? best.again : best.say, c.d.character, { important: true })];
    if (best.key && !c.data.found.has(best.id)) {
      c.data.found.add(best.id);
      out.push({ sfx: 'evidence' });
      const left = c.data.keys.filter(k => !c.data.found.has(k)).length;
      if (left === 0) {
        c.data.keysAll = c.hints === 0;
        return { kind: 'correct', lines: [...out, E.L(c.d.success || 'That\'s everything we needed. Good interrogation.')], points: 140 - c.hints * 20 - Math.max(0, c.data.used - c.data.keys.length * 2) * 5 };
      }
      out.push(E.L(left === 1 ? 'Noted. One more key fact to find.' : `Noted. ${left} key facts to go.`));
    }
    return interrogation.checkMax(E, c, out, 'reply');
  },
  checkMax(E, c, out, kind) {
    if (c.data.used >= c.data.max) {
      out.push(E.L('That\'s all the time we have with this witness.'));
      return { kind: 'wrong', reveal: true, lines: out };
    }
    return { kind, lines: out };
  },
  done(E, c) {
    const missing = c.d.topics.filter(t => t.key && !c.data.found.has(t.id));
    if (!missing.length) return { kind: 'correct', lines: [E.L('Interview closed.')], points: 100 };
    return { kind: 'wrong', reveal: true, lines: [E.L('Ending the interview.')] };
  },
  hint(E, c) {
    const missing = c.d.topics.filter(t => t.key && !c.data.found.has(t.id));
    if (!missing.length) return null;
    E.countHint();
    return [E.L(`Try asking about ${missing[0].hint}.`)];
  },
  reveal(E, c) {
    const missing = c.d.topics.filter(t => t.key && !c.data.found.has(t.id));
    if (!missing.length) return [];
    return [E.L('Here\'s what my file says you missed.'), ...missing.map(t => E.L(t.say, c.d.character, { important: true }))];
  },
  view(E, c) {
    return {
      character: c.d.character, goal: c.d.goal, found: c.d.topics.filter(t => c.data.found.has(t.id)).map(t => t.note),
      keysTotal: c.data.keys.length, questionsLeft: c.data.max - c.data.used,
      suggestions: c.d.topics.filter(t => !c.data.askedTopics.has(t.id) && t.ask).slice(0, 4).map(t => t.ask),
    };
  },
};

Engine.prototype.cast = function (id) { return this.m.cast?.[id]; };

export const HANDLERS = {
  where_in_world: progressive, who_am_i: progressive, twenty_questions: twenty, two_truths_lie: twoTruths,
  odd_one_out: oddOne, choose_path: choosePath, codebreaker, deduction, interrogation,
};

// For tests and tooling: compute every playable path of a mission at a tier.
export function enumeratePaths(m, tier) {
  const out = [];
  const walk = (queue, path) => {
    if (!queue.length) { out.push(path); return; }
    const [id, ...rest] = queue;
    const d = m.challenges[id];
    if (!d) throw new Error(`${m.id}: missing challenge ${id}`);
    const playing = (d.tier || 1) <= tier;
    if (d.type === 'choose_path') {
      const opts = playing ? d.options : [d.options[0]];
      opts.forEach(o => walk([...(o.then || []), ...rest], playing ? [...path, id] : path));
    } else walk(rest, playing ? [...path, id] : path);
  };
  walk(m.flow.slice(), []);
  return out;
}
