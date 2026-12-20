// Part 2 (EN) shots — food block: permits, #11 cotton candy … #19 edible ink printer. Times are seconds of vo2.wav.
import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { clamp, eio, eout, S, Cam } from "../../styles/stickstory/core";
import { useT, Skyline, Stars } from "../../styles/stickstory/stickmanKit";
import { Actor, GUEST, Photo } from "../cines/sets";
import { DAVID, TABLE_Y, DG, WorkSet, Table, Board, Spot, MachineCard, Price, Cross, Check, Pop, Label, Shirt, Mug, Phone, Box, Coin, Smoke, Steam, Clock, Calendar,
  Jar, Sparkle, walkX, bob, mimg, T, Title, Hand, Stamp, Glow, pop, pr, INK, Layer, rnd } from "./kit";

const useS = useT;
const DY = TABLE_Y + 40 - 1.85 * 118;
const D = (p: { x: number; poses: [number, string][]; exprs: [number, any][]; id: string; flip?: boolean; y?: number; R?: number; sweat?: boolean }) =>
  <Actor x={p.x} y={p.y ?? DY} R={p.R ?? 118} L={DAVID} poses={p.poses} exprs={p.exprs} rim="#ffe08a" id={p.id} flip={p.flip} sweat={p.sweat} />;

// ---------- food props ----------
const Floss: React.FC<{ r: number; s: number }> = ({ r, s }) => <g>{Array.from({ length: 9 }, (_, i) => <circle key={i} cx={Math.cos(i * 0.7 + s) * r * 0.45} cy={-r * 0.3 + Math.sin(i * 1.3) * r * 0.3} r={r * 0.42} fill={i % 3 ? "#ffb3d1" : "#bfe2ff"} opacity={0.92} />)}</g>;
const CottonMachine: React.FC<{ s: number; g?: number }> = ({ s, g = 0.6 }) => <g>
  <rect x={-150} y={-120} width={300} height={120} rx={14} fill="#ff9ab4" stroke={INK} strokeWidth={8} /><T x={0} y={-48} size={34} c="#fff">COTTON CANDY</T>
  <path d="M-230,-120 Q-230,-260 0,-260 Q230,-260 230,-120Z" fill="#f4f6f8" stroke={INK} strokeWidth={8} opacity={0.95} />
  <g transform={`translate(0,-170) rotate(${s * 720})`}><rect x={-30} y={-10} width={60} height={20} rx={6} fill="#c9ced6" stroke={INK} strokeWidth={5} /></g>
  {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M0,-170 Q${Math.cos(i * 0.63 + s * 5) * 120},${-200 + Math.sin(i) * 20} ${Math.cos(i * 0.63 + s * 5) * 200},-180`} stroke="#ffb3d1" strokeWidth={3} fill="none" opacity={0.8} />)}
  <g transform="translate(0,-210)"><Floss r={70 + 90 * g} s={s * 0.3} /></g>
  <path d="M-230,-120 Q-230,-330 0,-330 Q230,-330 230,-120" fill="none" stroke="#bfe8ff" strokeWidth={6} opacity={0.6} /></g>;
const Cone: React.FC<{ kind?: "floss" | "ice" | "bubble"; c?: string }> = ({ kind = "floss", c = "#ff7a9a" }) => <g>
  {kind === "floss" && <><line x1={0} y1={0} x2={0} y2={130} stroke="#e9dcc0" strokeWidth={12} strokeLinecap="round" /><Floss r={80} s={0} /></>}
  {kind === "ice" && <><path d="M-60,0 L60,0 L45,120 L-45,120Z" fill="#fff" stroke={INK} strokeWidth={6} /><path d="M-70,0 Q-70,-90 0,-95 Q70,-90 70,0Z" fill={c} stroke={INK} strokeWidth={6} />{Array.from({ length: 12 }, (_, i) => <circle key={i} cx={-50 + (i % 6) * 20} cy={-20 - Math.floor(i / 6) * 30} r={6} fill="#fff" opacity={0.6} />)}</>}
  {kind === "bubble" && <><path d="M-70,-40 L70,-40 L0,130Z" fill="#f0c070" stroke={INK} strokeWidth={6} />{Array.from({ length: 8 }, (_, i) => <circle key={i} cx={-45 + (i % 4) * 30} cy={-30 + Math.floor(i / 4) * 34} r={15} fill="#ffd98a" stroke={INK} strokeWidth={4} />)}
    <circle cx={-20} cy={-70} r={40} fill="#fff6dc" stroke={INK} strokeWidth={6} /><circle cx={25} cy={-80} r={34} fill="#ff9ab4" stroke={INK} strokeWidth={6} /><circle cx={0} cy={-115} r={18} fill="#e8344a" stroke={INK} strokeWidth={5} /></>}</g>;
const PopcornMachine: React.FC<{ s: number }> = ({ s }) => <g>
  <rect x={-170} y={-420} width={340} height={70} fill="#e8344a" stroke={INK} strokeWidth={8} /><T x={0} y={-372} size={40} c="#ffcf3f">POPCORN</T>
  <rect x={-160} y={-350} width={320} height={350} fill="rgba(220,240,255,0.35)" stroke={INK} strokeWidth={8} />
  <path d="M-60,-300 L60,-300 L45,-230 L-45,-230Z" fill="#c9ced6" stroke={INK} strokeWidth={6} transform={`rotate(${Math.sin(s * 2) * 8} 0 -300)`} />
  {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={-140 + (i % 10) * 31} cy={-20 - Math.floor(i / 10) * 26} r={16} fill="#fff6c8" stroke={INK} strokeWidth={3} />)}
  {Array.from({ length: 6 }, (_, i) => { const p = (s * 1.3 + i / 6) % 1; return <circle key={i} cx={(i - 2.5) * 30 + Math.sin(i * 3) * 40 * p} cy={-230 + p * p * 160 - Math.sin(p * Math.PI) * 60} r={13} fill="#fff6c8" stroke={INK} strokeWidth={3} />; })}
  <rect x={-170} y={-10} width={340} height={20} fill="#c9ced6" stroke={INK} strokeWidth={6} /></g>;
const DonutFryer: React.FC<{ s: number }> = ({ s }) => <g>
  <rect x={-330} y={-110} width={660} height={110} rx={12} fill="#c9ced6" stroke={INK} strokeWidth={8} /><rect x={-300} y={-140} width={600} height={40} rx={8} fill="#e0a93a" stroke={INK} strokeWidth={6} />
  {Array.from({ length: 6 }, (_, i) => { const p = (s * 0.18 + i / 6) % 1; const x = -290 + p * 580; const flip = p > 0.5; return <g key={i} transform={`translate(${x},-128) scale(1,${0.45})`}>
    <circle r={34} fill={flip ? "#c97a2a" : "#e9b46a"} stroke={INK} strokeWidth={6} /><circle r={12} fill="#e0a93a" stroke={INK} strokeWidth={5} /></g>; })}
  <rect x={-360} y={-260} width={120} height={150} rx={14} fill="#f4f6f8" stroke={INK} strokeWidth={7} /><path d="M-300,-110 L-300,-140" stroke={INK} strokeWidth={8} />
  {Array.from({ length: 4 }, (_, i) => { const p = (s * 0.7 + i / 4) % 1; return <circle key={i} cx={-200 + i * 140} cy={-150 - p * 40} r={6} fill="#fff" opacity={1 - p} />; })}</g>;
const CrepePlate: React.FC<{ s: number; p?: number; fill?: boolean }> = ({ s, p = 1, fill }) => <g>
  <ellipse cx={0} cy={-40} rx={300} ry={70} fill="#2a2a32" stroke={INK} strokeWidth={8} /><rect x={-300} y={-40} width={600} height={40} fill="#2a2a32" stroke={INK} strokeWidth={8} />
  <ellipse cx={0} cy={-50} rx={270 * p} ry={60 * p} fill="#f4d08a" stroke="#c99a5a" strokeWidth={4} />{fill && <ellipse cx={0} cy={-52} rx={150} ry={32} fill="#7a4a2a" />}
  {p < 1 && <g transform={`translate(0,-60) rotate(${s * 300 % 360} 0 0) translate(${270 * p - 20},0)`}><rect x={-6} y={-60} width={12} height={60} fill="#d9b382" stroke={INK} strokeWidth={4} /><rect x={-60} y={-8} width={120} height={14} rx={4} fill="#d9b382" stroke={INK} strokeWidth={4} /></g>}</g>;
const Dehydrator: React.FC<{ s: number }> = ({ s }) => <g>
  <rect x={-180} y={-90} width={360} height={90} rx={14} fill="#c9ced6" stroke={INK} strokeWidth={8} /><circle cx={100} cy={-45} r={20} fill="#2a2a32" stroke={INK} strokeWidth={5} />
  {Array.from({ length: 5 }, (_, i) => <g key={i}><rect x={-170} y={-150 - i * 60} width={340} height={60} fill="rgba(230,245,255,0.5)" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 5 }, (_, k) => <ellipse key={k} cx={-130 + k * 65} cy={-120 - i * 60} rx={26} ry={10} fill={["#ff9a3d", "#5fd38a", "#e8344a", "#ffcf3f", "#ff7a9a"][(i + k) % 5]} stroke={INK} strokeWidth={3} />)}</g>)}
  <rect x={-180} y={-470} width={360} height={30} rx={10} fill="#2a2a32" stroke={INK} strokeWidth={7} />
  {Array.from({ length: 5 }, (_, i) => { const p = (s * 0.6 + i / 5) % 1; return <path key={i} d={`M${-120 + i * 60},${-100 - p * 340} q12,-20 0,-40`} stroke="#ff9a3d" strokeWidth={5} fill="none" opacity={(1 - p) * 0.8} />; })}</g>;
const Sealer: React.FC<{ press?: number }> = ({ press = 0 }) => <g>
  <rect x={-220} y={-70} width={440} height={70} rx={12} fill="#7fc8d6" stroke={INK} strokeWidth={8} /><rect x={-200} y={-80} width={400} height={14} fill="#c9844a" stroke={INK} strokeWidth={4} />
  <g transform={`rotate(${-22 + press * 22} 200 -75)`}><rect x={-220} y={-110} width={440} height={36} rx={10} fill="#7fc8d6" stroke={INK} strokeWidth={8} /><circle cx={-240} cy={-92} r={26} fill="#2a2a32" stroke={INK} strokeWidth={6} /></g></g>;
const Bag: React.FC<{ seal?: boolean; vac?: number; c?: string }> = ({ seal, vac = 0, c = "#c97a2a" }) => <g>
  <path d={`M-80,-120 L80,-120 L${80 - vac * 14},110 L${-80 + vac * 14},110Z`} fill="rgba(230,245,255,0.6)" stroke={INK} strokeWidth={6} />
  {Array.from({ length: 8 }, (_, i) => <circle key={i} cx={-40 + (i % 4) * 27} cy={50 - Math.floor(i / 4) * 30 + vac * 10} r={14} fill={c} stroke={INK} strokeWidth={3} />)}
  {seal && <rect x={-82} y={-122} width={164} height={14} fill="#e8344a" stroke={INK} strokeWidth={3} />}</g>;
const Cake: React.FC<{ photo?: boolean }> = ({ photo }) => <g><rect x={-140} y={-80} width={280} height={110} rx={14} fill="#ffe0ec" stroke={INK} strokeWidth={7} /><ellipse cx={0} cy={-80} rx={140} ry={34} fill="#fff6fa" stroke={INK} strokeWidth={7} />
  {photo && <g><ellipse cx={0} cy={-80} rx={90} ry={20} fill="#7fc8ff" stroke={INK} strokeWidth={4} /><circle cx={-10} cy={-84} r={9} fill="#fbfaf6" stroke={INK} strokeWidth={3} /><path d="M-30,-70 Q-10,-80 10,-70" stroke={INK} strokeWidth={3} fill="none" /></g>}
  {Array.from({ length: 7 }, (_, i) => <circle key={i} cx={-120 + i * 40} cy={-30} r={9} fill={["#ff7a9a", "#7fc8ff", "#ffcf3f"][i % 3]} />)}</g>;
const EdiblePrinter: React.FC<{ out?: number }> = ({ out = 0 }) => <g>
  {out > 0 && <g transform={`translate(0,${-30 + out * 60})`}><rect x={-110} y={-20} width={220} height={40 + out * 150} fill="#fff6fa" stroke={INK} strokeWidth={5} />{out > 0.5 && <circle cx={0} cy={40 + out * 70} r={50 * Math.min(1, (out - 0.5) * 2)} fill="#7fc8ff" stroke={INK} strokeWidth={4} />}</g>}
  <rect x={-190} y={-200} width={380} height={170} rx={18} fill="#f4f6f8" stroke={INK} strokeWidth={8} /><rect x={-150} y={-60} width={300} height={16} rx={6} fill="#2a2440" />
  <rect x={-140} y={-250} width={280} height={60} fill="#fff6fa" stroke={INK} strokeWidth={6} /><circle cx={140} cy={-150} r={14} fill="#ff7a9a" stroke={INK} strokeWidth={4} /><T x={-60} y={-130} size={28} c="#ff7a9a">FOOD INK</T></g>;
const Apple: React.FC<{ sc?: number; dry?: boolean }> = ({ sc = 1, dry }) => <g transform={`scale(${sc})`}><circle r={40} fill={dry ? "#d99a5a" : "#e8344a"} stroke={INK} strokeWidth={6} /><path d="M0,-40 q4,-16 14,-22" stroke={INK} strokeWidth={5} fill="none" /><ellipse cx={14} cy={-52} rx={12} ry={6} fill="#5fd38a" stroke={INK} strokeWidth={3} /></g>;
const Sun = ({ s }: { s: number }) => <g><g transform={`rotate(${s * 30})`}>{Array.from({ length: 10 }, (_, i) => <rect key={i} x={-8} y={-110} width={16} height={36} rx={6} fill="#ffcf3f" stroke={INK} strokeWidth={4} transform={`rotate(${i * 36})`} />)}</g><circle r={66} fill="#ffcf3f" stroke={INK} strokeWidth={7} /></g>;
const Rain = ({ s }: { s: number }) => <g>{Array.from({ length: 8 }, (_, i) => { const p = (s * 1.4 + i / 8) % 1; return <line key={i} x1={-70 + i * 20} y1={20 + p * 120} x2={-78 + i * 20} y2={40 + p * 120} stroke="#7fc8ff" strokeWidth={6} strokeLinecap="round" />; })}
  <path d="M-110,20 Q-120,-40 -60,-40 Q-40,-90 20,-70 Q80,-90 100,-30 Q140,-20 120,20Z" fill="#9aa6b8" stroke={INK} strokeWidth={7} /></g>;
const Bars = ({ s, t, x, y, vals, c }: { s: number; t: number; x: number; y: number; vals: number[]; c: string }) => <g transform={`translate(${x},${y})`}>{vals.map((v, i) => { const h = 200 * v * pr(s, t + i * 0.1, 0.4); return <rect key={i} x={i * 60} y={-h} width={44} height={h} rx={8} fill={c} stroke={INK} strokeWidth={5} />; })}</g>;
const Vintage: React.FC<{ s: number }> = ({ s }) => <Layer><rect width={1920} height={1080} fill="#d9c4a0" /><rect width={1920} height={1080} fill="#7a5a3a" opacity={0.22} />
  {Array.from({ length: 50 }, (_, i) => <circle key={i} cx={rnd(i) * 1920} cy={(rnd(i + 3) * 1080 + s * 30 * rnd(i + 8)) % 1080} r={1.5 + rnd(i + 1) * 3} fill="#5a3a1a" opacity={0.22} />)}
  <rect x={40} y={40} width={1840} height={1000} fill="none" stroke="#5a3a1a" strokeWidth={6} opacity={0.4} /></Layer>;

// ===================== FOOD intro + permits =====================
export const F1: React.FC = () => { const s = useS(); const out = pr(s, 3.2, 0.8, eio);
  return <Cam keys={[{ t: 0, x: 960, y: 560, z: 1.02 }, { t: 10.2, x: 960, y: 560, z: 1.08 }]}>
    <WorkSet s={s} pal="coral" />
    <Layer>{D({ x: 1600, poses: [[0, "idle"], [3.2, "point"], [8.9, "shrug"]], exprs: [[0, "happy"], [8.9, "laugh"]], id: "f1d", flip: true })}</Layer><Table />
    <Layer><g transform={`translate(${-out * 900},0)`}><g transform={`translate(420,${TABLE_Y - 110})`}><Mug art="#ffcf3f" /></g><g transform={`translate(760,${TABLE_Y - 120}) scale(0.8)`}><Shirt logo={<circle cy={-10} r={40} fill="#3d8ad6" stroke={INK} strokeWidth={5} />} /></g></g>
      <Pop s={s} t={5.0} x={420} y={TABLE_Y - 130}><Cone kind="floss" /></Pop><Pop s={s} t={5.6} x={760} y={TABLE_Y - 120}><Cone kind="ice" c="#7fc8ff" /></Pop><Pop s={s} t={6.2} x={1100} y={TABLE_Y - 110}><Cone kind="bubble" /></Pop>
      <Title x={760} y={260} size={150} s={s} t={9.2} color="#ffcf3f">FOOD</Title></Layer></Cam>; };

export const F2: React.FC = () => { const s = useS();
  return <AbsoluteFill><Board s={s} c1="#3d8ad6" c2="#14306a" />
    <Layer><Pop s={s} t={10.8} x={960} y={150}><Label text="A NEW FACTOR: PERMITS" size={60} c="#ffcf3f" /></Pop>
      <Pop s={s} t={16.2} x={480} y={420}><g><path d="M-140,0 L0,-120 L140,0 L140,140 L-140,140Z" fill="#fff6dc" stroke={INK} strokeWidth={9} strokeLinejoin="round" /><rect x={-30} y={60} width={60} height={80} fill="#b9773f" stroke={INK} strokeWidth={6} /></g><g transform="translate(0,210)"><Label text="COTTAGE FOOD LAWS" size={40} c="#fff" /></g></Pop>
      {[["BAKED GOODS", 23.4], ["CANDY", 24.4], ["JAMS", 25.4]].map(([l, t], i) => <g key={i}><Pop s={s} t={t as number} x={1080} y={330 + i * 100}><Label text={l as string} size={40} c="#5fd38a" /></Pop><Check s={s} t={(t as number) + 0.2} x={1330} y={330 + i * 100} r={36} /></g>)}
      <Pop s={s} t={22.0} x={1580} y={430}><g><rect x={-70} y={-110} width={140} height={220} rx={16} fill="#e9eef3" stroke={INK} strokeWidth={8} /><line x1={-70} y1={-30} x2={70} y2={-30} stroke={INK} strokeWidth={6} /></g><g transform="translate(0,170)"><Label text="REFRIGERATED" size={32} c="#fff" /></g></Pop><Cross s={s} t={22.6} x={1650} y={330} r={44} />
      <Pop s={s} t={27.4} x={960} y={850}><Label text="RULES · SALES LIMITS · LABELS" size={50} c="#fff" /></Pop><Pop s={s} t={30.4} x={960} y={970}><Label text="VARY BY STATE" size={50} c="#ff7a9a" /></Pop></Layer></AbsoluteFill>; };

// ===================== #11 COTTON CANDY =====================
export const CC1: React.FC = () => { const s = useS(); const g = pr(s, 52, 6);
  return <Cam keys={[{ t: 34.9, x: 960, y: 560, z: 1.0 }, { t: 58.9, x: 960, y: 560, z: 1.06 }]}>
    <WorkSet s={s} pal="violet" />
    <Layer>{D({ x: 1620, poses: [[34.9, "idle"], [40.8, "shrug"], [54.2, "leanIn"]], exprs: [[34.9, "happy"], [40.8, "laugh"], [54.2, "focused"]], id: "cc1d", flip: true })}</Layer><Table />
    <Layer><g transform={`translate(780,${TABLE_Y + 6})`}><CottonMachine s={s} g={g} /></g><MachineCard s={s} t={35.0} n={11} name="COTTON CANDY MACHINE" c="#ff9ab4" />
      <Pop s={s} t={40.9} x={320} y={430}><g><path d="M-50,-60 Q-70,40 -40,70 Q-20,80 -10,40 Q0,20 10,40 Q20,80 40,70 Q70,40 50,-60 Q0,-80 -50,-60Z" fill="#fff" stroke={INK} strokeWidth={8} /></g><g transform="translate(0,130)"><Label text="CO-INVENTED BY A DENTIST" size={32} c="#ffcf3f" /></g></Pop>
      <Pop s={s} t={43.4} x={320} y={720}><Label text="1897 · NASHVILLE" size={42} c="#fff" /></Pop>
      <Pop s={s} t={45.6} x={1300} y={330}><Label text="WILLIAM MORRISON" size={34} c="#fff" /></Pop><Pop s={s} t={47.6} x={1300} y={430}><Label text="JOHN C. WHARTON" size={34} c="#fff" /></Pop>
      <Pop s={s} t={50.6} x={780} y={300}><Label text="SPUN THROUGH TINY HOLES" size={36} c="#7fc8ff" /></Pop></Layer></Cam>; };

export const CC2: React.FC = () => { const s = useS(); const n = Math.floor(interpolate(s, [69.6, 72.6], [0, 68000], clamp));
  return <Cam keys={[{ t: 58.9, x: 960, y: 540, z: 1.0 }, { t: 73.3, x: 960, y: 540, z: 1.05 }]}>
    <Vintage s={s} />
    <Layer><Pop s={s} t={59.0} x={960} y={160}><rect x={-560} y={-70} width={1120} height={140} rx={10} fill="#5a3a1a" stroke={INK} strokeWidth={8} /><T x={0} y={22} size={58} c="#e9dcc0">1904 · ST. LOUIS WORLD'S FAIR</T></Pop>
      <Pop s={s} t={62.6} x={560} y={540}><g><rect x={-150} y={-120} width={300} height={220} rx={12} fill="#c48850" stroke={INK} strokeWidth={8} /><T x={0} y={-40} size={44} c="#fff6dc" f={S.hand}>Fairy Floss</T><g transform="translate(0,60) scale(0.7)"><Floss r={90} s={0} /></g></g></Pop>
      <Pop s={s} t={64.4} x={560} y={790}><Label text="25¢ A BOX" size={48} c="#ffcf3f" /></Pop><Pop s={s} t={65.8} x={1300} y={420}><Label text="≈ HALF THE ADMISSION" size={42} c="#e9dcc0" /></Pop>
      {s > 69.4 && <Pop s={s} t={69.6} x={1300} y={640}><rect x={-300} y={-90} width={600} height={180} rx={20} fill="#fff6dc" stroke={INK} strokeWidth={8} /><T x={0} y={30} size={90} c="#5a3a1a">~{n.toLocaleString("en-US")}</T></Pop>}
      <Hand x={1300} y={800} size={40} s={s} t={70.4} color="#5a3a1a">boxes, per the most widely cited records</Hand></Layer></Cam>; };

export const CC3: React.FC = () => { const s = useS();
  return <Cam keys={[{ t: 73.3, x: 960, y: 540, z: 1.0 }, { t: 91.6, x: 960, y: 540, z: 1.05 }]}>
    <WorkSet s={s} pal="coral" win={false} />
    <Photo src={mimg("cotton_cart.jpg")} x={430} y={520} w={480} h={560} s={s} t={73.5} contain rot={-2} />
    <Layer>{D({ x: 1660, poses: [[73.3, "point"], [82.6, "shrug"], [87.0, "holdLook"]], exprs: [[73.3, "happy"], [82.6, "smirk"], [87, "laugh"]], id: "cc3d", flip: true })}</Layer><Table />
    <Layer><Pop s={s} t={74.0} x={1000} y={170}><Label text="SAME PRINCIPLE TODAY" size={44} c="#fff" /></Pop>
      <Price s={s} t={76.2} x={1000} y={360} label="COMMERCIAL-STYLE" v="$100–$250" c="#ff9ab4" />
      <Pop s={s} t={80.4} x={1000} y={600}><Label text="A FEW CENTS OF SUGAR" size={40} c="#5fd38a" /></Pop>{[0, 1, 2].map((i) => <Pop key={i} s={s} t={80.8 + i * 0.2} x={900 + i * 100} y={TABLE_Y - 40}><Coin r={30} /></Pop>)}
      <Title x={1060} y={760} size={90} s={s} t={88.6} color="#ffcf3f">PEOPLE PAY FOR THE SHOW</Title></Layer></Cam>; };

// ===================== #12 SHAVED ICE =====================
export const SI1: React.FC = () => { const s = useS(); const fine = s > 110.9;
  return <Cam keys={[{ t: 91.6, x: 960, y: 540, z: 1.0 }, { t: 115.4, x: 960, y: 540, z: 1.04 }]}>
    <WorkSet s={s} pal="teal" />
    <Layer>{D({ x: 1660, poses: [[91.6, "idle"], [94.6, "point"], [104.8, "holdLook"]], exprs: [[91.6, "happy"], [104.8, "focused"]], id: "si1d", flip: true })}</Layer><Table />
    <Photo src={mimg("shaved1.jpg")} x={380} y={500} w={420} h={420} s={s} t={92.8} rot={-3} />
    <Photo src={mimg("shaved2.jpg")} x={800} y={520} w={320} h={420} s={s} t={93.6} contain rot={3} />
    <Layer><MachineCard s={s} t={91.7} n={12} name="SHAVED ICE MACHINE" c="#7fc8ff" />
      <Pop s={s} t={99.4} x={1240} y={330}><Label text="ICE + SYRUP + CUP < 50¢" size={40} c="#5fd38a" /></Pop>
      <Price s={s} t={105.0} x={1240} y={520} label="COUNTERTOP" v="$60–$150" c="#3d8ad6" />
      {s > 108.4 && <g><Pop s={s} t={108.6} x={1240} y={760}><Label text="TEXTURE = QUALITY" size={40} c="#ffcf3f" /></Pop>
        <g transform="translate(1240,900)">{Array.from({ length: 14 }, (_, i) => fine ? <circle key={i} cx={-140 + (i % 7) * 46} cy={-10 + Math.floor(i / 7) * 30} r={10} fill="#fff" stroke={INK} strokeWidth={2} /> : <rect key={i} x={-150 + (i % 7) * 46} y={-30 + Math.floor(i / 7) * 34} width={30} height={26} fill="#dff3ff" stroke={INK} strokeWidth={3} />)}</g></g>}</Layer></Cam>; };

export const SI2: React.FC = () => { const s = useS(); const party = s > 126.6;
  return <AbsoluteFill><Board s={s} c1={party ? "#e0a93a" : "#2f8f8a"} c2={party ? "#7a4a1a" : "#123b40"} />
    <Layer><Pop s={s} t={115.6} x={960} y={150}><Label text="THE PARTNER NOBODY CONTROLS: WEATHER" size={46} c="#fff" /></Pop>
      {!party ? <g><Pop s={s} t={119.3} x={500} y={420}><Sun s={s} /></Pop><Bars s={s} t={120.2} x={360} y={820} vals={[0.8, 1, 0.9, 0.95]} c="#5fd38a" /><Hand x={500} y={880} size={44} s={s} t={121} color="#fff">summer & outdoor events</Hand>
        <Pop s={s} t={122.9} x={1420} y={420}><Rain s={s} /></Pop><Bars s={s} t={123.6} x={1280} y={820} vals={[0.1, 0.05, 0.08, 0.04]} c="#ff7a9a" /><Hand x={1420} y={880} size={44} s={s} t={124.4} color="#fff">cold or rainy weekend</Hand></g>
      : <g><Pop s={s} t={127.0} x={560} y={500} sc={1.6}><Calendar m="SAT" c="#5fd38a" hot /></Pop><Pop s={s} t={128.2} x={560} y={760}><Label text="PAIRED WITH ANOTHER PRODUCT" size={36} c="#fff" /></Pop>
        <Pop s={s} t={131.6} x={1300} y={480}><g>{[0, 1, 2].map((i) => <g key={i} transform={`translate(${(i - 1) * 120},${-Math.abs(i - 1) * 20})`}><path d="M0,-60 L40,40 L-40,40Z" fill={["#ff7a9a", "#7fc8ff", "#ffcf3f"][i]} stroke={INK} strokeWidth={6} /></g>)}<rect x={-200} y={40} width={400} height={30} rx={8} fill="#fff" stroke={INK} strokeWidth={6} /></g></Pop>
        <Pop s={s} t={132.6} x={1300} y={680}><Label text="EVENTS ALREADY BOOKED" size={40} c="#ffcf3f" /></Pop><Hand x={1300} y={800} size={40} s={s} t={134.6} color="#fff">sales don't depend on who walks by</Hand></g>}</Layer></AbsoluteFill>; };

// ===================== #13 POPCORN =====================
export const PC1: React.FC = () => { const s = useS();
  return <Cam keys={[{ t: 138.5, x: 960, y: 540, z: 1.0 }, { t: 161.4, x: 960, y: 540, z: 1.05 }]}>
    <WorkSet s={s} pal="navy" />
    <Layer>{D({ x: 1640, poses: [[138.5, "idle"], [141.7, "point"], [151.9, "holdLook"]], exprs: [[138.5, "happy"], [141.7, "smirk"], [151.9, "focused"]], id: "pc1d", flip: true })}</Layer><Table />
    <Layer><g transform={`translate(760,${TABLE_Y + 6}) scale(0.9)`}><PopcornMachine s={s} /></g><MachineCard s={s} t={138.6} n={13} name="POPCORN MACHINE" c="#e8344a" />
      <Pop s={s} t={142.4} x={300} y={330}><rect x={-150} y={-90} width={300} height={180} rx={14} fill="#1c1030" stroke={INK} strokeWidth={8} /><T x={0} y={-10} size={30} c="#ffcf3f">OUR VIDEO:</T><T x={0} y={36} size={30} c="#fff">MOVIE THEATERS</T></Pop>
      <Pop s={s} t={147.6} x={1240} y={300}><Label text="ONE OF THE HIGHEST MARGINS" size={38} c="#5fd38a" /></Pop>
      <Pop s={s} t={152.2} x={1180} y={480}><Label text="KERNELS + OIL + SALT = ¢" size={36} c="#fff" /></Pop><Pop s={s} t={156.0} x={1180} y={580}><Label text="AT THE THEATER = $$$" size={36} c="#ffcf3f" /></Pop></Layer></Cam>; };

export const PC2: React.FC = () => { const s = useS(); const now = s > 179.1;
  return <Cam keys={[{ t: 161.4, x: 960, y: 540, z: 1.0 }, { t: 192.3, x: 960, y: 540, z: 1.05 }]}>
    {!now ? <Vintage s={s} /> : <WorkSet s={s} pal="mustard" win={false} />}
    {!now && <Photo src={mimg("popcorn_cretors.jpg")} x={560} y={560} w={520} h={520} s={s} t={169.6} rot={-3} />}
    {now && <><Photo src={mimg("popcorn2.jpg")} x={380} y={500} w={400} h={460} s={s} t={179.3} contain rot={-3} /><Photo src={mimg("popcorn3.jpg")} x={820} y={500} w={420} h={400} s={s} t={180.0} contain rot={2} /></>}
    <Layer>{!now ? <g><Pop s={s} t={163.9} x={960} y={160}><rect x={-560} y={-70} width={1120} height={140} rx={10} fill="#5a3a1a" stroke={INK} strokeWidth={8} /><T x={0} y={22} size={52} c="#e9dcc0">1893 · WORLD'S COLUMBIAN EXPOSITION</T></Pop>
        <Pop s={s} t={167.0} x={1360} y={420}><Label text="CHARLES CRETORS" size={46} c="#e9dcc0" /></Pop><Pop s={s} t={170.2} x={1360} y={540}><Label text="STEAM-POWERED" size={42} c="#ffcf3f" /></Pop>
        <Pop s={s} t={175.2} x={1360} y={680}><Label text="ON THE STREET, IN FULL VIEW" size={36} c="#fff" /></Pop><g transform="translate(1360,880)"><Steam s={s} x={0} y={0} /></g>
        <Hand x={560} y={900} size={36} s={s} t={170.4} color="#5a3a1a">the brand still makes machines today</Hand></g>
      : <g><Price s={s} t={181.6} x={1400} y={300} label="CART-STYLE · 8-OZ KETTLE" v="$80–$150" c="#e8344a" />
        <Pop s={s} t={188.6} x={1400} y={600}><Label text="THE SMELL + THE SHOW" size={46} c="#ffcf3f" /></Pop><g transform="translate(1400,800)"><Steam s={s} x={0} y={0} /></g></g>}</Layer></Cam>; };

// ===================== #14 BUBBLE WAFFLE =====================
export const BW1: React.FC = () => { const s = useS();
  return <Cam keys={[{ t: 192.3, x: 960, y: 540, z: 1.0 }, { t: 220.1, x: 960, y: 540, z: 1.05 }]}>
    <Layer><defs><linearGradient id="hk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#140b3a" /><stop offset="1" stopColor="#7a2a6e" /></linearGradient></defs><rect width={1920} height={1080} fill="url(#hk)" /><Stars s={s} />
      <g transform="translate(0,60)"><Skyline base={820} color="#2a1450" /></g>
      {[["#ff4fd8", 300, 300], ["#3dd6f5", 1500, 260], ["#ffcf3f", 1100, 380]].map(([c, x, y], i) => <g key={i}><rect x={(x as number) - 90} y={(y as number) - 40} width={180} height={80} rx={14} fill="#1c1030" stroke={c as string} strokeWidth={7} /><Glow cx={x as number} cy={y as number} r={120} color={c as string} o={0.3} /></g>)}
      <rect y={820} width={1920} height={260} fill="#2a2248" /></Layer>
    <Layer><MachineCard s={s} t={192.4} n={14} name="BUBBLE WAFFLE MAKER" c="#ffcf3f" />
      <Pop s={s} t={196.0} x={960} y={420}><Label text="STREETS OF HONG KONG" size={50} c="#fff" /></Pop>
      <Pop s={s} t={198.8} x={960} y={540}><Label text="雞蛋仔 · “LITTLE EGGS”" size={44} c="#ffcf3f" /></Pop>
      <Pop s={s} t={204.6} x={480} y={700}><Label text="~1950s" size={50} c="#3dd6f5" /></Pop>
      <Pop s={s} t={209.0} x={960} y={720}><g>{[0, 1, 2].map((i) => <g key={i} transform={`translate(${(i - 1) * 110},0)`}><ellipse rx={40} ry={52} fill="#fff6dc" stroke={INK} strokeWidth={6} /><path d="M-30,-6 l14,10 l12,-14 l14,12 l14,-8" stroke={INK} strokeWidth={4} fill="none" /></g>)}</g><g transform="translate(0,110)"><Label text="CRACKED EGGS?" size={34} c="#fff" /></g></Pop>
      <Pop s={s} t={213.2} x={1460} y={700}><g><rect x={-130} y={-50} width={260} height={60} rx={10} fill="#2a2a32" stroke={INK} strokeWidth={6} />{Array.from({ length: 5 }, (_, i) => <circle key={i} cx={-100 + i * 50} cy={-20} r={16} fill="#3a3a44" stroke={INK} strokeWidth={3} />)}<rect x={-110} y={10} width={220} height={30} fill="#5a2a1a" />{Array.from({ length: 4 }, (_, i) => <circle key={i} cx={-80 + i * 55} cy={30} r={10} fill="#ff6a3d" />)}</g><g transform="translate(0,110)"><Label text="IRON MOLDS · CHARCOAL" size={30} c="#fff" /></g></Pop>
      <Hand x={960} y={980} size={38} s={s} t={203} color="#e9dcc0">according to the best-known stories</Hand></Layer></Cam>; };

export const BW2: React.FC = () => { const s = useS(); const flash = s > 224.0 && s < 224.4;
  return <Cam keys={[{ t: 220.1, x: 960, y: 540, z: 1.0 }, { t: 244.8, x: 960, y: 540, z: 1.04 }]}>
    <WorkSet s={s} pal="mustard" />
    <Photo src={mimg("bubble2.jpg")} x={420} y={460} w={460} h={460} s={s} t={232.0} rot={-3} />
    <Photo src={mimg("bubble1.jpg")} x={860} y={480} w={380} h={380} s={s} t={233.0} contain rot={3} />
    <Layer>{D({ x: 1650, poses: [[220.1, "holdLook"], [225.6, "point"], [237.6, "shrug"]], exprs: [[220.1, "laugh"], [225.6, "happy"], [237.6, "smirk"]], id: "bw2d", flip: true })}</Layer><Table />
    <Layer>{s < 231.8 && <g><Pop s={s} t={220.6} x={640} y={TABLE_Y - 150} sc={1.4}><Cone kind="bubble" /></Pop><Pop s={s} t={223.4} x={1100} y={480} sc={1.4}><Phone /></Pop><Pop s={s} t={223.8} x={760} y={220}><Label text="IT LOOKS GREAT IN A PHOTO" size={46} c="#fff" /></Pop>
        <Pop s={s} t={229.4} x={760} y={340}><Label text="PHOTOGRAPHED BEFORE TASTED" size={36} c="#ffcf3f" /></Pop></g>}
      {s >= 231.8 && <g><Pop s={s} t={234.0} x={1250} y={240}><Label text="SAME BATTER, HIGHER PRICE" size={38} c="#ffcf3f" /></Pop><Price s={s} t={237.8} x={1250} y={460} label="WAFFLE MAKER" v="$60–$150" /><Pop s={s} t={241.4} x={1250} y={680}><Label text="BATTER < $1 / SERVING" size={38} c="#5fd38a" /></Pop></g>}</Layer>
    {flash && <AbsoluteFill style={{ background: "#fff", opacity: 0.8 }} />}</Cam>; };

// ===================== #15 MINI DONUTS =====================
export const DN1: React.FC = () => { const s = useS();
  return <Cam keys={[{ t: 244.8, x: 960, y: 560, z: 1.0 }, { t: 266.6, x: 960, y: 560, z: 1.05 }]}>
    <WorkSet s={s} pal="coral" />
    <Layer>{D({ x: 1680, poses: [[244.8, "idle"], [248.0, "leanIn"], [258, "point"]], exprs: [[244.8, "happy"], [248, "focused"], [258, "happy"]], id: "dn1d", flip: true })}</Layer><Table />
    <Layer><g transform={`translate(760,${TABLE_Y + 6})`}><DonutFryer s={s} /></g><MachineCard s={s} t={244.9} n={15} name="MINI DONUT MACHINE" c="#e0a93a" />
      <Pop s={s} t={249.0} x={760} y={430}><Label text="INTO HOT OIL → FLIP → OUT" size={40} c="#fff" /></Pop>
      <Pop s={s} t={253.6} x={760} y={540}><Label text="DOZENS, IN FRONT OF CUSTOMERS" size={34} c="#ffcf3f" /></Pop>
      <Price s={s} t={258.2} x={420} y={300} label="MANUAL COUNTERTOP" v="$100–$200" sz={0.85} c="#e0a93a" /><Price s={s} t={262.0} x={1180} y={300} label="AUTOMATIC" v="SEVERAL $100s" sz={0.85} c="#e8344a" /></Layer></Cam>; };

export const DN2: React.FC = () => { const s = useS(); const q = interpolate(s, [271, 276], [1, 0.25], clamp);
  return <AbsoluteFill><Board s={s} c1="#e0a93a" c2="#6a3a10" />
    <Layer><Pop s={s} t={266.8} x={960} y={150}><Label text="THE COST NOBODY MENTIONS: OIL" size={56} c="#fff" /></Pop>
      <Pop s={s} t={270.4} x={480} y={520}><g><path d="M-90,-150 L60,-150 L90,-110 L90,170 L-90,170Z" fill="#fff6dc" stroke={INK} strokeWidth={8} /><rect x={-80} y={170 - 300 * q} width={160} height={300 * q} fill={q > 0.5 ? "#ffcf3f" : "#a0702a"} /><path d="M-90,-150 L60,-150 L90,-110 L90,170 L-90,170Z" fill="none" stroke={INK} strokeWidth={8} /><rect x={-30} y={-190} width={60} height={40} rx={8} fill="#e8344a" stroke={INK} strokeWidth={6} /></g></Pop>
      <Pop s={s} t={272.0} x={1100} y={380}><Label text="BREAKS DOWN WITH USE" size={40} c="#fff" /></Pop><Pop s={s} t={273.6} x={1100} y={480}><Label text="CHANGES FLAVOR" size={40} c="#fff" /></Pop><Pop s={s} t={275.0} x={1100} y={580}><Label text="REPLACED REGULARLY" size={40} c="#ff7a9a" /></Pop>
      {s > 277.6 && <g transform="translate(960,820)"><rect x={-560} y={-90} width={1120} height={180} rx={24} fill="#fff6dc" stroke={INK} strokeWidth={9} /><T x={-180} y={22} size={60}>FLOUR + SUGAR</T>{s > 280.6 && <g transform={`translate(330,0) scale(${pop(s, 280.6)})`}><T x={0} y={22} size={70} c="#e8344a">+ OIL</T></g>}</g>}
      <Hand x={960} y={980} size={40} s={s} t={283.2} color="#fff">real margins on fried food are lower</Hand></Layer></AbsoluteFill>; };

// ===================== #16 CREPES =====================
export const CR1: React.FC = () => { const s = useS(); const p = pr(s, 293.0, 3.4, eio);
  return <Cam keys={[{ t: 286.8, x: 960, y: 560, z: 1.0 }, { t: 308.1, x: 960, y: 560, z: 1.05 }]}>
    <WorkSet s={s} pal="teal" />
    <Layer>{D({ x: 1650, poses: [[286.8, "idle"], [289.4, "leanIn"], [297.8, "point"]], exprs: [[286.8, "happy"], [289.4, "focused"], [297.8, "happy"]], id: "cr1d", flip: true })}</Layer><Table />
    {s < 297.6 ? null : <><Photo src={mimg("crepe2.jpg")} x={420} y={420} w={460} h={380} s={s} t={297.8} contain rot={-3} /><Photo src={mimg("crepe3.jpg")} x={860} y={460} w={400} h={400} s={s} t={298.6} rot={3} /></>}
    <Layer>{s < 297.6 && <g transform={`translate(760,${TABLE_Y + 6})`}><CrepePlate s={s} p={Math.max(0.05, p)} /></g>}<MachineCard s={s} t={286.9} n={16} name="CREPE MAKER" c="#f4d08a" />
      {s < 297.6 && <Pop s={s} t={290.0} x={760} y={420}><Label text="CAST-IRON DISC · EVEN HEAT" size={40} c="#fff" /></Pop>}
      <Price s={s} t={299.4} x={1270} y={300} label="COMMERCIAL" v="$100–$200" c="#3dc2b0" />
      <Pop s={s} t={302.6} x={1270} y={520}><Label text="FLOUR + EGGS + MILK < 50¢" size={34} c="#5fd38a" /></Pop><Pop s={s} t={305.6} x={1270} y={620}><Label text="FILLINGS CHANGE THE MATH" size={34} c="#ffcf3f" /></Pop></Layer></Cam>; };

export const CR2: React.FC = () => { const s = useS(); const n = Math.floor(interpolate(s, [311.2, 318.6], [0, 40], clamp)); const line = s > 320.2; const second = s > 325.2;
  return <Cam keys={[{ t: 308.1, x: 960, y: 540, z: 1.0 }, { t: 329.8, x: 960, y: 540, z: 1.03 }]}>
    <WorkSet s={s} pal="navy" win={false} />
    <Layer>{line && Array.from({ length: 6 }, (_, i) => <Actor key={i} x={walkX(s, 320.3 + i * 0.15, 322 + i * 0.15, 2300, 1050 + i * 150)} y={DG(78) + bob(s, 320.3, 322.5)} R={78} L={GUEST(["#ff7a9a", "#7fc8ff", "#5fd38a", "#ffcf3f", "#c08aff", "#ff9a3d"][i], (["bob", "spiky", "side", "swoop", "bob", "spiky"] as const)[i])} poses={[[0, "idle"]]} exprs={[[0, i % 2 ? "worried" : "neutral"]]} id={`cr2g${i}`} flip />)}
      {D({ x: 420, poses: [[308.1, "point"], [311.0, "leanIn"], [320.4, "shrug"]], exprs: [[308.1, "focused"], [320.4, "worried"]], id: "cr2d", sweat: line && !second })}
      {second && <g transform={`scale(${pop(s, 325.4)})`} style={{ transformOrigin: "760px 700px" }}><Actor x={760} y={DY + 20} R={105} L={GUEST("#3dc2b0", "bob", "#2a1d18")} poses={[[0, "leanIn"]]} exprs={[[0, "happy"]]} id="cr2h" /></g>}</Layer><Table />
    <Layer><g transform={`translate(420,${TABLE_Y + 6}) scale(0.55)`}><CrepePlate s={s} p={1} /></g>{second && <g transform={`translate(760,${TABLE_Y + 6}) scale(0.55)`}><CrepePlate s={s} p={1} /></g>}
      <Pop s={s} t={308.3} x={960} y={150}><Label text="THE PRODUCTION CEILING" size={56} c="#ffcf3f" /></Pop>
      {!line && <g><g transform="translate(1250,420)"><Clock s={s} r={110} speed={2} /></g><Pop s={s} t={311.2} x={1250} y={640}><rect x={-260} y={-70} width={520} height={140} rx={20} fill="#fff6dc" stroke={INK} strokeWidth={8} /><T x={0} y={24} size={64}>{n} / HOUR</T></Pop><Pop s={s} t={318.8} x={1250} y={780}><Label text="AT MOST" size={40} c="#ff7a9a" /></Pop></g>}
      {line && !second && <Pop s={s} t={320.6} x={1100} y={330}><Label text="A PHYSICAL LIMIT ON REVENUE" size={42} c="#ff7a9a" /></Pop>}
      {second && <Pop s={s} t={325.6} x={1100} y={330}><Label text="+ 2ND MAKER + 2ND PERSON" size={44} c="#5fd38a" /></Pop>}</Layer></Cam>; };

// ===================== #17 DEHYDRATOR =====================
export const DH1: React.FC = () => { const s = useS(); const dry = pr(s, 350.2, 4.0, eio);
  return <Cam keys={[{ t: 329.8, x: 960, y: 560, z: 1.0 }, { t: 356.8, x: 960, y: 560, z: 1.04 }]}>
    <WorkSet s={s} pal="mustard" />
    <Layer>{D({ x: 1680, poses: [[329.8, "idle"], [332.7, "shrug"], [338, "point"], [346.3, "holdLook"]], exprs: [[329.8, "smirk"], [338, "focused"], [346.3, "worried"]], id: "dh1d", flip: true })}</Layer><Table />
    {s < 346 && <Photo src={mimg("dehyd1.jpg")} x={1180} y={460} w={420} h={420} s={s} t={333.4} rot={3} />}
    <Layer><g transform={`translate(560,${TABLE_Y + 6})`}><Dehydrator s={s} /></g><MachineCard s={s} t={329.9} n={17} name="FOOD DEHYDRATOR" c="#ff9a3d" />
      {s < 346 && <><Pop s={s} t={334.0} x={560} y={260}><Label text="THE MOST MISLEADING MATH" size={38} c="#ff7a9a" /></Pop><g transform="translate(1180,780)"><Clock s={s} r={70} speed={3} /></g><Pop s={s} t={341.6} x={1180} y={900}><Label text="8–12 HOURS" size={44} c="#ffcf3f" /></Pop></>}
      {s >= 346 && <g><Pop s={s} t={350.0} x={1100} y={420}><Apple sc={1.8} /></Pop><Pop s={s} t={350.4} x={1100} y={580}><Label text="1 LB FRESH" size={40} c="#fff" /></Pop>
        <path d="M1220,420 L1340,420" stroke="#fff" strokeWidth={12} markerEnd="" /><path d="M1330,400 L1360,420 L1330,440Z" fill="#fff" />
        <Pop s={s} t={353.0} x={1480} y={420}><Apple sc={1.8 * (1 - dry * 0.65)} dry={dry > 0.5} /></Pop><Pop s={s} t={354.2} x={1480} y={580}><Label text="≈ 2.5 OZ DRIED" size={40} c="#ff9a3d" /></Pop>
        <Hand x={1290} y={720} size={40} s={s} t={354.6} color="#fff">fruit is mostly water</Hand></g>}</Layer></Cam>; };

export const DH2: React.FC = () => { const s = useS(); const n = s > 364.3 ? 7 : 1;
  return <Cam keys={[{ t: 356.8, x: 960, y: 540, z: 1.0 }, { t: 380.4, x: 960, y: 540, z: 1.03 }]}>
    {s < 369.4 ? <Board s={s} c1="#e8735a" c2="#5a1f2a" /> : <WorkSet s={s} pal="teal" win={false} />}
    {s >= 376.4 && <Photo src={mimg("dehyd2.jpg")} x={1400} y={560} w={460} h={420} s={s} t={376.6} contain rot={2} />}
    <Layer>{s < 369.4 ? <g><Pop s={s} t={357.0} x={960} y={150}><Label text="THE RIGHT COMPARISON" size={54} c="#ffcf3f" /></Pop>
        <g transform="translate(480,560)"><rect x={-200} y={-160} width={400} height={320} rx={24} fill="#fff6dc" stroke={INK} strokeWidth={8} /><g transform="scale(0.9)"><path d="M-80,-60 L80,-60 L60,80 L-60,80Z" fill="rgba(230,245,255,0.6)" stroke={INK} strokeWidth={6} />{Array.from({ length: 10 }, (_, i) => <ellipse key={i} cx={-40 + (i % 4) * 27} cy={60 - Math.floor(i / 4) * 24} rx={14} ry={8} fill="#d99a5a" stroke={INK} strokeWidth={3} />)}</g><T x={0} y={130} size={36}>1 LB DRIED</T></g>
        <T x={960} y={580} size={110} c="#fff">vs</T>
        <g transform="translate(1440,560)">{Array.from({ length: n * 4 }, (_, i) => <g key={i} transform={`translate(${(i % 6 - 2.5) * 70},${-Math.floor(i / 6) * 60 + 60}) scale(${pop(s, 361 + i * 0.05) * 0.8})`}><Apple /></g>)}<T x={0} y={170} size={40} c="#fff">{n > 1 ? "6–7 LB FRESH" : "1 LB FRESH?"}</T></g>
        <Pop s={s} t={366.6} x={1440} y={930}><Label text="+ HOURS OF ELECTRICITY" size={38} c="#ffcf3f" /></Pop></g>
      : <g><Pop s={s} t={369.6} x={540} y={250}><Label text="THE REAL ADVANTAGE" size={46} c="#5fd38a" /></Pop>
        <Pop s={s} t={372.4} x={420} y={TABLE_Y - 120} sc={1.3}><Bag c="#d99a5a" seal /></Pop><Pop s={s} t={373.4} x={780} y={480}><Label text="LASTS MONTHS" size={42} c="#fff" /></Pop>
        <Pop s={s} t={374.6} x={780} y={590}><Label text="NO FRIDGE NEEDED" size={42} c="#fff" /></Pop><Price s={s} t={377.0} x={1400} y={230} label="TRAY DEHYDRATOR" v="$70–$200" c="#ff9a3d" sz={0.9} /></g>}</Layer></Cam>; };

// ===================== #18 SEALERS =====================
export const SL1: React.FC = () => { const s = useS(); const press = Math.max(0, Math.sin(Math.max(0, s - 394.5) * 3)) * (s < 398.5 ? 1 : 0); const vac = pr(s, 402.6, 2.4, eio); const vacStage = s > 401.2;
  return <Cam keys={[{ t: 380.4, x: 960, y: 560, z: 1.0 }, { t: 407.1, x: 960, y: 560, z: 1.04 }]}>
    <WorkSet s={s} pal="teal" />
    <Layer>{D({ x: 1680, poses: [[380.4, "idle"], [384.2, "holdLook"], [391.4, "leanIn"], [401.3, "point"]], exprs: [[380.4, "happy"], [384.2, "smirk"], [391.4, "focused"], [401.3, "happy"]], id: "sl1d", flip: true })}</Layer><Table />
    {s < 391 && <Photo src={mimg("sealer.jpg")} x={700} y={500} w={560} h={480} s={s} t={384.4} contain rot={-2} />}
    <Layer><MachineCard s={s} t={380.5} n={18} name="VACUUM & IMPULSE SEALERS" c="#7fc8d6" />
      {s < 391 && <Pop s={s} t={385.4} x={1250} y={420}><Label text="CHANGES WHAT A PRODUCT IS WORTH" size={34} c="#ffcf3f" /></Pop>}
      {s >= 391 && !vacStage && <g><g transform={`translate(700,${TABLE_Y + 6})`}><Sealer press={press} /></g><g transform={`translate(700,${TABLE_Y - 180})`}><Bag seal={s > 395.6} /></g>
        <Pop s={s} t={391.6} x={1220} y={300}><Label text="IMPULSE SEALER" size={44} c="#fff" /></Pop><Price s={s} t={398.6} x={1220} y={520} label="IMPULSE" v="$30–$60" c="#3dc2b0" /></g>}
      {vacStage && <g><g transform={`translate(700,${TABLE_Y - 150}) scale(1.3)`}><Bag seal={vac > 0.95} vac={vac} c="#5a3a1a" /></g>
        {vac > 0 && vac < 0.95 && Array.from({ length: 5 }, (_, i) => { const p = (s * 1.2 + i / 5) % 1; return <circle key={i} cx={700 + (i - 2) * 30} cy={TABLE_Y - 330 - p * 120} r={10} fill="#bfe8ff" stroke={INK} strokeWidth={3} opacity={1 - p} />; })}
        <Pop s={s} t={401.4} x={1220} y={300}><Label text="VACUUM SEALER: AIR OUT" size={40} c="#fff" /></Pop><Price s={s} t={405.0} x={1220} y={520} label="VACUUM" v="$50–$150" c="#3d8ad6" /></g>}</Layer></Cam>; };

export const SL2: React.FC = () => { const s = useS(); const shelf = s > 419.6;
  return <Cam keys={[{ t: 407.1, x: 960, y: 540, z: 1.0 }, { t: 429.0, x: 960, y: 540, z: 1.04 }]}>
    {!shelf ? <Board s={s} c1="#2fb8a8" c2="#0f3b40" /> : <Layer><rect width={1920} height={1080} fill="#f0e6d0" />{[420, 700].map((y) => <rect key={y} x={980} y={y} width={820} height={24} fill="#b9773f" stroke={INK} strokeWidth={6} />)}
      {Array.from({ length: 8 }, (_, i) => <g key={i} transform={`translate(${1060 + (i % 4) * 200},${(i < 4 ? 420 : 700) - 90}) scale(0.6)`}><Bag seal c={["#c97a2a", "#5a3a1a", "#d99a5a", "#8a5a2a"][i % 4]} /></g>)}</Layer>}
    <Layer>{!shelf ? <g><Pop s={s} t={407.2} x={960} y={150}><Label text="LESS OXYGEN = LONGER SHELF LIFE" size={52} c="#fff" /></Pop>
        {Array.from({ length: 8 }, (_, i) => { const k = pr(s, 409.6 + i * 0.2, 0.6, eio); return <g key={i} transform={`translate(${400 + (i % 4) * 120 - k * 300},${420 + Math.floor(i / 4) * 120})`} opacity={1 - k}><circle r={44} fill="#bfe8ff" stroke={INK} strokeWidth={5} /><T x={0} y={12} size={30}>O₂</T></g>; })}
        <g transform="translate(1260,560)"><rect x={-420} y={-30} width={840} height={60} rx={20} fill="#fff6dc" stroke={INK} strokeWidth={7} /><rect x={-420} y={-30} width={840 * pr(s, 413, 2.0)} height={60} rx={20} fill="#5fd38a" stroke={INK} strokeWidth={7} />
          <Pop s={s} t={412.6} x={-360} y={-100}><Label text="1 WEEK" size={36} c="#ff7a9a" /></Pop><Pop s={s} t={414.6} x={340} y={-100}><Label text="SEVERAL MONTHS" size={36} c="#5fd38a" /></Pop></g>
        <Pop s={s} t={415.6} x={1260} y={800}><Label text="COFFEE · NUTS · SNACKS" size={44} c="#ffcf3f" /></Pop></g>
      : <g><Actor x={300} y={DG(80)} R={80} L={GUEST("#ff7a9a", "bob")} poses={[[0, "idle"]]} exprs={[[0, "happy"]]} id="sl2a" /><Actor x={540} y={DG(80)} R={80} L={GUEST("#7fc8ff", "spiky")} poses={[[0, "idle"]]} exprs={[[0, "happy"]]} id="sl2b" />
        <rect x={0} y={TABLE_Y + 20} width={900} height={300} fill="#b9773f" stroke={INK} strokeWidth={8} /><Pop s={s} t={419.8} x={420} y={250}><Label text="ONLY NEIGHBORS" size={44} c="#fff" /></Pop>
        <Pop s={s} t={423.6} x={1390} y={170}><Label text="OR A STORE SHELF" size={50} c="#5fd38a" /></Pop></g>}</Layer></Cam>; };

// ===================== #19 EDIBLE INK PRINTER =====================
export const EP1: React.FC = () => { const s = useS(); const out = pr(s, 434.0, 4.6, (t) => t); const onCake = s > 439.9;
  return <Cam keys={[{ t: 429.0, x: 960, y: 560, z: 1.0 }, { t: 449.5, x: 960, y: 560, z: 1.04 }]}>
    <WorkSet s={s} pal="violet" />
    <Layer>{D({ x: 1680, poses: [[429, "idle"], [432, "point"], [439.9, "holdLook"], [443.6, "point"]], exprs: [[429, "happy"], [439.9, "laugh"], [443.6, "happy"]], id: "ep1d", flip: true })}</Layer><Table />
    {s > 443.4 && <Photo src={mimg("edible.jpg")} x={560} y={430} w={560} h={380} s={s} t={443.6} contain rot={-2} />}
    <Layer><MachineCard s={s} t={429.1} n={19} name="EDIBLE INK PRINTER" c="#ff9ab4" />
      {s <= 443.4 && <g><g transform={`translate(560,${TABLE_Y - 130})`}>{!onCake ? <EdiblePrinter out={out} /> : <EdiblePrinter />}</g>
        <Pop s={s} t={433.4} x={560} y={300}><Label text="FOOD-SAFE INK · FROSTING SHEETS" size={34} c="#fff" /></Pop>
        <Pop s={s} t={439.9} x={1150} y={TABLE_Y - 40} sc={1.3}><Cake photo /></Pop><Sparkle s={s} t={440.6} x={1150} y={TABLE_Y - 160} /></g>}
      <Price s={s} t={443.8} x={1180} y={360} label="PRINTER + INK + SHEETS" v="$300–$500" c="#ff9ab4" />
      {s > 445 && <Hand x={560} y={700} size={34} s={s} t={445} color="#fff">(pro food printer shown)</Hand>}</Layer></Cam>; };

export const EP2: React.FC = () => { const s = useS(); const drying = s > 480.6; const drop = pr(s, 481, 3);
  return <AbsoluteFill><Board s={s} c1="#c06aa8" c2="#4a1a40" />
    <Layer><Pop s={s} t={449.7} x={960} y={150}><Label text="SAME TRAP AS HOME PRINTERS" size={56} c="#ffcf3f" /></Pop>
      <Pop s={s} t={455.8} x={360} y={430}><g><rect x={-100} y={-120} width={200} height={240} fill="#fff6fa" stroke={INK} strokeWidth={7} /><rect x={-90} y={-110} width={200} height={240} fill="#fff6fa" stroke={INK} strokeWidth={7} /></g><g transform="translate(0,190)"><Label text="SHEET $1–$2" size={36} c="#fff" /></g></Pop>
      <Pop s={s} t={459.2} x={800} y={430}><g><rect x={-60} y={-100} width={120} height={200} rx={14} fill="#2a2440" stroke={INK} strokeWidth={7} /><rect x={-44} y={-20} width={88} height={88} rx={8} fill="#ff4f9a" stroke={INK} strokeWidth={5} /></g><g transform="translate(0,190)"><Label text="CARTRIDGE $25–$45" size={36} c="#fff" /></g></Pop>
      <Price s={s} t={466.2} x={1400} y={420} label="PER PRINTED PAGE (FORUMS)" v="$2–$4" c="#ff9ab4" />
      <Pop s={s} t={472.2} x={560} y={830}><Label text="SMALL VS. A PHOTO CAKE" size={38} c="#5fd38a" /></Pop>
      <Pop s={s} t={476.4} x={1100} y={830} sc={0.9}><Calendar m="ORDERS" c="#5fd38a" hot /></Pop>
      {drying && <g transform="translate(1560,830)"><circle r={80} fill="#fff6dc" stroke={INK} strokeWidth={7} /><path d={`M0,${-50 + drop * 20} Q30,${-10 + drop * 10} 0,${30} Q-30,${-10 + drop * 10} 0,${-50 + drop * 20}Z`} fill="#ff4f9a" stroke={INK} strokeWidth={5} transform={`scale(${1 - drop * 0.5})`} />
        <g transform="translate(0,130)"><Label text="INK DRIES OUT" size={34} c="#ff7a9a" /></g></g>}</Layer></AbsoluteFill>; };
