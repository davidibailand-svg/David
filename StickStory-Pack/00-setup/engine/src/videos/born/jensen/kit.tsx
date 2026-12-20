// VINTAGE COMIC v1 kit — shared primitives, characters, sets and props for "born as" biographies.
// Look rules: FORMATO_COMIC_VINTAGE.md. Reference: ../BornTest.tsx
import React from "react";
import { AbsoluteFill, interpolate, staticFile, Easing } from "remotion";
import WORDS from "./words.json";

export const FPS = 30;
export const INK = "#1d1712", CREAM = "#efe6cf", SEPIA = "#6b5a44", RED = "#a8322a", WARM = "#f2c56a", CYAN = "#8fe8ff", SKIN = "#f2c9a0", GREEN = "#6f9a3a";
export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const eio = Easing.inOut(Easing.cubic), eout = Easing.out(Easing.cubic);
export const pr = (s: number, a: number, d = 0.4, e = eout) => interpolate(s, [a, a + d], [0, 1], { ...clamp, easing: e });
export const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
export const TYPE = "SpecialElite, 'Courier New', monospace", HEAD = "LuckiestGuy, Impact, sans-serif", HANDF = "PatrickHand, 'Comic Sans MS', cursive";
export const tr = (t: string): string => { const f = (globalThis as any).__JTR; return f ? f(t) : t; };
export const lerp = (s: number, a: number, b: number, v0: number, v1: number, e = eio) => interpolate(s, [a, b], [v0, v1], { ...clamp, easing: e });

// ---------- word cues ----------
const W = WORDS as [string, number, number][];
const norm = (x: string) => x.toLowerCase().replace(/[^a-z0-9'$-]/g, "");
/** start time (s) of the first occurrence of `phrase` at/after `after` */
export const cue = (phrase: string, after = 0): number => {
  const p = phrase.split(/\s+/).map(norm);
  for (let i = 0; i < W.length - p.length + 1; i++) {
    if (W[i][1] < after - 0.01) continue;
    let ok = true; for (let k = 0; k < p.length; k++) if (W[i + k][0] !== p[k]) { ok = false; break; }
    if (ok) return W[i][1];
  }
  throw new Error(`cue not found: "${phrase}" after ${after}`);
};
export const cueEnd = (phrase: string, after = 0): number => { const st = cue(phrase, after); const p = phrase.split(/\s+/).length; const i = W.findIndex((w) => Math.abs(w[1] - st) < 1e-6); return W[i + p - 1][2]; };

export const Fonts = () => <style>{`
@font-face{font-family:SpecialElite;src:url(${staticFile("fonts/SpecialElite.woff2")}) format('woff2');}
@font-face{font-family:LuckiestGuy;src:url(${staticFile("fonts/LuckiestGuy.woff2")}) format('woff2');}
@font-face{font-family:PatrickHand;src:url(${staticFile("fonts/PatrickHand.woff2")}) format('woff2');}`}</style>;

export const L: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{children}</svg>;
/** camera keys [time, x, y, zoom] in the 1920x1080 world */
export const Cam: React.FC<{ s: number; k: [number, number, number, number][]; children: React.ReactNode }> = ({ s, k, children }) => {
  const ts = k.map((q) => q[0]); const at = (i: number) => k.length === 1 ? k[0][i] : interpolate(s, ts, k.map((q) => q[i]), { ...clamp, easing: eio });
  const x = at(1), y = at(2), z = at(3);
  return <AbsoluteFill style={{ transform: `translate(${960 - x * z}px,${540 - y * z}px) scale(${z})`, transformOrigin: "0 0" }}>{children}</AbsoluteFill>; };
/** simple push between two times */
export const push = (a: number, b: number, from: [number, number, number], to: [number, number, number]): [number, number, number, number][] => [[a, ...from], [b, ...to]];

// ---------- film look ----------
export const Film: React.FC<{ f: number }> = ({ f }) => <>
  <AbsoluteFill style={{ background: "radial-gradient(ellipse 75% 70% at 50% 50%, rgba(0,0,0,0) 55%, rgba(20,10,0,0.55) 100%)" }} />
  <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, mixBlendMode: "multiply", opacity: 0.35 }}>
    <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={f % 6} /><feColorMatrix values="0 0 0 0 0.55  0 0 0 0 0.45  0 0 0 0 0.35  0 0 0 0.9 0" /></filter>
    <rect width={1920} height={1080} filter="url(#grain)" /></svg>

  <AbsoluteFill style={{ background: "#c9a46a", mixBlendMode: "soft-light", opacity: 0.22 }} /></>;
export const Rain: React.FC<{ s: number; n?: number; o?: number }> = ({ s, n = 90, o = 0.45 }) => <g stroke="#bcd0e0" strokeWidth={2} opacity={o}>
  {Array.from({ length: n }, (_, i) => { const x = rnd(i) * 2100, sp = 900 + rnd(i + 3) * 500; const y = ((rnd(i + 7) * 1200 + s * sp) % 1200) - 100; return <line key={i} x1={x} y1={y} x2={x - 14} y2={y + 40} />; })}</g>;
export const Dust: React.FC<{ s: number; n?: number }> = ({ s, n = 26 }) => <g fill="#ffe9b8">{Array.from({ length: n }, (_, i) => <circle key={i} cx={(rnd(i) * 1920 + s * (8 + rnd(i + 2) * 14)) % 1920} cy={(rnd(i + 5) * 1080 + Math.sin(s * 0.7 + i) * 20)} r={1.5 + rnd(i + 9) * 2} opacity={0.18 + 0.15 * Math.sin(s * 1.3 + i)} />)}</g>;

// ---------- UI ----------
export const Callout: React.FC<{ s: number; t: number; x: number; y: number; title: string; sub?: string; from?: "l" | "r"; size?: number }> = ({ s, t, x, y, title: title0, sub: sub0, from = "l", size = 36 }) => { const k = pr(s, t, 0.45); if (k <= 0) return null; const title = tr(title0), sub = sub0 === undefined ? undefined : tr(sub0);
  const w = Math.max(title.length * size * 0.66, (sub ?? "").length * 13.5) + 56; const h = sub ? size + 60 : size + 28;
  return <g transform={`translate(${x + (1 - k) * (from === "l" ? -60 : 60)},${y})`} opacity={k}>
    <rect x={4} y={6} width={w} height={h} rx={10} fill="#000" opacity={0.35} />
    <rect width={w} height={h} rx={10} fill={CREAM} stroke={INK} strokeWidth={3} />
    <text x={26} y={size + 6} fontFamily={TYPE} fontSize={size} fill={INK}>{title}</text>
    {sub && <text x={26} y={size + 44} fontFamily={TYPE} fontSize={24} fill={SEPIA}>{sub}</text>}</g>; };
export const Age: React.FC<{ s: number; t: number; n: number | string }> = ({ s, t, n }) => { const k = interpolate(s, [t, t + 0.12, t + 0.26], [0, 1.15, 1], clamp); if (k <= 0) return null;
  return <g transform={`translate(1700,150) scale(${k}) rotate(-4)`}><text textAnchor="middle" fontFamily={HEAD} fontSize={110} fill="#fff" stroke={INK} strokeWidth={16} paintOrder="stroke" strokeLinejoin="round">{tr(`AGE ${n}`)}</text></g>; };
export const Sticky: React.FC<{ s: number; t: number; x: number; y: number; lines: string[]; w?: number }> = ({ s, t, x, y, lines: lines0, w: w0 = 380 }) => { const k = interpolate(s, [t, t + 0.14, t + 0.3], [0, 1.08, 1], clamp); if (k <= 0) return null; const lines = lines0.map(tr); const w = Math.max(w0, ...lines.map((l) => l.length * 17 + 50));
  const h = 40 + lines.length * 46;
  return <g transform={`translate(${x},${y}) rotate(3) scale(${k})`}><rect x={6} y={8} width={w} height={h} fill="#000" opacity={0.3} /><rect width={w} height={h} fill="#f3d86a" stroke={INK} strokeWidth={3} />
    <rect x={w / 2 - 50} y={-14} width={100} height={30} fill="#d9cfb8" opacity={0.85} transform={`rotate(-4 ${w / 2} 0)`} />
    {lines.map((l, i) => <text key={i} x={22} y={56 + i * 46} fontFamily={HANDF} fontSize={i === 0 ? 34 : 31} fill={i === 0 ? "#8a2a1a" : INK}>{l}</text>)}</g>; };
export const Stamp: React.FC<{ s: number; t: number; x: number; y: number; text: string; color?: string; rot?: number; size?: number }> = ({ s, t, x, y, text: text0, color = RED, rot = -10, size = 90 }) => { const text = tr(text0);
  const k = interpolate(s, [t, t + 0.1, t + 0.22], [2.2, 0.92, 1], clamp); const o = pr(s, t, 0.08); if (o <= 0) return null; const w = text.length * size * 0.62 + 60;
  return <g transform={`translate(${x},${y}) rotate(${rot}) scale(${k})`} opacity={o * 0.92}><rect x={-w / 2} y={-size * 0.75} width={w} height={size * 1.3} rx={12} fill="none" stroke={color} strokeWidth={9} />
    <text textAnchor="middle" y={size * 0.33} fontFamily={HEAD} fontSize={size} fill={color} letterSpacing={4}>{text}</text></g>; };
export const Big: React.FC<{ s: number; t: number; x: number; y: number; text: string; size?: number; color?: string; rot?: number }> = ({ s, t, x, y, text: text0, size: size0 = 120, color = "#fff", rot = -3 }) => { const text = tr(text0); const size = Math.min(size0, 1800 / Math.max(1, text.length * 0.62));
  const k = interpolate(s, [t, t + 0.14, t + 0.3], [0, 1.12, 1], clamp); if (k <= 0) return null;
  return <g transform={`translate(${x},${y}) scale(${k}) rotate(${rot})`}><text textAnchor="middle" fontFamily={HEAD} fontSize={size} fill={color} stroke={INK} strokeWidth={size / 7} paintOrder="stroke" strokeLinejoin="round">{text}</text></g>; };
export const Caption: React.FC<{ s: number; t: number; text: string; y?: number; size?: number }> = ({ s, t, text: text0, y = 990, size: size0 = 46 }) => { const o = pr(s, t, 0.3); if (o <= 0) return null; const text = tr(text0); const size = Math.min(size0, 1820 / Math.max(1, text.length * 0.6));
  return <text x={960} y={y} textAnchor="middle" fontFamily={TYPE} fontSize={size} fill={CREAM} stroke="#0d0a08" strokeWidth={8} paintOrder="stroke" opacity={o}>{text}</text>; };
export const Bubble: React.FC<{ s: number; t: number; x: number; y: number; text: string; tail?: "l" | "r" | "d"; size?: number; think?: boolean }> = ({ s, t, x, y, text: text0, tail = "d", size = 40, think }) => { const text = tr(text0); const k = interpolate(s, [t, t + 0.12, t + 0.24], [0, 1.08, 1], clamp); if (k <= 0) return null;
  const lines = text.split("\n"); const w = Math.max(...lines.map((l) => l.length)) * size * 0.56 + 70, h = lines.length * size * 1.2 + 40;
  return <g transform={`translate(${x},${y}) scale(${k})`}>
    {!think && <path d={tail === "d" ? `M${-20},${h / 2 - 6} L${-40},${h / 2 + 50} L${20},${h / 2 - 6}Z` : tail === "l" ? `M${-w / 2 + 10},-10 L${-w / 2 - 50},30 L${-w / 2 + 10},20Z` : `M${w / 2 - 10},-10 L${w / 2 + 50},30 L${w / 2 - 10},20Z`} fill="#fffaf0" stroke={INK} strokeWidth={4} />}
    {think && <><circle cx={-50} cy={h / 2 + 24} r={14} fill="#fffaf0" stroke={INK} strokeWidth={4} /><circle cx={-74} cy={h / 2 + 56} r={8} fill="#fffaf0" stroke={INK} strokeWidth={4} /></>}
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={think ? h / 2 : 26} fill="#fffaf0" stroke={INK} strokeWidth={4} />
    {!think && <rect x={-30} y={h / 2 - 10} width={50} height={10} fill="#fffaf0" />}
    {lines.map((l, i) => <text key={i} textAnchor="middle" y={-h / 2 + 20 + size * 0.95 + i * size * 1.2} fontFamily={HANDF} fontSize={size} fill={INK}>{l}</text>)}</g>; };
/** chapter card overlay: black fade, small "CHAPTER X" + big title (t = start) */
export const ChapterCard: React.FC<{ s: number; t: number; num: string; title: string; dur?: number }> = ({ s, t, num: num0, title: title0, dur = 2.0 }) => { const num = tr(num0), title = tr(title0);
  if (s < t || s > t + dur) return null; const o = interpolate(s, [t, t + 0.25, t + dur - 0.35, t + dur], [0, 1, 1, 0], clamp);
  return <AbsoluteFill style={{ background: "#0d0a08", opacity: o }}><L>
    <line x1={760} y1={470} x2={1160} y2={470} stroke="#6b5a44" strokeWidth={2} />
    <text x={960} y={450} textAnchor="middle" fontFamily={TYPE} fontSize={40} fill="#b8a888" letterSpacing={6}>{num}</text>
    <text x={960} y={560} textAnchor="middle" fontFamily={TYPE} fontSize={78} fill={CREAM}>{title}</text>
    <line x1={760} y1={600} x2={1160} y2={600} stroke="#6b5a44" strokeWidth={2} /></L></AbsoluteFill>; };
/** animated number counter text */
export const Counter: React.FC<{ s: number; a: number; b: number; from: number; to: number; x: number; y: number; fmt: (v: number) => string; size?: number; color?: string }> = ({ s, a, b, from, to, x, y, fmt, size = 120, color = "#fff" }) => {
  if (s < a) return null; const v = lerp(s, a, b, from, to, eout);
  return <text x={x} y={y} textAnchor="middle" fontFamily={HEAD} fontSize={size} fill={color} stroke={INK} strokeWidth={size / 7} paintOrder="stroke" strokeLinejoin="round">{tr(fmt(v))}</text>; };

// ---------- characters ----------
export type Pose = "idle" | "wave" | "point" | "hold" | "scrub" | "lift" | "think" | "cheer" | "hands" | "shrug" | "write" | "carry" | "present" | "hug";
export type Mood = "happy" | "neutral" | "shock" | "sad" | "smile" | "focus" | "worry" | "laugh";
export type AgeK = "baby" | "kid" | "teen" | "adult";
export interface PersonP { s: number; x: number; y: number; sc?: number; age?: AgeK; hair?: "black" | "gray" | "brown" | "bun" | "long" | "bald" | "silver"; skin?: string; top?: string; pants?: string; jacket?: boolean; glasses?: boolean; mood?: Mood; pose?: Pose; flip?: boolean; look?: number; tie?: string; apron?: boolean; cap?: string; mustache?: boolean; ph?: number; walk?: boolean; ghost?: boolean; item?: React.ReactNode; itemRot?: number }
const ARMS: Record<Pose, [number, number, number, number]> = { // [L upper, L fore, R upper, R fore] degrees from straight down (positive = outward)
  idle: [12, 4, 12, 4], wave: [12, 4, 150, 30], point: [12, 4, 95, 0], hold: [40, -70, 40, -70], scrub: [55, -40, 55, -40], lift: [150, 20, 150, 20],
  think: [12, 4, 40, -140], cheer: [150, 10, 150, 10], hands: [60, -40, 60, -40], shrug: [70, -100, 70, -100], write: [12, 4, 45, -80], carry: [25, -85, 25, -85], present: [12, 4, 70, -20], hug: [80, -90, 80, -90] };
export const Person: React.FC<PersonP> = (p) => {
  const { s, x, y, sc: sc0 = 1, item, itemRot = 0, age = "adult", hair = "black", skin = SKIN, top = "#5a6a7a", pants = "#3a3a44", jacket, glasses, mood = "neutral", pose = "idle", flip, look = 0, tie, apron, cap, mustache, ph = 0, walk, ghost } = p;
  const sc = sc0 * 1.22; const kid = age === "kid" || age === "baby", teen = age === "teen";
  const hr = kid ? 66 : teen ? 60 : 56; // head radius
  const bodyH = kid ? 92 : teen ? 140 : 160, bodyW = kid ? 70 : teen ? 76 : 90, legH = kid ? 60 : teen ? 100 : 110;
  const br = Math.sin(s * 2.1 + ph) * 2; const blink = ((s + ph) % 3.4) > 3.27 || ((s + ph * 2) % 5.1) > 5.0;
  const st = ghost ? CYAN : INK; const fillOr = (c: string) => ghost ? "rgba(120,220,255,0.15)" : c; const dash = ghost ? "12 7" : undefined;
  const wob = (pose === "scrub" ? Math.sin(s * 14) * 18 : pose === "wave" ? Math.sin(s * 9) * 18 : pose === "write" ? Math.sin(s * 16) * 6 : pose === "lift" ? Math.sin(s * 3) * 22 - 10 : 0);
  const [lu, lf, ru, rf] = ARMS[pose];
  const upper = kid ? 46 : teen ? 62 : 66, fore = kid ? 42 : teen ? 56 : 60, aw = kid ? 20 : 24;
  const sleeve = jacket ? "#1f1c1d" : top; const hand = { current: [0, 0] as [number, number] };
  const arm = (side: -1 | 1, u: number, f: number) => { const ua = (u + (pose === "scrub" || pose === "lift" ? wob * (side === 1 ? 1 : -1) * 0.5 : side === 1 && (pose === "wave" || pose === "write") ? wob : 0)) * Math.PI / 180;
    const sx = side * bodyW * 0.48, sy = -bodyH + 18; const ex = sx + side * Math.sin(ua) * upper, ey = sy + Math.cos(ua) * upper;
    const fa = ua + f * Math.PI / 180 * 1; const hx = ex + side * Math.sin(fa) * fore, hy = ey + Math.cos(fa) * fore;
    if (side === 1) hand.current = [hx, hy];
    return <g><path d={`M${sx},${sy} L${ex},${ey} L${hx},${hy}`} stroke={st} strokeWidth={aw + 7} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={dash} />
      {!ghost && <path d={`M${sx},${sy} L${ex},${ey} L${hx},${hy}`} stroke={sleeve} strokeWidth={aw} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
      <circle cx={hx} cy={hy} r={aw * 0.62} fill={fillOr(skin)} stroke={st} strokeWidth={4} /></g>; };
  const step = walk ? Math.sin(s * 8 + ph) * 14 : 0; const lift = legH * 0.55;
  const hairC = hair === "gray" ? "#8a8a90" : hair === "silver" ? "#c8c8cc" : hair === "brown" ? "#5a3a24" : "#1d1712";
  const eyeY = -bodyH - hr * 0.95, cy = -bodyH - hr * 0.9;
  return <g transform={`translate(${x},${y + br * 0.3}) scale(${flip ? -sc : sc},${sc})`} opacity={ghost ? 0.9 : 1}>
    <ellipse cx={0} cy={6} rx={bodyW * 0.9} ry={12} fill="#000" opacity={ghost ? 0 : 0.22} />
    {/* legs */}
    {[-1, 1].map((sd) => <g key={sd} transform={`translate(${sd * bodyW * 0.24},${-legH}) rotate(${sd * step})`}>
      <rect x={-13} y={0} width={26} height={legH} rx={11} fill={fillOr(pants)} stroke={st} strokeWidth={4} strokeDasharray={dash} />
      <ellipse cx={sd * 6} cy={legH - 2} rx={20} ry={11} fill={fillOr("#2a2220")} stroke={st} strokeWidth={4} /></g>)}
    <g transform={`translate(0,${-lift})`}>
    {/* back arm */}
    {arm(-1, lu, -lf)}
    {/* body */}
    <path d={`M${-bodyW / 2},${-legH + 6} Q${-bodyW / 2 - 6},${-legH - bodyH * 0.6} ${-bodyW * 0.38},${-legH - bodyH + 10} Q0,${-legH - bodyH - 6} ${bodyW * 0.38},${-legH - bodyH + 10} Q${bodyW / 2 + 6},${-legH - bodyH * 0.6} ${bodyW / 2},${-legH + 6}Z`} transform={`translate(0,${legH})`} fill={fillOr(jacket ? "#1f1c1d" : top)} stroke={st} strokeWidth={4} strokeDasharray={dash} />
    {jacket && !ghost && <><path d={`M-14,${-bodyH + 6} L0,${-bodyH + 70} L14,${-bodyH + 6}Z`} fill="#2a2a2a" /><path d={`M-26,${-bodyH + 4} L-6,${-bodyH + 60} L-30,${-30} M26,${-bodyH + 4} L6,${-bodyH + 60} L30,${-30}`} stroke="#3e3a3b" strokeWidth={5} fill="none" /><path d={`M${bodyW * 0.2},${-bodyH + 10} Q${bodyW * 0.55},${-bodyH * 0.5} ${bodyW * 0.42},0 L${bodyW * 0.5},0 Q${bodyW * 0.6},${-bodyH * 0.5} ${bodyW * 0.3},${-bodyH + 6}Z`} fill="#000" opacity={0.25} /></>}
    {tie && !ghost && <path d={`M-7,${-bodyH + 8} L7,${-bodyH + 8} L10,${-bodyH + 70} L0,${-bodyH + 84} L-10,${-bodyH + 70}Z`} fill={tie} stroke={INK} strokeWidth={3} />}
    {apron && !ghost && <path d={`M${-bodyW * 0.36},${-bodyH * 0.62} L${bodyW * 0.36},${-bodyH * 0.62} L${bodyW * 0.42},${-6} L${-bodyW * 0.42},${-6}Z`} fill="#f4efe2" stroke={INK} strokeWidth={3} />}
    {!jacket && !ghost && <path d={`M${bodyW * 0.18},${-bodyH + 6} Q${bodyW * 0.56},${-bodyH * 0.5} ${bodyW * 0.44},${-4} L${bodyW * 0.5},${-4} Q${bodyW * 0.6},${-bodyH * 0.5} ${bodyW * 0.3},${-bodyH + 6}Z`} fill="#000" opacity={0.18} />}
    {/* front arm */}
    {arm(1, ru, rf)}
    {/* head */}
    <g transform={`translate(0,${cy}) rotate(${look * 4})`}>
      <ellipse cx={-hr * 0.98} cy={6} rx={hr * 0.18} ry={hr * 0.24} fill={fillOr(skin)} stroke={st} strokeWidth={4} /><ellipse cx={hr * 0.98} cy={6} rx={hr * 0.18} ry={hr * 0.24} fill={fillOr(skin)} stroke={st} strokeWidth={4} />
      <ellipse cx={0} cy={0} rx={hr} ry={hr * 0.94} fill={fillOr(skin)} stroke={st} strokeWidth={4} strokeDasharray={dash} />
      {!ghost && <path d={`M${hr * 0.35},${-hr * 0.9} Q${hr * 1.02},${-hr * 0.5} ${hr * 0.98},0 Q${hr * 0.96},${hr * 0.6} ${hr * 0.4},${hr * 0.9} Q${hr * 0.85},${hr * 0.1} ${hr * 0.35},${-hr * 0.9}Z`} fill="#000" opacity={0.13} />}
      {/* hair */}
      {hair !== "bald" && <path d={hair === "long" || hair === "bun" ? `M${-hr * 1.04},${hr * 0.5} Q${-hr * 1.15},${-hr * 1.1} 0,${-hr * 1.08} Q${hr * 1.15},${-hr * 1.1} ${hr * 1.04},${hr * 0.5} Q${hr * 0.9},${-hr * 0.4} ${hr * 0.2},${-hr * 0.62} Q${-hr * 0.6},${-hr * 0.5} ${-hr * 0.85},${-hr * 0.1} Q${-hr * 0.95},${hr * 0.2} ${-hr * 1.04},${hr * 0.5}Z`
        : kid ? `M${-hr * 0.95},${-hr * 0.2} Q${-hr},${-hr * 1.12} ${hr * 0.05},${-hr * 1.04} Q${hr},${-hr * 1.02} ${hr * 0.96},${-hr * 0.22} Q${hr * 0.6},${-hr * 0.7} ${hr * 0.05},${-hr * 0.6} Q${-hr * 0.2},${-hr * 0.45} ${-hr * 0.5},${-hr * 0.64} Q${-hr * 0.8},${-hr * 0.5} ${-hr * 0.95},${-hr * 0.2}Z`
        : `M${-hr * 0.97},${-hr * 0.12} Q${-hr * 1.02},${-hr * 1.1} ${hr * 0.05},${-hr * 1.06} Q${hr * 1.02},${-hr * 1.04} ${hr * 0.97},${-hr * 0.16} Q${hr * 0.78},${-hr * 0.66} ${hr * 0.1},${-hr * 0.7} Q${-hr * 0.6},${-hr * 0.74} ${-hr * 0.97},${-hr * 0.12}Z`} fill={ghost ? "none" : hairC} stroke={st} strokeWidth={4} strokeDasharray={dash} />}
      {hair === "bun" && <circle cx={hr * 0.1} cy={-hr * 1.12} r={hr * 0.3} fill={ghost ? "none" : hairC} stroke={st} strokeWidth={4} />}
      {(hair === "gray" || hair === "silver") && !ghost && <path d={`M${-hr * 0.7},${-hr * 0.82} Q${-hr * 0.1},${-hr * 1.02} ${hr * 0.6},${-hr * 0.86}`} stroke="#e8e8ea" strokeWidth={5} fill="none" opacity={0.7} />}
      {cap && <><path d={`M${-hr * 0.95},${-hr * 0.35} Q${-hr},${-hr * 1.15} 0,${-hr * 1.1} Q${hr},${-hr * 1.15} ${hr * 0.95},${-hr * 0.35}Z`} fill={cap} stroke={INK} strokeWidth={4} /><path d={`M${hr * 0.3},${-hr * 0.4} L${hr * 1.5},${-hr * 0.3} L${hr * 1.4},${-hr * 0.5} L${hr * 0.5},${-hr * 0.55}Z`} fill={cap} stroke={INK} strokeWidth={4} /></>}
      {/* eyes */}
      {blink || mood === "laugh" ? [-1, 1].map((sd) => <path key={sd} d={`M${sd * hr * 0.36 - hr * 0.18},${eyeY - cy + 4} q${hr * 0.18},${mood === "laugh" ? -10 : 8} ${hr * 0.36},0`} stroke={st} strokeWidth={5} fill="none" strokeLinecap="round" />)
        : [-1, 1].map((sd) => { const er = (mood === "shock" ? 0.2 : 0.15) * hr; return <g key={sd}><ellipse cx={sd * hr * 0.36 + look * 5} cy={eyeY - cy} rx={er} ry={er * 1.18} fill={ghost ? "none" : INK} stroke={st} strokeWidth={ghost ? 3 : 0} />{!ghost && <circle cx={sd * hr * 0.36 + look * 5 - er * 0.35} cy={eyeY - cy - er * 0.45} r={er * 0.36} fill="#fff" />}</g>; })}
      {glasses && [-1, 1].map((sd) => <circle key={sd} cx={sd * hr * 0.36} cy={eyeY - cy} r={hr * 0.25} fill="none" stroke={st} strokeWidth={4} />)}
      {glasses && <line x1={-hr * 0.11} y1={eyeY - cy} x2={hr * 0.11} y2={eyeY - cy} stroke={st} strokeWidth={4} />}
      {/* brows */}
      {(mood === "worry" || mood === "sad") && <path d={`M${-hr * 0.55},${eyeY - cy - hr * 0.3} l${hr * 0.3},${-hr * 0.1} M${hr * 0.55},${eyeY - cy - hr * 0.3} l${-hr * 0.3},${-hr * 0.1}`} stroke={st} strokeWidth={5} strokeLinecap="round" />}
      {(mood === "focus" || mood === "shock") && <path d={`M${-hr * 0.55},${eyeY - cy - hr * 0.36} l${hr * 0.32},${mood === "focus" ? hr * 0.1 : -hr * 0.06} M${hr * 0.55},${eyeY - cy - hr * 0.36} l${-hr * 0.32},${mood === "focus" ? hr * 0.1 : -hr * 0.06}`} stroke={st} strokeWidth={5} strokeLinecap="round" />}
      {mustache && <path d={`M${-hr * 0.3},${hr * 0.18} Q0,${hr * 0.06} ${hr * 0.3},${hr * 0.18} Q0,${hr * 0.3} ${-hr * 0.3},${hr * 0.18}Z`} fill={hairC} />}
      {/* mouth */}
      {mood === "shock" ? <ellipse cx={0} cy={hr * 0.38} rx={hr * 0.13} ry={hr * 0.18} fill="#5a2a22" stroke={st} strokeWidth={4} />
        : mood === "happy" || mood === "laugh" ? <path d={`M${-hr * 0.24},${hr * 0.28} Q0,${hr * 0.6} ${hr * 0.24},${hr * 0.28}Z`} fill="#5a2a22" stroke={st} strokeWidth={4} strokeLinejoin="round" />
          : mood === "sad" || mood === "worry" ? <path d={`M${-hr * 0.2},${hr * 0.44} Q0,${hr * 0.3} ${hr * 0.2},${hr * 0.44}`} stroke={st} strokeWidth={5} fill="none" strokeLinecap="round" />
            : mood === "smile" ? <path d={`M${-hr * 0.22},${hr * 0.32} Q0,${hr * 0.5} ${hr * 0.22},${hr * 0.32}`} stroke={st} strokeWidth={5} fill="none" strokeLinecap="round" />
              : <path d={`M${-hr * 0.14},${hr * 0.38} L${hr * 0.14},${hr * 0.38}`} stroke={st} strokeWidth={5} strokeLinecap="round" />}
      {!ghost && <><ellipse cx={-hr * 0.6} cy={hr * 0.18} rx={hr * 0.15} ry={hr * 0.09} fill="#e8a089" opacity={0.55} /><ellipse cx={hr * 0.6} cy={hr * 0.18} rx={hr * 0.15} ry={hr * 0.09} fill="#e8a089" opacity={0.55} /></>}
    </g>
    {item && <g transform={`translate(${hand.current[0]},${hand.current[1]}) rotate(${itemRot}) scale(${1 / 1.22})`}>{item}</g>}
    </g>
  </g>; };
export const Baby: React.FC<{ s: number; mood: "happy" | "shock" | "sad"; look?: number }> = ({ s, mood, look = 0 }) => {
  const blink = (s % 3.1) > 2.95 || (s % 4.7) > 4.6; const br = Math.sin(s * 2.2) * 2; const eyeR = mood === "shock" ? 15 : 12;
  return <g transform={`translate(0,${br})`}>
    <path d="M-62,40 Q-70,120 -40,150 L40,150 Q70,120 62,40 Q0,20 -62,40Z" fill="#c9d8e8" stroke={INK} strokeWidth={4} />
    <path d="M-62,40 Q-70,120 -40,150 L-10,150 Q-30,100 -20,40Z" fill="#000" opacity={0.18} />
    <ellipse cx={-70} cy={85} rx={18} ry={26} fill={SKIN} stroke={INK} strokeWidth={4} transform="rotate(20 -70 85)" />
    <ellipse cx={70} cy={85} rx={18} ry={26} fill={SKIN} stroke={INK} strokeWidth={4} transform="rotate(-20 70 85)" />
    <ellipse cx={0} cy={-40} rx={88} ry={82} fill={SKIN} stroke={INK} strokeWidth={4} />
    <path d="M30,-118 Q85,-95 86,-40 Q86,15 40,38 Q75,-10 30,-118Z" fill="#000" opacity={0.15} />
    <ellipse cx={-88} cy={-34} rx={14} ry={18} fill={SKIN} stroke={INK} strokeWidth={4} /><ellipse cx={88} cy={-34} rx={14} ry={18} fill={SKIN} stroke={INK} strokeWidth={4} />
    <path d="M-20,-120 Q-10,-150 6,-128 Q18,-152 28,-122 Q10,-112 -20,-120Z" fill={INK} />
    <path d="M-60,-96 Q0,-132 60,-96 Q20,-110 -60,-96Z" fill={INK} opacity={0.9} />
    {blink ? <><path d="M-50,-42 q18,10 36,0" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" /><path d="M14,-42 q18,10 36,0" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" /></>
      : [-32, 32].map((x) => { const ry = mood === "shock" ? 24 : 21; const ix = x + look * 6; return <g key={x}><ellipse cx={x} cy={-44} rx={17} ry={ry} fill="#fffdf6" stroke={INK} strokeWidth={4} />
        <circle cx={ix} cy={-41} r={12.5} fill="#4a2e1c" /><circle cx={ix} cy={-41} r={6.5} fill="#120a06" /><circle cx={ix - 5} cy={-48} r={4.5} fill="#fff" /><circle cx={ix + 4} cy={-36} r={2} fill="#fff" />
        <path d={`M${x - 18},${-44 - ry + 4} Q${x},${-44 - ry - 4} ${x + 18},${-44 - ry + 4}`} stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" /></g>; })}
    <path d="M-4,-14 q6,6 0,10" stroke="#d8a080" strokeWidth={4} fill="none" strokeLinecap="round" />
    {[0, 1, 2].map((k) => <circle key={k} cx={0} cy={60 + k * 26} r={4} fill="#f4f1ea" stroke={INK} strokeWidth={2} />)}
    <path d="M-30,40 Q0,58 30,40" stroke={INK} strokeWidth={3} fill="#e0eaf4" />
    {mood === "shock" && <><path d="M-52,-72 l26,6 M52,-72 l-26,6" stroke={INK} strokeWidth={5} strokeLinecap="round" /><ellipse cx={0} cy={4} rx={12} ry={16} fill="#5a2a22" stroke={INK} strokeWidth={4} /></>}
    {mood === "happy" && <path d="M-18,0 Q0,18 18,0" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />}
    {mood === "sad" && <path d="M-14,10 Q0,0 14,10" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />}
    <ellipse cx={-55} cy={-12} rx={14} ry={8} fill="#e8a089" opacity={0.6} /><ellipse cx={55} cy={-12} rx={14} ry={8} fill="#e8a089" opacity={0.6} />
  </g>; };
/** crowd silhouettes row */
export const Crowd: React.FC<{ s: number; y: number; n?: number; c?: string; bob?: number }> = ({ s, y, n = 14, c = "#14100c", bob = 0 }) => <g fill={c}>{Array.from({ length: n }, (_, i) => { const x = (i + 0.5) * 1920 / n + (rnd(i) - 0.5) * 40, h = 1 + rnd(i + 3) * 0.25, b = Math.max(0, Math.sin(s * 6 + i * 1.7)) * bob;
  return <g key={i} transform={`translate(${x},${y - b}) scale(${h})`}><circle cx={0} cy={-120} r={38} /><path d="M-62,40 Q-66,-60 0,-74 Q66,-60 62,40Z" /></g>; })}</g>;

// ---------- props ----------
export const Dictionary: React.FC<{ open?: number }> = ({ open = 1 }) => <g>
  <path d="M-170,30 L0,50 L170,30 L170,-90 L0,-70 L-170,-90Z" fill="#7a2a22" stroke={INK} strokeWidth={4} />
  <path d={`M0,-70 L${-160 * open},${-96 + 10 * (1 - open)} L${-160 * open},24 L0,44Z`} fill="#f4ecd6" stroke={INK} strokeWidth={3} />
  <path d="M0,-70 L160,-96 L160,24 L0,44Z" fill="#f4ecd6" stroke={INK} strokeWidth={3} />
  {Array.from({ length: 6 }, (_, i) => <g key={i}><line x1={-140 * open} y1={-70 + i * 14} x2={-20} y2={-58 + i * 14} stroke={SEPIA} strokeWidth={3} opacity={0.6} /><line x1={20} y1={-58 + i * 14} x2={140} y2={-74 + i * 14} stroke={SEPIA} strokeWidth={3} opacity={0.6} /></g>)}
  <text x={-80} y={-84} fontFamily={TYPE} fontSize={18} fill={INK} transform="rotate(8 -80 -84)">A–Z</text></g>;
export const Book: React.FC<{ c?: string; w?: number; h?: number }> = ({ c = "#4a5a7a", w = 120, h = 160 }) => <g><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={6} fill={c} stroke={INK} strokeWidth={4} /><rect x={-w / 2 + 10} y={-h / 2} width={10} height={h} fill="#000" opacity={0.2} /><rect x={-w / 2 + 30} y={-h / 4} width={w - 50} height={20} fill={CREAM} opacity={0.8} /></g>;
export const Toilet: React.FC = () => <g><rect x={-46} y={-170} width={92} height={70} rx={10} fill="#f4f1ea" stroke={INK} strokeWidth={4} /><path d="M-70,-90 L70,-90 Q70,-20 30,0 L30,40 L-30,40 L-30,0 Q-70,-20 -70,-90Z" fill="#f4f1ea" stroke={INK} strokeWidth={4} /><ellipse cx={0} cy={-90} rx={70} ry={16} fill="#dfe9ee" stroke={INK} strokeWidth={4} /><path d="M20,-80 Q60,-60 30,0" stroke="#000" opacity={0.12} strokeWidth={14} fill="none" /></g>;
export const Brush: React.FC = () => <g><rect x={-6} y={-120} width={12} height={130} rx={5} fill="#c98a3a" stroke={INK} strokeWidth={3} /><rect x={-26} y={8} width={52} height={22} rx={8} fill="#3a6a8a" stroke={INK} strokeWidth={3} />{Array.from({ length: 7 }, (_, i) => <line key={i} x1={-22 + i * 7} y1={30} x2={-22 + i * 7} y2={44} stroke={INK} strokeWidth={3} />)}</g>;
export const Bucket: React.FC = () => <g><path d="M-50,-60 L50,-60 L40,30 L-40,30Z" fill="#6a8aa0" stroke={INK} strokeWidth={4} /><path d="M-50,-60 Q0,-130 50,-60" stroke={INK} strokeWidth={4} fill="none" /><ellipse cx={0} cy={-60} rx={50} ry={10} fill="#b8d4e0" stroke={INK} strokeWidth={3} /></g>;
export const Dumbbell: React.FC = () => <g><rect x={-60} y={-6} width={120} height={12} fill="#555" stroke={INK} strokeWidth={3} /><rect x={-80} y={-26} width={26} height={52} rx={5} fill="#333" stroke={INK} strokeWidth={3} /><rect x={54} y={-26} width={26} height={52} rx={5} fill="#333" stroke={INK} strokeWidth={3} /></g>;
export const Plates: React.FC<{ n?: number }> = ({ n = 5 }) => <g>{Array.from({ length: n }, (_, i) => <ellipse key={i} cx={0} cy={-i * 14} rx={70} ry={16} fill="#f4f1ea" stroke={INK} strokeWidth={3} />)}</g>;
export const Mug: React.FC<{ s?: number; steam?: boolean }> = ({ s = 0, steam }) => <g><path d="M-30,-50 L30,-50 L26,10 L-26,10Z" fill="#e8e0cc" stroke={INK} strokeWidth={4} /><path d="M30,-38 Q56,-30 28,-6" stroke={INK} strokeWidth={6} fill="none" /><ellipse cx={0} cy={-50} rx={30} ry={7} fill="#4a2a18" stroke={INK} strokeWidth={3} />
  {steam && [0, 1].map((i) => <path key={i} d={`M${-10 + i * 18},-62 q-12,-20 0,-40 q12,-20 0,-40`} stroke="#fff" strokeWidth={4} fill="none" opacity={0.35 + 0.2 * Math.sin(s * 3 + i)} transform={`translate(0,${-(s * 20 + i * 15) % 20})`} />)}</g>;
export const Napkin: React.FC<{ s: number; t: number }> = ({ s, t }) => { const d = interpolate(s, [t, t + 2], [600, 0], clamp);
  return <g><rect x={-110} y={-80} width={220} height={160} fill="#fbf7ee" stroke={INK} strokeWidth={3} transform="rotate(-6)" />
    <g transform="rotate(-6)" stroke="#2a3a6a" strokeWidth={4} fill="none" strokeDasharray="600" strokeDashoffset={d}><rect x={-50} y={-40} width={100} height={80} /><rect x={-24} y={-20} width={48} height={40} />{[-30, -10, 10, 30].map((v) => <path key={v} d={`M${v},40 L${v},60 M${v},-40 L${v},-60 M-50,${v / 1.5} L-70,${v / 1.5} M50,${v / 1.5} L70,${v / 1.5}`} />)}</g></g>; };
export const Chip: React.FC<{ ghost?: boolean; label?: string; c?: string; glow?: number }> = ({ ghost, label, c = "#2f3a2f", glow = 0 }) => { const st = ghost ? CYAN : INK; const f = ghost ? "rgba(120,220,255,0.18)" : c;
  return <g>{glow > 0 && <rect x={-150} y={-110} width={300} height={220} rx={40} fill={GREEN} opacity={0.25 * glow} />}
    <rect x={-110} y={-70} width={220} height={140} rx={12} fill={f} stroke={st} strokeWidth={ghost ? 5 : 4} strokeDasharray={ghost ? "14 8" : undefined} />
    <rect x={-50} y={-40} width={100} height={80} rx={6} fill={ghost ? "none" : "#5a6a5a"} stroke={st} strokeWidth={4} />
    {Array.from({ length: 8 }, (_, i) => <line key={i} x1={-100 + i * 28} y1={70} x2={-100 + i * 28} y2={90} stroke={st} strokeWidth={5} />)}
    {Array.from({ length: 8 }, (_, i) => <line key={i} x1={-100 + i * 28} y1={-70} x2={-100 + i * 28} y2={-90} stroke={st} strokeWidth={5} />)}
    {[-45, -15, 15, 45].map((y) => <g key={y}><line x1={-110} y1={y} x2={-130} y2={y} stroke={st} strokeWidth={5} /><line x1={110} y1={y} x2={130} y2={y} stroke={st} strokeWidth={5} /></g>)}
    {label && <text textAnchor="middle" y={10} fontFamily={TYPE} fontSize={24} fill={ghost ? CYAN : CREAM}>{label}</text>}</g>; };
export const GCard: React.FC<{ s: number; label?: string; c?: string; fans?: number; glow?: number }> = ({ s, label, c = "#3a4a3a", fans = 2, glow = 0 }) => <g>
  {glow > 0 && <rect x={-250} y={-110} width={500} height={220} rx={40} fill={GREEN} opacity={0.22 * glow} />}
  <rect x={-220} y={-80} width={440} height={150} rx={14} fill={c} stroke={INK} strokeWidth={4} /><rect x={-200} y={70} width={260} height={22} fill="#c9a03a" stroke={INK} strokeWidth={3} />
  {Array.from({ length: 10 }, (_, i) => <line key={i} x1={-190 + i * 24} y1={72} x2={-190 + i * 24} y2={90} stroke={INK} strokeWidth={3} />)}
  {Array.from({ length: fans }, (_, i) => { const cx = fans === 1 ? 0 : -100 + i * 200; return <g key={i} transform={`translate(${cx},-5)`}><circle r={56} fill="#222" stroke={INK} strokeWidth={4} /><g transform={`rotate(${s * 720})`}>{[0, 72, 144, 216, 288].map((a) => <path key={a} d="M0,0 Q22,-20 6,-50 Q-10,-24 0,0Z" fill="#666" transform={`rotate(${a})`} />)}</g><circle r={10} fill="#999" /></g>; })}
  {label && <g><rect x={-90} y={-112} width={180} height={40} rx={6} fill={CREAM} stroke={INK} strokeWidth={3} /><text textAnchor="middle" y={-83} fontFamily={TYPE} fontSize={26} fill={INK}>{label}</text></g>}</g>;
export const Hourglass: React.FC<{ s: number; k: number }> = ({ s, k }) => <g>
  <rect x={-90} y={-170} width={180} height={20} rx={6} fill="#6e4528" stroke={INK} strokeWidth={4} /><rect x={-90} y={150} width={180} height={20} rx={6} fill="#6e4528" stroke={INK} strokeWidth={4} />
  <path d="M-70,-150 L70,-150 Q70,-60 10,0 Q70,60 70,150 L-70,150 Q-70,60 -10,0 Q-70,-60 -70,-150Z" fill="rgba(220,235,240,0.35)" stroke={INK} strokeWidth={4} />
  <path d={`M${-60 * (1 - k)},${-140 + 120 * k} L${60 * (1 - k)},${-140 + 120 * k} L8,-8 L-8,-8Z`} fill="#d9b25a" opacity={k < 0.99 ? 1 : 0} />
  <path d={`M-62,142 L62,142 L${30 * (1 - k)},${142 - 110 * k} L${-30 * (1 - k)},${142 - 110 * k}Z`} fill="#d9b25a" />
  {k < 0.99 && <line x1={0} y1={0} x2={0} y2={140 - 110 * k} stroke="#d9b25a" strokeWidth={4} strokeDasharray="6 6" strokeDashoffset={-s * 60} />}</g>;
export const Paper: React.FC<{ title: string; lines?: number; w?: number; h?: number; sign?: boolean }> = ({ title, lines = 6, w = 300, h = 380, sign }) => <g>
  <rect x={-w / 2 + 8} y={-h / 2 + 10} width={w} height={h} fill="#000" opacity={0.25} /><rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#fbf7ee" stroke={INK} strokeWidth={3} />
  <text textAnchor="middle" y={-h / 2 + 50} fontFamily={TYPE} fontSize={30} fill={INK}>{title}</text>
  {Array.from({ length: lines }, (_, i) => <line key={i} x1={-w / 2 + 30} y1={-h / 2 + 90 + i * 34} x2={w / 2 - 30 - (i % 3) * 30} y2={-h / 2 + 90 + i * 34} stroke={SEPIA} strokeWidth={3} opacity={0.5} />)}
  {sign && <path d={`M${-w / 2 + 40},${h / 2 - 40} q20,-30 40,0 t40,0 t40,-10`} stroke="#2a3a6a" strokeWidth={4} fill="none" />}</g>;
export const MoneyStack: React.FC<{ n?: number }> = ({ n = 4 }) => <g>{Array.from({ length: n }, (_, i) => <g key={i} transform={`translate(${(i % 2) * 10},${-i * 22})`}><rect x={-80} y={-18} width={160} height={36} rx={4} fill="#9bb87a" stroke={INK} strokeWidth={3} /><rect x={-20} y={-18} width={40} height={36} fill="#c9a96a" opacity={0.7} /><text textAnchor="middle" y={8} fontFamily={HEAD} fontSize={22} fill="#3a5a2a">$</text></g>)}</g>;
export const Coin: React.FC = () => <g><ellipse rx={36} ry={36} fill="#d9b25a" stroke={INK} strokeWidth={4} /><text textAnchor="middle" y={12} fontFamily={HEAD} fontSize={36} fill="#8a6a2a">$</text></g>;
export const Trophy: React.FC = () => <g><path d="M-60,-120 L60,-120 Q60,-30 0,-10 Q-60,-30 -60,-120Z" fill="#d9b25a" stroke={INK} strokeWidth={4} /><path d="M-60,-100 Q-100,-90 -70,-50 M60,-100 Q100,-90 70,-50" stroke={INK} strokeWidth={6} fill="none" /><rect x={-12} y={-12} width={24} height={40} fill="#c9a03a" stroke={INK} strokeWidth={3} /><rect x={-50} y={28} width={100} height={30} fill="#6e4528" stroke={INK} strokeWidth={4} /></g>;
export const Crate: React.FC<{ label: string; w?: number; h?: number }> = ({ label, w = 260, h = 200 }) => <g><rect x={-w / 2} y={-h} width={w} height={h} fill="#b88a52" stroke={INK} strokeWidth={4} />{[0.33, 0.66].map((k) => <line key={k} x1={-w / 2} y1={-h * k} x2={w / 2} y2={-h * k} stroke={INK} strokeWidth={3} opacity={0.5} />)}<line x1={-w / 2} y1={-h} x2={w / 2} y2={0} stroke={INK} strokeWidth={3} opacity={0.35} /><rect x={-w * 0.35} y={-h * 0.62} width={w * 0.7} height={50} fill={CREAM} stroke={INK} strokeWidth={3} /><text textAnchor="middle" y={-h * 0.62 + 36} fontFamily={TYPE} fontSize={30} fill={INK}>{label}</text></g>;
export const Rack: React.FC<{ s: number; ph?: number; label?: string; w?: number; h?: number }> = ({ s, ph = 0, label, w = 170, h = 520 }) => <g><rect x={-w / 2} y={-h} width={w} height={h} rx={8} fill="#25282c" stroke={INK} strokeWidth={4} />
  {Array.from({ length: Math.floor(h / 42) - 1 }, (_, i) => <g key={i}><rect x={-w / 2 + 12} y={-h + 20 + i * 42} width={w - 24} height={32} rx={3} fill="#33373c" stroke="#111" strokeWidth={2} />{[0, 1, 2].map((j) => <circle key={j} cx={-w / 2 + 28 + j * 16} cy={-h + 36 + i * 42} r={4} fill={rnd(i * 3 + j + Math.floor(s * 4 + ph)) > 0.45 ? "#9cf06a" : "#2a3a2a"} />)}<rect x={w / 2 - 70} y={-h + 30 + i * 42} width={50} height={6} fill="#555" /></g>)}
  {label && <text textAnchor="middle" y={-h - 18} fontFamily={TYPE} fontSize={26} fill={CREAM}>{label}</text>}</g>;
export const Monitor: React.FC<{ s: number; kind?: "chip" | "code" | "chat" | "graph" | "net" | "blank"; w?: number; h?: number }> = ({ s, kind = "blank", w = 300, h = 220 }) => <g>
  <rect x={-w / 2 - 18} y={-h - 18} width={w + 36} height={h + 36} rx={18} fill="#d8d0b8" stroke={INK} strokeWidth={4} /><rect x={-w / 2} y={-h} width={w} height={h} rx={10} fill="#1d2a22" stroke={INK} strokeWidth={3} />
  <rect x={-40} y={18} width={80} height={30} fill="#c8c0a8" stroke={INK} strokeWidth={3} />
  {kind === "chip" && <g transform={`translate(0,${-h / 2}) scale(0.7)`} stroke="#9cf06a" strokeWidth={3} fill="none"><rect x={-90} y={-60} width={180} height={120} /><rect x={-40} y={-30} width={80} height={60} />{Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${-75 + i * 30},-60 L${-75 + i * 30},-90 M${-75 + i * 30},60 L${-75 + i * 30},90`} />)}</g>}
  {kind === "code" && Array.from({ length: 7 }, (_, i) => <rect key={i} x={-w / 2 + 20 + (i % 3) * 20} y={-h + 20 + i * 26} width={(rnd(i + 3) * 0.5 + 0.3) * (w - 60) * Math.min(1, Math.max(0, s * 1.5 - i * 0.25))} height={10} fill={i % 3 === 0 ? "#9cf06a" : "#7ac0e0"} opacity={0.85} />)}
  {kind === "chat" && <g>{[0, 1, 2].map((i) => <rect key={i} x={i % 2 ? -w / 2 + 70 : -w / 2 + 20} y={-h + 20 + i * 62} width={w - 90} height={48} rx={14} fill={i % 2 ? "#3a5a4a" : "#e9e2cf"} opacity={Math.min(1, Math.max(0, s * 1.2 - i * 0.6))} />)}</g>}
  {kind === "graph" && <polyline points={Array.from({ length: 12 }, (_, i) => `${-w / 2 + 20 + i * (w - 40) / 11},${-30 - (i * i) * 1.3 - rnd(i) * 10}`).join(" ")} stroke="#9cf06a" strokeWidth={4} fill="none" />}
  {kind === "net" && <g stroke="#9cf06a" strokeWidth={2} opacity={0.9}>{[0, 1, 2].map((c) => [0, 1, 2, 3].map((r) => <circle key={`${c}${r}`} cx={-90 + c * 90} cy={-h + 40 + r * 46} r={9} fill={rnd(c * 4 + r + Math.floor(s * 3)) > 0.5 ? "#9cf06a" : "none"} />))}{[0, 1].map((c) => [0, 1, 2, 3].map((r) => [0, 1, 2, 3].map((q) => <line key={`${c}${r}${q}`} x1={-90 + c * 90} y1={-h + 40 + r * 46} x2={c * 90} y2={-h + 40 + q * 46} opacity={0.35} />)))}</g>}</g>;
export const Building: React.FC<{ w?: number; h?: number; c?: string; sign?: string; win?: number; cols?: boolean }> = ({ w = 500, h = 360, c = "#9a5a42", sign, win = 1, cols }) => <g>
  <rect x={-w / 2} y={-h} width={w} height={h} fill={c} stroke={INK} strokeWidth={4} /><path d={`M${-w / 2 - 30},${-h} L0,${-h - 110} L${w / 2 + 30},${-h}Z`} fill="#5a3a2a" stroke={INK} strokeWidth={4} />
  {cols ? Array.from({ length: 6 }, (_, i) => <rect key={i} x={-w / 2 + 30 + i * (w - 60) / 5 - 12} y={-h + 30} width={24} height={h - 30} fill={CREAM} stroke={INK} strokeWidth={3} />)
    : Array.from({ length: 8 }, (_, i) => <rect key={i} x={-w / 2 + 40 + (i % 4) * (w - 80) / 4} y={-h + 50 + Math.floor(i / 4) * 120} width={(w - 80) / 4 - 30} height={80} fill={rnd(i) < win ? WARM : "#2a2a30"} stroke={INK} strokeWidth={3} opacity={0.9} />)}
  <rect x={-40} y={-120} width={80} height={120} fill="#4a2a1a" stroke={INK} strokeWidth={4} />
  {sign && <g><rect x={-w * 0.42} y={-h - 60} width={w * 0.84} height={46} fill={CREAM} stroke={INK} strokeWidth={3} /><text textAnchor="middle" y={-h - 27} fontFamily={TYPE} fontSize={Math.min(30, (w * 0.8) / (sign.length * 0.62))} fill={INK}>{sign}</text></g>}</g>;
export const Plane: React.FC = () => <path d="M-60,0 L50,-6 Q70,0 50,6 L-60,0Z M0,-4 L-20,-40 L-6,-40 L22,-4Z M0,4 L-20,40 L-6,40 L22,4Z M-50,-2 L-62,-20 L-54,-20 L-40,-2Z" fill={CREAM} stroke={INK} strokeWidth={3} />;
export const Pin: React.FC<{ label?: string; c?: string }> = ({ label, c = RED }) => <g><path d="M0,0 Q-26,-34 -26,-52 A26,26 0 1 1 26,-52 Q26,-34 0,0Z" fill={c} stroke={INK} strokeWidth={4} /><circle cy={-52} r={9} fill={CREAM} />{label && <text x={36} y={-44} fontFamily={TYPE} fontSize={32} fill={INK} stroke={CREAM} strokeWidth={6} paintOrder="stroke">{tr(label)}</text>}</g>;
export const Heart: React.FC<{ c?: string }> = ({ c = "#c8463a" }) => <path d="M0,30 C-60,-10 -40,-60 0,-30 C40,-60 60,-10 0,30Z" fill={c} stroke={INK} strokeWidth={4} />;
export const Clock: React.FC<{ s: number; speed?: number }> = ({ s, speed = 1 }) => <g><circle r={70} fill={CREAM} stroke={INK} strokeWidth={5} />{Array.from({ length: 12 }, (_, i) => <line key={i} x1={0} y1={-58} x2={0} y2={-50} stroke={INK} strokeWidth={4} transform={`rotate(${i * 30})`} />)}<line x1={0} y1={0} x2={0} y2={-48} stroke={INK} strokeWidth={5} transform={`rotate(${s * 360 * speed})`} strokeLinecap="round" /><line x1={0} y1={0} x2={0} y2={-32} stroke={INK} strokeWidth={7} transform={`rotate(${s * 30 * speed})`} strokeLinecap="round" /></g>;
export const Calendar: React.FC<{ text: string; sub?: string }> = ({ text, sub }) => <g><rect x={-90} y={-100} width={180} height={190} rx={10} fill="#fbf7ee" stroke={INK} strokeWidth={4} /><rect x={-90} y={-100} width={180} height={50} rx={10} fill={RED} stroke={INK} strokeWidth={4} /><text textAnchor="middle" y={-64} fontFamily={TYPE} fontSize={26} fill={CREAM}>{sub ?? ""}</text><text textAnchor="middle" y={40} fontFamily={HEAD} fontSize={70} fill={INK}>{text}</text></g>;
export const Diploma: React.FC = () => <g><rect x={-130} y={-30} width={260} height={60} rx={30} fill="#f4ecd6" stroke={INK} strokeWidth={4} /><ellipse cx={-130} cy={0} rx={14} ry={30} fill="#e4dcc6" stroke={INK} strokeWidth={4} /><rect x={-20} y={-32} width={40} height={64} fill={RED} stroke={INK} strokeWidth={3} /></g>;
export const Console: React.FC<{ label?: string }> = ({ label }) => <g><rect x={-170} y={-70} width={340} height={110} rx={16} fill="#2a2a2e" stroke={INK} strokeWidth={4} /><circle cx={0} cy={-15} r={30} fill="#3a3a40" stroke="#6a9a3a" strokeWidth={5} /><rect x={-150} y={20} width={90} height={10} fill="#555" />{label && <text textAnchor="middle" y={-90} fontFamily={TYPE} fontSize={28} fill={CREAM}>{label}</text>}</g>;
export const Mic: React.FC = () => <g><rect x={-4} y={-10} width={8} height={160} fill="#333" /><rect x={-14} y={-60} width={28} height={56} rx={14} fill="#555" stroke={INK} strokeWidth={4} /><ellipse cx={0} cy={150} rx={50} ry={12} fill="#333" /></g>;
export const Podium: React.FC<{ label?: string }> = ({ label }) => <g><path d="M-110,-160 L110,-160 L90,0 L-90,0Z" fill="#6e4528" stroke={INK} strokeWidth={4} /><rect x={-130} y={-180} width={260} height={26} rx={6} fill="#8a5a36" stroke={INK} strokeWidth={4} />{label && <text textAnchor="middle" y={-80} fontFamily={TYPE} fontSize={26} fill={CREAM}>{label}</text>}</g>;
export const Suitcase: React.FC<{ c?: string }> = ({ c = "#8a5a36" }) => <g><rect x={-60} y={-80} width={120} height={90} rx={10} fill={c} stroke={INK} strokeWidth={4} /><path d="M-20,-80 L-20,-100 L20,-100 L20,-80" stroke={INK} strokeWidth={5} fill="none" /><line x1={-60} y1={-40} x2={60} y2={-40} stroke={INK} strokeWidth={3} opacity={0.5} /></g>;
export const Bell: React.FC<{ s: number }> = ({ s }) => <g transform={`rotate(${Math.sin(s * 20) * 12})`}><path d="M-60,40 Q-60,-60 0,-70 Q60,-60 60,40Z" fill="#d9b25a" stroke={INK} strokeWidth={4} /><rect x={-70} y={36} width={140} height={14} rx={6} fill="#c9a03a" stroke={INK} strokeWidth={3} /><circle cy={62} r={12} fill="#8a6a2a" stroke={INK} strokeWidth={3} /></g>;
export const Plaque: React.FC<{ lines: string[] }> = ({ lines }) => <g><rect x={-170} y={-70} width={340} height={140} rx={10} fill="#c9a03a" stroke={INK} strokeWidth={4} /><rect x={-155} y={-56} width={310} height={112} rx={6} fill="none" stroke="#8a6a2a" strokeWidth={3} />{lines.map((l, i) => <text key={i} textAnchor="middle" y={-14 + i * 34} fontFamily={TYPE} fontSize={i ? 22 : 28} fill="#3a2a10">{l}</text>)}</g>;
export const Envelope: React.FC = () => <g><rect x={-110} y={-70} width={220} height={140} fill="#fbf7ee" stroke={INK} strokeWidth={4} /><path d="M-110,-70 L0,10 L110,-70" stroke={INK} strokeWidth={4} fill="none" /><Heart c="#c8463a" /></g>;

// ---------- sets ----------
export const Room: React.FC<{ wall?: string; floor?: string; win?: boolean; night?: boolean; lampX?: number; pattern?: boolean; s?: number; rain?: boolean; floorY?: number }> = ({ wall = "#6a5a48", floor = "#5a3f2a", win, night, lampX = 330, pattern = true, s = 0, rain, floorY = 760 }) => <g>
  <defs><radialGradient id={`lmp${lampX}`} cx={lampX / 1920} cy="0.45" r="0.6"><stop offset="0" stopColor="#ffd38a" stopOpacity={0.5} /><stop offset="1" stopColor="#ffd38a" stopOpacity={0} /></radialGradient></defs>
  <rect width={1920} height={1080} fill={wall} />
  {pattern && Array.from({ length: 48 }, (_, i) => <circle key={i} cx={60 + (i % 12) * 160 + (Math.floor(i / 12) % 2) * 80} cy={70 + Math.floor(i / 12) * 150} r={6} fill="#000" opacity={0.12} />)}
  {win && <g><defs><clipPath id="rwin"><rect x={1280} y={140} width={360} height={300} /></clipPath></defs><rect x={1280} y={140} width={360} height={300} fill={night ? "#1c2636" : "#a8c4d4"} stroke={INK} strokeWidth={6} />
    <g clipPath="url(#rwin)">{rain && <g transform="translate(1180,0)"><Rain s={s} n={40} o={0.6} /></g>}{!night && <circle cx={1560} cy={210} r={36} fill="#fff4c8" opacity={0.8} />}{night && <circle cx={1560} cy={210} r={28} fill="#e9e2cf" opacity={0.5} />}</g>
    <line x1={1460} y1={140} x2={1460} y2={440} stroke={INK} strokeWidth={6} /><line x1={1280} y1={290} x2={1640} y2={290} stroke={INK} strokeWidth={6} /><rect x={1270} y={130} width={380} height={320} fill="none" stroke="#5a3f2a" strokeWidth={14} /></g>}
  <rect y={floorY} width={1920} height={1080 - floorY} fill={floor} /><rect y={floorY} width={1920} height={12} fill="#000" opacity={0.35} />{Array.from({ length: 10 }, (_, i) => <line key={i} x1={i * 200} y1={floorY + 12} x2={i * 200 - 60} y2={1080} stroke="#000" opacity={0.2} strokeWidth={3} />)}
  <rect width={1920} height={1080} fill={`url(#lmp${lampX})`} />{night && <rect width={1920} height={1080} fill="#0b1020" opacity={0.28} />}</g>;
export const Table: React.FC<{ x: number; y: number; w?: number; c?: string; cloth?: string }> = ({ x, y, w = 700, c = "#7a4c2c", cloth }) => <g transform={`translate(${x},${y})`}>
  <rect x={-w / 2 + 30} y={20} width={24} height={200} fill={c} stroke={INK} strokeWidth={4} /><rect x={w / 2 - 54} y={20} width={24} height={200} fill={c} stroke={INK} strokeWidth={4} />
  <rect x={-w / 2} y={-10} width={w} height={34} rx={6} fill={cloth ?? c} stroke={INK} strokeWidth={4} /><rect x={-w / 2} y={14} width={w} height={10} fill="#000" opacity={0.25} /></g>;
export const Lamp: React.FC<{ x: number; y: number }> = ({ x, y }) => <g transform={`translate(${x},${y})`}><rect x={-60} y={60} width={120} height={140} fill="#6e4528" stroke={INK} strokeWidth={4} /><path d="M-70,-40 L70,-40 L45,40 L-45,40Z" fill="#e8c27a" stroke={INK} strokeWidth={4} /><rect x={-8} y={40} width={16} height={22} fill={INK} /></g>;
export const Sky: React.FC<{ top?: string; bot?: string; id: string }> = ({ top = "#8fb0c4", bot = "#e8d8b0", id }) => <><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={top} /><stop offset="1" stopColor={bot} /></linearGradient></defs><rect width={1920} height={1080} fill={`url(#${id})`} /></>;
export const Hills: React.FC<{ c1?: string; c2?: string; y?: number }> = ({ c1 = "#6a7a4a", c2 = "#4e6038", y = 640 }) => <g><path d={`M0,${y} Q300,${y - 160} 640,${y - 40} T1300,${y - 60} T1920,${y - 120} L1920,1080 L0,1080Z`} fill={c1} stroke={INK} strokeWidth={3} /><path d={`M0,${y + 120} Q400,${y + 20} 900,${y + 100} T1920,${y + 60} L1920,1080 L0,1080Z`} fill={c2} stroke={INK} strokeWidth={3} /></g>;
export const Tree: React.FC<{ x: number; y: number; sc?: number }> = ({ x, y, sc = 1 }) => <g transform={`translate(${x},${y}) scale(${sc})`}><rect x={-14} y={-120} width={28} height={120} fill="#5a3a24" stroke={INK} strokeWidth={4} /><circle cy={-170} r={80} fill="#5a7a3a" stroke={INK} strokeWidth={4} /><circle cx={-50} cy={-130} r={50} fill="#4e6e32" stroke={INK} strokeWidth={4} /><circle cx={50} cy={-130} r={50} fill="#4e6e32" stroke={INK} strokeWidth={4} /></g>;
/** old-atlas map: Asia (left) + Pacific + North America (right). Use world coords. */
export const MAPPTS = { tainan: [560, 470], bangkok: [400, 560], tacoma: [1420, 300], oneida: [1640, 430], portland: [1410, 330], sanjose: [1400, 420], toronto: [1700, 340], tokyo: [640, 380] } as Record<string, [number, number]>;
export const AtlasMap: React.FC<{ s: number }> = ({ s }) => <g>
  <rect x={-1200} y={-800} width={4400} height={2800} fill="#e6d6b0" />
  {Array.from({ length: 28 }, (_, i) => <line key={i} x1={-1120 + i * 160} y1={-800} x2={-1120 + i * 160} y2={2000} stroke="#b8a47a" strokeWidth={1.5} opacity={0.6} />)}{Array.from({ length: 18 }, (_, i) => <line key={i} x1={-1200} y1={-750 + i * 150} x2={3200} y2={-750 + i * 150} stroke="#b8a47a" strokeWidth={1.5} opacity={0.6} />)}
  <path d="M-1200,100 L-40,120 Q200,80 420,140 Q560,150 650,240 Q700,330 630,380 Q600,430 560,420 Q520,480 470,500 Q440,560 430,640 Q410,700 380,640 Q360,580 330,560 Q260,600 200,560 Q120,620 40,600 L-1200,700Z" fill="#cdb98a" stroke={INK} strokeWidth={3} />
  <path d="M552,450 Q566,440 572,462 Q568,488 556,494 Q546,474 552,450Z" fill="#cdb98a" stroke={INK} strokeWidth={3} />
  <path d="M630,330 Q660,320 668,350 Q660,390 640,400 Q628,370 630,330Z" fill="#cdb98a" stroke={INK} strokeWidth={3} />
  <path d="M1330,180 Q1500,120 1700,150 Q1880,170 2000,160 Q2400,140 2800,200 L2800,700 Q2200,640 1900,600 Q1840,540 1760,560 Q1720,620 1660,600 Q1560,620 1500,560 Q1440,520 1400,460 Q1370,380 1380,300 Q1350,240 1330,180Z" fill="#cdb98a" stroke={INK} strokeWidth={3} />
  <text x={860} y={620} fontFamily={TYPE} fontSize={46} fill="#8a7a5a" letterSpacing={10} opacity={0.8}>PACIFIC OCEAN</text>
  <g transform="translate(1780,880)" opacity={0.7}><circle r={70} fill="none" stroke={SEPIA} strokeWidth={3} /><path d="M0,-90 L12,0 L0,90 L-12,0Z" fill={SEPIA} /><text y={-100} textAnchor="middle" fontFamily={TYPE} fontSize={28} fill={SEPIA}>N</text></g>
  {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${700 + i * 110},${760 + (i % 2) * 40} q20,-14 40,0 t40,0`} stroke="#9a8a6a" strokeWidth={3} fill="none" opacity={0.6} transform={`translate(${Math.sin(s + i) * 6},0)`} />)}</g>;
export const Route: React.FC<{ s: number; a: number; b: number; p0: [number, number]; p1: [number, number]; lift?: number }> = ({ s, a, b, p0, p1, lift = 160 }) => {
  if (s < a) return null; const k = lerp(s, a, b, 0, 1); const mx = (p0[0] + p1[0]) / 2, my = Math.min(p0[1], p1[1]) - lift;
  const q = (t: number) => [(1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * mx + t * t * p1[0], (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * my + t * t * p1[1]];
  const [px, py] = q(k); const [qx, qy] = q(Math.min(1, k + 0.01)); const ang = Math.atan2(qy - py, qx - px) * 180 / Math.PI;
  const pts = Array.from({ length: 61 }, (_, i) => q((i / 60) * k).join(",")).join(" ");
  return <g><polyline points={pts} stroke={RED} strokeWidth={5} fill="none" strokeDasharray="16 12" opacity={0.9} />
    {k < 1 && <g transform={`translate(${px},${py}) rotate(${ang})`}><Plane /></g>}</g>; };
export const Diner: React.FC<{ s: number; night?: boolean; booth?: boolean }> = ({ s, night = true, booth = true }) => <g>
  <rect width={1920} height={1080} fill="#7a3a32" />
  <rect y={0} width={1920} height={140} fill="#5a2a24" />
  <rect x={120} y={190} width={1680} height={360} fill={night ? "#1a2234" : "#9ab8c8"} stroke={INK} strokeWidth={6} />{[1, 2, 3].map((i) => <line key={i} x1={120 + i * 420} y1={190} x2={120 + i * 420} y2={550} stroke={INK} strokeWidth={6} />)}
  {night && Array.from({ length: 12 }, (_, i) => <circle key={i} cx={200 + i * 140} cy={300 + rnd(i) * 160} r={4 + rnd(i + 2) * 4} fill={WARM} opacity={0.5} />)}
  <g transform="translate(960,90)"><rect x={-180} y={-46} width={360} height={92} rx={18} fill="#2a1a18" stroke={INK} strokeWidth={4} /><text textAnchor="middle" y={22} fontFamily={HEAD} fontSize={64} fill="#ff8a6a" opacity={0.75 + 0.25 * Math.sin(s * 7)} stroke="#ffd0b0" strokeWidth={1.5}>DINER</text></g>
  <rect y={560} width={1920} height={30} fill="#c9b08a" stroke={INK} strokeWidth={4} />
  <rect y={590} width={1920} height={490} fill="#3a3a44" />{Array.from({ length: 24 }, (_, i) => Array.from({ length: 6 }, (_, j) => (i + j) % 2 === 0 && <rect key={`${i}${j}`} x={i * 80} y={590 + j * 82} width={80} height={82} fill={CREAM} opacity={0.75} />))}
  {booth && <g><rect x={300} y={470} width={340} height={360} rx={30} fill="#b8322a" stroke={INK} strokeWidth={5} /><rect x={1280} y={470} width={340} height={360} rx={30} fill="#b8322a" stroke={INK} strokeWidth={5} />{[0, 1].map((k) => <rect key={k} x={330 + k * 980} y={500} width={280} height={250} rx={20} fill="#000" opacity={0.15} />)}</g>}
  <rect width={1920} height={1080} fill="#1a1010" opacity={night ? 0.18 : 0} /></g>;
export const Stage: React.FC<{ s: number; spot?: boolean; screen?: React.ReactNode }> = ({ s, spot = true, screen }) => <g>
  <rect width={1920} height={1080} fill="#14100e" />
  {screen && <g><rect x={460} y={60} width={1000} height={520} rx={10} fill="#0e1a14" stroke="#3a3a3a" strokeWidth={6} />{screen}</g>}
  <path d="M0,0 L220,0 Q260,500 200,1080 L0,1080Z" fill="#7a1a1a" stroke={INK} strokeWidth={4} /><path d="M1920,0 L1700,0 Q1660,500 1720,1080 L1920,1080Z" fill="#7a1a1a" stroke={INK} strokeWidth={4} />
  {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M${40 + i * 36},0 Q${60 + i * 36},540 ${30 + i * 34},1080`} stroke="#000" opacity={0.25} strokeWidth={6} fill="none" />)}
  <rect y={780} width={1920} height={300} fill="#3a2a1e" /><rect y={780} width={1920} height={14} fill="#5a4030" />
  {spot && <ellipse cx={960} cy={800} rx={420} ry={60} fill="#fff1c8" opacity={0.25 + 0.03 * Math.sin(s * 5)} />}
  {spot && <polygon points="860,0 1060,0 1380,800 540,800" fill="#fff1c8" opacity={0.08} />}</g>;
export const Bathroom: React.FC = () => <g><rect width={1920} height={1080} fill="#cfd8d4" />{Array.from({ length: 24 }, (_, i) => Array.from({ length: 9 }, (_, j) => <rect key={`${i}${j}`} x={i * 80} y={j * 80} width={80} height={80} fill="none" stroke="#a8b4b0" strokeWidth={2} />))}
  {[0, 1, 2].map((i) => <g key={i}><rect x={700 + i * 380} y={160} width={18} height={620} fill="#6a7a74" stroke={INK} strokeWidth={3} /></g>)}
  <rect y={760} width={1920} height={320} fill="#9aa8a2" />{Array.from({ length: 12 }, (_, i) => <line key={i} x1={i * 180} y1={760} x2={i * 180 - 90} y2={1080} stroke="#7a8882" strokeWidth={3} />)}
  <rect x={120} y={200} width={360} height={260} rx={12} fill="#b8c8cc" stroke={INK} strokeWidth={5} /><path d="M140,220 L300,440" stroke="#fff" opacity={0.4} strokeWidth={14} /><rect width={1920} height={1080} fill="#203028" opacity={0.12} /></g>;
export const Field: React.FC<{ s: number }> = ({ s }) => <g><Sky id="fsky" top="#c8a46a" bot="#f0d8a0" /><circle cx={1500} cy={260} r={90} fill="#fff1c0" opacity={0.85} /><Hills c1="#7a8a52" c2="#5e7038" y={560} />
  {Array.from({ length: 5 }, (_, r) => Array.from({ length: 12 }, (_, i) => { const x = i * 170 + (r % 2) * 85 - 40, y = 720 + r * 80, sw = Math.sin(s * 1.5 + i + r) * 4;
    return <g key={`${r}${i}`} transform={`translate(${x},${y}) rotate(${sw})`}><rect x={-4} y={-90} width={8} height={90} fill="#4a6a2a" />{[0, 1, 2].map((k) => <ellipse key={k} cx={k % 2 ? 26 : -26} cy={-30 - k * 26} rx={34} ry={14} fill="#6a8a3a" stroke={INK} strokeWidth={3} transform={`rotate(${k % 2 ? -25 : 25} ${k % 2 ? 26 : -26} ${-30 - k * 26})`} />)}</g>; }))}</g>;
export const Dorm: React.FC<{ s: number }> = ({ s }) => <g><Room wall="#7a6a52" floor="#4a3a2a" win night={false} s={s} pattern={false} lampX={1500} />
  <g transform="translate(330,500)"><rect x={-200} y={-260} width={30} height={520} fill="#5a4a3a" stroke={INK} strokeWidth={4} /><rect x={170} y={-260} width={30} height={520} fill="#5a4a3a" stroke={INK} strokeWidth={4} />
    <rect x={-190} y={-180} width={380} height={40} fill="#8a9aaa" stroke={INK} strokeWidth={4} /><rect x={-190} y={80} width={380} height={40} fill="#8a9aaa" stroke={INK} strokeWidth={4} /><rect x={-190} y={-140} width={380} height={18} fill="#5a4a3a" stroke={INK} strokeWidth={3} /><rect x={-190} y={120} width={380} height={18} fill="#5a4a3a" stroke={INK} strokeWidth={3} /></g>
  <rect x={1600} y={560} width={220} height={200} fill="#6e4528" stroke={INK} strokeWidth={4} /></g>;
export const Office: React.FC<{ s: number; skyline?: boolean; night?: boolean }> = ({ s, skyline = true, night }) => <g><rect width={1920} height={1080} fill="#8a8470" />
  <rect x={980} y={120} width={820} height={460} fill={night ? "#1a2234" : "#c8b88a"} stroke={INK} strokeWidth={6} />
  {skyline && <g>{Array.from({ length: 10 }, (_, i) => <rect key={i} x={1000 + i * 80} y={420 - rnd(i) * 180} width={64} height={160 + rnd(i) * 180} fill={night ? "#2a3444" : "#8a7a5a"} />)}{[0, 1, 2].map((i) => <path key={i} d={`M${1050 + i * 260},580 L${1100 + i * 260},${470 - i * 10} L${1150 + i * 260},580`} fill={night ? "#26303e" : "#7a6a4a"} />)}</g>}
  <line x1={1390} y1={120} x2={1390} y2={580} stroke={INK} strokeWidth={6} /><rect y={780} width={1920} height={300} fill="#5a4a3a" /><rect y={780} width={1920} height={12} fill="#000" opacity={0.3} /></g>;
export const NightCity: React.FC<{ s: number }> = ({ s }) => <g><Sky id="ncs" top="#1a2234" bot="#3d4a5c" />{Array.from({ length: 14 }, (_, i) => <g key={i}><rect x={i * 140 - 20} y={520 - rnd(i) * 300} width={120} height={700} fill="#26303e" stroke={INK} strokeWidth={2} />{Array.from({ length: 10 }, (_, j) => <rect key={j} x={i * 140 + (j % 3) * 34} y={560 - rnd(i) * 300 + Math.floor(j / 3) * 60} width={20} height={30} fill={rnd(i * 13 + j) > 0.5 ? WARM : "#1a1a20"} opacity={0.7} />)}</g>)}<rect y={900} width={1920} height={180} fill="#1a1c22" /></g>;
export const Corkboard: React.FC = () => <g><rect width={1920} height={1080} fill="#5a3f2a" /><rect x={160} y={110} width={1600} height={860} rx={14} fill="#b8925a" stroke={INK} strokeWidth={8} />{Array.from({ length: 220 }, (_, i) => <circle key={i} cx={180 + rnd(i) * 1560} cy={130 + rnd(i + 99) * 820} r={2.5} fill="#7a5a2a" opacity={0.5} />)}</g>;
export const Polaroid: React.FC<{ label: string; q?: boolean; rot?: number; children?: React.ReactNode }> = ({ label, q = true, rot = 0, children }) => <g transform={`rotate(${rot})`}><rect x={-120} y={-150} width={240} height={290} fill="#fbf7ee" stroke={INK} strokeWidth={3} /><rect x={-100} y={-130} width={200} height={200} fill="#3a3430" />
  {children}{q && <text textAnchor="middle" y={10} fontFamily={HEAD} fontSize={110} fill={CREAM} opacity={0.85}>?</text>}<text textAnchor="middle" y={115} fontFamily={HANDF} fontSize={34} fill={INK}>{tr(label)}</text><circle cy={-140} r={12} fill={RED} stroke={INK} strokeWidth={3} /></g>;
/** paper chart frame */
export const ChartPaper: React.FC = () => <g><rect width={1920} height={1080} fill="#2a2420" /><rect x={130} y={90} width={1660} height={900} fill="#efe3c4" stroke={INK} strokeWidth={5} />{Array.from({ length: 16 }, (_, i) => <line key={i} x1={230 + i * 100} y1={140} x2={230 + i * 100} y2={880} stroke="#c8b88a" strokeWidth={1.5} />)}{Array.from({ length: 8 }, (_, i) => <line key={i} x1={230} y1={140 + i * 105} x2={1730} y2={140 + i * 105} stroke="#c8b88a" strokeWidth={1.5} />)}<line x1={230} y1={880} x2={1730} y2={880} stroke={INK} strokeWidth={4} /><line x1={230} y1={140} x2={230} y2={880} stroke={INK} strokeWidth={4} /></g>;
