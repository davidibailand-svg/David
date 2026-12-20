// 55 s test — MIXED format: Google Flow illustrations (~60%) with constant Ken Burns motion,
// STICKMAN explainer beats for numbers (Spanish text), real footage cropped to 16:9.
import React from "react";
import { AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame, interpolate, Easing } from "remotion";
import { Cam, S } from "../../styles/stickstory/core";
import { Layer, INK, pop, pr, rnd } from "../../styles/stickstory/stickmanKit";
import { Actor } from "../cines/sets";
import { Board, Coin, Clock, Label, T, Cross } from "../maquinas/kit";
import type { Look2 } from "../../styles/stickstory/rig2";

const FPS = 30; export const MIX_DUR = 55.4;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const eio = Easing.inOut(Easing.cubic);
const DAVID_S: Look2 = { hair: "swoop", hairColor: "#c9c9cf", hairLight: "#ececf0", outfit: "suit", hoodie: ["#26386b", "#1b2a54", "#34498a"], shirt: "#ffffff", tie: "#b8322a", wrinkles: true };

// ---------- Flow illustration with constant motion ----------
type KB = { z0: number; z1: number; x0: number; x1: number; y0: number; y1: number; r0?: number; r1?: number };
/** motion presets — every Flow shot uses a different move + easing so cuts never look templated */
export type Mv = "push" | "pull" | "panL" | "panR" | "tiltUp" | "tiltDown" | "diag" | "punch" | "drift" | "arc" | "reveal" | "snapPan";
const MV: Record<Mv, { kb: KB; ease: (t: number) => number }> = {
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
const Flow: React.FC<{ s: number; a: number; b: number; src: string; kb?: KB; mv?: Mv; fx?: "dust" | "flicker" | "rain" | "glow" }> = ({ s, a, b, src, kb: kb0, mv, fx }) => {
  const P = mv ? MV[mv] : { kb: kb0!, ease: eio }; const kb = kb0 && mv ? { ...P.kb, ...kb0 } : P.kb;
  const k = P.ease(interpolate(s, [a, b], [0, 1], clamp)); const L = (p: number, q: number) => p + (q - p) * k;
  const z = L(kb.z0, kb.z1), x = L(kb.x0, kb.x1), y = L(kb.y0, kb.y1), r = L(kb.r0 ?? 0, kb.r1 ?? 0);
  const fl = fx === "flicker" ? 0.9 + 0.1 * Math.sin(s * 37) * Math.sin(s * 11) : 1;
  return <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
    <AbsoluteFill style={{ transform: `scale(${z}) translate(${x}px,${y}px) rotate(${r}deg)`, filter: `brightness(${fl})` }}><Img src={staticFile(`mixto/${src}`)} style={{ width: "100%", height: "100%", objectFit: "cover" }} /></AbsoluteFill>
    {(fx === "dust" || fx === "flicker") && <svg width={1920} height={1080} style={{ position: "absolute" }}>{Array.from({ length: 34 }, (_, i) => <circle key={i} cx={(rnd(i) * 1920 + s * (10 + rnd(i + 2) * 20)) % 1920} cy={(rnd(i + 5) * 1080 + Math.sin(s * 0.8 + i) * 25)} r={1.5 + rnd(i + 9) * 2.5} fill="#fff4d8" opacity={0.15 + 0.15 * Math.sin(s * 1.6 + i)} />)}</svg>}
    {fx === "rain" && <svg width={1920} height={1080} style={{ position: "absolute" }}>{Array.from({ length: 90 }, (_, i) => { const xx = rnd(i) * 2100, sp = 1000 + rnd(i + 3) * 500, yy = ((rnd(i + 7) * 1200 + s * sp) % 1200) - 100; return <line key={i} x1={xx} y1={yy} x2={xx - 12} y2={yy + 38} stroke="#cfe0f0" strokeWidth={2} opacity={0.35} />; })}</svg>}
    {fx === "glow" && <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 30%, rgba(255,240,200,0.18), rgba(0,0,0,0) 55%)", opacity: 0.7 + 0.3 * Math.sin(s * 2) }} />}
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 80% 75% at 50% 50%, rgba(0,0,0,0) 60%, rgba(0,0,0,0.45) 100%)" }} />
  </AbsoluteFill>; };

// ---------- real footage (vertical source → 16:9 crop window) ----------
const Real: React.FC<{ s: number; a: number; b: number; src: string; from: number; cropY: number }> = ({ s, a, b, src, from, cropY }) => {
  const k = interpolate(s, [a, b], [0, 1], clamp); const z = 1.04 + 0.08 * k;
  return <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 3413, transform: `scale(${z}) translateY(${-cropY}px)`, transformOrigin: "50% 15%" }}>
      <OffthreadVideo src={staticFile(`mixto/${src}`)} startFrom={Math.round(from * FPS)} muted style={{ width: 1920, height: 3413 }} /></div>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 80% 75% at 50% 50%, rgba(0,0,0,0) 60%, rgba(0,0,0,0.4) 100%)" }} />
  </AbsoluteFill>; };

// ---------- stickman props ----------
const Kiosk: React.FC<{ c?: string; dusty?: boolean; s?: number }> = ({ c = "#3d8ad6", dusty, s = 0 }) => <g>
  <rect x={-90} y={-300} width={180} height={300} rx={18} fill={dusty ? "#9a9488" : c} stroke={INK} strokeWidth={8} />
  <rect x={-62} y={-260} width={124} height={90} rx={10} fill={dusty ? "#5a564e" : "#bfe9ff"} stroke={INK} strokeWidth={6} />
  {!dusty && <rect x={-62} y={-260} width={124} height={90} rx={10} fill="#fff" opacity={0.25 + 0.2 * Math.sin(s * 5)} />}
  <rect x={-20} y={-140} width={40} height={10} rx={4} fill={INK} /><rect x={-50} y={-80} width={100} height={40} rx={8} fill={dusty ? "#6a655c" : "#1d2a3a"} stroke={INK} strokeWidth={5} />
  {dusty && <><path d="M-90,-300 q40,30 60,0 M90,-300 q-40,30 -60,0 M-90,-300 l50,50 M90,-300 l-50,50" stroke="#e8e4da" strokeWidth={3} fill="none" opacity={0.8} />{Array.from({ length: 12 }, (_, i) => <circle key={i} cx={-80 + rnd(i) * 160} cy={-290 + rnd(i + 3) * 280} r={3} fill="#cfc8b8" opacity={0.7} />)}</>}</g>;
const Jug: React.FC = () => <g><path d="M-55,-120 Q-60,-150 -30,-160 L-22,-190 L22,-190 L30,-160 Q60,-150 55,-120 L55,40 Q55,60 35,60 L-35,60 Q-55,60 -55,40Z" fill="#9fd4ff" stroke={INK} strokeWidth={7} strokeLinejoin="round" /><rect x={-26} y={-212} width={52} height={24} rx={6} fill="#3d8ad6" stroke={INK} strokeWidth={6} /><path d="M-30,-100 L-30,20" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.6} /></g>;
const BarIcon: React.FC<{ c: string }> = ({ c }) => <g><rect x={-130} y={-220} width={260} height={220} fill={c} stroke={INK} strokeWidth={8} /><path d="M-150,-220 L150,-220 L130,-270 L-130,-270Z" fill="#e8344a" stroke={INK} strokeWidth={8} strokeLinejoin="round" /><rect x={-40} y={-120} width={80} height={120} fill="#5a3a24" stroke={INK} strokeWidth={6} /><rect x={-110} y={-190} width={60} height={50} fill="#ffe08a" stroke={INK} strokeWidth={5} /><rect x={50} y={-190} width={60} height={50} fill="#ffe08a" stroke={INK} strokeWidth={5} /></g>;
const Battery: React.FC = () => <g><rect x={-40} y={-70} width={80} height={140} rx={14} fill="#2a2a30" stroke={INK} strokeWidth={6} /><rect x={-26} y={-50} width={52} height={60} rx={6} fill="#5fd38a" /><circle cx={0} cy={40} r={8} fill="#9aa" /></g>;
const Rocket: React.FC = () => <g><ellipse cx={0} cy={-120} rx={110} ry={60} fill="#e8344a" stroke={INK} strokeWidth={8} /><circle cx={30} cy={-130} r={26} fill="#bfe9ff" stroke={INK} strokeWidth={6} /><path d="M-110,-120 L-160,-170 L-140,-110Z" fill="#ffcf3f" stroke={INK} strokeWidth={6} /><rect x={-20} y={-70} width={40} height={60} fill="#555" stroke={INK} strokeWidth={6} /><rect x={-80} y={-14} width={160} height={24} rx={8} fill="#3d8ad6" stroke={INK} strokeWidth={6} /></g>;
const Lockers: React.FC = () => <g>{[0, 1, 2].map((c) => [0, 1].map((r) => <rect key={`${c}${r}`} x={-120 + c * 80} y={-280 + r * 140} width={80} height={140} fill="#d9c49a" stroke={INK} strokeWidth={6} />))}<rect x={-30} y={-250} width={60} height={40} rx={6} fill="#1d2a3a" stroke={INK} strokeWidth={4} /></g>;
const CoinBurst: React.FC<{ s: number; t: number; x: number; y: number }> = ({ s, t, x, y }) => <g>{Array.from({ length: 6 }, (_, i) => { const k = pr(s, t + i * 0.08, 0.7); if (k <= 0 || k >= 1) return null; const a = -Math.PI / 2 + (i - 2.5) * 0.35;
  return <g key={i} transform={`translate(${x + Math.cos(a) * 220 * k},${y + Math.sin(a) * 260 * k + 300 * k * k}) scale(0.7)`} opacity={1 - k * 0.6}><Coin r={30} /></g>; })}</g>;
const Big: React.FC<{ s: number; t: number; x: number; y: number; text: string; size?: number; c?: string }> = ({ s, t, x, y, text, size = 120, c = "#ffcf3f" }) => s < t ? null :
  <g transform={`translate(${x},${y}) scale(${pop(s, t)})`}><text textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={size} fill={c} stroke={INK} strokeWidth={size / 7} paintOrder="stroke" strokeLinejoin="round">{text}</text></g>;
const ClockLbl: React.FC<{ s: number; t: number; x: number; y: number; label: string }> = ({ s, t, x, y, label }) => s < t ? null :
  <g transform={`translate(${x},${y}) scale(${pop(s, t)})`}><Clock s={s} r={120} speed={1.5} /><g transform="translate(0,190)"><Label text={label} size={60} /></g></g>;
const DActor: React.FC<{ x: number; y: number; poses: [number, string][]; exprs: [number, any][]; id: string; flip?: boolean; R?: number }> = (p) =>
  <Actor x={p.x} y={p.y} R={p.R ?? 105} L={DAVID_S} poses={p.poses} exprs={p.exprs} rim="#ffe08a" id={p.id} flip={p.flip} />;
const FY = 980; const standY = (R: number) => FY + 40 - 1.85 * R;

// ---------- shot list (global seconds; cut ≈ every 2–4 s) ----------
type Sh = { a: number; tr?: "whip" | "flash" | "cut"; el: (s: number, b: number) => React.ReactNode };
const SH: Sh[] = [
  { a: 0, el: (s, b) => <Flow s={s} a={0} b={b} src="flow1.jpg" mv="reveal" fx="dust" /> },
  { a: 3.85, tr: "whip", el: (s, b) => <Flow s={s} a={3.85} b={b} src="flow2.jpg" mv="panR" fx="flicker" /> },
  { a: 8.0, tr: "cut", el: (s, b) => <Flow s={s} a={8.0} b={b} src="flow1.jpg" kb={{ z0: 1.6, z1: 2.3, x0: -250, x1: -330, y0: -110, y1: -150 }} fx="glow" /> },
  { a: 10.4, tr: "flash", el: (s) => <Cam keys={[{ t: 10.4, x: 960, y: 540, z: 1.08 }, { t: 13.8, x: 960, y: 540, z: 1.0 }]}><Board s={s} c1="#2a3a6a" c2="#0e1430" />
    <Layer><g transform={`translate(960,${FY - 40}) scale(1.75)`}><Kiosk s={s} c="#ff9a3d" /></g><CoinBurst s={s} t={10.6} x={960} y={FY - 480} />
      <Big s={s} t={11.0} x={960} y={300} text="$10" size={190} /><ClockLbl s={s} t={10.5} x={360} y={430} label="3:00 AM" />
      {s > 12.2 && <g transform={`translate(1560,520) scale(${pop(s, 12.2)})`}><circle r={110} fill="#fff6dc" stroke={INK} strokeWidth={8} /><circle cy={-30} r={34} fill="#ffdcb4" stroke={INK} strokeWidth={6} /><path d="M-50,60 Q0,0 50,60Z" fill="#7fc8ff" stroke={INK} strokeWidth={6} /><g transform="translate(0,170)"><Label text="0 EMPLEADOS" c="#e8344a" tc="#fff" size={42} /></g></g>}
      <Cross s={s} t={12.6} x={1560} y={520} r={90} /></Layer></Cam> },
  { a: 13.75, tr: "whip", el: (s, b) => <Flow s={s} a={13.75} b={b} src="flow3.jpg" mv="punch" fx="glow" /> },
  { a: 15.75, tr: "cut", el: (s, b) => <Real s={s} a={15.75} b={b} src="real1.mp4" from={2} cropY={300} /> },
  { a: 17.6, tr: "flash", el: (s) => <Cam keys={[{ t: 17.6, x: 960, y: 560, z: 1.06 }, { t: 20.2, x: 960, y: 540, z: 1.0 }]}><Board s={s} c1="#1f6aa5" c2="#0a2440" />
    <Layer>{[0, 1, 2, 3, 4].map((i) => s > 17.7 + i * 0.22 && <g key={i} transform={`translate(${520 + i * 220},${FY - 40}) scale(${1.45 * pop(s, 17.7 + i * 0.22)})`}><Jug /></g>)}
      <Big s={s} t={17.75} x={960} y={330} text={`${Math.min(5, Math.max(1, Math.floor((s - 17.7) / 0.22) + 1))} GARRAFONES`} size={100} c="#fff" />
      <ClockLbl s={s} t={18.6} x={1640} y={360} label="11:00 PM" /></Layer></Cam> },
  { a: 20.15, tr: "whip", el: (s, b) => <Flow s={s} a={20.15} b={b} src="flow4.jpg" mv="arc" fx="glow" /> },
  { a: 23.85, tr: "flash", el: (s) => { const k = interpolate(s, [24.3, 25.9], [0, 1], { ...clamp, easing: eio });
    return <Cam keys={[{ t: 23.85, x: 960, y: 560, z: 1.06 }, { t: 26.8, x: 960, y: 540, z: 1.0 }]}><Board s={s} c1="#6a3a8a" c2="#1e0e30" />
      <Layer><g transform={`translate(380,${FY - 40}) scale(1.45)`}><BarIcon c="#c98a4a" /></g><g transform={`translate(1540,${FY - 40}) scale(1.45)`}><BarIcon c="#7a9a5a" /></g>
        <path d={`M460,${FY - 330} Q960,${FY - 620} 1460,${FY - 330}`} stroke="#fff" strokeWidth={6} strokeDasharray="18 14" fill="none" opacity={0.8} />
        <g transform={`translate(${460 + 1000 * k},${FY - 330 - Math.sin(k * Math.PI) * 290}) scale(1.7) rotate(${k * 360})`}><Battery /></g>
        <Big s={s} t={24.6} x={960} y={250} text="3 HORAS" size={110} c="#fff" /><g transform={`translate(380,${FY + 40})`}><Label text="BAR 1" size={52} /></g><g transform={`translate(1540,${FY + 40})`}><Label text="BAR 2" size={52} /></g></Layer></Cam>; } },
  { a: 26.75, tr: "whip", el: (s, b) => <Flow s={s} a={26.75} b={b} src="flow5.jpg" mv="panL" fx="rain" /> },
  { a: 31.15, tr: "flash", el: (s) => <Cam keys={[{ t: 31.15, x: 960, y: 560, z: 1.08 }, { t: 33.8, x: 960, y: 540, z: 1.0 }]}><Board s={s} c1="#2a7a5a" c2="#0a2a1e" />
    <Layer><g transform={`translate(430,${FY - 40}) scale(1.5)`}><Rocket /></g><g transform={`translate(960,${FY - 40}) scale(1.45)`}><Kiosk s={s} /></g><g transform={`translate(1490,${FY - 40}) scale(1.45)`}><Lockers /></g>
      {[460, 960, 1460].map((x, i) => <g key={x}><CoinBurst s={s} t={31.6 + i * 0.25} x={x} y={FY - 420} /><Big s={s} t={31.7 + i * 0.25} x={x} y={FY - 560} text="+$" size={120} /></g>)}</Layer></Cam> },
  { a: 33.75, tr: "whip", el: (s, b) => <Flow s={s} a={33.75} b={b} src="flow6.jpg" mv="tiltUp" fx="glow" /> },
  { a: 37.9, tr: "whip", el: (s, b) => <Flow s={s} a={37.9} b={b} src="flow7.jpg" mv="push" kb={{ z0: 1.06, z1: 1.26, x0: 40, x1: 90, y0: 30, y1: 50 }} fx="dust" /> },
  { a: 40.35, tr: "flash", el: (s) => <Cam keys={[{ t: 40.35, x: 960, y: 560, z: 1.06 }, { t: 42.9, x: 1000, y: 540, z: 1.12 }]}><Board s={s} c1="#3a4a8a" c2="#121a3a" />
    <Layer><g transform={`translate(1320,${FY - 40}) scale(1.6)`}><Kiosk s={s} c="#5fd38a" /></g><DActor R={165} x={620} y={standY(165)} poses={[[0, "idle"], [40.8, "point"]]} exprs={[[0, "smirk"]]} id="mxd1" />
      <Big s={s} t={40.6} x={1320} y={280} text="¿100% SOLA?" size={110} c="#fff" /><Cross s={s} t={41.6} x={1320} y={FY - 290} r={190} /></Layer></Cam> },
  { a: 42.9, tr: "whip", el: (s, b) => <Flow s={s} a={42.9} b={b} src="flow8.jpg" mv="diag" fx="dust" /> },
  { a: 47.0, tr: "cut", el: (s, b) => <Real s={s} a={47.0} b={b} src="real3.mp4" from={3} cropY={1230} /> },
  { a: 48.85, tr: "flash", el: (s) => { const tilt = interpolate(s, [51.0, 51.8, 52.6], [0, -12, -10], clamp);
    return <Cam keys={[{ t: 48.85, x: 960, y: 560, z: 1.05 }, { t: 52.6, x: 960, y: 540, z: 1.0 }]}><Board s={s} c1="#7a5a2a" c2="#2a1a0a" />
      <Layer><rect x={940} y={510} width={40} height={430} fill="#c9a03a" stroke={INK} strokeWidth={6} /><path d="M860,960 L1060,960 L1010,930 L910,930Z" fill="#c9a03a" stroke={INK} strokeWidth={6} />
        <g transform={`translate(960,520) rotate(${tilt})`}><rect x={-520} y={-14} width={1040} height={28} rx={10} fill="#e0b85a" stroke={INK} strokeWidth={6} />
          <g transform={`translate(-430,${-14})`}><g transform={`rotate(${-tilt})`}><g transform="scale(1.2)"><Kiosk s={s} c="#5fd38a" /></g><g transform="translate(0,90)"><Label text="DEJA DINERO" c="#5fd38a" size={54} /></g><CoinBurst s={s} t={49.4} x={0} y={-260} /></g></g>
          <g transform={`translate(430,${-14})`}><g transform={`rotate(${-tilt})`}><g transform="scale(1.2)"><Kiosk dusty /></g>{s > 52.0 && <g transform="translate(0,90)"><Label text="SE LLENA DE POLVO" c="#cfc8b8" size={54} /></g>}</g></g></g>
</Layer></Cam>; } },
  { a: 52.55, tr: "cut", el: (s, b) => <Flow s={s} a={52.55} b={b} src="flow9.jpg" mv="pull" fx="flicker" /> },
];

export const MixTest: React.FC = () => { const f = useCurrentFrame(); const s = f / FPS;
  (globalThis as any).__RIG = "flat"; (globalThis as any).__UBWARP = undefined; (globalThis as any).__UBTR = undefined; (globalThis as any).__ES = undefined;
  let i = 0; for (let k = 0; k < SH.length; k++) if (SH[k].a <= s) i = k;
  const sh = SH[i], b = (SH[i + 1]?.a ?? MIX_DUR);
  const kk = Math.min(1, (s - sh.a) / 0.18);
  const style: React.CSSProperties = sh.tr === "whip" && kk < 1 ? { transform: `translateX(${(1 - kk) * 240}px)`, filter: `blur(${(1 - kk) * 14}px)` } : {};
  return <AbsoluteFill style={{ background: "#000" }}>
    <AbsoluteFill style={style}>{sh.el(s, b)}</AbsoluteFill>
    {sh.tr === "flash" && kk < 1 && <AbsoluteFill style={{ background: "#fff", opacity: (1 - kk) * 0.7 }} />}
    <Audio src={staticFile("mixto/vo.wav")} />
    <Sequence from={Math.round(10.6 * FPS)}><Audio src={staticFile("sfx_foley/kaching.wav")} volume={0.32} /></Sequence>
    <Sequence from={Math.round(31.6 * FPS)}><Audio src={staticFile("sfx_foley/coin_drop.wav")} volume={0.3} /></Sequence>
    <Sequence from={Math.round(41.6 * FPS)}><Audio src={staticFile("sfx_foley/stamp.wav")} volume={0.4} /></Sequence>
    <Sequence from={Math.round(12.6 * FPS)}><Audio src={staticFile("sfx_foley/stamp.wav")} volume={0.3} /></Sequence>
  </AbsoluteFill>; };
