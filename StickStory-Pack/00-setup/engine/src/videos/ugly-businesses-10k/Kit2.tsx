// Ugly Businesses - reusable kit for the business segments (Part 2+).
import React from "react";
import { AbsoluteFill, Easing, interpolate, random, spring } from "remotion";
import { measureText } from "@remotion/layout-utils";
import { clamp, Depth, prog, S, useSec } from "../../styles/stickstory/core";
import { HandText, Particles } from "../../styles/stickstory/fx";
import { RingBox } from "../../styles/stickstory/fx2";
import { Character, DANNY, DANNY_WORK, plate, Stage, useExpr2, usePose2, Expr } from "./Common";
import { Mountain, Poop, Scooper, Stink, TrashBin, Wallet } from "./Icons";
import { Bulb, CleanRig, GarbageTruck } from "./Icons2";

export const svgAbs: React.CSSProperties = { position: "absolute", left: 0, top: 0, overflow: "visible" };
export const useSpring = (t: number, cfg = { damping: 11, stiffness: 180, mass: 0.7 }) => { const { f, fr, fps } = useSec(); return f < fr(t) ? 0 : spring({ frame: f - fr(t), fps, config: cfg }); };
/** springy SVG pop-in (stays) */
export const PopIn: React.FC<{ x: number; y: number; t: number; sc?: number; out?: number; children: React.ReactNode; rot?: number }> = ({ x, y, t, sc = 1, out, children, rot = 0 }) => {
  const { s } = useSec(); const p = useSpring(t); if (p <= 0) return null; const o = out !== undefined ? 1 - prog(s, out, 0.25) : 1; if (o <= 0) return null;
  return <g transform={`translate(${x},${y}) rotate(${rot * (1 - p)}) scale(${sc * p * (0.7 + 0.3 * o)})`} opacity={o}>{children}</g>;
};
export const Caption: React.FC<{ x: number; y: number; t: number; t2?: number; text: string; size?: number; color?: string; align?: "left" | "center" | "right"; rot?: number }> = ({ x, y, t, t2 = 9999, text, size = 52, color = "#fff", align = "center", rot = 0 }) => {
  const { s } = useSec(); if (s < t || s > t2 + 0.25) return null; const o = Math.min(prog(s, t, 0.15), 1 - prog(s, t2, 0.25)); const p = prog(s, t, 0.25, Easing.out(Easing.back(2)));
  const tx = align === "center" ? "-50%" : align === "right" ? "-100%" : "0";
  return <div style={{ position: "absolute", left: x, top: y, transform: `translateX(${tx}) rotate(${rot}deg) scale(${0.8 + 0.2 * p})`, opacity: o, fontFamily: S.hand, fontWeight: 700, fontSize: size, color, whiteSpace: "nowrap", textShadow: "0 3px 10px #000, 0 0 2px #000" }}>{text}</div>;
};
export const Big: React.FC<{ y: number; t: number; t2?: number; children: React.ReactNode; size?: number; color?: string; stroke?: string }> = ({ y, t, t2 = 9999, children, size = 150, color = S.accent.gold, stroke = "#1a1000" }) => {
  const { s } = useSec(); if (s < t || s > t2 + 0.25) return null; const p = prog(s, t, 0.25, Easing.out(Easing.back(2.2))); const o = 1 - prog(s, t2, 0.25);
  return <div style={{ position: "absolute", left: 0, right: 0, top: y, textAlign: "center", fontFamily: S.bold, fontWeight: 900, fontSize: size, lineHeight: 1, color, WebkitTextStroke: `${size * 0.05}px ${stroke}`, paintOrder: "stroke fill", textShadow: `0 ${size * 0.05}px 0 ${stroke}, 0 0 40px ${color}55`, transform: `scale(${0.4 + 0.6 * p})`, opacity: o }}>{children}</div>;
};
export const money = (s: number, t: number, t2: number, a: number, b: number) => Math.round(interpolate(s, [t, t2], [a, b], { ...clamp, easing: Easing.out(Easing.cubic) })).toLocaleString("en-US");

// ---------------- NUMBER CARD ----------------
export const NumberCard: React.FC<{ n: number; title: string; t: number; c: string; bg: [string, string]; icon: React.ReactNode }> = ({ n, title, t, c, bg, icon }) => {
  const { s } = useSec(); const p = useSpring(t, { damping: 10, stiffness: 150, mass: 0.8 }); const ip = useSpring(t + 0.25, { damping: 9, stiffness: 160, mass: 0.7 }); const z = interpolate(s, [t - 0.3, t + 3.5], [1, 1.08]);
  return <Stage c1={bg[0]} c2={bg[1]}><AbsoluteFill style={{ transform: `scale(${z})` }}>
    <svg width={1920} height={1080} style={svgAbs}>
      <Particles w={1920} h={1080} n={50} color={`${c}66`} seed={`nc${n}`} rise={40} />
      <circle cx={960} cy={400} r={250 * ip} fill={c} opacity={0.12} />
      <g transform={`translate(960,400) scale(${1.45 * ip}) rotate(${(1 - ip) * -30})`}>{icon}</g>
      <g transform={`translate(700,230) scale(${p}) rotate(${(1 - p) * 200})`}><circle r={92} fill={c} stroke="#0b0b0f" strokeWidth={10} style={{ filter: `drop-shadow(0 0 30px ${c})` }} />
        <text y={44} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={130} fill="#0b0b0f">{n}</text></g>
    </svg>
    <HandText x={960} y={700} text={title} t={t + 0.35} wps={4} size={110} align="center" glow={`${c}aa`} />
  </AbsoluteFill></Stage>;
};

// ---------------- PRICE TAG ----------------
export const PriceTag: React.FC<{ x: number; y: number; t: number; main: string; sub?: string; subT?: number; c?: string; ringT?: number; w?: number; size?: number }> = ({ x, y, t, main, sub, subT, c = "#c92a2a", ringT, w = 700, size = 120 }) => {
  const { s } = useSec(); if (s < t) return null; const u = s - t; const drop = prog(s, t, 0.35, Easing.out(Easing.back(1.4)));
  const sw = 10 * Math.exp(-u * 2.2) * Math.sin(u * 8) + 1.5 * Math.sin(s * 1.3);
  const m = measureText({ text: main, fontFamily: "Montserrat", fontWeight: "900", fontSize: size }); const tx = -w / 2 + 70;
  return <g transform={`translate(${x},${y - (1 - drop) * 600}) rotate(${sw})`}>
    <line x1={0} y1={-500} x2={0} y2={-150} stroke="#d9d0bd" strokeWidth={5} />
    <path d={`M${-w / 2},-150 L${w / 2 - 80},-150 L${w / 2},0 L${w / 2 - 80},150 L${-w / 2},150Z`} fill="#fff6ea" stroke="#17110d" strokeWidth={10} strokeLinejoin="round" transform={`rotate(-90 0 0) translate(0,0)`} opacity={0} />
    <g transform="rotate(90) translate(0,0)" />
    <path d={`M${-w / 2},-140 L${w / 2 - 90},-140 L${w / 2},0 L${w / 2 - 90},140 L${-w / 2},140Z`} transform={`translate(0,0)`} fill="#fff6ea" stroke="#17110d" strokeWidth={10} strokeLinejoin="round" />
    <circle cx={w / 2 - 70} cy={0} r={18} fill="#17110d" />
    <text x={tx} y={sub ? 16 : 42} fontFamily="Montserrat" fontWeight={900} fontSize={size} fill={c}>{main}</text>
    {sub && s >= (subT ?? t) && <text x={tx + 4} y={96} fontFamily="Kalam" fontWeight={700} fontSize={50} fill="#3a2f22" opacity={prog(s, subT ?? t, 0.2)}>{sub}</text>}
    {ringT !== undefined && <RingBox x={tx - 4} y={(sub ? 16 : 42) - size * 0.74} w={m.width + 8} h={size * 0.76} t={ringT} pad={8} sw={7} color={S.accent.green} />}
  </g>;
};

// ---------------- PRO TIP ----------------
export const ProTip: React.FC<{ t: number; lines: { t: number; text: string; c?: string }[]; children?: React.ReactNode; c?: string }> = ({ t, lines, children, c = "#ffc23d" }) => {
  const { s } = useSec(); const p = prog(s, t, 0.4, Easing.out(Easing.back(1.4)));
  return <Stage c1="#3a2c08" c2="#070502"><AbsoluteFill style={{ transform: `scale(${interpolate(s, [t, t + 10], [1, 1.05])})` }}>
    <div style={{ position: "absolute", left: 140, top: 150, width: 1640, height: 780, borderRadius: 36, background: "rgba(16,13,6,0.9)", border: `6px solid ${c}`, boxShadow: `0 0 50px ${c}66`, transform: `scale(${0.7 + 0.3 * p})`, opacity: p }}>
      <div style={{ position: "absolute", left: 300, top: 40, fontFamily: S.bold, fontWeight: 900, fontSize: 96, color: c, letterSpacing: 4 }}>PRO TIP</div>
      {lines.map((l, i) => s >= l.t && <div key={i} style={{ position: "absolute", left: 300, top: 190 + i * 100, fontFamily: S.hand, fontWeight: 700, fontSize: 60, color: l.c ?? "#fff", opacity: prog(s, l.t, 0.2), transform: `translateY(${(1 - prog(s, l.t, 0.25)) * 20}px)`, whiteSpace: "nowrap" }}>{l.text}</div>)}
    </div>
    <svg width={1920} height={1080} style={svgAbs}><g transform={`translate(300,${300}) scale(${1.1 * p})`}><Bulb /></g>{children}</svg>
  </AbsoluteFill></Stage>;
};

// ---------------- SCORECARD (reusable) ----------------
const Row: React.FC<{ y: number; t: number; label: string; icon: React.ReactNode; fill: number; c: string; note?: string; noteT?: number }> = ({ y, t, label, icon, fill, c, note, noteT }) => {
  const { s } = useSec(); if (s < t) return null; const p = prog(s, t, 0.3, Easing.out(Easing.back(1.6)));
  return <g transform={`translate(0,${y}) scale(1,${p})`} opacity={p}>
    <rect x={220} y={-80} width={920} height={160} rx={20} fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.1)" strokeWidth={2} />
    <g transform="translate(320,0) scale(0.55)">{icon}</g>
    <text x={430} y={-14} fontFamily="Montserrat" fontWeight={900} fontSize={40} fill="#fff">{label}</text>
    {Array.from({ length: 5 }, (_, i) => { const on = prog(s, (noteT ?? t) + i * 0.1, 0.15) * (i < fill ? 1 : 0); return <g key={i}><circle cx={455 + i * 58} cy={40} r={20} fill="rgba(255,255,255,0.08)" stroke={c} strokeWidth={4} /><circle cx={455 + i * 58} cy={40} r={15 * on} fill={c} style={{ filter: `drop-shadow(0 0 8px ${c})` }} /></g>; })}
    {note && s >= (noteT ?? t) && <text x={760} y={52} fontFamily="Kalam" fontWeight={700} fontSize={40} fill={c} opacity={prog(s, noteT ?? t, 0.2)}>{note}</text>}
  </g>; };
export const Scorecard: React.FC<{ n: number; t0: number; rows: { t: number; noteT: number; fill: number; note: string }[]; expr: { t: number; e: Expr }[]; end?: number }> = ({ n, t0, rows, expr }) => {
  const { s } = useSec(); const ex = useExpr2(expr);
  const { pose, impact } = usePose2([{ t: 0, p: "idle" }, { t: t0 + 0.3, p: "presentL", stiff: 180 }, ...rows.map((r) => ({ t: r.t, p: "presentL", stiff: 220 }))]);
  const labels = ["COST TO START", "GROSS FACTOR", "HOW HARD IS $10K?"]; const icons = [<Wallet />, <g><Stink /><g transform="translate(0,60) scale(0.6)"><Poop flies={false} /></g></g>, <Mountain />]; const cols = [S.accent.green, "#c08a3e", S.accent.gold];
  return <Stage c1="#1c2340" c2="#04060c"><AbsoluteFill style={{ transform: `scale(${interpolate(s, [t0, t0 + 14], [1, 1.05])})` }}>
    <svg width={1920} height={1080} style={svgAbs}>
      <rect x={180} y={140} width={1000} height={800} rx={34} fill="rgba(12,16,28,0.92)" stroke={S.accent.cyan} strokeWidth={5} style={{ filter: "drop-shadow(0 0 24px rgba(71,215,255,0.45))" }} opacity={prog(s, t0, 0.35)} />
      {rows.map((r, i) => <Row key={i} y={400 + i * 190} t={r.t} noteT={r.noteT} label={labels[i]} icon={icons[i]} fill={r.fill} c={cols[i]} note={r.note} />)}
      <Character id={`sc${n}`} x={1560} y={820} R={125} L={DANNY_WORK} pose={pose} impact={impact} expr={ex} />
    </svg>
    <HandText x={230} y={180} text={`DANNY'S SCORECARD · #${n}`} t={t0 + 0.05} wps={6} size={62} color={S.accent.cyan} w={900} />
  </AbsoluteFill></Stage>;
};

// ---------------- TOWN MAP (top-down) ----------------
const STREETS = [270, 560, 850];
export const housePos = (i: number): [number, number] => { const row = Math.floor(i / 12), j = i % 12; const jj = row % 2 ? 11 - j : j; const st = STREETS[Math.floor(row / 2)]; return [135 + jj * 150, st + (row % 2 ? 95 : -95)]; };
export type HouseState = { lit?: number; red?: number; gone?: number; plus?: number; gold?: number };
const ROOFS = ["#c0392b", "#8a4b3a", "#4a5a6b", "#7a3b2e", "#5b4a3a", "#a0613a"];
export const TownMap: React.FC<{ state?: (i: number, s: number) => HouseState; route?: { idx: number[]; t: number; d: number; c?: string }; van?: boolean; children?: React.ReactNode; dim?: number }> = ({ state, route, van, children, dim = 0 }) => {
  const { s } = useSec();
  const pts = route ? route.idx.map((i) => { const [x, y] = housePos(i); const st = STREETS.reduce((a, b) => Math.abs(b - y) < Math.abs(a - y) ? b : a); return [x, st] as [number, number]; }) : [];
  const rp = route ? prog(s, route.t, route.d, Easing.inOut(Easing.quad)) : 0;
  const segL = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1])); const tot = segL.reduce((a, b) => a + b, 0) || 1;
  let vx = pts[0]?.[0] ?? 0, vy = pts[0]?.[1] ?? 0, acc = 0; const target = rp * tot;
  for (let i = 0; i < segL.length; i++) { if (acc + segL[i] >= target) { const u = (target - acc) / segL[i]; vx = pts[i][0] + (pts[i + 1][0] - pts[i][0]) * u; vy = pts[i][1] + (pts[i + 1][1] - pts[i][1]) * u; break; } acc += segL[i]; vx = pts[i + 1][0]; vy = pts[i + 1][1]; }
  return <AbsoluteFill style={{ background: "#3f7d3a" }}>
    <svg width={1920} height={1080} style={svgAbs}>
      <rect width={1920} height={1080} fill="#4c8f44" />
      {Array.from({ length: 60 }, (_, i) => <circle key={i} cx={random(`tt${i}`) * 1920} cy={random(`ty${i}`) * 1080} r={18 + random(`tr${i}`) * 16} fill="#2f6b34" opacity={0.7} />)}
      {STREETS.map((y) => <g key={y}><rect x={-20} y={y - 34} width={1960} height={68} fill="#55595f" stroke="#2a2d31" strokeWidth={4} /><line x1={0} y1={y} x2={1920} y2={y} stroke="#e6dfbf" strokeWidth={5} strokeDasharray="30 26" /></g>)}
      {[60, 1860].map((x) => <rect key={x} x={x - 30} y={230} width={60} height={660} fill="#55595f" stroke="#2a2d31" strokeWidth={4} />)}
      {Array.from({ length: 72 }, (_, i) => { const [x, y] = housePos(i); const st = state ? state(i, s) : {}; const g = st.gone ?? 0; if (g >= 1) return <rect key={i} x={x - 58} y={y - 50} width={116} height={100} rx={8} fill="#5aa04f" opacity={0.6} />;
        const lit = st.lit ?? 0, red = st.red ?? 0, gold = st.gold ?? 0; const glow = red > 0 ? "#ff3b30" : gold > 0 ? "#ffc23d" : "#76ff3a"; const lv = Math.max(lit, red, gold);
        return <g key={i} opacity={(1 - g) * (1 - dim * (lv > 0 ? 0 : 0.6))} transform={`translate(${x},${y}) scale(${1 + 0.08 * Math.sin(lv * Math.PI)})`}>
          <rect x={-58} y={-50} width={116} height={100} rx={8} fill="#6cb85c" stroke="#2f6b34" strokeWidth={3} />
          {lv > 0 && <rect x={-62} y={-54} width={124} height={108} rx={10} fill="none" stroke={glow} strokeWidth={6} opacity={lv} style={{ filter: `drop-shadow(0 0 12px ${glow})` }} />}
          <rect x={-34} y={-34} width={68} height={50} fill={ROOFS[i % 6]} stroke="#17110d" strokeWidth={4} /><line x1={-34} y1={-9} x2={34} y2={-9} stroke="#17110d" strokeWidth={3} opacity={0.6} />
          {(st.plus ?? 0) > 0 && <text x={0} y={-60 - 30 * (st.plus ?? 0)} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={30} fill="#76ff3a" stroke="#0b2a0b" strokeWidth={5} paintOrder="stroke" opacity={1 - (st.plus ?? 0) * 0.6}>+$</text>}
        </g>; })}
      {route && pts.length > 1 && <polyline points={pts.map((p) => p.join(",")).join(" ")} fill="none" stroke={route.c ?? "#ffc23d"} strokeWidth={10} strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - rp} style={{ filter: `drop-shadow(0 0 10px ${route.c ?? "#ffc23d"})` }} />}
      {van && route && rp > 0 && <g transform={`translate(${vx},${vy})`}><rect x={-30} y={-18} width={60} height={36} rx={8} fill="#e9e2cf" stroke="#17110d" strokeWidth={4} /><rect x={14} y={-14} width={12} height={28} fill="#9fc6e0" /></g>}
      {children}
    </svg>
  </AbsoluteFill>;
};

// ---------------- YARD (day) with Danny walking / scooping ----------------
export const YardDay: React.FC<{ dx: (s: number) => number; pose: { t: number; p: string; stiff?: number }[]; expr: { t: number; e: Expr }[]; poops: { x: number; y: number; gone?: number }[]; gateClose?: number; prop?: (s: number) => React.ReactNode; walk?: (s: number) => number }> = ({ dx, pose, expr, poops, gateClose, prop, walk }) => {
  const { s } = useSec(); const pp = usePose2(pose); const ex = useExpr2(expr); const w = walk ? walk(s) : 0; const bob = w * Math.abs(Math.sin(s * 9)) * -10;
  const gate = gateClose !== undefined ? interpolate(s, [gateClose, gateClose + 0.3], [0.15, 1], { ...clamp, easing: Easing.out(Easing.back(2)) }) : 1;
  return <>
    <Depth d={2.6}>{plate("YardFarDay")}</Depth>
    {plate("YardMidDay")}
    <svg width={1920} height={1080} style={svgAbs}>
      <g transform={`translate(330,640) scale(${gate},1)`}><rect x={0} y={-250} width={180} height={250} fill="#9a6e45" stroke={S.ink} strokeWidth={5} />{[0, 1, 2, 3].map((i) => <line key={i} x1={i * 45} y1={-250} x2={i * 45} y2={0} stroke="#6e4a2a" strokeWidth={4} />)}<path d="M0,-220 L180,-40" stroke="#6e4a2a" strokeWidth={10} /><circle cx={160} cy={-130} r={8} fill="#2a2d33" /></g>
      {poops.map((p, i) => { const g = p.gone !== undefined ? prog(s, p.gone, 0.2) : 0; return g < 1 ? <g key={i} transform={`translate(${p.x},${p.y}) scale(${0.22 * (1 - g)})`}><Poop flies={false} /></g> : null; })}
      <Character id="ydd" x={dx(s)} y={600 + bob} R={92} L={DANNY_WORK} pose={pp.pose} impact={pp.impact} expr={ex} prop={prop ? prop(s) : <g transform="translate(-4,-6)"><Scooper /></g>} />
    </svg>
    <Depth d={0.75}>{plate("YardFgDay")}</Depth>
  </>;
};

// ---------------- STREET with bins / truck / rig / driveway ----------------
export const Street: React.FC<{ dawn?: boolean; bins?: { x: number; clean?: number; lid?: number; gone?: number; sc?: number }[]; truck?: [number, number, number, number]; rig?: (s: number) => number | null; rigSpray?: boolean;
  danny?: { x: number; y: number; R: number; pose: { t: number; p: string; stiff?: number }[]; expr: { t: number; e: Expr }[]; prop?: React.ReactNode; clipY?: number }; grime?: [number, number]; fgMachine?: number; children?: React.ReactNode }> = ({ dawn, bins = [], truck, rig, rigSpray, danny, grime, fgMachine, children }) => {
  const { s } = useSec(); const dp = usePose2(danny?.pose ?? [{ t: 0, p: "idle" }]); const de = useExpr2(danny?.expr ?? [{ t: 0, e: "neutral" }]);
  const tx = truck ? interpolate(s, [truck[2], truck[3]], [truck[0], truck[1]], clamp) : null; const rx = rig ? rig(s) : null;
  const gp = grime ? interpolate(s, [grime[0], grime[1]], [0, 1], clamp) : 0;
  return <>
    <Depth d={2.4}>{plate(dawn ? "StreetFarDawn" : "StreetFarDay")}</Depth>
    {plate("StreetMid")}
    <svg width={1920} height={1080} style={svgAbs}>
      {grime && <g><defs><clipPath id="drv"><path d="M1140,630 L1500,630 L1520,760 L1100,760Z" /></clipPath><linearGradient id="grm" x1="0" x2="1"><stop offset="0" stopColor="#3a3328" /><stop offset="1" stopColor="#4a4236" /></linearGradient></defs>
        <g clipPath="url(#drv)"><rect x={1100 + gp * 430} y={620} width={460} height={150} fill="url(#grm)" opacity={0.92} />
          {Array.from({ length: 14 }, (_, i) => <ellipse key={i} cx={1120 + random(`gm${i}`) * 400} cy={640 + random(`gn${i}`) * 110} rx={30} ry={12} fill="#2a241c" opacity={1120 + random(`gm${i}`) * 400 > 1100 + gp * 430 ? 0.6 : 0} />)}
          {gp > 0 && gp < 1 && <rect x={1100 + gp * 430 - 14} y={620} width={14} height={150} fill="#fff" opacity={0.5} />}</g></g>}
      {danny && <Character id="std" x={danny.x} y={danny.y} R={danny.R} L={DANNY_WORK} pose={dp.pose} impact={dp.impact} expr={de} clipY={danny.clipY} prop={danny.prop} />}
      {bins.map((b, i) => { const lid = b.lid !== undefined ? prog(s, b.lid, 0.3, Easing.out(Easing.back(2))) : 0; const cl = b.clean !== undefined && s >= b.clean; const g = b.gone !== undefined ? prog(s, b.gone, 0.3) : 0;
        return <g key={i} transform={`translate(${b.x},${(b.sc ?? 0.6) > 0.6 ? 724 : 740}) scale(${b.sc ?? 0.6})`} opacity={1 - g}><TrashBin clean={cl} />{lid > 0 && <rect x={-74} y={-72} width={148} height={26} rx={6} fill="#4f8a4a" stroke={S.ink} strokeWidth={6} transform={`rotate(${-70 * lid} -74 -46)`} />}</g>; })}
      {rx !== null && <g transform={`translate(${rx},905) scale(1.3)`}><CleanRig spray={rigSpray} /></g>}
      {tx !== null && <g transform={`translate(${tx},895) scale(1.25)`}><GarbageTruck /></g>}
      {fgMachine !== undefined && <g transform={`translate(${fgMachine},790)`}><rect x={-120} y={-110} width={240} height={140} rx={16} fill="#f2c230" stroke={S.ink} strokeWidth={6} /><rect x={-100} y={-90} width={90} height={60} rx={8} fill="#2a2d33" /><circle cx={50} cy={-60} r={30} fill="#3a3d45" stroke={S.ink} strokeWidth={5} />{[-80, 80].map((x) => <circle key={x} cx={x} cy={36} r={24} fill="#222" stroke={S.ink} strokeWidth={5} />)}</g>}
      {children}
    </svg>
  </>;
};
export { Character, DANNY, DANNY_WORK, Stage, usePose2, useExpr2 };
