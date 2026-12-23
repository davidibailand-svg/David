#!/usr/bin/env python3
"""18 Minutes to Understand Business: shot list from words.json.
Items per section: int = Flow image/clip number, 'S..' = stickman scene. A tuple (item, 'phrase') pins the item's
start to that phrase; unpinned items share the time between pins evenly. Writes engine/src/videos/neg18_shots.json"""
import json, math, re
W = json.load(open('words.json'))
WL = [re.sub(r"[^a-z0-9$']", '', w['word'].lower()) for w in W]
END = W[-1]['end'] + 1.6

BAD = []
def cue(phrase, after=0.0):
    p = [re.sub(r"[^a-z0-9$']", '', x.lower()) for x in phrase.split()]
    for i in range(len(WL) - len(p) + 1):
        if W[i]['start'] >= after - 0.01 and WL[i:i + len(p)] == p:
            return round(W[i]['start'] - 0.12, 3)
    BAD.append((phrase, round(after,1))); return round(after + 0.01, 3)

PLAN = [
 # (item, pin phrase or None)
 [('S1', None), (3, 'Looked at that way'), (4, 'full of accountants'), (5, 'And yet Costco'), (6, 'If over the next'), (7, "you'll walk away with"),
  (8, 'to a company on the stock'), (9, 'Before we start'), ('S1b', "everything you're about to hear"), (10, 'Every business depends'), (11, 'So that all of this'), (12, "Let's imagine a man"),
  (13, 'decides to buy a used'), (14, "James doesn't exist"), (15, "But everything that's"), (16, 'at every step'), (17, 'just with a lot more')],
 [(18, 'In his first month'), (19, 'Plenty of people'), (20, 'And this is where'), ('S2', 'That sixteen thousand dollars is revenue'), (21, 'The most famous example'),
  (22, 'it had full buildings'), (23, 'In 2019 its investors'), (24, 'But behind those numbers'), (25, 'In November 2023'), (26, "That's why when someone")],
 [(27, 'To figure out how much'), (28, 'Between the meat'), ('S3', 'If he sells it for four'), (29, 'When you hear that a grocery'), (30, 'When you hear that a software'),
  (31, "So in James's"), ],
 [(33, 'Some costs go up'), (32, 'And then there are costs'), ('S4', "In James's case his fixed"), (34, 'A rainy day'), (35, 'And an event where'),
  (36, "That's the reason airlines"), (37, 'and the reason hotels'), (38, 'The plane is going'), (39, 'At four thousand tacos'), ('S4b', 'In his notebook the first'),
  (40, 'And even so by the third')],
 [(41, 'What happened'), (42, 'The problem is that this'), (115, 'and fill up the tank'), (43, 'And that very same month'), (44, 'In his notebook James is making'), ('S5', 'And that\'s the difference between profit'),
  (45, "There's one company"), ('S6', 'Amazon was founded'), (46, 'Amazon collected from'), (47, 'During that window'), (48, 'Starbucks does something'), (49, 'According to its own annual'),
  (50, 'This is one of the most underrated'), (51, 'But plenty of others die'), (52, 'The same thing happens'), (53, 'because the rent the credit'), (54, 'Cash is like oxygen'), (55, 'Understanding that changes')],
 [(56, 'James survives that third'), (57, 'A construction worker'), ('S7', "Over a year that's"), (58, 'At the same time James'), (59, 'If that customer comes'),
  ('S7b', 'In the business world this'), (60, 'And this is where we come back to Costco'), ('S8', 'According to the company\'s annual report'), (61, 'Costco can sell its'), (62, 'but in millions of people')],
 [(63, 'With that in mind'), (64, 'To get to it'), (65, 'A lot of people walk in'), ('S9', 'Products sold at a tiny'), (66, 'Another older one'), (67, 'Today you see that'),
  (68, 'James applies his own'), (69, 'So he leaves the price'), ('S9b', 'The underlying idea'), (70, 'And sometimes the smartest')],
 [(71, "James's business is now"), (72, 'In the investing world'), (73, 'Without one a business'), (74, 'Southwest Airlines built'), ('S10', 'With just one type'),
  (75, 'That makes the operation'), (76, "McDonald's has an even"), ('S11', 'Around ninety-five percent'), (78, 'Harry Sonneborn'), (77, "McDonald's isn't really"),
  (79, "James can't buy corners"), (80, 'He has customers who'), (81, 'And he has a salsa')],
 [(83, 'Two years later'), (82, 'And to answer it'), ('S12', 'Leverage means using'), (84, 'But leverage works in both'), (85, 'The other kind of leverage'),
  (87, 'The second truck will only'), (86, 'the exact recipe'), (88, "That's exactly why franchises"), ('S12b', "In James's notebook the second")],
 [(89, 'Five years after starting'), (90, 'And James realizes'), (91, 'At its core a business'), ('S13', "That's why small businesses"), ('S13b', "If James's two trucks"), (92, 'Big public companies'),
  (93, "But the buyer doesn't just"), (94, 'If the trucks have managers'), (95, "Here's the most important question"), (96, 'There are owners who make'),
  (97, 'And there are others who'), ('S13c', 'In real life one looks'), (98, 'Neither path is better')],
 [(99, "If you look back at James's"), ('S14', 'The margin on every taco'), (102, 'Now think about the Costco'), (103, 'placed at the back'), (100, "It's not a mystery"), (101, 'and a moat all together'),
  (116, "And that's the most useful"), (104, "a shop that's always empty"), (105, "you'll have the right questions"), (106, 'As always all of this')],
]
MV = ['push', 'panR', 'tiltUp', 'pull', 'diag', 'panL', 'arc', 'drift', 'tiltDown', 'reveal', 'punch', 'snapPan']
FX = {34: 'rain', 35: 'glow', 40: 'flicker', 44: 'flicker', 54: 'glow', 63: 'glow', 72: 'dust', 79: 'glow', 93: 'flicker', 101: 'glow', 104: 'flicker'}
shots = []; prev = 0.0; mi = 0
for sec in PLAN:
    for it, ph in sec:
        a = 0.0 if ph is None else cue(ph, prev)
        if isinstance(it, int) and 3 <= it <= 16: k = 'clip'
        elif isinstance(it, int): k = 'flow'
        else: k = 'sm'
        sh = {'a': a, 'k': k, 'id': it}
        if k == 'flow':
            sh['mv'] = MV[mi % len(MV)]; mi += 1
            if it in FX: sh['fx'] = FX[it]
        if k == 'clip': pass
        shots.append(sh); prev = a
for i, s in enumerate(shots): s['b'] = shots[i + 1]['a'] if i + 1 < len(shots) else round(END, 3)
# long flow shots: split into a wide take + a detail reframe so nothing sits > 7.5 s
out = []
for s in shots:
    d = s['b'] - s['a']
    if s['k'] == 'flow' and d > 7.2:
        n = math.ceil(d / 6.4)
        for j in range(n):
            o = {**s, 'a': round(s['a'] + d * j / n, 3), 'b': round(s['a'] + d * (j + 1) / n, 3)}
            if j: o['mv'] = 'detail' if j % 2 else 'detail2'; o['tr'] = 'cut'
            out.append(o)
    else: out.append(s)
shots = out
# cues for stickman beats
C = {}
def c(name, phrase, after=0.0): C[name] = cue(phrase, after)
c('s1_price', 'four dollars and ninety-nine'); c('s1_infl', 'In all those years'); c('s1_same', 'has stayed at exactly'); c('s1_loss', 'between thirty and forty'); c('s1_plant', 'in 2019 it went'); c('s1_ne', 'in Nebraska')
c('s1b_not', 'not financial advice'); c('s1b_rec', 'and not a recommendation')
c('s2_rev', 'That sixteen thousand dollars is revenue'); c('s2_costs', 'Out of it James still'); c('s2_profit', 'is profit'); c('s2_gap', 'And the distance between')
c('s3_cost', 'If he sells it for four'); c('s3_left', "he's left with about"); c('s3_def', 'That difference between'); c('s3_70', 'One business that keeps'); c('s3_5', 'another that keeps five')
c('s4_fixed', "In James's case his fixed"); c('s4_be', 'the break-even point'); c('s4_div', 'he needs to sell a little'); c('s4_day', 'Spread over twenty-six'); c('s4_83', 'Taco number eighty-three')
c('s4b_sales', 'sixteen thousand in sales'); c('s4b_var', 'about fifty-two hundred'); c('s4b_fix', 'fifty-seven fifty in fixed'); c('s4b_prof', 'and roughly five thousand'); c('s4b_good', "It's a good month")
c('s5_diff', "And that's the difference between profit"); c('s5_profit', 'Profit is what the business'); c('s5_cash', 'cash flow is the money')
c('s6_94', 'Amazon was founded'); c('s6_03', "didn't report its first"); c('s6_04', 'But in his 2004'); c('s6_fcf', 'but free cash flow')
c('s7_year', "Over a year that's"); c('s7_margin', 'and more than five hundred dollars of margin'); c('s7b_cac', 'What it costs you to win'); c('s7b_ltv', 'What that customer leaves'); c('s7b_big', 'making sure the second')
c('s8_fees', 'membership fees brought in'); c('s8_ni', 'That same year its net'); c('s8_23', 'Put another way')
c('s9_ll', 'are called loss leaders'); c('s9b_mag', 'A price can be a magnet'); c('s9b_cheap', "we're the cheap ones"); c('s9b_less', 'And sometimes the smartest')
c('s10_pil', 'any of its pilots'); c('s10_mech', 'the mechanics specialize'); c('s10_parts', 'and the spare parts')
c('s11_95', 'Around ninety-five percent'); c('s11_rent', 'so the franchisee pays'); c('s11_610', 'about six out of every ten')
c('s12_def', 'Leverage means using'); c('s12_kinds', 'It can be borrowed money'); c('s12_loan', 'A loan for a second truck'); c('s12_x2', 'James doubles his profit')
c('s12b_q', 'can this business run')
c('s13c_b', 'and the other looks'); c('s13_mult', 'small businesses in the United'); c('s13_two', 'two to three times'); c('s13_80', "If James's two trucks"); c('s13_range', 'somewhere between a hundred')
for i, ph in enumerate(['The margin on every taco', 'The eighty-two tacos a day', 'The contract that paid', 'The Friday customer', 'The agua fresca that pays', "The brewery the other truck", 'The recipe that has', 'And the final question']):
    C[f's14_{i}'] = cue(ph, C[f's14_{i-1}'] if i else cue("If you look back at James's"))
if BAD: raise SystemExit('MISSING ' + repr(BAD))
import os
PUB = '../../00-setup/engine/public/neg18'
have = [int(f.split('.')[0]) for f in os.listdir(PUB) if f.split('.')[0].isdigit()]
json.dump({'end': round(END, 3), 'have': have, 'shots': shots, 'cues': C}, open('../../00-setup/engine/src/videos/neg18_shots.json', 'w'), indent=0)
fl = [s for s in shots if s['k'] == 'flow']; sm = [s for s in shots if s['k'] == 'sm']
print(len(shots), 'shots;', len(fl), 'flow;', len(sm), 'stickman; end', round(END, 1))
print('stickman secs', round(sum(s['b'] - s['a'] for s in sm), 1), '| max flow', round(max(s['b'] - s['a'] for s in fl), 2), '| min', round(min(s['b'] - s['a'] for s in shots), 2))
for s in shots:
    d = s['b'] - s['a']
    if d < 2.0 or (s['k'] == 'sm' and d > 45): print('CHECK', s['id'], round(s['a'], 1), round(d, 2))
