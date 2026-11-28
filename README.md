# The World Is Our Witness

Voice-driven detective adventure for two players in a car. Progressive web app. No build step. No paid API needed.

## Deploy to Netlify

- Drag the folder (or `world-is-our-witness.zip`, unzipped) onto app.netlify.com/drop, or:

```bash
npx netlify-cli deploy --prod --dir .
```

- `netlify.toml` publishes the root and wires `/api/control` to the optional AI function.
- HTTPS is required for microphone, speech recognition and the service worker. Netlify provides it.

## Play

- Open on the phone in Safari or Chrome. Add to Home Screen for full-screen and offline play.
- Setup: names (default Dad and Sienna), 15/30/45/60 minutes (default 45), Rookie/Detective/Master, co-op (default) or competitive, case type.
- Answer out loud. In hands-free mode, start official answers with "Control…". Discussion without "Control" never counts as a wrong answer. A correct answer said during discussion is accepted.
- Voice commands any time: repeat, hint, recap, evidence, suspects, score, pause, continue, skip, help, music off.
- Passenger fallback: big talk button, tap-to-answer option cards, type box, Skip needs a double tap.
- Car mode: chapter bar, status orb, Repeat / Talk / Hint / Recap / Pause. Nothing to read.

## iPhone and Safari voice findings

| Capability | iPhone Safari | Notes |
|---|---|---|
| Text-to-speech | Works | First utterance must follow a tap. App unlocks it on "Start". Install Enhanced voices: Settings › Accessibility › Spoken Content › Voices. |
| Speech recognition | Works (webkit prefix) | Requires Siri & Dictation on. Sends audio to Apple. |
| Continuous listening | Unreliable | Sessions end after each phrase. Restarts outside a tap fail on some iOS versions. App defaults iPhone to push-to-talk and auto-falls back if hands-free fails. |
| Home Screen app (standalone) | Recognition flaky on some iOS versions | If the mic fails, open in a Safari tab. |
| Screen lock | Stops speech | App holds a Wake Lock (iOS 16.4+). |
| Bluetooth / CarPlay audio | Mic use switches car audio to call-quality | Push-to-talk keeps the mic closed most of the time. |
| Mute switch | Silences music and effects | Narration may also be muted. |
| Chrome on Android / desktop | Hands-free works | Default mode there. |
| Firefox | No recognition | Narration plus typing and taps. |

The app never listens while Control speaks (half duplex), so it never hears itself. Tap the talk button to interrupt narration.

## How it works

- `js/engine.js`: DOM-free mystery engine. Nine challenge types, fixed solution per mission, adaptive difficulty, progressive hints, pacing that trims or adds optional challenges to fit the journey, never two challenge types in a row, full solution at the end.
- `js/matcher.js`: forgiving answer matching. Fuzzy words for speech errors, synonyms, negation ("not Paris"), ordinals ("the second one"), wake word.
- `js/missions/*.js`: five missions as data. Each: 5 chapters, 14 to 15 challenges, a branch choice, randomized clue variants, briefs that keep the story whole when pacing skips a challenge.
- `js/voice.js`: speech synthesis with per-character voices; recognition with push-to-talk and hands-free.
- `js/audio.js`: original procedural spy score (6 moods) and sound effects. Ducks under narration, silent under clues and dialogue.
- `js/profile.js`: local profiles, ranks (Rookie to Master Detective), 17 achievements, agency history, saved progress.
- `sw.js`: caches the app and all five missions for offline play.

## Optional AI game master

- `netlify/functions/control.mjs` answers unscripted interrogation questions in character, limited to the facts in the mission file. The solution never changes.
- Set `ANTHROPIC_API_KEY` in Netlify environment variables, then turn on Settings › AI game master. The key never reaches the browser.
- Without the key the game uses its scripted replies.
- Future procedurally generated missions only need to emit the same mission data shape the engine already runs.

## Tests

```bash
node tests/sim.mjs
```

```bash
node tests/matcher.test.mjs
```

```bash
node tests/e2e-mission1.mjs
```

- `sim.mjs`: every mission, every duration, both branches, right and wrong answers, slow and fast players.
- `e2e-mission1.mjs`: real browser, Mission 1 from briefing to arrest, then save-and-resume on Mission 2. Screenshots in `tests/shots/`.
