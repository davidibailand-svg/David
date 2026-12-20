// Warren Buffett documentary (EN), part 1: the hook (0-58 s). STICKMAN MIX: real photos with slow push-ins
// plus flat stickman scenes, handwritten labels, clean voice with three quiet foley hits.
import React from "react";
import { AbsoluteFill, Audio, Img, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { clamp, eout, eio, S, Finish } from "../../styles/stickstory/core";
import { Character, usePose2, useExpr2 } from "../../styles/stickstory/rig2";
import { WARREN_OLD, WARREN_KID } from "./ModelSheet";
import { tx } from "./es/dict";
import ESQ from "./es/quotes.json";

export const P1_DUR = 58.2;
const FPS = 30;
const INK = "#17151a";
const GOLD = "#e3c45a";
const PAPER = "#f4efe6";
const img = (n: string) => staticFile(`buffett/p1/${n}`);
/** story time; the Spanish dub sets a global ES->EN time warp */
const useT = () => { const f = useCurrentFrame() / FPS; const w = (globalThis as any).__UBWARP as ((t: number) => number) | undefined; return w ? w(f) : f; };
const pr = (s: number, t: number, d = 0.35, e = eout) => interpolate(s, [t, t + d], [0, 1], { ...clamp, easing: e });
const pop = (s: number, t: number) => interpolate(s, [t, t + 0.1, t + 0.22], [0, 1.15, 1], clamp);

export const Hand: React.FC<{ x: number; y: number; size: number; color?: string; t: number; s: number; children: React.ReactNode; rot?: number; anchor?: "middle" | "start" | "end" }> = ({ x, y, size, color = PAPER, t, s, children, rot = 0, anchor = "middle" }) =>
  <text x={x} y={y} fontFamily={S.hand} fontWeight={700} fontSize={size} fill={color} textAnchor={anchor} stroke={INK} strokeWidth={size * 0.09} paintOrder="stroke"
    transform={`rotate(${rot} ${x} ${y}) translate(${x} ${y}) scale(${pop(s, t)}) translate(${-x} ${-y})`}>{children}</text>;

export const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) =>
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>{children}</svg>;

/** full-bleed photo with a slow push-in; children (svg) ride along with the zoom */
export const Full: React.FC<{ src: string; a: number; b: number; z0?: number; z1?: number; fx?: number; fy?: number; dim?: number; children?: React.ReactNode; fixed?: React.ReactNode }> =
  ({ src, a, b, z0 = 1.02, z1 = 1.1, fx = 0.5, fy = 0.5, dim = 0, children, fixed }) => { const s = useT();
    const z = interpolate(s, [a, b], [z0, z1], { ...clamp, easing: eio });
    return <AbsoluteFill style={{ overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `scale(${z})`, transformOrigin: `${fx * 100}% ${fy * 100}%` }}>
        <Img src={src} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "saturate(0.82) contrast(1.04)" }} />
        {children && <Svg>{children}</Svg>}
      </AbsoluteFill>
      {dim > 0 && <AbsoluteFill style={{ background: `rgba(10,10,14,${dim})` }} />}
      {fixed && <Svg>{fixed}</Svg>}
    </AbsoluteFill>; };

// ---------- shots ----------
const DateCard: React.FC = () => { const s = useT(); const z = interpolate(s, [0, 2.9], [1, 1.06], clamp);
  return <AbsoluteFill style={{ background: "#1d1f27" }}><Svg><g transform={`translate(960,540) scale(${z}) translate(-960,-540)`}>
    <Hand x={960} y={560} size={150} t={0.22} s={s}>December 1, 2026</Hand>
    <path d="M560,620 Q960,650 1360,620" stroke={GOLD} strokeWidth={9} fill="none" strokeLinecap="round" strokeDasharray={900} strokeDashoffset={900 * (1 - pr(s, 1.5, 0.6))} />
  </g></Svg></AbsoluteFill>; };

/** the Berkshire press release as a sheet of paper; camera reads the headline, then the key line gets a marker */
const Statement: React.FC = () => { const s = useT();
  const k = interpolate(s, [4.3, 5.2], [0, 1], { ...clamp, easing: eio });
  const fx = 455, fy = interpolate(k, [0, 1], [108, 244]), z = interpolate(k, [0, 1], [1.55, 2.15]) + (s - 2.85) * 0.015;
  const slide = (1 - pr(s, 2.85, 0.5)) * 500; const hl = pr(s, 5.25, 1.5, eio);
  return <AbsoluteFill style={{ background: "#2a2b33" }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: 907, height: 976, transformOrigin: "0 0", background: "#fff",
      transform: `translate(${960 - fx * z}px, ${540 - fy * z + slide}px) scale(${z}) rotate(-1deg)`, boxShadow: "0 30px 80px rgba(0,0,0,0.55)" }}>
      <div style={{ position: "absolute", left: 245, top: 231, height: 27, width: 332 * hl, background: "rgba(227,196,90,0.55)", borderRadius: 4 }} />
      <Img src={img("statement.png")} style={{ position: "absolute", inset: 0, width: 907, height: 976, mixBlendMode: "multiply" }} />
    </div>
    {(globalThis as any).__ES && s >= 5.25 && <Svg><rect x={360} y={860} width={1200} height={140} rx={20} fill="rgba(29,31,39,0.88)" />
      <Hand x={960} y={950} size={54} t={5.25} s={s} color={GOLD}>"falleció en paz hoy, a los 96 años"</Hand></Svg>}
  </AbsoluteFill>; };

const Portrait: React.FC = () => { const s = useT();
  return <Full src={img("buffett.jpg")} a={7.3} b={9.8} z0={1.04} z1={1.12} fx={0.52} fy={0.4}
    fixed={<><rect y={880} width={1920} height={200} fill="url(#fadeB)" /><defs><linearGradient id="fadeB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.6} /></linearGradient></defs>
      <Hand x={960} y={1010} size={96} t={7.45} s={s}>1930 – 2026</Hand></>} />; };

const Forbes: React.FC = () => { const s = useT(); const z = interpolate(s, [9.7, 16.4], [1, 1.05], clamp);
  const v = interpolate(s, [12.3, 14.9], [0, 157.5], { ...clamp, easing: eout });
  return <AbsoluteFill style={{ background: "#d9d2c3" }}>
    <AbsoluteFill style={{ transform: `scale(${z})` }}>
      <div style={{ position: "absolute", left: 1130, top: 150 + (1 - pr(s, 9.75, 0.5)) * 80, width: 560, height: 548, border: `8px solid ${INK}`, transform: "rotate(2deg)", opacity: pr(s, 9.75, 0.3), boxShadow: "0 20px 50px rgba(0,0,0,0.35)" }}>
        <Img src={img("forbes_photo.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} /></div>
      <div style={{ position: "absolute", left: 170, top: 170, width: 640, height: 226, background: "#fff", border: `6px solid ${INK}`, transform: `rotate(-2deg) scale(${pop(s, 10.17)})`, boxShadow: "0 16px 40px rgba(0,0,0,0.25)" }}>
        <Img src={img("forbes_name.png")} style={{ width: "100%", height: "100%", objectFit: "contain" }} /></div>
      <Svg>
        {s >= 11.18 && <Hand x={170} y={560} size={58} t={11.18} s={s} anchor="start" color="#3b3530">his fortune that day:</Hand>}
        {s >= 12.3 && <Hand x={170} y={760} size={150} t={12.3} s={s} anchor="start" color="#6eaa6e">${v.toFixed(1)}</Hand>}
        {s >= 14.49 && <Hand x={170} y={890} size={110} t={14.49} s={s} anchor="start" color={GOLD}>BILLION</Hand>}
      </Svg>
    </AbsoluteFill></AbsoluteFill>; };

// flat icons for the "could buy anything" beat
export const Mansion = () => <g><rect x={-150} y={-60} width={300} height={130} fill="#e2d5bb" stroke={INK} strokeWidth={7} /><polygon points="-175,-60 0,-140 175,-60" fill="#8a4b3c" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
  {[-100, -50, 0, 50, 100].map((x) => <rect key={x} x={x - 9} y={-50} width={18} height={120} fill="#f4efe6" stroke={INK} strokeWidth={5} />)}<rect x={-22} y={20} width={44} height={50} fill="#5b4636" stroke={INK} strokeWidth={5} /></g>;
const Castle = () => <g>{[-120, 120].map((x) => <g key={x}><rect x={x - 40} y={-120} width={80} height={190} fill="#a9a397" stroke={INK} strokeWidth={7} /><polygon points={`${x - 50},-120 ${x},-180 ${x + 50},-120`} fill="#5c6a8a" stroke={INK} strokeWidth={7} strokeLinejoin="round" /></g>)}
  <rect x={-80} y={-60} width={160} height={130} fill="#bdb7aa" stroke={INK} strokeWidth={7} />{[-70, -30, 10, 50].map((x) => <rect key={x} x={x} y={-80} width={22} height={22} fill="#bdb7aa" stroke={INK} strokeWidth={6} />)}
  <path d="M-28,70 L-28,20 Q0,-6 28,20 L28,70 Z" fill="#5b4636" stroke={INK} strokeWidth={6} /></g>;
const Island = () => <g><ellipse cx={0} cy={60} rx={190} ry={36} fill="#5f8fa0" stroke={INK} strokeWidth={6} /><path d="M-130,60 Q0,-20 130,60 Z" fill="#d8b878" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
  <path d="M10,30 Q20,-60 0,-120" stroke="#7a5a3a" strokeWidth={14} fill="none" strokeLinecap="round" />{[-60, -10, 40, 90].map((a) => <path key={a} d={`M0,-120 q${Math.cos(a * Math.PI / 180) * 50},-30 ${Math.cos(a * Math.PI / 180) * 90},${20 + Math.abs(a) * 0.2}`} stroke="#5c8a5c" strokeWidth={14} fill="none" strokeLinecap="round" />)}</g>;
const Tower = () => <g><rect x={-55} y={-170} width={110} height={240} fill="#7f8fa3" stroke={INK} strokeWidth={7} /><rect x={-25} y={-200} width={50} height={30} fill="#7f8fa3" stroke={INK} strokeWidth={6} /><line x1={0} y1={-200} x2={0} y2={-235} stroke={INK} strokeWidth={6} />
  {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-38 + (i % 3) * 28} y={-150 + Math.floor(i / 3) * 52} width={18} height={30} fill={GOLD} stroke={INK} strokeWidth={3} />)}</g>;

const Anything: React.FC = () => { const s = useT();
  const p = usePose2([{ t: 16.3, p: "idle" }, { t: 18.1, p: "point" }, { t: 22.8, p: "shrug" }]); const e = useExpr2([{ t: 16.3, e: "neutral" }, { t: 18.1, e: "smirk" }, { t: 22.8, e: "happy" }]);
  const z = interpolate(s, [16.3, 24.3], [1, 1.06], clamp);
  const cards: [number, number, number, string, () => React.ReactElement][] = [[18.2, 1030, 330, "MANSION", Mansion], [19.72, 1530, 330, "CASTLE", Castle], [21.07, 1030, 720, "ISLAND", Island], [22.28, 1530, 720, "SKYSCRAPER", Tower]];
  return <AbsoluteFill style={{ background: "#8f7962" }}><Svg><g transform={`translate(960,540) scale(${z}) translate(-960,-540)`}>
    <g transform={`translate(560,830) scale(${pop(s, 16.5)})`}><path d="M-70,60 Q-95,-20 -40,-55 L40,-55 Q95,-20 70,60 Z" fill="#c9a24a" stroke={INK} strokeWidth={7} strokeLinejoin="round" /><path d="M-35,-55 L-50,-80 L50,-80 L35,-55" fill="#a8853a" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <text y={30} fontFamily={S.bold} fontWeight={900} fontSize={64} textAnchor="middle" fill={INK}>$</text></g>
    <Character x={330} y={727} R={115} L={WARREN_OLD} pose={p.pose} impact={p.impact} expr={e} id="wa" />
    <rect y={900} width={1920} height={180} fill="#6c5847" />
    {cards.map(([t, x, y, label, I]) => s >= t ? <g key={label} transform={`translate(${x},${y}) scale(${pop(s, t)})`}>
      <rect x={-210} y={-200} width={420} height={340} rx={22} fill="#f0e7d6" stroke={INK} strokeWidth={8} />
      <g transform="translate(0,-30) scale(0.8)"><I /></g>
      <text y={110} fontFamily={S.hand} fontWeight={700} fontSize={50} textAnchor="middle" fill={INK}>{label}</text></g> : null)}
  </g></Svg></AbsoluteFill>; };

const House68: React.FC = () => { const s = useT();
  return <Full src={img("house_b.jpg")} a={24.3} b={27.8} z0={1.0} z1={1.08} fx={0.55} fy={0.45} dim={0.12}
    fixed={<>{s >= 25.13 && <Hand x={960} y={190} size={150} t={25.13} s={s} color={GOLD}>68 YEARS</Hand>}
      {s >= 27.33 && <Hand x={960} y={300} size={74} t={27.33} s={s}>the same house</Hand>}</>} />; };

const HouseAir: React.FC = () => { const s = useT(); const d = pr(s, 28.0, 0.8, eio);
  return <Full src={img("house_air.jpg")} a={27.7} b={30.3} z0={1.0} z1={1.12} fx={0.38} fy={0.37} dim={0.05}
    fixed={s >= 29.08 ? <g transform={`translate(1560,920) scale(${pop(s, 29.08)})`}><rect x={-330} y={-70} width={660} height={120} rx={18} fill={PAPER} stroke={INK} strokeWidth={7} />
      <path d="M-270,-40 a26,26 0 1 1 52,0 q0,24 -26,58 q-26,-34 -26,-58 Z" fill="#b5332b" stroke={INK} strokeWidth={5} /><circle cx={-244} cy={-38} r={9} fill={PAPER} />
      <text x={30} y={14} fontFamily={S.hand} fontWeight={700} fontSize={56} textAnchor="middle" fill={INK}>Omaha, Nebraska</text></g> : null}>
    <ellipse cx={745} cy={400} rx={390} ry={290} fill="none" stroke={GOLD} strokeWidth={12} strokeLinecap="round" strokeDasharray={2200} strokeDashoffset={2200 * (1 - d)} transform="rotate(-8 745 400)" />
  </Full>; };

export const PriceTag: React.FC<{ x: number; y: number; label: string; s: number; t: number }> = ({ x, y, label, s, t }) =>
  <g transform={`translate(${x},${y}) rotate(-6) scale(${pop(s, t)})`}><path d="M-200,-70 L150,-70 L215,0 L150,70 L-200,70 Z" fill={PAPER} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <circle cx={158} cy={0} r={11} fill={INK} /><text x={-25} y={32} fontFamily={S.bold} fontWeight={900} fontSize={Math.min(92, 640 / tx(label).length)} textAnchor="middle" fill={INK}>{label}</text></g>;

const House1958: React.FC = () => { const s = useT();
  return <Full src={img("house_a.jpg")} a={30.2} b={34.8} z0={1.0} z1={1.09} fx={0.5} fy={0.5} dim={0.1}
    fixed={<>{s >= 30.84 && <Hand x={330} y={230} size={170} t={30.84} s={s} color={GOLD} rot={-4}>1958</Hand>}
      {s >= 32.06 && <PriceTag x={1440} y={860} label="$31,500" s={s} t={32.06} />}</>} />; };

const QUOTE: [string, number][] = [["“I'm", 42.78], ["happy", 42.91], ["there.", 43.22], ["I'd", 43.87], ["move", 44.04], ["if", 44.38], ["I", 44.51], ["thought", 44.59], ["I'd", 44.83], ["be", 44.93], ["happier", 45.05], ["someplace", 45.44], ["else.”", 45.89]];
const QT = () => ((globalThis as any).__ES ? (ESQ.p1 as [string, number][]) : QUOTE);
const Bbc: React.FC = () => { const s = useT(); const k = interpolate(s, [41.4, 42.6], [0, 1], { ...clamp, easing: eio });
  const z = interpolate(s, [34.6, 41.4], [1.0, 1.06], clamp) + k * 0.28;
  return <AbsoluteFill style={{ overflow: "hidden", background: "#000" }}>
    <AbsoluteFill style={{ transform: `scale(${z})`, transformOrigin: `${interpolate(k, [0, 1], [50, 30])}% 40%` }}>
      <Img src={img("bbc.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "saturate(0.85)" }} /></AbsoluteFill>
    <Svg>
      <defs><linearGradient id="fb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.75} /></linearGradient></defs>
      {s >= 34.84 && <g transform={`translate(1640,120) scale(${pop(s, 34.84)})`}><rect x={-170} y={-62} width={340} height={110} rx={16} fill={PAPER} stroke={INK} strokeWidth={7} transform="rotate(3)" />
        <text y={20} fontFamily={S.hand} fontWeight={700} fontSize={66} textAnchor="middle" fill={INK} transform="rotate(3)">BBC · 2009</text></g>}
      {s >= 39.7 && <rect y={760} width={1920} height={320} fill="url(#fb)" opacity={pr(s, 39.7, 0.3)} />}
      {s >= 39.88 && s < 42.6 && <Hand x={960} y={980} size={80} t={39.88} s={s}>“Why do you still live there?”</Hand>}
      {s >= 42.6 && <g opacity={pr(s, 42.6, 0.25)}>
        {[[0, 3, 900], [3, QT().length, 975]].map(([i0, i1, y]) => <text key={y} x={960} y={y} fontFamily={S.hand} fontWeight={700} fontSize={66} textAnchor="middle" stroke={INK} strokeWidth={6} paintOrder="stroke">
          {QT().slice(i0, i1).map(([w, t], j) => <tspan key={j} fill={s >= t ? (i0 === 0 ? GOLD : PAPER) : "rgba(244,239,230,0.25)"}>{w}{j < i1 - i0 - 1 ? " " : ""}</tspan>)}</text>)}
        <text x={960} y={1040} fontFamily={S.hand} fontSize={38} textAnchor="middle" fill="#d8cdb8" stroke={INK} strokeWidth={4} paintOrder="stroke">— Warren Buffett</text></g>}
    </Svg></AbsoluteFill>; };

// his house, drawn flat (gambrel roof, stucco, chimney)
export const FlatHouse: React.FC<{ x: number; y: number; sc?: number }> = ({ x, y, sc = 1 }) => <g transform={`translate(${x},${y}) scale(${sc})`}>
  <rect x={70} y={-330} width={56} height={150} fill="#8a7a6c" stroke={INK} strokeWidth={7} />
  <rect x={-300} y={-200} width={600} height={300} fill="#b9ab95" stroke={INK} strokeWidth={8} />
  <polygon points="-340,-200 -260,-340 0,-400 260,-340 340,-200" fill="#6e6258" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
  {[-210, -60, 90].map((wx) => <rect key={wx} x={wx} y={-150} width={110} height={90} fill="#e8dcc0" stroke={INK} strokeWidth={6} />)}
  <rect x={-250} y={-20} width={500} height={14} fill="#5b4636" stroke={INK} strokeWidth={5} />
  <rect x={-40} y={10} width={80} height={90} fill="#5b4636" stroke={INK} strokeWidth={6} /></g>;

const Deeper: React.FC = () => { const s = useT();
  const p = usePose2([{ t: 46.85, p: "shrug" }, { t: 48.8, p: "idle" }]); const e = useExpr2([{ t: 46.85, e: "happy" }, { t: 48.8, e: "neutral" }]);
  const m = pr(s, 49.0, 3.2, eio); const mx = interpolate(m, [0, 0.5, 1], [1250, 760, 1060]), my = interpolate(m, [0, 0.5, 1], [700, 640, 600]);
  const z = interpolate(s, [46.85, 54.75], [1, 1.1], clamp);
  return <AbsoluteFill style={{ background: "#7d8a8f" }}><Svg><g transform={`translate(1000,560) scale(${z}) translate(-1000,-560)`}>
    <FlatHouse x={1060} y={760} sc={1.05} />
    <Character x={330} y={706} R={105} L={WARREN_OLD} pose={p.pose} impact={p.impact} expr={e} id="wd" />
    <rect y={860} width={1920} height={220} fill="#5d6b5a" />
    {s >= 47.5 && s < 48.9 && <Hand x={330} y={250} size={64} t={47.5} s={s}>simple?</Hand>}
    {s >= 49.0 && <g transform={`translate(${mx},${my}) rotate(-25) scale(${pop(s, 49.0)})`}><circle r={95} fill="rgba(240,240,255,0.25)" stroke={INK} strokeWidth={14} /><rect x={-14} y={95} width={28} height={130} rx={10} fill="#5b4636" stroke={INK} strokeWidth={7} /></g>}
    {s >= 51.33 && <Hand x={1060} y={180} size={92} t={51.33} s={s} color={GOLD}>the REAL reason?</Hand>}
    {s >= 53.24 && <Hand x={1560} y={620} size={260} t={53.24} s={s} color={PAPER} rot={8}>?</Hand>}
  </g></Svg></AbsoluteFill>; };

const Coins: React.FC = () => { const s = useT(); const n = Math.floor(interpolate(s, [55.3, 57.1], [0, 9], clamp));
  const p = usePose2([{ t: 54.7, p: "holdLook" }]); const e = useExpr2([{ t: 54.7, e: "focused" }, { t: 56.95, e: "happy" }]);
  const z = interpolate(s, [54.7, P1_DUR], [1.04, 1.12], clamp);
  return <AbsoluteFill style={{ background: "#a48b70" }}><Svg><g transform={`translate(960,600) scale(${z}) translate(-960,-600)`}>
    <rect x={980} y={690} width={620} height={30} rx={8} fill="#7a604a" stroke={INK} strokeWidth={7} /><rect x={1020} y={720} width={26} height={140} fill="#7a604a" stroke={INK} strokeWidth={6} /><rect x={1534} y={720} width={26} height={140} fill="#7a604a" stroke={INK} strokeWidth={6} />
    {Array.from({ length: n }, (_, i) => { const col = i % 3, row = Math.floor(i / 3); return <g key={i} transform={`translate(${1170 + col * 120},${672 - row * 22}) scale(${pop(s, 55.3 + i * 0.2)})`}>
      <ellipse rx={50} ry={16} fill="#d8b04a" stroke={INK} strokeWidth={5} /><ellipse cy={-4} rx={34} ry={9} fill="none" stroke="#a8853a" strokeWidth={4} /></g>; })}
    <Character x={800} y={712} R={100} L={WARREN_KID} pose={p.pose} impact={p.impact} expr={e} id="wk" />
    <rect y={860} width={1920} height={220} fill="#6c5847" />
  </g></Svg></AbsoluteFill>; };

const XF = 0.25; // crossfade between shots
const SHOTS: [number, number, React.FC][] = [[0, 2.85, DateCard], [2.85, 7.3, Statement], [7.3, 9.7, Portrait], [9.7, 16.3, Forbes], [16.3, 24.3, Anything],
  [24.3, 27.7, House68], [27.7, 30.2, HouseAir], [30.2, 34.6, House1958], [34.6, 46.85, Bbc], [46.85, 54.7, Deeper], [54.7, P1_DUR, Coins]];
const SFX_GAIN = 0.3;
// key moments only: the press release lands, the price tag, the final coin
export const SFX_P1: [number, string, number][] = [[2.85, "paper_flip", 0.8], [32.06, "paper_slap", 0.9], [56.95, "coin_drop", 0.8]];

export const BuffettP1: React.FC = () => { const s = useT(); (globalThis as any).__RIG = "flat";
  return <AbsoluteFill style={{ background: "#000" }}>
    {SHOTS.map(([a, b, C], i) => s >= a && s < b + XF ? <AbsoluteFill key={i} style={{ opacity: i === 0 ? 1 : interpolate(s, [a, a + XF], [0, 1], clamp) }}><C /></AbsoluteFill> : null)}
    <Finish />
    <AbsoluteFill style={{ background: "#000", opacity: interpolate(s, [57.75, P1_DUR], [0, 1], clamp) }} />
    {!(globalThis as any).__ES && <Audio src={img("vo.wav")} />}
    {!(globalThis as any).__ES && SFX_P1.map(([t, n, v], i) => <Sequence key={i} from={Math.round(t * FPS)}><Audio src={staticFile(`sfx_foley/${n}.wav`)} volume={v * SFX_GAIN} /></Sequence>)}
  </AbsoluteFill>; };
