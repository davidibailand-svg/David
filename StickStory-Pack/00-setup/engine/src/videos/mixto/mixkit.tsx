// MIXED format kit — Flow images with varied motion, real photos/clips, STICKMAN explainer templates.
import React from "react";
import { AbsoluteFill, Img, OffthreadVideo, staticFile, interpolate, Easing } from "remotion";
import { Cam, S } from "../../styles/stickstory/core";
import { Layer, INK, pop, pr, rnd } from "../../styles/stickstory/stickmanKit";
import { Actor } from "../cines/sets";
import { Board, Coin, Clock, Label, Cross, Check } from "../maquinas/kit";
import type { Look2 } from "../../styles/stickstory/rig2";

export const FPS = 30;
export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const eio = Easing.inOut(Easing.cubic);
export { INK, pop, pr, rnd, Layer, Board, Coin, Clock, Label, Cross, Check, Cam, S };
export const DAVID_S: Look2 = { hair: "swoop", hairColor: "#c9c9cf", hairLight: "#ececf0", outfit: "suit", hoodie: ["#26386b", "#1b2a54", "#34498a"], shirt: "#ffffff", tie: "#b8322a", wrinkles: true };
const tr = (t: string) => { const f = (globalThis as any).__MXTR; return f ? f(t) : t; };

// ---------- cues ----------
export const makeCue = (W: [string, number, number][]) => (phrase: string, after = 0): number => {
  const p = phrase.toLowerCase().split(/\s+/).map((x) => x.replace(/[^a-z0-9'$-]/g, ""));
  for (let i = 0; i < W.length - p.length + 1; i++) { if (W[i][1] < after - 0.01) continue; let ok = true; for (let k = 0; k < p.length; k++) if (W[i + k][0] !== p[k]) { ok = false; break; } if (ok) return W[i][1]; }
  throw new Error(`cue not found: "${phrase}" after ${after}`); };

// ---------- Flow image with motion presets ----------
export type KB = { z0: number; z1: number; x0: number; x1: number; y0: number; y1: number; r0?: number; r1?: number };
export type Mv = "push" | "pull" | "panL" | "panR" | "tiltUp" | "tiltDown" | "diag" | "punch" | "drift" | "arc" | "reveal" | "snapPan";
export const MV: Record<Mv, { kb: KB; ease: (t: number) => number }> = {
  push: { kb: { z0: 1.04, z1: 1.2, x0: 0, x1: 0, y0: 0, y1: 0 }, ease: Easing.inOut(Easing.sin) },
  pull: { kb: { z0: 1.28, z1: 1.06, x0: 0, x1: 0, y0: -10, y1: 0 }, ease: Easing.out(Easing.cubic) },
  panL: { kb: { z0: 1.16, z1: 1.18, x0: 80, x1: -80, y0: 0, y1: 0 }, ease: (t) => t },
  panR: { kb: { z0: 1.18, z1: 1.16, x0: -80, x1: 80, y0: 5, y1: -5 }, ease: Easing.inOut(Easing.quad) },
  tiltUp: { kb: { z0: 1.2, z1: 1.22, x0: 0, x1: 10, y0: -60, y1: 60 }, ease: Easing.inOut(Easing.cubic) },
  tiltDown: { kb: { z0: 1.22, z1: 1.18, x0: 10, x1: -10, y0: 60, y1: -50 }, ease: Easing.out(Easing.quad) },
  diag: { kb: { z0: 1.08, z1: 1.24, x0: 60, x1: -40, y0: 40, y1: -30 }, ease: Easing.inOut(Easing.sin) },
  punch: { kb: { z0: 1.02, z1: 1.32, x0: 0, x1: 0, y0: 0, y1: 0 }, ease: (t) => (t < 0.25 ? Easing.out(Easing.back(1.4))(t / 0.25) * 0.75 : 0.75 + 0.25 * ((t - 0.25) / 0.75)) },
  drift: { kb: { z0: 1.12, z1: 1.15, x0: -20, x1: 20, y0: 0, y1: 0, r0: -0.8, r1: 0.8 }, ease: (t) => t },
  arc: { kb: { z0: 1.1, z1: 1.22, x0: -70, x1: 50, y0: 20, y1: -20, r0: 1.2, r1: -1.2 }, ease: Easing.inOut(Easing.cubic) },
  reveal: { kb: { z0: 1.55, z1: 1.08, x0: -120, x1: 0, y0: -60, y1: 0 }, ease: Easing.out(Easing.exp) },
  snapPan: { kb: { z0: 1.2, z1: 1.2, x0: 120, x1: -60, y0: 0, y1: 0 }, ease: (t) => (t < 0.15 ? Easing.out(Easing.cubic)(t / 0.15) * 0.8 : 0.8 + 0.2 * ((t - 0.15) / 0.85)) },
};
export type Fx = "dust" | "flicker" | "rain" | "glow" | "sepia" | "none";
/** focus: extra framing offset [x, y, zoomMul] to reuse one image with a different crop */
export const Flow: React.FC<{ s: number; a: number; b: number; src: string; mv: Mv; fx?: Fx; focus?: [number, number, number]; kb?: Partial<KB> }> = ({ s, a, b, src, mv, fx = "none", focus = [0, 0, 1], kb: over }) => {
  const P = MV[mv]; const kb = { ...P.kb, ...(over ?? {}) };
  const k = P.ease(interpolate(s, [a, b], [0, 1], clamp)); const L = (p: number, q: number) => p + (q - p) * k;
  const z = L(kb.z0, kb.z1) * focus[2], x = L(kb.x0, kb.x1) + focus[0], y = L(kb.y0, kb.y1) + focus[1], r = L(kb.r0 ?? 0, kb.r1 ?? 0);
  const fl = fx === "flicker" ? 0.9 + 0.1 * Math.sin(s * 37) * Math.sin(s * 11) : 1;
  return <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
    <AbsoluteFill style={{ transform: `scale(${z}) translate(${x}px,${y}px) rotate(${r}deg)`, filter: `brightness(${fl})${fx === "sepia" ? " sepia(0.25)" : ""}` }}><Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover" }} /></AbsoluteFill>
    {(fx === "dust" || fx === "flicker" || fx === "sepia") && <svg width={1920} height={1080} style={{ position: "absolute" }}>{Array.from({ length: 34 }, (_, i) => <circle key={i} cx={(rnd(i) * 1920 + s * (10 + rnd(i + 2) * 20)) % 1920} cy={(rnd(i + 5) * 1080 + Math.sin(s * 0.8 + i) * 25)} r={1.5 + rnd(i + 9) * 2.5} fill="#fff4d8" opacity={0.15 + 0.15 * Math.sin(s * 1.6 + i)} />)}</svg>}
    {fx === "rain" && <svg width={1920} height={1080} style={{ position: "absolute" }}>{Array.from({ length: 90 }, (_, i) => { const xx = rnd(i) * 2100, sp = 1000 + rnd(i + 3) * 500, yy = ((rnd(i + 7) * 1200 + s * sp) % 1200) - 100; return <line key={i} x1={xx} y1={yy} x2={xx - 12} y2={yy + 38} stroke="#cfe0f0" strokeWidth={2} opacity={0.35} />; })}</svg>}
    {fx === "glow" && <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 30%, rgba(255,240,200,0.18), rgba(0,0,0,0) 55%)", opacity: 0.7 + 0.3 * Math.sin(s * 2) }} />}
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 80% 75% at 50% 50%, rgba(0,0,0,0) 60%, rgba(0,0,0,0.45) 100%)" }} />
  </AbsoluteFill>; };
/** real photo: gentle documentary move + thin film border feel */
export const Photo: React.FC<{ s: number; a: number; b: number; src: string; mv?: Mv; focus?: [number, number, number] }> = ({ s, a, b, src, mv = "drift", focus }) =>
  <Flow s={s} a={a} b={b} src={src} mv={mv} focus={focus} kb={{ z0: (MV[mv].kb.z0) * 1.0 }} />;
/** real clip from a vertical source cropped to 16:9 */
export const Clip: React.FC<{ s: number; a: number; b: number; src: string; from: number; cropY: number }> = ({ s, a, b, src, from, cropY }) => {
  const k = interpolate(s, [a, b], [0, 1], clamp); const z = 1.04 + 0.08 * k;
  return <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 3413, transform: `scale(${z}) translateY(${-cropY}px)`, transformOrigin: "50% 15%" }}>
      <OffthreadVideo src={staticFile(src)} startFrom={Math.round(from * FPS)} muted style={{ width: 1920, height: 3413 }} /></div>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 80% 75% at 50% 50%, rgba(0,0,0,0) 60%, rgba(0,0,0,0.4) 100%)" }} />
  </AbsoluteFill>; };

// ---------- stickman props ----------
export const FY = 980; export const standY = (R: number) => FY + 40 - 1.85 * R;
export const Kiosk: React.FC<{ c?: string; dusty?: boolean; s?: number }> = ({ c = "#3d8ad6", dusty, s = 0 }) => <g>
  <rect x={-90} y={-300} width={180} height={300} rx={18} fill={dusty ? "#9a9488" : c} stroke={INK} strokeWidth={8} />
  <rect x={-62} y={-260} width={124} height={90} rx={10} fill={dusty ? "#5a564e" : "#bfe9ff"} stroke={INK} strokeWidth={6} />
  {!dusty && <rect x={-62} y={-260} width={124} height={90} rx={10} fill="#fff" opacity={0.25 + 0.2 * Math.sin(s * 5)} />}
  <rect x={-20} y={-140} width={40} height={10} rx={4} fill={INK} /><rect x={-50} y={-80} width={100} height={40} rx={8} fill={dusty ? "#6a655c" : "#1d2a3a"} stroke={INK} strokeWidth={5} />
  {dusty && <><path d="M-90,-300 q40,30 60,0 M90,-300 q-40,30 -60,0 M-90,-300 l50,50 M90,-300 l-50,50" stroke="#e8e4da" strokeWidth={3} fill="none" opacity={0.8} />{Array.from({ length: 12 }, (_, i) => <circle key={i} cx={-80 + rnd(i) * 160} cy={-290 + rnd(i + 3) * 280} r={3} fill="#cfc8b8" opacity={0.7} />)}</>}</g>;
export const Jug: React.FC = () => <g><path d="M-55,-120 Q-60,-150 -30,-160 L-22,-190 L22,-190 L30,-160 Q60,-150 55,-120 L55,40 Q55,60 35,60 L-35,60 Q-55,60 -55,40Z" fill="#9fd4ff" stroke={INK} strokeWidth={7} strokeLinejoin="round" /><rect x={-26} y={-212} width={52} height={24} rx={6} fill="#3d8ad6" stroke={INK} strokeWidth={6} /><path d="M-30,-100 L-30,20" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.6} /></g>;
export const BarIcon: React.FC<{ c: string }> = ({ c }) => <g><rect x={-130} y={-220} width={260} height={220} fill={c} stroke={INK} strokeWidth={8} /><path d="M-150,-220 L150,-220 L130,-270 L-130,-270Z" fill="#e8344a" stroke={INK} strokeWidth={8} strokeLinejoin="round" /><rect x={-40} y={-120} width={80} height={120} fill="#5a3a24" stroke={INK} strokeWidth={6} /><rect x={-110} y={-190} width={60} height={50} fill="#ffe08a" stroke={INK} strokeWidth={5} /><rect x={50} y={-190} width={60} height={50} fill="#ffe08a" stroke={INK} strokeWidth={5} /></g>;
export const Battery: React.FC = () => <g><rect x={-40} y={-70} width={80} height={140} rx={14} fill="#2a2a30" stroke={INK} strokeWidth={6} /><rect x={-26} y={-50} width={52} height={60} rx={6} fill="#5fd38a" /><circle cx={0} cy={40} r={8} fill="#9aa" /></g>;
export const Rocket: React.FC = () => <g><ellipse cx={0} cy={-120} rx={110} ry={60} fill="#e8344a" stroke={INK} strokeWidth={8} /><circle cx={30} cy={-130} r={26} fill="#bfe9ff" stroke={INK} strokeWidth={6} /><path d="M-110,-120 L-160,-170 L-140,-110Z" fill="#ffcf3f" stroke={INK} strokeWidth={6} /><rect x={-20} y={-70} width={40} height={60} fill="#555" stroke={INK} strokeWidth={6} /><rect x={-80} y={-14} width={160} height={24} rx={8} fill="#3d8ad6" stroke={INK} strokeWidth={6} /></g>;
export const Lockers: React.FC = () => <g>{[0, 1, 2].map((c) => [0, 1].map((r) => <rect key={`${c}${r}`} x={-120 + c * 80} y={-280 + r * 140} width={80} height={140} fill="#d9c49a" stroke={INK} strokeWidth={6} />))}<rect x={-30} y={-250} width={60} height={40} rx={6} fill="#1d2a3a" stroke={INK} strokeWidth={4} /></g>;
export const Chair: React.FC = () => <g><path d="M-90,0 L-90,-120 Q-90,-300 0,-310 Q90,-300 90,-120 L90,0Z" fill="#2a2a30" stroke={INK} strokeWidth={8} /><rect x={-120} y={-150} width={50} height={120} rx={18} fill="#3a3a44" stroke={INK} strokeWidth={6} /><rect x={70} y={-150} width={50} height={120} rx={18} fill="#3a3a44" stroke={INK} strokeWidth={6} /><path d="M-90,0 L120,40 L120,80 L-90,40Z" fill="#3a3a44" stroke={INK} strokeWidth={6} /><rect x={-60} y={-260} width={120} height={70} rx={20} fill="#4a4a54" /></g>;
export const PennyMachine: React.FC<{ s?: number }> = ({ s = 0 }) => <g><rect x={-90} y={-320} width={180} height={320} rx={14} fill="#b8823a" stroke={INK} strokeWidth={8} /><rect x={-60} y={-280} width={120} height={80} rx={8} fill="#f4e6c0" stroke={INK} strokeWidth={6} /><circle cx={0} cy={-130} r={46} fill="#8a5a24" stroke={INK} strokeWidth={6} /><g transform={`translate(0,-130) rotate(${s * 120})`}><line x1={0} y1={0} x2={70} y2={0} stroke={INK} strokeWidth={10} strokeLinecap="round" /><circle cx={78} cy={0} r={14} fill="#e8344a" stroke={INK} strokeWidth={5} /></g><rect x={-30} y={-50} width={60} height={20} rx={6} fill={INK} /></g>;
export const Penny: React.FC<{ long?: boolean }> = ({ long }) => <g><ellipse rx={long ? 70 : 42} ry={42} fill="#c87a3a" stroke={INK} strokeWidth={6} /><ellipse rx={long ? 52 : 30} ry={30} fill="none" stroke="#8a4a1a" strokeWidth={4} /></g>;
export const Van: React.FC = () => <g><path d="M-120,-20 L-120,-110 Q-120,-130 -100,-130 L40,-130 L90,-80 L120,-70 L120,-20Z" fill="#f4f1ea" stroke={INK} strokeWidth={7} strokeLinejoin="round" /><path d="M48,-118 L84,-82 L48,-82Z" fill="#bfe9ff" stroke={INK} strokeWidth={5} /><circle cx={-70} cy={-16} r={24} fill="#2a2a30" stroke={INK} strokeWidth={6} /><circle cx={70} cy={-16} r={24} fill="#2a2a30" stroke={INK} strokeWidth={6} /></g>;
export const Phone: React.FC<{ pct?: number }> = ({ pct = 0.8 }) => <g><rect x={-55} y={-100} width={110} height={200} rx={16} fill="#2a2a30" stroke={INK} strokeWidth={7} /><rect x={-42} y={-82} width={84} height={160} rx={8} fill="#1d2a3a" /><rect x={-20} y={-30} width={40} height={70} rx={6} fill="none" stroke="#fff" strokeWidth={5} /><rect x={-14} y={40 - 58 * pct} width={28} height={58 * pct} rx={3} fill={pct < 0.2 ? "#e8344a" : "#5fd38a"} /></g>;
export const Card: React.FC = () => <g><rect x={-90} y={-56} width={180} height={112} rx={14} fill="#3d8ad6" stroke={INK} strokeWidth={7} /><rect x={-64} y={-24} width={40} height={30} rx={5} fill="#ffcf3f" stroke={INK} strokeWidth={4} /><rect x={-64} y={24} width={110} height={10} rx={4} fill="#fff" opacity={0.7} /></g>;
export const CoinBurst: React.FC<{ s: number; t: number; x: number; y: number }> = ({ s, t, x, y }) => <g>{Array.from({ length: 6 }, (_, i) => { const k = pr(s, t + i * 0.08, 0.7); if (k <= 0 || k >= 1) return null; const a = -Math.PI / 2 + (i - 2.5) * 0.35;
  return <g key={i} transform={`translate(${x + Math.cos(a) * 220 * k},${y + Math.sin(a) * 260 * k + 300 * k * k}) scale(0.7)`} opacity={1 - k * 0.6}><Coin r={30} /></g>; })}</g>;
export const Big: React.FC<{ s: number; t: number; x: number; y: number; text: string; size?: number; c?: string }> = ({ s, t, x, y, text: t0, size: z0 = 120, c = "#ffcf3f" }) => { if (s < t) return null; const text = tr(t0); const size = Math.min(z0, 1700 / Math.max(1, text.length * 0.62));
  return <g transform={`translate(${x},${y}) scale(${pop(s, t)})`}><text textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={size} fill={c} stroke={INK} strokeWidth={size / 7} paintOrder="stroke" strokeLinejoin="round">{text}</text></g>; };
export const ClockLbl: React.FC<{ s: number; t: number; x: number; y: number; label: string }> = ({ s, t, x, y, label }) => s < t ? null :
  <g transform={`translate(${x},${y}) scale(${pop(s, t)})`}><Clock s={s} r={120} speed={1.5} /><g transform="translate(0,190)"><Label text={label} size={60} /></g></g>;
export const DActor: React.FC<{ x: number; y?: number; poses: [number, string][]; exprs: [number, any][]; id: string; flip?: boolean; R?: number }> = (p) =>
  <Actor x={p.x} y={p.y ?? standY(p.R ?? 150)} R={p.R ?? 150} L={DAVID_S} poses={p.poses} exprs={p.exprs} rim="#ffe08a" id={p.id} flip={p.flip} />;
/** generic sticker chip with icon + text */
export const Chip: React.FC<{ s: number; t: number; x: number; y: number; text: string; c?: string; icon?: React.ReactNode; w?: number }> = ({ s, t, x, y, text: t0, c = "#fff6dc", icon, w }) => { if (s < t) return null; const text = tr(t0); const W = w ?? Math.max(360, text.length * 30 + (icon ? 150 : 70));
  return <g transform={`translate(${x},${y}) scale(${pop(s, t)})`}><rect x={-W / 2 + 6} y={-50} width={W} height={100} rx={22} fill="#000" opacity={0.25} /><rect x={-W / 2} y={-56} width={W} height={100} rx={22} fill={c} stroke={INK} strokeWidth={7} />
    {icon && <g transform={`translate(${-W / 2 + 60},-6) scale(0.38)`}>{icon}</g>}<text x={icon ? 40 : 0} y={6} textAnchor="middle" dominantBaseline="middle" fontFamily={S.bold} fontWeight={900} fontSize={Math.min(46, (W - (icon ? 140 : 70)) / (text.length * 0.7))} fill={INK}>{text}</text></g>; };
export const Donut: React.FC<{ s: number; t: number; x: number; y: number; pct: number; label: string; c?: string; r?: number }> = ({ s, t, x, y, pct, label, c = "#e8344a", r = 170 }) => { if (s < t) return null; const k = pr(s, t, 0.9); const C = 2 * Math.PI * r;
  return <g transform={`translate(${x},${y})`}><circle r={r} fill="#fff6dc" stroke={INK} strokeWidth={8} /><circle r={r - 34} fill="none" stroke="#e8e0cc" strokeWidth={60} /><circle r={r - 34} fill="none" stroke={c} strokeWidth={60} strokeDasharray={`${(C * (r - 34) / r) * pct * k} 9999`} transform="rotate(-90)" /><circle r={r - 66} fill="#fff6dc" stroke={INK} strokeWidth={6} />
    <text y={20} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={64} fill={INK}>{tr(label)}</text></g>; };
export const TitleCard: React.FC<{ s: number; t: number; n: number; name: string; icon: React.ReactNode; c1: string; c2: string }> = ({ s, t, n, name, icon, c1, c2 }) => <Cam keys={[{ t, x: 960, y: 540, z: 1.12 }, { t: t + 3, x: 960, y: 540, z: 1.0 }]}><Board s={s} c1={c1} c2={c2} />
  <Layer><g transform={`translate(560,560) scale(${1.6 * pop(s, t + 0.1)}) rotate(${Math.sin(s * 2) * 3})`}>{icon}</g>
    <g transform={`translate(1240,420) scale(${pop(s, t + 0.25)})`}><circle r={110} fill="#ffcf3f" stroke={INK} strokeWidth={10} /><text y={40} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={130} fill={INK}>{n}</text></g>
    <Big s={s} t={t + 0.45} x={1240} y={680} text={name} size={88} c="#fff" /></Layer></Cam>;
/** arcade boxing machine (ES version, machine 2). old = 1900s wood + dial. hit = time of a punch (bag swings), score = text on screen */
export const BoxMachine: React.FC<{ s?: number; hit?: number; score?: string; old?: boolean }> = ({ s = 0, hit = -99, score, old }) => {
  const k = (s - hit) / 0.9; const sw = k > 0 && k < 1 ? -62 * Math.sin(k * Math.PI) * (1 - k * 0.6) : Math.sin(s * 1.3) * 2;
  const body = old ? "#8a5a30" : "#e8344a", trim = old ? "#5a3818" : "#ffcf3f";
  return <g>
    <rect x={-100} y={-470} width={200} height={470} rx={old ? 6 : 20} fill={body} stroke={INK} strokeWidth={8} />
    <rect x={-120} y={-30} width={240} height={30} rx={8} fill={trim} stroke={INK} strokeWidth={7} />
    {old ? <g transform="translate(0,-385)"><circle r={66} fill="#f4e6c0" stroke={INK} strokeWidth={7} />{Array.from({ length: 9 }, (_, i) => { const a = Math.PI * (0.8 + i * 0.175); return <line key={i} x1={Math.cos(a) * 46} y1={Math.sin(a) * 46} x2={Math.cos(a) * 58} y2={Math.sin(a) * 58} stroke={INK} strokeWidth={4} />; })}
      <line x1={0} y1={0} x2={Math.cos(Math.PI * (0.85 + 1.3 * Math.max(0, Math.min(1, k > 0 ? Math.sin(Math.min(1, k) * Math.PI / 2) : 0)))) * 50} y2={Math.sin(Math.PI * (0.85 + 1.3 * Math.max(0, Math.min(1, k > 0 ? Math.sin(Math.min(1, k) * Math.PI / 2) : 0)))) * 50} stroke="#e8344a" strokeWidth={7} strokeLinecap="round" /><circle r={9} fill={INK} /></g>
      : <g><rect x={-78} y={-440} width={156} height={100} rx={12} fill="#111a2a" stroke={INK} strokeWidth={6} />
        {score && <text x={0} y={-372} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={58} fill="#ffcf3f">{score}</text>}
        {Array.from({ length: 5 }, (_, i) => <circle key={i} cx={-64 + i * 32} cy={-320} r={10} fill={["#ffcf3f", "#5fd38a", "#7fc8ff", "#ff7a9a", "#ffcf3f"][i]} stroke={INK} strokeWidth={4} opacity={0.5 + 0.5 * Math.abs(Math.sin(s * 4 + i))} />)}</g>}
    <rect x={-14} y={-300} width={28} height={50} fill="#555" stroke={INK} strokeWidth={6} />
    <g transform={`translate(0,-252) rotate(${sw})`}><rect x={-9} y={0} width={18} height={44} fill="#777" stroke={INK} strokeWidth={5} />
      <ellipse cx={0} cy={118} rx={58} ry={78} fill={old ? "#6a3a1a" : "#c0392b"} stroke={INK} strokeWidth={8} /><path d="M-30,80 Q-40,118 -30,156" stroke="#fff" strokeWidth={6} fill="none" opacity={0.35} /></g>
    <rect x={-40} y={-120} width={80} height={16} rx={6} fill={INK} />
  </g>; };
/** boxing glove icon */
export const Glove: React.FC<{ c?: string }> = ({ c = "#e8344a" }) => <g><path d="M-70,40 L-70,-40 Q-70,-110 0,-110 Q80,-110 80,-30 Q80,30 40,50 L-30,50Z" fill={c} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
  <path d="M-70,-10 Q-110,-20 -100,30 Q-90,60 -60,50" fill={c} stroke={INK} strokeWidth={8} /><rect x={-60} y={50} width={100} height={50} rx={10} fill="#fff6dc" stroke={INK} strokeWidth={8} /></g>;
