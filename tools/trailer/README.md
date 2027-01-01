# Baby Mo app trailer

A ~34 s vertical trailer (1080×1920, 30 fps) of the Baby Mo app, in Indonesian and English, made from real
recordings of the app (babymo-app `www`), not mock-ups.

- `rec.js` records each app clip on an iPhone-sized screen (390×844 @3×) with a tap ripple. The page runs slower
  while screenshots are taken, then the frame times are sped back up, so clips are sharp and smooth.
- `trailer.html` + `scenes.json` lay out the trailer: intro (Mo waves) → Hub → Doa Harian → Wudhu → Sholat →
  Cerita Mo → Dreamtime → end card (app icon, "No ads · No accounts · Works offline", App Store button, babymo.id).
  `render.js` draws it frame by frame.
- `audio.py` mixes the sound: no music (many families prefer it); the app's read-aloud lines (Assalamu'alaikum,
  the waking-up du'a, Bismillah, Allahu Akbar, Kukuruyuk, brushing line, Hooray) + soft whoosh, tap and chime
  sounds from `sfx.py`.
- `build.sh` runs everything and writes `public/marketing-kit/reels/trailer-<lang>-baby-mo.mp4` (+ a cover jpg).
  That folder is not published on babymo.id (deploy.yml removes it); the marketing kit links the repo's raw files.

Change scene timing in `scenes.json` (audio.py reads it too); captions are in `trailer.html` (`T`).
Re-run after big app changes so the trailer shows the current app.
