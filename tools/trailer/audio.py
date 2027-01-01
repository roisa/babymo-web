# Mix the trailer sound: Mo's read-aloud lines from the app + soft effects (no music).
# python3 audio.py <lang> <app-www> <sfx-dir> <out.wav> <clips-dir>
import subprocess, sys, json, os
L, APP, SFX, OUT, CLIPS = sys.argv[1:6]
CFG = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'scenes.json')))
V = lambda i: f"{APP}/voice/lines-{i}.mp3"
VOICE = {
  'id': [(0.6, V('a3800688')), (8.2, f"{APP}/doa-voice/d-wakeup.mp3", 3.3), (12.6, V('5f9b00a5')), (16.8, V('a9bafbe6')),
         (20.9, V('9d73b38c')), (26.0, V('35762004')), (33.4, V('91c11972'))],
  'en': [(0.6, V('ad027e70')), (8.2, f"{APP}/doa-voice/d-wakeup.mp3", 3.3), (12.6, V('f50c20bd')), (16.8, V('55f4981e')),
         (20.9, V('26f30f31')), (26.0, V('cc4f17f9')), (33.4, V('0f07381e'))],
}[L]
SCENES = [s['a'] for s in CFG['scenes']] + ([CFG['craft']['a']] if 'craft' in CFG else []) + [CFG['end']]
TAPS = []
for s in CFG['scenes']:
    f = os.path.join(CLIPS, f"{L}-{s['k']}", 'taps.json')
    for x in (json.load(open(f)) if os.path.exists(f) else []):
        t = s['a'] + x - s['off'] + 0.3  # the tap lands 0.3 s after its ripple starts
        if s['a'] - 0.1 < t < s['b']: TAPS.append(t)
ev = [(t, v[1], 1.0, v[2] if len(v) > 2 else None) for v in VOICE for t in [v[0]]]
ev += [(s - .22, f"{SFX}/whoosh.wav", .16, None) for s in SCENES]
ev += [(t, f"{SFX}/pop.wav", .22, None) for t in TAPS]
ev += [(33.0, f"{SFX}/chime.wav", .28, None)]
if 'craft' in CFG:  # the three Craft screens pop in
    ev += [(CFG['craft']['a'] + 0.62 + i * 0.28, f"{SFX}/pop.wav", .2, None) for i in range(3)]
cmd = ['ffmpeg', '-v', 'error', '-y']; fl = []
for i, (t, f, vol, dur) in enumerate(ev):
    cmd += ['-i', f]
    tr = f",atrim=0:{dur},afade=t=out:st={dur-0.6}:d=0.6" if dur else ""
    fl.append(f"[{i}:a]aformat=sample_rates=44100:channel_layouts=stereo{tr},volume={vol},adelay={int(t*1000)}|{int(t*1000)}[a{i}]")
fl.append("".join(f"[a{i}]" for i in range(len(ev))) + f"amix=inputs={len(ev)}:normalize=0:duration=longest,apad=whole_dur={CFG['total']},atrim=0:{CFG['total']},loudnorm=I=-16:TP=-1.5:LRA=11[out]")
cmd += ['-filter_complex', ";".join(fl), '-map', '[out]', '-ar', '44100', OUT]
subprocess.run(cmd, check=True)
