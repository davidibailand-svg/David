// Backgrounds, props and cast for "How Movie Theaters Make Money" (STICKMAN standard v2).
import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile } from "remotion";
import { clamp, eio, S, Depth } from "../../styles/stickstory/core";
import { Character, usePose2, useExpr2, type Look2 } from "../../styles/stickstory/rig2";
import { INK, Layer, Glow, Bulbs, Stars, Skyline, Beams, pop, pr, rnd } from "../../styles/stickstory/stickmanKit";

export const img = (n: string) => staticFile(`cines/${n}`);
// ---------- cast ----------
export const HERO: Look2 = { hair: "swoop", hairColor: "#3b2a20", hairLight: "#5a4030", outfit: "suit", hoodie: ["#26386b", "#1b2a54", "#34498a"], shirt: "#ffffff", tie: "#3d8ad6" };
export const FRIEND: Look2 = { hair: "bob", hairColor: "#2a1d18", hairLight: "#4a342a", outfit: "jacket", hoodie: ["#e04a5f", "#bf3348", "#f06b7e"], shirt: "#ffd36b" };
export const CLERK: Look2 = { hair: "spiky", hairColor: "#6a3a1a", hairLight: "#8a5a2a", outfit: "tshirt", hoodie: ["#e8344a", "#c42a3d", "#f05a6a"] };
export const STUDIO: Look2 = { hair: "bald", hairColor: "#2a2a2a", hairLight: "#444", glasses: "sun", outfit: "suit", hoodie: ["#1d1d24", "#121218", "#2c2c36"], shirt: "#ffffff", tie: "#ffcf3f" };
export const OWNER: Look2 = { hair: "side", hairColor: "#5a4030", hairLight: "#7a5a40", outfit: "suit", hoodie: ["#6a2a7a", "#521f60", "#8a3a9a"], shirt: "#ffffff", tie: "#e8344a", mustache: true };
export const MPGUY: Look2 = { hair: "spiky", hairColor: "#1d1d24", hairLight: "#333", outfit: "hoodie", hoodie: ["#e8344a", "#c42a3d", "#f05a6a"], glasses: "rect" };
export const GUEST = (c: string, h: Look2["hair"] = "swoop", hc = "#3a2a20"): Look2 => ({ hair: h, hairColor: hc, hairLight: hc, outfit: "tshirt", hoodie: [c, c, c] });

/** convenience wrapper: one character with keyed poses/expressions */
export const Actor: React.FC<{ x: number; y: number; R?: number; L: Look2; poses: [number, string][]; exprs: [number, any][]; rim?: string; id: string; prop?: React.ReactNode; sweat?: boolean; flip?: boolean }> =
  ({ x, y, R = 100, L, poses, exprs, rim, id, prop, sweat, flip }) => {
    const p = usePose2(poses.map(([t, p]) => ({ t, p }))); const e = useExpr2(exprs.map(([t, e]) => ({ t, e })));
    const c = <Character x={x} y={y} R={R} L={L} pose={p.pose} impact={p.impact} expr={e} rim={rim} id={id} prop={prop} sweat={sweat} />;
    return flip ? <g transform={`translate(${2 * x},0) scale(-1,1)`}>{c}</g> : c; };
export const standY = (R: number, floor: number) => floor + 40 - 1.85 * R;

// ---------- props ----------
export const Ticket: React.FC<{ w?: number; color?: string; label?: string }> = ({ w = 260, color = "#ffcf3f", label = "ADMIT ONE" }) => { const h = w * 0.5;
  return <g><path d={`M${-w / 2},${-h / 2} h${w} v${h * 0.32} a${h * 0.18},${h * 0.18} 0 0 0 0,${h * 0.36} v${h * 0.32} h${-w} v${-h * 0.32} a${h * 0.18},${h * 0.18} 0 0 0 0,${-h * 0.36} Z`} fill={color} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <line x1={w * 0.18} y1={-h / 2 + 8} x2={w * 0.18} y2={h / 2 - 8} stroke={INK} strokeWidth={4} strokeDasharray="8 8" />
    <text x={-w * 0.08} y={h * 0.09} fontFamily={S.bold} fontWeight={900} fontSize={h * 0.24} textAnchor="middle" fill={INK}>{label}</text></g>; };
export const Bucket: React.FC<{ sc?: number; s: number }> = ({ sc = 1, s }) => <g transform={`scale(${sc})`}>
  {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={-95 + (i % 7) * 32 + (i > 6 ? 16 : 0)} cy={-150 - (i > 6 ? 34 : 0) + Math.sin(s * 6 + i) * 2} r={26} fill="#fff6dc" stroke={INK} strokeWidth={5} />)}
  <path d="M-120,-140 L120,-140 L95,150 L-95,150 Z" fill="#fff" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
  {[-1, 0, 1].map((k) => <path key={k} d={`M${k * 80 - 22},-140 L${k * 80 + 22},-140 L${k * 64 + 18},150 L${k * 64 - 18},150 Z`} fill="#e8344a" />)}
  <path d="M-120,-140 L120,-140 L95,150 L-95,150 Z" fill="none" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
  <rect x={-70} y={-30} width={140} height={60} rx={10} fill="#ffcf3f" stroke={INK} strokeWidth={6} /><text y={14} fontFamily={S.bold} fontWeight={900} fontSize={36} textAnchor="middle" fill={INK}>POP</text></g>;
export const Cup: React.FC<{ color: string; sc?: number }> = ({ color, sc = 1 }) => <g transform={`scale(${sc})`}>
  <path d="M-55,-110 L55,-110 L42,110 L-42,110 Z" fill={color} stroke={INK} strokeWidth={7} strokeLinejoin="round" /><rect x={-62} y={-128} width={124} height={22} rx={8} fill="#fff" stroke={INK} strokeWidth={6} />
  <line x1={15} y1={-128} x2={35} y2={-200} stroke={INK} strokeWidth={12} strokeLinecap="round" /><line x1={15} y1={-128} x2={35} y2={-200} stroke="#ffcf3f" strokeWidth={6} strokeLinecap="round" /></g>;
export const Coin: React.FC<{ r?: number; label?: string; c?: string }> = ({ r = 40, label = "$", c = "#ffcf3f" }) => <g><circle r={r} fill={c} stroke={INK} strokeWidth={r * 0.14} /><circle r={r * 0.68} fill="none" stroke="#c99a1f" strokeWidth={r * 0.08} />
  <text y={r * 0.34} fontFamily={S.bold} fontWeight={900} fontSize={r * 0.95} textAnchor="middle" fill={INK}>{label}</text></g>;
export const Bill: React.FC<{ w?: number; label?: string }> = ({ w = 200, label = "$" }) => { const h = w * 0.48; return <g>
  <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={w * 0.05} fill="#5fd38a" stroke={INK} strokeWidth={w * 0.035} /><rect x={-w / 2 + w * 0.07} y={-h / 2 + h * 0.12} width={w * 0.86} height={h * 0.76} rx={w * 0.03} fill="none" stroke="#2f9a5a" strokeWidth={w * 0.02} />
  <text y={h * 0.15} fontFamily={S.bold} fontWeight={900} fontSize={h * 0.42} textAnchor="middle" fill={INK}>{label}</text></g>; };
export const Printer: React.FC = () => <g><rect x={-170} y={-60} width={340} height={150} rx={20} fill="#e9eef3" stroke={INK} strokeWidth={8} /><rect x={-130} y={-110} width={260} height={60} rx={10} fill="#cfd8dc" stroke={INK} strokeWidth={7} />
  <rect x={-110} y={-150} width={220} height={50} fill="#fff" stroke={INK} strokeWidth={6} /><rect x={-120} y={40} width={240} height={22} rx={6} fill="#2a2440" /><circle cx={130} cy={-20} r={12} fill="#2fd17a" stroke={INK} strokeWidth={4} /></g>;
export const Cartridge: React.FC<{ c?: string }> = ({ c = "#3dd6f5" }) => <g><rect x={-55} y={-80} width={110} height={160} rx={14} fill="#2a2440" stroke={INK} strokeWidth={7} /><rect x={-40} y={-20} width={80} height={80} rx={8} fill={c} stroke={INK} strokeWidth={5} />
  <rect x={-25} y={-70} width={50} height={30} rx={5} fill="#fff" stroke={INK} strokeWidth={4} /><text y={-48} fontFamily={S.bold} fontWeight={900} fontSize={20} textAnchor="middle" fill={INK}>INK</text></g>;
export const Seat: React.FC<{ c?: string; who?: Look2 | null; s?: number; i?: number }> = ({ c = "#c42a3d", who, s = 0, i = 0 }) => <g>
  {who && <g transform={`translate(0,${-20 + Math.sin(s * 2 + i) * 2})`}><circle cy={-70} r={42} fill="#f3c99b" stroke={INK} strokeWidth={5} /><path d={`M-42,-78 Q-40,-118 0,-116 Q40,-118 42,-78`} fill={who.hairColor} stroke={INK} strokeWidth={5} /></g>}
  <rect x={-60} y={-60} width={120} height={110} rx={22} fill={c} stroke={INK} strokeWidth={6} /><rect x={-70} y={10} width={140} height={46} rx={14} fill={c} stroke={INK} strokeWidth={6} filter="brightness(0.85)" /></g>;
export const Stamp: React.FC<{ s: number; t: number; x: number; y: number; text: string; c?: string; size?: number }> = ({ s, t, x, y, text, c = "#e8344a", size = 92 }) => { if (s < t) return null;
  const k = interpolate(s, [t, t + 0.12], [1.8, 1], clamp); const w = text.length * size * 0.62 + 60;
  return <g transform={`translate(${x},${y}) rotate(-10) scale(${k})`} opacity={interpolate(s, [t, t + 0.08], [0, 0.95], clamp)}><rect x={-w / 2} y={-size * 0.8} width={w} height={size * 1.5} rx={14} fill="rgba(255,255,255,0.15)" stroke={c} strokeWidth={12} />
    <text y={size * 0.32} fontFamily={S.bold} fontWeight={900} fontSize={size} textAnchor="middle" fill={c}>{text}</text></g>; };
export const Tag: React.FC<{ s: number; t: number; x: number; y: number; text: string; c?: string; size?: number; rot?: number; tc?: string }> = ({ s, t, x, y, text, c = "#2fd17a", size = 56, rot = -4, tc = "#fff" }) => { if (s < t) return null;
  const w = text.length * size * 0.6 + 50; return <g transform={`translate(${x},${y}) rotate(${rot}) scale(${pop(s, t)})`}><rect x={-w / 2} y={-size * 0.85} width={w} height={size * 1.5} rx={size * 0.4} fill={c} stroke={INK} strokeWidth={7} />
    <text y={size * 0.3} fontFamily={S.bold} fontWeight={900} fontSize={size} textAnchor="middle" fill={tc} stroke={INK} strokeWidth={size * 0.08} paintOrder="stroke">{text}</text></g>; };
export const Card: React.FC<{ s: number; t: number; x: number; y: number; w: number; h: number; children: React.ReactNode; fill?: string; rot?: number }> = ({ s, t, x, y, w, h, children, fill = "#fff6dc", rot = 0 }) => s < t ? null :
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${pop(s, t)})`}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={26} fill={fill} stroke={INK} strokeWidth={8} style={{ filter: "drop-shadow(0 10px 0 rgba(0,0,0,0.25))" }} />{children}</g>;
export const Arrow: React.FC<{ s: number; t: number; x1: number; y1: number; x2: number; y2: number; c?: string; bend?: number }> = ({ s, t, x1, y1, x2, y2, c = "#fff", bend = -120 }) => { const k = pr(s, t, 0.5, eio); if (k <= 0) return null;
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2 + bend; const L = Math.hypot(x2 - x1, y2 - y1) * 1.3; const ang = Math.atan2(y2 - my, x2 - mx);
  return <g><path d={`M${x1},${y1} Q${mx},${my} ${x2},${y2}`} stroke={INK} strokeWidth={18} fill="none" strokeLinecap="round" strokeDasharray={L} strokeDashoffset={L * (1 - k)} />
    <path d={`M${x1},${y1} Q${mx},${my} ${x2},${y2}`} stroke={c} strokeWidth={9} fill="none" strokeLinecap="round" strokeDasharray={L} strokeDashoffset={L * (1 - k)} />
    {k > 0.95 && <polygon points="0,-22 34,0 0,22" fill={c} stroke={INK} strokeWidth={6} strokeLinejoin="round" transform={`translate(${x2},${y2}) rotate(${ang * 180 / Math.PI})`} />}</g>; };

// ---------- sets ----------
export const NightSet: React.FC<{ s: number; title?: string; sub?: string }> = ({ s, title = "SPACE BURGERS 3", sub = "NOW SHOWING" }) => { const neon = rnd(Math.floor(s * 12)) > 0.06 ? 1 : 0.35;
  return <>
    <Layer><defs><linearGradient id="nsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#140b3a" /><stop offset="0.55" stopColor="#3b1a6e" /><stop offset="1" stopColor="#c2407a" /></linearGradient></defs>
      <rect width={1920} height={1080} fill="url(#nsky)" /><Stars s={s} /><circle cx={1650} cy={150} r={70} fill="#ffe9b0" /><Glow cx={1650} cy={150} r={150} color="#ffe9b0" o={0.25} /></Layer>
    <Depth d={3}><Layer><Skyline /></Layer></Depth>
    <Layer><defs><linearGradient id="nwall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5a2a7a" /><stop offset="1" stopColor="#3a1858" /></linearGradient></defs>
      <rect x={420} y={230} width={1080} height={620} fill="url(#nwall)" stroke={INK} strokeWidth={9} />
      <rect x={380} y={330} width={1160} height={170} rx={16} fill="#1c1030" stroke={INK} strokeWidth={9} /><Bulbs s={s} x={380} y={330} w={1160} h={170} n={58} />
      <text x={960} y={392} fontFamily={S.bold} fontWeight={900} fontSize={46} textAnchor="middle" fill="#ffcf3f">{sub}</text>
      <text x={960} y={460} fontFamily={S.bold} fontWeight={900} fontSize={58} textAnchor="middle" fill="#fff">{title}</text>
      <g opacity={neon}><rect x={790} y={140} width={340} height={120} rx={24} fill="#1c1030" stroke="#ff4fd8" strokeWidth={8} /><Glow cx={960} cy={200} r={170} color="#ff4fd8" o={0.35 * neon} />
        <text x={960} y={228} fontFamily={S.hand} fontWeight={700} fontSize={84} textAnchor="middle" fill="#ffe0fb" stroke="#ff4fd8" strokeWidth={4}>Cinema</text></g>
      {[["#2fb8a8", "#f7d046"], ["#ef6a3a", "#fff"], ["#4b6ae0", "#ffcf3f"]].map(([c, a], i) => <g key={i} transform={`translate(${470 + i * 150 + (i > 1 ? 690 : 0)},560)`}>
        <rect width={120} height={180} rx={6} fill={c} stroke={INK} strokeWidth={7} /><circle cx={60} cy={70} r={30} fill={a} stroke={INK} strokeWidth={5} /><rect x={20} y={125} width={80} height={14} rx={4} fill={a} /></g>)}
      <rect x={880} y={560} width={300} height={290} rx={14} fill="#d93a52" stroke={INK} strokeWidth={8} /><rect x={905} y={590} width={250} height={150} rx={10} fill="#ffe7a8" stroke={INK} strokeWidth={6} />
      <Glow cx={1030} cy={660} r={180} color="#ffd36b" o={0.35} /><rect x={880} y={530} width={300} height={44} rx={10} fill="#ffcf3f" stroke={INK} strokeWidth={7} /><text x={1030} y={563} fontFamily={S.bold} fontWeight={900} fontSize={30} textAnchor="middle" fill={INK}>TICKETS</text>
      <circle cx={1030} cy={665} r={34} fill="#f3c99b" stroke={INK} strokeWidth={5} /><circle cx={1018} cy={660} r={4} fill={INK} /><circle cx={1042} cy={660} r={4} fill={INK} /><path d="M1018,676 q12,8 24,0" stroke={INK} strokeWidth={4} fill="none" />
      {[260, 1660].map((x) => <g key={x}><rect x={x - 8} y={480} width={16} height={380} fill="#2a2440" stroke={INK} strokeWidth={4} /><circle cx={x} cy={470} r={26} fill="#fff1b8" stroke={INK} strokeWidth={5} /><Glow cx={x} cy={480} r={130} color="#ffe39a" o={0.35} /></g>)}
      <rect y={850} width={1920} height={230} fill="#2a2248" />{Array.from({ length: 12 }, (_, i) => <line key={i} x1={i * 180} y1={850} x2={i * 180 - 120} y2={1080} stroke="#4a3f72" strokeWidth={4} />)}</Layer></>; };
export const NightFloor: React.FC = () => <Layer><rect y={890} width={1920} height={190} fill="#1e1838" /><rect y={880} width={1920} height={16} fill="#52457e" /></Layer>;

export const LobbySet: React.FC<{ s: number; boards?: boolean }> = ({ s, boards = true }) => <Layer>
  <defs><linearGradient id="lbg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff7a3d" /><stop offset="0.6" stopColor="#e2365a" /><stop offset="1" stopColor="#7a1f5e" /></linearGradient>
    <pattern id="lchk" width="120" height="120" patternUnits="userSpaceOnUse"><rect width={120} height={120} fill="#3a1f4e" /><rect width={60} height={60} fill="#52306a" /><rect x={60} y={60} width={60} height={60} fill="#52306a" /></pattern></defs>
  <rect width={1920} height={1080} fill="url(#lbg)" /><Beams s={s} />
  {boards && [["POPCORN", "$9.50", "#ffcf3f"], ["DRINKS", "$7.25", "#3dd6f5"], ["CANDY", "$6.00", "#ff6fd8"], ["COMBO", "$24", "#2fd17a"]].map(([n, p, c], i) => <g key={n} transform={`translate(${260 + i * 400},120)`}>
    <rect width={360} height={230} rx={18} fill="#1c1030" stroke={INK} strokeWidth={8} /><rect x={12} y={12} width={336} height={206} rx={12} fill="none" stroke={c} strokeWidth={5} opacity={0.6 + 0.4 * Math.sin(s * 3 + i)} />
    <text x={180} y={90} fontFamily={S.bold} fontWeight={900} fontSize={48} textAnchor="middle" fill={c}>{n}</text><text x={180} y={170} fontFamily={S.bold} fontWeight={900} fontSize={64} textAnchor="middle" fill="#fff">{p}</text></g>)}
  {[200, 600, 1000, 1400, 1800].map((x, i) => <g key={x} transform={`rotate(${Math.sin(s * 1.6 + i) * 6} ${x} 0)`}><line x1={x} y1={0} x2={x} y2={60} stroke={INK} strokeWidth={4} /><path d={`M${x - 40},90 Q${x},40 ${x + 40},90 Z`} fill="#2a1d3e" stroke={INK} strokeWidth={5} /><Glow cx={x} cy={100} r={60} color="#fff1b8" o={0.5} /></g>)}
  <rect y={880} width={1920} height={200} fill="url(#lchk)" />
  <g transform="translate(1520,420)"><rect x={-150} y={-60} width={300} height={360} rx={14} fill="#e8344a" stroke={INK} strokeWidth={8} /><rect x={-125} y={-35} width={250} height={240} rx={8} fill="#fff7d6" stroke={INK} strokeWidth={6} />
    <Glow cx={0} cy={80} r={150} color="#fff1a0" o={0.4} />{Array.from({ length: 34 }, (_, i) => <circle key={i} cx={-100 + rnd(i) * 200} cy={180 - rnd(i + 5) * 60} r={14} fill="#fff" stroke={INK} strokeWidth={3} />)}
    {Array.from({ length: 16 }, (_, i) => { const t0 = (s * 1.4 + rnd(i) * 3) % 1; return <circle key={i} cx={-60 + rnd(i + 9) * 120 + (rnd(i) - 0.5) * 140 * t0} cy={-10 + 220 * t0 * t0 - 160 * t0} r={11} fill="#fff" stroke={INK} strokeWidth={3} />; })}
    <rect x={-150} y={-110} width={300} height={56} rx={12} fill="#ffcf3f" stroke={INK} strokeWidth={7} /><text y={-70} fontFamily={S.bold} fontWeight={900} fontSize={36} textAnchor="middle" fill={INK}>POPCORN</text></g>
  <g transform="translate(330,520)"><rect x={-130} y={-130} width={260} height={300} rx={14} fill="#3dd6f5" stroke={INK} strokeWidth={8} />
    {[-70, 0, 70].map((x, i) => <g key={x}><rect x={x - 22} y={-90} width={44} height={70} rx={8} fill={["#e8344a", "#2fd17a", "#ffcf3f"][i]} stroke={INK} strokeWidth={5} /><rect x={x - 6} y={-20} width={12} height={40} fill="#cfd8dc" stroke={INK} strokeWidth={4} /></g>)}</g></Layer>;
export const Counter: React.FC<{ x?: number; w?: number }> = ({ x = 600, w = 1400 }) => <Layer>
  <defs><linearGradient id="ctr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd24a" /><stop offset="1" stopColor="#e89a1f" /></linearGradient></defs>
  <rect x={x} y={700} width={w} height={200} rx={10} fill="url(#ctr)" stroke={INK} strokeWidth={9} /><rect x={x} y={690} width={w} height={30} rx={8} fill="#fff1b8" stroke={INK} strokeWidth={7} />
  {Array.from({ length: Math.floor(w / 200) }, (_, i) => <rect key={i} x={x + 40 + i * 195} y={740} width={150} height={130} rx={10} fill="#ffe17a" stroke={INK} strokeWidth={5} opacity={0.6} />)}</Layer>;

export const DataSet: React.FC<{ s: number; c1?: string; c2?: string; floor?: boolean }> = ({ s, c1 = "#4b6ae0", c2 = "#1c1550", floor = true }) => <Layer>
  <defs><radialGradient id={`ds${c1.slice(1)}`} cx="50%" cy="40%" r="70%"><stop offset="0" stopColor={c1} /><stop offset="1" stopColor={c2} /></radialGradient></defs>
  <rect width={1920} height={1080} fill={`url(#ds${c1.slice(1)})`} />
  {Array.from({ length: 18 }, (_, i) => <polygon key={i} points="960,520 2900,0 2900,260" transform={`rotate(${i * 20 + s * 6} 960 520)`} fill="#ffffff" opacity={0.035} />)}
  {floor && <rect y={1000} width={1920} height={80} fill={c2} />}</Layer>;
export const DarkSet: React.FC<{ s: number; spot?: number; x?: number }> = ({ s, spot = 1, x = 960 }) => <Layer>
  <defs><radialGradient id="dspot" cx="50%" cy="55%" r="45%"><stop offset="0" stopColor="#fff4c4" stopOpacity={0.9} /><stop offset="1" stopColor="#fff4c4" stopOpacity={0} /></radialGradient></defs>
  <rect width={1920} height={1080} fill="#1a0e36" />{Array.from({ length: 30 }, (_, i) => <circle key={i} cx={rnd(i) * 1920} cy={rnd(i + 50) * 800} r={2 + rnd(i + 3) * 3} fill="#b9a8ff" opacity={0.15 + 0.2 * Math.abs(Math.sin(s + i))} />)}
  <polygon points={`${x - 80},-20 ${x + 80},-20 ${x + 400},1080 ${x - 400},1080`} fill="url(#dspot)" opacity={spot} /><rect y={900} width={1920} height={180} fill="#120828" /></Layer>;
export const TheaterSet: React.FC<{ s: number; fill?: number; screen?: React.ReactNode; dim?: number }> = ({ s, fill = 0, screen, dim = 0 }) => { const cols = ["#f2b84b", "#5fb3ff", "#ff7a9a", "#7ad67a", "#c39bff", "#ffd36b"];
  return <Layer>
    <defs><linearGradient id="thw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a0f2a" /><stop offset="1" stopColor="#1a0614" /></linearGradient></defs>
    <rect width={1920} height={1080} fill="url(#thw)" />
    {[0, 1].map((k) => <rect key={k} x={k ? 1640 : 0} y={0} width={280} height={1080} fill="#8a1020" stroke={INK} strokeWidth={6} />)}
    {[0, 1].map((k) => Array.from({ length: 6 }, (_, i) => <line key={`${k}${i}`} x1={(k ? 1660 : 20) + i * 45} y1={0} x2={(k ? 1660 : 20) + i * 45} y2={1080} stroke="#5a0a16" strokeWidth={6} />))}
    <rect x={360} y={70} width={1200} height={520} rx={10} fill="#0d0d16" stroke={INK} strokeWidth={10} /><Glow cx={960} cy={330} r={500} color="#b8d4ff" o={0.12} />
    <svg x={370} y={80} width={1180} height={500}>{screen}</svg>
    {[0, 1, 2].map((row) => Array.from({ length: 9 - row }, (_, i) => { const n = row * 9 + i; const on = rnd(n * 3 + 1) < fill;
      return <g key={n} transform={`translate(${960 + (i - (8 - row) / 2) * (190 + row * 20)},${700 + row * 140}) scale(${1 + row * 0.18})`}><Seat who={on ? GUEST(cols[n % 6], (["swoop", "bob", "spiky", "bald"] as const)[n % 4], ["#3a2a20", "#1d1d24", "#6a3a1a", "#2a1d18"][n % 4]) : null} s={s} i={n} /></g>; }))}
    {dim > 0 && <rect width={1920} height={1080} fill="#000" opacity={dim} />}</Layer>; };
export const StudioSet: React.FC<{ s: number }> = ({ s }) => <Layer>
  <defs><linearGradient id="stsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5ec8ff" /><stop offset="1" stopColor="#ffd9a0" /></linearGradient></defs>
  <rect width={1920} height={1080} fill="url(#stsky)" /><circle cx={1600} cy={170} r={90} fill="#fff3a0" /><Glow cx={1600} cy={170} r={200} color="#fff3a0" o={0.4} />
  <path d="M0,560 Q300,420 600,520 Q900,400 1250,500 Q1600,420 1920,520 L1920,700 L0,700 Z" fill="#c98b5a" opacity={0.7} />
  {["H", "O", "L", "L", "Y", "W", "O", "O", "D"].map((c, i) => <text key={i} x={560 + i * 90} y={480 - Math.sin(i / 2) * 20} fontFamily={S.bold} fontWeight={900} fontSize={70} fill="#fff" stroke={INK} strokeWidth={4} paintOrder="stroke">{c}</text>)}
  {[0, 1, 2].map((i) => <g key={i} transform={`translate(${250 + i * 520},620)`}><rect x={-200} y={-120} width={400} height={300} fill={["#f2e2c4", "#e9d2b0", "#f2e2c4"][i]} stroke={INK} strokeWidth={8} /><path d="M-210,-120 Q0,-260 210,-120 Z" fill="#d9c09a" stroke={INK} strokeWidth={8} />
    <text y={20} fontFamily={S.bold} fontWeight={900} fontSize={60} textAnchor="middle" fill={INK} opacity={0.5}>{i + 1}</text></g>)}
  {[80, 1840].map((x, i) => <g key={x} transform={`translate(${x},880) rotate(${Math.sin(s + i) * 2})`}><rect x={-14} y={-420} width={28} height={420} fill="#8a5a3a" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 6 }, (_, k) => <path key={k} d={`M0,-420 q${Math.cos(k) * 120},-60 ${Math.cos(k * 1.1) * 200},20`} stroke="#2f9a5a" strokeWidth={26} fill="none" strokeLinecap="round" />)}</g>)}
  <rect y={880} width={1920} height={200} fill="#d9b88a" /></Layer>;
export const VintageSet: React.FC<{ s: number; gray?: boolean }> = ({ s, gray }) => <Layer>
  <defs><linearGradient id={gray ? "vg" : "vs"} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={gray ? "#6a6a72" : "#c9a46a"} /><stop offset="1" stopColor={gray ? "#2a2a30" : "#6a4a2a"} /></linearGradient></defs>
  <rect width={1920} height={1080} fill={`url(#${gray ? "vg" : "vs"})`} />
  {!gray && <>{[300, 700, 1220, 1620].map((x) => <rect key={x} x={x - 40} y={120} width={80} height={760} fill="#e8cf9a" stroke={INK} strokeWidth={7} />)}
    <g transform={`translate(960,120) rotate(${Math.sin(s) * 2})`}><line y1={-120} y2={0} stroke={INK} strokeWidth={5} /><path d="M-150,0 Q0,120 150,0 Z" fill="#ffd36b" stroke={INK} strokeWidth={6} /><Glow cx={0} cy={40} r={180} color="#fff1b8" o={0.5} />
      {[-110, -55, 0, 55, 110].map((x) => <circle key={x} cx={x} cy={50 + Math.abs(x) * -0.2} r={12} fill="#fff8d0" stroke={INK} strokeWidth={4} />)}</g>
    <rect y={860} width={1920} height={220} fill="#8a1020" /><rect y={860} width={1920} height={20} fill="#ffcf3f" /></>}
  {gray && <rect y={860} width={1920} height={220} fill="#1e1e24" />}
  {Array.from({ length: 60 }, (_, i) => <circle key={i} cx={rnd(i + Math.floor(s * 8) * 7) * 1920} cy={rnd(i * 3 + Math.floor(s * 8)) * 1080} r={1.5} fill="#000" opacity={0.25} />)}</Layer>;
export const HomeSet: React.FC<{ s: number; tv?: React.ReactNode }> = ({ s, tv }) => <Layer>
  <rect width={1920} height={1080} fill="#4a6fb0" />{Array.from({ length: 10 }, (_, i) => <rect key={i} x={i * 200} y={0} width={100} height={880} fill="#5a7fc0" opacity={0.5} />)}
  <rect x={150} y={150} width={360} height={320} rx={10} fill="#1c1550" stroke={INK} strokeWidth={9} /><Stars s={s} n={14} h={300} /><line x1={330} y1={150} x2={330} y2={470} stroke={INK} strokeWidth={7} /><line x1={150} y1={310} x2={510} y2={310} stroke={INK} strokeWidth={7} />
  <rect x={1040} y={220} width={640} height={380} rx={16} fill="#111" stroke={INK} strokeWidth={10} /><Glow cx={1360} cy={410} r={360} color="#7fc8ff" o={0.2} />
  <svg x={1060} y={240} width={600} height={340}>{tv}</svg><rect x={1320} y={600} width={80} height={60} fill="#2a2440" />
  <rect y={880} width={1920} height={200} fill="#8a5a3a" /><rect y={860} width={1920} height={30} fill="#6a4228" /></Layer>;
export const Couch: React.FC = () => <Layer><rect x={260} y={700} width={680} height={180} rx={30} fill="#e8344a" stroke={INK} strokeWidth={9} /><rect x={220} y={640} width={80} height={240} rx={30} fill="#c42a3d" stroke={INK} strokeWidth={8} /><rect x={900} y={640} width={80} height={240} rx={30} fill="#c42a3d" stroke={INK} strokeWidth={8} /></Layer>;

/** real photo / screenshot as a framed card that pans (HTML, place inside AbsoluteFill or Cam) */
export const Photo: React.FC<{ src: string; x: number; y: number; w: number; h: number; s: number; t: number; rot?: number; children?: React.ReactNode; contain?: boolean }> = ({ src, x, y, w, h, s, t, rot = -2, children, contain }) => s < t ? null :
  <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, transform: `rotate(${rot}deg) scale(${pop(s, t)})`, border: `10px solid #fff`, outline: `6px solid ${INK}`, boxShadow: "0 24px 60px rgba(0,0,0,0.45)", background: "#fff", overflow: "hidden" }}>
    <Img src={src} style={{ width: "100%", height: "100%", objectFit: contain ? "contain" : "cover" }} />{children}</div>;
/** yellow marker highlight inside a Photo (coords in the photo's px box) */
export const HL: React.FC<{ s: number; t: number; x: number; y: number; w: number; h: number }> = ({ s, t, x, y, w, h }) =>
  <div style={{ position: "absolute", left: x, top: y, width: w * pr(s, t, 0.9, eio), height: h, background: "rgba(255,214,0,0.45)", borderRadius: 4, mixBlendMode: "multiply" }} />;
export const Full: React.FC<{ children: React.ReactNode }> = ({ children }) => <AbsoluteFill>{children}</AbsoluteFill>;

/** simple flat vector icons (no emoji fonts in the renderer) */
export const Icon: React.FC<{ k: string; sz?: number }> = ({ k, sz = 1 }) => { const st = { stroke: INK, strokeWidth: 6, strokeLinejoin: "round" as const };
  const g = (() => { switch (k) {
    case "building": return <g><rect x={-50} y={-40} width={100} height={90} fill="#b9c4d6" {...st} /><polygon points="-62,-40 0,-80 62,-40" fill="#8a5a7a" {...st} />{[-28, 0, 28].map((x) => <rect key={x} x={x - 9} y={-20} width={18} height={22} fill="#ffcf3f" stroke={INK} strokeWidth={3} />)}<rect x={-12} y={18} width={24} height={32} fill="#5b4636" stroke={INK} strokeWidth={4} /></g>;
    case "gear": return <g>{Array.from({ length: 8 }, (_, i) => <rect key={i} x={-10} y={-62} width={20} height={26} fill="#9aa3ad" {...st} transform={`rotate(${i * 45})`} />)}<circle r={42} fill="#9aa3ad" {...st} /><circle r={14} fill="#fff6dc" {...st} /></g>;
    case "bolt": return <polygon points="10,-60 -30,8 0,8 -12,60 32,-12 2,-12" fill="#ffcf3f" {...st} />;
    case "projector": return <g><rect x={-55} y={-25} width={90} height={60} rx={10} fill="#5a5470" {...st} /><circle cx={-25} cy={-40} r={20} fill="#9aa3ad" {...st} /><circle cx={15} cy={-40} r={20} fill="#9aa3ad" {...st} /><polygon points="35,-10 70,-30 70,30 35,15" fill="#fff6c8" {...st} /></g>;
    case "seat": return <g><rect x={-40} y={-50} width={80} height={70} rx={16} fill="#c42a3d" {...st} /><rect x={-50} y={10} width={100} height={34} rx={10} fill="#a02232" {...st} /></g>;
    case "broom": return <g><line x1={-30} y1={-55} x2={20} y2={20} stroke={INK} strokeWidth={10} strokeLinecap="round" /><line x1={-30} y1={-55} x2={20} y2={20} stroke="#c98b5a" strokeWidth={5} strokeLinecap="round" /><path d="M5,10 L45,0 L60,55 L15,60 Z" fill="#ffcf3f" {...st} /></g>;
    case "lock": return <g><path d="M-26,-10 V-30 A26,26 0 0 1 26,-30 V-10" fill="none" stroke={INK} strokeWidth={10} /><rect x={-40} y={-12} width={80} height={64} rx={10} fill="#ffcf3f" {...st} /><circle cy={18} r={8} fill={INK} /></g>;
    case "water": return <g><rect x={-22} y={-60} width={44} height={14} rx={4} fill="#3d8ad6" {...st} /><path d="M-30,-44 h60 v90 a10,10 0 0 1 -10,10 h-40 a10,10 0 0 1 -10,-10 Z" fill="#bfe6ff" {...st} /><rect x={-30} y={-6} width={60} height={26} fill="#3dd6f5" stroke={INK} strokeWidth={4} /></g>;
    case "plane": return <g><path d="M-60,0 L50,-8 Q70,0 50,8 Z" fill="#e9eef3" {...st} /><path d="M-5,-4 L-30,-50 L-12,-50 L20,-4 Z M-5,4 L-30,50 L-12,50 L20,4 Z" fill="#9aa3ad" {...st} /></g>;
    case "stadium": return <g><ellipse cy={20} rx={70} ry={30} fill="#2fd17a" {...st} /><path d="M-70,20 V-10 A70,30 0 0 1 70,-10 V20" fill="#b9c4d6" {...st} /></g>;
    case "store": return <g><rect x={-55} y={-30} width={110} height={80} fill="#fff6dc" {...st} /><path d="M-62,-30 L-50,-60 L50,-60 L62,-30 Z" fill="#2fd17a" {...st} /><rect x={-15} y={10} width={30} height={40} fill="#5b4636" stroke={INK} strokeWidth={4} /></g>;
    case "refill": return <g><path d="M-40,0 A40,40 0 1 1 0,40" fill="none" stroke={INK} strokeWidth={12} /><path d="M-40,0 A40,40 0 1 1 0,40" fill="none" stroke="#3dd6f5" strokeWidth={6} /><polygon points="-10,40 14,28 14,52" fill="#3dd6f5" {...st} /></g>;
    case "imax": return <g><rect x={-70} y={-40} width={140} height={80} rx={12} fill="#1c1550" {...st} /><text y={14} fontFamily={S.bold} fontWeight={900} fontSize={38} textAnchor="middle" fill="#3dd6f5">IMAX</text></g>;
    case "dolby": return <g><rect x={-70} y={-40} width={140} height={80} rx={12} fill="#111" {...st} /><text y={14} fontFamily={S.bold} fontWeight={900} fontSize={34} textAnchor="middle" fill="#fff">DOLBY</text></g>;
    case "recliner": return <g><path d="M-50,-50 L-20,-50 L-10,10 L50,10 L50,40 L-40,40 Z" fill="#7a3ae0" {...st} /><rect x={-60} y={40} width={120} height={14} fill={INK} /></g>;
    case "party": return <g><circle cx={-25} cy={-25} r={26} fill="#ff6fd8" {...st} /><circle cx={22} cy={-35} r={24} fill="#ffcf3f" {...st} /><line x1={-25} y1={1} x2={-5} y2={55} stroke={INK} strokeWidth={4} /><line x1={22} y1={-11} x2={-5} y2={55} stroke={INK} strokeWidth={4} /></g>;
    case "card": return <g><rect x={-70} y={-45} width={140} height={90} rx={12} fill="#e8344a" {...st} /><rect x={-70} y={-25} width={140} height={18} fill={INK} /><text x={30} y={32} fontFamily={S.bold} fontWeight={900} fontSize={22} textAnchor="middle" fill="#fff">A-LIST</text></g>;
    case "calendar": return <g><rect x={-55} y={-50} width={110} height={100} rx={10} fill="#fff6dc" {...st} /><rect x={-55} y={-50} width={110} height={28} rx={10} fill="#e8344a" {...st} /></g>;
    case "sun": return <g>{Array.from({ length: 8 }, (_, i) => <line key={i} x1={0} y1={-50} x2={0} y2={-70} stroke={INK} strokeWidth={8} strokeLinecap="round" transform={`rotate(${i * 45})`} />)}<circle r={40} fill="#ffcf3f" {...st} /></g>;
    case "family": return <g>{[-40, 0, 40].map((x, i) => <g key={x}><circle cx={x} cy={i === 1 ? -10 : -30} r={i === 1 ? 16 : 20} fill="#f3c99b" {...st} strokeWidth={4} /><rect x={x - 18} y={i === 1 ? 8 : -8} width={36} height={i === 1 ? 34 : 50} rx={10} fill={["#3dd6f5", "#ffcf3f", "#ff6fd8"][i]} stroke={INK} strokeWidth={4} /></g>)}</g>;
    case "snow": return <g>{[0, 60, 120].map((r) => <line key={r} x1={0} y1={-55} x2={0} y2={55} stroke="#bfe6ff" strokeWidth={10} strokeLinecap="round" transform={`rotate(${r})`} />)}</g>;
    case "tv": return <g><rect x={-70} y={-45} width={140} height={90} rx={10} fill="#1c1550" {...st} /><rect x={-58} y={-34} width={116} height={68} fill="#7fc8ff" /><rect x={-20} y={45} width={40} height={14} fill={INK} /></g>;
    default: return <circle r={40} fill="#ccc" {...st} />; } })();
  return <g transform={`scale(${sz})`}>{g}</g>; };
