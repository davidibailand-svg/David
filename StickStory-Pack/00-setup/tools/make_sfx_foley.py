#!/usr/bin/env python3
"""make_sfx_foley.py <outdir> : realistic "documentary explainer" foley set (synthesized, no downloads).
Crisp real-world sounds instead of cartoon boings: cash register, paper, stamps, printer, money, thunder, creaks, coins.
48 kHz stereo 16-bit, peak -3 dBFS, short room reverb.
Names: kaching, paper_flip, paper_slap, stamp, thunder, marker, printer, money_rustle, bill_count, creak, coin_drop, office_tone, typewriter, pen_click."""
import numpy as np, wave, sys, os
from scipy.signal import butter, sosfilt, fftconvolve
SR = 48000; out = sys.argv[1]; os.makedirs(out, exist_ok=True); rng = np.random.default_rng(7)

def t(d): return np.arange(int(d * SR)) / SR
def bp(x, lo, hi, o=4): return sosfilt(butter(o, [lo, hi], "band", fs=SR, output="sos"), x)
def lp(x, f, o=4): return sosfilt(butter(o, f, "low", fs=SR, output="sos"), x)
def hp(x, f, o=4): return sosfilt(butter(o, f, "high", fs=SR, output="sos"), x)
def noise(d): return rng.standard_normal(int(d * SR))
def env(n, a, d):  # attack/decay (s) exponential
    tt = np.arange(n) / SR; return np.minimum(tt / max(a, 1e-4), 1) * np.exp(-tt / d)
def add(*xs):
    n = max(len(x) for x in xs); return sum(np.pad(x, (0, n - len(x))) for x in xs)
def place(buf, x, at):
    i = max(0, int(at * SR)); j = min(len(buf), i + len(x)); buf[i:j] += x[:j - i]; return buf
def bell(f0, ratios, decays, d, amps=None):
    tt = t(d); y = np.zeros_like(tt)
    for k, (r, dc) in enumerate(zip(ratios, decays)): y += (amps[k] if amps else 1 / (k + 1)) * np.sin(2 * np.pi * f0 * r * tt + rng.uniform(0, 6)) * np.exp(-tt / dc)
    return y * np.minimum(tt / 0.002, 1)
def click(f=2500, d=0.02, q=(0.6, 1.8)):
    return bp(noise(d), f * q[0], min(f * q[1], 20000)) * env(int(d * SR), 0.0005, d / 5)
def thump(f=90, d=0.25):
    tt = t(d); fr = f * (1 + 1.5 * np.exp(-tt / 0.02)); return np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-tt / (d / 4))
_ir = None
def room(x, wet=0.12, size=0.35):
    global _ir
    if _ir is None:
        n = int(size * SR); tt = np.arange(n) / SR; _ir = lp(noise(size), 7000) * np.exp(-tt / (size / 5)); _ir /= np.abs(_ir).sum() ** 0.5 * 6
    return x + wet * fftconvolve(x, _ir)[:len(x)]
def save(name, x, width=0.25):
    x = room(np.concatenate([x, np.zeros(int(0.3 * SR))])); x = hp(x, 35, 2)
    d = int(0.0007 * SR); L = x; R = np.concatenate([np.zeros(d), x[:-d]]) * (1 - width * 0.2) + x * width * 0.2
    st = np.stack([L, R], 1); st *= 10 ** (-3 / 20) / (np.abs(st).max() + 1e-9)
    with wave.open(os.path.join(out, name + ".wav"), "wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype("<i2").tobytes())
    print(name, round(len(x) / SR, 2), "s")

# cash register: lever clunk + drawer slide + two-bell "ka-ching"
b = np.zeros(int(1.6 * SR))
place(b, click(1800, 0.03) * 0.8, 0.0); place(b, thump(140, 0.08) * 0.5, 0.0)
dr = bp(noise(0.16), 400, 2500) * env(int(0.16 * SR), 0.03, 0.06) * 0.35; place(b, dr, 0.04)
place(b, bell(2093, [1, 2.76, 5.40, 8.93], [0.6, 0.35, 0.18, 0.1], 1.3, [1, 0.5, 0.25, 0.12]) * 0.55, 0.11)
place(b, bell(2637, [1, 2.76, 5.40], [0.7, 0.3, 0.15], 1.3, [1, 0.45, 0.2]) * 0.5, 0.17)
save("kaching", b)

# calendar / page flip: fast swish of paper + edge crackle
n = int(0.32 * SR); sw = bp(noise(0.32), 1200, 7000) * np.sin(np.linspace(0, np.pi, n)) ** 2.5
cr = np.zeros(n); [place(cr, click(rng.uniform(2500, 6000), 0.006) * rng.uniform(0.2, 0.6), rng.uniform(0.05, 0.25)) for _ in range(14)]
save("paper_flip", sw * 0.7 + cr)

# paper slap (sticky note / price tag landing)
b = np.zeros(int(0.25 * SR)); place(b, bp(noise(0.05), 600, 6000) * env(int(0.05 * SR), 0.001, 0.012), 0); place(b, thump(160, 0.1) * 0.35, 0)
save("paper_slap", b)

# rubber stamp: wood thunk + paper slap
b = np.zeros(int(0.4 * SR)); place(b, thump(85, 0.3) * 0.9, 0); place(b, click(900, 0.04, (0.4, 3)) * 0.8, 0); place(b, bp(noise(0.03), 1500, 7000) * env(int(0.03 * SR), 0.0005, 0.006) * 0.5, 0.002)
save("stamp", b)

# thunder: crack then rolling rumble
d = 3.2; n = int(d * SR); br = np.cumsum(noise(d)); br -= lp(br, 5); br = lp(br, 600) / 60
roll = br * (np.exp(-t(d) / 1.1) * (1 + 0.6 * np.sin(2 * np.pi * 1.7 * t(d) + 1) * np.sin(2 * np.pi * 0.6 * t(d))))
crack = hp(noise(0.25), 800) * env(int(0.25 * SR), 0.002, 0.05) * 0.6
b = np.zeros(n); place(b, crack, 0); b += roll * np.minimum(t(d) / 0.08, 1)
save("thunder", b, 0.6)

# marker underline: squeaky felt-tip stroke
d = 0.55; tt = t(d); sq = bp(noise(d), 2000, 4200) * (0.5 + 0.5 * np.sin(2 * np.pi * 9 * tt)) ** 2 * np.sin(np.pi * tt / d) ** 0.6
tone = np.sin(2 * np.pi * (1650 + 120 * np.sin(2 * np.pi * 7 * tt)) * tt) * 0.06 * np.sin(np.pi * tt / d)
save("marker", sq * 0.6 + tone)

# printing press: motor hum + rhythmic clacks + paper feed, 2.4 s (loopable body)
d = 2.4; tt = t(d); hum = sum(np.sin(2 * np.pi * 55 * k * tt) / k for k in (1, 2, 3, 5)) * 0.12 * np.minimum(tt / 0.3, 1)
b = hum.copy()
for k in np.arange(0.05, d - 0.1, 0.11): place(b, add(click(900, 0.03, (0.5, 2.5)) * 0.7, click(2600, 0.012) * 0.4) * rng.uniform(0.75, 1), k + rng.uniform(-0.004, 0.004))
b += bp(noise(d), 2500, 8000) * 0.05 * np.minimum(tt / 0.3, 1)
save("printer", b)

# money rustle: crinkly banknotes
d = 0.9; n = int(d * SR); b = bp(noise(d), 1500, 9000) * 0.08 * np.sin(np.pi * t(d) / d)
for _ in range(90): place(b, click(rng.uniform(2000, 7000), rng.uniform(0.004, 0.012)) * rng.uniform(0.15, 0.7), rng.uniform(0, d - 0.02))
save("money_rustle", b)

# bill counter: fast flicks of notes
d = 0.8; b = np.zeros(int(d * SR))
for i, k in enumerate(np.arange(0, d - 0.03, 1 / 32)): place(b, add(click(3800, 0.008) * 0.8, click(1200, 0.01) * 0.3) * (0.7 + 0.3 * np.sin(i)), k)
b += hum[:len(b)] * 0.3
save("bill_count", b)

# wooden seesaw creak + settle thump
d = 0.9; tt = t(d); f = 110 + 40 * np.sin(2 * np.pi * 1.1 * tt)
pulses = np.zeros_like(tt); ph = np.cumsum(f / SR); idx = np.where(np.diff(np.floor(ph)) > 0)[0]
pulses[idx] = rng.uniform(0.5, 1, len(idx)); cr = bp(fftconvolve(pulses, np.exp(-np.arange(200) / 30))[:len(tt)], 350, 1600) * np.sin(np.pi * tt / d) ** 0.8
b = cr * 0.9; place(b, thump(100, 0.25) * 0.5, 0.62)
save("creak", b)

# single coin drop on a hard floor: three bounces + roll-off
b = np.zeros(int(1.4 * SR))
for at, a in [(0, 1), (0.21, 0.6), (0.36, 0.35), (0.46, 0.2), (0.53, 0.12)]:
    place(b, add(bell(3300, [1, 1.47, 2.62, 3.9], [0.25, 0.18, 0.1, 0.06], 0.6, [1, 0.7, 0.4, 0.2]) * a * 0.5, click(5000, 0.004) * a * 0.3), at)
save("coin_drop", b)

# typewriter keys (for titles)
d = 1.0; b = np.zeros(int(d * SR))
for k in np.arange(0, 0.8, 0.075): place(b, add(click(1500, 0.02, (0.5, 3)) * rng.uniform(0.6, 1), thump(220, 0.04) * 0.2), k + rng.uniform(-0.01, 0.01))
save("typewriter", b)

# ballpoint pen click
b = np.zeros(int(0.15 * SR)); place(b, click(3200, 0.008), 0); place(b, click(2400, 0.008) * 0.7, 0.045)
save("pen_click", b)

# office room tone (HVAC + faint distant hum), 6 s, very quiet bed
d = 6; tt = t(d); bed = lp(np.cumsum(noise(d)) * 0.02, 400); bed -= lp(bed, 20); bed += lp(noise(d), 2500) * 0.02 + np.sin(2 * np.pi * 60 * tt) * 0.01
save("office_tone", bed, 0.8)
