// Thumbnails for "What If You Were Born as Jensen Huang?" — VINTAGE COMIC v1 (stills, 1920x1080).
import React from "react";
import { AbsoluteFill } from "remotion";
import { L, Fonts, Film, Person, Baby, Toilet, Brush, Chip, Stage, Bathroom, Crowd, Room, Lamp, INK, CYAN, HEAD } from "./kit";
import { J_KID, J_NOW, GhostTower } from "./ShotsA";

const T = 1.3; // frozen time for blink/breath
const Txt: React.FC<{ x: number; y: number; text: string; size: number; color?: string; rot?: number; anchor?: "middle" | "start" | "end" }> = ({ x, y, text, size, color = "#fff", rot = -3, anchor = "middle" }) =>
  <g transform={`translate(${x},${y}) rotate(${rot})`}>
    <text textAnchor={anchor} x={8} y={10} fontFamily={HEAD} fontSize={size} fill="#000" opacity={0.55}>{text}</text>
    <text textAnchor={anchor} fontFamily={HEAD} fontSize={size} fill={color} stroke={INK} strokeWidth={size / 6.5} paintOrder="stroke" strokeLinejoin="round">{text}</text></g>;
const Badge: React.FC<{ x: number; y: number; text: string; c?: string }> = ({ x, y, text, c = "#fff" }) => <Txt x={x} y={y} text={text} size={86} color={c} rot={-5} />;
const Glow: React.FC<{ x: number; y: number; r: number; c: string; o?: number }> = ({ x, y, r, c, o = 0.5 }) => <><defs><radialGradient id={`g${x}${y}`}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient></defs><circle cx={x} cy={y} r={r} fill={`url(#g${x}${y})`} /></>;

/** A — "SAME KID": split screen, bathroom kid vs. CEO on stage */
export const ThumbA: React.FC = () => <AbsoluteFill style={{ background: "#000" }}><Fonts />
  <L><defs><clipPath id="tl"><rect width={950} height={1080} /></clipPath><clipPath id="tr"><rect x={970} width={950} height={1080} /></clipPath></defs>
    <g clipPath="url(#tl)"><g transform="translate(-520,-120) scale(1.12)"><Bathroom /></g><rect width={960} height={1080} fill="#1a2a3a" opacity={0.35} />
      <g transform="translate(560,820)"><Toilet /></g>
      <Person s={T} x={330} y={1060} {...J_KID} sc={2.4} pose="scrub" mood="sad" item={<g transform="translate(0,-30) rotate(35)"><Brush /></g>} /></g>
    <g clipPath="url(#tr)"><g transform="translate(480,0)"><Stage s={0.4} /><Glow x={960} y={600} r={520} c="#ffd27a" o={0.45} /></g>
      <Person s={T} x={1440} y={1110} {...J_NOW} sc={2.15} pose="cheer" mood="laugh" /><g transform="translate(0,60)"><Crowd s={0} y={1180} n={10} /></g></g>
    <rect x={950} width={20} height={1080} fill={INK} />
    <Txt x={960} y={190} text="SAME KID" size={200} color="#f7e27a" rot={-2} />
    <Badge x={250} y={360} text="AGE 9" /><Badge x={1700} y={360} text="AGE 63" c="#9cf06a" /></L>
  <Film f={3} /></AbsoluteFill>;

/** B — "TOILETS → $5 TRILLION": kid scrubbing, ghost future behind */
export const ThumbB: React.FC = () => <AbsoluteFill style={{ background: "#000" }}><Fonts />
  <L><g transform="translate(-200,-60) scale(1.1)"><Bathroom /></g><rect width={1920} height={1080} fill="#1a2a3a" opacity={0.3} />
    <Glow x={1420} y={480} r={560} c={CYAN} o={0.35} />
    <g transform="translate(1440,560) scale(2.3)" opacity={0.95}><GhostTower /></g>
    <g transform="translate(1180,300) scale(1.25) rotate(-8)"><Chip ghost label="$5T" /></g>
    <g transform="translate(860,830) scale(1.25)"><Toilet /></g>
    <Person s={T} x={560} y={1080} {...J_KID} sc={2.55} pose="scrub" mood="worry" look={0.6} item={<g transform="translate(0,-30) rotate(35)"><Brush /></g>} />
    <Txt x={60} y={190} text="TOILETS" size={190} anchor="start" rot={-4} />
    <path d="M900,960 L1060,960 L1060,925 L1130,985 L1060,1045 L1060,1010 L900,1010Z" fill="#f7e27a" stroke={INK} strokeWidth={10} strokeLinejoin="round" /><Txt x={1880} y={1020} text="$5 TRILLION" size={150} color="#f7e27a" anchor="end" rot={-3} /></L>
  <Film f={5} /></AbsoluteFill>;

/** C — "BORN AS JENSEN?": baby in crib → future CEO */
export const ThumbC: React.FC = () => <AbsoluteFill style={{ background: "#000" }}><Fonts />
  <L><Room wall="#3b4a5e" floor="#5a3f2a" lampX={300} pattern /><Lamp x={140} y={600} />
    <Glow x={1420} y={520} r={560} c="#9cf06a" o={0.3} />
    <g transform="translate(470,700) scale(1.7)"><rect x={-235} y={-20} width={470} height={110} rx={10} fill="#6e4528" stroke={INK} strokeWidth={4} /><g transform="translate(0,-10)"><Baby s={T} mood="happy" look={0.8} /></g>
      <rect x={-230} y={60} width={460} height={20} rx={6} fill="#8a5a36" stroke={INK} strokeWidth={4} />{Array.from({ length: 11 }, (_, i) => <rect key={i} x={-215 + i * 42} y={78} width={12} height={150} fill="#9b6a42" stroke={INK} strokeWidth={3} />)}</g>
    <path d="M760,520 Q980,360 1170,470" stroke={CYAN} strokeWidth={14} strokeDasharray="30 18" fill="none" /><path d="M1150,430 L1200,485 L1130,500Z" fill={CYAN} />
    <g transform="translate(1730,250) scale(0.85) rotate(8)"><Chip label="AI" glow={1} /></g>
    <Person s={T} x={1480} y={1120} {...J_NOW} sc={2.1} pose="present" mood="smile" flip />
    <Txt x={960} y={170} text="BORN AS JENSEN?" size={170} color="#fff" rot={-2} /></L>
  <Film f={7} /></AbsoluteFill>;
