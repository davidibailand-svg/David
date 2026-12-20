// "30 Cheap Mini Machines on Amazon" — sets, machines (vector, STICKMAN style) and helpers. Part 1 (#1–#10).
import React from "react";
import { interpolate, staticFile } from "remotion";
import { clamp, eio, eout, S, tr } from "../../styles/stickstory/core";
import { Stamp as SStamp } from "../cines/sets";
import { type Look2 } from "../../styles/stickstory/rig2";
import { INK, Layer, Glow, Title as KTitle, Hand as KHand, Beams, pop, pr, rnd } from "../../styles/stickstory/stickmanKit";

export const mimg = (n: string) => staticFile(`maquinas/${n}`);
/** the channel mascot: white round face, swept brown hair, navy suit, blue tie */
export const DAVID: Look2 = { hair: "swoop", hairColor: "#3b2a20", hairLight: "#5a4030", outfit: "suit", hoodie: ["#26386b", "#1b2a54", "#34498a"], shirt: "#ffffff", tie: "#3d8ad6", skin: ["#fbfaf6", "#e4dfd5", "#ffffff"] };
export const TABLE_Y = 830;
export const DG = (R: number) => TABLE_Y + 40 - 1.85 * R;
export const walkX = (s: number, a: number, b: number, x0: number, x1: number) => interpolate(s, [a, b], [x0, x1], { ...clamp, easing: eio });
export const bob = (s: number, a: number, b: number) => (s > a && s < b ? Math.abs(Math.sin(s * 10)) * -10 : 0);
export const T = ({ x, y, size = 40, c = INK, w = 900, a = "middle", children, f = S.bold }: { x: number; y: number; size?: number; c?: string; w?: number; a?: "middle" | "start" | "end"; children: React.ReactNode; f?: string }) =>
  <text x={x} y={y} fontFamily={f} fontWeight={w} fontSize={size} textAnchor={a} fill={c}>{typeof children === "string" ? tr(children) : children}</text>;

// ---------- palettes per block ----------
export const PALS = {
  teal: { w1: "#2f8f8a", w2: "#1f6a6e", acc: "#ffcf3f", shelf: "#7a4a2a" },
  mustard: { w1: "#e0a93a", w2: "#c4862a", acc: "#3d8ad6", shelf: "#6a3a1a" },
  coral: { w1: "#e8735a", w2: "#c9533f", acc: "#ffe08a", shelf: "#5a2f1a" },
  violet: { w1: "#6a5acd", w2: "#4b3fa0", acc: "#ffcf3f", shelf: "#3a2a5a" },
  navy: { w1: "#2e4a8a", w2: "#1d2f60", acc: "#ffcf3f", shelf: "#4a3020" },
} as const;
export type Pal = keyof typeof PALS;

/** warm home workshop: window, pegboard with tools, shelves, pendant lamps. Draw <Table/> after the characters. */
export const WorkSet: React.FC<{ s: number; pal?: Pal; win?: boolean }> = ({ s, pal = "teal", win = true }) => { const P = PALS[pal];
  return <Layer>
    <defs><linearGradient id={`ws${pal}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={P.w1} /><stop offset="1" stopColor={P.w2} /></linearGradient></defs>
    <rect width={1920} height={1080} fill={`url(#ws${pal})`} />
    {Array.from({ length: 13 }, (_, i) => <rect key={i} x={i * 160} y={0} width={4} height={1080} fill="#000" opacity={0.05} />)}
    {win && <g><rect x={1300} y={120} width={420} height={330} rx={16} fill="#bfe8ff" stroke={INK} strokeWidth={9} />
      <circle cx={1620} cy={200} r={44} fill="#fff3b0" /><Glow cx={1620} cy={200} r={110} color="#fff3b0" o={0.4} />
      {[0, 1].map((i) => <ellipse key={i} cx={1380 + ((s * 12 + i * 200) % 380)} cy={250 + i * 70} rx={60} ry={20} fill="#fff" opacity={0.85} />)}
      <line x1={1510} y1={120} x2={1510} y2={450} stroke={INK} strokeWidth={8} /><line x1={1300} y1={285} x2={1720} y2={285} stroke={INK} strokeWidth={8} />
      <rect x={1280} y={440} width={460} height={26} rx={8} fill={P.shelf} stroke={INK} strokeWidth={7} />
      <g transform="translate(1340,440)"><path d="M-22,0 L-28,-46 L28,-46 L22,0Z" fill="#e8734a" stroke={INK} strokeWidth={6} /><path d="M0,-46 Q-30,-100 -10,-120 M0,-46 Q20,-110 40,-110 M0,-46 Q0,-90 8,-130" stroke="#2f9a5a" strokeWidth={10} fill="none" strokeLinecap="round" /></g></g>}
    <rect x={150} y={110} width={560} height={360} rx={14} fill="#d9b382" stroke={INK} strokeWidth={8} />
    {Array.from({ length: 70 }, (_, i) => <circle key={i} cx={185 + (i % 14) * 37} cy={140 + Math.floor(i / 14) * 70} r={5} fill="#8a6a44" />)}
    <g stroke={INK} strokeWidth={7} strokeLinecap="round"><line x1={230} y1={170} x2={230} y2={330} /><rect x={210} y={150} width={40} height={40} rx={6} fill="#e8344a" />
      <path d="M330,170 L330,320" /><circle cx={330} cy={170} r={26} fill="none" /><path d="M430,160 L470,330 M470,160 L430,330" /><rect x={540} y={170} width={110} height={70} rx={10} fill={P.acc} /><path d="M560,300 h80 v60 h-80z" fill="#3d8ad6" /></g>
    <rect x={150} y={520} width={560} height={22} rx={6} fill={P.shelf} stroke={INK} strokeWidth={7} />
    {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${200 + i * 130},520)`}><rect x={-38} y={-90} width={76} height={90} rx={10} fill={["#ffcf3f", "#5fd38a", "#ff7a9a", "#7fc8ff"][i]} stroke={INK} strokeWidth={6} /><rect x={-38} y={-100} width={76} height={18} rx={6} fill="#fff" stroke={INK} strokeWidth={5} /></g>)}
    {[560, 1060].map((x, i) => <g key={x}><line x1={x} y1={0} x2={x} y2={110} stroke={INK} strokeWidth={6} /><path d={`M${x - 70},170 Q${x},70 ${x + 70},170Z`} fill={P.acc} stroke={INK} strokeWidth={8} />
      <Glow cx={x} cy={200} r={170} color="#fff2b0" o={0.32 + 0.05 * Math.sin(s * 3 + i)} /></g>)}
    <Beams s={s} xs={[560, 1060]} floor={TABLE_Y} />
    {Array.from({ length: 18 }, (_, i) => <circle key={i} cx={(rnd(i) * 1920 + s * (8 + rnd(i + 4) * 14)) % 1920} cy={120 + rnd(i + 9) * 600 + Math.sin(s + i) * 10} r={2 + rnd(i + 2) * 3} fill="#fff" opacity={0.35} />)}
  </Layer>; };
/** wooden work table front (covers the characters' lower body) */
export const Table: React.FC<{ y?: number; c?: string }> = ({ y = TABLE_Y, c = "#b9773f" }) => <Layer>
  <rect x={-20} y={y} width={1960} height={40} fill="#d8955a" stroke={INK} strokeWidth={9} />
  <rect x={-20} y={y + 40} width={1960} height={1080 - y} fill={c} stroke={INK} strokeWidth={9} />
  {Array.from({ length: 5 }, (_, i) => <line key={i} x1={0} y1={y + 95 + i * 60} x2={1920} y2={y + 95 + i * 60} stroke="#8f552a" strokeWidth={5} />)}
  {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${100 + i * 220},${y + 120 + (i % 3) * 50} q40,-14 80,0`} stroke="#8f552a" strokeWidth={4} fill="none" />)}
</Layer>;
/** blue "data room" (charts / numbers) */
export const Board: React.FC<{ s: number; c1?: string; c2?: string }> = ({ s, c1 = "#3a5bd9", c2 = "#162058" }) => <Layer>
  <defs><radialGradient id={`bd${c1}`} cx="0.5" cy="0.45" r="0.75"><stop offset="0" stopColor={c1} /><stop offset="1" stopColor={c2} /></radialGradient></defs>
  <rect width={1920} height={1080} fill={`url(#bd${c1})`} />
  {Array.from({ length: 25 }, (_, i) => <line key={`v${i}`} x1={i * 80} y1={0} x2={i * 80} y2={1080} stroke="#fff" strokeWidth={1.5} opacity={0.08} />)}
  {Array.from({ length: 14 }, (_, i) => <line key={`h${i}`} x1={0} y1={i * 80} x2={1920} y2={i * 80} stroke="#fff" strokeWidth={1.5} opacity={0.08} />)}
  {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={rnd(i) * 1920} cy={(rnd(i + 5) * 1080 - s * 20 * (1 + rnd(i))) % 1080 + 1080 * (rnd(i + 5) * 1080 - s * 20 * (1 + rnd(i)) < 0 ? 1 : 0)} r={3 + rnd(i + 1) * 4} fill="#fff" opacity={0.25} />)}
</Layer>;
/** dark stage with a spotlight */
export const Spot: React.FC<{ s: number; x?: number; c?: string }> = ({ s, x = 960, c = "#1a1530" }) => <Layer>
  <rect width={1920} height={1080} fill={c} /><polygon points={`${x - 90},0 ${x + 90},0 ${x + 420},1080 ${x - 420},1080`} fill="#fff6c8" opacity={0.1 + 0.02 * Math.sin(s * 3)} />
  <ellipse cx={x} cy={930} rx={460} ry={70} fill="#fff6c8" opacity={0.12} /></Layer>;

// ---------- UI pieces ----------
/** big "#N MACHINE NAME" banner that slides down */
export const MachineCard: React.FC<{ s: number; t: number; n: number; name: string; c?: string; y?: number }> = ({ s, t, n, name, c = "#ffcf3f", y = 170 }) => { if (s < t) return null;
  const k = pr(s, t, 0.45, eout); name = tr(name); const w = Math.max(760, name.length * 46 + 300);
  return <g transform={`translate(960,${y - (1 - k) * 340})`}>
    <rect x={-w / 2} y={-80} width={w} height={160} rx={30} fill="#fff" stroke={INK} strokeWidth={10} style={{ filter: "drop-shadow(0 12px 0 rgba(0,0,0,0.3))" }} />
    <circle cx={-w / 2 + 95} cy={0} r={92} fill={c} stroke={INK} strokeWidth={10} transform={`scale(${pop(s, t + 0.15)})`} style={{ transformOrigin: `${-w / 2 + 95}px 0px` }} />
    <T x={-w / 2 + 95} y={30} size={88}>#{n}</T><T x={-w / 2 + 210} y={26} size={70} a="start">{name}</T></g>; };
/** price range pill: label + "$a–$b" */
export const Price: React.FC<{ s: number; t: number; x: number; y: number; label: string; v: string; c?: string; sz?: number; rot?: number }> = ({ s, t, x, y, label, v, c = "#2fd17a", sz = 1, rot = -3 }) => { if (s < t) return null;
  label = tr(label); v = tr(v); const w = Math.max(label.length * 22, v.length * 44) + 80;
  return <g transform={`translate(${x},${y}) rotate(${rot}) scale(${pop(s, t) * sz})`}>
    <rect x={-w / 2} y={-78} width={w} height={150} rx={28} fill="#fff" stroke={INK} strokeWidth={8} style={{ filter: "drop-shadow(0 10px 0 rgba(0,0,0,0.28))" }} />
    <rect x={-w / 2} y={-78} width={w} height={52} rx={26} fill={c} stroke={INK} strokeWidth={8} />
    <T x={0} y={-40} size={32} c="#fff">{label}</T><T x={0} y={44} size={70}>{v}</T></g>; };
export const Cross: React.FC<{ s: number; t: number; x: number; y: number; r?: number }> = ({ s, t, x, y, r = 60 }) => s < t ? null : <g transform={`translate(${x},${y}) scale(${pop(s, t)})`}>
  <circle r={r} fill="#e8344a" stroke={INK} strokeWidth={7} /><path d={`M${-r * 0.42},${-r * 0.42} L${r * 0.42},${r * 0.42} M${r * 0.42},${-r * 0.42} L${-r * 0.42},${r * 0.42}`} stroke="#fff" strokeWidth={r * 0.22} strokeLinecap="round" /></g>;
export const Check: React.FC<{ s: number; t: number; x: number; y: number; r?: number }> = ({ s, t, x, y, r = 60 }) => s < t ? null : <g transform={`translate(${x},${y}) scale(${pop(s, t)})`}>
  <circle r={r} fill="#2fd17a" stroke={INK} strokeWidth={7} /><path d={`M${-r * 0.45},0 L${-r * 0.1},${r * 0.38} L${r * 0.5},${-r * 0.36}`} stroke="#fff" strokeWidth={r * 0.22} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>;
/** pop wrapper for any prop */
export const Pop: React.FC<{ s: number; t: number; x: number; y: number; sc?: number; rot?: number; children: React.ReactNode; bounce?: boolean }> = ({ s, t, x, y, sc = 1, rot = 0, children, bounce }) => s < t ? null :
  <g transform={`translate(${x},${y + (bounce ? Math.sin(s * 2.4 + x) * 6 : 0)}) rotate(${rot}) scale(${pop(s, t) * sc})`}>{children}</g>;
export const Label: React.FC<{ text: string; c?: string; tc?: string; size?: number }> = ({ text, c = "#ffcf3f", tc = INK, size = 40 }) => { text = tr(text); const w = text.length * size * 0.7 + 50;
  return <g><rect x={-w / 2} y={-size * 0.85} width={w} height={size * 1.45} rx={size * 0.35} fill={c} stroke={INK} strokeWidth={6} /><T x={0} y={size * 0.33} size={size} c={tc}>{text}</T></g>; };
/** HTML photo card (coords in px) */
export const Title: typeof KTitle = (p) => <KTitle {...p}>{typeof p.children === "string" ? tr(p.children) : p.children}</KTitle>;
export const Hand: typeof KHand = (p) => <KHand {...p}>{typeof p.children === "string" ? tr(p.children) : p.children}</KHand>;
export const Stamp: typeof SStamp = (p) => <SStamp {...p} text={tr(p.text)} />;
export { Glow, pop, pr, INK, Layer, rnd };

// ---------- small objects ----------
export const Shirt: React.FC<{ c?: string; logo?: React.ReactNode; crack?: number }> = ({ c = "#fff", logo, crack = 0 }) => <g>
  <path d="M-70,-110 L-150,-70 L-120,-10 L-90,-30 L-90,120 L90,120 L90,-30 L120,-10 L150,-70 L70,-110 Q0,-70 -70,-110Z" fill={c} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
  {logo}{crack > 0 && <g stroke={INK} strokeWidth={4} fill="none" opacity={crack}><path d="M-30,-20 l12,14 l-8,10 l14,12" /><path d="M20,-10 l-10,16 l12,8 l-6,14" /><path d="M-8,30 l16,6 l-4,14" /></g>}</g>;
export const Mug: React.FC<{ c?: string; art?: string; coat?: boolean }> = ({ c = "#fff", art, coat }) => <g>
  <path d="M60,-50 q60,0 60,50 q0,50 -60,50" fill="none" stroke={INK} strokeWidth={14} /><path d="M60,-50 q60,0 60,50 q0,50 -60,50" fill="none" stroke={c} strokeWidth={6} />
  <rect x={-70} y={-80} width={140} height={170} rx={14} fill={c} stroke={INK} strokeWidth={7} />{coat && <rect x={-64} y={-74} width={128} height={158} rx={10} fill="none" stroke="#7fc8ff" strokeWidth={6} strokeDasharray="10 8" />}
  {art && <g><circle cx={0} cy={0} r={38} fill={art} stroke={INK} strokeWidth={5} /><path d="M-14,-6 a4,4 0 1 1 0,.1 M14,-6 a4,4 0 1 1 0,.1" stroke={INK} strokeWidth={8} strokeLinecap="round" /><path d="M-16,12 q16,14 32,0" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" /></g>}</g>;
export const Cap: React.FC<{ c?: string; logo?: string }> = ({ c = "#e8344a", logo }) => <g>
  <path d="M-100,10 Q-100,-100 0,-100 Q100,-100 100,10Z" fill={c} stroke={INK} strokeWidth={7} /><path d="M40,10 Q140,0 190,30 Q120,50 40,30Z" fill={c} stroke={INK} strokeWidth={7} filter="brightness(0.85)" />
  <rect x={-102} y={4} width={204} height={14} rx={6} fill="#fff" stroke={INK} strokeWidth={5} /><circle cy={-100} r={10} fill={c} stroke={INK} strokeWidth={5} />
  {logo && <g><circle cx={-10} cy={-45} r={30} fill="#fff" stroke={INK} strokeWidth={5} /><T x={-10} y={-34} size={30}>{logo}</T></g>}</g>;
export const Phone: React.FC<{ screen?: React.ReactNode; sc?: number }> = ({ screen, sc = 1 }) => <g transform={`scale(${sc})`}><rect x={-60} y={-115} width={120} height={230} rx={22} fill="#2a2440" stroke={INK} strokeWidth={7} /><rect x={-48} y={-96} width={96} height={180} rx={10} fill="#dff3ff" />{screen}<circle cy={99} r={7} fill="#5a5470" /></g>;
export const Box: React.FC<{ w?: number; h?: number; label?: React.ReactNode; c?: string }> = ({ w = 220, h = 160, label, c = "#d9a066" }) => <g>
  <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={c} stroke={INK} strokeWidth={7} /><rect x={-w * 0.1} y={-h / 2} width={w * 0.2} height={h} fill="#c48850" opacity={0.7} /><path d={`M${-w / 2},${-h / 2} L${-w / 2 + 24},${-h / 2 - 28} L${w / 2 + 24},${-h / 2 - 28} L${w / 2},${-h / 2}Z`} fill="#e6b47c" stroke={INK} strokeWidth={6} strokeLinejoin="round" />{label}</g>;
export const Coin = ({ r = 34 }: { r?: number }) => <g><circle r={r} fill="#ffcf3f" stroke={INK} strokeWidth={r * 0.16} /><T x={0} y={r * 0.34} size={r * 0.95}>$</T></g>;
export const Bill = ({ w = 170 }: { w?: number }) => { const h = w * 0.48; return <g><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={8} fill="#5fd38a" stroke={INK} strokeWidth={6} /><circle r={h * 0.28} fill="#bff0cf" stroke="#2f9a5a" strokeWidth={4} /><T x={0} y={h * 0.13} size={h * 0.34} c="#2f9a5a">$</T></g>; };
export const Smoke: React.FC<{ s: number; x: number; y: number; n?: number; c?: string; o?: number }> = ({ s, x, y, n = 7, c = "#cfcfd8", o = 0.75 }) => <g>
  {Array.from({ length: n }, (_, i) => { const p = (s * 0.45 + i / n) % 1; return <circle key={i} cx={x + Math.sin(p * 6 + i) * 30 * p} cy={y - p * 260} r={18 + p * 46} fill={c} opacity={(1 - p) * o} stroke={INK} strokeWidth={3} strokeOpacity={(1 - p) * 0.5} />; })}</g>;
export const Steam: React.FC<{ s: number; x: number; y: number }> = ({ s, x, y }) => <g stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.85}>
  {[-40, 0, 40].map((dx, i) => { const p = (s * 0.8 + i * 0.33) % 1; return <path key={i} d={`M${x + dx},${y - p * 80} q16,-22 0,-44 q-16,-22 0,-44`} opacity={1 - p} />; })}</g>;
export const Clock: React.FC<{ s: number; r?: number; speed?: number }> = ({ s, r = 80, speed = 2 }) => <g><circle r={r} fill="#fff" stroke={INK} strokeWidth={8} />
  {Array.from({ length: 12 }, (_, i) => <line key={i} x1={0} y1={-r * 0.82} x2={0} y2={-r * 0.7} stroke={INK} strokeWidth={5} transform={`rotate(${i * 30})`} />)}
  <line x1={0} y1={0} x2={0} y2={-r * 0.62} stroke={INK} strokeWidth={8} strokeLinecap="round" transform={`rotate(${s * speed * 360})`} />
  <line x1={0} y1={0} x2={0} y2={-r * 0.42} stroke="#e8344a" strokeWidth={10} strokeLinecap="round" transform={`rotate(${s * speed * 30})`} /><circle r={8} fill={INK} /></g>;
export const Gear: React.FC<{ r?: number; c?: string; rot?: number }> = ({ r = 60, c = "#9aa6b8", rot = 0 }) => <g transform={`rotate(${rot})`}>
  {Array.from({ length: 10 }, (_, i) => <rect key={i} x={-r * 0.16} y={-r * 1.18} width={r * 0.32} height={r * 0.4} rx={4} fill={c} stroke={INK} strokeWidth={5} transform={`rotate(${i * 36})`} />)}
  <circle r={r} fill={c} stroke={INK} strokeWidth={7} /><circle r={r * 0.35} fill="#fff" stroke={INK} strokeWidth={6} /></g>;
export const Pin: React.FC<{ c?: string; r?: number; txt?: string; vintage?: boolean }> = ({ c = "#ff7a9a", r = 55, txt, vintage }) => <g>
  <circle r={r} fill={vintage ? "#e9dcc0" : c} stroke={INK} strokeWidth={7} /><circle r={r * 0.78} fill="none" stroke={vintage ? c : "#fff"} strokeWidth={r * 0.1} opacity={0.8} />
  {txt ? <T x={0} y={r * 0.22} size={r * 0.5} c={vintage ? c : "#fff"}>{txt}</T> : <circle r={r * 0.3} fill="#fff" opacity={0.8} />}<ellipse cx={-r * 0.35} cy={-r * 0.4} rx={r * 0.2} ry={r * 0.1} fill="#fff" opacity={0.6} transform={`rotate(-30 ${-r * 0.35} ${-r * 0.4})`} /></g>;
export const Calendar: React.FC<{ m: string; c?: string; hot?: boolean }> = ({ m, c = "#e8344a", hot }) => <g><rect x={-80} y={-80} width={160} height={170} rx={14} fill="#fff" stroke={INK} strokeWidth={7} /><rect x={-80} y={-80} width={160} height={50} rx={14} fill={c} stroke={INK} strokeWidth={7} />
  <T x={0} y={-43} size={30} c="#fff">{m}</T>{Array.from({ length: 12 }, (_, i) => <rect key={i} x={-60 + (i % 4) * 32} y={-14 + Math.floor(i / 4) * 30} width={20} height={18} rx={3} fill={hot && i % 3 === 1 ? "#ffcf3f" : "#dde3ea"} />)}</g>;
export const Laptop: React.FC<{ screen?: React.ReactNode }> = ({ screen }) => <g><rect x={-150} y={-190} width={300} height={190} rx={14} fill="#2a2440" stroke={INK} strokeWidth={8} /><rect x={-132} y={-172} width={264} height={154} rx={6} fill="#dff3ff" />{screen}
  <path d="M-190,0 L190,0 L165,30 L-165,30Z" fill="#9aa6b8" stroke={INK} strokeWidth={8} strokeLinejoin="round" /></g>;
export const Yarn: React.FC<{ c?: string }> = ({ c = "#ff7a9a" }) => <g><path d="M-40,60 L-26,-70 L26,-70 L40,60Z" fill={c} stroke={INK} strokeWidth={7} strokeLinejoin="round" />{[-40, -10, 20, 45].map((y) => <path key={y} d={`M-34,${y} Q0,${y - 12} 34,${y}`} stroke={INK} strokeWidth={3} fill="none" opacity={0.5} />)}<rect x={-30} y={-84} width={60} height={16} rx={5} fill="#d9b382" stroke={INK} strokeWidth={5} /></g>;
export const Rug: React.FC<{ s?: number; p?: number; w?: number; brand?: boolean }> = ({ p = 1, w = 300, brand }) => { const r = w / 2;
  return <g><circle r={r} fill="#fff6dc" stroke={INK} strokeWidth={8} /><circle r={r * 0.92 * Math.min(1, p * 1.6)} fill="#ff7a9a" /><circle r={r * 0.62 * Math.max(0, Math.min(1, p * 1.6 - 0.4))} fill="#ffcf3f" /><circle r={r * 0.32 * Math.max(0, Math.min(1, p * 1.6 - 0.8))} fill="#3d8ad6" />
    {brand && p >= 1 && <T x={0} y={r * 0.13} size={r * 0.36} c="#fff">LOGO</T>}<circle r={r} fill="none" stroke={INK} strokeWidth={8} /></g>; };
export const Jar: React.FC<{ label?: boolean; c?: string }> = ({ label, c = "#ff9a3d" }) => <g><rect x={-60} y={-70} width={120} height={150} rx={22} fill={c} stroke={INK} strokeWidth={7} /><rect x={-66} y={-100} width={132} height={36} rx={8} fill="#c9a26b" stroke={INK} strokeWidth={6} />
  {label && <g><rect x={-52} y={-20} width={104} height={70} rx={6} fill="#fff" stroke={INK} strokeWidth={5} /><rect x={-40} y={-8} width={80} height={10} rx={3} fill={INK} /><rect x={-40} y={10} width={60} height={7} rx={3} fill="#9aa6b8" /><rect x={-40} y={24} width={50} height={7} rx={3} fill="#9aa6b8" /></g>}</g>;

// ---------- machines (origin = bottom center, sitting on the table) ----------
export const HeatPress: React.FC<{ open?: number; hot?: boolean; s?: number }> = ({ open = 0, hot, s = 0 }) => <g>
  <rect x={-210} y={-60} width={420} height={60} rx={10} fill="#e9eef3" stroke={INK} strokeWidth={8} /><rect x={-190} y={-84} width={380} height={28} rx={6} fill="#2a2a32" stroke={INK} strokeWidth={6} />
  <rect x={150} y={-280} width={70} height={230} rx={10} fill="#e9eef3" stroke={INK} strokeWidth={8} /><rect x={162} y={-262} width={46} height={30} rx={4} fill="#0e2a1e" stroke={INK} strokeWidth={4} /><T x={185} y={-240} size={20} c="#3dff8a">400°</T>
  <g transform={`rotate(${-open * 28} 185 -230)`}><rect x={-200} y={-150} width={400} height={56} rx={10} fill="#e8344a" stroke={INK} strokeWidth={8} /><rect x={-60} y={-200} width={240} height={50} rx={10} fill="#c9ced6" stroke={INK} strokeWidth={7} />
    <path d="M150,-190 L260,-300" stroke={INK} strokeWidth={22} strokeLinecap="round" /><path d="M150,-190 L260,-300" stroke="#c9ced6" strokeWidth={12} strokeLinecap="round" /><circle cx={262} cy={-302} r={22} fill="#2a2a32" stroke={INK} strokeWidth={6} />
    {hot && <Glow cx={0} cy={-90} r={160} color="#ff7a3a" o={0.35 + 0.1 * Math.sin(s * 8)} />}</g></g>;
export const MugPress: React.FC<{ clamp?: number; s?: number; art?: boolean }> = ({ clamp: c = 0, s = 0, art }) => <g>
  <rect x={-200} y={-50} width={400} height={50} rx={10} fill="#2a2a32" stroke={INK} strokeWidth={8} /><rect x={120} y={-260} width={80} height={215} rx={12} fill="#e9eef3" stroke={INK} strokeWidth={8} />
  <rect x={132} y={-240} width={56} height={30} rx={4} fill="#0e2a1e" stroke={INK} strokeWidth={4} /><T x={160} y={-218} size={18} c="#3dff8a">400°F</T>
  <g transform="translate(-30,-120)"><Mug c="#fff" art={art ? "#ffcf3f" : undefined} /></g>
  <path d={`M-118,-205 Q-160,-120 -118,-35 L${-118 + 18 * c},-35 Q${-140 + 18 * c},-120 ${-118 + 18 * c},-205Z`} fill="#c9ced6" stroke={INK} strokeWidth={6} />
  <path d={`M58,-205 Q100,-120 58,-35 L${58 - 18 * c},-35 Q${80 - 18 * c},-120 ${58 - 18 * c},-205Z`} fill="#c9ced6" stroke={INK} strokeWidth={6} />
  <g transform={`rotate(${-40 + c * 40} 160 -250)`}><path d="M160,-250 L60,-330" stroke={INK} strokeWidth={22} strokeLinecap="round" /><path d="M160,-250 L60,-330" stroke="#3d8ad6" strokeWidth={12} strokeLinecap="round" /></g>
  {c > 0.9 && <Glow cx={-30} cy={-120} r={140} color="#ff7a3a" o={0.3 + 0.1 * Math.sin(s * 8)} />}</g>;
export const HatPress: React.FC<{ down?: number; cap?: string; logo?: boolean }> = ({ down = 0, cap = "#e8344a", logo }) => <g>
  <rect x={-200} y={-50} width={400} height={50} rx={10} fill="#2a2a32" stroke={INK} strokeWidth={8} /><rect x={140} y={-300} width={70} height={255} rx={10} fill="#e9eef3" stroke={INK} strokeWidth={8} />
  <path d="M-130,-50 Q-130,-150 0,-150 Q130,-150 130,-50Z" fill="#c9ced6" stroke={INK} strokeWidth={7} />
  <g transform="translate(0,-60) scale(1.1)"><Cap c={cap} logo={logo ? "★" : undefined} /></g>
  <g transform={`translate(0,${-70 * (1 - down)})`}><path d="M-140,-180 Q-140,-290 0,-290 Q140,-290 140,-180 L120,-180 Q120,-270 0,-270 Q-120,-270 -120,-180Z" fill="#e8344a" stroke={INK} strokeWidth={7} transform="translate(0,-10)" />
    <path d="M140,-260 L240,-330" stroke={INK} strokeWidth={20} strokeLinecap="round" /><path d="M140,-260 L240,-330" stroke="#c9ced6" strokeWidth={10} strokeLinecap="round" /></g></g>;
export const Cutter: React.FC<{ s: number; p?: number; shape?: "star" | "text" }> = ({ s, p = 0, shape = "star" }) => { const bx = -160 + ((Math.sin(s * 3) + 1) / 2) * 320;
  return <g><rect x={-280} y={-120} width={560} height={120} rx={30} fill="#f4f6f8" stroke={INK} strokeWidth={8} /><rect x={-250} y={-150} width={500} height={40} rx={14} fill="#3dc2b0" stroke={INK} strokeWidth={7} />
    <rect x={-240} y={-112} width={480} height={30} fill="#2a2440" /><g transform={`translate(${bx},-110)`}><rect x={-30} y={-40} width={60} height={50} rx={10} fill="#3dc2b0" stroke={INK} strokeWidth={6} /><path d="M0,10 L-6,24 L6,24Z" fill="#c9ced6" stroke={INK} strokeWidth={3} /></g>
    <rect x={-230} y={-10} width={460} height={110} fill="#ff7a9a" stroke={INK} strokeWidth={6} opacity={0.95} transform="translate(0,10)" />
    {shape === "star" ? <path d="M0,22 L18,58 L58,62 L28,88 L38,126 L0,106 L-38,126 L-28,88 L-58,62 L-18,58Z" fill="none" stroke={INK} strokeWidth={5} strokeDasharray={600} strokeDashoffset={600 * (1 - p)} transform="translate(0,-14) scale(0.9)" />
      : <T x={0} y={86} size={60} c="none">SALE</T>}</g>; };
export const Laser: React.FC<{ s: number; on?: boolean; frame?: boolean }> = ({ s, on, frame = true }) => { const hx = Math.sin(s * 4) * 140, hy = Math.cos(s * 2.6) * 50;
  return <g>{frame && <g><rect x={-260} y={-40} width={520} height={40} rx={8} fill="#2a2a32" stroke={INK} strokeWidth={7} /><rect x={-250} y={-330} width={30} height={300} fill="#9aa6b8" stroke={INK} strokeWidth={6} /><rect x={220} y={-330} width={30} height={300} fill="#9aa6b8" stroke={INK} strokeWidth={6} />
      <rect x={-260} y={-350} width={520} height={34} rx={8} fill="#c9ced6" stroke={INK} strokeWidth={7} transform={`translate(0,${hy + 40})`} /></g>}
    <g transform={`translate(${hx},${-300 + hy + 40})`}><rect x={-40} y={-30} width={80} height={80} rx={10} fill="#ff9a3d" stroke={INK} strokeWidth={6} />{on && <><line x1={0} y1={50} x2={0} y2={260 - hy - 40} stroke="#ff3d6a" strokeWidth={6} /><Glow cx={0} cy={262 - hy - 40} r={36} color="#ff6a3d" o={0.9} /></>}</g></g>; };
export const ButtonPress: React.FC<{ lever?: number }> = ({ lever = 0 }) => <g>
  <path d="M-160,0 L160,0 L130,-40 L-130,-40Z" fill="#8fd3ff" stroke={INK} strokeWidth={8} strokeLinejoin="round" /><rect x={-20} y={-260} width={40} height={225} fill="#c9ced6" stroke={INK} strokeWidth={6} />
  <rect x={-140} y={-280} width={210} height={50} rx={12} fill="#8fd3ff" stroke={INK} strokeWidth={7} /><rect x={-100} y={-90} width={90} height={50} rx={10} fill="#c9ced6" stroke={INK} strokeWidth={6} /><rect x={30} y={-90} width={90} height={50} rx={10} fill="#c9ced6" stroke={INK} strokeWidth={6} />
  <rect x={-95} y={`${-230 + lever * 80}`} width={80} height={60} rx={8} fill="#8fd3ff" stroke={INK} strokeWidth={6} />
  <g transform={`rotate(${-35 + lever * 45} 60 -255)`}><path d="M60,-255 L230,-330" stroke={INK} strokeWidth={26} strokeLinecap="round" /><path d="M60,-255 L230,-330" stroke="#8fd3ff" strokeWidth={14} strokeLinecap="round" /></g></g>;
export const Embroidery: React.FC<{ s: number; p?: number; heads?: number }> = ({ s, p = 0, heads = 1 }) => <g>
  {Array.from({ length: heads }, (_, h) => { const ox = (h - (heads - 1) / 2) * 230; return <g key={h} transform={`translate(${ox},0) scale(${heads > 1 ? 0.62 : 1})`}>
    <path d="M-200,0 L200,0 L200,-60 L-200,-60Z" fill="#f4f6f8" stroke={INK} strokeWidth={8} /><path d="M120,-60 L120,-300 L-160,-300 Q-200,-300 -200,-260 L-200,-220 L-60,-220 L-60,-60" fill="#f4f6f8" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <rect x={30} y={-280} width={70} height={50} rx={6} fill="#7fc8ff" stroke={INK} strokeWidth={5} />
    <line x1={-150} y1={-220} x2={-150} y2={-150 + Math.abs(Math.sin(s * 22 + h)) * 18} stroke={INK} strokeWidth={6} />
    <ellipse cx={-150} cy={-40} rx={110} ry={26} fill="none" stroke="#c9a26b" strokeWidth={10} />
    <path d="M-190,-40 Q-150,-70 -110,-40" stroke="#e8344a" strokeWidth={8} fill="none" strokeDasharray={120} strokeDashoffset={120 * (1 - p)} />
    {Array.from({ length: 3 }, (_, i) => <rect key={i} x={-180 + i * 30} y={-340} width={18} height={40} rx={5} fill={["#e8344a", "#ffcf3f", "#3d8ad6"][i]} stroke={INK} strokeWidth={4} />)}</g>; })}</g>;
export const Printer3D: React.FC<{ s: number; p?: number; obj?: "gear" | "figure" | "box" }> = ({ s, p = 0.5, obj = "gear" }) => { const hx = Math.sin(s * 5) * 90; const h = 150 * p;
  return <g><rect x={-200} y={-40} width={400} height={40} rx={8} fill="#2a2a32" stroke={INK} strokeWidth={7} /><rect x={-200} y={-400} width={30} height={365} fill="#c9ced6" stroke={INK} strokeWidth={6} /><rect x={170} y={-400} width={30} height={365} fill="#c9ced6" stroke={INK} strokeWidth={6} /><rect x={-200} y={-420} width={400} height={30} rx={8} fill="#3dc2b0" stroke={INK} strokeWidth={6} />
    <rect x={-150} y={-60} width={300} height={22} rx={4} fill="#ffcf3f" stroke={INK} strokeWidth={5} />
    <g transform="translate(0,-60)">{obj === "gear" ? <g clipPath="url(#p3clip)"><defs><clipPath id="p3clip"><rect x={-120} y={-h} width={240} height={h + 2} /></clipPath></defs><g transform="translate(0,-75)"><Gear r={60} c="#ff7a3a" /></g></g>
      : <rect x={-70} y={-h} width={140} height={h} fill="#7fc8ff" stroke={INK} strokeWidth={5} />}
      {Array.from({ length: Math.floor(h / 12) }, (_, i) => <line key={i} x1={-120} y1={-i * 12} x2={120} y2={-i * 12} stroke={INK} strokeWidth={1.5} opacity={0.18} />)}</g>
    <rect x={-170} y={-130 - h} width={340} height={20} fill="#9aa6b8" stroke={INK} strokeWidth={5} /><g transform={`translate(${hx},${-110 - h})`}><rect x={-34} y={-40} width={68} height={50} rx={8} fill="#3dc2b0" stroke={INK} strokeWidth={6} /><path d="M-8,10 L8,10 L0,28Z" fill="#c9ced6" stroke={INK} strokeWidth={3} /></g></g>; };
export const TuftGun: React.FC<{ s?: number; fire?: boolean }> = ({ s = 0, fire }) => <g>
  <path d="M-120,-30 L80,-30 L110,-60 L130,-60 L130,10 L-120,10Z" fill="#ffcf3f" stroke={INK} strokeWidth={7} strokeLinejoin="round" /><path d="M-60,10 L-80,110 L-30,110 L-10,10" fill="#2a2a32" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
  <rect x={130} y={-28} width={70} height={14} fill="#c9ced6" stroke={INK} strokeWidth={4} />{fire && <circle cx={210 + Math.random() * 0} cy={-21} r={6 + Math.abs(Math.sin(s * 30)) * 6} fill="#ff7a9a" />}
  <path d="M-120,-20 Q-200,-40 -220,-120" stroke="#ff7a9a" strokeWidth={8} fill="none" /></g>;
export const LabelPrinter: React.FC<{ out?: number; heat?: boolean; s?: number }> = ({ out = 0, heat, s = 0 }) => <g>
  {out > 0 && <g transform={`translate(0,${-40 + out * 40})`}><rect x={-110} y={-20} width={220} height={60 + out * 140} fill="#fff" stroke={INK} strokeWidth={6} />
    {out > 0.4 && <g transform={`translate(0,${30 + out * 70})`}>{Array.from({ length: 14 }, (_, i) => <rect key={i} x={-90 + i * 13} y={-20} width={i % 3 ? 6 : 10} height={44} fill={INK} opacity={Math.min(1, (out - 0.4) * 3)} />)}<rect x={-90} y={34} width={120} height={10} fill={INK} opacity={0.7} /></g>}</g>}
  <rect x={-170} y={-170} width={340} height={150} rx={30} fill="#f4f6f8" stroke={INK} strokeWidth={8} /><rect x={-130} y={-48} width={260} height={16} rx={6} fill="#2a2440" />
  <circle cx={0} cy={-120} r={24} fill="#7fc8ff" stroke={INK} strokeWidth={5} />{heat && <Glow cx={0} cy={-40} r={90} color="#ff7a3a" o={0.4 + 0.15 * Math.sin(s * 10)} />}</g>;

/** generic sparkle burst */
export const Sparkle: React.FC<{ s: number; t: number; x: number; y: number; c?: string }> = ({ s, t, x, y, c = "#fff3a0" }) => { const p = interpolate(s, [t, t + 0.6], [0, 1], clamp); if (p <= 0 || p >= 1) return null;
  return <g transform={`translate(${x},${y})`} opacity={1 - p}>{Array.from({ length: 8 }, (_, i) => <path key={i} d="M0,-14 L4,0 L0,14 L-4,0Z" fill={c} stroke={INK} strokeWidth={2} transform={`rotate(${i * 45}) translate(0,${-40 - p * 90}) scale(${1.4 - p})`} />)}</g>; };
export const ease = { eio, eout };
