#!/usr/bin/env python3
"""Spanish forced alignment (CMU Sphinx es-5.2 + rule-based LatAm G2P).
usage: es_align.py audio script.txt out.json      -> [{word,start,end}]
       es_align.py --recog audio t0 t1             -> free recognition of a window (to identify coverage)"""
import sys, os, re, json, wave, subprocess, unicodedata
from pocketsphinx import Decoder
M = os.path.join(os.path.dirname(__file__), '../../../01-assets/asr/cmusphinx-es-5.2')
HMM = os.path.join(M, 'model_parameters/voxforge_es_sphinx.cd_ptm_4000'); LM = os.path.join(M, 'etc/es-20k.lm'); DIC = os.path.join(M, 'etc/voxforge_es_sphinx.dic')
OVR = {'danny': 'd a n i', 'dropshipping': 'd r o p s i p i n', 'cool': 'k u l', 'app': 'a p', 'junk': 'y a n k', 'king': 'k i n', 'got': 'g o t', 'ticket': 't i k e t', 'pro': 'p r o', 'cripto': 'k r i p t o', 'y': 'i', 'wow': 'u a u'}
def g2p(w):
    if w in OVR: return OVR[w]
    s = w.lower(); s = s.replace('ü', 'W')
    s = ''.join(c for c in unicodedata.normalize('NFD', s) if unicodedata.category(c) != 'Mn' or c == '̃')
    s = s.replace('ñ', 'ñ')
    out = []; i = 0
    while i < len(s):
        c = s[i]; nx = s[i + 1] if i + 1 < len(s) else ''
        if s.startswith('ch', i): out.append('ch'); i += 2; continue
        if s.startswith('ll', i): out.append('ll'); i += 2; continue
        if s.startswith('rr', i): out.append('rr'); i += 2; continue
        if s.startswith('qu', i): out.append('k'); i += 2; continue
        if s.startswith('gu', i) and i + 2 < len(s) and s[i + 2] in 'ei': out.append('g'); i += 2; continue
        if c == 'W': out.append('u'); i += 1; continue
        if c == 'c': out.append('s' if nx in 'ei' and nx else 'k'); i += 1; continue
        if c == 'g': out.append('j' if nx in 'ei' and nx else 'g'); i += 1; continue
        if c == 'z': out.append('s'); i += 1; continue
        if c == 'h': i += 1; continue
        if c == 'v': out.append('b'); i += 1; continue
        if c == 'w': out.append('u'); i += 1; continue
        if c == 'ñ': out.append('gn'); i += 1; continue
        if c == 'x': out += ['k', 's']; i += 1; continue
        if c == 'r' and i == 0: out.append('rr'); i += 1; continue
        if c == 'y': out.append('i' if (i == len(s) - 1 or nx not in 'aeiou') else 'y'); i += 1; continue
        if c == 'k': out.append('k'); i += 1; continue
        if c in 'abdefijlmnoprstu': out.append(c); i += 1; continue
        i += 1
    return ' '.join(out) or 'a'
def load16(a):
    tmp = '/tmp/_es16.wav'; subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', a, '-ar', '16000', '-ac', '1', tmp], check=True); return wave.open(tmp).readframes(10 ** 9)
if sys.argv[1] == '--recog':
    raw = load16(sys.argv[2]); a, b = float(sys.argv[3]), float(sys.argv[4])
    d = Decoder(hmm=HMM, lm=LM, dict=DIC, samprate=16000, loglevel='FATAL'); d.start_utt(); d.process_raw(raw[int(a * 32000):int(b * 32000)], full_utt=True); d.end_utt(); print(d.hyp().hypstr if d.hyp() else ''); sys.exit()
wav, scr, out = sys.argv[1:4]
text = open(scr).read()
disp = re.findall(r"[0-9A-Za-zÁÉÍÓÚÜÑáéíóúüñ']+", text)
toks = [re.sub(r"[^a-záéíóúüñ]", '', w.lower()) or 'a' for w in disp]
dfile = '/tmp/_es.dict'
with open(dfile, 'w') as f:
    for t in sorted(set(toks)): f.write(f'{t} {g2p(t)}\n')
d = Decoder(hmm=HMM, lm=LM, dict=dfile, samprate=16000, loglevel='FATAL')
raw = load16(wav)
d.set_align_text(' '.join(toks)); d.start_utt(); d.process_raw(raw, full_utt=True); d.end_utt()
segs = [(s.word, s.start_frame, s.end_frame) for s in d.seg() if s.word not in ('<s>', '</s>', '<sil>', '[NOISE]', '[SPEECH]')]
if len(segs) != len(toks): print('MISMATCH', len(segs), len(toks)); sys.exit(2)
res = [{'word': w, 'start': round(a / 100, 3), 'end': round((b + 1) / 100, 3)} for w, (_, a, b) in zip(disp, segs)]
json.dump(res, open(out, 'w'), indent=1); print(f'{len(res)} words aligned, last end {res[-1]["end"]}s')
