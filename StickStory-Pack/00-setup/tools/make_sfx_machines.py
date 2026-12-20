#!/usr/bin/env python3
"""Clean synthetic SFX for the machines video -> engine/public/sfx_foley: hiss, laser_buzz, sewing, whir, clunk, click, tuft, beep_print."""
import numpy as np, wave, os
SR = 44100; OUT = os.path.join(os.path.dirname(__file__), '..', 'engine', 'public', 'sfx_foley'); os.makedirs(OUT, exist_ok=True)
rng = np.random.default_rng(7)
def env(n, a=0.01, r=0.2):
    e = np.ones(n); A = int(a * SR); R = int(r * SR)
    if A: e[:A] = np.linspace(0, 1, A)
    if R: e[-R:] *= np.linspace(1, 0, R)
    return e
def lp(x, k=8): return np.convolve(x, np.ones(k) / k, 'same')
def save(name, x):
    x = x / (np.max(np.abs(x)) + 1e-9) * 0.8
    with wave.open(os.path.join(OUT, name + '.wav'), 'w') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32767).astype(np.int16).tobytes())
t = lambda d: np.arange(int(d * SR)) / SR
# steam hiss
n = rng.standard_normal(int(1.4 * SR)); h = n - lp(n, 6); save('hiss', h * env(len(h), 0.08, 0.6) * 0.6)
# laser buzz
tt = t(1.2); x = np.sign(np.sin(2 * np.pi * 220 * tt)) * 0.3 + np.sin(2 * np.pi * 880 * tt) * 0.2; save('laser_buzz', lp(x, 4) * env(len(tt), 0.02, 0.2))
# sewing (rapid needle ticks)
tt = t(1.5); x = np.zeros_like(tt)
for k in np.arange(0, 1.5, 1 / 18): i = int(k * SR); m = min(len(x) - i, 600); x[i:i + m] += np.exp(-np.arange(m) / 80) * np.sin(2 * np.pi * 1800 * np.arange(m) / SR)
x += np.sin(2 * np.pi * 90 * tt) * 0.15; save('sewing', x * env(len(tt), 0.05, 0.3))
# motor whir (3D printer stepper)
tt = t(1.6); f = 300 + 80 * np.sin(2 * np.pi * 1.3 * tt); x = np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.4 + np.sin(2 * np.pi * np.cumsum(f * 2) / SR) * 0.2; save('whir', x * env(len(tt), 0.1, 0.4))
# lever clunk
tt = t(0.35); x = np.sin(2 * np.pi * 110 * tt) * np.exp(-tt * 18) + lp(rng.standard_normal(len(tt)), 3) * np.exp(-tt * 40) * 0.5; save('clunk', x)
# UI click
tt = t(0.08); x = np.sin(2 * np.pi * 2400 * tt) * np.exp(-tt * 90); save('click', x)
# tufting gun (fast thumps)
tt = t(1.4); x = np.zeros_like(tt)
for k in np.arange(0, 1.4, 1 / 22): i = int(k * SR); m = min(len(x) - i, 900); x[i:i + m] += np.exp(-np.arange(m) / 150) * np.sin(2 * np.pi * 160 * np.arange(m) / SR)
save('tuft', x * env(len(tt), 0.03, 0.3))
# label printer
tt = t(1.1); x = lp(rng.standard_normal(len(tt)), 2) * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 40 * tt))) * 0.4; save('beep_print', x * env(len(tt), 0.02, 0.2))
print('ok')
