#!/usr/bin/env python3
"""Build a calm, constant-rhythm shot list (~1 image / 5 s) for 'What If the Whole World Used One Currency?'.
Sections: (cue, time label, [image numbers], [(cue, card_id, seconds)])."""
import json, re
ENG = '/home/user/stickstory/StickStory-Pack/00-setup/engine'
W = json.load(open(f'{ENG}/src/videos/whatif/moneda_words.json'))
STEP = 5.0
def norm(p): return [re.sub(r"[^a-z0-9'$-]", "", x) for x in p.lower().split()]
def cue(p, after=0.0):
    q = norm(p)
    for i in range(len(W) - len(q) + 1):
        if W[i][1] < after - 0.01: continue
        if all(W[i + k][0] == q[k] for k in range(len(q))): return W[i][1]
    raise SystemExit(f'cue not found: {p} after {after}')
STARTS = [w[1] for w in W]
def snap(t):  # nearest word start
    return min(STARTS, key=lambda x: abs(x - t))

S = [
 ("it's january first", "DAY 1 · 7:02 AM", [6, 7, 8, 9, 10, 11, 12, 13], [("it's january first", "clip:clip1", 5.6), ("that's two globes and forty", "globe", 4.0), ("as of this morning the", "clip:clip2", 6.0), ("about a hundred and eighty", "c180", 5)]),
 ("marcus calls you from the airport", "DAY 1 · 9:40 AM", [14, 15, 16], []),
 ("at the grocery store", "DAY 2", [17, 18, 19, 20], [("official statistics from eurostat", "teuro", 6)]),
 ("it's the day you send money", "DAY 3", [21, 23, 22, 24, 25], [("according to the world bank", "remit", 6.5), ("over six years almost", "k1000", 4.5)]),
 ("your business is small", "WEEK 2", [26, 27, 28, 29, 30], []),
 ("your cousin iv", "MONTH 2", [31, 32, 33], [("the same phone costs", "phone", 6)]),
 ("marcus finally lands a job", "MONTH 4", [35, 34, 36], [("according to the latest survey", "fx", 7)]),
 ("amara knocks on your door again", "MONTH 7", [37, 38, 39, 40, 41], []),
 ("by the globe's first anniversary", "YEAR 1", [42, 43, 44, 45, 46], [("in 1961 mundell published", "mundell", 7)]),
 ("the crisis starts in a place", "YEAR 3 · MARCH", [47, 48, 49, 50, 51, 52], [("and here's the problem", "rate", 6)]),
 ("rafa loses his job", "YEAR 3 · JUNE", [53, 54, 55, 56, 57, 58, 59, 60, 61], [("it launched in 1999", "euro", 5.5), ("greece lost about a quarter", "greece", 7), ("the krona lost about half", "iceland", 6)]),
 ("one night marcus shows up", "YEAR 3 · AUGUST", [62, 63, 64, 65, 66], [("the british economist john", "bancor", 6), ("in 2009 the governor", "z2009", 5)]),
 ("in your mom's region", "YEAR 4", [67, 68, 69, 70, 71, 72, 73, 74, 75], [("panama has used the", "dollar", 9), ("they gained stability in exchange", "trade", 4.5)]),
 ("you spend the afternoon", "REFERENDUM DAY", [76, 77, 78], []),
 ("rafa finds a job", "ONE YEAR LATER", [79, 80, 81, 82, 83, 84], [("so would you trade your jar", "question", 6)]),
]
END = W[-1][2] + 1.5
MOVES = ["push", "panR", "tiltUp", "drift", "pull", "panL", "diag", "tiltDown", "arc"]
FOCUS2 = [[120, 40, 1.3], [-120, 20, 1.3], [0, 60, 1.35], [80, -40, 1.25], [-80, 0, 1.3]]
shots, overlays = [], []; mi = 0; prev_end = None
starts = []; after = 0
for c, lab, imgs, cards in S:
    a = cue(c, after); starts.append(a); after = a
for si, (c, lab, imgs, cards) in enumerate(S):
    a = starts[si] if si else 0.0
    b = starts[si + 1] if si + 1 < len(S) else END
    overlays.append({"t": round(starts[si] + 0.2, 3), "label": lab})
    cs = []; aft = a
    for cp, cid, d in cards:
        t = cue(cp, aft); cs.append((t, min(t + d, b), cid)); aft = t
    # gaps
    gaps = []; cur = a
    for t0, t1, cid in cs:
        if t0 - cur > 0.5: gaps.append((cur, t0))
        cur = t1
    if b - cur > 0.5: gaps.append((cur, b))
    total = sum(g1 - g0 for g0, g1 in gaps); nslots = max(len(gaps), round(total / (3.6 if si == 0 else STEP)))
    # images sequence: spread imgs over nslots in order, repeating with a closer framing
    seq = []
    for k in range(nslots):
        idx = int(k * len(imgs) / nslots) if nslots >= len(imgs) else round(k * (len(imgs) - 1) / max(1, nslots - 1))
        rep = sum(1 for x in seq if x[0] == imgs[idx])
        seq.append((imgs[idx], rep))
    if si == 0: seq = [(x, 0) for x in imgs][:nslots] + [(imgs[-1 - j % len(imgs)], 1) for j in range(max(0, nslots - len(imgs)))]
    # allocate slots to gaps proportionally
    alloc = [max(1, round(nslots * (g1 - g0) / total)) for g0, g1 in gaps] if total > 0 else []
    while sum(alloc) > nslots and max(alloc) > 1: alloc[alloc.index(max(alloc))] -= 1
    while sum(alloc) < nslots: alloc[alloc.index(max(alloc))] += 1
    k = 0; items = []
    for (g0, g1), n in zip(gaps, alloc):
        for j in range(n):
            t = g0 if j == 0 else snap(g0 + (g1 - g0) * j / n)
            img, rep = seq[min(k, len(seq) - 1)]; k += 1
            mv = MOVES[mi % len(MOVES)]; mi += 1
            sh = {"t": round(t, 3), "type": "img", "src": img, "mv": mv}
            if rep: sh["focus"] = FOCUS2[(img + rep) % len(FOCUS2)]
            items.append(sh)
    for t0, t1, cid in cs: items.append({"t": round(t0, 3), "type": "clip", "src": cid[5:]} if cid.startswith("clip:") else {"t": round(t0, 3), "type": "card", "id": cid})
    items.sort(key=lambda x: x["t"]); shots += items
shots.sort(key=lambda x: x["t"])
# de-dup identical consecutive images
out = []
for s in shots:
    if out and s["type"] == "img" and out[-1]["type"] == "img" and out[-1]["src"] == s["src"] and "focus" not in s:
        s["focus"] = FOCUS2[s["src"] % len(FOCUS2)]
    out.append(s)
split = starts[9]
json.dump({"shots": out, "overlays": overlays, "end": round(END, 2), "split": round(split - 0.4, 2)}, open(f'{ENG}/src/videos/whatif/moneda_shots.json', 'w'))
gaps = [b["t"] - a["t"] for a, b in zip(out, out[1:])]
print(len(out), 'shots,', sum(1 for s in out if s["type"] == "card"), 'cards; avg', round(END / len(out), 2), 's; min', round(min(gaps), 2), 'max', round(max(gaps), 2), '; split at', round(split, 1), 'end', round(END, 1))
