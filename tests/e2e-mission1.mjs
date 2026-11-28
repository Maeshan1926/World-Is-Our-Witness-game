// End-to-end: plays Mission 1 in a real browser from briefing to arrest, through the UI.
// Run: node tests/e2e-mission1.mjs  (serves the folder on :8765)
import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright');
import http from 'http';
import fs from 'fs';
import path from 'path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (p.endsWith('/')) p += 'index.html';
  const f = path.join(root, p);
  if (!f.startsWith(root) || !fs.existsSync(f)) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
}).listen(8765);

const shots = process.env.SHOTS || path.join(root, 'tests', 'shots');
fs.mkdirSync(shots, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
const errors = [];
page.on('pageerror', e => errors.push(e.message));
page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_FAILED/.test(m.text())) errors.push(m.text()); });
const log = (...a) => console.log(' ', ...a);
const fail = msg => { console.log('FAIL', msg); process.exitCode = 1; };

await page.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
await page.goto('http://localhost:8765/index.html?test=1');
await page.evaluate(() => localStorage.clear());
await page.reload();
await page.click('#btnNew');
await page.fill('#p1', 'Dad'); await page.fill('#p2', 'Sienna');
await page.click('#chDuration button[data-v="45"]');
await page.click('#chMode button[data-v="coop"]');
await page.click('.mission[data-id="diamond"]');
await page.screenshot({ path: `${shots}/1-setup.png` });
await page.click('#btnStart');

const idle = () => page.waitForFunction(() => !window.__app.director.running, null, { timeout: 15000 });
const cur = () => page.evaluate(() => {
  const e = window.__app.engine; if (!e || !e.cur) return { state: e?.state };
  const c = e.cur;
  return { state: e.state, id: c.id, type: c.d.type, d: JSON.parse(JSON.stringify(c.d)), data: JSON.parse(JSON.stringify({ ...c.data, asked: undefined, found: undefined, askedTopics: undefined, got: undefined, misses: undefined })) };
});
const type = async t => { await page.fill('#typeInput', t); await page.click('#typeForm button'); await idle(); };
const caption = () => page.textContent('#capText');

await idle();
let c = await cur();
if (c.id !== 'c1') fail('first challenge should be c1, got ' + c.id);
await page.screenshot({ path: `${shots}/2-briefing-c1.png` });

const played = [];
let guard = 0, extrasDone = false, twentyShot = false;
while (guard++ < 40) {
  c = await cur();
  if (c.state === 'complete' || !c.id) break;
  played.push(c.id);
  const before = c.id;
  log(`${c.id} ${c.type}`);
  switch (c.type) {
    case 'odd_one_out': {
      // tap the wrong option first, then the right one
      const odd = c.data.items.findIndex(x => x.odd);
      const wrongIdx = (odd + 1) % c.data.items.length;
      await page.click(`#challenge .opt >> nth=${wrongIdx}`); await idle();
      const txt = await caption();
      if (!/fits the case/.test(txt)) fail('wrong odd-one-out feedback missing: ' + txt);
      await page.click(`#challenge .opt >> nth=${odd}`); await idle();
      break;
    }
    case 'who_am_i': await type('hint'); await type('Control, it\'s Harry Houdini, the escape artist'); break;
    case 'interrogation': {
      await type('Control, what is your favourite colour?');
      if (!extrasDone) { await type('repeat'); await type('pause'); if ((await cur()).state !== 'paused') fail('pause failed'); await type('continue'); if ((await cur()).state !== 'awaiting') fail('resume failed'); extrasDone = true; }
      if (c.id === 'c3') { await type('What caused the blackout?'); await page.screenshot({ path: `${shots}/3b-interrogation.png` }); await type('Who was alone with the diamond before the gala?'); }
      else { await page.click('#challenge .sugg button >> nth=0'); await idle(); await type('Where is Felix meeting the buyer tonight?'); await type('did he leave anything with you?'); }
      break;
    }
    case 'where_in_world':
      if (c.id === 'c4') { await type('Control, is it Athens?'); const n = await page.locator('#challenge ol li').count(); if (n < 2) fail('wrong where-answer should reveal another clue on the card'); await type('Control, our final answer is Istanbul'); }
      else await type('Control I think it\'s the underground cistern');
      break;
    case 'codebreaker': await type(`Control, ${c.data.variant.accept[0]}`); break;
    case 'choose_path': await page.click('#challenge .opt >> nth=0'); await idle(); break;
    case 'two_truths_lie': {
      const lie = c.data.st.findIndex(s => s.lie);
      await type(`Control, number ${['one', 'two', 'three'][lie]} is the lie`);
      break;
    }
    case 'twenty_questions':
      await type('Is it made of metal?'); await type('Is it something you wear?'); await type('does it go on your head');
      if (!twentyShot) { await page.screenshot({ path: `${shots}/3-twenty-questions.png` }); twentyShot = true; }
      await type('Control, is it his top hat?');
      break;
    case 'deduction':
      if (c.id === 'c14') {
        await type('Control, it was the Countess');
        if (!/alibi/i.test(await caption())) fail('decoy suspect not rejected');
        await type('Control, the thief is Felix the magician');
        await type('Control, we are in the Basilica Cistern and the diamond is in his top hat');
      } else await type('Control, to give Felix an alibi while he was on stage');
      break;
  }
  const after = await cur();
  if (after.id === before && after.state !== 'complete') { fail(`stuck on ${before}: ${await caption()}`); break; }
}
await page.waitForSelector('#debrief.active', { timeout: 20000 }).catch(() => fail('debrief did not appear'));
await idle();
await page.screenshot({ path: `${shots}/4-debrief.png`, fullPage: false });
const head = await page.textContent('.debrief-head');
if (!/Case Closed/.test(head)) fail('debrief should say Case Closed: ' + head);
if (!/Felix Sorrel/.test(head)) fail('captured should be Felix');
const prof = await page.evaluate(() => JSON.parse(localStorage.getItem('wiow.v1')));
const dad = prof.profiles.Dad, sienna = prof.profiles.Sienna;
log('played', played.join(','));
log('Dad:', dad.points, 'pts,', dad.cases, 'case,', dad.countries.join('/'), 'captured', dad.captured.join(','), 'achievements', dad.achievements.join(','));
if (dad.cases !== 1 || sienna.cases !== 1) fail('cases solved not recorded');
if (!dad.captured.includes('Felix Sorrel')) fail('captured not recorded');
if (dad.countries.length !== 2) fail('countries not recorded');
if (prof.saved) fail('saved progress should be cleared after completion');
if (played.length < 8) fail('fewer than 8 challenges played');

// files + car mode screenshots
await page.click('[data-go="files"]');
await page.screenshot({ path: `${shots}/5-files.png` });

// resume flow: start mission 2, play one challenge, reload, resume
await page.click('#files .back');
await page.click('#btnNew');
await page.click('.mission[data-id="train"]');
await page.click('#btnStart');
await idle();
const odd2 = (await cur()).data.items.findIndex(x => x.odd);
await page.click(`#challenge .opt >> nth=${odd2}`); await idle();
await page.click('#btnCar');
await page.screenshot({ path: `${shots}/6-car-mode.png` });
await page.click('#btnCar');
const idBefore = (await cur()).id;
await page.reload();
await page.waitForSelector('#btnResume:not(.hidden)');
await page.click('#btnResume');
await idle();
const idAfter = (await cur()).id;
if (idAfter !== idBefore) fail(`resume landed on ${idAfter}, expected ${idBefore}`);
else log('resume OK at', idAfter);
await page.screenshot({ path: `${shots}/7-resume.png` });

if (errors.length) fail('page errors: ' + errors.join(' | '));
console.log(process.exitCode ? 'E2E FAILED' : 'E2E PASSED: Mission 1 briefing to arrest');
await browser.close();
server.close();
