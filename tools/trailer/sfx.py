# Soft sound effects for the trailer (no music): whoosh, tap pop, chime. python3 sfx.py <outdir>
import numpy as np, wave, sys, os
R=44100; out=sys.argv[1]; os.makedirs(out, exist_ok=True)
def save(n, x):
    x = np.clip(x / (np.abs(x).max() + 1e-9) * 0.5, -1, 1)
    with wave.open(os.path.join(out, n), 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(R); w.writeframes((x * 32767).astype(np.int16).tobytes())
rng = np.random.default_rng(3)
# whoosh: band-passed noise that sweeps up then fades
t = np.arange(int(R * .5)) / R; n = rng.standard_normal(t.size)
f = 300 + 2600 * (t / t[-1]) ** 1.5; ph = np.cumsum(2 * np.pi * f / R)
w = np.convolve(n * np.sin(ph), np.ones(24) / 24, 'same') * np.sin(np.pi * t / t[-1]) ** 2
save('whoosh.wav', w)
# pop: short bubbly blip
t = np.arange(int(R * .14)) / R; f = 900 - 500 * t / t[-1]
save('pop.wav', np.sin(np.cumsum(2 * np.pi * f / R)) * np.exp(-t * 38))
# chime: two soft bell notes
t = np.arange(int(R * 1.6)) / R; c = np.zeros_like(t)
for st, fr in ((0, 1046.5), (.16, 1568)):
    tt = np.clip(t - st, 0, None); on = t >= st
    c += on * (np.sin(2 * np.pi * fr * tt) + .35 * np.sin(2 * np.pi * fr * 2.01 * tt)) * np.exp(-tt * 3.2)
save('chime.wav', c)
