// "10 Forgotten Businesses That Almost Never Fail" — PART 1 (opening + businesses 1–5 + pause). MIXED format.
// No music, no transition SFX; action SFX rendered separately (O1Audio). Every image a different move.
import React from "react";
import { AbsoluteFill, Audio, useCurrentFrame, staticFile, interpolate, Sequence } from "remotion";
import W from "./p1_words.json";
import { makeCue, Flow, Photo, Mv, Fx, Cam, Board, Layer, INK, S, pop, pr, Coin, Label, Cross, Check, Big, Chip, Donut, TitleCard, ClockLbl, FY, clamp, eio } from "../mixto/mixkit";
import { Boot, Watch, Sofa, Piano, Spool, Shop, TwoLines, RangeBar } from "./okit";

const FPS = 30; export const O1_DUR = 557.5;
const cue = makeCue(W as [string, number, number][]);
const I = (c: string) => `olvidados/p1/${c}.jpg`;
type Sh = { a: number; tr?: "whip" | "flash" | "cut"; el: (s: number, b: number) => React.ReactNode };
type Fx3 = [number, string, number];

const build = () => {
  let cur = 0; const at = (ph: string) => (cur = cue(ph, cur));
  const L: Sh[] = []; const F: Fx3[] = [];
  const img = (ph: string | number, c: string, mv: Mv, o: { fx?: Fx; focus?: [number, number, number]; tr?: Sh["tr"] } = {}) => { const a = typeof ph === "number" ? ph : at(ph); L.push({ a, tr: o.tr ?? "whip", el: (s, b) => <Flow s={s} a={a} b={b} src={I(c)} mv={mv} fx={o.fx} focus={o.focus} /> }); };
  const photo = (ph: string, c: string, mv: Mv, focus?: [number, number, number]) => { const a = at(ph); L.push({ a, tr: "cut", el: (s, b) => <Photo s={s} a={a} b={b} src={I(c)} mv={mv} focus={focus} /> }); };
  const st = (ph: string, el: (s: number, a: number, b: number) => React.ReactNode, fx: Fx3[] = []) => { const a = at(ph); L.push({ a, tr: "flash", el: (s, b) => el(s, a, b) }); fx.forEach(([d, f, v]) => F.push([a + d, f, v])); };
  const sfx = (ph: string, f: string, v: number, d = 0) => F.push([cue(ph, cur - 5) + d, f, v]);
  const cam = (a: number, b: number, z0 = 1.08, z1 = 1.0, x0 = 960, x1 = 960) => [{ t: a, x: x0, y: 560, z: z0 }, { t: b, x: x1, y: 540, z: z1 }];
  const title = (ph: string, n: number, name: string, icon: React.ReactNode, c1: string, c2: string) => st(ph, (s, a) => <TitleCard s={s} t={a} n={n} name={name} icon={icon} c1={c1} c2={c2} />, [[0.25, "sfx/sparkle.wav", 0.2]]);
  const shops = (s: number, a: number, keep: number) => Array.from({ length: 60 }, (_, i) => { const x = 330 + (i % 12) * 115, y = 470 + Math.floor(i / 12) * 105; const gone = i >= keep && s > a + 0.6 + (i % 7) * 0.05;
    return s > a + i * 0.012 && <g key={i} transform={`translate(${x},${y}) scale(${0.8 * pop(s, a + i * 0.012)})`}><Shop dim={gone} c={["#c98a4a", "#3d8ad6", "#5fd38a", "#e8344a"][i % 4]} /></g>; });

  // ===================== OPENING =====================
  img(0, "A01", "reveal", { fx: "sepia", tr: "cut" }); F.push([0.2, "sfx_foley/city_night.wav", 0.1]);
  st("around one hundred thousand", (s, a, b) => <Cam keys={cam(a, b)}><Board s={s} c1="#7a5a2a" c2="#2a1a0a" /><Layer>
    {shops(s, a, 60)}<Big s={s} t={a + 0.3} x={960} y={300} text="~100,000" size={170} /><Chip s={s} t={a + 0.9} x={960} y={1000} text="SHOE REPAIR SHOPS · U.S. + CANADA · 1930s" c="#fff6dc" w={1100} /></Layer></Cam>, [[0.3, "sfx_foley/stamp.wav", 0.25]]);
  img("according to the shoe service", "A02", "panR", { fx: "sepia" });
  img("today in the entire", "A03", "push", { fx: "glow" });
  st("somewhere between five thousand", (s, a, b) => <Cam keys={cam(a, b, 1.04, 1.1)}><Board s={s} c1="#3a3a5a" c2="#14142a" /><Layer>
    {shops(s, a - 2, 3)}<Big s={s} t={a + 0.5} x={960} y={300} text="~5,000" size={170} c="#fff" /><Chip s={s} t={a + 1.1} x={960} y={1000} text="TODAY · U.S." c="#ffcf3f" w={460} /></Layer></Cam>, [[0.6, "sfx/womp.wav", 0.2]]);
  img("when a business loses", "A03", "punch", { focus: [0, 40, 1.45], tr: "cut" });
  img("but here's the strange part", "A04", "diag");
  img("rows of boots waiting", "A04", "pull", { focus: [180, 0, 1.35], tr: "cut" });
  st("many of them take weeks", (s, a, b) => <Cam keys={cam(a, b, 1.06)}><Board s={s} c1="#2a5a6a" c2="#0a1e2a" /><Layer>
    <g transform={`translate(560,${FY - 60}) scale(${1.3 * pop(s, a + 0.1)})`}><Boot /></g><ClockLbl s={s} t={a + 0.3} x={1300} y={460} label="WEEKS OF WORK WAITING" /></Layer></Cam>, [[0.3, "sfx/tick.wav", 0.22]]);
  img("that's the pattern", "A06", "panL");
  st("none of them are new", (s, a, b) => <Cam keys={cam(a, b, 1.05)}><Board s={s} c1="#4a3a6a" c2="#141024" /><Layer>
    {[["NOT NEW", "none of them are new"], ["NOT TRENDY", "none of them are trendy"], ["NOBODY WANTS TO START ONE", "almost nobody thinks"]].map(([t, p], i) => { const tt = cue(p, a - 0.5); return <g key={t}><Chip s={s} t={tt} x={900} y={340 + i * 190} text={t} w={860} /><Cross s={s} t={tt + 0.15} x={1420} y={340 + i * 190} r={50} /></g>; })}</Layer></Cam>);
  img("but they all share", "A07", "push");
  st("people still need them", (s, a, b) => <Cam keys={cam(a, b, 1.04, 1.08)}><Board s={s} c1="#1e4a3a" c2="#0a1a14" /><Layer><TwoLines s={s} t={a} la="DEMAND" lb="WORKERS" /></Layer></Cam>, [[0.3, "sfx/swoosh_up.wav", 0.15]]);
  img("when demand stays", "A06", "drift", { focus: [-120, 0, 1.25] });
  img("now almost never fail", "A08", "push");
  st("it means the need", (s, a, b) => <Cam keys={cam(a, b, 1.05)}><Board s={s} c1="#2a3a6a" c2="#0e1430" /><Layer>
    <Chip s={s} t={a + 0.1} x={720} y={380} text="EVERYONE SUCCEEDS" c="#ff9a8a" w={720} /><Cross s={s} t={a + 0.4} x={1160} y={380} r={55} />
    <Chip s={s} t={a + 0.9} x={720} y={600} text="THE NEED STAYS" c="#5fd38a" w={720} /><Check s={s} t={a + 1.2} x={1160} y={600} r={55} /></Layer></Cam>, [[0.4, "sfx_foley/stamp.wav", 0.22]]);
  img("and since the hard part", "A07", "punch", { focus: [60, 60, 1.4] });
  st("but learning the work", (s, a, b) => <Cam keys={cam(a, b, 1.04, 1.1)}><Board s={s} c1="#6a3a2a" c2="#240e0a" /><Layer>
    <ClockLbl s={s} t={a + 0.1} x={560} y={480} label="YEARS TO LEARN" /><Chip s={s} t={cue("physical toll", a)} x={1320} y={520} text="PHYSICAL WORK" c="#ffcf3f" w={560} /></Layer></Cam>);
  st("a quick heads-up", (s, a, b) => <Cam keys={cam(a, b, 1.06, 1.0)}><Board s={s} c1="#3a3a3a" c2="#141414" /><Layer>
    <Big s={s} t={a + 0.1} x={960} y={400} text="INFORMATION, NOT ADVICE" size={110} c="#fff" />
    <Chip s={s} t={cue("u.s. averages", a)} x={680} y={640} text="U.S. AVERAGES" w={520} /><Chip s={s} t={cue("city to city", a) - 0.6} x={1260} y={640} text="VARY BY CITY" w={480} /></Layer></Cam>, [[0.1, "sfx_foley/paper_slap.wav", 0.25]]);
  img("and stick around", "A09", "reveal", { fx: "flicker" });
  st("it works for factories", (s, a, b) => <Cam keys={cam(a, b, 1.05)}><Board s={s} c1="#2a2a4a" c2="#0a0a1a" /><Layer>
    {[["FACTORIES", "factories"], ["HOSPITALS", "hospitals"], ["WATER SYSTEMS", "water systems"]].map(([t, p], i) => <Chip key={t} s={s} t={cue(p, a - 0.5)} x={480 + i * 480} y={420} text={t} w={420} />)}
    <Big s={s} t={a + 1.6} x={960} y={720} text="???" size={160} /></Layer></Cam>, [[1.6, "sfx/riser.wav", 0.12]]);
  img("a big chunk of the electricity", "A09", "punch", { focus: [0, 40, 1.45], fx: "glow", tr: "cut" });

  // ===================== 1 · SHOE REPAIR =====================
  title("let's start right where", 1, "SHOE REPAIR", <Boot />, "#8a5a30", "#2a1a0a");
  img("what almost wiped it out", "Z01", "panR");
  st("for decades buying a new pair", (s, a, b) => <Cam keys={cam(a, b, 1.06)}><Board s={s} c1="#5a3a2a" c2="#1e100a" /><Layer>
    <g transform={`translate(560,${FY - 80}) scale(${1.2 * pop(s, a + 0.1)})`}><Boot c="#7fc8ff" /></g><Chip s={s} t={a + 0.3} x={560} y={300} text="NEW PAIR" w={380} />
    <Big s={s} t={a + 0.9} x={960} y={600} text="≈" size={200} c="#fff" />
    <g transform={`translate(1360,${FY - 80}) scale(${1.2 * pop(s, a + 0.6)})`}><Boot /></g><Chip s={s} t={a + 0.8} x={1360} y={300} text="REPAIR" w={380} /></Layer></Cam>);
  img("neighborhood shoe shops closed", "Z02", "pull", { fx: "flicker" });
  img("without anyone learning", "Z02", "punch", { focus: [60, 0, 1.4], tr: "cut" });
  img("what keeps it alive", "Z03", "reveal");
  photo("cost several hundred dollars", "R1", "push");
  st("red wing for example", (s, a, b) => <Cam keys={cam(a, b, 1.05)}><Board s={s} c1="#7a3a2a" c2="#2a0e0a" /><Layer>
    <g transform={`translate(520,${FY - 80}) scale(${1.5 * pop(s, a + 0.1)})`}><Boot c="#a0522d" /></g><Chip s={s} t={a + 0.3} x={1320} y={330} text="WORK BOOT BRAND · REPAIR FORM" w={760} />
    <Big s={s} t={cue("one hundred twenty-five", a)} x={1320} y={600} text="$125" size={200} /><Chip s={s} t={cue("sole and heel", a)} x={1320} y={780} text="NEW SOLE + HEEL" c="#ffcf3f" w={520} /></Layer></Cam>);
  sfx("one hundred twenty-five dollars", "sfx_foley/kaching.wav", 0.25);
  img("at an independent shop", "Z03", "drift", { focus: [-80, 40, 1.25], tr: "cut" });
  st("resoling a simple pair", (s, a, b) => <Cam keys={cam(a, b, 1.04, 1.1)}><Board s={s} c1="#2a5a3a" c2="#0a1e10" /><Layer>
    <Big s={s} t={a + 0.1} x={960} y={300} text="INDEPENDENT SHOP · RESOLE" size={80} c="#fff" />
    <RangeBar s={s} t={cue("fifty and one hundred forty", a)} lo="$50" hi="$140" avg="~$75" at={0.28} /></Layer></Cam>);
  img("on top of that", "Z05", "diag");
  st("it replaces zippers", (s, a, b) => <Cam keys={cam(a, b, 1.05)}><Board s={s} c1="#3a5a6a" c2="#0e1e2a" /><Layer>
    {[["ZIPPERS", "zippers"], ["BAGS", "stitches bags"], ["BELTS", "repairs belts"], ["STRETCHING", "stretches shoes"], ["LEATHER DYE", "dyes leather"]].map(([t, p], i) => <Chip key={t} s={s} t={cue(p, a - 0.5)} x={i % 2 ? 1300 : 640} y={300 + i * 130} text={t} w={480} />)}</Layer></Cam>);
  ["zippers", "stitches bags", "repairs belts", "stretches shoes", "dyes leather"].forEach((p) => sfx(p, "sfx_foley/pop_soft.wav", 0.16));
  img("each of those jobs is small", "Z05", "punch", { focus: [-140, 40, 1.4], tr: "cut" });
  img("and there's a customer", "Z06", "panL");
  img("who wears their boots", "Z06", "tiltUp", { focus: [-60, 0, 1.2], tr: "cut" });
  img("would rather resole them", "Z06", "push", { focus: [80, 80, 1.3] });
  img("what holds most people back", "Z04", "tiltUp");
  img("sole-stitching machines", "Z04", "punch", { focus: [0, 60, 1.45], tr: "cut" }); sfx("sole-stitching machines", "sfx_foley/sewing.wav", 0.2);
  st("there aren't many masters", (s, a, b) => <Cam keys={cam(a, b, 1.05, 1.1)}><Board s={s} c1="#4a3a2a" c2="#1a1008" /><Layer>
    <Chip s={s} t={a + 0.1} x={960} y={420} text="FEW MASTERS LEFT TO TEACH" w={820} /><Chip s={s} t={a + 0.7} x={960} y={600} text="FAMILY BUSINESSES SURVIVE" c="#5fd38a" w={820} /></Layer></Cam>);
  img("family businesses passed down", "Z07", "drift", { fx: "glow" });

  // ===================== 2 · WATCH REPAIR =====================
  title("the second business has", 2, "WATCH REPAIR", <Watch />, "#3a4a7a", "#0e142a");
  img("one of the most famous brands", "W04", "push", { fx: "glow" });
  img("in the nineteen sixties", "W01", "panR");
  st("then came quartz watches", (s, a, b) => <Cam keys={cam(a, b, 1.05)}><Board s={s} c1="#4a4a5a" c2="#14141e" /><Layer>
    <g transform={`translate(600,560) scale(${1.4 * pop(s, a + 0.1)})`}><Watch s={s} /></g><Chip s={s} t={a + 0.3} x={600} y={830} text="QUARTZ" w={340} />
    <g transform={`translate(1320,560) scale(${pop(s, cue("later phones", a))})`}><rect x={-80} y={-150} width={160} height={300} rx={24} fill="#2a2a30" stroke={INK} strokeWidth={8} /><rect x={-62} y={-126} width={124} height={250} rx={10} fill="#7fc8ff" /></g>
    <Chip s={s} t={cue("later phones", a)} x={1320} y={830} text="PHONES" w={340} /></Layer></Cam>);
  img("the trade collapsed", "W02", "pull", { fx: "flicker" });
  img("according to the executive director", "W01", "drift", { focus: [0, 40, 1.3] });
  st("there are now about four thousand", (s, a, b) => <Cam keys={cam(a, b, 1.04, 1.1)}><Board s={s} c1="#5a2a3a" c2="#1e0a12" /><Layer>
    <Big s={s} t={a + 0.2} x={960} y={420} text="~4,000" size={190} c="#fff" /><Chip s={s} t={a + 0.4} x={960} y={200} text="AWCI · EXECUTIVE DIRECTOR" w={680} /><g transform={`translate(1560,${FY - 140}) scale(${0.9 * pop(s, a + 0.3)})`}><Watch s={s} /></g>
    <Chip s={s} t={cue("ninety percent fewer", a)} x={960} y={680} text="UP TO -90% SINCE THE 1960s" c="#ff9a8a" w={760} /></Layer></Cam>, [[0.2, "sfx_foley/paper_flip.wav", 0.2]]);
  img("what nobody expected", "W04", "punch", { focus: [0, 0, 1.4], fx: "glow", tr: "cut" });
  img("an automatic watch needs", "W03", "diag");
  img("taking the movement apart", "W03", "punch", { focus: [100, 80, 1.45], tr: "cut" }); sfx("taking the movement apart", "sfx/tick.wav", 0.2);
  img("according to a retailer", "W04", "pull", { focus: [0, 0, 1.2] });
  st("a full service at an official", (s, a, b) => <Cam keys={cam(a, b, 1.05)}><Board s={s} c1="#2a4a5a" c2="#0a1a22" /><Layer>
    <Chip s={s} t={a + 0.1} x={960} y={250} text="FULL SERVICE · OFFICIAL CENTER" w={820} /><g transform={`translate(330,${FY - 200}) scale(${0.8 * pop(s, a + 0.2)})`}><Watch s={s} /></g>
    <RangeBar s={s} t={cue("eight hundred", a)} lo="$800" hi="$1,600" y={520} />
    <Chip s={s} t={cue("independent watchmakers tend", a)} x={960} y={850} text="INDEPENDENTS: USUALLY LESS" c="#5fd38a" w={720} /></Layer></Cam>);
  img("then there are the small jobs", "W07", "tiltDown");
  img("and inherited watches", "W05", "panL");
  img("even if its value", "W05", "punch", { focus: [40, 60, 1.4], tr: "cut" });
  st("rolex opened a training center", (s, a, b) => <Cam keys={cam(a, b, 1.06)}><Board s={s} c1="#1e5a4a" c2="#0a1e18" /><Layer>
    <Chip s={s} t={a + 0.2} x={960} y={220} text="TRAINING CENTER · DALLAS" w={680} />
    <Big s={s} t={cue("eighteen-month", a)} x={700} y={520} text="18 MONTHS" size={120} c="#fff" /><Chip s={s} t={cue("tuition-free", a)} x={1380} y={500} text="TUITION-FREE" c="#5fd38a" w={480} />
    <Chip s={s} t={cue("first class", a)} x={960} y={760} text="FIRST CLASS: FALL 2024" c="#ffcf3f" w={620} /></Layer></Cam>, [[0.2, "sfx/sparkle.wav", 0.15]]);
  img("i find it very revealing", "W06", "reveal");
  img("it's the clearest sign", "W06", "drift", { focus: [-100, 0, 1.25] });
  img("the catch here is obvious", "W07", "punch", { focus: [0, 40, 1.4] });
  img("expensive tools", "W03", "arc", { focus: [-60, 0, 1.2], tr: "cut" });

  // ===================== 3 · TAILORING =====================
  title("the third business lives", 3, "TAILORING", <Spool />, "#7a3a6a", "#24081e");
  img("every body is different", "S01", "panR");
  img("made in standard sizes", "S01", "punch", { focus: [120, 40, 1.4], tr: "cut" });
  st("according to bureau of labor", (s, a, b) => <Cam keys={cam(a, b, 1.04, 1.1)}><Board s={s} c1="#5a3a6a" c2="#1a0e24" /><Layer>
    <Chip s={s} t={a + 0.1} x={960} y={220} text="BLS DATA · VIA AP" w={520} /><g transform={`translate(1600,${FY - 160}) scale(${0.9 * pop(s, a + 0.3)})`}><Spool /></g>
    <Big s={s} t={cue("fewer than seventeen thousand", a)} x={960} y={470} text="< 17,000" size={170} c="#fff" /><Chip s={s} t={cue("dressmakers and custom", a)} x={960} y={640} text="TAILORS, DRESSMAKERS, CUSTOM SEWERS" w={940} />
</Layer></Cam>);
  st("about thirty percent fewer", (s, a, b) => <Cam keys={cam(a, b, 1.06)}><Board s={s} c1="#6a2a3a" c2="#220a12" /><Layer><TwoLines s={s} t={a - 1.0} la="DEMAND" lb="-30% IN 10 YEARS" /></Layer></Cam>, [[0.2, "sfx/womp.wav", 0.15]]);
  img("most of the people still", "S02", "push");
  img("demand on the other hand", "S03", "diag");
  st("weddings graduations", (s, a, b) => <Cam keys={cam(a, b, 1.05)}><Board s={s} c1="#2a5a6a" c2="#0a1e2a" /><Layer>
    <Big s={s} t={a} x={960} y={200} text="FIXED DATES" size={110} c="#fff" />
    {[["WEDDINGS", "weddings"], ["GRADUATIONS", "graduations"], ["QUINCEAÑERAS", "eras"], ["JOB INTERVIEWS", "job interviews"], ["SCHOOL UNIFORMS", "school uniforms"], ["WORK UNIFORMS", "security uniforms"]].map(([t, p], i) => <Chip key={t} s={s} t={cue(p, a - 0.5)} x={i % 2 ? 1300 : 620} y={380 + Math.floor(i / 2) * 170} text={t} w={520} />)}</Layer></Cam>);
  img("a wedding dress almost never", "S04", "reveal");
  img("according to the knot's", "S04", "punch", { focus: [0, 60, 1.4], tr: "cut" });
  st("wedding dress alterations can", (s, a, b) => <Cam keys={cam(a, b, 1.04, 1.1)}><Board s={s} c1="#7a5a6a" c2="#2a1a24" /><Layer>
    <Chip s={s} t={a + 0.1} x={960} y={220} text="WEDDING DRESS ALTERATIONS" w={720} />
    <RangeBar s={s} t={cue("one hundred fifty", a)} lo="$150" hi="$800" y={480} />
    <Chip s={s} t={cue("seven hundred", a)} x={960} y={830} text="FULL FITTING: $700–$1,000" c="#ffcf3f" w={700} /></Layer></Cam>, [[0.2, "sfx_foley/kaching.wav", 0.2]]);
  img("what's interesting is that", "S05", "arc");
  img("in fact online shopping", "S05", "tiltUp", { focus: [0, -20, 1.2], tr: "cut" });
  img("without trying them on", "S05", "punch", { focus: [0, 40, 1.4], tr: "cut" });
  st("what does change", (s, a, b) => <Cam keys={cam(a, b, 1.05)}><Board s={s} c1="#3a3a6a" c2="#121230" /><Layer>
    <rect x={958} y={160} width={6} height={760} fill="#fff" opacity={0.5} />
    <Big s={s} t={cue("fewer custom-made", a)} x={480} y={280} text="FEWER" size={100} c="#ff9a8a" /><Chip s={s} t={cue("fewer custom-made", a)} x={480} y={470} text="CUSTOM SUITS" w={480} />
    <Big s={s} t={cue("and more hems", a)} x={1440} y={280} text="MORE" size={100} c="#5fd38a" />
    {[["HEMS", "more hems"], ["WAISTS", "waist adjustments"], ["ZIPPERS", "zipper replacements"], ["PARTY DRESSES", "party dresses"]].map(([t, p], i) => <Chip key={t} s={s} t={cue(p, a - 0.5)} x={1440} y={430 + i * 130} text={t} w={440} />)}</Layer></Cam>);
  img("many tailor shops also", "S06", "panL");
  img("and with companies that need", "S06", "punch", { focus: [140, 40, 1.4], tr: "cut" });
  img("where it gets tough", "S07", "push");
  img("in wedding season everything", "S07", "punch", { focus: [-120, 0, 1.35], tr: "cut" }); sfx("in wedding season everything", "sfx_foley/sewing.wav", 0.18);

  // ===================== 4 · UPHOLSTERY =====================
  title("the fourth business is", 4, "UPHOLSTERY", <Sofa />, "#8a3a3a", "#2a0e0e");
  st("a lot of people believe", (s, a, b) => <Cam keys={cam(a, b, 1.06)}><Board s={s} c1="#6a5a2a" c2="#221a0a" /><Layer>
    <Big s={s} t={a + 0.1} x={960} y={260} text="MYTH" size={140} c="#fff" />
    <g transform={`translate(600,${FY - 120}) scale(${pop(s, a + 0.3)})`}><Sofa c="#7a7a7a" /></g><Big s={s} t={a + 0.6} x={960} y={620} text="<" size={160} />
    <g transform={`translate(1320,${FY - 120}) scale(${pop(s, a + 0.4)})`}><Sofa c="#3d8ad6" /></g><Chip s={s} t={a + 0.8} x={960} y={420} text="REUPHOLSTER ALWAYS CHEAPER?" c="#ffcf3f" w={820} />
    <Cross s={s} t={cue("that's not true", a)} x={1420} y={420} r={55} /></Layer></Cam>, [[0.1, "sfx/boing.wav", 0.15]]);
  sfx("that's not true", "sfx_foley/stamp.wav", 0.3);
  img("according to angi the site", "T02", "diag");
  st("costs about eighteen hundred", (s, a, b) => <Cam keys={cam(a, b, 1.05, 1.1)}><Board s={s} c1="#3a4a6a" c2="#0e1424" /><Layer>
    <Chip s={s} t={a} x={960} y={220} text="ANGI · REUPHOLSTER A COUCH" w={760} /><g transform={`translate(1600,${FY - 60}) scale(${0.7 * pop(s, a + 0.2)})`}><Sofa /></g>
    <Big s={s} t={a + 0.2} x={960} y={460} text="~$1,800" size={170} /><RangeBar s={s} t={cue("twelve hundred", a)} lo="$1,200" hi="$2,900" y={700} /></Layer></Cam>, [[0.2, "sfx_foley/kaching.wav", 0.22]]);
  img("angi and homeadvisor themselves", "T03", "push");
  img("so why does it still exist", "T01", "reveal");
  img("grandma's armchair", "T01", "punch", { focus: [0, 60, 1.4], tr: "cut" });
  img("restaurant chairs that fit", "T04", "panR");
  img("beyond homes", "T04", "drift", { focus: [140, 0, 1.3] });
  img("hotels churches", "T04", "punch", { focus: [-140, 40, 1.4], tr: "cut" });
  img("my take is that", "T05", "push", { fx: "glow" });
  img("they pay so they don't lose", "T05", "punch", { focus: [-100, 0, 1.4], tr: "cut" });
  st("and that makes it very stable", (s, a, b) => <Cam keys={cam(a, b, 1.04, 1.08)}><Board s={s} c1="#2a5a4a" c2="#0a1e18" /><Layer><TwoLines s={s} t={a} la="ATTACHMENT" lb="NEW FURNITURE?" /></Layer></Cam>);
  img("the trade-off is an aging", "T06", "diag");
  img("a specialty fabrics trade", "T02", "punch", { focus: [80, 40, 1.4], tr: "cut" });
  photo("hauling furniture", "R4", "push"); F.push([cue("hauling furniture") + 0.6, "sfx_foley/click.wav", 0.22]);
  img("stretching fabric for hours", "T06", "punch", { focus: [60, 0, 1.4], tr: "cut" });

  // ===================== 5 · PIANO TUNING =====================
  title("the fifth business traces", 5, "PIANO TUNING", <Piano />, "#4a3a2a", "#140e08");
  img("nineteen-oh-nine", "P01", "reveal", { fx: "sepia" });
  st("more than three hundred sixty thousand", (s, a, b) => <Cam keys={cam(a, b, 1.06)}><Board s={s} c1="#7a6a4a" c2="#2a2010" /><Layer>
    {Array.from({ length: 8 }, (_, i) => <g key={i} transform={`translate(${290 + i * 190},${FY - 40}) scale(${0.55 * pop(s, a + 0.1 + i * 0.08)})`}><Piano /></g>)}
    <Big s={s} t={a + 0.4} x={960} y={330} text="364,000+" size={170} c="#fff" /><Chip s={s} t={a + 0.9} x={960} y={500} text="PIANOS SOLD · 1909 · U.S. RECORD" c="#ffcf3f" w={820} /></Layer></Cam>, [[0.4, "sfx_foley/chime.wav", 0.2]]);
  img("the piano was the entertainment", "P01", "punch", { focus: [0, 40, 1.35], fx: "sepia", tr: "cut" });
  img("since then sales", "P02", "panR", { fx: "sepia" });
  img("but a well-kept piano", "P03", "push");
  img("still sitting in homes", "P03", "punch", { focus: [-80, 40, 1.4], tr: "cut" });
  img("all of them go out of tune", "P05", "punch", { fx: "flicker" });
  img("that's why tuning is", "P04", "diag");
  st("most pianos get tuned", (s, a, b) => <Cam keys={cam(a, b, 1.05)}><Board s={s} c1="#2a3a5a" c2="#0a1224" /><Layer>
    <Big s={s} t={a + 0.1} x={960} y={300} text="1–2× A YEAR" size={130} c="#fff" /><g transform={`translate(300,${FY - 60}) scale(${0.6 * pop(s, a + 0.2)})`}><Piano /></g>
    <Big s={s} t={cue("around one hundred fifty", a)} x={960} y={540} text="~$150" size={150} /><RangeBar s={s} t={cue("ranges from one hundred", a)} lo="$100" hi="$200" y={760} /></Layer></Cam>);
  img("if a piano has gone years", "P04", "punch", { focus: [40, 0, 1.4], tr: "cut" });
  photo("and tuning is just the way in", "R5", "push");
  img("replaces broken strings", "P05", "drift", { focus: [60, 0, 1.25] });
  img("schools churches and theaters", "P06", "panL");
  st("income they can count on", (s, a, b) => <Cam keys={cam(a, b, 1.05, 1.1)}><Board s={s} c1="#3a5a3a" c2="#0e200e" /><Layer>
    {["SCHOOLS", "CHURCHES", "THEATERS"].map((t, i) => <g key={t}><Chip s={s} t={a + 0.1 + i * 0.3} x={860} y={340 + i * 170} text={t} w={460} /><Check s={s} t={a + 0.3 + i * 0.3} x={1170} y={340 + i * 170} r={48} /></g>)}
    <Chip s={s} t={a + 1.2} x={960} y={880} text="CONTRACTS · PREDICTABLE INCOME" c="#5fd38a" w={760} /></Layer></Cam>);
  img("the most striking part", "P07", "reveal");
  st("more than two-thirds", (s, a, b) => <Cam keys={cam(a, b, 1.04, 1.1)}><Board s={s} c1="#5a3a2a" c2="#1e0e08" /><Layer>
    <Donut s={s} t={a + 0.1} x={700} y={540} pct={0.67} label="2/3+" r={220} c="#ffcf3f" />
    <Chip s={s} t={a + 0.6} x={1360} y={460} text="TECHNICIANS OVER 50" w={560} /><Chip s={s} t={a + 1.0} x={1360} y={620} text="INDUSTRY ESTIMATE" c="#fff6dc" w={460} /></Layer></Cam>);
  img("every time one retires", "P07", "drift", { focus: [120, 0, 1.25] });
  img("what you don't see from", "P04", "arc", { focus: [-60, 40, 1.2] });
  img("going from house to house", "P07", "punch", { focus: [-80, 20, 1.35], tr: "cut" });

  // ===================== PAUSE =====================
  img("before we get to the other five", "D01", "push");
  F.push([cue("hit subscribe") + 0.2, "sfx_foley/click.wav", 0.3]);
  img("and tell me in the comments", "D02", "panR", { fx: "glow" });
  img("how hard they are to find", "D02", "punch", { focus: [0, 40, 1.4], tr: "cut" });
  return { L, F };
};

const memo: { v?: ReturnType<typeof build> } = {};
const getB = () => (memo.v ??= build());
export const O1: React.FC = () => { const f = useCurrentFrame(); const s = f / FPS;
  (globalThis as any).__RIG = "flat"; (globalThis as any).__UBWARP = undefined; (globalThis as any).__UBTR = undefined; (globalThis as any).__MXTR = undefined; (globalThis as any).__ES = undefined;
  const SH = getB().L;
  let i = 0; for (let k = 0; k < SH.length; k++) if (SH[k].a <= s) i = k;
  const sh = SH[i], b = (SH[i + 1]?.a ?? O1_DUR);
  const kk = Math.min(1, (s - sh.a) / 0.18);
  const style: React.CSSProperties = sh.tr === "whip" && kk < 1 ? { transform: `translateX(${(1 - kk) * 240}px)`, filter: `blur(${(1 - kk) * 14}px)` } : {};
  return <AbsoluteFill style={{ background: "#000" }}>
    <AbsoluteFill style={style}>{sh.el(s, b)}</AbsoluteFill>
    {sh.tr === "flash" && kk < 1 && <AbsoluteFill style={{ background: "#fff", opacity: (1 - kk) * 0.6 }} />}
  </AbsoluteFill>; };
export const O1Audio: React.FC = () => { const F = getB().F.filter(([, , v]) => v > 0);
  return <AbsoluteFill><Audio src={staticFile("olvidados/p1/vo_en.wav")} />
    {F.map(([t, f, v], k) => <Sequence key={k} from={Math.max(0, Math.round(t * FPS))}><Audio src={staticFile(f)} volume={v} /></Sequence>)}</AbsoluteFill>; };
export const O1_SHOTS = () => getB().L.map((x) => x.a);
void [interpolate, clamp, eio, pr, S, Coin, Label];
