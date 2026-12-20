// 10 s style test — "What If You Were Born as Jensen Huang?" in the vintage-comic "born as" look:
// desaturated palette, thin ink outlines, hard cel shadows, paper grain + film scratches, chibi heads,
// cream callout boxes, typewriter captions, sticky note, translucent "ghost" object gag, parallax street pan.
import React from "react";
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame, Easing } from "remotion";

export const BORN_TEST_DUR = 10.4;
const FPS = 30;
const INK = "#1d1712";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const eio = Easing.inOut(Easing.cubic), eout = Easing.out(Easing.cubic);
const pr = (s: number, a: number, d = 0.4, e = eout) => interpolate(s, [a, a + d], [0, 1], { ...clamp, easing: e });
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const TYPE = "SpecialElite, 'Courier New', monospace", HEAD = "LuckiestGuy, Impact, sans-serif", HANDF = "PatrickHand, 'Comic Sans MS', cursive";

const Fonts = () => <style>{`
@font-face{font-family:SpecialElite;src:url(${staticFile("fonts/SpecialElite.woff2")}) format('woff2');}
@font-face{font-family:LuckiestGuy;src:url(${staticFile("fonts/LuckiestGuy.woff2")}) format('woff2');}
@font-face{font-family:PatrickHand;src:url(${staticFile("fonts/PatrickHand.woff2")}) format('woff2');}`}</style>;

const L: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>{children}</svg>;
/** camera: smooth push / pan; children drawn in 1920x1080 world */
const Cam: React.FC<{ s: number; k: [number, number, number, number][]; children: React.ReactNode }> = ({ s, k, children }) => {
  const ts = k.map((q) => q[0]); const at = (i: number) => interpolate(s, ts, k.map((q) => q[i]), { ...clamp, easing: eio });
  const x = at(1), y = at(2), z = at(3);
  return <AbsoluteFill style={{ transform: `translate(${960 - x * z}px,${540 - y * z}px) scale(${z})`, transformOrigin: "0 0" }}>{children}</AbsoluteFill>; };

// ---------- characters ----------
const Baby: React.FC<{ s: number; mood: "happy" | "shock" | "sad"; look?: number }> = ({ s, mood, look = 0 }) => {
  const blink = (s % 3.1) > 2.95 || (s % 4.7) > 4.6; const br = Math.sin(s * 2.2) * 2;
  const eyeR = mood === "shock" ? 15 : 12;
  return <g transform={`translate(0,${br})`}>
    {/* body (onesie) */}
    <path d="M-62,40 Q-70,120 -40,150 L40,150 Q70,120 62,40 Q0,20 -62,40Z" fill="#c9d8e8" stroke={INK} strokeWidth={4} />
    <path d="M-62,40 Q-70,120 -40,150 L-10,150 Q-30,100 -20,40Z" fill="#000" opacity={0.18} />
    <ellipse cx={-70} cy={85} rx={18} ry={26} fill="#f2c9a0" stroke={INK} strokeWidth={4} transform="rotate(20 -70 85)" />
    <ellipse cx={70} cy={85} rx={18} ry={26} fill="#f2c9a0" stroke={INK} strokeWidth={4} transform="rotate(-20 70 85)" />
    {/* head */}
    <ellipse cx={0} cy={-40} rx={88} ry={82} fill="#f2c9a0" stroke={INK} strokeWidth={4} />
    <path d="M30,-118 Q85,-95 86,-40 Q86,15 40,38 Q75,-10 30,-118Z" fill="#000" opacity={0.15} />
    <ellipse cx={-88} cy={-34} rx={14} ry={18} fill="#f2c9a0" stroke={INK} strokeWidth={4} /><ellipse cx={88} cy={-34} rx={14} ry={18} fill="#f2c9a0" stroke={INK} strokeWidth={4} />
    {/* hair tuft */}
    <path d="M-20,-120 Q-10,-150 6,-128 Q18,-152 28,-122 Q10,-112 -20,-120Z" fill="#1d1712" />
    <path d="M-60,-96 Q0,-132 60,-96 Q20,-110 -60,-96Z" fill="#1d1712" opacity={0.9} />
    {/* eyes */}
    {blink ? <><path d="M-46,-42 q14,8 28,0" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" /><path d="M18,-42 q14,8 28,0" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" /></>
      : [-32, 32].map((x) => <g key={x}><ellipse cx={x + look * 6} cy={-44} rx={eyeR} ry={eyeR * 1.15} fill={INK} /><circle cx={x + look * 6 - 4} cy={-50} r={4.5} fill="#fff" /></g>)}
    {mood === "shock" && <><path d="M-52,-72 l26,6 M52,-72 l-26,6" stroke={INK} strokeWidth={5} strokeLinecap="round" /><ellipse cx={0} cy={4} rx={12} ry={16} fill="#5a2a22" stroke={INK} strokeWidth={4} /></>}
    {mood === "happy" && <path d="M-18,0 Q0,18 18,0" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />}
    {mood === "sad" && <path d="M-14,10 Q0,0 14,10" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />}
    <ellipse cx={-55} cy={-12} rx={14} ry={8} fill="#e8a089" opacity={0.6} /><ellipse cx={55} cy={-12} rx={14} ry={8} fill="#e8a089" opacity={0.6} />
  </g>; };
const Crib: React.FC<{ front?: boolean }> = ({ front }) => front ? <g>
  <rect x={-230} y={60} width={460} height={20} rx={6} fill="#8a5a36" stroke={INK} strokeWidth={4} />
  {Array.from({ length: 11 }, (_, i) => <rect key={i} x={-215 + i * 42} y={78} width={12} height={150} fill="#9b6a42" stroke={INK} strokeWidth={3} />)}
  <rect x={-235} y={225} width={470} height={26} rx={6} fill="#8a5a36" stroke={INK} strokeWidth={4} />
  <rect x={-250} y={50} width={30} height={240} rx={8} fill="#7a4c2c" stroke={INK} strokeWidth={4} /><rect x={220} y={50} width={30} height={240} rx={8} fill="#7a4c2c" stroke={INK} strokeWidth={4} />
  <rect x={-235} y={78} width={470} height={150} fill="#000" opacity={0.12} /></g>
  : <g><rect x={-235} y={-20} width={470} height={110} rx={10} fill="#6e4528" stroke={INK} strokeWidth={4} /><rect x={-220} y={70} width={440} height={40} rx={14} fill="#e9e2cf" stroke={INK} strokeWidth={4} /></g>;
const Ceo: React.FC<{ s: number }> = ({ s }) => <g transform={`translate(0,${Math.sin(s * 1.8) * 2})`}>
  <path d="M-120,120 Q-130,30 -60,0 L60,0 Q130,30 120,120 L120,330 L-120,330Z" fill="#1f1c1d" stroke={INK} strokeWidth={4} />
  <path d="M-60,0 L-20,90 L-40,330 M60,0 L20,90 L40,330" stroke="#3a3536" strokeWidth={6} fill="none" /><path d="M-30,0 L0,60 L30,0Z" fill="#2a2a2a" stroke={INK} strokeWidth={3} />
  <path d="M40,0 Q120,40 120,330 L60,330 Q90,120 40,0Z" fill="#000" opacity={0.25} />
  <ellipse cx={0} cy={-80} rx={78} ry={74} fill="#e9bf96" stroke={INK} strokeWidth={4} /><path d="M30,-150 Q80,-120 78,-70 Q76,-20 30,-12 Q70,-60 30,-150Z" fill="#000" opacity={0.15} />
  <path d="M-80,-92 Q-82,-160 -10,-162 Q70,-166 82,-100 Q60,-140 0,-138 Q-50,-140 -80,-92Z" fill="#2b2b2e" stroke={INK} strokeWidth={4} /><path d="M-70,-120 Q-30,-150 30,-146" stroke="#9a9aa0" strokeWidth={6} fill="none" opacity={0.8} />
  {[-28, 28].map((x) => <g key={x}><ellipse cx={x} cy={-82} rx={9} ry={11} fill={INK} /><circle cx={x - 3} cy={-86} r={3} fill="#fff" /></g>)}
  <path d="M-26,-40 Q0,-22 26,-40" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" /></g>;
const Chip: React.FC<{ ghost?: boolean }> = ({ ghost }) => { const st = ghost ? "#8fe8ff" : INK; const f = ghost ? "rgba(120,220,255,0.18)" : "#2f3a2f";
  return <g><rect x={-110} y={-70} width={220} height={140} rx={12} fill={f} stroke={st} strokeWidth={ghost ? 5 : 4} strokeDasharray={ghost ? "14 8" : undefined} />
    <rect x={-50} y={-40} width={100} height={80} rx={6} fill={ghost ? "none" : "#5a6a5a"} stroke={st} strokeWidth={4} />
    {Array.from({ length: 8 }, (_, i) => <line key={i} x1={-100 + i * 28} y1={70} x2={-100 + i * 28} y2={90} stroke={st} strokeWidth={5} />)}
    {[-60, -30, 0, 30].map((y) => <g key={y}><line x1={-110} y1={y + 15} x2={-130} y2={y + 15} stroke={st} strokeWidth={5} /><line x1={110} y1={y + 15} x2={130} y2={y + 15} stroke={st} strokeWidth={5} /></g>)}</g>; };
const Tower: React.FC = () => <g fill="rgba(120,220,255,0.15)" stroke="#8fe8ff" strokeWidth={5} strokeDasharray="14 8">
  <rect x={-90} y={-260} width={180} height={260} /><rect x={-50} y={-310} width={100} height={50} />{Array.from({ length: 12 }, (_, i) => <rect key={i} x={-70 + (i % 3) * 50} y={-240 + Math.floor(i / 3) * 55} width={30} height={30} />)}
  <text x={0} y={-276} textAnchor="middle" fontFamily={TYPE} fontSize={30} fill="#8fe8ff" stroke="none">INC.</text></g>;

// ---------- UI ----------
const Callout: React.FC<{ s: number; t: number; x: number; y: number; title: string; sub?: string; from?: "l" | "r" }> = ({ s, t, x, y, title, sub, from = "l" }) => { const k = pr(s, t, 0.45); if (k <= 0) return null;
  const w = Math.max(title.length * 26, (sub ?? "").length * 18) + 60;
  return <g transform={`translate(${x + (1 - k) * (from === "l" ? -60 : 60)},${y})`} opacity={k}>
    <rect x={4} y={6} width={w} height={sub ? 96 : 64} rx={10} fill="#000" opacity={0.35} />
    <rect width={w} height={sub ? 96 : 64} rx={10} fill="#efe6cf" stroke={INK} strokeWidth={3} />
    <text x={26} y={42} fontFamily={TYPE} fontSize={36} fill={INK}>{title}</text>
    {sub && <text x={26} y={80} fontFamily={TYPE} fontSize={24} fill="#6b5a44">{sub}</text>}</g>; };
const Age: React.FC<{ s: number; t: number; n: number }> = ({ s, t, n }) => { const k = interpolate(s, [t, t + 0.12, t + 0.26], [0, 1.15, 1], clamp); if (k <= 0) return null;
  return <g transform={`translate(1700,150) scale(${k}) rotate(-4)`}><text textAnchor="middle" fontFamily={HEAD} fontSize={120} fill="#fff" stroke={INK} strokeWidth={16} paintOrder="stroke" strokeLinejoin="round">AGE {n}</text></g>; };
const Sticky: React.FC<{ s: number; t: number; x: number; y: number; lines: string[] }> = ({ s, t, x, y, lines }) => { const k = interpolate(s, [t, t + 0.14, t + 0.3], [0, 1.08, 1], clamp); if (k <= 0) return null;
  return <g transform={`translate(${x},${y}) rotate(3) scale(${k})`}><rect x={6} y={8} width={360} height={220} fill="#000" opacity={0.3} /><rect width={360} height={220} fill="#f3d86a" stroke={INK} strokeWidth={3} />
    <rect x={130} y={-14} width={100} height={30} fill="#d9cfb8" opacity={0.85} transform="rotate(-4 180 0)" />
    {lines.map((l, i) => <text key={i} x={22} y={58 + i * 46} fontFamily={HANDF} fontSize={i === 0 ? 34 : 32} fill={i === 0 ? "#8a2a1a" : INK}>{l}</text>)}</g>; };

// ---------- global film look ----------
const Film: React.FC<{ f: number }> = ({ f }) => <>
  <AbsoluteFill style={{ background: "radial-gradient(ellipse 75% 70% at 50% 50%, rgba(0,0,0,0) 55%, rgba(20,10,0,0.55) 100%)" }} />
  <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, mixBlendMode: "multiply", opacity: 0.35 }}>
    <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={f % 6} /><feColorMatrix values="0 0 0 0 0.55  0 0 0 0 0.45  0 0 0 0 0.35  0 0 0 0.9 0" /></filter>
    <rect width={1920} height={1080} filter="url(#grain)" /></svg>
  <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>{Array.from({ length: 3 }, (_, i) => rnd(Math.floor(f / 3) * 7 + i) > 0.6 &&
    <line key={i} x1={rnd(Math.floor(f / 3) + i * 3) * 1920} y1={0} x2={rnd(Math.floor(f / 3) + i * 3) * 1920 + 4} y2={1080} stroke="#fff6dd" strokeWidth={1.5} opacity={0.35} />)}
    {rnd(f * 0.37) > 0.92 && <circle cx={rnd(f) * 1920} cy={rnd(f + 1) * 1080} r={3} fill="#2a1f14" opacity={0.6} />}</svg>
  <AbsoluteFill style={{ background: "#c9a46a", mixBlendMode: "soft-light", opacity: 0.22 }} /></>;
const Rain: React.FC<{ s: number; n?: number; o?: number }> = ({ s, n = 90, o = 0.45 }) => <g stroke="#bcd0e0" strokeWidth={2} opacity={o}>
  {Array.from({ length: n }, (_, i) => { const x = rnd(i) * 2100, sp = 900 + rnd(i + 3) * 500; const y = ((rnd(i + 7) * 1200 + s * sp) % 1200) - 100; return <line key={i} x1={x} y1={y} x2={x - 14} y2={y + 40} />; })}</g>;

// ---------- shots ----------
const Nursery: React.FC<{ s: number; mood: "happy" | "shock" | "sad"; ghost: number; tower: number }> = ({ s, mood, ghost, tower }) => <L>
  <defs><radialGradient id="lamp" cx="0.22" cy="0.45" r="0.6"><stop offset="0" stopColor="#ffd38a" stopOpacity={0.55} /><stop offset="1" stopColor="#ffd38a" stopOpacity={0} /></radialGradient></defs>
  <rect width={1920} height={1080} fill="#3b4a5e" />{Array.from({ length: 48 }, (_, i) => <path key={i} d="M0,-9 L2.6,-2.6 L9,0 L2.6,2.6 L0,9 L-2.6,2.6 L-9,0 L-2.6,-2.6Z" transform={`translate(${60 + (i % 12) * 160 + (Math.floor(i / 12) % 2) * 80},${70 + Math.floor(i / 12) * 150})`} fill="#c9b98a" opacity={0.5} />)}
  <defs><clipPath id="win"><rect x={1280} y={140} width={360} height={300} /></clipPath></defs><rect x={1280} y={140} width={360} height={300} fill="#1c2636" stroke={INK} strokeWidth={6} /><g clipPath="url(#win)"><g transform="translate(1180,0)"><Rain s={s} n={40} o={0.6} /></g><circle cx={1560} cy={210} r={28} fill="#e9e2cf" opacity={0.5} /></g><line x1={1460} y1={140} x2={1460} y2={440} stroke={INK} strokeWidth={6} /><line x1={1280} y1={290} x2={1640} y2={290} stroke={INK} strokeWidth={6} />
  <rect x={1270} y={130} width={380} height={320} fill="none" stroke="#5a3f2a" strokeWidth={14} />
  <rect y={760} width={1920} height={320} fill="#5a3f2a" /><rect y={760} width={1920} height={12} fill="#3a2818" />{Array.from({ length: 10 }, (_, i) => <line key={i} x1={i * 200} y1={772} x2={i * 200 - 60} y2={1080} stroke="#3f2c1c" strokeWidth={3} />)}
  <g transform="translate(330,560)"><rect x={-60} y={60} width={120} height={140} fill="#6e4528" stroke={INK} strokeWidth={4} /><path d="M-70,-40 L70,-40 L45,40 L-45,40Z" fill="#e8c27a" stroke={INK} strokeWidth={4} /><rect x={-8} y={40} width={16} height={22} fill={INK} /></g>
  <rect width={1920} height={1080} fill="url(#lamp)" opacity={0.85 + 0.08 * Math.sin(s * 9)} />
  <rect width={1920} height={1080} fill="#0b1020" opacity={0.25} />
  <g transform="translate(960,600)"><Crib /><g transform="translate(0,-10)"><Baby s={s} mood={mood} look={mood === "shock" ? 0 : -0.5} /></g><Crib front /></g>
  {ghost > 0 && <g transform={`translate(960,${300 + Math.sin(s * 3) * 10}) scale(${0.6 + ghost * 0.4})`} opacity={ghost}><Chip ghost /></g>}
  {tower > 0 && <g transform={`translate(1260,${640 + Math.sin(s * 2.5) * 8}) scale(${0.6 + tower * 0.4})`} opacity={tower}><Tower /></g>}
</L>;
const Street: React.FC<{ s: number }> = ({ s }) => { const p = interpolate(s, [6.7, 10.4], [0, 1], clamp);
  return <AbsoluteFill>
    <L><defs><linearGradient id="nsky2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1a2234" /><stop offset="1" stopColor="#3d4a5c" /></linearGradient></defs><rect width={1920} height={1080} fill="url(#nsky2)" /></L>
    <AbsoluteFill style={{ transform: `translateX(${-p * 160}px)` }}><L>{Array.from({ length: 9 }, (_, i) => <rect key={i} x={i * 260 - 40} y={380 - rnd(i) * 140} width={230} height={600} fill="#26303e" />)}</L></AbsoluteFill>
    <AbsoluteFill style={{ transform: `translateX(${-p * 420}px)` }}><L>
      {Array.from({ length: 7 }, (_, i) => { const x = i * 380 - 60; const c = ["#7a5a4a", "#6a6a58", "#8a6a4a", "#5e6a6e"][i % 4]; return <g key={i}>
        <rect x={x} y={360} width={360} height={560} fill={c} stroke={INK} strokeWidth={4} /><rect x={x} y={360} width={360} height={560} fill="#000" opacity={0.3} />
        {[0, 1].map((r) => [0, 1, 2].map((k) => <rect key={`${r}${k}`} x={x + 30 + k * 110} y={400 + r * 130} width={80} height={90} fill={rnd(i * 9 + r * 3 + k) > 0.5 ? "#f2c56a" : "#2a2a30"} stroke={INK} strokeWidth={3} />))}
        <rect x={x + 120} y={420 + (i % 2) * 40} width={60} height={220} fill="#a8322a" stroke={INK} strokeWidth={3} /><circle cx={x + 150} cy={470 + (i % 2) * 40} r={20} fill="none" stroke="#f5e6c8" strokeWidth={5} /><rect x={x + 136} y={510 + (i % 2) * 40} width={28} height={70} rx={6} fill="#f5e6c8" opacity={0.8} />
        <rect x={x - 10} y={690} width={380} height={30} fill="#3a3230" stroke={INK} strokeWidth={3} /><rect x={x + 20} y={720} width={320} height={200} fill="#2a2420" stroke={INK} strokeWidth={3} />
        <rect x={x + 30} y={730} width={140} height={180} fill="#f2c56a" opacity={0.55} /></g>; })}</L></AbsoluteFill>
    <L><path d="M-50,300 Q500,360 1100,300 T2300,310" stroke={INK} strokeWidth={3} fill="none" opacity={0.7} /><path d="M-50,330 Q600,400 1300,330 T2300,350" stroke={INK} strokeWidth={2} fill="none" opacity={0.6} /></L><L><rect y={900} width={1920} height={180} fill="#2b2f36" />{Array.from({ length: 6 }, (_, i) => <rect key={i} x={(i * 380 + 40 - p * 420) % 2200} y={912} width={120} height={60} fill="#f2c56a" opacity={0.12 + 0.04 * Math.sin(s * 3 + i)} />)}<rect y={900} width={1920} height={8} fill="#5a6070" />{Array.from({ length: 8 }, (_, i) => <rect key={i} x={i * 300 - p * 600 % 300} y={980} width={140} height={8} fill="#c9c2a0" opacity={0.5} />)}
      <ellipse cx={960} cy={1000} rx={700} ry={40} fill="#f2c56a" opacity={0.08} /></L>
    <AbsoluteFill style={{ transform: `translateX(${-p * 900}px)` }}><L><g transform="translate(1500,960)"><circle cx={-70} cy={0} r={34} fill="#1d1712" /><circle cx={80} cy={0} r={34} fill="#1d1712" /><path d="M-100,-30 L110,-30 L90,-90 L-40,-90 L-60,-50 L-110,-50Z" fill="#6e7a6e" stroke={INK} strokeWidth={4} /></g>
      <path d="M2100,1080 L2160,700 L2200,1080Z" fill="#11141a" /></L></AbsoluteFill>
    {/* plane + route */}
    <L>{s > 8.2 && <g><path d={`M300,260 Q960,${60} 1700,200`} stroke="#efe6cf" strokeWidth={5} fill="none" strokeDasharray="16 12" strokeDashoffset={interpolate(s, [8.2, 9.6], [1400, 0], clamp)} opacity={0.8} />
        <g transform={`translate(${interpolate(s, [8.3, 10.2], [300, 1700], { ...clamp, easing: eio })},${interpolate(s, [8.3, 9.25, 10.2], [260, 140, 200], clamp)}) rotate(${interpolate(s, [8.3, 9.25, 10.2], [-12, 0, 8], clamp)})`}>
          <path d="M-60,0 L50,-6 Q70,0 50,6 L-60,0Z M0,-4 L-20,-40 L-6,-40 L22,-4Z M0,4 L-20,40 L-6,40 L22,4Z M-50,-2 L-62,-20 L-54,-20 L-40,-2Z" fill="#efe6cf" stroke={INK} strokeWidth={3} /></g></g>}
      <Rain s={s} n={110} o={0.4} /></L>
    <L><Callout s={s} t={6.9} x={80} y={90} title="BANGKOK, THAILAND" sub="early 1970s" /><Callout s={s} t={8.4} x={1360} y={300} title="→ U.S.A." sub="to live with an uncle" from="r" />
      <Sticky s={s} t={9.0} x={110} y={640} lines={["HUANG, JENSEN", "Age 9: sent to the U.S.", "with his older brother."]} /></L>
  </AbsoluteFill>; };

export const BornTest: React.FC = () => { const f = useCurrentFrame(); const s = f / FPS;
  const shot = s < 3.25 ? 0 : s < 5.35 ? 1 : s < 6.7 ? 2 : 3;
  const ghost = pr(s, 3.35, 0.35), tower = pr(s, 4.45, 0.35);
  return <AbsoluteFill style={{ background: "#000" }}><Fonts />
    {shot === 0 && <Cam s={s} k={[[0, 960, 560, 1.0], [3.25, 960, 600, 1.14]]}><Nursery s={s} mood="happy" ghost={0} tower={0} /></Cam>}
    {shot === 1 && <Cam s={s} k={[[3.25, 960, 480, 1.45], [5.35, 1040, 470, 1.36]]}><Nursery s={s} mood={s > 3.5 ? "shock" : "happy"} ghost={ghost} tower={tower} /></Cam>}
    {shot === 2 && <Cam s={s} k={[[5.35, 960, 540, 1.0], [6.7, 960, 560, 0.94]]}><Nursery s={s} mood="sad" ghost={0} tower={0} /><L><polygon points="1280,140 1640,140 1900,1080 1080,1080" fill="#cfe0ff" opacity={0.06} /></L></Cam>}
    {shot === 3 && <Street s={s} />}
    <L>{shot <= 1 && <><Age s={s} t={0.35} n={0} /><Callout s={s} t={0.8} x={80} y={90} title="TAINAN, TAIWAN" sub="February 17, 1963" /></>}
      {shot === 1 && <><Callout s={s} t={3.45} x={1220} y={860} title="NO CHIPS." from="r" />{s > 4.5 && <Callout s={s} t={4.5} x={1220} y={950} title="NO COMPANY." from="r" />}</>}
      {shot === 2 && <text x={960} y={980} textAnchor="middle" fontFamily={TYPE} fontSize={46} fill="#efe6cf" opacity={pr(s, 5.5, 0.3)}>just a crib…</text>}</L>
    <Film f={f} />
    {/* chapter strip */}
    {s > 9.7 && <AbsoluteFill style={{ background: "#0d0a08", opacity: interpolate(s, [9.7, 10.0], [0, 1], clamp) }}>
      <L><text x={960} y={520} textAnchor="middle" fontFamily={TYPE} fontSize={40} fill="#b8a888">CHAPTER I</text><text x={960} y={600} textAnchor="middle" fontFamily={TYPE} fontSize={72} fill="#efe6cf">Tainan</text></L></AbsoluteFill>}
    <Audio src={staticFile("born/vo_test.wav")} />
    <Audio src={staticFile("born/bed_test.wav")} volume={0.35} />
    <Sequence from={Math.round(3.3 * FPS)}><Audio src={staticFile("born/ghost.wav")} volume={0.5} /></Sequence>
    <Sequence from={Math.round(4.4 * FPS)}><Audio src={staticFile("born/ghost.wav")} volume={0.45} /></Sequence>
    <Sequence from={Math.round(6.6 * FPS)}><Audio src={staticFile("sfx_foley/whoosh.wav")} volume={0.3} /></Sequence>
    <Sequence from={Math.round(8.2 * FPS)}><Audio src={staticFile("born/plane.wav")} volume={0.4} /></Sequence>
    <Sequence from={Math.round(9.0 * FPS)}><Audio src={staticFile("sfx_foley/paper_slap.wav")} volume={0.35} /></Sequence>
  </AbsoluteFill>; };
