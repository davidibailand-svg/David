// 30 s quality test for the upgraded STICKMAN look: richer layered backgrounds, saturated palette,
// animated lights/particles, parallax camera moves, whip transitions, characters with rim light.
import React from "react";
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { clamp, eout, eio, S, Cam, Depth, Shot, Flash } from "../../styles/stickstory/core";
import { Character, usePose2, useExpr2, type Look2 } from "../../styles/stickstory/rig2";

export const MT_DUR = 30;
const FPS = 30;
const INK = "#17151a";
const useT = () => useCurrentFrame() / FPS;
const pr = (s: number, t: number, d = 0.35, e = eout) => interpolate(s, [t, t + d], [0, 1], { ...clamp, easing: e });
const pop = (s: number, t: number) => interpolate(s, [t, t + 0.12, t + 0.26], [0, 1.18, 1], clamp);
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

const HERO: Look2 = { hair: "swoop", hairColor: "#3b2a20", hairLight: "#5a4030", outfit: "suit", hoodie: ["#26386b", "#1b2a54", "#34498a"], shirt: "#ffffff", tie: "#3d8ad6" };
const FRIEND: Look2 = { hair: "bob", hairColor: "#2a1d18", hairLight: "#4a342a", outfit: "jacket", hoodie: ["#e04a5f", "#bf3348", "#f06b7e"], shirt: "#ffd36b" };

const Title: React.FC<{ x: number; y: number; size: number; s: number; t: number; children: React.ReactNode; color?: string; rot?: number; stroke?: string }> = ({ x, y, size, s, t, children, color = "#fff", rot = 0, stroke = INK }) =>
  s < t ? null : <text x={x} y={y} fontFamily={S.bold} fontWeight={900} fontSize={size} textAnchor="middle" fill={color} stroke={stroke} strokeWidth={size * 0.14} paintOrder="stroke" strokeLinejoin="round"
    transform={`rotate(${rot} ${x} ${y}) translate(${x} ${y}) scale(${pop(s, t)}) translate(${-x} ${-y})`} style={{ filter: "drop-shadow(0 8px 0 rgba(0,0,0,0.35))" }}>{children}</text>;
const Hand: React.FC<{ x: number; y: number; size: number; s: number; t: number; children: React.ReactNode; color?: string; rot?: number }> = ({ x, y, size, s, t, children, color = "#fff", rot = 0 }) =>
  s < t ? null : <text x={x} y={y} fontFamily={S.hand} fontWeight={700} fontSize={size} textAnchor="middle" fill={color} stroke={INK} strokeWidth={size * 0.1} paintOrder="stroke"
    transform={`rotate(${rot} ${x} ${y}) translate(${x} ${y}) scale(${pop(s, t)}) translate(${-x} ${-y})`}>{children}</text>;

// ---------- reusable props ----------
const Glow: React.FC<{ cx: number; cy: number; r: number; color: string; o?: number }> = ({ cx, cy, r, color, o = 0.5 }) =>
  <circle cx={cx} cy={cy} r={r} fill={color} opacity={o} style={{ filter: `blur(${r * 0.35}px)` }} />;
const Ticket: React.FC<{ w?: number; color?: string }> = ({ w = 260, color = "#ffcf3f" }) => { const h = w * 0.5;
  return <g><path d={`M${-w / 2},${-h / 2} h${w} v${h * 0.32} a${h * 0.18},${h * 0.18} 0 0 0 0,${h * 0.36} v${h * 0.32} h${-w} v${-h * 0.32} a${h * 0.18},${h * 0.18} 0 0 0 0,${-h * 0.36} Z`} fill={color} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <line x1={w * 0.18} y1={-h / 2 + 8} x2={w * 0.18} y2={h / 2 - 8} stroke={INK} strokeWidth={4} strokeDasharray="8 8" />
    <text x={-w * 0.08} y={h * 0.1} fontFamily={S.bold} fontWeight={900} fontSize={h * 0.24} textAnchor="middle" fill={INK}>ADMIT ONE</text></g>; };
const Bucket: React.FC<{ sc?: number; s: number }> = ({ sc = 1, s }) => <g transform={`scale(${sc})`}>
  {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={-95 + (i % 7) * 32 + (i > 6 ? 16 : 0)} cy={-150 - (i > 6 ? 34 : 0) + Math.sin(s * 6 + i) * 2} r={26} fill="#fff6dc" stroke={INK} strokeWidth={5} />)}
  <path d="M-120,-140 L120,-140 L95,150 L-95,150 Z" fill="#fff" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
  {[-1, 0, 1].map((k) => <path key={k} d={`M${k * 80 - 22},-140 L${k * 80 + 22},-140 L${k * 64 + 18},150 L${k * 64 - 18},150 Z`} fill="#e8344a" />)}
  <path d="M-120,-140 L120,-140 L95,150 L-95,150 Z" fill="none" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
  <rect x={-70} y={-30} width={140} height={60} rx={10} fill="#ffcf3f" stroke={INK} strokeWidth={6} /><text y={14} fontFamily={S.bold} fontWeight={900} fontSize={36} textAnchor="middle" fill={INK}>POP</text></g>;
const Cup: React.FC<{ color: string; sc?: number }> = ({ color, sc = 1 }) => <g transform={`scale(${sc})`}>
  <path d="M-55,-110 L55,-110 L42,110 L-42,110 Z" fill={color} stroke={INK} strokeWidth={7} strokeLinejoin="round" /><rect x={-62} y={-128} width={124} height={22} rx={8} fill="#fff" stroke={INK} strokeWidth={6} />
  <line x1={15} y1={-128} x2={35} y2={-200} stroke={INK} strokeWidth={12} strokeLinecap="round" /><line x1={15} y1={-128} x2={35} y2={-200} stroke="#ffcf3f" strokeWidth={6} strokeLinecap="round" />
  <path d="M-48,-40 Q0,-20 48,-40" stroke="#fff" strokeWidth={8} fill="none" opacity={0.6} /></g>;

// ---------- shot 1: cinema exterior at night ----------
const Exterior: React.FC = () => { const s = useT();
  const walk = interpolate(s, [1.2, 3.4], [-250, 640], { ...clamp, easing: eio }); const bob = s > 1.2 && s < 3.4 ? Math.abs(Math.sin(s * 10)) * -10 : 0;
  const ph = usePose2([{ t: 0, p: "idle" }, { t: 3.6, p: "point" }, { t: 5.0, p: "holdLook" }]); const eh = useExpr2([{ t: 0, e: "happy" }, { t: 5.0, e: "smirk" }]);
  const pf = usePose2([{ t: 0, p: "idle" }, { t: 5.0, p: "shrug" }]); const ef = useExpr2([{ t: 0, e: "happy" }]);
  const bulbOn = (i: number) => (i + Math.floor(s * 10)) % 3 === 0;
  const neon = rnd(Math.floor(s * 12)) > 0.06 ? 1 : 0.35;
  const tk = pr(s, 3.6, 0.6, eio);
  return <Cam keys={[{ t: 0, x: 960, y: 520, z: 1.0 }, { t: 3.4, x: 990, y: 540, z: 1.08 }, { t: 4.1, x: 1080, y: 560, z: 1.55 }, { t: 6.8, x: 1100, y: 560, z: 1.62 }]} shake={[{ t: 4.1, amp: 10, dur: 0.3 }]}>
    <svg width={1920} height={1080}>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#140b3a" /><stop offset="0.55" stopColor="#3b1a6e" /><stop offset="1" stopColor="#c2407a" /></linearGradient>
        <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5a2a7a" /><stop offset="1" stopColor="#3a1858" /></linearGradient>
        <linearGradient id="walk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a2f5e" /><stop offset="1" stopColor="#1e1838" /></linearGradient>
      </defs>
      <rect width={1920} height={1080} fill="url(#sky)" />
      {Array.from({ length: 70 }, (_, i) => <circle key={i} cx={rnd(i) * 1920} cy={rnd(i + 99) * 420} r={1.5 + rnd(i + 7) * 2.5} fill="#fff" opacity={0.35 + 0.65 * Math.abs(Math.sin(s * (1 + rnd(i) * 3) + i))} />)}
      <circle cx={1650} cy={150} r={70} fill="#ffe9b0" /><Glow cx={1650} cy={150} r={150} color="#ffe9b0" o={0.25} />
    </svg>
    <Depth d={3}><svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
      {Array.from({ length: 16 }, (_, i) => { const x = -200 + i * 150, h = 260 + rnd(i + 3) * 300; return <g key={i}><rect x={x} y={760 - h} width={130} height={h} fill="#2a1450" />
        {Array.from({ length: 12 }, (_, k) => <rect key={k} x={x + 18 + (k % 3) * 36} y={790 - h + Math.floor(k / 3) * 60} width={20} height={30} fill="#ffcf6b" opacity={rnd(i * 13 + k) > 0.45 ? 0.85 : 0.15} />)}</g>; })}
    </svg></Depth>
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
      {/* cinema facade */}
      <rect x={420} y={230} width={1080} height={620} fill="url(#wall)" stroke={INK} strokeWidth={9} />
      <rect x={380} y={330} width={1160} height={170} rx={16} fill="#1c1030" stroke={INK} strokeWidth={9} />
      {Array.from({ length: 58 }, (_, i) => { const per = 2 * (1160 + 170); let d = (i / 58) * per, x = 380, y = 330;
        if (d < 1160) x += d; else if (d < 1330) { x += 1160; y += d - 1160; } else if (d < 2490) { x += 1160 - (d - 1330); y += 170; } else { y += 170 - (d - 2490); }
        return <g key={i}><circle cx={x} cy={y} r={10} fill={bulbOn(i) ? "#fff4b0" : "#8a6a2a"} stroke={INK} strokeWidth={3} />{bulbOn(i) && <Glow cx={x} cy={y} r={22} color="#ffdf6b" o={0.6} />}</g>; })}
      <text x={960} y={392} fontFamily={S.bold} fontWeight={900} fontSize={46} textAnchor="middle" fill="#ffcf3f">NOW SHOWING</text>
      <text x={960} y={460} fontFamily={S.bold} fontWeight={900} fontSize={58} textAnchor="middle" fill="#fff">SPACE BURGERS 3</text>
      {/* neon sign */}
      <g opacity={neon}><rect x={790} y={140} width={340} height={120} rx={24} fill="#1c1030" stroke="#ff4fd8" strokeWidth={8} /><Glow cx={960} cy={200} r={170} color="#ff4fd8" o={0.35 * neon} />
        <text x={960} y={228} fontFamily={S.hand} fontWeight={700} fontSize={84} textAnchor="middle" fill="#ffe0fb" stroke="#ff4fd8" strokeWidth={4}>Cinema</text></g>
      {/* posters */}
      {[["#2fb8a8", "#f7d046"], ["#ef6a3a", "#fff"], ["#4b6ae0", "#ffcf3f"]].map(([c, a], i) => <g key={i} transform={`translate(${470 + i * 150 + (i > 1 ? 690 : 0)},560)`}>
        <rect width={120} height={180} rx={6} fill={c} stroke={INK} strokeWidth={7} /><circle cx={60} cy={70} r={30} fill={a} stroke={INK} strokeWidth={5} /><rect x={20} y={125} width={80} height={14} rx={4} fill={a} /><rect x={30} y={148} width={60} height={10} rx={4} fill={a} opacity={0.7} />
        <Glow cx={60} cy={90} r={80} color={c} o={0.18} /></g>)}
      {/* ticket booth */}
      <rect x={880} y={560} width={300} height={290} rx={14} fill="#d93a52" stroke={INK} strokeWidth={8} /><rect x={905} y={590} width={250} height={150} rx={10} fill="#ffe7a8" stroke={INK} strokeWidth={6} />
      <Glow cx={1030} cy={660} r={180} color="#ffd36b" o={0.35} /><rect x={880} y={530} width={300} height={44} rx={10} fill="#ffcf3f" stroke={INK} strokeWidth={7} /><text x={1030} y={563} fontFamily={S.bold} fontWeight={900} fontSize={30} textAnchor="middle" fill={INK}>TICKETS</text>
      <circle cx={1030} cy={665} r={34} fill="#f3c99b" stroke={INK} strokeWidth={5} /><circle cx={1018} cy={660} r={4} fill={INK} /><circle cx={1042} cy={660} r={4} fill={INK} /><path d="M1018,676 q12,8 24,0" stroke={INK} strokeWidth={4} fill="none" />
      {/* street lamps */}
      {[260, 1660].map((x) => <g key={x}><rect x={x - 8} y={480} width={16} height={380} fill="#2a2440" stroke={INK} strokeWidth={4} /><circle cx={x} cy={470} r={26} fill="#fff1b8" stroke={INK} strokeWidth={5} /><Glow cx={x} cy={480} r={130} color="#ffe39a" o={0.35} />
        <ellipse cx={x} cy={880} rx={120} ry={22} fill="#ffe39a" opacity={0.18} /></g>)}
      <rect y={850} width={1920} height={230} fill="url(#walk)" />
      {Array.from({ length: 12 }, (_, i) => <line key={i} x1={i * 180} y1={850} x2={i * 180 - 120} y2={1080} stroke="#4a3f72" strokeWidth={4} />)}
    </svg>
    {/* characters (rim-lit by the marquee) */}
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
      <Character x={walk} y={720 + bob} R={88} L={FRIEND} pose={pf.pose} impact={pf.impact} expr={ef} rim="#ff6fd8" id="fr" />
      <Character x={walk + 170} y={715 + bob} R={92} L={HERO} pose={ph.pose} impact={ph.impact} expr={eh} rim="#ff6fd8" id="he" />
      <rect y={890} width={1920} height={190} fill="#1e1838" /><rect y={880} width={1920} height={16} fill="#52457e" />
      {/* tickets fly from the booth */}
      {s >= 3.6 && [0, 1].map((i) => <g key={i} transform={`translate(${interpolate(tk, [0, 1], [1030, 760 + i * 140])},${interpolate(tk, [0, 1], [660, 800 - i * 20]) - Math.sin(tk * Math.PI) * 160}) rotate(${interpolate(tk, [0, 1], [0, -10 + i * 16])}) scale(${0.45 + tk * 0.2})`}><Ticket /></g>)}
      {s >= 5.0 && [0, 1].map((i) => <g key={i} transform={`translate(${760 + i * 140},${700 - i * 20}) scale(${pop(s, 5.0 + i * 0.15)})`}><circle r={46} fill="#2fd17a" stroke={INK} strokeWidth={6} /><text y={16} fontFamily={S.bold} fontWeight={900} fontSize={40} textAnchor="middle" fill="#fff" stroke={INK} strokeWidth={4} paintOrder="stroke">$11</text></g>)}
    </svg>
  </Cam>; };

// ---------- shot 2: concession stand ----------
const Concession: React.FC = () => { const s = useT();
  const walk = interpolate(s, [7.0, 8.6], [-200, 470], { ...clamp, easing: eio }); const bob = s > 7 && s < 8.6 ? Math.abs(Math.sin(s * 10)) * -10 : 0;
  const ph = usePose2([{ t: 6.8, p: "idle" }, { t: 9.6, p: "point" }, { t: 12.9, p: "recoil", stiff: 240 }]); const eh = useExpr2([{ t: 6.8, e: "happy" }, { t: 12.9, e: "shock" }]);
  const total = interpolate(s, [12.2, 13.0], [0, 24.37], { ...clamp, easing: eout });
  return <Cam keys={[{ t: 6.8, x: 900, y: 540, z: 1.12 }, { t: 9.5, x: 960, y: 540, z: 1.0 }, { t: 12.1, x: 1060, y: 520, z: 1.12 }, { t: 12.9, x: 1330, y: 470, z: 1.6 }, { t: 13.6, x: 1340, y: 470, z: 1.66 }]} shake={[{ t: 12.95, amp: 14, dur: 0.35 }]}>
    <svg width={1920} height={1080}>
      <defs>
        <linearGradient id="cbg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff7a3d" /><stop offset="0.6" stopColor="#e2365a" /><stop offset="1" stopColor="#7a1f5e" /></linearGradient>
        <linearGradient id="ctr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd24a" /><stop offset="1" stopColor="#e89a1f" /></linearGradient>
        <pattern id="chk" width="120" height="120" patternUnits="userSpaceOnUse"><rect width={120} height={120} fill="#3a1f4e" /><rect width={60} height={60} fill="#52306a" /><rect x={60} y={60} width={60} height={60} fill="#52306a" /></pattern>
      </defs>
      <rect width={1920} height={1080} fill="url(#cbg)" />
      {[300, 760, 1220, 1680].map((x, i) => <polygon key={x} points={`${x - 40},0 ${x + 40},0 ${x + 220},880 ${x - 220},880`} fill="#fff6c8" opacity={0.08 + 0.04 * Math.sin(s * 2 + i)} />)}
      {/* menu boards */}
      {[["POPCORN", "$9.50", "#ffcf3f"], ["DRINKS", "$7.25", "#3dd6f5"], ["CANDY", "$6.00", "#ff6fd8"], ["COMBO", "$24", "#2fd17a"]].map(([n, p, c], i) => <g key={n} transform={`translate(${260 + i * 400},120)`}>
        <rect width={360} height={230} rx={18} fill="#1c1030" stroke={INK} strokeWidth={8} /><rect x={12} y={12} width={336} height={206} rx={12} fill="none" stroke={c} strokeWidth={5} opacity={0.6 + 0.4 * Math.sin(s * 3 + i)} />
        <text x={180} y={90} fontFamily={S.bold} fontWeight={900} fontSize={48} textAnchor="middle" fill={c}>{n}</text><text x={180} y={170} fontFamily={S.bold} fontWeight={900} fontSize={64} textAnchor="middle" fill="#fff">{p}</text>
        <Glow cx={180} cy={115} r={160} color={c} o={0.12} /></g>)}
      {/* hanging lights */}
      {[200, 600, 1000, 1400, 1800].map((x, i) => { const sw = Math.sin(s * 1.6 + i) * 6; return <g key={x} transform={`rotate(${sw} ${x} 0)`}><line x1={x} y1={0} x2={x} y2={60} stroke={INK} strokeWidth={4} /><path d={`M${x - 40},90 Q${x},40 ${x + 40},90 Z`} fill="#2a1d3e" stroke={INK} strokeWidth={5} /><Glow cx={x} cy={100} r={60} color="#fff1b8" o={0.5} /></g>; })}
      <rect y={880} width={1920} height={200} fill="url(#chk)" />
      {/* popcorn machine */}
      <g transform="translate(1520,420)"><rect x={-150} y={-60} width={300} height={360} rx={14} fill="#e8344a" stroke={INK} strokeWidth={8} /><rect x={-125} y={-35} width={250} height={240} rx={8} fill="#fff7d6" stroke={INK} strokeWidth={6} opacity={0.95} />
        <Glow cx={0} cy={80} r={150} color="#fff1a0" o={0.4} />
        {Array.from({ length: 34 }, (_, i) => <circle key={i} cx={-100 + rnd(i) * 200} cy={180 - rnd(i + 5) * 60} r={14} fill="#fff" stroke={INK} strokeWidth={3} />)}
        {Array.from({ length: 16 }, (_, i) => { const t0 = (s * 1.4 + rnd(i) * 3) % 1; return <circle key={i} cx={-60 + rnd(i + 9) * 120 + (rnd(i) - 0.5) * 140 * t0} cy={-10 + 220 * t0 * t0 - 160 * t0} r={11} fill="#fff" stroke={INK} strokeWidth={3} />; })}
        <rect x={-150} y={-110} width={300} height={56} rx={12} fill="#ffcf3f" stroke={INK} strokeWidth={7} /><text y={-70} fontFamily={S.bold} fontWeight={900} fontSize={36} textAnchor="middle" fill={INK}>POPCORN</text></g>
      {/* soda fountain */}
      <g transform="translate(330,520)"><rect x={-130} y={-130} width={260} height={300} rx={14} fill="#3dd6f5" stroke={INK} strokeWidth={8} />
        {[-70, 0, 70].map((x, i) => <g key={x}><rect x={x - 22} y={-90} width={44} height={70} rx={8} fill={["#e8344a", "#2fd17a", "#ffcf3f"][i]} stroke={INK} strokeWidth={5} /><rect x={x - 6} y={-20} width={12} height={40} fill="#cfd8dc" stroke={INK} strokeWidth={4} /></g>)}
        {Array.from({ length: 8 }, (_, i) => <circle key={i} cx={-90 + rnd(i) * 180} cy={150 - ((s * 60 + i * 30) % 120)} r={6} fill="#fff" opacity={0.7} />)}</g>
    </svg>
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
      <Character x={walk} y={640 + bob} R={95} L={HERO} pose={ph.pose} impact={ph.impact} expr={eh} rim="#ffd36b" id="hc" />
      {/* counter */}
      <rect x={600} y={700} width={1400} height={200} rx={10} fill="url(#ctr)" stroke={INK} strokeWidth={9} /><rect x={600} y={690} width={1400} height={30} rx={8} fill="#fff1b8" stroke={INK} strokeWidth={7} />
      {Array.from({ length: 7 }, (_, i) => <rect key={i} x={640 + i * 195} y={740} width={150} height={130} rx={10} fill="#ffe17a" stroke={INK} strokeWidth={5} opacity={0.6} />)}
      <g transform={`translate(860,${560 + (1 - pop(s, 9.7)) * 60}) scale(${pop(s, 9.7)})`}><Bucket s={s} sc={0.9} /></g>
      <g transform={`translate(1080,${570}) scale(${pop(s, 11.1)})`}><Cup color="#e8344a" sc={0.95} /></g>
      <g transform={`translate(1210,${575}) scale(${pop(s, 11.35)})`}><Cup color="#2fd17a" sc={0.9} /></g>
      {/* register */}
      <g transform="translate(1340,520)"><rect x={-110} y={-30} width={220} height={190} rx={14} fill="#2a2440" stroke={INK} strokeWidth={8} /><rect x={-90} y={-110} width={180} height={90} rx={10} fill="#0e2a1e" stroke={INK} strokeWidth={7} />
        <text y={-48} fontFamily={S.bold} fontWeight={900} fontSize={54} textAnchor="middle" fill="#3dff8a">${total.toFixed(2)}</text>{s > 12.9 && <Glow cx={0} cy={-65} r={120} color="#3dff8a" o={0.35} />}
        {Array.from({ length: 9 }, (_, i) => <rect key={i} x={-75 + (i % 3) * 55} y={10 + Math.floor(i / 3) * 45} width={40} height={32} rx={6} fill="#5a5470" stroke={INK} strokeWidth={4} />)}</g>
    </svg>
  </Cam>; };

// ---------- shot 3: tickets vs snacks ----------
const Compare: React.FC = () => { const s = useT(); const a = pr(s, 13.7, 0.7, eio), b = pr(s, 14.5, 0.8, eio);
  const p = usePose2([{ t: 13.5, p: "idle" }, { t: 14.7, p: "headGrab" }]); const e = useExpr2([{ t: 13.5, e: "neutral" }, { t: 14.7, e: "shock" }]);
  return <AbsoluteFill><svg width={1920} height={1080}>
    <defs><radialGradient id="cmp" cx="50%" cy="40%" r="70%"><stop offset="0" stopColor="#4b6ae0" /><stop offset="1" stopColor="#1c1550" /></radialGradient></defs>
    <rect width={1920} height={1080} fill="url(#cmp)" />
    {Array.from({ length: 18 }, (_, i) => <polygon key={i} points="960,520 2900,0 2900,260" transform={`rotate(${i * 20 + s * 6} 960 520)`} fill="#ffffff" opacity={0.035} />)}
    <rect x={440} y={850 - 420 * a} width={300} height={420 * a} rx={14} fill="#ffcf3f" stroke={INK} strokeWidth={9} />
    <rect x={1180} y={850 - 480 * b} width={300} height={480 * b} rx={14} fill="#ff4f6d" stroke={INK} strokeWidth={9} />
    <g transform="translate(590,940)"><Ticket w={200} /></g><g transform="translate(1330,945) scale(0.42)"><Bucket s={s} /></g>
    <Title x={590} y={820 - 420 * a} size={84} s={s} t={13.7}>$22</Title><Title x={1330} y={820 - 480 * b} size={84} s={s} t={14.5} color="#fff">$24</Title>
    <Hand x={590} y={240} size={60} s={s} t={13.7}>tickets</Hand><Hand x={1330} y={200} size={60} s={s} t={14.6}>snacks</Hand>
    <Title x={960} y={130} size={78} s={s} t={14.7} color="#ffcf3f" rot={-3}>MORE FOR SNACKS?!</Title>
    <Character x={960} y={stand(100)} R={100} L={HERO} pose={p.pose} impact={p.impact} expr={e} rim="#9fb4ff" id="hp" />
    <rect y={1000} width={1920} height={80} fill="#140f3a" />
  </svg></AbsoluteFill>; };
const stand = (R: number, floor = 1000) => floor + 40 - 1.85 * R;

// ---------- shot 4: "they're robbing me" ----------
const Robbing: React.FC = () => { const s = useT(); const angry = s >= 19.3; const pulse = angry ? 0.25 + 0.15 * Math.sin(s * 14) : 0;
  const p = usePose2([{ t: 16.3, p: "holdLook" }, { t: 19.3, p: "point" }]); const e = useExpr2([{ t: 16.3, e: "focused" }, { t: 19.3, e: "angry" }]);
  return <Cam keys={[{ t: 16.3, x: 960, y: 560, z: 1.0 }, { t: 19.2, x: 960, y: 560, z: 1.12 }, { t: 19.5, x: 900, y: 520, z: 1.35 }, { t: 21.0, x: 900, y: 520, z: 1.42 }]} shake={[{ t: 19.3, amp: 16, dur: 0.6 }]}>
    <svg width={1920} height={1080}>
      <defs><linearGradient id="lob" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2fb8a8" /><stop offset="1" stopColor="#1f5f8a" /></linearGradient></defs>
      <rect width={1920} height={1080} fill="url(#lob)" />
      {Array.from({ length: 9 }, (_, i) => <rect key={i} x={i * 230 - 40} y={80} width={150} height={220} rx={10} fill="#ffffff" opacity={0.08} />)}
      <rect y={860} width={1920} height={220} fill="#123c5a" />
      <Character x={760} y={stand(110, 860)} R={110} L={HERO} pose={p.pose} impact={p.impact} expr={e} rim="#7ff5e4" id="hr" prop={<g transform="scale(0.45)"><Bucket s={s} /></g>} />
      <rect y={860} width={1920} height={220} fill="#123c5a" />
      {/* thought bubble: kernels = pennies */}
      {s >= 17.0 && <g transform={`translate(1360,520) scale(${pop(s, 17.0) * 0.9})`}>
        <circle cx={-260} cy={230} r={18} fill="#fff" stroke={INK} strokeWidth={5} /><circle cx={-200} cy={170} r={28} fill="#fff" stroke={INK} strokeWidth={5} />
        <ellipse rx={330} ry={200} fill="#fff" stroke={INK} strokeWidth={8} />
        {[-170, -110, -50].map((x, i) => <circle key={x} cx={x} cy={-10 + (i % 2) * 20} r={30} fill="#fff6dc" stroke={INK} strokeWidth={5} />)}
        <text x={30} y={20} fontFamily={S.bold} fontWeight={900} fontSize={90} fill={INK} textAnchor="middle">=</text>
        {[120, 190, 155].map((x, i) => <g key={i} transform={`translate(${x},${-20 + i * 30}) scale(${pop(s, 18.2 + i * 0.15)})`}><circle r={44} fill="#c9853a" stroke={INK} strokeWidth={6} /><text y={16} fontFamily={S.bold} fontWeight={900} fontSize={44} textAnchor="middle" fill={INK}>¢</text></g>)}
        <text y={150} fontFamily={S.hand} fontWeight={700} fontSize={54} textAnchor="middle" fill={INK}>pennies</text></g>}
      {angry && <rect width={1920} height={1080} fill="#ff2a2a" opacity={pulse} />}
      <Title x={900} y={215} size={84} s={s} t={19.4} color="#ff4f4f" rot={-4}>THEY'RE ROBBING ME!</Title>
    </svg>
  </Cam>; };

// ---------- shot 5: the twist ----------
const Twist: React.FC = () => { const s = useT(); const dim = pr(s, 21.0, 0.8);
  const p = usePose2([{ t: 21.0, p: "shrug" }, { t: 23.5, p: "point" }]); const e = useExpr2([{ t: 21.0, e: "smirk" }, { t: 23.5, e: "focused" }]);
  return <Cam keys={[{ t: 21.0, x: 960, y: 560, z: 1.05 }, { t: 25.6, x: 960, y: 520, z: 1.3 }]}>
    <svg width={1920} height={1080}>
      <defs><radialGradient id="spot" cx="50%" cy="55%" r="45%"><stop offset="0" stopColor="#fff4c4" stopOpacity={0.9} /><stop offset="1" stopColor="#fff4c4" stopOpacity={0} /></radialGradient></defs>
      <rect width={1920} height={1080} fill="#2a1450" />
      <rect width={1920} height={1080} fill="#0a0618" opacity={dim * 0.6} />
      <polygon points="880,-20 1040,-20 1360,1080 560,1080" fill="url(#spot)" opacity={dim} />
      <rect y={900} width={1920} height={180} fill="#1a0c33" />
      <Character x={960} y={stand(115, 900)} R={115} L={HERO} pose={p.pose} impact={p.impact} expr={e} rim="#ffe7a0" id="ht" />
      <rect y={900} width={1920} height={180} fill="#1a0c33" />
      <Hand x={960} y={180} size={70} s={s} t={21.3} color="#d8cdf5">here's the strange part...</Hand>
      {s >= 22.8 && <Title x={640} y={500} size={80} s={s} t={22.8} color="#2fd17a" rot={-6}>KIND OF ✓</Title>}
      {s >= 23.9 && <Title x={1450} y={560} size={260} s={s} t={23.9} color="#ffcf3f" rot={8}>?</Title>}
      {s >= 24.1 && <Hand x={960} y={300} size={64} s={s} t={24.1} color="#ffcf3f">but not for the reason you think</Hand>}
    </svg>
  </Cam>; };

// ---------- shot 6: title card ----------
const TitleCard: React.FC = () => { const s = useT(); const open = pr(s, 25.7, 1.2, eio);
  const bulbOn = (i: number) => (i + Math.floor(s * 12)) % 2 === 0;
  return <AbsoluteFill><svg width={1920} height={1080}>
    <defs><linearGradient id="tc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1c1030" /><stop offset="1" stopColor="#3b1a6e" /></linearGradient>
      <linearGradient id="cur" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8a1020" /><stop offset="0.5" stopColor="#d0283c" /><stop offset="1" stopColor="#8a1020" /></linearGradient></defs>
    <rect width={1920} height={1080} fill="url(#tc)" />
    <g transform={`translate(960,520) scale(${0.85 + pop(s, 26.2) * 0.15})`}>
      <rect x={-760} y={-230} width={1520} height={420} rx={30} fill="#1c1030" stroke="#ffcf3f" strokeWidth={10} />
      {Array.from({ length: 40 }, (_, i) => { const top = i < 20; const x = -740 + (i % 20) * 78; const y = top ? -230 : 190; return <g key={i}><circle cx={x} cy={y} r={11} fill={bulbOn(i) ? "#fff4b0" : "#8a6a2a"} stroke={INK} strokeWidth={3} />{bulbOn(i) && <Glow cx={x} cy={y} r={22} color="#ffdf6b" o={0.6} />}</g>; })}
      <text y={-60} fontFamily={S.bold} fontWeight={900} fontSize={96} textAnchor="middle" fill="#fff" stroke={INK} strokeWidth={12} paintOrder="stroke">HOW MOVIE THEATERS</text>
      <text y={70} fontFamily={S.bold} fontWeight={900} fontSize={110} textAnchor="middle" fill="#ffcf3f" stroke={INK} strokeWidth={13} paintOrder="stroke">MAKE MONEY</text>
      {s >= 27.0 && <text y={150} fontFamily={S.hand} fontWeight={700} fontSize={56} textAnchor="middle" fill="#ff8fe0" transform={`scale(${pop(s, 27.0)})`}>(it's not the movies)</text>}
    </g>
    {s >= 26.3 && Array.from({ length: 40 }, (_, i) => { const t = s - 26.3 - rnd(i) * 0.3; if (t < 0) return null; const x = 960 + (rnd(i + 3) - 0.5) * 1800 * Math.min(1, t * 1.5); const y = 1100 - 1300 * t + 900 * t * t;
      return <circle key={i} cx={x} cy={y} r={16} fill="#fff6dc" stroke={INK} strokeWidth={4} />; })}
    <rect x={0} y={0} width={960 * (1 - open)} height={1080} fill="url(#cur)" stroke={INK} strokeWidth={8} />
    <rect x={960 + 960 * open} y={0} width={960 * (1 - open)} height={1080} fill="url(#cur)" stroke={INK} strokeWidth={8} />
  </svg></AbsoluteFill>; };

const SFX_GAIN = 0.5;
// [start s, file, volume, optional end s (looped bed with fades)] — every sound is tied to something on screen
const SFX: [number, string, number, number?][] = [
  [0, "city_night", 0.35, 6.9], [1.2, "footsteps", 0.45], [3.6, "whoosh", 0.35], [3.75, "paper_flip", 0.5], [5.0, "pop_soft", 0.55], [5.15, "pop_soft", 0.5],
  [6.55, "whoosh", 0.6], [6.8, "popcorn_pops", 0.3, 13.6], [7.0, "footsteps", 0.35], [9.7, "pop_soft", 0.6], [11.1, "soda_pour", 0.5], [12.95, "kaching", 0.6],
  [13.2, "riser", 0.4], [13.7, "pop_soft", 0.5], [14.5, "pop_soft", 0.55], [14.7, "boom_soft", 0.5], [16.05, "whoosh", 0.55], [17.0, "pop_soft", 0.5],
  [18.2, "coin_drop", 0.35], [19.3, "boom_soft", 0.6], [21.0, "riser", 0.3], [22.8, "pop_soft", 0.5], [23.9, "boom_soft", 0.5],
  [25.6, "curtain", 0.55], [26.2, "chime", 0.5], [26.3, "popcorn_pops", 0.35, 28.5],
];
export const MovieTest: React.FC = () => { (globalThis as any).__RIG = "flat"; (globalThis as any).__UBWARP = undefined;
  return <AbsoluteFill style={{ background: "#000" }}>
    <Shot a={0} b={6.8} outTr="whip" id="m1"><Exterior /></Shot>
    <Shot a={6.8} b={13.5} inTr="whip" id="m2"><Concession /></Shot>
    <Shot a={13.5} b={16.3} inTr="zoom" id="m3"><Compare /></Shot>
    <Shot a={16.3} b={21.0} inTr="whip" dir={-1} id="m4"><Robbing /></Shot>
    <Shot a={21.0} b={25.6} id="m5"><Twist /></Shot>
    <Shot a={25.6} b={MT_DUR + 1} id="m6"><TitleCard /></Shot>
    <Flash t={13.5} max={0.6} />
    <AbsoluteFill style={{ pointerEvents: "none", background: "radial-gradient(ellipse 80% 75% at 50% 50%, rgba(0,0,0,0) 60%, rgba(0,0,0,0.35) 100%)" }} />
    <Audio src={staticFile("cines-test/vo.wav")} />
    {SFX.map(([t, n, v, e], i) => <Sequence key={i} from={Math.round(t * FPS)} durationInFrames={e ? Math.round((e - t) * FPS) : undefined}>
      <Audio src={staticFile(`sfx_foley/${n}.wav`)} volume={(f) => v * SFX_GAIN * (e ? Math.min(1, f / 10, (Math.round((e - t) * FPS) - f) / 15) : 1)} loop={!!e} /></Sequence>)}
  </AbsoluteFill>; };
