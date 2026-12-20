#!/usr/bin/env python3
"""Align Spanish VO files, join them, cut per EN part, and build ES->EN time warps."""
import json, re, subprocess, os, sys
R = '/home/user/stickstory/StickStory-Pack'; V = f'{R}/02-videos/ugly-businesses-10k'; ES = f'{V}/es'; ENG = f'{R}/00-setup/engine'
OUTJ = f'{ENG}/src/videos/ugly-businesses-10k/es'; PUB = f'{ENG}/public/ugly-businesses-10k'
PF = ['parte_1_intro.txt', 'parte_2_negocios_1-3.txt', 'parte_3_negocios_4-6.txt', 'parte_4_negocios_7-9.txt', 'parte_5_negocios_10-12.txt', 'parte_6_cuenta_honesta_y_cierre.txt']
EN_DUR = [94.78, 321.9, 286.4, 249.9, 297.0, 115.5]
tokES = lambda l: re.findall(r"[0-9A-Za-zÁÉÍÓÚÜÑáéíóúüñ']+", l)
tokEN = lambda l: [w.rstrip('.-') for w in re.findall(r"[A-Za-z0-9][A-Za-z0-9'’.-]*", l.replace('(', ' ').replace(')', ' '))]

def silences(audio):
    log = subprocess.run(['ffmpeg', '-hide_banner', '-i', audio, '-af', 'silencedetect=noise=-38dB:d=0.25', '-f', 'null', '-'], capture_output=True, text=True).stderr
    st = [float(x) for x in re.findall(r'silence_start: ([\d.]+)', log)]; en = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', log)]
    return [(a + b) / 2 for a, b in zip(st, en)]
def align_range(audio, lines, t0, t1, tag, depth=0):
    """align lines (list of str) against audio[t0:t1]; on failure split in two at a silence"""
    clip = f'{ES}/vo/_clip_{tag}.wav'; subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', audio, '-ss', str(t0), '-to', str(t1), clip], check=True)
    tf = f'{ES}/vo/_clip_{tag}.txt'; open(tf, 'w').write('\n'.join(lines) + '\n'); jf = f'{ES}/vo/_clip_{tag}.json'
    r = subprocess.run(['python3', '-I', f'{R}/00-setup/tools/voice/es_align.py', clip, tf, jf], capture_output=True, text=True)
    if os.path.exists(jf) and 'aligned' in r.stdout:
        return [{'word': w['word'], 'start': w['start'] + t0, 'end': w['end'] + t0} for w in json.load(open(jf))]
    if len(lines) < 2 or depth > 6:
        ws = [w for l in lines for w in tokES(l)]; tot = sum(len(w) + 1 for w in ws); t = t0 + 0.15; span = (t1 - t0) - 0.3; out = []
        for w in ws: d = span * (len(w) + 1) / tot; out.append({'word': w, 'start': t, 'end': t + d * 0.9}); t += d
        print(f'  fallback proportional timing for {tag} ({len(ws)} words, {t1-t0:.1f}s)'); return out
    m = len(lines) // 2; frac = sum(len(l) for l in lines[:m]) / sum(len(l) for l in lines); guess = t0 + (t1 - t0) * frac
    cands = [x for x in silences(audio) if t0 + 2 < x < t1 - 2]; cut = min(cands, key=lambda x: abs(x - guess)) if cands else guess
    print(f'  split {tag} at {cut:.1f}s (guess {guess:.1f})')
    return align_range(audio, lines[:m], t0, cut, tag + 'a', depth + 1) + align_range(audio, lines[m:], cut, t1, tag + 'b', depth + 1)
G = []  # global ES lines: (part, idx, text)
for k, f in enumerate(PF):
    for i, l in enumerate([x for x in open(f'{ES}/{f}').read().split('\n') if x.strip()]): G.append((k, i, l))
def find(sub, start=0):
    for j in range(start, len(G)):
        if sub in G[j][2]: return j
    raise SystemExit('not found ' + sub)
b2 = find('tres mil quinientos al mes.', 13); b3 = find('operadores ya establecidos.', b2 + 1); b4 = find('cuando los constructores confían en ti.', b3 + 1); b5 = find('semipasivo, si compras bien.', b4 + 1)
FILES = [(0, 12), (13, b2), (b2 + 1, b3), (b3 + 1, b4), (b4 + 1, b5), (b5 + 1, len(G) - 1)]
words = []; parts = []; off = 0.0
for n, (a, b) in enumerate(FILES, 1):
    txt = '\n'.join(G[j][2] for j in range(a, b + 1)) + '\n'; tf = f'{ES}/vo/file{n}.txt'; open(tf, 'w').write(txt)
    jf = f'{ES}/vo/file{n}.json'
    if not os.path.exists(jf):
        src = f'{ES}/in/es_{n}.mp3'; D = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', src]))
        Wr = align_range(src, [G[j][2] for j in range(a, b + 1)], 0, D, f'f{n}'); json.dump(Wr, open(jf, 'w')); print(n, len(Wr), 'words aligned')
    W = json.load(open(jf)); li = []
    for j in range(a, b + 1): li += [j] * len(tokES(G[j][2]))
    assert len(li) == len(W), (n, len(li), len(W))
    c0 = max(0, W[0]['start'] - 0.25); c1 = W[-1]['end'] + 0.35
    seg = f'{ES}/vo/seg{n}.wav'; subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', f'{ES}/in/es_{n}.mp3', '-ss', str(c0), '-to', str(c1), '-ar', '48000', '-ac', '1', seg], check=True)
    for w, l in zip(W, li): words.append({'w': w['word'], 's': w['start'] - c0 + off, 'e': w['end'] - c0 + off, 'line': l})
    parts.append(seg); off += c1 - c0
open(f'{ES}/vo/list.txt', 'w').write(''.join(f"file '{p}'\n" for p in parts))
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', f'{ES}/vo/list.txt', '-c', 'copy', f'{ES}/vo/es_all.wav'], check=True)
print('ES total', round(off, 2), 's,', len(words), 'words')
for k in range(6):
    lines = [j for j in range(len(G)) if G[j][0] == k]; pw = [w for w in words if G[w['line']][0] == k]
    if not pw: continue
    complete = all(any(w['line'] == j for w in pw) for j in lines)
    if not complete: print(f'part {k+1}: incomplete (missing audio) -> skipped'); continue
    t0 = max(0, pw[0]['s'] - 0.2); t1 = pw[-1]['e'] + 0.3; dur = t1 - t0
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', f'{ES}/vo/es_all.wav', '-ss', str(t0), '-to', str(t1), '-ar', '48000', '-ac', '1', f'{PUB}/vo_es_p{k+1}.wav'], check=True)
    ENW = json.load(open(f'{V}/vo/words.json' if k == 0 else f'{V}/vo/words_p{k+1}.json')); ENL = [x for x in open(f'{V}/vo/script_p{k+1}.txt').read().split('\n') if x.strip()]
    cnt = [len(tokEN(l)) for l in ENL]; assert sum(cnt) == len(ENW), (k, sum(cnt), len(ENW))
    extra = len(lines) - len(ENL); assert extra == 0 or (k == 5 and extra == 1), (k, len(ENL), len(lines))
    anc = [(0.0, 0.0)]; e0 = 0
    for i, j in enumerate(lines):
        if i >= len(ENL):  # spoken disclaimer -> on-screen disclaimer card (EN 111.1-114.8)
            T = [111.1 + (114.8 - 111.1) * q / 10 for q in range(11)]
        else:
            en = ENW[e0:e0 + cnt[i]]; e0 += cnt[i]; T = [w['start'] for w in en] + [en[-1]['end']]
        es = [w for w in pw if w['line'] == j]; n = len(es)
        for q, w in enumerate(es):
            p = q / n * (len(T) - 1); a = int(p); fr = p - a; ent = T[a] + (T[min(a + 1, len(T) - 1)] - T[a]) * fr
            anc.append((w['s'] - t0, ent))
        anc.append((es[-1]['e'] - t0, T[-1]))
    esd = dur + 1.0; anc.append((esd, EN_DUR[k]))
    xs, ys = [], []
    for x, y in sorted(anc):
        if xs and (x <= xs[-1] + 1e-3 or y <= ys[-1] + 1e-3): continue
        xs.append(round(x, 3)); ys.append(round(y, 3))
    json.dump({'es': xs, 'en': ys, 'dur': round(esd, 3), 'audio': round(dur, 3)}, open(f'{OUTJ}/warp_p{k+1}.json', 'w'))
    print(f'part {k+1}: ES audio {dur:.1f}s (EN {EN_DUR[k]-1:.1f}s), anchors {len(xs)}')
