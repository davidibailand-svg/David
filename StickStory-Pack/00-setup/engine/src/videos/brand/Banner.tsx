// YouTube channel banner (2560x1440). Everything important sits inside the 1546x423 safe area (centered),
// the outer band only carries decorative doodles that TVs / desktop show.
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { S } from "../../styles/stickstory/core";

const INK = "#17151a";
const MUSTARD = "#ddb247";
const NAVY = "#2f3f6b";
const BLUE = "#3d8ad6";
const PAPER = "#fbf6ec";
// safe area
const SX = (2560 - 1546) / 2, SY = (1440 - 423) / 2;

const Coin: React.FC<{ x: number; y: number; r: number; rot?: number }> = ({ x, y, r, rot = 0 }) =>
  <g transform={`translate(${x},${y}) rotate(${rot})`}><circle r={r} fill={MUSTARD} stroke={INK} strokeWidth={r * 0.12} /><circle r={r * 0.68} fill="none" stroke={INK} strokeWidth={r * 0.06} />
    <text y={r * 0.34} fontFamily={S.hand} fontWeight={700} fontSize={r * 1.0} textAnchor="middle" fill={INK}>$</text></g>;
const Bill: React.FC<{ x: number; y: number; w: number; rot?: number }> = ({ x, y, w, rot = 0 }) => { const h = w * 0.46;
  return <g transform={`translate(${x},${y}) rotate(${rot})`}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={8} fill="#8cc28c" stroke={INK} strokeWidth={6} />
    <ellipse rx={w * 0.16} ry={h * 0.3} fill="none" stroke={INK} strokeWidth={4} /><text y={h * 0.14} fontFamily={S.hand} fontWeight={700} fontSize={h * 0.4} textAnchor="middle" fill={INK}>$</text></g>; };
const House: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => <g transform={`translate(${x},${y}) scale(${s})`}>
  <rect x={-90} y={-60} width={180} height={130} fill={PAPER} stroke={INK} strokeWidth={7} /><polygon points="-115,-60 0,-150 115,-60" fill="#c0624a" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
  <rect x={-22} y={10} width={44} height={60} fill={NAVY} stroke={INK} strokeWidth={6} /><rect x={-72} y={-35} width={36} height={32} fill={BLUE} stroke={INK} strokeWidth={5} /><rect x={36} y={-35} width={36} height={32} fill={BLUE} stroke={INK} strokeWidth={5} /></g>;
const Chart: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => <g transform={`translate(${x},${y}) scale(${s})`}>
  <path d="M-150,80 L-150,-110 M-150,80 L160,80" stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" />
  <path d="M-130,50 L-60,10 L0,30 L60,-40 L130,-90" stroke="#4f9a5a" strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  <path d="M100,-100 L135,-95 L128,-60" stroke="#4f9a5a" strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>;
const Bulb: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => <g transform={`translate(${x},${y}) scale(${s})`}>
  <circle r={50} fill="#fff1a8" stroke={INK} strokeWidth={7} /><rect x={-22} y={45} width={44} height={30} rx={6} fill="#b9bec6" stroke={INK} strokeWidth={6} />
  {[0, 1, 2, 3, 4].map((i) => { const a = (-150 + i * 30) * Math.PI / 180; return <line key={i} x1={Math.cos(a) * 68} y1={Math.sin(a) * 68} x2={Math.cos(a) * 92} y2={Math.sin(a) * 92} stroke={INK} strokeWidth={7} strokeLinecap="round" />; })}</g>;
const Bell: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => <g transform={`translate(${x},${y}) scale(${s})`}>
  <path d="M-34,22 Q-34,-36 0,-38 Q34,-36 34,22 L44,32 L-44,32 Z" fill={PAPER} stroke={INK} strokeWidth={6} strokeLinejoin="round" /><circle cy={42} r={10} fill={PAPER} stroke={INK} strokeWidth={5} />
  <path d="M-58,-30 q-12,20 0,40 M58,-30 q12,20 0,40" stroke={PAPER} strokeWidth={6} fill="none" strokeLinecap="round" /></g>;

export const ChannelBanner: React.FC<{ guides?: boolean }> = ({ guides }) => {
  const av = 400; // avatar diameter inside the safe area
  return <AbsoluteFill style={{ background: PAPER }}>
    <svg viewBox="0 0 2560 1440" width={2560} height={1440} style={{ position: "absolute", inset: 0 }}>
      {/* soft doodle dots */}
      {Array.from({ length: 90 }, (_, i) => <circle key={i} cx={(i * 397) % 2560} cy={(i * 263) % 1440} r={5} fill="#e7dcc6" />)}
      {/* center band */}
      <path d={`M0,${SY - 40} Q1280,${SY - 110} 2560,${SY - 40} L2560,${SY + 463} Q1280,${SY + 533} 0,${SY + 463} Z`} fill={MUSTARD} stroke={INK} strokeWidth={8} />
      {/* outer doodles (decorative, may be cropped on phones) */}
      <Coin x={260} y={300} r={70} rot={-12} /><Coin x={400} y={1150} r={55} rot={10} /><Bill x={150} y={760} w={200} rot={-14} />
      <House x={2330} y={330} s={1.0} /><Chart x={2350} y={1140} s={0.9} /><Bill x={2420} y={760} w={190} rot={12} />
      <Bulb x={700} y={230} s={0.9} /><Coin x={1900} y={210} r={50} rot={15} /><Coin x={1700} y={1250} r={60} rot={-8} /><Bulb x={980} y={1240} s={0.75} />
      {/* SUBSCRIBE text inside safe area */}
      <text x={SX + av + 120} y={SY + 205} fontFamily={S.hand} fontWeight={700} fontSize={190} fill={PAPER} stroke={INK} strokeWidth={18} paintOrder="stroke" letterSpacing={4}>SUBSCRIBE</text>
      <text x={SX + av + 128} y={SY + 316} fontFamily={S.hand} fontWeight={700} fontSize={58} fill={NAVY} letterSpacing={6}>MONEY STORIES</text>
      {/* hand-drawn underline */}
      <path d={`M${SX + av + 130},${SY + 228} Q${SX + av + 560},${SY + 250} ${SX + av + 1010},${SY + 222}`} stroke={NAVY} strokeWidth={10} fill="none" strokeLinecap="round" />
      {/* subscribe pill + bell */}
      <g transform={`translate(${SX + av + 260},${SY + 375})`}><rect x={-140} y={-38} width={280} height={76} rx={38} fill="#d63a2f" stroke={INK} strokeWidth={7} />
        <text y={16} fontFamily={S.bold} fontWeight={900} fontSize={40} textAnchor="middle" fill="#fff">SUBSCRIBE</text></g>
      <g transform={`translate(${SX + av + 470},${SY + 375})`}><circle r={40} fill={NAVY} stroke={INK} strokeWidth={7} /><Bell x={0} y={-4} s={0.55} /></g>
      {/* arrow from avatar to text */}
      <path d={`M${SX + av + 20},${SY + 330} q60,40 120,10`} stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" />
      {guides && <rect x={SX} y={SY} width={1546} height={423} fill="none" stroke="#e03" strokeWidth={4} strokeDasharray="20 12" />}
    </svg>
    {/* avatar (circle crop of the provided character art) */}
    <div style={{ position: "absolute", left: SX + 20, top: SY + 423 / 2 - av / 2, width: av, height: av, borderRadius: "50%", overflow: "hidden", border: `9px solid ${INK}`, background: MUSTARD, boxShadow: "0 14px 0 rgba(23,21,26,0.25)" }}>
      <Img src={staticFile("brand/avatar.jpg")} style={{ position: "absolute", width: 1376 * (av / 680), left: -(688 - 340) * (av / 680), top: -(362 - 340) * (av / 680) }} />
    </div>
  </AbsoluteFill>;
};
