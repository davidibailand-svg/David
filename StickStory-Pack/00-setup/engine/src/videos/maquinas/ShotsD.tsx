// Part 3 (EN) shots — services #20–#26, own brand #27–#29, #30 reveal, closing. Times = seconds of vo3.wav.
import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { clamp, eio, eout, S, Cam } from "../../styles/stickstory/core";
import { useT } from "../../styles/stickstory/stickmanKit";
import { Actor, GUEST, Photo } from "../cines/sets";
import { DAVID, TABLE_Y, DG, WorkSet, Table, Board, Spot, MachineCard, Price, Cross, Check, Pop, Label, Shirt, Mug, Cap, Phone, Box, Coin, Smoke, Steam, Clock, Calendar, Laptop,
  Jar, Sparkle, walkX, bob, mimg, T, Title, Hand, Stamp, Glow, pop, pr, INK, Layer, rnd } from "./kit";

const useS = useT;
const DY = TABLE_Y + 40 - 1.85 * 118;
const D = (p: { x: number; poses: [number, string][]; exprs: [number, any][]; id: string; flip?: boolean; y?: number; R?: number; sweat?: boolean }) =>
  <Actor x={p.x} y={p.y ?? DY} R={p.R ?? 118} L={DAVID} poses={p.poses} exprs={p.exprs} rim="#ffe08a" id={p.id} flip={p.flip} sweat={p.sweat} />;

// ---------- props ----------
const Knife: React.FC<{ dull?: number; rot?: number }> = ({ dull = 0, rot = 0 }) => <g transform={`rotate(${rot})`}><path d="M-160,0 L60,-30 L60,14 L-160,14Z" fill="#e9eef3" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
  {dull > 0 && Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${-140 + i * 24},${-2 - i * 3} l8,6 l8,-6`} stroke="#9aa6b8" strokeWidth={3} fill="none" opacity={dull} />)}<rect x={60} y={-34} width={110} height={52} rx={14} fill="#2a2a32" stroke={INK} strokeWidth={6} /></g>;
const Key: React.FC<{ chip?: boolean; c?: string }> = ({ chip, c = "#ffcf3f" }) => <g>{chip ? <g><rect x={-90} y={-50} width={110} height={100} rx={30} fill="#2a2a32" stroke={INK} strokeWidth={7} /><rect x={-60} y={-18} width={40} height={36} rx={6} fill="#3dd6f5" stroke={INK} strokeWidth={4} /></g>
  : <g><circle cx={-50} r={46} fill={c} stroke={INK} strokeWidth={7} /><circle cx={-50} r={14} fill="#fff6dc" stroke={INK} strokeWidth={5} /></g>}
  <path d="M0,-14 L150,-14 L150,14 L130,14 L130,34 L110,34 L110,14 L90,14 L90,30 L70,30 L70,14 L0,14Z" fill={chip ? "#c9ced6" : c} stroke={INK} strokeWidth={7} strokeLinejoin="round" /></g>;
const Headlight: React.FC<{ yellow?: number; shine?: boolean }> = ({ yellow = 0, shine }) => <g><path d="M-200,-90 Q-60,-130 200,-80 L180,90 Q-40,120 -200,80Z" fill="#dff3ff" stroke={INK} strokeWidth={9} />
  <path d="M-200,-90 Q-60,-130 200,-80 L180,90 Q-40,120 -200,80Z" fill="#e0a93a" opacity={yellow * 0.75} /><circle cx={-60} cy={0} r={55} fill="#fff" stroke={INK} strokeWidth={6} opacity={0.9} /><circle cx={80} cy={0} r={40} fill="#fff" stroke={INK} strokeWidth={6} opacity={0.9} />
  {shine && <path d="M-160,-60 L-120,-80" stroke="#fff" strokeWidth={14} strokeLinecap="round" />}</g>;
const Washer: React.FC<{ s: number; spray?: boolean }> = ({ s, spray }) => <g><rect x={-80} y={-200} width={160} height={200} rx={24} fill="#5fd38a" stroke={INK} strokeWidth={8} /><circle cx={0} cy={-120} r={34} fill="#2a2a32" stroke={INK} strokeWidth={6} />
  <circle cx={-50} cy={0} r={30} fill="#2a2a32" stroke={INK} strokeWidth={6} /><path d="M80,-60 Q220,-60 260,-140" stroke={INK} strokeWidth={10} fill="none" /><path d="M250,-150 L330,-190" stroke={INK} strokeWidth={14} strokeLinecap="round" />
  {spray && Array.from({ length: 8 }, (_, i) => { const p = (s * 2 + i / 8) % 1; return <circle key={i} cx={340 + p * 260} cy={-195 - p * 90 + Math.sin(i) * 20 * p} r={6 + p * 6} fill="#bfe8ff" opacity={1 - p} />; })}</g>;
const PhotoPrinter: React.FC<{ out?: number }> = ({ out = 0 }) => <g>{out > 0 && <g transform={`translate(${80 + out * 140},-40)`}><rect x={-70} y={-50} width={140} height={100} fill="#fff" stroke={INK} strokeWidth={5} /><rect x={-60} y={-40} width={120} height={70} fill="#7fc8ff" opacity={Math.min(1, out * 1.6)} /><circle cx={-20} cy={-10} r={12} fill="#fbfaf6" opacity={Math.min(1, out * 1.6)} /></g>}
  <rect x={-140} y={-110} width={260} height={110} rx={20} fill="#f4f6f8" stroke={INK} strokeWidth={8} /><rect x={100} y={-60} width={30} height={20} fill="#2a2440" /><circle cx={-90} cy={-70} r={10} fill="#5fd38a" /></g>;
const SparkBox: React.FC<{ s: number; on?: boolean }> = ({ s, on }) => <g><rect x={-90} y={-180} width={180} height={180} rx={14} fill="#2a2a32" stroke={INK} strokeWidth={8} /><circle cx={0} cy={-182} r={22} fill="#ffcf3f" stroke={INK} strokeWidth={5} />
  {on && Array.from({ length: 26 }, (_, i) => { const p = (s * 1.4 + i / 26) % 1; return <circle key={i} cx={Math.sin(i * 7) * 50 * p} cy={-190 - p * 420} r={3 + (1 - p) * 4} fill={p < 0.5 ? "#fff6c8" : "#ffcf3f"} opacity={1 - p * 0.9} />; })}
  {on && <Glow cx={0} cy={-300} r={140} color="#ffd36b" o={0.35} />}</g>;
const Candle: React.FC<{ c?: string; lit?: boolean; s?: number }> = ({ c = "#ff9ab4", lit, s = 0 }) => <g><rect x={-60} y={-110} width={120} height={140} rx={16} fill="#f4f6f8" stroke={INK} strokeWidth={7} opacity={0.9} /><rect x={-54} y={-80} width={108} height={104} rx={10} fill={c} />
  <line x1={0} y1={-80} x2={0} y2={-104} stroke={INK} strokeWidth={5} />{lit && <><path d={`M0,-150 Q${16 + Math.sin(s * 10) * 4},-120 0,-104 Q-16,-120 0,-150Z`} fill="#ffb03d" stroke={INK} strokeWidth={3} /><Glow cx={0} cy={-125} r={50} color="#ffd36b" o={0.5} /></>}</g>;
const Soap: React.FC<{ c?: string; even?: boolean; i?: number }> = ({ c = "#c08aff", even = true, i = 0 }) => <g transform={`rotate(${even ? 0 : (rnd(i) - 0.5) * 14})`}><rect x={-50} y={-30} width={even ? 100 : 80 + rnd(i + 2) * 40} height={60} rx={8} fill={c} stroke={INK} strokeWidth={6} /></g>;
const Tube: React.FC<{ f?: number; c?: string }> = ({ f = 1, c = "#ff9ab4" }) => <g><rect x={-18} y={-70} width={36} height={100} rx={6} fill="#fff" stroke={INK} strokeWidth={5} /><rect x={-14} y={-66 + 92 * (1 - f)} width={28} height={92 * f} rx={4} fill={c} /></g>;
const Couch: React.FC<{ stain?: number }> = ({ stain = 0 }) => <g><rect x={-260} y={-60} width={520} height={130} rx={30} fill="#e0a93a" stroke={INK} strokeWidth={9} /><rect x={-300} y={-150} width={90} height={220} rx={30} fill="#e0a93a" stroke={INK} strokeWidth={9} /><rect x={210} y={-150} width={90} height={220} rx={30} fill="#e0a93a" stroke={INK} strokeWidth={9} />
  <rect x={-210} y={-200} width={420} height={150} rx={30} fill="#e0a93a" stroke={INK} strokeWidth={9} />{stain > 0 && <ellipse cx={-30} cy={-10} rx={70} ry={30} fill="#8a5a2a" opacity={stain * 0.85} />}</g>;
const Extractor: React.FC<{ s: number; on?: boolean }> = ({ s, on }) => <g><rect x={-90} y={-230} width={180} height={230} rx={30} fill="#5fd38a" stroke={INK} strokeWidth={8} /><rect x={-70} y={-200} width={140} height={80} rx={14} fill="#bfe8ff" stroke={INK} strokeWidth={6} /><rect x={-70} y={-110} width={140} height={70} rx={14} fill="#a0702a" stroke={INK} strokeWidth={6} opacity={0.8} />
  <path d="M90,-150 Q220,-150 240,-40" stroke={INK} strokeWidth={14} fill="none" /><rect x={210} y={-50} width={80} height={40} rx={10} fill="#2a2a32" stroke={INK} strokeWidth={6} />{on && <Steam s={s} x={250} y={-60} />}</g>;
const Arrow2: React.FC<{ x1: number; y1: number; x2: number; y2: number; c?: string; k?: number }> = ({ x1, y1, x2, y2, c = "#fff", k = 1 }) => { const x = x1 + (x2 - x1) * k, y = y1 + (y2 - y1) * k; const a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
  return <g><line x1={x1} y1={y1} x2={x} y2={y} stroke={INK} strokeWidth={18} strokeLinecap="round" /><line x1={x1} y1={y1} x2={x} y2={y} stroke={c} strokeWidth={9} strokeLinecap="round" />{k > 0.9 && <polygon points="0,-20 32,0 0,20" fill={c} stroke={INK} strokeWidth={5} transform={`translate(${x},${y}) rotate(${a})`} />}</g>; };
const Pie: React.FC<{ p: number; r?: number; c1?: string; c2?: string }> = ({ p, r = 140, c1 = "#ff7a9a", c2 = "#7fc8ff" }) => { const a = p * 2 * Math.PI; const x = Math.sin(a) * r, y = -Math.cos(a) * r;
  return <g><circle r={r} fill={c2} stroke={INK} strokeWidth={8} />{p > 0 && <path d={`M0,0 L0,${-r} A${r},${r} 0 ${p > 0.5 ? 1 : 0} 1 ${x},${y} Z`} fill={c1} stroke={INK} strokeWidth={6} />}</g>; };

// ===================== SERVICES intro =====================
export const S0: React.FC = () => { const s = useS();
  return <Cam keys={[{ t: 0, x: 960, y: 560, z: 1.02 }, { t: 21.1, x: 960, y: 560, z: 1.06 }]}>
    <WorkSet s={s} pal="navy" />
    <Layer>{D({ x: 1600, poses: [[0, "idle"], [2, "point"], [9.2, "shrug"], [13, "holdLook"]], exprs: [[0, "happy"], [9.2, "smirk"], [13, "focused"]], id: "s0d", flip: true })}</Layer><Table />
    <Layer><Title x={760} y={240} size={140} s={s} t={2.0} color="#ffcf3f">SERVICES</Title>
      <Pop s={s} t={7.2} x={760} y={400}><Label text="THEY DON'T MAKE A PRODUCT" size={44} c="#fff" /></Pop>
      <Pop s={s} t={11.6} x={380} y={TABLE_Y - 90}><Box /></Pop><Cross s={s} t={12.0} x={480} y={TABLE_Y - 200} r={44} /><Pop s={s} t={12.4} x={380} y={580}><Label text="NO INVENTORY" size={36} c="#ff7a9a" /></Pop>
      {["TIME", "SKILL", "SOLVING A PROBLEM"].map((l, i) => <Pop key={l} s={s} t={14.6 + i * 1.4} x={900 + i * 0} y={540 + i * 90}><Label text={l} size={40} c={i === 2 ? "#5fd38a" : "#7fc8ff"} /></Pop>)}</Layer></Cam>; };

// ===================== #20 KNIFE SHARPENER =====================
export const KS1: React.FC = () => { const s = useS(); const dull = pr(s, 28.0, 1.6);
  return <Cam keys={[{ t: 21.1, x: 960, y: 560, z: 1.0 }, { t: 42.3, x: 960, y: 560, z: 1.05 }]}>
    <WorkSet s={s} pal="teal" />
    <Layer>{D({ x: 1680, poses: [[21.1, "idle"], [24.1, "point"], [30.3, "holdLook"]], exprs: [[21.1, "happy"], [30.3, "focused"]], id: "ks1d", flip: true })}</Layer><Table />
    <Photo src={mimg("sharpener1.jpg")} x={430} y={500} w={460} h={460} s={s} t={22.6} contain rot={-3} />
    <Layer><MachineCard s={s} t={21.2} n={20} name="ELECTRIC KNIFE SHARPENER" c="#9aa6b8" />
      <Pop s={s} t={27.0} x={1100} y={400}><Knife dull={dull} /></Pop><Pop s={s} t={28.4} x={1100} y={500}><Label text="EDGES WEAR DOWN" size={38} c="#fff" /></Pop>
      <Pop s={s} t={31.6} x={1100} y={680} sc={1.1}><Calendar m="1–3 WKS" c="#e8344a" hot /></Pop>
      {s > 39.0 && <g transform="translate(1400,680)"><circle r={70} fill="none" stroke="#5fd38a" strokeWidth={14} strokeDasharray="300 140" transform={`rotate(${s * 120})`} /><T x={0} y={14} size={30} c="#fff">REPEAT</T></g>}
      <Pop s={s} t={39.2} x={1250} y={880}><Label text="SMALL SERVICE → RECURRING" size={40} c="#5fd38a" /></Pop></Layer></Cam>; };

export const KS2: React.FC = () => { const s = useS(); const ang = pr(s, 47.0, 1.2, eio);
  return <Cam keys={[{ t: 42.3, x: 960, y: 540, z: 1.0 }, { t: 69.1, x: 960, y: 540, z: 1.04 }]}>
    <WorkSet s={s} pal="teal" win={false} />
    <Photo src={mimg("sharpener2.jpg")} x={420} y={420} w={440} h={440} s={s} t={42.6} contain rot={-2} />
    <Layer><Price s={s} t={43.6} x={1000} y={240} label="BELT / WHEEL + ANGLE GUIDE" v="$50–$200" c="#3dc2b0" />
      <g transform="translate(1250,300)">{s > 47 && <><path d={`M0,0 L${180},0`} stroke="#fff" strokeWidth={6} /><path d={`M0,0 L${180 * Math.cos(-ang * 0.3)},${180 * Math.sin(-ang * 0.3)}`} stroke="#ffcf3f" strokeWidth={10} strokeLinecap="round" /><path d="M120,0 A120,120 0 0 0 115,-35" stroke="#ff7a9a" strokeWidth={6} fill="none" opacity={ang} /><T x={90} y={70} size={40} c="#ffcf3f">SAME ANGLE</T></>}</g>
      <Hand x={1400} y={430} size={36} s={s} t={50} color="#fff">takes hand sharpeners years</Hand>
      <Price s={s} t={55.0} x={1000} y={560} label="PER KNIFE" v="$5–$15" />
      {s > 58.4 && Array.from({ length: 6 }, (_, i) => <g key={i} transform={`translate(${280 + i * 110},${TABLE_Y + 20}) rotate(-80) scale(${pop(s, 58.4 + i * 0.15) * 0.55})`}><Knife /></g>)}
      <Pop s={s} t={64.0} x={1350} y={800}><g><circle cx={-30} r={24} fill="none" stroke={INK} strokeWidth={8} /><circle cx={30} r={24} fill="none" stroke={INK} strokeWidth={8} /><path d="M-14,-18 L60,-90 M14,-18 L-60,-90" stroke="#9aa6b8" strokeWidth={10} strokeLinecap="round" /></g><g transform="translate(0,80)"><Label text="SALONS" size={32} c="#fff" /></g></Pop>
      <Pop s={s} t={65.6} x={1640} y={800}><Label text="BUTCHER SHOPS" size={32} c="#fff" /></Pop></Layer></Cam>; };

// ===================== #21 KEY DUPLICATOR =====================
export const KY1: React.FC = () => { const s = useS(); const p = pr(s, 77.2, 5.0);
  return <Cam keys={[{ t: 69.1, x: 960, y: 560, z: 1.0 }, { t: 92.7, x: 960, y: 560, z: 1.04 }]}>
    <WorkSet s={s} pal="mustard" />
    <Layer>{D({ x: 1680, poses: [[69.1, "idle"], [72.4, "point"], [77, "leanIn"], [83.4, "point"]], exprs: [[69.1, "happy"], [77, "focused"], [83.4, "happy"]], id: "ky1d", flip: true })}</Layer><Table />
    {s < 76.8 && <Photo src={mimg("key2.jpg")} x={700} y={520} w={600} h={480} s={s} t={70.4} contain rot={-2} />}
    {s >= 83.2 && <Photo src={mimg("key1.jpg")} x={420} y={470} w={420} h={480} s={s} t={83.3} contain rot={-3} />}
    <Layer><MachineCard s={s} t={69.2} n={21} name="KEY DUPLICATING MACHINE" c="#ff9a3d" />
      {s >= 76.8 && s < 83.2 && <g><g transform="translate(700,380)"><Key /><path d={`M${p * 150},40 l-10,-20 l20,0Z`} fill="#e8344a" /></g><g transform="translate(700,600)"><Key c="#c9ced6" /><circle cx={p * 150} cy={50} r={28} fill="#9aa6b8" stroke={INK} strokeWidth={6} transform={`rotate(${s * 600} ${p * 150} 50)`} /></g>
        <Pop s={s} t={77.4} x={1150} y={380}><Label text="TRACER FOLLOWS" size={36} c="#fff" /></Pop><Pop s={s} t={80.0} x={1150} y={600}><Label text="WHEEL COPIES" size={36} c="#fff" /></Pop></g>}
      <Price s={s} t={83.6} x={1050} y={300} label="BENCHTOP MACHINE" v="$150–$300" c="#ff9a3d" />
      <Pop s={s} t={86.6} x={1050} y={520}><Label text="BLANK KEY = PENNIES" size={36} c="#fff" /></Pop><Price s={s} t={88.6} x={1050} y={720} label="BASIC COPY" v="$2–$5" sz={0.85} /></Layer></Cam>; };

export const KY2: React.FC = () => { const s = useS(); const house = s > 111.8;
  return <AbsoluteFill><Board s={s} c1="#2e4a8a" c2="#101c40" />
    <Layer><Pop s={s} t={92.9} x={960} y={150}><Label text="IT LOST PART OF ITS MARKET" size={54} c="#ffcf3f" /></Pop>
      {!house ? <g><Pop s={s} t={96.6} x={520} y={460} sc={1.4}><Key chip /></Pop><Glow cx={480} cy={460} r={100} color="#3dd6f5" o={0.3 + 0.1 * Math.sin(s * 6)} /><Pop s={s} t={98.6} x={560} y={640}><Label text="TRANSPONDER CHIP · LATE '90s" size={36} c="#3dd6f5" /></Pop>
        <Pop s={s} t={101.4} x={1300} y={440}><path d="M-200,40 L-200,-40 Q-200,-80 -160,-80 L-80,-130 L100,-130 L180,-80 L200,-80 L200,40Z" fill="#e8344a" stroke={INK} strokeWidth={8} /><circle cx={-110} cy={50} r={44} fill="#2a2a32" stroke={INK} strokeWidth={8} /><circle cx={110} cy={50} r={44} fill="#2a2a32" stroke={INK} strokeWidth={8} /></Pop><Cross s={s} t={103.6} x={1480} y={330} r={46} />
        <Pop s={s} t={104.0} x={1300} y={620}><Label text="NOT PROGRAMMED = WON'T START" size={34} c="#fff" /></Pop>
        <Price s={s} t={106.6} x={960} y={850} label="CAR KEY COPY · LOCKSMITH / DEALER" v="$100+" c="#e8344a" /></g>
      : <g><Pop s={s} t={112.0} x={520} y={500} sc={1.3}><Key /></Pop><Pop s={s} t={112.6} x={960} y={500}><g><path d="M-60,-30 Q-60,-110 0,-110 Q60,-110 60,-30" stroke="#9aa6b8" strokeWidth={22} fill="none" /><rect x={-80} y={-40} width={160} height={130} rx={18} fill="#ffcf3f" stroke={INK} strokeWidth={8} /></g></Pop>
        <Pop s={s} t={113.4} x={1400} y={500}><rect x={-120} y={-120} width={240} height={240} rx={10} fill="#bfe8ff" stroke={INK} strokeWidth={8} /><rect x={-100} y={-60} width={200} height={20} fill={INK} opacity={0.3} /></Pop>
        <Pop s={s} t={112.4} x={960} y={760}><Label text="HOUSE KEYS · PADLOCKS · OFFICES" size={44} c="#fff" /></Pop><Pop s={s} t={116.6} x={960} y={880}><Label text="HUGE VOLUME, LOWER PRICES" size={44} c="#5fd38a" /></Pop></g>}</Layer></AbsoluteFill>; };

// ===================== #22 HEADLIGHT POLISHER =====================
export const HL1: React.FC = () => { const s = useS(); const y = pr(s, 131.0, 3.0);
  return <Cam keys={[{ t: 120.2, x: 960, y: 560, z: 1.0 }, { t: 146.1, x: 960, y: 560, z: 1.04 }]}>
    <WorkSet s={s} pal="navy" win={false} />
    <Layer>{D({ x: 1700, poses: [[120.2, "idle"], [123, "point"], [131, "holdLook"]], exprs: [[120.2, "happy"], [131, "worried"]], id: "hl1d", flip: true })}</Layer><Table />
    {s >= 134.8 && <Photo src={mimg("headlight.jpg")} x={560} y={480} w={640} h={400} s={s} t={135.0} rot={-2} />}
    <Layer><MachineCard s={s} t={120.3} n={22} name="HEADLIGHT POLISHER" c="#7fc8ff" />
      {s < 134.8 && <g><g transform="translate(700,500)"><Headlight yellow={y} /></g><Pop s={s} t={123.2} x={700} y={330}><Label text="NOT DIRTY INSIDE" size={40} c="#fff" /></Pop>
        <Pop s={s} t={126.4} x={1200} y={420}><Label text="POLYCARBONATE + UV COATING" size={34} c="#7fc8ff" /></Pop><Pop s={s} t={131.0} x={1200} y={540}><Label text="SUN BREAKS IT DOWN → OXIDIZES" size={34} c="#e0a93a" /></Pop></g>}
      <Price s={s} t={140.2} x={1250} y={330} label="ORBITAL POLISHER" v="$60–$150" c="#3d8ad6" /><Price s={s} t={143.8} x={1250} y={580} label="KITS" v="< $30" sz={0.85} c="#ff9a3d" /></Layer></Cam>; };

export const HL2: React.FC = () => { const s = useS(); const re = pr(s, 157, 4);
  return <AbsoluteFill><Board s={s} c1="#3d8ad6" c2="#14306a" />
    <Layer><Pop s={s} t={146.3} x={960} y={150}><Label text="GOOD JOB vs. A FUTURE COMPLAINT" size={52} c="#ffcf3f" /></Pop>
      {s < 166.6 ? <g><g transform="translate(540,470)"><Headlight yellow={re} shine={re < 0.3} /></g><Pop s={s} t={151.4} x={540} y={680}><Label text="SANDING REMOVES PROTECTION" size={34} c="#fff" /></Pop>
        <g transform="translate(1340,470)"><Headlight shine /><rect x={-210} y={-140} width={420} height={260} rx={30} fill="none" stroke="#5fd38a" strokeWidth={10} opacity={pr(s, 163.8, 0.5)} /></g>
        <Pop s={s} t={158.0} x={600} y={800}><Label text="NO UV SEAL → YELLOW AGAIN" size={36} c="#ff7a9a" /></Pop><Pop s={s} t={163.8} x={1340} y={680}><Label text="+ UV SEALANT ✓" size={40} c="#5fd38a" /></Pop></g>
      : <g><g transform="translate(560,500) scale(0.9)"><Headlight shine /></g><g transform="translate(1360,500) scale(0.9)"><Headlight shine /></g>
        <Pop s={s} t={167.2} x={560} y={720}><Label text="$" size={70} c="#fff" /></Pop><Pop s={s} t={168.2} x={1360} y={720}><Label text="$$$" size={70} c="#5fd38a" /></Pop><Hand x={960} y={880} size={44} s={s} t={169.4} color="#fff">identical on day one</Hand></g>}</Layer></AbsoluteFill>; };

// ===================== #23 PRESSURE WASHER =====================
export const PW1: React.FC = () => { const s = useS(); const clean = pr(s, 177.2, 4.0);
  return <Cam keys={[{ t: 172.7, x: 960, y: 560, z: 1.0 }, { t: 197.6, x: 960, y: 560, z: 1.04 }]}>
    <WorkSet s={s} pal="teal" win={false} />
    <Layer>{D({ x: 1720, poses: [[172.7, "idle"], [176, "point"], [189.8, "shrug"]], exprs: [[172.7, "happy"], [189.8, "smirk"]], id: "pw1d", flip: true })}</Layer><Table />
    {s < 183.4 && <Photo src={mimg("washer.jpg")} x={400} y={500} w={420} h={460} s={s} t={173.6} contain rot={-3} />}
    <Layer><MachineCard s={s} t={172.8} n={23} name="ELECTRIC PRESSURE WASHER" c="#5fd38a" />
      {s < 183.4 && <g transform="translate(1100,480)"><rect x={-260} y={-150} width={520} height={300} rx={14} fill="#c9b08a" stroke={INK} strokeWidth={8} /><rect x={-260} y={-150} width={520 * clean} height={300} fill="#f0e6d0" /><rect x={-260} y={-150} width={520} height={300} rx={14} fill="none" stroke={INK} strokeWidth={8} /><T x={0} y={14} size={40}>DRIVEWAY</T></g>}
      {s >= 183.4 && <g><g transform={`translate(460,${TABLE_Y - 20})`}><Washer s={s} spray /></g><Price s={s} t={184.0} x={1200} y={300} label="COMPACT ELECTRIC" v="$100–$200" c="#5fd38a" />
        {[["ELECTRIC", 0.45, "#5fd38a", 190.0], ["GAS (PRO)", 1, "#ff9a3d", 191.6]].map(([l, v, c, t], i) => s >= (t as number) && <g key={i} transform={`translate(950,${560 + i * 110})`}><rect x={0} y={-36} width={520 * (v as number) * pr(s, t as number, 0.5)} height={70} rx={14} fill={c as string} stroke={INK} strokeWidth={6} /><T x={-20} y={12} size={34} c="#fff" a="end">{l as string}</T></g>)}
        <Pop s={s} t={190.4} x={1200} y={460}><Label text="PRESSURE + WATER FLOW" size={34} c="#fff" /></Pop></g>}</Layer></Cam>; };

export const PW2: React.FC = () => { const s = useS();
  return <AbsoluteFill><Board s={s} c1="#2fb8a8" c2="#0f3b40" />
    <Layer>{["PATIOS", "CARS", "OUTDOOR FURNITURE", "SMALL SIDING"].map((l, i) => <g key={l}><Pop s={s} t={198.4 + i * 1.4} x={420} y={260 + i * 110}><Label text={l} size={40} c="#fff" /></Pop><Check s={s} t={198.8 + i * 1.4} x={700} y={260 + i * 110} r={34} /></g>)}
      <g transform="translate(1300,330)"><Clock s={s} r={90} speed={4} /></g><Pop s={s} t={205.0} x={1300} y={500}><Label text="LARGE SURFACES = SLOW" size={40} c="#ff7a9a" /></Pop>
      <Pop s={s} t={208.8} x={1300} y={640}><Label text="GROWING → BIGGER EQUIPMENT" size={38} c="#ffcf3f" /></Pop>
      <Pop s={s} t={214.0} x={960} y={880}><g><rect x={-420} y={-70} width={840} height={140} rx={10} fill="#5a6474" stroke={INK} strokeWidth={7} />{Array.from({ length: 8 }, (_, i) => <rect key={i} x={-400 + i * 105} y={-60} width={10} height={120} fill="#fff" opacity={0.7} />)}<T x={0} y={14} size={40} c="#fff">PARKING LOT</T></g></Pop><Cross s={s} t={215.6} x={1420} y={830} r={50} /></Layer></AbsoluteFill>; };

export const CTA2: React.FC = () => { const s = useS(); const click = s > 230.6;
  return <Cam keys={[{ t: 219.9, x: 960, y: 540, z: 1.0 }, { t: 232.7, x: 960, y: 540, z: 1.05 }]}>
    <WorkSet s={s} pal="violet" />
    <Layer>{D({ x: 520, poses: [[219.9, "point"], [224.2, "holdLook"], [228.5, "point"], [230.6, "shrug"]], exprs: [[219.9, "happy"], [224.2, "smirk"], [230.6, "laugh"]], id: "cta2d" })}</Layer><Table />
    <Layer><g transform="translate(1250,250)"><rect x={-420} y={-40} width={840} height={80} rx={40} fill="#fff6dc" stroke={INK} strokeWidth={8} /><rect x={-420} y={-40} width={840 * (23 / 30) * pr(s, 220.2, 1.2)} height={80} rx={40} fill="#5fd38a" stroke={INK} strokeWidth={8} /><T x={0} y={14} size={40}>23 / 30</T></g>
      <Pop s={s} t={224.4} x={1580} y={470}><circle r={80} fill="#6a5acd" stroke={INK} strokeWidth={8} /><T x={0} y={30} size={90} c="#ffcf3f">?</T></Pop><Pop s={s} t={225.4} x={1580} y={600}><Label text="#30 IS COMING" size={34} c="#fff" /></Pop>
      <Pop s={s} t={228.6} x={1100} y={500}><rect x={-260} y={-70} width={520} height={140} rx={36} fill={click ? "#8a8a96" : "#e8344a"} stroke={INK} strokeWidth={9} /><T x={0} y={22} size={56} c="#fff">{click ? "SUBSCRIBED" : "SUBSCRIBE"}</T></Pop>
      {click && <g transform="translate(1220,560)"><path d="M0,0 L0,70 L18,54 L32,84 L44,78 L30,48 L54,48Z" fill="#fff" stroke={INK} strokeWidth={5} /></g>}</Layer></Cam>; };

// ===================== #24 OZONE =====================
export const OZ1: React.FC = () => { const s = useS();
  return <Cam keys={[{ t: 232.7, x: 960, y: 560, z: 1.0 }, { t: 253.7, x: 960, y: 560, z: 1.05 }]}>
    <WorkSet s={s} pal="navy" win={false} />
    <Layer>{D({ x: 1700, poses: [[232.7, "idle"], [235.8, "point"], [249.3, "holdLook"]], exprs: [[232.7, "neutral"], [249.3, "focused"]], id: "oz1d", flip: true })}</Layer><Table />
    <Photo src={mimg("ozone.jpg")} x={430} y={470} w={460} h={460} s={s} t={234.4} contain rot={-2} />
    <Layer><MachineCard s={s} t={232.8} n={24} name="OZONE GENERATOR" c="#3dd6f5" />
      {[["SMOKE", 236.6], ["MILDEW", 237.8], ["PETS", 239.0]].map(([l, t], i) => <Pop key={i} s={s} t={t as number} x={900 + i * 230} y={330}><Label text={l as string} size={36} c="#fff" /></Pop>)}
      <Price s={s} t={242.0} x={1050} y={530} label="OZONE GENERATOR" v="$60–$150" c="#3d8ad6" sz={0.9} />
      <Pop s={s} t={249.6} x={1100} y={760}><Label text="⚠ NEEDS AN EXPLANATION" size={42} c="#ffcf3f" /></Pop></Layer></Cam>; };

export const OZ2: React.FC = () => { const s = useS(); const stage = s < 268 ? 0 : s < 283.4 ? 1 : 2; const win = pr(s, 289.1, 0.8, eio);
  return <AbsoluteFill><Board s={s} c1={stage === 1 ? "#6a2a3a" : "#2e4a8a"} c2={stage === 1 ? "#2a0e18" : "#101c40"} />
    <Layer><Pop s={s} t={253.8} x={960} y={140}><Label text="OZONE IS A TOXIC GAS" size={60} c="#ff7a9a" /></Pop>
      {stage === 0 && <g><Pop s={s} t={256.2} x={960} y={330}><rect x={-520} y={-70} width={1040} height={140} rx={20} fill="#fff" stroke={INK} strokeWidth={8} /><T x={0} y={-10} size={34}>ENVIRONMENTAL PROTECTION AGENCY (EPA)</T><T x={0} y={40} size={30} c="#e8344a">irritates airways · worsens asthma · can damage lungs</T></Pop>
        <Pop s={s} t={262.4} x={960} y={600}><Label text="NO FEDERAL APPROVAL FOR OCCUPIED SPACES" size={44} c="#ffcf3f" /></Pop></g>}
      {stage === 1 && <g><Pop s={s} t={268.4} x={560} y={500}><g><path d="M-180,0 L0,-150 L180,0 L180,180 L-180,180Z" fill="#9aa6b8" stroke={INK} strokeWidth={9} strokeLinejoin="round" /><rect x={-40} y={80} width={80} height={100} fill="#5a3a1a" stroke={INK} strokeWidth={6} /></g></Pop><Smoke s={s} x={560} y={350} n={5} c="#7a7a88" o={0.5} />
        <Pop s={s} t={271.0} x={560} y={800}><Label text="UNOCCUPIED: ODORS ✓" size={40} c="#5fd38a" /></Pop>
        <Pop s={s} t={275.2} x={1360} y={460}><g>{[0, 1].map((i) => <g key={i} transform={`translate(${(i - 0.5) * 140},0)`}><circle cy={-60} r={44} fill="#fbfaf6" stroke={INK} strokeWidth={6} /><rect x={-40} y={-14} width={80} height={110} rx={30} fill="#7fc8ff" stroke={INK} strokeWidth={6} /></g>)}</g></Pop><Cross s={s} t={275.6} x={1520} y={350} r={50} />
        <Pop s={s} t={276.4} x={1360} y={700}><Label text="NOT SAFE WITH PEOPLE INSIDE" size={36} c="#ff7a9a" /></Pop><Pop s={s} t={279.6} x={1360} y={800}><Label text="NOT FOR EVERYDAY USE IN LIVED-IN SPACES" size={28} c="#fff" /></Pop></g>}
      {stage === 2 && <g><g transform="translate(700,560)"><rect x={-300} y={-220} width={600} height={440} rx={14} fill="#f0e6d0" stroke={INK} strokeWidth={9} /><rect x={140} y={-160} width={130} height={170} fill="#bfe8ff" stroke={INK} strokeWidth={7} />
          <path d={`M140,-160 L${140 + 130 * (1 - win * 0.8)},${-160 + 20 * win} L${140 + 130 * (1 - win * 0.8)},${10 - 20 * win} L140,10Z`} fill="#d9b382" stroke={INK} strokeWidth={5} /><T x={-80} y={20} size={40} c="#9aa6b8">EMPTY ROOM</T></g>
        {[["NO PEOPLE", 286.8], ["NO PETS", 287.6], ["NO PLANTS", 288.3]].map(([l, t], i) => <Pop key={i} s={s} t={t as number} x={1400} y={380 + i * 100}><Label text={l as string} size={38} c="#fff" /></Pop>)}
        <Pop s={s} t={289.2} x={1400} y={700}><Label text="THEN: AIR IT OUT" size={40} c="#5fd38a" /></Pop><Pop s={s} t={291.0} x={960} y={950}><Label text="CHEAP MACHINE · MAXIMUM CARE" size={46} c="#ffcf3f" /></Pop></g>}</Layer></AbsoluteFill>; };

// ===================== #25 PHOTO PRINTER =====================
export const PP1: React.FC = () => { const s = useS(); const out = pr(s, 305.0, 3.0);
  return <Cam keys={[{ t: 296.7, x: 960, y: 560, z: 1.0 }, { t: 322.3, x: 960, y: 560, z: 1.05 }]}>
    <WorkSet s={s} pal="coral" />
    <Layer>{D({ x: 1700, poses: [[296.7, "idle"], [300, "holdLook"], [308.7, "point"]], exprs: [[296.7, "happy"], [300, "laugh"], [308.7, "happy"]], id: "pp1d", flip: true })}</Layer><Table />
    <Layer><MachineCard s={s} t={296.8} n={25} name="PORTABLE PHOTO PRINTER" c="#ff9ab4" />
      <g transform={`translate(560,${TABLE_Y + 6}) scale(1.3)`}><PhotoPrinter out={out} /></g><Pop s={s} t={304.0} x={300} y={500}><Phone /></Pop>
      {s > 304.4 && [0, 1, 2].map((i) => <path key={i} d={`M${370 + i * 30},${450 - i * 10} q30,-30 0,-60`} stroke="#fff" strokeWidth={8} fill="none" opacity={0.5 + 0.5 * Math.sin(s * 6 - i)} />)}
      <Pop s={s} t={301.0} x={560} y={330}><Label text="A PRINT ON THE SPOT" size={40} c="#fff" /></Pop>
      <Price s={s} t={310.4} x={1150} y={300} label="CANON SELPHY CP1500" v="~$150" c="#ff9ab4" sz={0.9} />
      <Pop s={s} t={314.2} x={1150} y={500}><Label text="INK + PAPER: 108 PHOTOS ≈ $40" size={34} c="#fff" /></Pop>
      <Price s={s} t={319.0} x={1150} y={700} label="PER PHOTO" v="≈ 37¢" c="#5fd38a" sz={0.9} /></Layer></Cam>; };

export const PP2: React.FC = () => { const s = useS();
  return <Cam keys={[{ t: 322.3, x: 960, y: 540, z: 1.0 }, { t: 343.0, x: 960, y: 540, z: 1.04 }]}>
    <Layer><rect width={1920} height={1080} fill="#3a1858" />{Array.from({ length: 30 }, (_, i) => <circle key={i} cx={rnd(i) * 1920} cy={rnd(i + 4) * 500} r={6} fill={["#ffcf3f", "#ff7a9a", "#7fc8ff"][i % 3]} opacity={0.4 + 0.4 * Math.sin(s * 3 + i)} />)}<rect y={830} width={1920} height={250} fill="#2a1240" /></Layer>
    <Layer>{[0, 1, 2, 3].map((i) => <Actor key={i} x={300 + i * 230} y={DG(84)} R={84} L={GUEST(["#ff7a9a", "#7fc8ff", "#ffcf3f", "#5fd38a"][i], (["bob", "spiky", "side", "swoop"] as const)[i])} poses={[[0, i % 2 ? "holdLook" : "idle"]]} exprs={[[0, "laugh"]]} id={`pp2g${i}`} />)}
      {[0, 1, 2, 3].map((i) => <Pop key={i} s={s} t={326 + i * 0.4} x={300 + i * 230} y={500}><rect x={-50} y={-38} width={100} height={76} fill="#fff" stroke={INK} strokeWidth={5} /><rect x={-42} y={-30} width={84} height={50} fill="#7fc8ff" /></Pop>)}
      <rect y={830} width={1920} height={250} fill="#2a1240" />
      <Pop s={s} t={325.8} x={760} y={180}><Label text="WEDDING · SWEET SIXTEEN" size={48} c="#ffcf3f" /></Pop>
      <Pop s={s} t={330.6} x={1500} y={400}><Label text="PACKAGE: FRAME + BOOTH" size={40} c="#fff" /></Pop>
      <Pop s={s} t={336.6} x={1500} y={560}><Label text="NOT THE PAPER…" size={40} c="#ff7a9a" /></Pop><Pop s={s} t={339.0} x={1500} y={680}><Label text="…PRINTING ALL PARTY LONG" size={40} c="#5fd38a" /></Pop></Layer></Cam>; };

// ===================== #26 COLD SPARKS =====================
export const SP1: React.FC = () => { const s = useS();
  return <Cam keys={[{ t: 343.0, x: 960, y: 540, z: 1.0 }, { t: 363.6, x: 960, y: 540, z: 1.05 }]}>
    <Layer><rect width={1920} height={1080} fill="#1a1028" /><rect y={830} width={1920} height={250} fill="#120a1c" /></Layer>
    {s < 356.8 && <><Photo src={mimg("spark2.jpg")} x={480} y={500} w={600} h={460} s={s} t={344.4} rot={-2} /></>}
    <Layer><MachineCard s={s} t={343.1} n={26} name="COLD SPARK MACHINE" c="#ffcf3f" />
      {s < 356.8 && <g><Pop s={s} t={346.6} x={1300} y={380}><Label text="LOOKS LIKE FIREWORKS…" size={40} c="#fff" /></Pop><Pop s={s} t={351.8} x={1300} y={500}><Label text="HEATED METAL POWDER" size={40} c="#ffcf3f" /></Pop><Pop s={s} t={353.6} x={1300} y={620}><Label text="TINY PARTICLES · COOL FAST" size={40} c="#7fc8ff" /></Pop></g>}
      {s >= 356.8 && <g><g transform="translate(420,830)"><SparkBox s={s} on /></g><g transform="translate(1500,830)"><SparkBox s={s + 0.4} on /></g>
        <Actor x={880} y={DG(96)} R={96} L={DAVID} poses={[[0, "holdLook"]]} exprs={[[0, "happy"]]} id="sp1a" /><Actor x={1060} y={DG(90)} R={90} L={GUEST("#ffffff", "bob", "#3a2a20")} poses={[[0, "holdLook"]]} exprs={[[0, "laugh"]]} id="sp1b" flip />
        <rect y={830} width={1920} height={250} fill="#120a1c" /><Pop s={s} t={357.4} x={960} y={340}><Label text="FIRST DANCE · GRAND ENTRANCE" size={46} c="#ffcf3f" /></Pop><Pop s={s} t={360.4} x={960} y={450}><Label text="WHERE PYROTECHNICS AREN'T ALLOWED" size={34} c="#fff" /></Pop></g>}</Layer></Cam>; };

export const SP2: React.FC = () => { const s = useS(); const rules = s > 384.8;
  return <Cam keys={[{ t: 363.6, x: 960, y: 540, z: 1.0 }, { t: 396.7, x: 960, y: 540, z: 1.04 }]}>
    <WorkSet s={s} pal="violet" win={false} />
    {!rules && <Photo src={mimg("spark1.jpg")} x={400} y={500} w={460} h={460} s={s} t={364.0} contain rot={-3} />}
    <Layer>{D({ x: 1720, poses: [[363.6, "point"], [371, "holdLook"], [384.9, "shrug"]], exprs: [[363.6, "happy"], [371, "smirk"], [384.9, "focused"]], id: "sp2d", flip: true })}</Layer><Table />
    <Layer>{!rules ? <g><Stamp s={s} t={369.2} x={1230} y={210} text="RENTED, NOT SOLD" size={50} c="#5fd38a" />
        <Price s={s} t={371.4} x={900} y={430} label="UNIT FROM" v="~$150" c="#ff9ab4" sz={0.85} /><Price s={s} t={375.2} x={1300} y={430} label="RENTAL / DAY OR EVENT" v="$150–$500" c="#5fd38a" sz={0.85} />
        <Pop s={s} t={380.2} x={1100} y={680}><Label text="+ POWDER · SETUP · OPERATION" size={40} c="#ffcf3f" /></Pop></g>
      : <g><Pop s={s} t={385.0} x={760} y={200}><Label text="DOESN'T BURN ≠ NO RULES" size={52} c="#ff7a9a" /></Pop>
        {[["PERMITS", 389.8], ["MINIMUM DISTANCES", 391.2], ["TRAINED OPERATOR", 392.6]].map(([l, t], i) => <Pop key={i} s={s} t={t as number} x={760} y={380 + i * 110}><Label text={l as string} size={42} c="#fff" /></Pop>)}
        <Hand x={760} y={760} size={42} s={s} t={394.2} color="#ffcf3f">varies from venue to venue</Hand></g>}</Layer></Cam>; };

// ===================== OWN BRAND =====================
export const TB: React.FC = () => { const s = useS();
  return <Cam keys={[{ t: 396.7, x: 960, y: 560, z: 1.0 }, { t: 405.8, x: 960, y: 560, z: 1.06 }]}>
    <WorkSet s={s} pal="coral" />
    <Layer>{D({ x: 1650, poses: [[396.7, "point"], [400.6, "holdLook"]], exprs: [[396.7, "happy"], [400.6, "smirk"]], id: "tbd", flip: true })}</Layer><Table />
    <Layer><Title x={760} y={240} size={110} s={s} t={397.0} color="#ffcf3f">YOUR OWN BRAND</Title>
      <Pop s={s} t={400.8} x={420} y={TABLE_Y - 80}><Candle lit s={s} /></Pop><Pop s={s} t={401.4} x={760} y={TABLE_Y - 40}><Soap c="#c08aff" /></Pop><Pop s={s} t={402.0} x={1060} y={TABLE_Y - 60}><Tube /></Pop>
      <Pop s={s} t={403.4} x={760} y={430}><g><path d="M-120,-40 L100,-40 L140,0 L100,40 L-120,40Z" fill="#fff6dc" stroke={INK} strokeWidth={6} /><T x={-10} y={12} size={32} f={S.hand}>handmade</T></g></Pop></Layer></Cam>; };

// ===================== #27 CANDLE MELTER =====================
export const CN1: React.FC = () => { const s = useS(); const photos = s > 423.9;
  return <Cam keys={[{ t: 405.8, x: 960, y: 540, z: 1.0 }, { t: 438.4, x: 960, y: 540, z: 1.04 }]}>
    {!photos ? <Board s={s} c1="#e8735a" c2="#5a1f2a" /> : <WorkSet s={s} pal="mustard" win={false} />}
    {photos && <><Photo src={mimg("melter2.jpg")} x={420} y={460} w={460} h={400} s={s} t={424.2} contain rot={-3} /><Photo src={mimg("melter1.jpg")} x={880} y={480} w={380} h={380} s={s} t={425.0} contain rot={3} /></>}
    <Layer>{!photos ? <g><MachineCard s={s} t={405.9} n={27} name="CANDLE WAX MELTER" c="#ff9ab4" />
        <g transform="translate(560,560)"><Pie p={0.35 * pr(s, 412, 1.2)} c1="#e8344a" c2="#ffcf3f" /></g><Pop s={s} t={413.0} x={560} y={790}><Label text="≈35% IN THE HOLIDAY SEASON" size={36} c="#fff" /></Pop><Hand x={560} y={870} size={34} s={s} t={414} color="#ffe08a">National Candle Association</Hand>
        <Pop s={s} t={420.4} x={1340} y={520}><rect x={-300} y={-90} width={600} height={180} rx={20} fill="#fff6dc" stroke={INK} strokeWidth={8} /><T x={0} y={-10} size={40}>US MARKET</T><T x={0} y={56} size={60} c="#2fa85a">≈ $3 BILLION / YR</T></Pop>
        <Pop s={s} t={418.4} x={1340} y={720}><Label text="INDUSTRY ESTIMATES · VARY BY FIRM & YEAR" size={30} c="#fff" /></Pop></g>
      : <g><Pop s={s} t={425.6} x={1350} y={260}><Label text="THERMOSTAT · STEADY TEMP" size={40} c="#fff" /></Pop><Pop s={s} t={429.6} x={1350} y={370}><Label text="SPOUT → POUR" size={40} c="#ffcf3f" /></Pop>
        <Price s={s} t={434.2} x={1350} y={580} label="DEPENDS ON CAPACITY" v="$30 – $300+" c="#ff9ab4" sz={0.9} /></g>}</Layer></Cam>; };

export const CN2: React.FC = () => { const s = useS(); const g = pr(s, 441.8, 1.0, eio);
  return <Cam keys={[{ t: 438.4, x: 960, y: 560, z: 1.0 }, { t: 453.1, x: 960, y: 560, z: 1.05 }]}>
    <WorkSet s={s} pal="coral" win={false} />
    <Layer>{D({ x: 1700, poses: [[438.4, "point"], [443.3, "holdLook"], [449, "shrug"]], exprs: [[438.4, "focused"], [443.3, "happy"], [449, "smirk"]], id: "cn2d", flip: true })}</Layer><Table />
    <Layer><Pop s={s} t={438.6} x={420} y={TABLE_Y - 100} sc={1.4}><Candle lit s={s} c="#c08aff" /></Pop>
      {s > 439 && <g transform="translate(900,300)"><rect x={0} y={0} width={140} height={60} rx={10} fill="#f4ecd8" stroke={INK} strokeWidth={6} /><T x={-20} y={42} size={34} c="#fff" a="end">WAX</T>
        <rect x={0} y={110} width={140 + 380 * g} height={60} rx={10} fill="#ff7a9a" stroke={INK} strokeWidth={6} /><T x={-20} y={152} size={34} c="#fff" a="end">FRAGRANCE</T></g>}
      <Pop s={s} t={444.0} x={1150} y={560}><Label text="THE BIGGEST COST" size={44} c="#ffcf3f" /></Pop>
      {s > 448.4 && <g transform="translate(1150,760)"><circle r={80} fill="none" stroke="#5fd38a" strokeWidth={12} strokeDasharray="320 180" transform={`rotate(${s * 120})`} /><T x={0} y={12} size={28} c="#fff">BUY AGAIN</T></g>}
      <Hand x={600} y={860} size={40} s={s} t={450.4} color="#fff">no smell, no repeat purchase</Hand></Layer></Cam>; };

// ===================== #28 SOAP =====================
export const SO1: React.FC = () => { const s = useS(); const cure = pr(s, 462, 6, (t) => t);
  return <Cam keys={[{ t: 453.1, x: 960, y: 540, z: 1.0 }, { t: 474.6, x: 960, y: 540, z: 1.04 }]}>
    <WorkSet s={s} pal="violet" win={false} />
    <Photo src={mimg("soap1.jpg")} x={420} y={480} w={460} h={460} s={s} t={454.0} contain rot={-3} />
    <Layer>{D({ x: 1720, poses: [[453.1, "idle"], [456.2, "point"], [461.3, "holdLook"]], exprs: [[453.1, "happy"], [461.3, "focused"]], id: "so1d", flip: true })}</Layer><Table />
    <Layer><MachineCard s={s} t={453.2} n={28} name="SOAP MOLD & CUTTER" c="#c08aff" />
      <Pop s={s} t={456.4} x={1100} y={330}><Label text="HIDDEN COST: WAITING TIME" size={40} c="#ffcf3f" /></Pop>
      <g transform="translate(1100,500)"><rect x={-300} y={-36} width={600} height={72} rx={36} fill="#fff6dc" stroke={INK} strokeWidth={7} /><rect x={-300} y={-36} width={600 * cure} height={72} rx={36} fill="#c08aff" stroke={INK} strokeWidth={7} /><T x={0} y={14} size={34}>CURING: 4–6 WEEKS</T></g>
      {[["HARDER", 470.4], ["GENTLER", 471.6], ["LASTS LONGER", 472.8]].map(([l, t], i) => <Pop key={i} s={s} t={t as number} x={880 + i * 230} y={680}><Label text={l as string} size={32} c="#5fd38a" /></Pop>)}</Layer></Cam>; };

export const SO2: React.FC = () => { const s = useS(); const cut = s > 480.9;
  return <Cam keys={[{ t: 474.6, x: 960, y: 540, z: 1.0 }, { t: 493.9, x: 960, y: 540, z: 1.04 }]}>
    {!cut ? <Board s={s} c1="#6a5acd" c2="#241a5a" /> : <WorkSet s={s} pal="teal" win={false} />}
    {cut && <Photo src={mimg("soap2.jpg")} x={420} y={480} w={480} h={480} s={s} t={481.0} contain rot={-2} />}
    <Layer>{!cut ? <g><Pop s={s} t={474.8} x={960} y={150}><Label text="MONEY TIED UP FOR A MONTH+" size={54} c="#ffcf3f" /></Pop>
        {[380, 620].map((y, r) => <g key={y}><rect x={360} y={y} width={1200} height={22} fill="#b9773f" stroke={INK} strokeWidth={6} />{Array.from({ length: 8 }, (_, i) => <g key={i} transform={`translate(${440 + i * 145},${y - 34}) scale(${pop(s, 475.4 + (r * 8 + i) * 0.08)})`}><Soap c={["#c08aff", "#ff9ab4", "#7fc8ff", "#5fd38a"][i % 4]} /></g>)}</g>)}
        <Pop s={s} t={477.6} x={960} y={840}><g><rect x={-60} y={-40} width={120} height={90} rx={12} fill="#ffcf3f" stroke={INK} strokeWidth={7} /><path d="M-36,-40 Q-36,-100 0,-100 Q36,-100 36,-40" stroke={INK} strokeWidth={12} fill="none" /><T x={0} y={24} size={44}>$</T></g></Pop></g>
      : <g><Price s={s} t={482.4} x={1200} y={280} label="SOAP CUTTER" v="$30–$80" c="#c08aff" sz={0.9} />
        <g transform="translate(1200,560)">{Array.from({ length: 6 }, (_, i) => <g key={i} transform={`translate(${(i - 2.5) * 110},0)`}><Soap c="#7fc8ff" even={s > 487} i={i} /></g>)}</g>
        <Pop s={s} t={487.0} x={1200} y={700}><Label text="SAME SIZE · SAME WEIGHT" size={40} c="#fff" /></Pop><Pop s={s} t={490.4} x={1200} y={810}><Label text="WHAT STORES WANT (WHOLESALE)" size={36} c="#5fd38a" /></Pop></g>}</Layer></Cam>; };

// ===================== #29 LIP BALM =====================
export const BA1: React.FC = () => { const s = useS(); const f = pr(s, 499.2, 4.0, eio); const scrape = pr(s, 503.4, 1.6, eio);
  return <Cam keys={[{ t: 493.9, x: 960, y: 560, z: 1.0 }, { t: 510.9, x: 960, y: 560, z: 1.05 }]}>
    <WorkSet s={s} pal="coral" win={false} />
    <Layer>{D({ x: 1720, poses: [[493.9, "idle"], [497, "leanIn"], [506.4, "point"]], exprs: [[493.9, "happy"], [497, "focused"], [506.4, "happy"]], id: "ba1d", flip: true })}</Layer><Table />
    {s < 498.8 && <Photo src={mimg("balm.jpg")} x={760} y={500} w={700} h={360} s={s} t={494.2} contain rot={-2} />}
    <Layer><MachineCard s={s} t={494.0} n={29} name="LIP BALM FILLING TRAY" c="#ff9ab4" />
      {s >= 498.8 && <g><g transform={`translate(700,${TABLE_Y - 60})`}>{Array.from({ length: 10 }, (_, i) => <g key={i} transform={`translate(${(i - 4.5) * 56},0)`}><Tube f={f} /></g>)}<rect x={-300} y={-40} width={600} height={30} rx={8} fill="#ff9ab4" stroke={INK} strokeWidth={6} opacity={0.9} />
          {scrape > 0 && scrape < 1 && <rect x={-300 + 600 * scrape - 30} y={-90} width={60} height={60} rx={8} fill="#5fd38a" stroke={INK} strokeWidth={5} />}</g>
        <Pop s={s} t={499.4} x={700} y={420}><Label text="ONE POUR · DOZENS OF TUBES" size={40} c="#fff" /></Pop>
        <Price s={s} t={506.6} x={1200} y={300} label="FILLING TRAY" v="$20–$40" c="#ff9ab4" sz={0.9} /><Pop s={s} t={508.8} x={1200} y={500}><Label text="ONE OF THE CHEAPEST" size={36} c="#5fd38a" /></Pop></g>}</Layer></Cam>; };

export const BA2: React.FC = () => { const s = useS(); const store = s > 522.4;
  return <AbsoluteFill><Board s={s} c1="#c06aa8" c2="#4a1a40" />
    <Layer><Pop s={s} t={511.0} x={960} y={150}><Label text="AN ISSUE ALMOST ALWAYS IGNORED" size={54} c="#ffcf3f" /></Pop>
      <Pop s={s} t={514.2} x={500} y={500} sc={2.2}><Tube /></Pop><Pop s={s} t={515.0} x={500} y={720}><Label text="LIP BALM = COSMETIC" size={40} c="#fff" /></Pop>
      <Pop s={s} t={516.6} x={1300} y={460}><rect x={-280} y={-150} width={560} height={300} rx={20} fill="#fff" stroke={INK} strokeWidth={8} /><T x={0} y={-80} size={40}>FDA LABELING</T>
        {["INGREDIENTS", "NET QUANTITY", "WHO MAKES IT"].map((l, i) => <T key={l} x={0} y={-10 + i * 54} size={32} c="#555">{l}</T>)}</Pop>
      <Pop s={s} t={520.4} x={1300} y={700}><Label text="EVEN WHEN MADE AT HOME" size={36} c="#ff7a9a" /></Pop>
      {store && <><Pop s={s} t={522.6} x={600} y={900}><Label text="CRAFT FAIR ONLY" size={40} c="#fff" /></Pop><Pop s={s} t={525.0} x={1300} y={900}><Label text="→ INTO A STORE" size={44} c="#5fd38a" /></Pop></>}</Layer></AbsoluteFill>; };

// ===================== #30 UPHOLSTERY EXTRACTOR =====================
export const EX1: React.FC = () => { const s = useS(); const lift = pr(s, 536.3, 0.6, eio); const stage2 = s > 542.3;
  return <Cam keys={[{ t: 529.2, x: 960, y: 560, z: 1.0 }, { t: 535.8, x: 960, y: 560, z: 1.12 }, { t: 537.5, x: 960, y: 540, z: 1.0 }, { t: 560.8, x: 960, y: 540, z: 1.04 }]} shake={[{ t: 536.4, amp: 14, dur: 0.4 }]}>
    {!stage2 ? <Spot s={s} x={960} c="#140f26" /> : <Board s={s} c1="#2fb8a8" c2="#0f3b40" />}
    <Layer>{!stage2 ? <g><rect x={0} y={860} width={1920} height={220} fill="#0e0a1c" />
        <g transform="translate(960,860)"><g transform={`scale(${s > 536.3 ? pop(s, 536.3) : 1})`}>{s > 536.3 && <Extractor s={s} on />}</g>
          {lift < 1 && <g transform={`translate(0,${-lift * 700})`} opacity={1 - lift}><path d="M-230,0 Q-250,-300 0,-330 Q250,-300 230,0Z" fill="#6a5acd" stroke={INK} strokeWidth={10} /><T x={0} y={-140} size={150} c="#ffcf3f">?</T></g>}</g>
        <Pop s={s} t={529.4} x={960} y={150}><Label text="#30 · THE ONE FROM THE START" size={54} c="#ffcf3f" /></Pop>
        {s > 536.5 && <Pop s={s} t={536.8} x={960} y={300}><Label text="SPRAY-AND-EXTRACT UPHOLSTERY CLEANER" size={44} c="#5fd38a" /></Pop>}
        <Glow cx={960} cy={650} r={300} color="#9affc8" o={0.2 * lift} /></g>
      : <g><g transform="translate(960,620)"><rect x={-500} y={-60} width={1000} height={260} rx={20} fill="#e0a93a" stroke={INK} strokeWidth={9} />
          {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${-460 + i * 80},-60 q20,130 0,260`} stroke="#c4862a" strokeWidth={8} fill="none" />)}
          {s < 546.9 ? <g>{Array.from({ length: 8 }, (_, i) => <circle key={i} cx={-60 + (i % 4) * 40} cy={-40 + pr(s, 543, 3) * 160 + Math.floor(i / 4) * 30} r={14} fill="#5a3a1a" />)}</g>
            : Array.from({ length: 8 }, (_, i) => { const k = pr(s, 551.0, 4.0); return <circle key={i} cx={-60 + (i % 4) * 40} cy={120 - k * 320 + Math.floor(i / 4) * 30} r={14} fill="#5a3a1a" opacity={1 - k * 0.9} />; })}</g>
        <Pop s={s} t={542.6} x={960} y={200}><Label text={s < 546.9 ? "SCRUBBING PUSHES DIRT DEEPER" : "SPRAYS IN + SUCKS BACK OUT"} size={50} c={s < 546.9 ? "#ff7a9a" : "#5fd38a"} /></Pop>
        {s > 549 && <><Arrow2 x1={700} y1={330} x2={860} y2={560} c="#7fc8ff" k={pr(s, 549.3, 0.6)} /><Arrow2 x1={1100} y1={560} x2={1260} y2={330} c="#5fd38a" k={pr(s, 553.4, 0.6)} /></>}
        <Pop s={s} t={557.0} x={960} y={960}><Label text="CLEAN + FAIRLY DRY, NOT SOAKED" size={44} c="#fff" /></Pop></g>}</Layer></Cam>; };

export const EX2: React.FC = () => { const s = useS(); const n = Math.floor(interpolate(s, [565.6, 568.6], [0, 50000], clamp));
  return <Cam keys={[{ t: 560.8, x: 960, y: 540, z: 1.0 }, { t: 584.7, x: 960, y: 540, z: 1.04 }]}>
    <WorkSet s={s} pal="teal" win={false} />
    <Photo src={mimg("extractor.jpg")} x={480} y={460} w={640} h={430} s={s} t={561.0} rot={-2} />
    <Layer>{D({ x: 1720, poses: [[560.8, "point"], [572, "holdLook"], [576.2, "point"]], exprs: [[560.8, "happy"], [572, "smirk"], [576.2, "laugh"]], id: "ex2d", flip: true })}</Layer><Table />
    <Layer><Pop s={s} t={561.4} x={1150} y={220}><Label text="BISSELL LITTLE GREEN · VIRAL" size={40} c="#5fd38a" /></Pop>
      {s > 565.4 && <Pop s={s} t={565.6} x={1150} y={380}><rect x={-280} y={-70} width={560} height={140} rx={20} fill="#fff6dc" stroke={INK} strokeWidth={8} /><T x={0} y={-6} size={56}>{n.toLocaleString("en-US")}+</T><T x={0} y={48} size={26} c="#555">purchases in a month (reported)</T></Pop>}
      <Price s={s} t={572.2} x={960} y={620} label="LITTLE GREEN" v="$80–$125" c="#5fd38a" sz={0.85} />
      <Price s={s} t={577.0} x={1460} y={620} label="PRO COUCH CLEANING" v="$100–$300" c="#3d8ad6" sz={0.85} />
      <Hand x={1220} y={830} size={36} s={s} t={580} color="#fff">per Angi & HomeGuide</Hand></Layer></Cam>; };

export const EX3: React.FC = () => { const s = useS(); const items: [string, number, React.ReactNode][] = [
  ["JUICE SPILL", 590.9, <g><path d="M-40,-60 L40,-60 L30,60 L-30,60Z" fill="#fff" stroke={INK} strokeWidth={6} transform="rotate(-40)" /><ellipse cx={30} cy={70} rx={60} ry={18} fill="#ff9a3d" /></g>],
  ["PET ACCIDENT", 592.6, <g><ellipse cx={0} cy={10} rx={60} ry={40} fill="#c48850" stroke={INK} strokeWidth={6} /><circle cx={-50} cy={-30} r={30} fill="#c48850" stroke={INK} strokeWidth={6} /></g>],
  ["MOVING OUT", 594.6, <Box w={140} h={100} />],
  ["SELLING A CAR", 596.6, <g><path d="M-90,20 L-90,-20 Q-90,-40 -70,-40 L-30,-70 L50,-70 L90,-40 L90,20Z" fill="#7fc8ff" stroke={INK} strokeWidth={6} /><circle cx={-50} cy={24} r={20} fill="#2a2a32" stroke={INK} strokeWidth={5} /><circle cx={50} cy={24} r={20} fill="#2a2a32" stroke={INK} strokeWidth={5} /></g>]];
  return <Cam keys={[{ t: 584.7, x: 960, y: 540, z: 1.0 }, { t: 604.0, x: 960, y: 540, z: 1.04 }]}>
    <WorkSet s={s} pal="mustard" win={false} />
    <Layer><g transform={`translate(760,${TABLE_Y - 10}) scale(0.9)`}><Couch stain={1 - pr(s, 600, 2)} /></g>
      <Pop s={s} t={584.9} x={760} y={150}><Label text="WHEN THE CUSTOMER SHOWS UP" size={50} c="#ffcf3f" /></Pop>
      <Pop s={s} t={588.6} x={760} y={270}><Label text="NOBODY DOES IT FOR FUN" size={36} c="#fff" /></Pop>
      {items.map(([l, t, n], i) => <Pop key={l} s={s} t={t} x={1500} y={230 + i * 190} bounce><circle r={70} fill="#fff6dc" stroke={INK} strokeWidth={7} /><g transform="scale(0.7)">{n}</g><g transform="translate(-170,0)"><Label text={l} size={28} c="#fff" /></g></Pop>)}
      <Stamp s={s} t={599.0} x={760} y={560} text="URGENT + VISIBLE" size={64} c="#e8344a" /></Layer></Cam>; };

export const EX4: React.FC = () => { const s = useS();
  return <AbsoluteFill><Board s={s} c1="#2e4a8a" c2="#101c40" />
    <Layer><Pop s={s} t={604.2} x={960} y={140}><Label text="CLEAR LIMITS" size={60} c="#ffcf3f" /></Pop>
      <Pop s={s} t={607.6} x={520} y={500}><g transform="scale(1.1)"><Extractor s={s} /></g></Pop><Pop s={s} t={608.0} x={520} y={640}><Label text="SMALL TANK · WEAKER SUCTION" size={32} c="#fff" /></Pop>
      <Pop s={s} t={610.6} x={1380} y={520}><g><rect x={-170} y={-260} width={340} height={260} rx={30} fill="#3d8ad6" stroke={INK} strokeWidth={9} /><circle cx={-110} cy={0} r={40} fill="#2a2a32" stroke={INK} strokeWidth={7} /><circle cx={110} cy={0} r={40} fill="#2a2a32" stroke={INK} strokeWidth={7} /></g></Pop><Pop s={s} t={611.6} x={1380} y={660}><Label text="PRO: $100s–$1,000s" size={32} c="#fff" /></Pop>
      {[["ARMCHAIRS", 614.2], ["CAR SEATS", 615.4], ["SPOT STAINS", 616.6]].map(([l, t], i) => <g key={i}><Pop s={s} t={t as number} x={380 + i * 300} y={820}><Label text={l as string} size={32} c="#5fd38a" /></Pop></g>)}
      <Pop s={s} t={618.4} x={1460} y={820}><Label text="WHOLE ROOMS DAILY" size={32} c="#ff7a9a" /></Pop><Cross s={s} t={618.8} x={1640} y={760} r={34} /></Layer></AbsoluteFill>; };

// ===================== CLOSING =====================
export const CL1: React.FC = () => { const s = useS(); const G: [string, number, string, React.ReactNode][] = [
  ["PERSONALIZE", 627.2, "#3d8ad6", <Mug art="#ffcf3f" />], ["FOOD", 630.9, "#ff7a9a", <g transform="scale(0.8)"><Candle c="#ffcf3f" /></g>], ["SERVICES", 638.2, "#5fd38a", <Key />], ["OWN BRAND", 644.2, "#c08aff", <Soap />]];
  return <AbsoluteFill><Board s={s} c1="#6a5acd" c2="#241a5a" />
    <Layer><Title x={960} y={190} size={120} s={s} t={622.3} color="#ffcf3f">30 MACHINES</Title>
      {G.map(([l, t, c, n], i) => <Pop key={l} s={s} t={t} x={300 + i * 440} y={560} bounce><circle r={150} fill={c} stroke={INK} strokeWidth={10} /><g transform={l === "FOOD" ? "translate(0,40)" : ""}>{l === "FOOD" ? <g><circle cx={-30} cy={-20} r={40} fill="#fff6c8" stroke={INK} strokeWidth={5} /><circle cx={20} cy={-40} r={36} fill="#fff6c8" stroke={INK} strokeWidth={5} /><circle cx={30} cy={10} r={34} fill="#fff6c8" stroke={INK} strokeWidth={5} /></g> : n}</g><g transform="translate(0,210)"><Label text={l} size={40} c="#fff" /></g></Pop>)}</Layer></AbsoluteFill>; };

export const CL2: React.FC = () => { const s = useS(); const list = [["HOURS OF WORK", 661.3], ["SUPPLIES", 662.8], ["REPAIRS", 665.0], ["SEASONS", 667.0], ["LOCAL RULES", 668.0], ["SKILL", 669.6]] as const;
  return <AbsoluteFill><Board s={s} c1="#2fb8a8" c2="#0f3b40" />
    <Layer><Pop s={s} t={649.4} x={960} y={140}><Label text="THE LESSON THAT REPEATS" size={56} c="#ffcf3f" /></Pop>
      <g transform="translate(520,580)"><circle r={230} fill="#7fc8ff" stroke={INK} strokeWidth={10} /><path d={`M0,0 L0,-230 A230,230 0 0 1 ${230 * Math.sin(0.5 * pr(s, 653, 1.0))},${-230 * Math.cos(0.5 * pr(s, 653, 1.0))} Z`} fill="#ffcf3f" stroke={INK} strokeWidth={8} />
        {s > 654 && <T x={60} y={-150} size={30}>MACHINE</T>}</g>
      <Pop s={s} t={653.6} x={520} y={890}><Label text="THE SMALLEST PART OF THE MATH" size={38} c="#fff" /></Pop>
      {list.map(([l, t], i) => <Pop key={l} s={s} t={t} x={1380} y={320 + i * 100}><Label text={l} size={40} c={i % 2 ? "#ffcf3f" : "#fff"} /></Pop>)}</Layer></AbsoluteFill>; };

export const CL3: React.FC = () => { const s = useS();
  return <Cam keys={[{ t: 672.8, x: 960, y: 540, z: 1.0 }, { t: 688, x: 960, y: 540, z: 1.04 }]}>
    <WorkSet s={s} pal="teal" />
    <Layer>{D({ x: 480, poses: [[672.8, "point"], [685.6, "shrug"]], exprs: [[672.8, "happy"], [685.6, "laugh"]], id: "cl3d" })}</Layer><Table />
    <Layer><Pop s={s} t={673.4} x={1240} y={420}><rect x={-380} y={-220} width={760} height={440} rx={24} fill="#1c1030" stroke={INK} strokeWidth={10} /><rect x={-340} y={-180} width={680} height={280} rx={14} fill="#3a1858" />
        <g transform="translate(-120,-40) scale(0.55)"><path d="M-120,-140 L120,-140 L95,150 L-95,150 Z" fill="#fff" stroke={INK} strokeWidth={8} />{[-1, 0, 1].map((k) => <path key={k} d={`M${k * 80 - 22},-140 L${k * 80 + 22},-140 L${k * 64 + 18},150 L${k * 64 - 18},150 Z`} fill="#e8344a" />)}{Array.from({ length: 7 }, (_, i) => <circle key={i} cx={-90 + i * 30} cy={-160} r={24} fill="#fff6dc" stroke={INK} strokeWidth={5} />)}</g>
        <T x={120} y={-50} size={44} c="#ffcf3f">HOW MOVIE</T><T x={120} y={10} size={44} c="#ffcf3f">THEATERS</T><T x={120} y={70} size={44} c="#fff">MAKE MONEY</T><T x={0} y={170} size={34} c="#fff">▶ WATCH NEXT</T></Pop>
      <Hand x={1240} y={760} size={46} s={s} t={680} color="#fff">see you in the next video</Hand></Layer></Cam>; };
