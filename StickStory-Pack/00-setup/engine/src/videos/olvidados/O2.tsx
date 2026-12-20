// "10 Forgotten Businesses That Almost Never Fail" — PART 2 (businesses 6–10 + closing). MIXED format.
// No music, no transition SFX; action SFX rendered separately (O2Audio). Every image a different move.
import React from "react";
import { AbsoluteFill, Audio, useCurrentFrame, staticFile, interpolate, Sequence } from "remotion";
import W from "./p2_words.json";
import { makeCue, Flow, Mv, Fx, Cam, Board, Layer, INK, S, pop, pr, Coin, Label, Cross, Check, Big, Chip, Donut, TitleCard, ClockLbl, FY, clamp, eio } from "../mixto/mixkit";
import { Boot, Watch, Sofa, Piano, Spool, Shop, Chimney, Pane, Washer, Mower, Motor, RangeBar, Bars2 } from "./okit";

const FPS = 30; export const O2_DUR = 524.6;
const cue = makeCue(W as [string, number, number][]);
const I = (c: string) => `olvidados/p2/${c}.jpg`;
type Sh = { a: number; tr?: "whip" | "flash" | "cut"; el: (s: number, b: number) => React.ReactNode };
type Fx3 = [number, string, number];

const build = () => {
  let cur = 0; const at = (ph: string) => (cur = cue(ph, cur));
  const L: Sh[] = []; const F: Fx3[] = [];
  const img = (ph: string | number, c: string, mv: Mv, o: { fx?: Fx; focus?: [number, number, number]; tr?: Sh["tr"] } = {}) => { const a = typeof ph === "number" ? ph : at(ph); L.push({ a, tr: o.tr ?? "whip", el: (s, b) => <Flow s={s} a={a} b={b} src={I(c)} mv={mv} fx={o.fx} focus={o.focus} /> }); };
  const st = (ph: string, el: (s: number, a: number, b: number) => React.ReactNode, fx: Fx3[] = []) => { const a = at(ph); L.push({ a, tr: "flash", el: (s, b) => el(s, a, b) }); fx.forEach(([d, f, v]) => F.push([a + d, f, v])); };
  const sfx = (ph: string, f: string, v: number, d = 0) => F.push([cue(ph, cur - 5) + d, f, v]);
  const cam = (a: number, b: number, z0 = 1.08, z1 = 1.0, x0 = 960, x1 = 960) => [{ t: a, x: x0, y: 560, z: z0 }, { t: b, x: x1, y: 540, z: z1 }];
  const title = (ph: string, n: number, name: string, icon: React.ReactNode, c1: string, c2: string) => st(ph, (s, a) => <TitleCard s={s} t={a} n={n} name={name} icon={icon} c1={c1} c2={c2} />, [[0.25, "sfx/sparkle.wav", 0.2]]);
  const chips = (s: number, a: number, items: [string, string][], x0 = 640, x1 = 1300, y0 = 330, dy = 150, w = 520) => items.map(([t, p], i) => <Chip key={t} s={s} t={cue(p, a - 0.5)} x={i % 2 ? x1 : x0} y={y0 + Math.floor(i / 2) * dy} text={t} w={w} />);

  // ===================== 6 · CHIMNEY SWEEPS =====================
  title("the sixth business sounds", 6, "CHIMNEY SWEEPS", <Chimney />, "#5a3a3a", "#1e0e0e");
  img("its real history is pretty", "C01", "reveal", { fx: "dust" });
  img("the job became a symbol", "C01", "punch", { focus: [40, -40, 1.4], fx: "dust", tr: "cut" });
  img("but the need to clean", "C02", "push", { fx: "glow" });
  st("what keeps this business alive", (s, a, b) => <Cam keys={cam(a, b, 1.05)}><Board s={s} c1="#3a4a6a" c2="#0e1424" /><Layer>
    <g transform={`translate(960,${FY - 60}) scale(${1.1 * pop(s, a + 0.1)})`}><Chimney s={s} /></g>
    <Chip s={s} t={a + 0.2} x={560} y={330} text="TRADITION" c="#cfc8b8" w={420} /><Cross s={s} t={a + 0.6} x={800} y={330} r={48} />
    <Chip s={s} t={cue("it's safety", a)} x={1360} y={330} text="SAFETY" c="#5fd38a" w={360} /><Check s={s} t={cue("it's safety", a) + 0.2} x={1570} y={330} r={48} /></Layer></Cam>);
  st("has a standard", (s, a, b) => <Cam keys={cam(a, b, 1.06, 1.0)}><Board s={s} c1="#7a2a2a" c2="#2a0a0a" /><Layer>
    <Big s={s} t={cue("nfpa two eleven", a)} x={960} y={360} text="NFPA 211" size={190} c="#fff" />
    <Chip s={s} t={cue("inspected once a year", a)} x={960} y={580} text="INSPECT ONCE A YEAR" c="#ffcf3f" w={640} /><Chip s={s} t={cue("cleaned when needed", a)} x={960} y={740} text="CLEAN WHEN NEEDED" w={600} /></Layer></Cam>, [[0.2, "sfx_foley/stamp.wav", 0.25]]);
  img("the reason is creosote", "C03", "push", { fx: "flicker" });
  img("can catch fire", "C03", "punch", { focus: [0, -60, 1.4], fx: "glow", tr: "cut" });
  st("an nfpa report estimated", (s, a, b) => <Cam keys={cam(a, b, 1.04, 1.1)}><Board s={s} c1="#6a3a1a" c2="#240e06" /><Layer>
    <Big s={s} t={cue("about fourteen thousand", a)} x={960} y={420} text="~14,000" size={180} />
    <Chip s={s} t={cue("home heating fires", a)} x={960} y={620} text="CREOSOTE HOME FIRES / YEAR" w={760} /><Chip s={s} t={a + 0.3} x={960} y={200} text="NFPA ESTIMATE · EARLIER REPORT" c="#fff6dc" w={760} /></Layer></Cam>, [[0.3, "sfx_foley/paper_flip.wav", 0.2]]);
  img("in the united states", "C04", "reveal", { fx: "flicker", tr: "cut" }); sfx("in the united states", "sfx_foley/thunder.wav", 0.12, 0.3);
  img("with that the service stops", "C05", "diag");
  img("who ask for an inspection", "C05", "punch", { focus: [120, 40, 1.35], tr: "cut" });
  st("according to angi the average", (s, a, b) => <Cam keys={cam(a, b, 1.05)}><Board s={s} c1="#2a5a3a" c2="#0a1e10" /><Layer>
    <Chip s={s} t={a + 0.1} x={960} y={220} text="ANGI · CHIMNEY SWEEP" w={600} />
    <Big s={s} t={cue("two hundred fifty-five", a)} x={960} y={430} text="~$255" size={170} /><RangeBar s={s} t={cue("one hundred thirty", a)} lo="$130" hi="$380" y={680} /></Layer></Cam>, [[0.4, "sfx_foley/kaching.wav", 0.2]]);
  img("and the supply is small", "C07", "panR");
  st("the chimney safety institute", (s, a, b) => <Cam keys={cam(a, b, 1.04, 1.1)}><Board s={s} c1="#3a3a5a" c2="#14142a" /><Layer>
    <Big s={s} t={cue("twenty-three hundred", a)} x={700} y={460} text="2,300+" size={170} c="#fff" /><Chip s={s} t={cue("certified chimney sweeps", a)} x={700} y={640} text="CERTIFIED SWEEPS (CSIA)" w={640} />
    {Array.from({ length: 36 }, (_, i) => s > cue("millions of chimneys", a) + i * 0.02 && <g key={i} transform={`translate(${1250 + (i % 6) * 90},${330 + Math.floor(i / 6) * 90}) scale(0.22)`}><Chimney /></g>)}
    <Chip s={s} t={cue("millions of chimneys", a) + 0.4} x={1475} y={900} text="MILLIONS OF CHIMNEYS" c="#ffcf3f" w={560} /></Layer></Cam>);
  img("and the modern chimney sweep", "C08", "push");
  img("repair the inside lining", "C08", "punch", { focus: [-80, 60, 1.35], tr: "cut" });
  img("clean dryer vents", "C09", "diag"); sfx("clean dryer vents", "sfx_foley/whir.wav", 0.18);
  img("can also start fires", "C09", "punch", { focus: [80, 0, 1.4], tr: "cut" });
  img("of course the job comes", "C06", "tiltDown");
  img("the season is packed", "C06", "punch", { focus: [0, 40, 1.4], tr: "cut" });

  // ===================== 7 · GLASS SHOPS =====================
  title("the seventh business has", 7, "GLASS SHOPS", <Pane />, "#2a5a7a", "#0a1e2a");
  img("broken glass isn't like", "V01", "punch"); sfx("broken glass isn't like", "sfx/thud.wav", 0.25);
  img("or the glass door of a store", "V02", "panL");
  img("for safety for the weather", "V02", "punch", { focus: [60, 40, 1.4], tr: "cut" });
  img("a baseball a storm", "V03", "reveal", { fx: "rain" }); sfx("a baseball a storm", "sfx_foley/thunder.wav", 0.18, 0.4);
  img("the neighborhood glass shop", "V04", "panR");
  img("but a huge number of repairs", "V04", "punch", { focus: [-160, 40, 1.4], tr: "cut" });
  img("on top of the emergencies", "V06", "diag");
  st("mirrors for gyms", (s, a, b) => <Cam keys={cam(a, b, 1.05)}><Board s={s} c1="#3a5a6a" c2="#0e1e2a" /><Layer>
    <g transform={`translate(300,${FY - 220}) scale(${0.9 * pop(s, a)})`}><Pane /></g>
    {chips(s, a, [["MIRRORS", "mirrors for gyms"], ["SHOWER DOORS", "shower doors"], ["TABLE TOPS", "glass tops"], ["DISPLAY CASES", "display cases"]], 860, 1460, 380, 180, 520)}</Layer></Cam>);
  img("according to angi replacing", "V06", "drift", { focus: [-100, 0, 1.25], tr: "cut" });
  st("costs about two hundred eighty-three", (s, a, b) => <Cam keys={cam(a, b, 1.04, 1.1)}><Board s={s} c1="#2a4a6a" c2="#0a1a2a" /><Layer>
    <Chip s={s} t={a + 0.1} x={960} y={220} text="ANGI · WINDOW GLASS" w={560} /><g transform={`translate(1650,${FY - 200}) scale(${0.7 * pop(s, a + 0.2)})`}><Pane broken /></g>
    <Big s={s} t={a + 0.1} x={960} y={430} text="~$283" size={170} /><RangeBar s={s} t={cue("one hundred fifty and four", a)} lo="$150" hi="$400" y={690} />
    <Chip s={s} t={cue("single-pane windows", a)} x={960} y={900} text="SINGLE-PANE · PER WINDOW" c="#fff6dc" w={640} /></Layer></Cam>, [[0.4, "sfx_foley/kaching.wav", 0.2]]);
  img("official data also shows", "V05", "push");
  st("the bureau of labor statistics projects", (s, a, b) => <Cam keys={cam(a, b, 1.05)}><Board s={s} c1="#3a5a3a" c2="#0e200e" /><Layer>
    <Chip s={s} t={a + 0.2} x={960} y={200} text="BLS · GLAZIERS" w={460} /><Chip s={s} t={cue("slow growth", a)} x={560} y={400} text="SLOW GROWTH" c="#cfc8b8" w={460} />
    <Big s={s} t={cue("thirty-nine hundred openings", a)} x={1300} y={420} text="~3,900/YR" size={110} /><Chip s={s} t={cue("replace people who retire", a)} x={1300} y={560} text="OPENINGS · MOSTLY RETIREMENTS" w={760} />
</Layer></Cam>);
  st("the median pay for a glazier", (s, a, b) => <Cam keys={cam(a, b, 1.06)}><Board s={s} c1="#2a5a3a" c2="#0a1e10" /><Layer>
    <Chip s={s} t={a + 0.1} x={960} y={260} text="GLAZIER · MEDIAN PAY (BLS)" w={720} /><Big s={s} t={cue("fifty-seven thousand", a)} x={960} y={500} text="~$57,000/YR" size={150} />
    <Chip s={s} t={cue("may twenty twenty-five", a)} x={960} y={700} text="MAY 2025" c="#fff6dc" w={320} /><g transform={`translate(330,${FY - 200}) scale(${0.6 * pop(s, a + 0.2)})`}><Pane /></g></Layer></Cam>, [[0.3, "sfx_foley/kaching.wav", 0.18]]);
  img("the flip side is", "V07", "tiltUp");
  img("doesn't forgive measuring", "V07", "punch", { focus: [40, 60, 1.4], tr: "cut" });
  img("and emergencies don't call ahead", "V08", "pull", { fx: "glow" }); sfx("and emergencies don't call ahead", "sfx_foley/beep_print.wav", 0.15);
  img("at night or on weekends", "V08", "punch", { focus: [-120, 0, 1.35], tr: "cut" });

  // ===================== 8 · APPLIANCE REPAIR =====================
  title("the eighth business sounds", 8, "APPLIANCE REPAIR", <Washer />, "#3a6a6a", "#0e2222");
  img("today's appliances don't last", "E01", "panR");
  img("a study by the national association", "E01", "punch", { focus: [0, 40, 1.35], tr: "cut" });
  st("found that a gas range", (s, a, b) => <Cam keys={cam(a, b, 1.04, 1.1)}><Board s={s} c1="#5a4a2a" c2="#1e180a" /><Layer>
    <Chip s={s} t={a} x={960} y={180} text="NAHB + BANK OF AMERICA · GAS RANGE" w={900} />
    <Bars2 s={s} t={cue("nineteen years", a)} a={0.95} b={0.75} la="1993" lb="LATER STUDY" va="19 YRS" vb="~15 YRS" /></Layer></Cam>);
  img("modern appliances have more", "E02", "push");
  img("more parts that can fail", "E02", "punch", { focus: [80, 40, 1.4], tr: "cut" });
  img("at the same time the number", "E03", "drift", { focus: [80, 0, 1.25] });
  st("the bureau of labor statistics counted", (s, a, b) => <Cam keys={cam(a, b, 1.05)}><Board s={s} c1="#5a2a3a" c2="#1e0a12" /><Layer>
    <Big s={s} t={cue("about thirty thousand", a)} x={960} y={420} text="~30,000" size={180} c="#fff" /><Chip s={s} t={cue("home appliance repairers", a)} x={960} y={600} text="APPLIANCE REPAIRERS · BLS (MAY 2023)" w={900} />
    <Chip s={s} t={cue("slight decline", a)} x={960} y={760} text="PROJECTED: SLIGHT DECLINE" c="#ff9a8a" w={660} /><g transform={`translate(300,${FY - 40}) scale(${0.8 * pop(s, a + 0.2)})`}><Washer s={s} /></g></Layer></Cam>);
  img("one trade publication describes", "E05", "diag");
  img("heading into heating", "E05", "punch", { focus: [-100, 0, 1.4], tr: "cut" });
  img("for the customer the math", "E04", "push");
  st("an average repair costs", (s, a, b) => <Cam keys={cam(a, b, 1.06)}><Board s={s} c1="#2a5a3a" c2="#0a1e10" /><Layer>
    <Chip s={s} t={a} x={560} y={260} text="AVERAGE REPAIR (ANGI)" w={560} /><Big s={s} t={cue("one hundred seventy-three", a)} x={560} y={480} text="~$173" size={150} />
    <Chip s={s} t={cue("a new refrigerator", a)} x={1360} y={260} text="NEW FRIDGE OR WASHER" w={560} /><Big s={s} t={cue("many times more", a)} x={1360} y={480} text="$$$$" size={150} c="#ff9a8a" />
    <g transform={`translate(1360,${FY - 30}) scale(${0.8 * pop(s, cue("a new refrigerator", a))})`}><Washer s={s} /></g></Layer></Cam>, [[0.4, "sfx_foley/kaching.wav", 0.2]]);
  img("that's why so many families", "E06", "arc");
  img("and there's another customer", "E06", "punch", { focus: [-80, 40, 1.4], tr: "cut" });
  st("home warranty companies", (s, a, b) => <Cam keys={cam(a, b, 1.04, 1.1)}><Board s={s} c1="#3a3a6a" c2="#121230" /><Layer>
    <Chip s={s} t={cue("home warranty companies", a)} x={960} y={360} text="HOME WARRANTY COMPANIES" w={720} /><Chip s={s} t={cue("the manufacturers themselves", a)} x={960} y={520} text="MANUFACTURERS" w={520} />
    <Big s={s} t={cue("need local technicians", a)} x={960} y={760} text="NEED LOCAL TECHS" size={100} c="#ffcf3f" /></Layer></Cam>);
  img("where it gets complicated", "E03", "tiltUp");
  img("parts don't always arrive", "E07", "push");
  img("some manufacturers make it hard", "E07", "punch", { focus: [60, 40, 1.4], tr: "cut" });

  // ===================== 9 · SMALL ENGINE REPAIR =====================
  title("the ninth business has", 9, "SMALL ENGINE REPAIR", <Mower />, "#3a6a2a", "#0e220a");
  img("the first warm week", "M01", "reveal", { fx: "glow" });
  st("it's small engine repair", (s, a, b) => <Cam keys={cam(a, b, 1.05)}><Board s={s} c1="#2a5a3a" c2="#0a1e10" /><Layer>
    {chips(s, a, [["LAWN MOWERS", "lawn mowers"], ["TRIMMERS", "string trimmers"], ["CHAINSAWS", "chainsaws"], ["LEAF BLOWERS", "leaf blowers"], ["GENERATORS", "generators"], ["SNOWBLOWERS", "snowblowers"]], 640, 1300, 320, 160, 480)}</Layer></Cam>);
  sfx("chainsaws", "sfx_foley/whir.wav", 0.15);
  img("in cold states", "M04", "panL");
  img("these are machines that sit", "M01", "tiltDown", { focus: [60, 0, 1.2] });
  img("break down right on the day", "M03", "punch", { focus: [80, 60, 1.4], tr: "cut" });
  img("one consumer guide notes", "M02", "diag");
  st("waiting two to four weeks", (s, a, b) => <Cam keys={cam(a, b, 1.06)}><Board s={s} c1="#6a5a2a" c2="#221a0a" /><Layer>
    <ClockLbl s={s} t={a + 0.1} x={600} y={450} label="2–4 WEEKS" /><Chip s={s} t={a + 0.5} x={1300} y={400} text="SPRING & FALL" c="#ffcf3f" w={460} />
    {Array.from({ length: 10 }, (_, i) => s > cue("hundreds of machines", a) + i * 0.06 && <g key={i} transform={`translate(${1000 + (i % 5) * 150},${640 + Math.floor(i / 5) * 140}) scale(0.32)`}><Mower /></g>)}</Layer></Cam>, [[0.1, "sfx/tick.wav", 0.2]]);
  img("hundreds of machines in line", "M02", "punch", { focus: [0, 60, 1.4], tr: "cut" });
  img("there were about thirty-seven thousand", "M02", "tiltUp", { focus: [0, 0, 1.2], tr: "cut" });
  st("outdoor power equipment", (s, a, b) => <Cam keys={cam(a, b, 1.04, 1.1)}><Board s={s} c1="#3a4a6a" c2="#0e1424" /><Layer>
    <Big s={s} t={a + 0.1} x={960} y={400} text="~37,000" size={180} c="#fff" /><Chip s={s} t={cue("small engine mechanics", a)} x={960} y={580} text="SMALL ENGINE MECHANICS · BLS 2024" w={880} />
    <Chip s={s} t={cue("around four percent", a)} x={960} y={740} text="+4% BY 2034" c="#5fd38a" w={420} /></Layer></Cam>);
  img("it's not a trade", "M03", "push");
  img("this business also has two", "M05", "panR");
  st("on one side the homeowner", (s, a, b) => <Cam keys={cam(a, b, 1.05)}><Board s={s} c1="#4a3a6a" c2="#141024" /><Layer>
    <rect x={958} y={160} width={6} height={760} fill="#fff" opacity={0.5} />
    <g transform={`translate(480,${FY - 160}) scale(${0.8 * pop(s, a + 0.1)})`}><Mower /></g><Chip s={s} t={a + 0.2} x={480} y={300} text="HOMEOWNER · 1 MOWER" w={560} />
    {[0, 1, 2].map((i) => s > cue("landscaping companies", a) + i * 0.15 && <g key={i} transform={`translate(${1300 + i * 190},${FY - 160}) scale(0.55)`}><Mower /></g>)}
    <Chip s={s} t={cue("landscaping companies", a)} x={1440} y={300} text="LANDSCAPING CREWS" w={560} /><Chip s={s} t={cue("can't wait four weeks", a)} x={1440} y={460} text="CAN'T WAIT 4 WEEKS" c="#ff9a8a" w={540} /></Layer></Cam>);
  img("which depend on their machines", "M05", "punch", { focus: [60, 40, 1.4], tr: "cut" });
  img("now this business also has", "M06", "diag");
  img("gas engines are still", "M06", "punch", { focus: [-120, 40, 1.4], tr: "cut" });
  img("the downside lives", "M07", "push", { fx: "dust" });
  img("a shop that needs room", "M02", "drift", { focus: [120, 0, 1.25] });

  // ===================== 10 · MOTOR REWINDING =====================
  title("and we've reached the last", 10, "MOTOR REWINDING", <Motor />, "#3a3a3a", "#101010");
  img("almost everything that moves", "G01", "panR");
  st("according to the department of energy", (s, a, b) => <Cam keys={cam(a, b, 1.04, 1.1)}><Board s={s} c1="#2a3a6a" c2="#0a1028" /><Layer>
    <Donut s={s} t={cue("fifty-four percent", a)} x={640} y={540} pct={0.54} label="54%" r={230} c="#ffcf3f" />
    <Chip s={s} t={a + 0.3} x={1340} y={420} text="MOTOR-DRIVEN SYSTEMS (DOE)" w={700} /><Chip s={s} t={cue("of industrial electricity", a)} x={1340} y={580} text="OF INDUSTRIAL ELECTRICITY" c="#5fd38a" w={700} /></Layer></Cam>);
  img("and those motors fail", "G01", "drift", { focus: [0, 40, 1.3] });
  st("they typically fail every", (s, a, b) => <Cam keys={cam(a, b, 1.06)}><Board s={s} c1="#5a2a2a" c2="#1e0a0a" /><Layer>
    <g transform={`translate(560,${FY - 160}) scale(${1.2 * pop(s, a + 0.1)})`}><Motor s={s} /></g>
    <ClockLbl s={s} t={a + 0.2} x={1340} y={420} label="EVERY 5–15 YEARS" /><Chip s={s} t={a + 0.3} x={1340} y={780} text="EIA" c="#fff6dc" w={200} /></Layer></Cam>);
  img("when a large motor burns out", "G02", "push", { fx: "flicker" }); sfx("when a large motor burns out", "sfx/womp.wav", 0.2, 0.6);
  st("there are two options", (s, a, b) => <Cam keys={cam(a, b, 1.05)}><Board s={s} c1="#3a5a6a" c2="#0e1e2a" /><Layer>
    <rect x={958} y={160} width={6} height={760} fill="#fff" opacity={0.5} />
    <Big s={s} t={cue("buy a new one", a)} x={480} y={280} text="BUY NEW" size={100} c="#fff" /><ClockLbl s={s} t={cue("buy a new one", a) + 0.3} x={480} y={560} label="WEEKS TO ARRIVE" />
    <Big s={s} t={cue("or rewind it", a)} x={1440} y={280} text="REWIND" size={100} c="#5fd38a" /><g transform={`translate(1440,${FY - 200}) scale(${pop(s, cue("or rewind it", a))})`}><Motor s={s} /></g></Layer></Cam>);
  img("strip out the damaged copper", "G04", "diag");
  img("rewind it by hand", "G05", "punch", { fx: "glow" });
  img("in many cases rewinding", "G06", "tiltUp");
  img("a stopped factory loses", "G03", "pull"); sfx("a stopped factory loses", "sfx/tick.wav", 0.2, 0.3);
  st("a study by easa", (s, a, b) => <Cam keys={cam(a, b, 1.04, 1.1)}><Board s={s} c1="#2a5a4a" c2="#0a1e18" /><Layer>
    <Chip s={s} t={a + 0.1} x={960} y={220} text="EASA + BRITISH COUNTERPART" w={720} />
    <Big s={s} t={cue("practically the same", a)} x={960} y={460} text="≈ SAME EFFICIENCY" size={120} c="#fff" /><Chip s={s} t={cue("by the industry itself", a)} x={960} y={660} text="INDUSTRY STUDY" c="#ffcf3f" w={460} /></Layer></Cam>);
  img("it's worth noting", "G05", "drift", { focus: [0, 0, 1.2], tr: "cut" });
  img("its customers aren't people", "G07", "panL");
  img("and almost nobody on the outside", "G07", "punch", { focus: [-200, 0, 1.4], tr: "cut" });
  img("a shop like this also repairs", "G08", "diag");
  img("keeps spare motors", "G09", "push");
  img("that's why to me", "G06", "reveal");
  img("like the water from the tap", "G07", "drift", { focus: [180, 0, 1.3] });
  img("until a motor stops", "G02", "punch", { focus: [0, 40, 1.4], tr: "cut" });
  st("that said the barrier", (s, a, b) => <Cam keys={cam(a, b, 1.05)}><Board s={s} c1="#4a3a2a" c2="#1a1008" /><Layer>
    <Big s={s} t={a + 0.1} x={960} y={230} text="HIGH BARRIER" size={110} c="#fff" />
    <Chip s={s} t={cue("serious electrical knowledge", a)} x={960} y={420} text="SERIOUS ELECTRICAL KNOWLEDGE" w={840} />
    <Chip s={s} t={cue("heavy equipment", a)} x={960} y={570} text="MOTORS: HUNDREDS OF POUNDS" w={840} /><Chip s={s} t={cue("the trust of industrial", a)} x={960} y={720} text="TRUST OF INDUSTRIAL CLIENTS" c="#ffcf3f" w={840} /></Layer></Cam>);

  img("which isn't earned overnight", "G08", "punch", { focus: [-60, 40, 1.4], tr: "cut" });

  // ===================== CLOSING =====================
  img("if we put all ten together", "F01", "reveal", { fx: "glow" });
  const ROWS: [string, string, React.ReactNode[]][] = [["EXPENSIVE PRODUCTS CAME BACK", "shoe repair and watchmaking", [<Boot />, <Watch />]], ["EVERY BODY & PIECE IS DIFFERENT", "tailoring and upholstery", [<Spool />, <Sofa />]], ["CUSTOMERS RETURN EVERY YEAR", "the piano tuner and", [<Piano />, <Chimney />]], ["THEY HANDLE EMERGENCIES", "glass shops and appliance", [<Pane />, <Washer />]], ["A FIXED SEASON", "small engines have", [<Mower />]], ["INDUSTRY CAN'T STOP", "and motor rewinding lives", [<Motor />]]];
  const rows = (ph: string, R: typeof ROWS) => st(ph, (s, a, b) => <Cam keys={cam(a, b, 1.04, 1.08)}><Board s={s} c1="#3a3a5a" c2="#14142a" /><Layer>
    {R.map(([t, p, ics], i) => { const tt = cue(p, a - 0.5); const y = 360 + i * 200;
      return s > tt && <g key={t}>{ics.map((ic, j) => <g key={j} transform={`translate(${300 + j * 240},${y + 70}) scale(${0.5 * pop(s, tt)})`}>{ic}</g>)}<Chip s={s} t={tt} x={1150} y={y} text={t} w={900} /></g>; })}</Layer></Cam>);
  rows("shoe repair and watchmaking survived", ROWS.slice(0, 2));
  img("the piano tuner and the chimney", "F01", "punch", { focus: [-120, 40, 1.35], tr: "cut" });
  rows("glass shops and appliance", ROWS.slice(3, 6));
  img("but they also share", "F02", "push", { fx: "glow" });
  img("with your hands", "F01", "tiltDown", { focus: [100, 0, 1.2], tr: "cut" });
  img("that barrier is exactly", "F02", "punch", { focus: [0, 0, 1.35], tr: "cut" });
  img("that brings us back", "F03", "reveal");
  st("out of a hundred thousand", (s, a, b) => <Cam keys={cam(a, b, 1.06)}><Board s={s} c1="#5a3a2a" c2="#1e0e08" /><Layer>
    {Array.from({ length: 60 }, (_, i) => { const gone = i >= 3 && s > a + 0.8 + (i % 7) * 0.05; return <g key={i} transform={`translate(${330 + (i % 12) * 115},${470 + Math.floor(i / 12) * 105}) scale(0.8)`}><Shop dim={gone} c={["#c98a4a", "#3d8ad6", "#5fd38a", "#e8344a"][i % 4]} /></g>; })}
    <Big s={s} t={a + 0.1} x={960} y={300} text="100,000 → ~5,000" size={130} c="#fff" /><Chip s={s} t={cue("have work waiting", a)} x={960} y={1000} text="STILL OPEN · WORK WAITING" c="#5fd38a" w={720} /></Layer></Cam>);
  img("forgotten trades aren't always", "F03", "punch", { focus: [0, 40, 1.4], fx: "glow", tr: "cut" });
  img("now you tell me", "F04", "push");
  F.push([cue("in the comments") + 0.2, "sfx_foley/click.wav", 0.3]);
  img("which one is the hardest", "F04", "punch", { focus: [0, -40, 1.35], tr: "cut" });
  return { L, F };
};

const memo: { v?: ReturnType<typeof build> } = {};
const getB = () => (memo.v ??= build());
export const O2: React.FC = () => { const f = useCurrentFrame(); const s = f / FPS;
  (globalThis as any).__RIG = "flat"; (globalThis as any).__UBWARP = undefined; (globalThis as any).__UBTR = undefined; (globalThis as any).__MXTR = undefined; (globalThis as any).__ES = undefined;
  const SH = getB().L;
  let i = 0; for (let k = 0; k < SH.length; k++) if (SH[k].a <= s) i = k;
  const sh = SH[i], b = (SH[i + 1]?.a ?? O2_DUR);
  const kk = Math.min(1, (s - sh.a) / 0.18);
  const style: React.CSSProperties = sh.tr === "whip" && kk < 1 ? { transform: `translateX(${(1 - kk) * 240}px)`, filter: `blur(${(1 - kk) * 14}px)` } : {};
  return <AbsoluteFill style={{ background: "#000" }}>
    <AbsoluteFill style={style}>{sh.el(s, b)}</AbsoluteFill>
    {sh.tr === "flash" && kk < 1 && <AbsoluteFill style={{ background: "#fff", opacity: (1 - kk) * 0.6 }} />}
  </AbsoluteFill>; };
export const O2Audio: React.FC = () => { const F = getB().F;
  return <AbsoluteFill><Audio src={staticFile("olvidados/p2/vo_en.wav")} />
    {F.map(([t, f, v], k) => <Sequence key={k} from={Math.max(0, Math.round(t * FPS))}><Audio src={staticFile(f)} volume={v} /></Sequence>)}</AbsoluteFill>; };
void [interpolate, clamp, eio, pr, S, Coin, Label, INK];
