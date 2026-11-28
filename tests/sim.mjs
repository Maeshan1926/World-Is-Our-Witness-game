// Headless simulation of every mission, every duration, every branch.
// Validates data integrity, no consecutive repeats, and that each mission resolves.
// Run: node tests/sim.mjs
import { Engine, enumeratePaths, DURATION_TIER } from '../js/engine.js';
import { MISSIONS } from '../js/missions/index.js';
import { matchAny } from '../js/matcher.js';

let failures = 0;
const fail = (...a) => { failures++; console.log('  FAIL', ...a); };

function answerFor(E, branchPick, rnd) {
  const c = E.cur;
  const d = c.d;
  const t = d.type;
  if (t === 'where_in_world' || t === 'who_am_i') return [`Control, I think it's ${d.accept[0]}`];
  if (t === 'codebreaker') return [`Control, ${c.data.variant.accept[0]}`];
  if (t === 'twenty_questions') {
    const qs = d.facts.slice(0, 3).map(f => `is it ${f.k[0]}?`);
    return [...qs, `Control, is it a ${d.accept[0]}?`];
  }
  if (t === 'two_truths_lie') {
    const i = c.data.st.findIndex(s => s.lie);
    return [`Control, the lie is number ${['one', 'two', 'three'][i]}`];
  }
  if (t === 'odd_one_out') {
    const i = c.data.items.findIndex(s => s.odd);
    return rnd() < 0.5 ? [`Control, number ${['one', 'two', 'three', 'four'][i]}`] : [`Control, it's ${c.data.items[i].k[0]}`];
  }
  if (t === 'choose_path') return [`Control, option ${['one', 'two', 'three'][branchPick % d.options.length]}`];
  if (t === 'interrogation') {
    const nonKey = d.topics.find(x => !x.key);
    const keys = d.topics.filter(x => x.key).map(x => `what about the ${x.k[0]}?`);
    return [`tell me about ${nonKey.k[0]}`, ...keys];
  }
  if (t === 'deduction') {
    const parts = c.data.parts.map(p => p.accept[0]);
    return [`Control, ${parts.join(' and ')}`];
  }
  throw new Error('no solver for ' + t);
}

function run(m, duration, branchPick, { wrongs = false, seed = 1, verbose = false } = {}) {
  let now = 0;
  const log = [];
  const io = {
    say: lines => { for (const l of lines) if (l.text) log.push(`${l.who}: ${l.text}`); return Promise.resolve(); },
    update: () => {}, interrupt: () => {},
  };
  const E = new Engine({ mission: m, settings: { duration, difficulty: 'detective', mode: branchPick % 2 ? 'competitive' : 'coop', players: ['Dad', 'Sienna'] }, io, seed, clock: () => now });
  E.start();
  const played = [];
  let guard = 0;
  const rnd = (() => { let x = seed; return () => (x = (x * 9301 + 49297) % 233280) / 233280; })();
  while (E.state !== 'complete' && guard++ < 200) {
    const c = E.cur;
    if (!c) { fail(m.id, 'no current challenge but not complete'); break; }
    played.push(c.id);
    if (wrongs && rnd() < 0.5 && !['choose_path', 'interrogation', 'twenty_questions'].includes(c.d.type)) {
      E.input('Control, banana republic');
      E.input('hint');
      E.input('repeat');
      if (E.cur !== c) continue;
    }
    const answers = answerFor(E, branchPick, rnd);
    for (const a of answers) {
      now += (globalThis.STEP || 50_000);
      if (E.cur !== c) break;
      E.input(a, { source: 'text' });
    }
    if (E.cur === c) {
      fail(m.id, `stuck on ${c.id} (${c.d.type}) after answers: ${answers.join(' | ')}`);
      if (verbose) console.log(log.slice(-6).join('\n'));
      E.input('skip');
    }
  }
  return { E, played, log };
}

for (const m of MISSIONS) {
  console.log(`\n${m.number}. ${m.title}`);
  // integrity
  const ids = new Set(Object.keys(m.challenges));
  const reachable = new Set();
  for (const id of m.flow) reachable.add(id);
  for (const d of Object.values(m.challenges)) for (const o of d.options || []) for (const t of o.then || []) { if (!ids.has(t)) fail('missing then', t); reachable.add(t); }
  for (const id of ids) if (!reachable.has(id)) fail('unreachable challenge', id);
  for (const [id, d] of Object.entries(m.challenges)) {
    if (!d.chapter) fail(id, 'no chapter');
    if ((d.tier || 1) > 1 && !d.brief) fail(id, 'tier>1 but no brief');
    if (d.travel && !m.locations.find(l => l.id === d.travel)) fail(id, 'bad travel', d.travel);
    if (d.character && !m.cast[d.character]) fail(id, 'bad character');
    if (d.speaker && !m.cast[d.speaker]) fail(id, 'bad speaker', d.speaker);
    if (d.type === 'interrogation' && !d.topics.some(t => t.key)) fail(id, 'no key topics');
    if (d.type === 'two_truths_lie' && d.statements && d.statements.filter(s => s.lie).length !== 1) fail(id, 'needs exactly one lie');
    for (const a of d.accept || []) if (!matchAny(a, d.accept)) fail(id, 'accept self-match', a);
  }
  if (!m.challenges[m.flow[m.flow.length - 1]].final) fail('last flow item should be final');
  // paths per tier
  for (const [dur, tier] of Object.entries(DURATION_TIER)) {
    const paths = enumeratePaths(m, tier);
    for (const p of paths) {
      const types = p.map(id => m.challenges[id].type);
      for (let i = 1; i < types.length; i++) if (types[i] === types[i - 1]) fail(`${dur}min repeat ${types[i]} at ${p[i - 1]}>${p[i]}`);
      const chapters = new Set(p.map(id => m.challenges[id].chapter));
      if (dur === '45' && p.length < 8) fail(`45min path only ${p.length} challenges`);
      if (chapters.size < 3) fail(`${dur}min covers only ${chapters.size} chapters`);
    }
    console.log(`  ${dur}min: ${paths.map(p => p.length).join('/')} challenges; types ${[...new Set(paths.flatMap(p => p.map(id => m.challenges[id].type)))].length}`);
  }
  const full = enumeratePaths(m, 4);
  const typesFull = new Set(full.flatMap(p => p.map(id => m.challenges[id].type)));
  if (typesFull.size < 8) fail('only', typesFull.size, 'challenge types');
  // simulate
  for (const dur of [15, 30, 45, 60]) {
    for (const branch of [0, 1]) {
      for (const wrongs of [false, true]) {
        const { E, played } = run(m, dur, branch, { wrongs, seed: dur * 7 + branch });
        if (E.state !== 'complete') fail(`sim ${dur}/${branch} incomplete`);
        const s = E.summaryData;
        for (let i = 1; i < played.length; i++) if (m.challenges[played[i]].type === m.challenges[played[i - 1]].type) fail(`sim repeat ${played[i - 1]}>${played[i]}`);
        if (!wrongs && !s.solved) fail(`sim ${dur}/${branch} not solved`);
        if (!wrongs && dur === 45 && branch === 0) console.log(`  sim 45min: played ${played.length} [${played.join(',')}], points ${s.points}, evidence ${s.evidence}, countries ${s.countries.join('/')}, ${s.minutes}m`);
      }
    }
  }
}
console.log(failures ? `\n${failures} FAILURES` : '\nALL CHECKS PASSED');
process.exit(failures ? 1 : 0);
