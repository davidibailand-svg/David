#!/usr/bin/env python3
"""Original vintage piano + pad music bed with tape wobble and vinyl crackle.
usage: make_bed_vintage.py out.wav total_seconds sections.json
sections.json: [[start_s, "mood"], ...] mood in warm|curious|tense|hope|rush|reflect"""
import sys, json, numpy as np, wave
out, total, secf = sys.argv[1], float(sys.argv[2]), sys.argv[3]
SR = 44100; N = int(total * SR); t = np.arange(N) / SR
secs = json.load(open(secf))
note = lambda n: 440 * 2 ** ((n - 69) / 12)
PROG = {  # midi chords (root position-ish), one chord per bar
 "warm":   [[48,55,64,67],[45,52,60,64],[41,48,57,60],[43,50,59,62]],
 "curious":[[45,52,60,64],[41,48,57,64],[43,50,59,62],[40,47,55,64]],
 "tense":  [[45,52,57,60],[41,48,53,57],[44,51,56,60],[40,47,52,56]],
 "hope":   [[48,55,64,67],[43,50,59,67],[45,52,60,64],[41,48,57,65]],
 "rush":   [[50,57,62,66],[47,54,59,62],[43,50,55,62],[45,52,57,61]],
 "reflect":[[41,48,57,64],[43,50,59,62],[40,47,55,64],[45,52,60,64]],
}
BPM = {"warm":72,"curious":78,"tense":66,"hope":80,"rush":92,"reflect":68}
y = np.zeros(N)
def mood_at(x):
    m = secs[0][1]
    for a, mm in secs:
        if x >= a: m = mm
    return m
def piano(f, dur, vel):
    n = int(dur * SR); tt = np.arange(n) / SR
    env = np.exp(-tt * 2.2) * (1 - np.exp(-tt * 300))
    sig = sum(np.sin(2*np.pi*f*k*tt) * a for k, a in ((1,1),(2,.45),(3,.18),(4,.08)))
    return sig * env * vel
pos = 0.0; bar = 0
while pos < total:
    m = mood_at(pos); bl = 60 / BPM[m] * 4
    ch = PROG[m][bar % 4]
    # pad
    a, b = int(pos * SR), min(N, int((pos + bl + 0.6) * SR))
    if b <= a: break
    tt = np.arange(b - a) / SR; env = np.minimum(1, tt / 0.8) * np.minimum(1, (bl + 0.6 - tt) / 0.6).clip(0)
    for n in ch: y[a:b] += 0.035 * env * (np.sin(2*np.pi*note(n)*tt) + 0.3*np.sin(2*np.pi*note(n)*2.003*tt))
    # piano arpeggio
    beats = 8 if m in ("rush", "hope") else 4
    order = [0,2,1,3,2,1,3,2]
    for k in range(beats):
        st = pos + k * bl / beats
        n = ch[order[k % 8]] + 12
        p = piano(note(n), 2.5, 0.10 if k else 0.14)
        i = int(st * SR); j = min(N, i + len(p))
        if j > i: y[i:j] += p[:j - i]
    pos += bl; bar += 1
# tape wobble via small resample modulation
wob = 1 + 0.0018 * np.sin(2*np.pi*0.6*t) + 0.0009*np.sin(2*np.pi*3.1*t)
idx = np.cumsum(wob); idx = idx / idx[-1] * (N - 1)
y = np.interp(idx, np.arange(N), y)
# lowpass (one-pole) for warmth
a = 0.18; z = np.empty_like(y); acc = 0.0
yy = y
from itertools import accumulate
from scipy.signal import lfilter
z = lfilter([a], [1, -(1 - a)], yy)
# crackle
rng = np.random.default_rng(7)
cr = np.zeros(N); pops = rng.integers(0, N, int(total * 6)); cr[pops] = rng.normal(0, 0.25, len(pops))
cr += rng.normal(0, 0.004, N)
z = z + np.convolve(cr, np.exp(-np.arange(40) / 6), 'same') * 0.25
# fades
f = int(2 * SR); z[:f] *= np.linspace(0, 1, f); z[-f*2:] *= np.linspace(1, 0, f*2)
z = z / np.max(np.abs(z)) * 0.6
w = wave.open(out, 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((z * 32767).astype(np.int16).tobytes()); w.close(); print("bed ok", out)
