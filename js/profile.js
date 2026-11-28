// Persistent detective profiles, agency history, achievements, saved progress.
// Everything lives in localStorage. Every access is guarded: private mode can throw.

const KEY = 'wiow.v1';

export const RANKS = [
  [0, 'Rookie'], [600, 'Detective'], [1800, 'Senior Detective'],
  [3600, 'Special Agent'], [6000, 'Inspector'], [9000, 'Master Detective'],
];
export function rankFor(points) {
  let r = RANKS[0], next = null;
  for (let i = 0; i < RANKS.length; i++) if (points >= RANKS[i][0]) { r = RANKS[i]; next = RANKS[i + 1] || null; }
  return { name: r[1], floor: r[0], next: next ? { name: next[1], at: next[0] } : null };
}

// scope: team (every player earns it) or solo (the player who led the challenge)
export const ACHIEVEMENTS = [
  { id: 'first_case', name: 'Case Closed', desc: 'Solve your first case.', scope: 'team' },
  { id: 'all_five', name: 'Full Dossier', desc: 'Solve all five missions.', scope: 'team' },
  { id: 'rogues', name: 'Rogues\' Gallery', desc: 'Capture all five of The Chameleon\'s operatives.', scope: 'team' },
  { id: 'globetrotter', name: 'Globetrotter', desc: 'Visit 8 countries.', scope: 'team' },
  { id: 'no_hints', name: 'Sharp Minds', desc: 'Solve a case without a single hint.', scope: 'team' },
  { id: 'master_mind', name: 'Master Minds', desc: 'Solve a case on Master Detective.', scope: 'team' },
  { id: 'long_haul', name: 'Long Haul', desc: 'Complete a 60-minute mission.', scope: 'team' },
  { id: 'quick_draw', name: 'Quick Draw', desc: 'Complete a 15-minute mission.', scope: 'team' },
  { id: 'hot_streak', name: 'Hot Streak', desc: 'Get 5 answers right in a row.', scope: 'team' },
  { id: 'clutch', name: 'Clutch', desc: 'Nail the final showdown on the first try.', scope: 'team' },
  { id: 'lie_detector', name: 'Lie Detector', desc: 'Spot 5 lies on the first try.', scope: 'solo' },
  { id: 'codebreaker', name: 'Codebreaker', desc: 'Crack 5 codes.', scope: 'solo' },
  { id: 'twenty_ten', name: 'Ten Will Do', desc: 'Win Twenty Questions in 10 questions or fewer.', scope: 'solo' },
  { id: 'interrogator', name: 'Silver Tongue', desc: 'Find every key fact in an interrogation, no hints.', scope: 'solo' },
  { id: 'eagle_eye', name: 'Eagle Eye', desc: 'Spot 3 odd ones out on the first try.', scope: 'solo' },
  { id: 'lead_detective', name: 'Lead Detective', desc: 'Lead 10 first-try solves.', scope: 'solo' },
  { id: 'top_detective', name: 'Top Detective', desc: 'Win a competitive mission.', scope: 'solo' },
];

function blankPlayer(name) {
  return { name, points: 0, cases: 0, captured: [], countries: [], evidence: 0, correct: 0, wrong: 0, hints: 0, achievements: [], counters: {}, missions: [] };
}
function blank() {
  return { profiles: {}, agency: { history: [], captured: [], countries: [], solved: [] }, settings: {}, saved: null };
}

export class Store {
  constructor() { this.data = this.load(); }
  load() {
    try { const raw = localStorage.getItem(KEY); if (raw) return Object.assign(blank(), JSON.parse(raw)); } catch { /* ignore */ }
    return blank();
  }
  save() { try { localStorage.setItem(KEY, JSON.stringify(this.data)); } catch { /* storage full or blocked */ } }
  reset() { this.data = blank(); this.save(); }

  player(name) {
    if (!this.data.profiles[name]) this.data.profiles[name] = blankPlayer(name);
    return this.data.profiles[name];
  }
  get settings() { return this.data.settings; }
  setSettings(s) { this.data.settings = { ...this.data.settings, ...s }; this.save(); }
  saveProgress(snap) { this.data.saved = snap; this.save(); }
  clearProgress() { this.data.saved = null; this.save(); }

  // Apply a finished mission. Returns rank-ups and new achievements for narration.
  record(sum) {
    const a = this.data.agency;
    const rankUps = [], unlocked = [];
    a.history.push({ missionId: sum.missionId, date: sum.date, solved: sum.solved, points: sum.points });
    a.history = a.history.slice(-50);
    for (const c of sum.countries) if (!a.countries.includes(c)) a.countries.push(c);
    if (sum.solved) {
      if (!a.solved.includes(sum.missionId)) a.solved.push(sum.missionId);
      if (sum.captured && !a.captured.includes(sum.captured)) a.captured.push(sum.captured);
    }
    const winner = sum.mode === 'competitive' ? Object.entries(sum.playerPoints).sort((x, y) => y[1] - x[1])[0] : null;
    const isTie = winner && Object.values(sum.playerPoints).filter(v => v === winner[1]).length > 1;

    for (const name of sum.players) {
      const p = this.player(name);
      const before = rankFor(p.points).name;
      p.points += sum.playerPoints[name] || 0;
      p.evidence += sum.evidence;
      p.correct += sum.correct; p.wrong += sum.wrong; p.hints += sum.hints;
      for (const c of sum.countries) if (!p.countries.includes(c)) p.countries.push(c);
      if (sum.solved) {
        p.cases++;
        if (sum.captured && !p.captured.includes(sum.captured)) p.captured.push(sum.captured);
        if (!p.missions.includes(sum.missionId)) p.missions.push(sum.missionId);
      }
      // solo counters from challenges this player led
      const led = sum.results.filter(r => r.by === name);
      const bump = (k, n = 1) => { p.counters[k] = (p.counters[k] || 0) + n; };
      bump('lies', led.filter(r => r.type === 'two_truths_lie' && r.firstTry).length);
      bump('codes', led.filter(r => r.type === 'codebreaker' && r.outcome === 'solved').length);
      bump('odd', led.filter(r => r.type === 'odd_one_out' && r.firstTry).length);
      bump('leadFirst', led.filter(r => r.firstTry).length);

      const earn = id => {
        if (p.achievements.includes(id)) return;
        p.achievements.push(id);
        unlocked.push({ player: name, ...ACHIEVEMENTS.find(x => x.id === id) });
      };
      const finalRes = sum.results.find(r => r.final);
      if (sum.solved) earn('first_case');
      if (p.missions.length >= 5) earn('all_five');
      if (p.captured.length >= 5) earn('rogues');
      if (p.countries.length >= 8) earn('globetrotter');
      if (sum.solved && sum.hints === 0) earn('no_hints');
      if (sum.solved && sum.difficulty === 'master') earn('master_mind');
      if (sum.duration === 60) earn('long_haul');
      if (sum.duration === 15) earn('quick_draw');
      if (sum.bestStreak >= 5) earn('hot_streak');
      if (finalRes?.firstTry) earn('clutch');
      if (p.counters.lies >= 5) earn('lie_detector');
      if (p.counters.codes >= 5) earn('codebreaker');
      if (p.counters.odd >= 3) earn('eagle_eye');
      if (p.counters.leadFirst >= 10) earn('lead_detective');
      if (led.some(r => r.type === 'twenty_questions' && r.outcome === 'solved' && r.questions <= 10)) earn('twenty_ten');
      if (led.some(r => r.type === 'interrogation' && r.outcome === 'solved' && r.keysAll)) earn('interrogator');
      if (winner && !isTie && winner[0] === name) earn('top_detective');

      const after = rankFor(p.points).name;
      if (after !== before) rankUps.push({ player: name, from: before, to: after });
    }
    this.data.saved = null;
    this.save();
    return { rankUps, unlocked, winner: winner && !isTie ? winner[0] : null, tie: !!isTie };
  }
}
