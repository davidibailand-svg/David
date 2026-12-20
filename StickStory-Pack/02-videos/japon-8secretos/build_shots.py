#!/usr/bin/env python3
"""Shot list for '8 Japanese Secrets to Get Rich on a Low Salary'.
Anchors: (cue phrase, [items]); items share the time until the next anchor evenly.
Item: int = Flow image, 'cN' = Flow animated clip N, 'card:id' = data card. Labels and counter steps are cue-based."""
import json, re
ENG = '/home/user/stickstory/StickStory-Pack/00-setup/engine'
W = json.load(open(f'{ENG}/src/videos/japon/japon_words.json'))
def norm(p): return [re.sub(r"[^a-z0-9'$-]", "", x) for x in p.lower().split()]
def cue(p, after=0.0):
    q = norm(p)
    for i in range(len(W) - len(q) + 1):
        if W[i][1] < after - 0.01: continue
        if all(re.sub(r"[^a-z0-9'$-]", "", W[i + k][0]) == q[k] for k in range(len(q))): return W[i][1]
    raise SystemExit(f'cue not found: {p} after {after}')
STARTS = [w[1] for w in W]
snap = lambda t: min(STARTS, key=lambda x: abs(x - t))

A = [
 ("day one of the month", ['c4', 'c6', 'c5', 'c7', 'c8', 'c9']), ("megan is a made-up example", ['c10']),
 ("now picture this", ['c11', 'c12', 'c13', 'c14', 'c15', 'c16', 'c17']), ("eight ideas", [131, 'c18']),
 ("one important thing before", ['c19', 132, 'c20', 'c21', 22]),
 # SECRET 1
 ("tokyo 1904", ['c23', 'c24', 'c25']), ("that night she draws", ['c26', 'c27', 'c28']),
 ("it's called kakeibo", [29]), ("at the start of each month", ['card:q4']), ("modern versions split it", ['card:cols']),
 ("megan who works as a", [30, 31]), ("on sunday she adds up", [32, 33]), ("by the end of the month the notebook", [35, 34]),
 ("a hundred and seventy-eight dollars a month she", ['card:leak']), ("on her phone every order", [36]), ("that's the whole idea behind", [37]),
 ("in my view this is", [133, 38]), ("megan cancels the three", [39]), ("now a notebook doesn't", [40, 29]),
 # SECRET 2
 ("if you've ever seen a japanese", [41, 42]), ("in japan bringing a home-cooked", [43]), ("when megan looks through her", [44, 45]),
 ("a similar lunch made at home", [46]), ("let's do the math slowly", ['card:lunch']), ("the interesting part of bento", [47, 48]),
 ("that's two hours a week", [49]), ("megan also learns something fast", [50]), ("bento isn't there to take", [41]),
 # SECRET 3
 ("in february 2005", [51, 52]), ("mottainai is what a japanese", [53, 54]), ("in japan people mend clothes", [55]), ("there's even an art form", [56]),
 ("one morning megan drops", [57]), ("at the store they offer", ['card:phone']), ("it's exactly the kind of decision", [58]), ("before she signs", [59, 60]),
 ("that said mottainai doesn't", [61, 56]),
 # SECRET 4
 ("in 2009 a japanese writer", [62, 63]), ("the book became a hit", [64]), ("what almost nobody mentions", [65, 66]), ("megan opens her closet", [67, 68]),
 ("she lists everything online", [69, 70]), ("that money doesn't go on", [71]), ("but the bigger change comes", [72, 67]),
 ("there's one thing to be careful", [63, 65]),
 # SECRET 5 (part 2)
 ("on the island of okinawa", [73, 74]), ("okinawa is famous around the", [76, 75]), ("now apply that idea", [77, 'card:eighty']),
 ("this is the change that matters", [78, 79]), ("why not twenty percent", ['card:pct']), ("megan begins with ten percent", [80]),
 ("the first few weeks feel", [81, 82]), ("the key is not to overdo", [74, 75]),
 # SECRET 6
 ("after world war two", [83, 84]), ("lots of small changes", [85]), ("in 1986 a consultant", [86]), ("applied to money kaizen", [87]),
 ("that's exactly what megan does", [88, 89]), ("another month she bumps", [91]), ("together with a few more", [90]), ("but kaizen has a limit", [87, 134]),
 # TWIST
 ("japan is one of the biggest", [92, 93]), ("according to bank of japan", ['card:cash']), ("there's even a word for", ['c17']),
 ("and there's a historical reason", [95, '16b']), ("then it collapsed", [96, 'card:nikkei']), ("an entire generation of japanese", [97]),
 ("if you ask me this", [134, 100]), ("the japanese government admitted", [99, 98]),
 # SECRET 7
 ("tsumitate means building up", [101, 102]), ("it's the idea behind the account", [103]), ("first megan does something", [104, 71]),
 ("only then does she start", [105]), ("let's run the numbers honestly", ['card:proj', 106]), ("what those averages don't show", ['card:y2008', 107]),
 ("that's why tsumitate works", [108, 109]), ("nobody knows what the market", [110]),
 # SECRET 8
 ("the last secret has nothing", [111, 112]), ("it isn't poverty", [113, 135]), ("in year three megan gets", [114, 'card:raise']),
 ("this is the most dangerous moment", [115, 116]), ("megan does something very wabi-sabi", [117, 118]), ("she treats herself to one", [119]),
 ("her monthly investment goes from", ['card:inv']), ("careful though wabi-sabi", [120, 135]),
 # CLOSING
 ("let's put it all together", [121, 'card:sum']), ("now the question the title", [135]), ("let's be honest", [122]),
 ("that's the typical scenario", ['card:typ']), ("honestly i think the word", [136, 123]), ("to having a few months", [124]),
 ("you won't see that on", [125]), ("hani motoko designed her", [126, 127]), ("one more time because it", [137]), ("and now a question for you", [128, 129, 137]),
]
LABELS = [("tokyo 1904", "SECRET 1 · KAKEIBO"), ("if you've ever seen a japanese", "SECRET 2 · BENTO"), ("in february 2005", "SECRET 3 · MOTTAINAI"),
          ("in 2009 a japanese writer", "SECRET 4 · DANSHARI"), ("on the island of okinawa", "SECRET 5 · HARA HACHI BU"), ("after world war two", "SECRET 6 · KAIZEN"),
          ("japan is one of the biggest", "JAPAN'S BIG MISTAKE"), ("tsumitate means building up", "SECRET 7 · TSUMITATE"), ("the last secret has nothing", "SECRET 8 · WABI-SABI"),
          ("let's put it all together", "SO… DID SHE GET RICH?")]
COUNTER = [("in the corner of the screen", 0), ("the counter moves for the first", 108), ("the counter jumps to", 278), ("the counter climbs to", 313),
           ("the counter reaches", 358), ("the counter goes from", 450)]
END = W[-1][2] + 1.8
MOVES = ["push", "panR", "tiltUp", "drift", "pull", "panL", "diag", "tiltDown", "arc"]
FOCUS2 = [[120, 40, 1.3], [-120, 20, 1.3], [0, 60, 1.35], [80, -40, 1.25], [-80, 0, 1.3]]
times = []; after = 0
for c, _ in A:
    t = cue(c, after); times.append(t); after = t
times[0] = 0.0
shots = []; mi = 0; seen = {}; last_img = 22
for i, (c, items) in enumerate(A):
    a, b = times[i], (times[i + 1] if i + 1 < len(A) else END)
    items = list(items)
    if not any(isinstance(x, str) and x.startswith('c') and not x.startswith('card:') for x in items):
        imgs = [x for x in items if isinstance(x, int) or x == '16b'] or [last_img]
        k = 0
        while (b - a) / (len(items) + 0.5 * sum(isinstance(x, str) and x.startswith('card:') for x in items)) > 6.0:
            items.append(imgs[k % len(imgs)]); k += 1
    wts = [1.5 if isinstance(x, str) and x.startswith('card:') else 1.0 for x in items]; tot = sum(wts); acc = 0.0
    for j, it in enumerate(items):
        t = a if j == 0 else snap(a + (b - a) * acc / tot); acc += wts[j]
        if isinstance(it, int) or it == '16b':
            key = it; rep = seen.get(key, 0); seen[key] = rep + 1; last_img = it
            sh = {"t": round(t, 3), "type": "img", "src": it, "mv": MOVES[mi % len(MOVES)]}; mi += 1
            if rep: sh["focus"] = FOCUS2[(len(str(it)) * 7 + rep * 3 + (it if isinstance(it, int) else 0)) % len(FOCUS2)]
        elif it.startswith('c') and not it.startswith('card:'):
            sh = {"t": round(t, 3), "type": "clip", "src": int(it[1:])}
        else:
            sh = {"t": round(t, 3), "type": "card", "id": it[5:]}
        shots.append(sh)
for k, sh in enumerate(shots):
    nxt = shots[k + 1]["t"] if k + 1 < len(shots) else END
    if sh["type"] == "clip": sh["rate"] = round(min(1.0, 5.9 / (nxt - sh["t"] + 0.5)), 3)
labels = [{"t": round(cue(c) + 0.1, 3), "label": l} for c, l in LABELS]
counter = [{"t": round(cue(c), 3), "v": v} for c, v in COUNTER]
split = cue("on the island of okinawa") - 0.35
json.dump({"shots": shots, "labels": labels, "counter": counter, "end": round(END, 2), "split": round(split, 2)}, open(f'{ENG}/src/videos/japon/japon_shots.json', 'w'))
d = [(shots[k + 1]["t"] if k + 1 < len(shots) else END) - s["t"] for k, s in enumerate(shots)]
print(len(shots), 'shots;', sum(s["type"] == "card" for s in shots), 'cards;', sum(s["type"] == "clip" for s in shots), 'clips; avg', round(END / len(shots), 2), 'split', round(split, 1), 'end', round(END, 1))
for k, s in enumerate(shots):
    if d[k] > 7.5 or d[k] < 2.5: print('  slot', round(s["t"], 1), s.get("src", s.get("id")), round(d[k], 1))
