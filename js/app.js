import { Engine, CHAPTER_NAMES, TYPE_LABEL, DIFFICULTY } from './engine.js';
import { MISSIONS, CATEGORIES } from './missions/index.js';
import { Voice, voiceCapabilities } from './voice.js';
import { Audio } from './audio.js';
import { Store, rankFor, ACHIEVEMENTS } from './profile.js';
import { WORLD_PATH } from './worldpath.js';

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const CONTROL_VOICE = { gender: 'm', accent: ['en-GB', 'en-AU', 'en-IE', 'en-US'], pitch: 1, rate: 0.95 };

const store = new Store();
const voice = new Voice();
const audio = new Audio();
const caps = voiceCapabilities();
const params = new URLSearchParams(location.search);
const TEST = params.has('test');

const DEFAULTS = {
  p1: 'Dad', p2: 'Sienna', duration: 45, difficulty: 'detective', mode: 'coop', category: 'any', missionId: 'diamond',
  narration: true, rate: 0.95, listenMode: 'auto', wakeWord: true, recLang: 'en-US', music: true, musicVol: 0.5, sfx: true,
  keepAwake: true, steering: false, ai: false, controlVoice: '', carMode: false,
};
const S = () => ({ ...DEFAULTS, ...store.settings });
if (TEST) { store.setSettings({ narration: false, music: false, sfx: false, listenMode: 'typing' }); voice.fast = true; }

function listenMode() {
  const m = S().listenMode;
  if (m !== 'auto') return m === 'handsfree' && !caps.stt ? 'typing' : m;
  if (!caps.stt) return 'typing';
  return caps.handsFreeReliable ? 'handsfree' : 'ptt';
}

// ---------------------------------------------------------------- navigation
function go(id) {
  $$('.screen').forEach(s => s.classList.toggle('active', s.id === id));
  if (id === 'home') renderHome();
  if (id === 'setup') renderSetup();
  if (id === 'files') renderFiles();
  if (id === 'settings') renderSettings();
  document.body.classList.toggle('car', id === 'play' && S().carMode);
}
$$('[data-go]').forEach(b => b.addEventListener('click', () => go(b.dataset.go)));

function toast(msg, ms = 2600) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), ms);
}

// ---------------------------------------------------------------- home
$('#homeLand').setAttribute('d', WORLD_PATH);
$('#land').setAttribute('d', WORLD_PATH);
function renderHome() {
  const s = S();
  const names = [s.p1, s.p2].filter(Boolean);
  $('#homeRanks').innerHTML = names.map(n => {
    const p = store.data.profiles[n];
    return `<span class="rank-chip">${esc(n)} · ${esc(rankFor(p?.points || 0).name)}</span>`;
  }).join('');
  const saved = store.data.saved;
  const m = saved && MISSIONS.find(x => x.id === saved.missionId);
  $('#btnResume').classList.toggle('hidden', !m);
  if (m) $('#btnResume').textContent = `Resume: ${m.title}, chapter ${saved.chapter}`;
}
$('#btnNew').onclick = () => { unlockMedia(); go('setup'); };
$('#btnFiles').onclick = () => go('files');
$('#btnSettings').onclick = () => go('settings');
$('#btnResume').onclick = () => { unlockMedia(); resumeMission(); };

// ---------------------------------------------------------------- setup
function renderSetup() {
  const s = S();
  $('#p1').value = s.p1; $('#p2').value = s.p2;
  $$('.chips').forEach(ch => {
    const key = ch.dataset.key;
    ch.querySelectorAll('button').forEach(b => b.classList.toggle('on', String(s[key]) === b.dataset.v));
  });
  const solved = store.data.agency.solved;
  const list = MISSIONS.filter(m => s.category === 'any' || m.category === s.category);
  if (!list.find(m => m.id === s.missionId) && list[0]) store.setSettings({ missionId: list[0].id });
  const sel = S().missionId;
  $('#missionList').innerHTML = list.map(m => `
    <button class="mission ${m.id === sel ? 'on' : ''}" data-id="${m.id}">
      <div class="num">Case ${m.number} · ${esc(CATEGORIES[m.category])}</div>
      <h3>${esc(m.title)}</h3><p>${esc(m.tagline)}</p>
      ${solved.includes(m.id) ? '<span class="stamp">Solved</span>' : ''}
    </button>`).join('') + `<button class="btn" id="btnSurprise">Surprise me</button>`;
  $$('.mission').forEach(b => b.onclick = () => { store.setSettings({ missionId: b.dataset.id }); renderSetup(); });
  $('#btnSurprise').onclick = () => {
    const pool = list.filter(m => !solved.includes(m.id));
    const pickFrom = pool.length ? pool : list;
    store.setSettings({ missionId: pickFrom[Math.floor(Math.random() * pickFrom.length)].id });
    renderSetup();
    toast('Case file selected.');
  };
  const lm = listenMode();
  $('#voiceStatus').innerHTML = {
    handsfree: '<b>Hands-free voice is on.</b> Control listens after it speaks. Discuss freely, then start your answer with <b>"Control…"</b>',
    ptt: `<b>Push-to-talk.</b> ${caps.iOS ? 'On iPhone, Safari stops listening after each phrase, so the passenger taps the big red button to answer. ' : ''}Commands like "repeat" and "hint" work any time.`,
    typing: '<b>Voice input isn\'t available in this browser.</b> Control still narrates. The passenger types answers or taps options. For voice input, use Safari on iPhone or Chrome.',
  }[lm];
}
$$('.chips').forEach(ch => ch.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const v = ch.dataset.key === 'duration' ? Number(b.dataset.v) : b.dataset.v;
  store.setSettings({ [ch.dataset.key]: v });
  renderSetup();
}));
$('#p1').onchange = e => store.setSettings({ p1: e.target.value.trim() || 'Dad' });
$('#p2').onchange = e => store.setSettings({ p2: e.target.value.trim() });
$('#btnStart').onclick = () => { unlockMedia(); store.setSettings({ p1: $('#p1').value.trim() || 'Dad', p2: $('#p2').value.trim() }); startMission(); };
$('#btnMicTest').onclick = async () => {
  unlockMedia();
  applySettings();
  await voice.speak('Control here. Can you hear me? Say something after the beep.', 'control', CONTROL_VOICE);
  if (!caps.stt) { toast('This browser can speak, but cannot listen. Use typing.'); return; }
  audio.sfx('listen');
  toast('Listening…', 5000);
  const r = await voice.listen({ onInterim: t => toast(`Hearing: ${t}`, 5000) });
  if (r.error && !r.text) { toast(`Microphone problem: ${r.error}. Check browser permissions and Siri & Dictation.`, 6000); return; }
  toast(`I heard: ${r.text || 'nothing'}`, 4000);
  await voice.speak(r.text ? `I heard: ${r.text}. We're good to go.` : 'I didn\'t catch anything. Try again closer to the phone.', 'control', CONTROL_VOICE);
};

// ---------------------------------------------------------------- media unlock & settings
let unlocked = false;
function unlockMedia() {
  if (unlocked) return;
  unlocked = true;
  voice.unlock();
  audio.ensure();
}
function applySettings() {
  const s = S();
  voice.enabled = s.narration;
  voice.rate = s.rate;
  voice.lang = s.recLang;
  if (voice.controlVoiceName !== s.controlVoice) voice.resetCast();
  voice.controlVoiceName = s.controlVoice;
  audio.musicOn = s.music;
  audio.sfxOn = s.sfx;
  audio.musicVol = s.musicVol;
  audio.applyGain();
}

// ---------------------------------------------------------------- director (sequenced output)
const director = {
  queue: [], running: false,
  say(lines) {
    this.queue.push(...lines);
    if (!this.running) this.run();
    return Promise.resolve();
  },
  async run() {
    this.running = true;
    stopListening();
    setStatus('speaking');
    while (this.queue.length) {
      const l = this.queue.shift();
      try { await this.play(l); } catch (e) { console.error(e); }
    }
    this.running = false;
    onIdle();
  },
  async play(l) {
    if (l.music) { audio.setMood(l.music); return; }
    if (l.sfx) { const ms = audio.sfx(l.sfx); if (ms && voice.enabled && !TEST) await wait(Math.min(ms, 700)); return; }
    if (l.chapter) { renderChapters(l.chapter); return; }
    if (l.travel) { travel(l.travel); return; }
    if (l.complete) { finishMission(l.complete); return; }
    if (l.text) {
      const isChar = l.who && l.who !== 'control';
      showCaption(l.who, l.text);
      logLine(whoName(l.who), l.text);
      audio.duck(isChar || l.important ? 0 : 0.3);
      const prof = isChar ? (mission?.cast[l.who]?.voice || CONTROL_VOICE) : CONTROL_VOICE;
      await voice.speak(l.text, l.who || 'control', prof);
      audio.duck(1);
    }
  },
  interrupt() {
    this.queue = this.queue.filter(l => l.complete);
    voice.cancel();
  },
};
const wait = ms => new Promise(r => setTimeout(r, ms));

// ---------------------------------------------------------------- game session
let engine = null, mission = null, lastDone = -1, lastActivity = Date.now(), nudged = 0, wakeLock = null, recorded = false;
let lastView = null;

function makeEngine(m, settings, seed) {
  const io = {
    say: lines => director.say(lines),
    update: v => render(v),
    interrupt: () => director.interrupt(),
    quit: () => {},
  };
  const e = new Engine({ mission: m, settings, io, profile: { history: store.data.agency.history }, seed });
  if (S().ai) e.ai = aiAsk;
  if (TEST) window.__engine = e;
  return e;
}

async function aiAsk(payload) {
  try {
    const r = await fetch('/api/control', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(payload) });
    if (!r.ok) return null;
    return (await r.json()).reply || null;
  } catch { return null; }
}

function sessionSettings() {
  const s = S();
  return { duration: s.duration, difficulty: s.difficulty, mode: s.mode, players: [s.p1 || 'Dad', s.p2].filter(Boolean), wakeWord: s.wakeWord };
}

function enterPlay(m) {
  mission = m;
  recorded = false;
  lastDone = -1;
  applySettings();
  voice.resetCast();
  $('#log').innerHTML = '';
  $('#routes').innerHTML = ''; $('#pins').innerHTML = '';
  prevLoc = null;
  go('play');
  renderChapters(0);
  keepAwake(true);
  setupMediaSession();
  lastActivity = Date.now(); nudged = 0;
}

function startMission() {
  const m = MISSIONS.find(x => x.id === S().missionId) || MISSIONS[0];
  enterPlay(m);
  engine = makeEngine(m, sessionSettings());
  if (m.start) travel(m.start, true);
  engine.start();
}

function resumeMission() {
  const snap = store.data.saved;
  const m = snap && MISSIONS.find(x => x.id === snap.missionId);
  if (!m) return;
  enterPlay(m);
  engine = makeEngine(m, snap.settings, snap.seed);
  engine.restore(snap);
  snap.visited.forEach((id, i) => travel(id, true, i === snap.visited.length - 1));
  renderChapters(snap.chapter);
  engine.resumeFromSnapshot();
}

function finishMission(summary) {
  if (!recorded) recordSummary(summary);
  stopListening();
  keepAwake(false);
}

function recordSummary(summary) {
  recorded = true;
  const res = store.record(summary);
  lastResult = { summary, res };
  const lines = [];
  if (res.winner) lines.push({ who: 'control', text: `Final score: ${summary.players.map(p => `${p}, ${summary.playerPoints[p]}`).join('. ')}. Top detective: ${res.winner}.` });
  else if (summary.mode === 'competitive') lines.push({ who: 'control', text: 'Final score: a dead heat. Rematch on the drive home?' });
  for (const r of res.rankUps) lines.push({ sfx: 'achievement' }, { who: 'control', text: `Promotion. ${r.player}, you are now ${r.to}.` });
  for (const a of res.unlocked.slice(0, 4)) lines.push({ sfx: 'achievement' }, { who: 'control', text: `${a.player} unlocked ${a.name}. ${a.desc}` });
  if (res.unlocked.length > 4) lines.push({ who: 'control', text: `Plus ${res.unlocked.length - 4} more achievements in your detective files.` });
  renderDebrief();
  go('debrief');
  if (lines.length) director.say(lines);
}
let lastResult = null;

// ---------------------------------------------------------------- input
function submit(text, meta = {}) {
  text = String(text || '').trim();
  if (!text || !engine) return;
  lastActivity = Date.now(); nudged = 0;
  director.interrupt();
  showCaption('you', text);
  const res = engine.input(text, meta);
  logLine(meta.handsfree ? 'Heard' : 'You', text, res.kind === 'ignored');
  if (res.kind === 'ignored') {
    showCaption('you', `${text}  (overheard. Start with "Control" to answer)`);
    if (!director.running) onIdle();
  }
}

$('#typeForm').onsubmit = e => { e.preventDefault(); const v = $('#typeInput').value; $('#typeInput').value = ''; unlockMedia(); submit(v, { source: 'text' }); };
const cmd = c => () => { unlockMedia(); submit(c, { source: 'button' }); };
$('#btnRepeat').onclick = cmd('repeat');
$('#btnHint').onclick = cmd('hint');
$('#btnRecap').onclick = cmd('recap');
$('#btnPause').onclick = () => { unlockMedia(); submit(engine?.state === 'paused' ? 'continue' : 'pause', { source: 'button' }); };
let skipArmed = 0;
$('#btnSkip').onclick = () => {
  if (Date.now() - skipArmed < 3000) { skipArmed = 0; submit('skip', { source: 'button' }); return; }
  skipArmed = Date.now(); toast('Tap skip again to reveal the answer.');
};
$('#btnEvidence').onclick = () => openSheet('evidence');
$('#btnSuspects').onclick = () => openSheet('suspects');
$('#btnCar').onclick = () => { store.setSettings({ carMode: !S().carMode }); document.body.classList.toggle('car', S().carMode); $('#btnCar').classList.toggle('on', S().carMode); };
$('#btnExit').onclick = () => openSheet('menu');
$('#challenge').addEventListener('click', e => {
  const b = e.target.closest('[data-say]');
  if (b) { unlockMedia(); submit(b.dataset.say, { source: 'button' }); }
});

// mic: push-to-talk, or barge-in during hands-free
let listening = false, sttFails = 0, forcedPTT = false;
$('#btnMic').onclick = async () => {
  unlockMedia();
  if (listenMode() === 'typing') { $('#typeInput').focus(); return; }
  if (listening) { stopListening(); return; }
  director.interrupt();
  await listenOnce(false);
};
async function listenOnce(handsfree) {
  if (!engine || listening) return;
  listening = true;
  setStatus('listening');
  audio.sfx('listen');
  audio.duck(0.15);
  const r = await voice.listen({ onInterim: t => { lastActivity = Date.now(); showCaption('you', t + ' …'); } });
  listening = false;
  audio.duck(1);
  if (r.error && ['not-allowed', 'service-not-allowed', 'unsupported', 'start-failed', 'audio-capture'].includes(r.error)) {
    sttFails++;
    if (handsfree && sttFails >= 2 && !forcedPTT) {
      forcedPTT = true;
      toast('Hands-free listening isn\'t available here. Passenger: tap the red button to answer.', 6000);
      director.say([{ who: 'control', text: 'I can\'t keep the microphone open on this device. Passenger, tap the red button when you want to answer.' }]);
    } else if (!handsfree) toast(`Microphone unavailable (${r.error}). Allow mic access, or type instead.`, 5000);
  } else sttFails = 0;
  if (r.text) submit(r.text, { source: 'voice', handsfree });
  else if (!director.running) { setStatus(engine?.state === 'paused' ? 'paused' : 'idle'); if (handsfree) setTimeout(onIdle, 400); }
}
function stopListening() { if (listening) { voice.stopListening(); listening = false; } }

function handsFreeActive() { return listenMode() === 'handsfree' && !forcedPTT; }
function onIdle() {
  if (!engine) return;
  const st = engine.state;
  setStatus(st === 'paused' ? 'paused' : st === 'complete' ? 'idle' : 'idle');
  if (handsFreeActive() && (st === 'awaiting' || st === 'paused') && !director.running && !listening && $('#play').classList.contains('active')) {
    setTimeout(() => { if (!director.running && !listening) listenOnce(true); }, 250);
  }
}

// silence nudges, so the car never sits in dead air
setInterval(() => {
  if (!engine || engine.state !== 'awaiting' || director.running || !$('#play').classList.contains('active')) return;
  const idle = Date.now() - lastActivity;
  if (idle > 90000 && nudged === 0) { nudged = 1; stopListening(); engine.nudge(1); }
  else if (idle > 180000 && nudged === 1) { nudged = 2; lastActivity = Date.now(); stopListening(); engine.nudge(2); }
}, 5000);

// ---------------------------------------------------------------- rendering
function whoName(who) {
  if (!who || who === 'control') return 'Control';
  if (who === 'you') return 'You';
  return mission?.cast[who]?.name || who;
}
function showCaption(who, text) {
  const c = $('#caption');
  c.classList.toggle('char', !!who && who !== 'control' && who !== 'you');
  c.classList.toggle('you', who === 'you');
  $('#capWho').textContent = whoName(who);
  $('#capText').textContent = text;
  $('#orbLabel').textContent = who === 'you' ? 'Heard you' : whoName(who).split(' ').slice(-1)[0];
}
function logLine(who, text, over) {
  const p = document.createElement('p');
  if (over) p.className = 'over';
  p.innerHTML = `<b>${esc(who)}:</b> ${esc(text)}`;
  const log = $('#log');
  log.appendChild(p);
  while (log.children.length > 200) log.firstChild.remove();
  log.scrollTop = log.scrollHeight;
}
function setStatus(st) {
  document.body.classList.remove('st-speaking', 'st-listening', 'st-paused', 'st-idle');
  document.body.classList.add('st-' + st);
  const mic = $('#btnMic');
  mic.classList.toggle('listening', st === 'listening');
  mic.classList.toggle('speaking', st === 'speaking');
  const lm = listenMode();
  $('#micLabel').textContent = st === 'listening' ? 'Listening…' : st === 'speaking' ? 'Tap to interrupt' : lm === 'typing' ? 'Type below' : handsFreeActive() ? 'Hands-free' : 'Tap to talk';
  if (st === 'listening') $('#orbLabel').textContent = 'Listening';
  if (st === 'paused') $('#orbLabel').textContent = 'Paused';
  $('#btnPause').classList.toggle('on', engine?.state === 'paused');
  $('#btnPause').querySelector('span').textContent = engine?.state === 'paused' ? 'Resume' : 'Pause';
}
function renderChapters(n) {
  $('#chapters').innerHTML = CHAPTER_NAMES.map((c, i) => `<div class="${i + 1 < n ? 'done' : i + 1 === n ? 'now' : ''}" title="${c}"></div>`).join('');
}
const fmtTime = ms => `${Math.floor(ms / 60000)}:${String(Math.floor(ms / 1000) % 60).padStart(2, '0')}`;

function render(v) {
  lastView = v;
  $('#chapName').textContent = v.chapter ? `Ch ${v.chapter} · ${v.chapterName}` : mission?.title || '';
  $('#clock').textContent = `${fmtTime(v.elapsed)} / ${v.duration}:00`;
  $('#score').textContent = v.mode === 'competitive' ? v.players.map(p => `${p} ${v.playerPoints[p]}`).join(' · ') : `${v.points} pts`;
  $('#evCount').textContent = v.evidence.length;
  $('#btnCar').classList.toggle('on', S().carMode);
  renderChallenge(v.challenge);
  if (engine && v.done !== lastDone && v.state !== 'complete') {
    lastDone = v.done;
    store.saveProgress(engine.snapshot());
  }
}

function renderChallenge(c) {
  const el = $('#challenge');
  if (!c) { el.innerHTML = ''; return; }
  const lead = c.lead && lastView?.players.length > 1 ? `<span class="lead">Lead: ${esc(c.lead)}</span>` : '';
  let body = '';
  const t = c.type;
  if (t === 'where_in_world' || t === 'who_am_i') {
    body = `<ol>${c.clues.map(x => `<li>${esc(x)}</li>`).join('')}</ol><div class="qa">${c.clues.length} of ${c.totalClues} clues · say "hint" for the next</div>`;
  } else if (t === 'twenty_questions') {
    body = `<div class="prompt">${esc(c.prompt)}</div><div class="counter">${c.questionsLeft} questions left</div>${c.log.map(l => `<div class="qa">${esc(l.q)} <b>${esc(l.a)}</b></div>`).join('')}`;
  } else if (t === 'two_truths_lie' || t === 'odd_one_out' || t === 'choose_path') {
    const ask = t === 'two_truths_lie' ? 'Which one is the lie?' : t === 'odd_one_out' ? 'Which one doesn\'t belong?' : 'Which lead?';
    const say = o => (t === 'two_truths_lie' ? `${o.value} is the lie` : t === 'odd_one_out' ? `the odd one out is ${o.value}` : o.value);
    body = `<div class="qa">${ask}</div><div class="opts">${c.options.map(o => `<button class="opt ${o.crossed ? 'crossed' : ''}" data-say="${esc(say(o))}">${esc(o.label)}</button>`).join('')}</div>`;
  } else if (t === 'codebreaker') {
    body = `<div class="prompt">${esc(c.prompt)}</div>`;
  } else if (t === 'deduction') {
    body = `<div class="prompt">${esc(c.prompt)}</div>${c.evidence.length ? `<details class="evlist"><summary>Evidence (${c.evidence.length})</summary><ul>${c.evidence.map(e => `<li>${esc(e)}</li>`).join('')}</ul></details>` : ''}<div class="parts">${c.parts.length > 1 ? c.parts.map(p => `<span class="${p.got ? 'got' : ''}">${p.got ? '✓ ' : ''}${esc(p.label)}</span>`).join('') : ''}</div>`;
  } else if (t === 'interrogation') {
    const ch = mission.cast[c.character];
    body = `<div class="qa"><b>${esc(ch?.name)}</b>, ${esc(ch?.role)}</div><div class="qa">Goal: ${esc(c.goal)}</div>
      <div class="counter">${c.found.length} / ${c.keysTotal} key facts · ${c.questionsLeft} questions left</div>
      ${c.heard.map(h => `<div class="said">“${esc(h)}”</div>`).join('')}
      <div class="sugg">${c.suggestions.map(s => `<button data-say="${esc(s)}">${esc(s)}</button>`).join('')}<button data-say="done">Done</button></div>`;
  }
  const intro = c.intro && t !== 'interrogation' ? `<p class="intro">${esc(c.intro)}</p>` : '';
  el.innerHTML = `${lead}<div class="type">${esc(c.typeLabel)}</div><h3>${esc(c.title)}</h3>${intro}${body}`;
  if (c.id !== renderChallenge.last) { el.scrollTop = 0; renderChallenge.last = c.id; } else el.scrollTop = el.scrollHeight;
}

// ---------------------------------------------------------------- map
let prevLoc = null;
function proj(l) { return [(l.lon + 180) / 360 * 1000, (90 - l.lat) / 180 * 500]; }
function travel(id, instant = false, last = true) {
  const loc = mission?.locations.find(l => l.id === id);
  if (!loc) return;
  const [x, y] = proj(loc);
  const pins = $('#pins');
  pins.querySelectorAll('.pin').forEach(p => p.classList.add('old'));
  if (prevLoc && prevLoc.id !== id) {
    const [px, py] = proj(prevLoc);
    const mx = (px + x) / 2, my = Math.min(py, y) - Math.abs(px - x) * 0.25 - 8;
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', `M${px} ${py} Q${mx} ${my} ${x} ${y}`);
    path.setAttribute('class', instant ? 'route' : 'route anim');
    $('#routes').appendChild(path);
  }
  if (!pins.querySelector(`[data-id="${id}"]`)) {
    const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    c.setAttribute('cx', x); c.setAttribute('cy', y); c.setAttribute('r', 5); c.setAttribute('class', 'pin'); c.dataset.id = id;
    pins.appendChild(c);
  } else pins.querySelector(`[data-id="${id}"]`).classList.remove('old');
  prevLoc = loc;
  if (last) { $('#mapLabel').textContent = `${loc.name}, ${loc.country}`; zoomMap(instant); }
}
function zoomMap(instant) {
  const locs = (engine?.visited?.length ? engine.visited : [prevLoc?.id]).map(id => mission.locations.find(l => l.id === id)).filter(Boolean);
  if (prevLoc && !locs.includes(prevLoc)) locs.push(prevLoc);
  const pts = locs.map(proj);
  let x0 = Math.min(...pts.map(p => p[0])), x1 = Math.max(...pts.map(p => p[0]));
  let y0 = Math.min(...pts.map(p => p[1])), y1 = Math.max(...pts.map(p => p[1]));
  const box = $('#map').getBoundingClientRect();
  const aspect = box.width && box.height ? box.width / box.height : 4;
  let w = Math.max(x1 - x0 + 120, 160), h = Math.max(y1 - y0 + 60, 60);
  if (w / h > aspect) h = w / aspect; else w = h * aspect;
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  const target = [cx - w / 2, cy - h / 2, w, h];
  const svg = $('#map');
  const from = (svg.getAttribute('viewBox') || '0 0 1000 500').split(' ').map(Number);
  if (instant) { svg.setAttribute('viewBox', target.join(' ')); return; }
  const t0 = performance.now();
  const step = now => {
    const k = Math.min(1, (now - t0) / 1400), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
    svg.setAttribute('viewBox', from.map((f, i) => f + (target[i] - f) * e).join(' '));
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

// ---------------------------------------------------------------- sheets
function openSheet(kind) {
  const body = $('#sheetBody');
  if (kind === 'evidence') {
    const ev = engine?.evidence || [];
    body.innerHTML = `<h3>Evidence Board</h3>${ev.length ? `<div class="board">${ev.map((e, i) => `<div class="note" style="--rot:${(i % 3 - 1) * 1.5}deg"><b>${esc(e.name)}</b>${esc(e.note)}</div>`).join('')}</div>` : '<p>Nothing pinned yet.</p>'}`;
  } else if (kind === 'suspects') {
    const solvedCase = engine?.state === 'complete';
    body.innerHTML = `<h3>Suspect Dossiers</h3>${(mission?.suspects || []).map(id => {
      const c = mission.cast[id];
      return `<div class="dossier"><span class="stamp">Classified</span><h4>${esc(c.name)}</h4><div class="role">${esc(c.role)}</div><p>${esc(c.dossier || '')} <span class="redact" style="width:${40 + (id.length * 9) % 50}px"></span></p></div>`;
    }).join('')}${solvedCase ? '' : '<p class="fine">Control never changes the solution mid-case. Trust the evidence.</p>'}`;
  } else if (kind === 'menu') {
    body.innerHTML = `<h3>Mission Menu</h3>
      <div style="display:grid;gap:10px">
      <button class="btn" data-act="pause">${engine?.state === 'paused' ? 'Resume mission' : 'Pause mission'}</button>
      <button class="btn" data-act="help">What can I say?</button>
      <button class="btn" data-act="settings">Settings</button>
      <button class="btn primary" data-act="exit">Save and exit to menu</button></div>
      <p class="fine">Progress saves after every challenge.</p>`;
    body.querySelectorAll('[data-act]').forEach(b => b.onclick = () => {
      closeSheet();
      const a = b.dataset.act;
      if (a === 'pause') submit(engine?.state === 'paused' ? 'continue' : 'pause', { source: 'button' });
      if (a === 'help') submit('help', { source: 'button' });
      if (a === 'settings') { exitPlay(); go('settings'); }
      if (a === 'exit') { exitPlay(); go('home'); }
    });
  }
  $('#sheet').classList.add('open');
}
function closeSheet() { $('#sheet').classList.remove('open'); }
$('#sheetClose').onclick = closeSheet;
$('#sheet').onclick = e => { if (e.target.id === 'sheet') closeSheet(); };

function exitPlay() {
  if (engine && engine.state !== 'complete') {
    if (engine.state !== 'paused') engine.pause();
    store.saveProgress(engine.snapshot());
  }
  director.interrupt();
  stopListening();
  audio.stop();
  keepAwake(false);
  engine = null;
  document.body.classList.remove('car');
}

// ---------------------------------------------------------------- debrief
function renderDebrief() {
  const { summary: s, res } = lastResult;
  const m = MISSIONS.find(x => x.id === s.missionId);
  const answered = s.correct + s.wrong;
  const acc = answered ? Math.round((s.correct / answered) * 100) : 100;
  const players = s.players.map(name => {
    const p = store.player(name);
    const r = rankFor(p.points);
    const pct = r.next ? Math.round(((p.points - r.floor) / (r.next.at - r.floor)) * 100) : 100;
    return `<p><b>${esc(name)}</b>: ${esc(r.name)} · ${p.points} pts${s.mode === 'competitive' ? ` (+${s.playerPoints[name]})` : ''}</p>
      <div class="progress"><i style="width:${pct}%"></i></div>${r.next ? `<p class="fine" style="text-align:left">${r.next.at - p.points} points to ${esc(r.next.name)}</p>` : ''}`;
  }).join('');
  $('#debriefBody').innerHTML = `
    <div class="debrief-head"><span class="stamp">${s.solved ? 'Case Closed' : 'Closed by Control'}</span><h2>${esc(m.title)}</h2>
      <p>${s.solved ? `Captured: <b>${esc(s.captured)}</b>` : 'The operative was caught, with a little help from Control.'}</p></div>
    <div class="stats">
      <div class="stat"><b>${s.points}</b><span>points</span></div>
      <div class="stat"><b>${acc}%</b><span>accuracy</span></div>
      <div class="stat"><b>${s.hints}</b><span>hints</span></div>
      <div class="stat"><b>${s.evidence}</b><span>evidence</span></div>
      <div class="stat"><b>${s.countries.length}</b><span>countries</span></div>
      <div class="stat"><b>${s.minutes}</b><span>minutes</span></div>
    </div>
    ${res.winner ? `<div class="panel"><h3>Top Detective</h3><p>${esc(res.winner)}</p></div>` : ''}
    <div class="panel"><h3>Ranks</h3>${players}</div>
    ${res.unlocked.length ? `<div class="panel"><h3>Achievements</h3><div class="ach">${res.unlocked.map(a => `<div class="got"><b>${esc(a.name)}</b>${esc(a.player)} · ${esc(a.desc)}</div>`).join('')}</div></div>` : ''}
    <div class="panel"><h3>Passport</h3><div class="stamps">${s.countries.map((c, i) => `<div class="pstamp" style="--rot:${(i % 2 ? 8 : -10)}deg;--c:${['#c23b2e', '#2f6fb0', '#3c8c5a', '#8a4fb0'][i % 4]}">${esc(c)}</div>`).join('')}</div></div>
    <div class="panel"><h3>The Solution</h3>${m.solution.map(x => `<p>${esc(x)}</p>`).join('')}</div>`;
}
$('#btnAgain').onclick = () => { director.interrupt(); audio.stop(); engine = null; go('setup'); };

// ---------------------------------------------------------------- files
function renderFiles() {
  const s = S();
  const names = [...new Set([s.p1, s.p2, ...Object.keys(store.data.profiles)].filter(Boolean))];
  const ag = store.data.agency;
  const gallery = MISSIONS.map(m => {
    const got = ag.captured.includes(m.captured);
    return `<div class="${got ? '' : 'unknown'}"><span>${got ? esc(m.captured.split(',')[0]) : 'Unknown'}</span></div>`;
  }).join('');
  $('#filesBody').innerHTML = `
    <div class="panel"><h3>Rogues' Gallery</h3><div class="gallery">${gallery}</div>
      <p class="fine" style="text-align:left">The Chameleon: still at large. Identity unknown.</p></div>
    ${names.map(n => {
      const p = store.player(n);
      const r = rankFor(p.points);
      const pct = r.next ? Math.round(((p.points - r.floor) / (r.next.at - r.floor)) * 100) : 100;
      const acc = p.correct + p.wrong ? Math.round(p.correct / (p.correct + p.wrong) * 100) : 0;
      return `<div class="panel"><h3>${esc(n)}</h3><p><b>${esc(r.name)}</b> · ${p.points} detective points</p>
        <div class="progress"><i style="width:${pct}%"></i></div>
        <div class="stats">
          <div class="stat"><b>${p.cases}</b><span>cases solved</span></div>
          <div class="stat"><b>${p.countries.length}</b><span>countries</span></div>
          <div class="stat"><b>${p.captured.length}</b><span>captured</span></div>
          <div class="stat"><b>${p.evidence}</b><span>evidence</span></div>
          <div class="stat"><b>${acc}%</b><span>accuracy</span></div>
          <div class="stat"><b>${p.hints}</b><span>hints used</span></div>
        </div>
        ${p.countries.length ? `<div class="stamps">${p.countries.map((c, i) => `<div class="pstamp" style="--rot:${(i % 2 ? 8 : -10)}deg;--c:${['#c23b2e', '#2f6fb0', '#3c8c5a', '#8a4fb0'][i % 4]}">${esc(c)}</div>`).join('')}</div>` : ''}
        <div class="ach" style="margin-top:12px">${ACHIEVEMENTS.map(a => `<div class="${p.achievements.includes(a.id) ? 'got' : ''}"><b>${esc(a.name)}</b>${esc(a.desc)}</div>`).join('')}</div></div>`;
    }).join('')}`;
}

// ---------------------------------------------------------------- settings
function renderSettings() {
  const s = S();
  const voices = voice.englishVoices();
  const row = (label, help, control) => `<div class="set-row"><label>${label}<small>${help}</small></label>${control}</div>`;
  const sw = (key) => `<label class="switch"><input type="checkbox" data-k="${key}" ${s[key] ? 'checked' : ''}><span></span></label>`;
  const sel = (key, opts) => `<select data-k="${key}">${opts.map(([v, l]) => `<option value="${esc(v)}" ${String(s[key]) === String(v) ? 'selected' : ''}>${esc(l)}</option>`).join('')}</select>`;
  $('#settingsBody').innerHTML = `
    <div class="panel"><h3>Voice</h3>
    ${row('Narration', 'Control reads everything aloud.', sw('narration'))}
    ${row('Speaking speed', 'Slower helps on noisy roads.', `<input type="range" min="0.8" max="1.25" step="0.05" value="${s.rate}" data-k="rate" data-num>`)}
    ${voiceAdvice()}
    ${row('Control\'s voice', 'Best voices are listed first.', sel('controlVoice', [['', 'Automatic (best available)'], ...voices.map(v => [v.name, `${v.name} (${v.lang})`])]))}
    <button class="btn" id="btnPreview" style="margin-top:10px">Play a sample</button>
    ${row('Listening', `This device: ${caps.stt ? (caps.handsFreeReliable ? 'hands-free supported' : 'push-to-talk recommended') : 'no speech recognition'}.`, sel('listenMode', [['auto', 'Automatic'], ['handsfree', 'Hands-free'], ['ptt', 'Push-to-talk'], ['typing', 'Typing and taps']]))}
    ${row('Say "Control" to answer', 'Hands-free only. Lets you discuss without wrong guesses counting.', sw('wakeWord'))}
    ${row('Accent for listening', 'Match the speakers in the car.', sel('recLang', [['en-US', 'English (US)'], ['en-GB', 'English (UK)'], ['en-AU', 'English (Australia)'], ['en-CA', 'English (Canada)']]))}
    </div>
    <div class="panel"><h3>Sound</h3>
    ${row('Music', 'Original spy score. Stops under clues and dialogue.', sw('music'))}
    ${row('Music volume', '', `<input type="range" min="0.1" max="1" step="0.1" value="${s.musicVol}" data-k="musicVol" data-num>`)}
    ${row('Sound effects', '', sw('sfx'))}
    </div>
    <div class="panel"><h3>Car</h3>
    ${row('Keep screen awake', 'iOS pauses speech when the screen locks.', sw('keepAwake'))}
    ${row('Steering wheel buttons', 'Experimental. Play/pause pauses, next track gives a hint, previous repeats.', sw('steering'))}
    ${row('Start in car mode', 'Big buttons, no reading.', sw('carMode'))}
    </div>
    <div class="panel"><h3>Experimental</h3>
    ${row('AI game master', 'Lets witnesses answer unscripted questions. Needs the server key set on Netlify.', sw('ai'))}
    </div>
    <button class="btn" id="btnReset">Erase all profiles and progress</button>
    <p class="fine">Version 1.0 · Works offline once loaded.</p>`;
  $$('#settingsBody [data-k]').forEach(el => el.addEventListener('change', () => {
    const v = el.type === 'checkbox' ? el.checked : el.dataset.num !== undefined ? Number(el.value) : el.value;
    store.setSettings({ [el.dataset.k]: v });
    applySettings();
    if (el.dataset.k === 'ai' && v) fetch('/api/control').then(r => r.json()).then(j => toast(j.enabled ? 'AI game master connected.' : 'Server has no API key yet. Scripted replies will be used.')).catch(() => toast('AI endpoint not reachable. Scripted replies will be used.'));
  }));
  $('#btnPreview').onclick = () => { unlockMedia(); applySettings(); voice.cancel(); voice.preview(S().controlVoice || voice.voiceFor('control', CONTROL_VOICE)?.name); };
  $('#btnReset').onclick = () => { if (confirm('Erase all detective profiles, achievements and saved progress?')) { store.reset(); toast('All files shredded.'); renderSettings(); } };
}

function voiceAdvice() {
  const best = voice.voices.length ? voice.voiceFor('control', CONTROL_VOICE) : null;
  const q = best ? voice.quality(best) : 0;
  if (q >= 2) return `<p class="fine" style="text-align:left">Using <b>${esc(best.name)}</b>, a high-quality voice.</p>`;
  const how = caps.iOS
    ? 'On iPhone: Settings › Accessibility › Spoken Content › Voices › English. Pick a voice such as Daniel (UK) or Ava (US) and download the <b>Enhanced</b> or <b>Premium</b> version. Then fully close and reopen Safari.'
    : 'Install a natural or enhanced English voice in your device\'s text-to-speech settings, then reopen the browser.';
  return `<p class="voice-status" style="margin:8px 0">The voice sounds robotic because this device only has basic voices${best ? ` (now: ${esc(best.name)})` : ''}. ${how}</p>`;
}

// ---------------------------------------------------------------- device helpers
async function keepAwake(on) {
  try {
    if (on && S().keepAwake && 'wakeLock' in navigator) wakeLock = await navigator.wakeLock.request('screen');
    else if (!on && wakeLock) { await wakeLock.release(); wakeLock = null; }
  } catch { /* not allowed */ }
}
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && engine && engine.state !== 'complete') keepAwake(true); });

let silentAudio = null;
function setupMediaSession() {
  if (!S().steering || !('mediaSession' in navigator)) return;
  if (!silentAudio) {
    // 1 second of silence, looped, so the OS routes media keys to us
    const rate = 8000, n = rate, buf = new ArrayBuffer(44 + n), v = new DataView(buf);
    const w = (o, s) => [...s].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)));
    w(0, 'RIFF'); v.setUint32(4, 36 + n, true); w(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
    v.setUint32(24, rate, true); v.setUint32(28, rate, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); w(36, 'data'); v.setUint32(40, n, true);
    for (let i = 0; i < n; i++) v.setUint8(44 + i, 128);
    silentAudio = new window.Audio(URL.createObjectURL(new Blob([buf], { type: 'audio/wav' })));
    silentAudio.loop = true;
  }
  silentAudio.play().catch(() => {});
  navigator.mediaSession.metadata = new MediaMetadata({ title: mission?.title || 'The World Is Our Witness', artist: 'Control' });
  const h = (a, fn) => { try { navigator.mediaSession.setActionHandler(a, fn); } catch { /* unsupported */ } };
  h('play', () => submit('continue', { source: 'button' }));
  h('pause', () => submit('pause', { source: 'button' }));
  h('nexttrack', () => submit('hint', { source: 'button' }));
  h('previoustrack', () => submit('repeat', { source: 'button' }));
}

if ('serviceWorker' in navigator && !TEST && location.protocol !== 'file:') {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}

// test hook: expose minimal API for the end-to-end test
if (TEST) window.__app = { submit, get engine() { return engine; }, director, store };

setInterval(() => { if (engine && lastView && $('#play').classList.contains('active')) $('#clock').textContent = `${fmtTime(engine.elapsed())} / ${lastView.duration}:00`; }, 1000);

applySettings();
go('home');
