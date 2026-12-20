#!/usr/bin/env python3
"""Shot list for '7 Laziest Businesses to Make Money in 2027'.
Per section: free items (images/clips in script order) fill the gaps between pinned items (cards, David, gauges) at cue times."""
import json, re
ENG = '/home/user/stickstory/StickStory-Pack/00-setup/engine'
W = json.load(open(f'{ENG}/src/videos/laziest_words.json'))
norm = lambda x: re.sub(r"[^a-z0-9'$-]", "", x.lower())
def cue(p, after=0.0):
    q = [norm(x) for x in p.split()]
    for i in range(len(W) - len(q) + 1):
        if W[i][1] < after - 0.01: continue
        if all(norm(W[i + k][0]) == q[k] for k in range(len(q))): return W[i][1]
    raise SystemExit(f'cue not found: {p} after {after}')
STARTS = [w[1] for w in W]; snap = lambda t: min(STARTS, key=lambda x: abs(x - t))
CLIPS = set(range(2, 42))
def il(a, b):  # interleave two ordered lists proportionally
    out, i, j = [], 0, 0
    while i < len(a) or j < len(b):
        if j >= len(b) or (i < len(a) and i / max(1, len(a)) <= j / max(1, len(b))): out.append(a[i]); i += 1
        else: out.append(b[j]); j += 1
    return out
R = lambda a, b: list(range(a, b + 1))
SEC = [
 ("there's one phrase the", None, R(2, 17), []),
 ("emily mcdermott used to", "#1 · DIGITAL PRODUCTS", R(18, 39) + R(146, 151), [
   ("according to her own interviews", "card:emily"), ("the cost to start is tiny", "card:etsyfees"), ("the way i see it", 33),
   ("what does this look like", "card:etsymath"), ("on the laziness meter digital", 40), ("the startup cost can be close", "card:meter1")]),
 ("next up is a business", "#2 · GARAGE & STORAGE SPACE", il(R(41, 57), R(152, 166)), [
   ("according to financebuzz a driveway", "card:neighbor"), ("what almost nobody tells you first", 157), ("let's do some simple math", "card:garagemath"),
   ("on the laziness meter renting out your garage", 58), ("it's probably the laziest business", "card:meter2")]),
 ("in 2012 jim battan", "#3 · BACKYARD & POOL RENTALS", il([x for x in R(59, 75) if x != 71], R(167, 182)), [
   ("according to documents cnbc reviewed", "card:jim"), ("according to swimply most hosts", "card:swimply"), ("if you ask me this business", 71),
   ("let's run the numbers on a more", "card:poolmath"), ("on the laziness meter renting out your backyard", 76), ("there's money in it", "card:meter3")]),
 ("you've definitely seen these machines", "#4 · AIR & VACUUM MACHINES", il(R(77, 91), [x for x in R(183, 197) if x != 190]), [
   ("companies like excel tire gauge", "card:airsplit"), ("according to industry guides a basic", "card:aircost"), ("how much does one machine", 190),
   ("in california for example", "card:calaw"), ("here's an example with round", "card:airmath"), ("on the laziness meter air", 92), ("the startup cost is a few", "card:meter4")]),
 ("if you own or can", "#5 · LAND FOR CAMPSITES & RVS", il(R(93, 105), [x for x in R(198, 212) if x != 205]), [
   ("according to a 2022 press", "card:hipcamp"), ("pay attention to that number", 205), ("let's run the numbers with the mendocino", "card:campmath"),
   ("on the laziness meter land", "card:meter5")]),
 ("chris brown retired at", "#6 · BILLBOARD ADVERTISING", il([x for x in R(106, 118) if x != 116], R(213, 227)), [
   ("in a 2024 interview", "card:chris"), ("according to industry guides building", "card:bbcost"), ("in a small town a billboard", "card:bbrent"),
   ("since 1965 a federal law", "card:hba"), ("honestly i think this business", 116), ("let's do the math on a small", "card:bbmath"),
   ("on the laziness meter billboards", 119), ("but the startup cost is the highest", "card:meter6")]),
 ("we saved one of the", "#7 · TRAILER RENTALS", il(R(120, 132), [x for x in R(228, 240) if x != 236]), [
   ("matt withers owner of", "card:trailer"), ("the hardest part of this business", 236), ("here's a simple example a utility", "card:trailermath"),
   ("on the laziness meter trailer", 133), ("the startup cost is reasonable", "card:meter7")]),
 ("before the final ranking", "THE MISTAKES THAT KEEP REPEATING", R(134, 137) + R(241, 244), [("the first is confusing", "card:mistakes")]),
 ("let's put it all in", "THE LAZINESS METER RANKING", [139, 140, 141, 245, 247], [
   ("let's put it all in", 138), ("in first place the laziest", "card:ranking"), ("if we rank them by", "card:costrank"), ("that might be the most useful", 246)]),
 ("if you look at the", None, [142, 144, 250], [
   ("to me the word lazy", 143), ("in the business world that", "card:leverage"), ("if you like businesses that", 248), ("and if you want to keep", 249), ("see you in the next", 145)]),
]
END = W[-1][2] + 2.0
MOVES = ["push", "panR", "tiltUp", "drift", "pull", "panL", "diag", "tiltDown", "arc"]
starts = []; after = 0
for c, *_ in SEC: t = cue(c, after); starts.append(t); after = t
starts[0] = 0.0
def mk(item, t):
    if isinstance(item, str) and item.startswith("card:"): return {"t": t, "type": "card", "id": item[5:]}
    n = int(item)
    return {"t": t, "type": "clip" if n in CLIPS else "img", "src": n}
shots, labels = [], []; mi = 0
for si, (c, lab, free, pins) in enumerate(SEC):
    a = starts[si]; b = starts[si + 1] if si + 1 < len(SEC) else END
    if lab: labels.append({"t": round(starts[si] + 0.15, 3), "label": lab})
    P = []; aft = a
    for pc, it in pins:
        t = cue(pc, aft); P.append((t, it)); aft = t
    # pinned slots: card 7 s, image/clip 5 s (cut by next pin / section end)
    fixed = []
    for k, (t, it) in enumerate(P):
        d = 7.0 if isinstance(it, str) else 5.0
        e = min(t + d, P[k + 1][0] if k + 1 < len(P) else b, b); fixed.append((t, e, it))
    gaps = []; cur = a
    for t0, t1, _ in fixed:
        if t0 - cur > 0.8: gaps.append((cur, t0))
        cur = max(cur, t1)
    if b - cur > 0.8: gaps.append((cur, b))
    tot = sum(g1 - g0 for g0, g1 in gaps) or 1
    free = list(free); base = [x for x in free if int(x) not in CLIPS] or free; r = 0
    while tot / max(1, len(free)) > 6.2: free.append(base[r % len(base)]); r += 1
    alloc = [max(1, round(len(free) * (g1 - g0) / tot)) for g0, g1 in gaps]
    while sum(alloc) > len(free) and max(alloc) > 1: alloc[alloc.index(max(alloc))] -= 1
    while sum(alloc) < len(free): alloc[alloc.index(max(alloc))] += 1
    k = 0
    for (g0, g1), n in zip(gaps, alloc):
        for j in range(n):
            if k >= len(free): break
            t = g0 if j == 0 else snap(g0 + (g1 - g0) * j / n)
            shots.append(mk(free[k], round(t, 3))); k += 1
    for t0, _, it in fixed: shots.append(mk(it, round(t0, 3)))
shots.sort(key=lambda s: s["t"])
seen = {}
FOCUS2 = [[120, 40, 1.3], [-120, 20, 1.3], [0, 60, 1.35], [80, -40, 1.25], [-80, 0, 1.3]]
for s in shots:
    if s["type"] == "img":
        s["mv"] = MOVES[mi % len(MOVES)]; mi += 1
        r = seen.get(s["src"], 0); seen[s["src"]] = r + 1
        if r: s["focus"] = FOCUS2[(s["src"] + r) % len(FOCUS2)]
for k, s in enumerate(shots):
    nxt = shots[k + 1]["t"] if k + 1 < len(shots) else END
    s["d"] = round(nxt - s["t"], 3)
    if s["type"] == "clip": s["rate"] = round(min(1.0, 4.9 / (s["d"] + 0.5)), 3)
PARTS = [0.0, starts[3] - 0.35, starts[5] - 0.35, starts[7] - 0.35]
json.dump({"shots": shots, "labels": labels, "end": round(END, 2), "parts": [round(x, 2) for x in PARTS]}, open(f'{ENG}/src/videos/laziest_shots.json', 'w'))
d = [s["d"] for s in shots]
print(len(shots), 'shots', sum(s["type"] == "card" for s in shots), 'cards; avg', round(END / len(shots), 2), 'parts', [round(x, 1) for x in PARTS], 'end', round(END, 1))
for s in shots:
    if s["d"] > 8.5 or s["d"] < 2.2: print('  ', round(s["t"], 1), s.get("src", s.get("id")), round(s["d"], 1))
used = {s["src"] for s in shots if "src" in s}; print('unused images:', sorted(set(range(2, 251)) - used))
