// Props + small chart helpers for "10 Forgotten Businesses" (mixed format).
import React from "react";
import { interpolate } from "remotion";
import { INK, S, pr, pop, clamp, eio, Label } from "../mixto/mixkit";

export const Boot: React.FC<{ c?: string }> = ({ c = "#8a5a30" }) => <g>
  <path d="M-60,-170 L10,-170 L14,-60 Q90,-50 110,-10 L110,10 L-70,10 L-70,-150Z" fill={c} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
  <rect x={-74} y={10} width={190} height={22} rx={8} fill="#3a2a1a" stroke={INK} strokeWidth={7} />
  {[0, 1, 2, 3].map((i) => <line key={i} x1={-40} y1={-140 + i * 24} x2={0} y2={-140 + i * 24} stroke="#f4e6c0" strokeWidth={5} />)}</g>;

export const Watch: React.FC<{ s?: number }> = ({ s = 0 }) => <g>
  <rect x={-30} y={-150} width={60} height={300} rx={14} fill="#6a4a2a" stroke={INK} strokeWidth={7} />
  <circle r={78} fill="#e0b85a" stroke={INK} strokeWidth={9} /><circle r={62} fill="#fff6dc" stroke={INK} strokeWidth={5} />
  <line x1={0} y1={0} x2={0} y2={-46} stroke={INK} strokeWidth={7} strokeLinecap="round" transform={`rotate(${s * 30})`} />
  <line x1={0} y1={0} x2={32} y2={0} stroke={INK} strokeWidth={8} strokeLinecap="round" transform={`rotate(${s * 3})`} /><circle r={7} fill={INK} /></g>;

export const Sofa: React.FC<{ c?: string }> = ({ c = "#c8463a" }) => <g>
  <rect x={-170} y={-150} width={340} height={110} rx={30} fill={c} stroke={INK} strokeWidth={8} />
  <rect x={-200} y={-80} width={400} height={80} rx={24} fill={c} stroke={INK} strokeWidth={8} />
  <rect x={-220} y={-120} width={60} height={120} rx={24} fill={c} stroke={INK} strokeWidth={8} /><rect x={160} y={-120} width={60} height={120} rx={24} fill={c} stroke={INK} strokeWidth={8} />
  <rect x={-190} y={0} width={20} height={30} fill="#5a3818" stroke={INK} strokeWidth={6} /><rect x={170} y={0} width={20} height={30} fill="#5a3818" stroke={INK} strokeWidth={6} /></g>;

export const Piano: React.FC = () => <g>
  <rect x={-170} y={-300} width={340} height={300} rx={12} fill="#3a2418" stroke={INK} strokeWidth={8} />
  <rect x={-190} y={-150} width={380} height={40} rx={8} fill="#4a3020" stroke={INK} strokeWidth={7} />
  <rect x={-170} y={-112} width={340} height={44} fill="#fff" stroke={INK} strokeWidth={6} />
  {Array.from({ length: 13 }, (_, i) => <line key={i} x1={-170 + i * 26} y1={-112} x2={-170 + i * 26} y2={-68} stroke={INK} strokeWidth={3} />)}
  {[0, 1, 3, 4, 5, 7, 8, 10, 11].map((i) => <rect key={i} x={-158 + i * 26} y={-112} width={14} height={26} fill={INK} />)}
  <rect x={-150} y={-280} width={300} height={110} rx={8} fill="#4a3020" stroke={INK} strokeWidth={5} /></g>;

export const Spool: React.FC<{ c?: string }> = ({ c = "#e8344a" }) => <g>
  <rect x={-70} y={-110} width={140} height={22} rx={6} fill="#c9a03a" stroke={INK} strokeWidth={7} /><rect x={-70} y={88} width={140} height={22} rx={6} fill="#c9a03a" stroke={INK} strokeWidth={7} />
  <rect x={-55} y={-88} width={110} height={176} fill={c} stroke={INK} strokeWidth={7} />
  {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={-55} y1={-60 + i * 32} x2={55} y2={-48 + i * 32} stroke={INK} strokeWidth={3} opacity={0.4} />)}
  <path d="M55,40 Q120,60 100,140" stroke={c} strokeWidth={6} fill="none" /><line x1={92} y1={120} x2={130} y2={190} stroke="#999" strokeWidth={6} strokeLinecap="round" /></g>;

/** tiny storefront icon */
export const Shop: React.FC<{ c?: string; dim?: boolean }> = ({ c = "#c98a4a", dim }) => <g opacity={dim ? 0.25 : 1}>
  <rect x={-40} y={-60} width={80} height={60} fill="#f4e6c0" stroke={INK} strokeWidth={5} />
  <path d="M-48,-60 L-40,-82 L40,-82 L48,-60Z" fill={c} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
  <rect x={-12} y={-34} width={24} height={34} fill="#6a4a2a" stroke={INK} strokeWidth={4} /></g>;

/** two animated lines: a = flat-ish "demand", b = falling "workers" */
export const TwoLines: React.FC<{ s: number; t: number; la: string; lb: string }> = ({ s, t, la, lb }) => {
  const k = interpolate(s, [t + 0.2, t + 2.0], [0, 1], { ...clamp, easing: eio });
  const X0 = 360, X1 = 1560, Y = 760, H = 420; const n = 40;
  const pa = Array.from({ length: n + 1 }, (_, i) => { const u = (i / n) * k; return `${X0 + (X1 - X0) * u},${Y - H * (0.62 + 0.04 * Math.sin(u * 9))}`; }).join(" ");
  const pb = Array.from({ length: n + 1 }, (_, i) => { const u = (i / n) * k; return `${X0 + (X1 - X0) * u},${Y - H * (0.9 - 0.75 * u)}`; }).join(" ");
  return <g><line x1={X0} y1={Y} x2={X1} y2={Y} stroke="#fff" strokeWidth={6} opacity={0.6} /><line x1={X0} y1={Y} x2={X0} y2={Y - H - 40} stroke="#fff" strokeWidth={6} opacity={0.6} />
    <polyline points={pa} fill="none" stroke="#5fd38a" strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" />
    <polyline points={pb} fill="none" stroke="#e8344a" strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" />
    {k > 0.95 && <g><g transform={`translate(${X1 - 60},${Y - H * 0.62 - 70})`}><Label text={la} c="#5fd38a" size={46} /></g><g transform={`translate(${X1 - 60},${Y - H * 0.15 + 70})`}><Label text={lb} c="#ff9a8a" size={46} /></g></g>}</g>; };

/** price range bar with optional average marker */
export const RangeBar: React.FC<{ s: number; t: number; lo: string; hi: string; avg?: string; at?: number; y?: number }> = ({ s, t, lo, hi, avg, at = 0.3, y = 600 }) => {
  const k = pr(s, t + 0.1, 0.6); const X0 = 420, X1 = 1500;
  return <g><rect x={X0} y={y - 22} width={(X1 - X0) * k} height={44} rx={22} fill="#ffcf3f" stroke={INK} strokeWidth={7} />
    {k > 0.1 && <g transform={`translate(${X0},${y + 90})`}><Label text={lo} size={56} /></g>}
    {k > 0.95 && <g transform={`translate(${X1},${y + 90})`}><Label text={hi} size={56} /></g>}
    {avg && s > t + 0.9 && <g transform={`translate(${X0 + (X1 - X0) * at},${y}) scale(${pop(s, t + 0.9)})`}><path d="M0,-40 L-26,-90 L26,-90Z" fill="#e8344a" stroke={INK} strokeWidth={6} /><g transform="translate(0,-150)"><Label text={avg} c="#fff6dc" size={52} /></g></g>}</g>; };
void S;

export const Chimney: React.FC<{ s?: number }> = ({ s = 0 }) => <g>
  <path d="M-200,0 L0,-160 L200,0Z" fill="#8a3a2a" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
  <rect x={60} y={-230} width={80} height={170} fill="#b8582a" stroke={INK} strokeWidth={8} /><rect x={50} y={-250} width={100} height={26} fill="#7a3a1a" stroke={INK} strokeWidth={7} />
  {[0, 1, 2].map((i) => { const k = ((s * 0.6 + i / 3) % 1); return <circle key={i} cx={100 + Math.sin(k * 6) * 14} cy={-270 - k * 160} r={20 + k * 26} fill="#cfcfcf" opacity={0.7 * (1 - k)} />; })}</g>;
export const Pane: React.FC<{ broken?: boolean }> = ({ broken }) => <g>
  <rect x={-130} y={-170} width={260} height={340} fill="#6a4a2a" stroke={INK} strokeWidth={8} />
  <rect x={-108} y={-148} width={216} height={296} fill="#bfe9ff" stroke={INK} strokeWidth={5} />
  <path d="M-70,-110 L-20,-150 M-90,-60 L-10,-130" stroke="#fff" strokeWidth={8} opacity={0.7} />
  {broken && <path d="M10,0 L-80,-90 M10,0 L90,-120 M10,0 L100,60 M10,0 L-60,120 M10,0 L-100,30" stroke={INK} strokeWidth={5} />}</g>;
export const Washer: React.FC<{ s?: number }> = ({ s = 0 }) => <g>
  <rect x={-130} y={-300} width={260} height={300} rx={18} fill="#f4f1ea" stroke={INK} strokeWidth={8} /><rect x={-130} y={-300} width={260} height={56} rx={14} fill="#d9d4c8" stroke={INK} strokeWidth={7} />
  <circle cx={70} cy={-272} r={14} fill="#5fd38a" stroke={INK} strokeWidth={4} /><circle cx={0} cy={-125} r={88} fill="#2a3a4a" stroke={INK} strokeWidth={8} /><circle cx={0} cy={-125} r={64} fill="#7fc8ff" stroke={INK} strokeWidth={5} />
  <path d={`M${-40 * Math.cos(s * 4)},${-125 - 40 * Math.sin(s * 4)} Q0,-125 ${40 * Math.cos(s * 4)},${-125 + 40 * Math.sin(s * 4)}`} stroke="#fff" strokeWidth={8} fill="none" opacity={0.7} /></g>;
export const Mower: React.FC = () => <g>
  <path d="M-170,-60 L120,-60 L150,-10 L-170,-10Z" fill="#e8344a" stroke={INK} strokeWidth={8} strokeLinejoin="round" /><rect x={-60} y={-120} width={90} height={60} rx={10} fill="#3a3a3a" stroke={INK} strokeWidth={7} />
  <line x1={-160} y1={-60} x2={-260} y2={-260} stroke={INK} strokeWidth={14} strokeLinecap="round" /><line x1={-280} y1={-260} x2={-230} y2={-270} stroke={INK} strokeWidth={14} strokeLinecap="round" />
  {[-130, 110].map((x) => <g key={x}><circle cx={x} cy={0} r={34} fill="#2a2a30" stroke={INK} strokeWidth={7} /><circle cx={x} cy={0} r={12} fill="#999" /></g>)}</g>;
export const Motor: React.FC<{ s?: number }> = ({ s = 0 }) => <g>
  <rect x={-170} y={-130} width={300} height={200} rx={40} fill="#3d6a8a" stroke={INK} strokeWidth={8} />
  {Array.from({ length: 7 }, (_, i) => <line key={i} x1={-140 + i * 40} y1={-130} x2={-140 + i * 40} y2={70} stroke={INK} strokeWidth={4} opacity={0.5} />)}
  <rect x={130} y={-50} width={90} height={40} fill="#999" stroke={INK} strokeWidth={6} /><g transform={`translate(230,-30) rotate(${s * 400})`}><rect x={-8} y={-40} width={16} height={80} fill="#ffcf3f" stroke={INK} strokeWidth={4} /></g>
  <rect x={-150} y={70} width={260} height={30} rx={8} fill="#2a3a4a" stroke={INK} strokeWidth={7} /><rect x={-80} y={-170} width={110} height={44} rx={8} fill="#c87a3a" stroke={INK} strokeWidth={6} /></g>;
/** two vertical bars comparison */
export const Bars2: React.FC<{ s: number; t: number; a: number; b: number; la: string; lb: string; va: string; vb: string }> = ({ s, t, a, b, la, lb, va, vb }) => {
  const k = pr(s, t + 0.2, 0.8); const H = 520, Y = 860;
  return <g>{[[a, la, va, 700, "#5fd38a"], [b, lb, vb, 1220, "#ff9a8a"]].map(([v, l, vv, x, c], i) => { const h = H * (v as number) * k; return <g key={i}>
    <rect x={(x as number) - 110} y={Y - h} width={220} height={h} rx={12} fill={c as string} stroke={INK} strokeWidth={8} />
    {k > 0.9 && <g transform={`translate(${x},${Y - h - 70})`}><Label text={vv as string} size={60} /></g>}<g transform={`translate(${x},${Y + 70})`}><Label text={l as string} c="#fff6dc" size={48} /></g></g>; })}</g>; };
