#!/usr/bin/env python3
"""make_sfx_cinema.py <outdir> : clean, soft cinematic SFX set (synthesized): whoosh, pop_soft, popcorn_pops, soda_pour,
city_night, footsteps, boom_soft, riser, curtain, chime. 48 kHz stereo, peak -3 dBFS, light room."""
import numpy as np, wave, sys, os
from scipy.signal import butter, sosfilt, fftconvolve
SR = 48000; out = sys.argv[1]; os.makedirs(out, exist_ok=True); rng = np.random.default_rng(11)
def t(d): return np.arange(int(d * SR)) / SR
def bp(x, lo, hi, o=4): return sosfilt(butter(o, [lo, hi], "band", fs=SR, output="sos"), x)
def lp(x, f, o=4): return sosfilt(butter(o, f, "low", fs=SR, output="sos"), x)
def hp(x, f, o=4): return sosfilt(butter(o, f, "high", fs=SR, output="sos"), x)
def noise(d): return rng.standard_normal(int(d * SR))
def env(n, a, d): tt = np.arange(n) / SR; return np.minimum(tt / max(a, 1e-4), 1) * np.exp(-tt / d)
def place(buf, x, at): i = max(0, int(at * SR)); j = min(len(buf), i + len(x)); buf[i:j] += x[:j - i]; return buf
_ir = None
def room(x, wet=0.1, size=0.4):
    global _ir
    if _ir is None: n = int(size * SR); tt = np.arange(n) / SR; _ir = lp(noise(size), 6000) * np.exp(-tt / (size / 5)); _ir /= np.abs(_ir).sum() ** 0.5 * 6
    return x + wet * fftconvolve(x, _ir)[:len(x)]
def save(name, x, width=0.3, peak=-3, tail=0.3):
    x = room(np.concatenate([x, np.zeros(int(tail * SR))])); x = hp(x, 30, 2)
    d = int(0.0006 * SR); L = x; R = np.concatenate([np.zeros(d), x[:-d]]) * (1 - width * 0.2) + x * width * 0.2
    st = np.stack([L, R], 1); st *= 10 ** (peak / 20) / (np.abs(st).max() + 1e-9)
    with wave.open(os.path.join(out, name + ".wav"), "wb") as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype("<i2").tobytes())
    print(name, round(len(x) / SR, 2), "s")
# whoosh: band-swept air, smooth bell envelope
d = 0.6; tt = t(d); n = noise(d); f = 300 + 3000 * np.sin(np.pi * tt / d) ** 2
y = np.zeros_like(n); seg = 600
for i in range(0, len(n), seg):
    fc = f[min(i + seg // 2, len(f) - 1)]; y[i:i + seg] = bp(n[max(0, i - 2000):i + seg], fc * 0.6, min(fc * 1.6, 20000))[-len(n[i:i + seg]):]
save("whoosh", y * np.sin(np.pi * tt / d) ** 2, 0.8)
# soft UI pop: pitched bubble blip
d = 0.18; tt = t(d); fr = 380 + 900 * np.exp(-tt / 0.025); y = np.sin(2 * np.pi * np.cumsum(fr) / SR) * env(len(tt), 0.002, 0.035)
save("pop_soft", y + bp(noise(d), 2000, 6000) * env(len(tt), 0.0005, 0.004) * 0.15)
# popcorn machine: random kernel pops over a low hum, 4 s loopable
d = 4.0; b = lp(noise(d), 400) * 0.02
for k in range(70):
    at = rng.uniform(0, d - 0.05); dd = 0.03; tt = t(dd); fr = rng.uniform(900, 2200) * (1 + 0.6 * np.exp(-tt / 0.004))
    place(b, (np.sin(2 * np.pi * np.cumsum(fr) / SR) * 0.4 + bp(noise(dd), 1500, 8000) * 0.6) * env(len(tt), 0.0003, 0.006) * rng.uniform(0.3, 1), at)
save("popcorn_pops", b, 0.7, tail=0.05)
# soda pour + fizz
d = 1.4; tt = t(d); pour = bp(noise(d), 500, 2500) * (0.5 + 0.5 * np.sin(2 * np.pi * 7 * tt)) * np.minimum(tt / 0.05, 1) * np.where(tt < 0.9, 1, np.exp(-(tt - 0.9) / 0.1)) * 0.5
fz = np.zeros_like(tt)
for k in range(260): place(fz, bp(noise(0.004), 4000, 12000) * rng.uniform(0.1, 0.5), rng.uniform(0.2, d - 0.01))
save("soda_pour", pour + fz * np.minimum(tt / 0.4, 1))
# city night ambience: distant traffic rumble + soft air, 8 s
d = 8; tt = t(d); amb = lp(np.cumsum(noise(d)) * 0.004, 300); amb -= lp(amb, 20); amb += bp(noise(d), 300, 1500) * 0.015 * (1 + 0.5 * np.sin(2 * np.pi * 0.13 * tt))
save("city_night", amb, 0.9, peak=-14, tail=0.01)
# light footsteps (sneakers on pavement), 2.4 s, 4 steps/s
d = 2.4; b = np.zeros(int(d * SR))
for i, at in enumerate(np.arange(0.05, d - 0.1, 0.25)):
    tt = t(0.07); place(b, (lp(noise(0.07), 900) * 0.8 + bp(noise(0.07), 2000, 5000) * 0.15) * env(len(tt), 0.002, 0.018) * (0.75 + 0.25 * (i % 2)), at)
save("footsteps", b)
# soft cinematic boom: low sine drop + gentle air
d = 1.6; tt = t(d); fr = 60 + 80 * np.exp(-tt / 0.08); y = np.sin(2 * np.pi * np.cumsum(fr) / SR) * env(len(tt), 0.005, 0.45) + lp(noise(d), 300) * env(len(tt), 0.003, 0.2) * 0.25
save("boom_soft", y, 0.6)
# riser: rising filtered noise + tone, 1.2 s
d = 1.2; tt = t(d); fr = 200 + 900 * (tt / d) ** 2; tone = np.sin(2 * np.pi * np.cumsum(fr) / SR) * 0.25
air = hp(noise(d), 1500) * (tt / d) ** 2 * 0.25; save("riser", (tone + air) * (tt / d) ** 1.5, 0.7)
# curtain swish: heavy fabric slide
d = 1.3; tt = t(d); y = bp(noise(d), 200, 2500) * np.sin(np.pi * tt / d) ** 1.5 * (0.6 + 0.4 * np.sin(2 * np.pi * 3 * tt)); save("curtain", y, 0.8)
# sparkle chime: soft bell cluster
d = 1.8; tt = t(d); y = np.zeros_like(tt)
for k, (f0, at) in enumerate([(1568, 0), (2093, 0.08), (2637, 0.16), (3136, 0.24)]):
    g = t(d - at); place(y, (np.sin(2 * np.pi * f0 * g) + 0.3 * np.sin(2 * np.pi * f0 * 2.76 * g)) * np.exp(-g / 0.5) * np.minimum(g / 0.003, 1) * 0.3, at)
save("chime", y, 0.7)
