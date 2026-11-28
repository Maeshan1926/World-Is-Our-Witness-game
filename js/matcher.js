// Answer matching for spoken, messy, free-form input.
// Goal: accept anything substantively correct. Never demand an exact phrase.

const FILLER = new Set(['um', 'uh', 'er', 'erm', 'like', 'hmm', 'okay', 'ok', 'so', 'well']);

export function norm(s) {
  return String(s || '')
    .toLowerCase()
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[’`]/g, "'")
    .replace(/'s\b/g, 's')
    .replace(/'/g, '')
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .split(' ')
    .filter(w => w && !FILLER.has(w))
    .join(' ');
}

export function words(s) {
  const n = norm(s);
  return n ? n.split(' ') : [];
}

export function lev(a, b) {
  if (a === b) return 0;
  const m = a.length, n = b.length;
  if (!m) return n;
  if (!n) return m;
  let prev = Array.from({ length: n + 1 }, (_, i) => i);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = cur;
  }
  return prev[n];
}

// Fuzzy single-word equality tuned for speech-recognition errors.
export function wordLike(a, b) {
  if (a === b) return true;
  if (a.length < 4 || b.length < 4) {
    // short words: allow plural / trivial suffix only
    return a + 's' === b || b + 's' === a;
  }
  if (a + 's' === b || b + 's' === a || a + 'es' === b || b + 'es' === a) return true;
  const d = lev(a, b);
  const len = Math.max(a.length, b.length);
  if (len <= 5) return d <= 1;
  if (len <= 8) return d <= 2;
  return d <= 3;
}

const NEGATORS = new Set(['not', 'isnt', 'aint', 'wasnt', 'never', 'arent', 'neither', 'nor']);

// Find phrase in utterance. Returns {index, length} or null. Fuzzy per word, contiguous.
export function findPhrase(uttWords, phrase, { fuzzy = true } = {}) {
  const p = Array.isArray(phrase) ? phrase : words(phrase);
  if (!p.length) return null;
  for (let i = 0; i + p.length <= uttWords.length; i++) {
    let ok = true;
    for (let j = 0; j < p.length; j++) {
      const u = uttWords[i + j];
      if (!(fuzzy ? wordLike(u, p[j]) : u === p[j])) { ok = false; break; }
    }
    if (ok) {
      // negation check: "not X", "not the X"
      const b1 = uttWords[i - 1], b2 = uttWords[i - 2];
      const negated = NEGATORS.has(b1) || (NEGATORS.has(b2) && ['the', 'a', 'an', 'in', 'at', 'it'].includes(b1));
      if (!negated) return { index: i, length: p.length };
    }
  }
  return null;
}

// Does utterance contain any accepted answer? Returns the matched phrase or null.
export function matchAny(utterance, accept, opts) {
  const u = words(utterance);
  let best = null;
  for (const a of accept || []) {
    const hit = findPhrase(u, a, opts);
    if (hit && (!best || hit.length > best.hit.length)) best = { phrase: a, hit };
  }
  return best ? best.phrase : null;
}

// Keyword score: how many keyword phrases from list appear.
export function keywordScore(utterance, keys) {
  const u = words(utterance);
  let score = 0;
  for (const k of keys || []) {
    const kw = words(k);
    if (findPhrase(u, kw, { fuzzy: kw.length > 1 || kw[0].length > 4 })) score += kw.length;
  }
  return score;
}

const INDEX_WORDS = [
  ['1', 'one', 'first', 'won', 'firstly'],
  ['2', 'two', 'second', 'secondly', 'too'],
  ['3', 'three', 'third', 'tree', 'thirdly'],
  ['4', 'four', 'fourth', 'for'],
  ['5', 'five', 'fifth'],
];

// Choose among options. Each option: {label, k:[keywords]}. Returns index or -1.
// Handles "not the first one, the second" by honoring negation.
export function pickOption(utterance, options) {
  const u = words(utterance);
  const scores = options.map(() => 0);
  options.forEach((o, i) => {
    const keys = [...(o.k || []), o.label].filter(Boolean);
    for (const k of keys) {
      const kw = words(k);
      if (kw.length && findPhrase(u, kw, { fuzzy: kw.length > 1 || kw[0].length > 4 })) scores[i] += 2 + kw.length;
    }
  });
  // index words only if no keyword hit, and only for short utterances or with a cue word
  if (Math.max(...scores) === 0) {
    const cue = u.some(w => ['number', 'statement', 'option', 'item', 'one', 'lie', 'choice', 'witness', 'path', 'door', 'the', 'its', 'pick', 'choose'].includes(w));
    if (u.length <= 4 || cue) {
      for (let i = 0; i < options.length && i < INDEX_WORDS.length; i++) {
        for (const w of INDEX_WORDS[i]) {
          if (w === 'one' && u.some((x, k) => x === 'one' && /^(that|this|which|the|other|first|second|third|fourth|fifth|last|2|3|4|5|two|three|four|five)$/.test(u[k - 1] || ''))) continue;
          if (w === 'too' || w === 'for' || w === 'won' || w === 'tree') { if (u.length > 3) continue; }
          if (findPhrase(u, [w], { fuzzy: false })) scores[i] += 1;
        }
      }
    }
  }
  const max = Math.max(...scores);
  if (max <= 0) return -1;
  const winners = scores.map((s, i) => (s === max ? i : -1)).filter(i => i >= 0);
  return winners.length === 1 ? winners[0] : -1;
}

// ---------- Commands ----------
const CMD = [
  ['repeat', /\b(repeat|say (that|it) again|come again|what was that|pardon|one more time|again please|didnt (catch|hear) (that|it))\b/],
  ['hint', /\b(hint|hints|give us a clue|another clue|next clue|more clues?|were stuck|we are stuck|help us|nudge)\b/],
  ['recap', /\b(recap|summary|summarize|catch us up|where are we|remind us|whats going on|what is going on)\b/],
  ['pause', /\b(pause|hold on|take a break|stop for now|freeze)\b/],
  ['resume', /\b(continue|resume|unpause|keep going|carry on|go on|were back|we are back|lets go|ready)\b/],
  ['skip', /\b(skip|skip it|skip this|next challenge|move on|give up|we give up|tell us the answer|pass)\b/],
  ['score', /\b(score|points|how are we doing|whats our score)\b/],
  ['evidence', /\b(evidence|case file|what do we know|clues so far|the clues)\b/],
  ['suspects', /\b(suspects|suspect list|dossiers?)\b/],
  ['musicoff', /\b(music off|stop (the )?music|no music|mute music)\b/],
  ['musicon', /\b(music on|play (the )?music|start (the )?music)\b/],
  ['help', /\b(help|what can (i|we) say|commands|instructions)\b/],
  ['done', /\b(done|thats all|no more questions|were finished|we are finished|finished|nothing else|end (the )?interview|enough)\b/],
  ['quit', /\b(end mission|abort mission|quit mission|abort|stop the game|end the game)\b/],
];

export function parseCommand(utterance) {
  const n = norm(utterance);
  const w = n.split(' ').filter(Boolean);
  if (!w.length || w.length > 6) return null;
  for (const [name, re] of CMD) {
    if (re.test(n)) {
      // "help" with longer phrasing like "can you help us find" is not a command
      if (name === 'help' && w.length > 4) continue;
      if (name === 'skip' && /\bpass\b/.test(n) && !/\bskip\b/.test(n) && w.length > 2) continue;
      return name;
    }
  }
  return null;
}

// ---------- Addressing / wake word ----------
const WAKE = /\b(control|controller|ctrl|kontrol|contro|patrol)\b/;
const ANSWER_CUES = /\b(final answer|our answer|my answer|we think|i think|we guess|i guess|we pick|we choose|i choose|i pick|lock it in|we say|i say|we believe|i believe|answer is|its got to be|it must be|we know)\b/;

export function addressInfo(utterance) {
  const n = norm(utterance);
  const wake = WAKE.test(n);
  const cue = ANSWER_CUES.test(n);
  const stripped = n.replace(WAKE, ' ').replace(/\s+/g, ' ').trim();
  return { addressed: wake || cue, wake, cue, text: stripped };
}

export function isQuestionLike(utterance) {
  const n = norm(utterance);
  return /^(is|are|was|were|does|do|did|can|could|has|have|had|will|would|should|where|what|when|why|who|how|which|tell|any)\b/.test(n) || /\?\s*$/.test(String(utterance));
}

// Who said it? "Sienna says Paris" / "Dad: Paris"
export function speakerPrefix(utterance, playerNames) {
  const u = words(utterance);
  for (const name of playerNames) {
    const nw = words(name);
    if (nw.length && u.length > nw.length && findPhrase(u.slice(0, nw.length + 1), nw, { fuzzy: false })) return name;
  }
  return null;
}
