#!/usr/bin/env python3
"""Builds the ES->EN time warp for the Buffett documentary (sentence-level anchors) + Spanish quote word timings."""
import json, re, os
B = os.path.join(os.path.dirname(__file__), '../../../02-videos')
ENG = os.path.join(os.path.dirname(__file__), '../../engine/src/videos/buffett/es')
OFF = [0, 58.2, 249.1, 597.0]; EN_END = 597.0 + 397.6
enw = []
for k in range(4):
    for x in json.load(open(f'{B}/buffett-en/p{k+1}/words.json')): enw.append(dict(x, start=x['start'] + OFF[k]))
esw = json.load(open(f'{B}/buffett-es/words.json'))
en_par = [p for p in open(f'{B}/warren-buffett-casa/elevenlabs_v2_EN.txt').read().split('\n\n') if p.strip()]
es_par = [p for p in open(f'{B}/buffett-es/text.txt').read().split('\n\n') if p.strip()]
def tok_en(t): return [w.rstrip('.-') for w in re.findall(r"[A-Za-z0-9][A-Za-z0-9'’.-]*", t.replace('(', ' ').replace(')', ' '))]
def tok_es(t): return re.findall(r"[0-9A-Za-zÁÉÍÓÚÜÑáéíóúüñ']+", t)
def sents(p): return [s for s in re.split(r'(?<=[.?!…])\s+', p.strip()) if s.strip()]
assert sum(len(tok_en(p)) for p in en_par) == len(enw), (sum(len(tok_en(p)) for p in en_par), len(enw))
assert sum(len(tok_es(p)) for p in es_par) == len(esw), (sum(len(tok_es(p)) for p in es_par), len(esw))
anch = [(0.0, 0.0)]; ie = ix = 0
for pe, px in zip(en_par, es_par):
    se, sx = sents(pe), sents(px)
    if len(se) == len(sx):
        for a, b in zip(se, sx):
            anch.append((esw[ix]['start'], enw[ie]['start'])); ie += len(tok_en(a)); ix += len(tok_es(b))
    else:
        anch.append((esw[ix]['start'], enw[ie]['start'])); ie += len(tok_en(pe)); ix += len(tok_es(px))
anch.append((esw[-1]['end'] + 0.3, enw[-1]['end'] + 0.3)); anch.append((1103.33 + 2.0, EN_END))
es_, en_ = [], []
for a, b in anch:
    if es_ and (a <= es_[-1] + 0.05 or b <= en_[-1] + 0.05): continue
    es_.append(round(a, 3)); en_.append(round(b, 3))
json.dump({'es': es_, 'en': en_, 'dur': 1105.4, 'off': OFF}, open(f'{ENG}/warp.json', 'w'))
def W(t):
    for i in range(1, len(es_)):
        if t <= es_[i]: return en_[i-1] + (en_[i] - en_[i-1]) * (t - es_[i-1]) / (es_[i] - es_[i-1])
    return en_[-1]
def find(phrase, part):
    ws = tok_es(phrase); n = len(ws); low = [x['word'].lower() for x in esw]
    for i in range(len(esw) - n):
        if low[i:i+n] == [w.lower() for w in ws]: break
    else: raise SystemExit('quote not found: ' + phrase)
    disp = phrase.split(); assert len(disp) == n, (disp, ws)
    return [[d, round(W(esw[i+j]['start']) - OFF[part], 2)] for j, d in enumerate(disp)]
Q = {'p1': find('“Soy feliz ahí. Me mudaría si pensara que sería más feliz en otro lugar.”', 0),
     'q1': find('“Así soy yo. No relaciono lo que gasto con lo que voy a disfrutar algo.”', 3),
     'q2': find('“En invierno estoy calientito, en verano estoy fresco… no me imagino una casa mejor.”', 3)}
json.dump(Q, open(f'{ENG}/quotes.json', 'w'), ensure_ascii=False)
print(len(es_), 'anchors'); print(Q['p1'][:3], Q['q2'][-2:])
