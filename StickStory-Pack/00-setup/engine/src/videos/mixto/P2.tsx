// "8 Machines That Work While You Sleep" — PART 2 (machines 5–8, comparison, wrap-up). MIXED format.
// No music, no transition SFX; action SFX rendered separately (P2Audio).
import React from "react";
import { AbsoluteFill, Audio, useCurrentFrame, staticFile, interpolate, Sequence } from "remotion";
import W from "./p2/words.json";
import {
  makeCue, Flow, Photo, Clip, Mv, Fx, Cam, Board, Layer, INK, S, pop, pr, Coin, Label, Cross, Check, Clock,
  Kiosk, Jug, Rocket, Lockers, Chair, PennyMachine, Phone, Card, CoinBurst, Big, ClockLbl, DActor, Chip, TitleCard, FY, clamp, eio, BoxMachine,
} from "./mixkit";
import { WARP2, setES, translateDom } from "./es";

const FPS = 30; export const P2_DUR = 489.5;
const cue = makeCue(W as [string, number, number][]);
const I = (c: string) => `mixto/p2/${c}`;
type Sh = { a: number; tr?: "whip" | "flash" | "cut"; el: (s: number, b: number) => React.ReactNode };
type Fx3 = [number, string, number];

// ---------- local props ----------
const ClawM: React.FC<{ s?: number }> = ({ s = 0 }) => <g><rect x={-110} y={-360} width={220} height={360} rx={14} fill="#e8344a" stroke={INK} strokeWidth={8} /><rect x={-86} y={-336} width={172} height={190} fill="#bfe9ff" stroke={INK} strokeWidth={6} />
  <line x1={-86} y1={-300} x2={86} y2={-300} stroke={INK} strokeWidth={5} /><g transform={`translate(${Math.sin(s * 1.5) * 40},0)`}><line x1={0} y1={-300} x2={0} y2={-240 + Math.sin(s * 2) * 20} stroke={INK} strokeWidth={5} /><path d={`M-24,${-236 + Math.sin(s * 2) * 20} l12,24 M24,${-236 + Math.sin(s * 2) * 20} l-12,24`} stroke={INK} strokeWidth={6} strokeLinecap="round" /></g>
  {[-50, -10, 30, 60].map((x, i) => <circle key={i} cx={x} cy={-166} r={20} fill={["#ff7a9a", "#ffcf3f", "#7fc8ff", "#5fd38a"][i]} stroke={INK} strokeWidth={4} />)}<rect x={-60} y={-120} width={120} height={40} rx={8} fill="#1d2a3a" stroke={INK} strokeWidth={5} /><circle cx={50} cy={-100} r={10} fill="#ffcf3f" stroke={INK} strokeWidth={3} /></g>;
const DogTub: React.FC = () => <g><rect x={-170} y={-170} width={340} height={110} rx={20} fill="#c8d0d4" stroke={INK} strokeWidth={8} /><rect x={-150} y={-60} width={30} height={60} fill="#9aa4a8" stroke={INK} strokeWidth={6} /><rect x={120} y={-60} width={30} height={60} fill="#9aa4a8" stroke={INK} strokeWidth={6} />
  <ellipse cx={-30} cy={-205} rx={70} ry={45} fill="#e0a85a" stroke={INK} strokeWidth={6} /><circle cx={40} cy={-240} r={36} fill="#e0a85a" stroke={INK} strokeWidth={6} /><circle cx={52} cy={-248} r={5} fill={INK} />{[0, 1, 2, 3].map((i) => <circle key={i} cx={-80 + i * 40} cy={-250 - (i % 2) * 20} r={14} fill="#fff" stroke={INK} strokeWidth={3} />)}
  <path d="M170,-170 L170,-300 Q170,-330 140,-330 L100,-330" stroke="#555" strokeWidth={10} fill="none" /></g>;
const Gavel: React.FC = () => <g><rect x={-140} y={-40} width={200} height={70} rx={14} fill="#8a5a36" stroke={INK} strokeWidth={8} transform="rotate(-30)" /><rect x={-10} y={-10} width={220} height={26} rx={10} fill="#a8784a" stroke={INK} strokeWidth={6} transform="rotate(-30)" /><rect x={-160} y={80} width={240} height={40} rx={10} fill="#6e4528" stroke={INK} strokeWidth={6} /></g>;
const Shield: React.FC = () => <path d="M0,-150 L120,-100 L110,40 Q90,120 0,160 Q-90,120 -110,40 L-120,-100Z" fill="#3d8ad6" stroke={INK} strokeWidth={9} />;
const Drop: React.FC<{ c?: string }> = ({ c = "#7fc8ff" }) => <path d="M0,-120 Q80,0 60,50 Q40,110 0,110 Q-40,110 -60,50 Q-80,0 0,-120Z" fill={c} stroke={INK} strokeWidth={8} />;
const Slider: React.FC<{ s: number; t: number; label: string; y: number }> = ({ s, t, label, y }) => { const k = 0.2 + 0.6 * (0.5 + 0.5 * Math.sin((s - t) * 3)); if (s < t) return null;
  return <g transform={`translate(960,${y})`}><rect x={-420} y={-14} width={840} height={28} rx={14} fill="#fff6dc" stroke={INK} strokeWidth={6} /><circle cx={-420 + 840 * k} cy={0} r={34} fill="#ffcf3f" stroke={INK} strokeWidth={7} /><g transform="translate(0,-80)"><Label text={label} size={50} /></g></g>; };

// ---------- shot list ----------
const build = (): { L: Sh[]; F: Fx3[] } => {
  let cur = 0; const at = (ph: string) => (cur = cue(ph, cur));
  const L: Sh[] = []; const F: Fx3[] = [];
  const img = (ph: string, src: string, mv: Mv, o: { fx?: Fx; focus?: [number, number, number]; tr?: Sh["tr"] } = {}) => { const a = at(ph); L.push({ a, tr: o.tr ?? "whip", el: (s, b) => <Flow s={s} a={a} b={b} src={src} mv={mv} fx={o.fx} focus={o.focus} /> }); };
  const photo = (ph: string, src: string, mv: Mv, focus?: [number, number, number]) => { const a = at(ph); L.push({ a, tr: "cut", el: (s, b) => <Photo s={s} a={a} b={b} src={src} mv={mv} focus={focus} /> }); };
  const clip = (ph: string, src: string, from: number, cropY: number) => { const a = at(ph); L.push({ a, tr: "cut", el: (s, b) => <Clip s={s} a={a} b={b} src={src} from={from} cropY={cropY} /> }); };
  const st = (ph: string, el: (s: number, a: number, b: number) => React.ReactNode, fx: Fx3[] = []) => { const a = at(ph); L.push({ a, tr: "flash", el: (s, b) => el(s, a, b) }); fx.forEach(([o, f, v]) => F.push([a + o, f, v])); };
  const cam = (a: number, b: number, z0 = 1.08, z1 = 1.0, x0 = 960, x1 = 960) => [{ t: a, x: x0, y: 560, z: z0 }, { t: b, x: x1, y: 540, z: z1 }];
  const title = (ph: string, n: number, name: string, icon: React.ReactNode, c1: string, c2: string) => st(ph, (s, a) => <TitleCard s={s} t={a} n={n} name={name} icon={icon} c1={c1} c2={c2} />, [[0.25, "sfx/sparkle.wav", 0.2]]);

  // ===================== MACHINE 5 · SMART LOCKERS =====================
  title("fifth rental lockers", 5, "SMART LOCKERS", <Lockers />, "#c9a03a", "#4a3a0a");
  img("smart lockers with touchscreens", I("L01.jpg"), "panR");
  img("amusement park pricing", I("L02.jpg"), "reveal");
  st("at disney water parks", (s, a, b) => <Cam keys={cam(a, b, 1.06)}><Board s={s} c1="#1f6aa5" c2="#0a2440" /><Layer>
    <g transform={`translate(560,${FY - 40}) scale(${1.5 * pop(s, a + 0.1)})`}><Lockers /></g><Big s={s} t={a + 0.2} x={1320} y={260} text="DISNEY WATER PARKS" size={70} c="#fff" />
    <Chip s={s} t={cue("ten dollars a day", a)} x={1320} y={450} text="STANDARD ≈ $10 / DAY" c="#ffcf3f" w={720} /><Chip s={s} t={cue("about fifteen", a)} x={1320} y={620} text="LARGE ≈ $15 / DAY" c="#ffcf3f" w={720} /></Layer></Cam>,
    [[1.2, "sfx_foley/kaching.wav", 0.22]]);
  st("at universal's volcano bay", (s, a, b) => <Cam keys={cam(a, b, 1.04, 1.1)}><Board s={s} c1="#2a7a8a" c2="#0a2a30" /><Layer>
    <Big s={s} t={a + 0.1} x={960} y={300} text="VOLCANO BAY" size={120} c="#fff" />{["$14", "$20", "$25"].map((p, i) => <g key={p} transform={`translate(${560 + i * 400},${FY - 60}) scale(${(0.8 + i * 0.25) * pop(s, a + 0.5 + i * 0.25)})`}><rect x={-80} y={-220} width={160} height={220} fill="#d9c49a" stroke={INK} strokeWidth={7} /><g transform="translate(0,-110)"><Label text={p} size={60} /></g></g>)}</Layer></Cam>,
    [[0.6, "sfx_foley/coin_drop.wav", 0.22], [1.1, "sfx_foley/coin_drop.wav", 0.22]]);
  photo("all for an enclosed spot", I("R10.jpg"), "panL");
  img("why do people pay", I("L03.jpg"), "push");
  img("or leaving them in the sand", I("L04.jpg"), "punch");
  st("a locker doesn't sell space", (s, a, b) => <Cam keys={cam(a, b, 1.08, 1.0)}><Board s={s} c1="#3a6a5a" c2="#0e2a20" /><Layer>
    <g transform={`translate(560,560) scale(${1.4 * pop(s, a + 0.1)})`}><rect x={-120} y={-60} width={240} height={180} rx={20} fill="#ffcf3f" stroke={INK} strokeWidth={9} /><path d="M-70,-60 L-70,-120 Q-70,-190 0,-190 Q70,-190 70,-120 L70,-60" stroke={INK} strokeWidth={22} fill="none" /><circle cy={20} r={20} fill={INK} /></g>
    <Big s={s} t={a + 0.3} x={1320} y={420} text="NOT SPACE" size={100} c="#cfc8b8" /><Big s={s} t={cue("it sells peace", a)} x={1320} y={580} text="PEACE OF MIND" size={110} c="#5fd38a" /></Layer></Cam>,
    [[0.1, "sfx_foley/click.wav", 0.35]]);
  img("the catch is that the locker", I("L05.jpg"), "panL");
  st("the openings are usually smaller", (s, a, b) => <Cam keys={cam(a, b, 1.04, 1.08)}><Board s={s} c1="#4a3a6a" c2="#141024" /><Layer>
    {[["MUNICIPAL BEACHES", "municipal beaches"], ["GYMS", "gyms"], ["FAIRS", "fairs"], ["LOCAL STADIUMS", "local stadiums"], ["CONVENTION CENTERS", "convention centers"]].map(([t, p], i) =>
      <Chip key={t} s={s} t={cue(p, a)} x={i % 2 ? 1340 : 580} y={260 + Math.floor(i / 2) * 200 + (i === 4 ? 0 : 0)} text={t} w={680} />)}</Layer></Cam>,
    [[0.4, "sfx_foley/pop_soft.wav", 0.16], [1.4, "sfx_foley/pop_soft.wav", 0.16], [2.4, "sfx_foley/pop_soft.wav", 0.16]]);
  st("and landing those spots", (s, a, b) => <Cam keys={cam(a, b, 1.06)}><Board s={s} c1="#6a4a2a" c2="#2a1a0a" /><Layer>
    <Chip s={s} t={cue("takes bids", a)} x={480} y={460} text="BIDS" c="#ffcf3f" w={380} /><Chip s={s} t={cue("permits", a)} x={960} y={460} text="PERMITS" c="#ffcf3f" w={420} /><Chip s={s} t={cue("and relationships", a)} x={1440} y={460} text="RELATIONSHIPS" c="#ffcf3f" w={560} />
    <Big s={s} t={cue("not just a good-looking", a)} x={960} y={720} text="> A NICE MACHINE" size={90} c="#fff" /></Layer></Cam>,
    [[0.3, "sfx_foley/stamp.wav", 0.2], [0.9, "sfx_foley/stamp.wav", 0.2], [1.6, "sfx_foley/stamp.wav", 0.2]]);
  photo("first is seasonality", I("R11.png"), "drift");
  img("barely anything in winter", I("L06.jpg"), "pull", { fx: "dust", tr: "cut" });
  img("second is liability", I("L07.jpg"), "diag");
  st("in this business insurance", (s, a, b) => <Cam keys={cam(a, b, 1.05)}><Board s={s} c1="#2a4a7a" c2="#0e1a30" /><Layer>
    <g transform={`translate(560,560) scale(${1.4 * pop(s, a + 0.1)})`}><Shield /><path d="M-50,0 L-10,40 L60,-40" stroke="#fff" strokeWidth={22} fill="none" strokeLinecap="round" /></g>
    <Chip s={s} t={a + 0.4} x={1320} y={420} text="INSURANCE" c="#bfe9ff" w={560} /><Chip s={s} t={cue("a reliable access system", a)} x={1320} y={600} text="RELIABLE ACCESS" c="#bfe9ff" w={620} /></Layer></Cam>);

  // ===================== MACHINE 6 · CLAW MACHINES =====================
  title("the sixth one is probably", 6, "CLAW MACHINES", <ClawM />, "#c8463a", "#4a1414");
  img("the plush toy you almost", I("C01.jpg"), "punch");
  img("and it has a legal side", I("C03.jpg"), "arc");
  st("in most states these machines", (s, a, b) => <Cam keys={cam(a, b, 1.06)}><Board s={s} c1="#3a3a5a" c2="#14142a" /><Layer>
    <g transform={`translate(520,600) scale(${1.4 * pop(s, a + 0.1)})`}><Gavel /></g><Big s={s} t={cue("games of chance", a)} x={1300} y={360} text="GAME OF CHANCE" size={96} c="#fff" />
    <Chip s={s} t={cue("exempt from gambling", a)} x={1300} y={540} text="EXEMPT FROM GAMBLING LAWS" c="#5fd38a" w={860} /><Chip s={s} t={cue("as long as they follow", a)} x={1300} y={700} text="IF THEY FOLLOW STATE RULES" c="#ffcf3f" w={860} /></Layer></Cam>,
    [[0.15, "sfx_foley/clunk.wav", 0.3]]);
  img("why is it controversial", I("C04.jpg"), "push");
  st("adjust claw grip strength", (s, a, b) => <Cam keys={cam(a, b, 1.04, 1.08)}><Board s={s} c1="#5a2a5a" c2="#1e0a1e" /><Layer>
    <Slider s={s} t={a + 0.1} label="GRIP STRENGTH" y={420} /><Slider s={s} t={cue("payout frequency", a)} label="PAYOUT FREQUENCY" y={700} /></Layer></Cam>, [[0.1, "sfx/tick.wav", 0.2]]);
  st("in maine for example", (s, a, b) => <Cam keys={cam(a, b, 1.06)}><Board s={s} c1="#1e4a6a" c2="#0a1a2a" /><Layer>
    <Big s={s} t={a + 0.1} x={960} y={250} text="MAINE" size={140} c="#fff" /><Chip s={s} t={cue("must come preset", a)} x={960} y={460} text="PRESET BOARDS, NO ADJUSTING" c="#ffcf3f" w={900} />
    <Chip s={s} t={cue("reviewed by state police", a)} x={960} y={640} text="REVIEWED BY STATE POLICE" c="#bfe9ff" w={860} /></Layer></Cam>, [[1.0, "sfx_foley/stamp.wav", 0.25]]);
  img("before distribution", I("C05.jpg"), "diag");
  st("in washington the claw", (s, a, b) => <Cam keys={cam(a, b, 1.04, 1.1)}><Board s={s} c1="#2a6a4a" c2="#0a2a1a" /><Layer>
    <Big s={s} t={a + 0.1} x={960} y={250} text="WASHINGTON" size={130} c="#fff" />
    {["REACH", "LIFT", "DISPENSE"].map((t, i) => <Chip key={t} s={s} t={cue(t.toLowerCase(), a)} x={480 + i * 480} y={500} text={t} c="#5fd38a" w={400} />)}
    <Chip s={s} t={cue("any prize inside", a)} x={960} y={720} text="ANY PRIZE INSIDE" c="#ffcf3f" w={640} /></Layer></Cam>);
  clip("rules vary from state to state", "mixto/real3.mp4", 6, 1230);
  st("so the exact same machine", (s, a, b) => <Cam keys={cam(a, b, 1.05)}><Board s={s} c1="#4a4a4a" c2="#1a1a1a" /><Layer>
    <rect x={160} y={260} width={760} height={560} rx={30} fill="#5fd38a" stroke={INK} strokeWidth={8} opacity={0.85} /><rect x={1000} y={260} width={760} height={560} rx={30} fill="#e8a03a" stroke={INK} strokeWidth={8} opacity={0.85} />
    <line x1={960} y1={220} x2={960} y2={860} stroke="#fff" strokeWidth={10} strokeDasharray="30 20" />
    <g transform={`translate(540,760) scale(${0.9 * pop(s, a + 0.1)})`}><ClawM s={s} /></g><Check s={s} t={cue("completely fine", a)} x={540} y={360} r={70} />
    <g transform={`translate(1380,760) scale(${0.9 * pop(s, cue("run into trouble", a))})`}><ClawM s={s} /></g><Cross s={s} t={cue("run into trouble", a)} x={1380} y={360} r={70} /></Layer></Cam>,
    [[2.4, "sfx/error.wav", 0.2]]);
  img("beyond the legal side", I("C06.jpg"), "panR");
  photo("the stuffed animals are the same", I("R13.png"), "push");
  img("reputation matters too", I("C07.jpg"), "punch");
  img("where do they do best", I("C08.jpg"), "tiltUp");
  photo("and there's a catch with themes", I("R12.png"), "drift");
  st("but they cost more", (s, a, b) => <Cam keys={cam(a, b, 1.06)}><Board s={s} c1="#7a3a5a" c2="#2a0e1e" /><Layer>
    <g transform={`translate(560,560) scale(${1.3 * pop(s, a + 0.1)})`}><circle r={150} fill="#ffcf3f" stroke={INK} strokeWidth={9} /><circle cx={-60} cy={-40} r={20} fill={INK} /><circle cx={60} cy={-40} r={20} fill={INK} /><path d="M-60,40 Q0,90 60,40" stroke={INK} strokeWidth={12} fill="none" /><circle cx={-110} cy={-130} r={50} fill="#ffcf3f" stroke={INK} strokeWidth={8} /><circle cx={110} cy={-130} r={50} fill="#ffcf3f" stroke={INK} strokeWidth={8} /></g>
    <Big s={s} t={a + 0.2} x={1320} y={420} text="LICENSED = $$$" size={100} c="#fff" /><Chip s={s} t={cue("isn't always easy", a)} x={1320} y={600} text="NOT ALWAYS EASY TO GET" c="#ffcf3f" w={780} /></Layer></Cam>, [[0.3, "sfx_foley/kaching.wav", 0.2]]);
  st("my read is that", (s, a, b) => <Cam keys={cam(a, b, 1.0, 1.1, 960, 900)}><Board s={s} c1="#c8463a" c2="#4a1414" /><Layer>
    <g transform={`translate(1300,${FY - 40}) scale(1.4)`}><rect x={-230} y={-430} width={460} height={430} fill="#f4efe2" stroke={INK} strokeWidth={8} /><path d="M-260,-430 L260,-430 L230,-500 L-230,-500Z" fill="#e8344a" stroke={INK} strokeWidth={8} /><rect x={-180} y={-380} width={360} height={220} fill="#bfe9ff" stroke={INK} strokeWidth={6} /><g transform="translate(0,-60) scale(0.5)"><ClawM s={s} /></g></g>
    <DActor x={520} R={150} poses={[[0, "idle"], [a + 0.4, "point"]]} exprs={[[0, "smirk"]]} id="p2d1" /><Big s={s} t={cue("tiny storefront", a)} x={1300} y={170} text="A TINY STOREFRONT" size={80} c="#fff" /></Layer></Cam>);

  // ===================== MACHINE 7 · DOG WASH =====================
  title("seventh self-serve dog wash", 7, "DOG WASH STATIONS", <DogTub />, "#3a7ab8", "#0e2a4a");
  img("it's a raised tub", I("G01.jpg"), "reveal");
  photo("where owners wash their dog", I("R14.png"), "push");
  st("customer pricing usually runs", (s, a, b) => <Cam keys={cam(a, b, 1.06)}><Board s={s} c1="#2a7a8a" c2="#0a2a30" /><Layer>
    <g transform={`translate(520,${FY - 40}) scale(${1.4 * pop(s, a + 0.1)})`}><DogTub /></g><Big s={s} t={a + 0.2} x={1320} y={380} text="$10–$25" size={150} /><Chip s={s} t={a + 0.6} x={1320} y={560} text="PER WASH" w={420} />
    <Chip s={s} t={cue("at chains like petco", a)} x={1320} y={720} text="PETCO ≈ $20" c="#bfe9ff" w={480} /><Chip s={s} t={cue("hollywood feed", a)} x={1320} y={860} text="HOLLYWOOD FEED $15.99" c="#bfe9ff" w={720} /></Layer></Cam>,
    [[0.3, "sfx_foley/kaching.wav", 0.22]]);
  photo("what does each wash cost", I("R15.jpg"), "punch");
  st("a car-wash trade publication", (s, a, b) => <Cam keys={cam(a, b, 1.05)}><Board s={s} c1="#2a5a3a" c2="#0a1e10" /><Layer>
    <rect x={958} y={160} width={6} height={760} fill="#fff" opacity={0.5} />
    <Big s={s} t={a + 0.1} x={500} y={300} text="COST PER WASH" size={80} c="#fff" /><Chip s={s} t={cue("under two dollars", a)} x={500} y={500} text="< $2" c="#5fd38a" w={360} /><Chip s={s} t={cue("three fifty", a)} x={500} y={660} text="≈ $3.50" c="#5fd38a" w={360} />
    <Big s={s} t={cue("the spread between", a)} x={1420} y={300} text="PRICE" size={80} c="#fff" /><Chip s={s} t={cue("the spread between", a)} x={1420} y={560} text="$10–$25" c="#ffcf3f" w={460} /></Layer></Cam>,
    [[2.0, "sfx_foley/coin_drop.wav", 0.2]]);
  img("so where's the catch", I("G04.jpg"), "diag");
  st("one manufacturer lists stations", (s, a, b) => <Cam keys={cam(a, b, 1.04, 1.1)}><Board s={s} c1="#6a5a3a" c2="#2a200e" /><Layer>
    <Big s={s} t={a + 0.2} x={960} y={300} text="$7,000 – $60,000" size={130} /><Chip s={s} t={cue("a level pad", a)} x={520} y={560} text="LEVEL PAD" w={440} /><Chip s={s} t={cue("drainage", a)} x={960} y={560} text="DRAINAGE" w={440} />
    <Chip s={s} t={cue("sixty square feet", a)} x={1400} y={560} text="≈ 60 SQ FT" c="#ffcf3f" w={440} /></Layer></Cam>, [[0.3, "sfx_foley/kaching.wav", 0.22]]);
  img("that's why many stations aren't", I("G01.jpg"), "panL", { focus: [120, 0, 1.2] });
  img("there's also a daily chore", I("G05.jpg"), "punch");
  img("one growing spot for these", I("G06.jpg"), "panR");
  st("there the model can shift", (s, a, b) => <Cam keys={cam(a, b, 1.05)}><Board s={s} c1="#3a5a8a" c2="#0e1e30" /><Layer>
    <rect x={958} y={160} width={6} height={760} fill="#fff" opacity={0.5} />
    <Big s={s} t={a + 0.1} x={480} y={330} text="PER WASH" size={100} c="#cfc8b8" /><g transform={`translate(480,640) scale(${pop(s, a + 0.2)})`}><Coin r={110} /></g>
    <Big s={s} t={cue("charge the building", a)} x={1440} y={330} text="THE BUILDING PAYS" size={86} c="#5fd38a" /><g transform={`translate(1440,720) scale(${0.9 * pop(s, cue("charge the building", a))})`}><rect x={-160} y={-300} width={320} height={300} fill="#c8b088" stroke={INK} strokeWidth={8} />{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={-130 + (i % 3) * 90} y={-270 + Math.floor(i / 3) * 110} width={60} height={70} fill="#ffe08a" stroke={INK} strokeWidth={5} />)}</g></Layer></Cam>);

  // ===================== MACHINE 8 · WATER =====================
  title("and we reach the final one", 8, "WATER VENDING", <Kiosk c="#7fc8ff" />, "#1f6aa5", "#0a2440");
  img("a machine selling something", I("H01.jpg"), "push", { fx: "glow" });
  clip("purified water vending machines are", "mixto/real1.mp4", 4, 300);
  img("in the u.s. southwest", I("H05.jpg"), "panR", { focus: [0, 0, 1.1] });
  st("arizona texas and california", (s, a, b) => <Cam keys={cam(a, b, 1.06)}><Board s={s} c1="#c87a3a" c2="#4a2a0a" /><Layer>
    {["ARIZONA", "TEXAS", "CALIFORNIA"].map((t, i) => <Chip key={t} s={s} t={cue(t.toLowerCase(), a)} x={420 + i * 540} y={460} text={t} c="#ffcf3f" w={480} />)}
    <Chip s={s} t={cue("prefer not to drink", a)} x={960} y={700} text="MANY SKIP THE TAP WATER" c="#bfe9ff" w={860} /></Layer></Cam>);
  img("the math explains why", I("H03.jpg"), "panL");
  st("vended purified water typically", (s, a, b) => <Cam keys={cam(a, b, 1.05)}><Board s={s} c1="#1e5a7a" c2="#0a1e2a" /><Layer>
    <rect x={958} y={160} width={6} height={760} fill="#fff" opacity={0.5} />
    <g transform={`translate(480,700) scale(${1.4 * pop(s, a + 0.1)})`}><Jug /></g><Chip s={s} t={a + 0.3} x={480} y={330} text="$0.25–$0.50 / GAL" c="#5fd38a" w={640} />
    <g transform={`translate(1440,700) scale(${pop(s, cue("comparable bottled water", a))})`}>{[-80, 0, 80].map((x) => <rect key={x} x={x - 30} y={-200} width={60} height={200} rx={20} fill="#9fd4ff" stroke={INK} strokeWidth={6} />)}</g><Chip s={s} t={cue("comparable bottled water", a)} x={1440} y={330} text="$1–$2+ / GAL BOTTLED" c="#e8a03a" w={700} /></Layer></Cam>,
    [[0.3, "sfx_foley/soda_pour.wav", 0.25]]);
  photo("meanwhile producing that gallon", I("R17.png"), "pull", [0, -80, 1.25]);
  img("now for the less glamorous", I("H04.jpg"), "reveal");
  st("many systems reject four", (s, a, b) => <Cam keys={cam(a, b, 1.04, 1.1)}><Board s={s} c1="#6a3a3a" c2="#2a0e0e" /><Layer>
    {[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${260 + i * 200},${FY - 60}) scale(${1.1 * pop(s, a + 0.2 + i * 0.15)})`} opacity={0.6}><Jug /></g>)}
    <path d="M1250,560 L1420,560" stroke="#fff" strokeWidth={12} /><path d="M1420,520 L1480,560 L1420,600Z" fill="#fff" />
    <g transform={`translate(1640,${FY - 60}) scale(${1.4 * pop(s, a + 1.2)})`}><Jug /></g><Big s={s} t={a + 0.3} x={700} y={300} text="4–5 GAL WASTED" size={100} c="#e8a03a" /><Big s={s} t={a + 1.2} x={1640} y={300} text="1 GAL" size={100} c="#5fd38a" /></Layer></Cam>,
    [[0.2, "sfx_foley/soda_pour.wav", 0.25]]);
  img("tighter rules in drought-prone", I("H05.jpg"), "tiltDown", { fx: "dust", focus: [-120, 0, 1.25] });
  img("plus since it's drinking water", I("H06.jpg"), "arc");
  st("a neglected water machine", (s, a, b) => <Cam keys={cam(a, b, 1.1, 1.0)}><Board s={s} c1="#7a2a2a" c2="#2a0a0a" /><Layer>
    <g transform={`translate(560,600) scale(${1.6 * pop(s, a + 0.1)})`}><path d="M0,-150 L150,120 L-150,120Z" fill="#ffcf3f" stroke={INK} strokeWidth={10} strokeLinejoin="round" /><rect x={-12} y={-70} width={24} height={110} rx={10} fill={INK} /><circle cy={80} r={16} fill={INK} /></g>
    <Big s={s} t={a + 0.3} x={1320} y={430} text="LOSES CUSTOMERS" size={80} c="#cfc8b8" /><Big s={s} t={cue("make someone sick", a)} x={1320} y={600} text="CAN MAKE SOMEONE SICK" size={80} c="#ff7a6a" /></Layer></Cam>,
    [[0.1, "sfx/error.wav", 0.22]]);
  st("machine prices vary widely", (s, a, b) => <Cam keys={cam(a, b, 1.06)}><Board s={s} c1="#3a4a6a" c2="#121a2a" /><Layer>
    <g transform={`translate(420,${FY - 40}) scale(${1.1 * pop(s, a + 0.1)})`}><Kiosk s={s} c="#7fc8ff" /></g><g transform={`translate(1500,${FY - 40}) scale(${1.8 * pop(s, a + 0.6)})`}><Kiosk s={s} c="#3d8ad6" /></g>
    <Big s={s} t={cue("three thousand", a)} x={960} y={300} text="$3,000 – $20,000" size={120} /><Chip s={s} t={cue("before water hookups", a)} x={960} y={520} text="+ HOOKUPS + PERMITS + SITE DEALS" c="#ffcf3f" w={1000} /></Layer></Cam>,
    [[1.0, "sfx_foley/kaching.wav", 0.22]]);
  photo("and competition isn't just another", I("R16.jpg"), "push");
  st("some operators post water quality", (s, a, b) => <Cam keys={cam(a, b, 1.05, 1.12)}><Board s={s} c1="#1f6aa5" c2="#0a2440" /><Layer>
    <g transform={`translate(960,560) scale(${pop(s, a + 0.1)})`}><rect x={-360} y={-300} width={720} height={600} rx={20} fill="#fff6dc" stroke={INK} strokeWidth={10} />
      <g transform="translate(-200,-120) scale(0.8)"><Drop /></g><g transform="translate(0,-120)"><path d="M-60,0 L-15,45 L70,-50" stroke="#3a9a4a" strokeWidth={26} fill="none" strokeLinecap="round" /></g>
      <g transform="translate(200,-120)"><rect x={-70} y={-70} width={140} height={140} rx={12} fill="#fff" stroke={INK} strokeWidth={7} /><rect x={-70} y={-70} width={140} height={36} fill="#e8344a" stroke={INK} strokeWidth={7} /></g>
      {[0, 1, 2].map((i) => <rect key={i} x={-280} y={60 + i * 60} width={i === 2 ? 340 : 560} height={26} rx={10} fill="#d9cfb8" />)}</g>
    <Big s={s} t={cue("water quality test results", a)} x={960} y={160} text="TEST RESULTS + FILTER DATE" size={70} c="#fff" /></Layer></Cam>, [[0.1, "sfx_foley/paper_slap.wav", 0.3]]);
  img("i think that's a smart move", I("H01.jpg"), "drift", { focus: [60, -40, 1.3] });

  // ===================== COMPARISON =====================
  img("before wrapping up", I("Q01.jpg"), "panR");
  st("if you group them by inventory", (s, a, b) => <Cam keys={cam(a, b, 1.04, 1.08)}><Board s={s} c1="#3a5a3a" c2="#0e200e" /><Layer>
    <Big s={s} t={a + 0.1} x={960} y={190} text="BY INVENTORY" size={110} c="#fff" />
    {[(globalThis as any).__ES ? <BoxMachine s={s} /> : <PennyMachine s={s} />, <Chair />, <Lockers />].map((ic, i) => <g key={i}><g transform={`translate(${300 + i * 300},${FY - 60}) scale(${0.85 * pop(s, cue("barely have any", a) + i * 0.3)})`}>{ic}</g></g>)}
    {s > cue("barely have any", a) && <g transform="translate(600,420)"><Label text="ALMOST NONE" c="#5fd38a" size={56} /></g>}
    <g transform={`translate(1380,${FY - 60}) scale(${0.85 * pop(s, cue("a claw machine needs", a))})`}><ClawM s={s} /></g><g transform={`translate(1680,${FY - 60}) scale(${0.85 * pop(s, cue("a water machine needs", a))})`}><Kiosk c="#7fc8ff" /></g>
    {s > cue("a claw machine needs", a) && <g transform="translate(1530,420)"><Label text="CONSTANT RESTOCK" c="#e8a03a" size={56} /></g>}</Layer></Cam>);
  st("if you group them by upfront", (s, a, b) => <Cam keys={cam(a, b, 1.05)}><Board s={s} c1="#5a4a2a" c2="#201a0a" /><Layer>
    <Big s={s} t={a + 0.1} x={960} y={190} text="BY UPFRONT COST" size={110} c="#fff" />
    <line x1={200} y1={620} x2={1720} y2={620} stroke="#fff" strokeWidth={12} strokeLinecap="round" />
    <g transform={`translate(420,580) scale(${0.7 * pop(s, cue("a kiddie ride", a))})`}><Rocket /></g><g transform={`translate(640,600) scale(${0.6 * pop(s, cue("massage chair", a))})`}><Chair /></g>
    {s > cue("the hundreds", a) && <g transform="translate(520,760)"><Label text="$100s – $1,000s" c="#5fd38a" size={56} /></g>}
    <g transform={`translate(1300,600) scale(${0.6 * pop(s, cue("a dog wash", a))})`}><DogTub /></g><g transform={`translate(1560,600) scale(${0.7 * pop(s, cue("water kiosk", a))})`}><Kiosk c="#7fc8ff" /></g>
    {s > cue("tens of thousands", a) && <g transform="translate(1430,760)"><Label text="$10,000s+" c="#e8a03a" size={56} /></g>}</Layer></Cam>);
  img("and if you group them by risk", I("Q02.jpg"), "diag");
  st("if a locker malfunctions", (s, a, b) => <Cam keys={cam(a, b, 1.04, 1.1)}><Board s={s} c1="#6a2a3a" c2="#2a0a12" /><Layer>
    {[["LOCKER FAILS → BELONGINGS AT RISK", "if a locker malfunctions", "#ffcf3f"], ["WATER FAILS → SOMEONE GETS SICK", "if a water machine fails", "#ff7a6a"], ["RIDE STOPS → A KID MISSES A TURN", "if a kiddie ride stops", "#bfe9ff"]].map(([t, p, c], i) =>
      <Chip key={t} s={s} t={cue(p, a)} x={960} y={300 + i * 200} text={t} c={c} w={1300} />)}
    <Big s={s} t={cue("those aren't equal", a)} x={960} y={960} text="NOT EQUAL RISKS" size={90} c="#fff" /></Layer></Cam>,
    [[0.1, "sfx_foley/stamp.wav", 0.2]]);

  // ===================== WRAP-UP =====================
  img("when you step back", I("Z01.jpg"), "reveal");
  st("every single one depends on location", (s, a, b) => <Cam keys={cam(a, b, 1.1, 1.0)}><Board s={s} c1="#c8463a" c2="#4a1414" /><Layer>
    <Big s={s} t={a + 0.1} x={960} y={300} text="LOCATION" size={190} />
    {["MALL HALLWAY", "BAR PATIO", "BEACH", "PARK", "GAS STATION"].map((t, i) => <Chip key={t} s={s} t={cue(["the mall hallway", "the bar patio", "the beach", "the park", "the gas station"][i], a)} x={260 + i * 350} y={620 + (i % 2) * 150} text={t} w={340} />)}</Layer></Cam>,
    [[0.15, "sfx/boom.wav", 0.22]]);
  st("a machine can cost five hundred", (s, a, b) => <Cam keys={cam(a, b, 1.05)}><Board s={s} c1="#3a3a5a" c2="#14142a" /><Layer>
    <g transform={`translate(560,${FY - 60}) scale(${0.9 * pop(s, a + 0.1)})`}><Rocket /></g><Chip s={s} t={a + 0.2} x={560} y={330} text="$500" c="#ffcf3f" w={300} />
    <g transform={`translate(1360,${FY - 60}) scale(${0.9 * pop(s, cue("sixty thousand", a))})`}><DogTub /></g><Chip s={s} t={cue("sixty thousand", a)} x={1360} y={330} text="$60,000" c="#ffcf3f" w={360} />
    <Big s={s} t={cue("without the right spot", a)} x={960} y={560} text="WRONG SPOT = SAME VALUE" size={80} c="#fff" /></Layer></Cam>);
  st("they also share that hidden work", (s, a, b) => <Cam keys={cam(a, b, 1.04, 1.1)}><Board s={s} c1="#2a4a6a" c2="#0e1a2a" /><Layer>
    <DActor x={300} R={140} poses={[[0, "idle"], [a + 0.5, "shrug"]]} exprs={[[0, "focused"]]} id="p2d2" />
    {["COLLECTING CASH", "RESTOCKING", "CLEANING", "REPAIRING", "NEGOTIATING", "STATE RULES"].map((t, i) => <Chip key={t} s={s} t={cue(["collecting cash", "restocking", "cleaning", "repairing", "negotiating with property", "following state rules"][i], a)} x={i % 2 ? 1500 : 980} y={260 + Math.floor(i / 2) * 200} text={t} w={480} />)}</Layer></Cam>,
    [[0.3, "sfx_foley/coin_drop.wav", 0.18], [1.5, "sfx_foley/clunk.wav", 0.18]]);
  img("so behind almost every", I("Z02.jpg"), "push", { fx: "glow" });
  img("now tell me in the comments", I("Z03.jpg"), "punch");
  F.push([cue("tell me in the comments"), "sfx_foley/click.wav", 0.3]);
  return { L, F };
};

const memo: { v?: ReturnType<typeof build> } = {};
const getB = () => (memo.v ??= build());
export const P2: React.FC<{ es?: boolean }> = ({ es }) => { const f = useCurrentFrame(); const s = es ? WARP2.WES(f / FPS) : f / FPS;
  (globalThis as any).__RIG = "flat"; (globalThis as any).__UBWARP = undefined; setES(!!es);
  React.useLayoutEffect(() => { if (es) translateDom(); }, [f, es]);
  const SH = getB().L;
  let i = 0; for (let k = 0; k < SH.length; k++) if (SH[k].a <= s) i = k;
  const sh = SH[i], b = (SH[i + 1]?.a ?? P2_DUR);
  const kk = Math.min(1, (s - sh.a) / 0.18);
  const style: React.CSSProperties = sh.tr === "whip" && kk < 1 ? { transform: `translateX(${(1 - kk) * 240}px)`, filter: `blur(${(1 - kk) * 14}px)` } : {};
  return <AbsoluteFill style={{ background: "#000" }}>
    <AbsoluteFill style={style}>{sh.el(s, b)}</AbsoluteFill>
    {sh.tr === "flash" && kk < 1 && <AbsoluteFill style={{ background: "#fff", opacity: (1 - kk) * 0.6 }} />}
  </AbsoluteFill>; };
export const P2Audio: React.FC<{ es?: boolean }> = ({ es }) => { const F = getB().F;
  return <AbsoluteFill><Audio src={staticFile(es ? "mixto/es/vo_es_p2.wav" : "mixto/p2/vo_en.wav")} />
    {F.map(([t, f, v], k) => <Sequence key={k} from={Math.max(0, Math.round((es ? WARP2.EES(t) : t) * FPS))}><Audio src={staticFile(f)} volume={v} /></Sequence>)}</AbsoluteFill>; };
export const P2ES: React.FC = () => <P2 es />;
export const P2ESAudio: React.FC = () => <P2Audio es />;
export const P2ES_DUR = WARP2.dur;
void [interpolate, clamp, eio, pr, Clock, ClockLbl, Phone, Card, CoinBurst, S];
