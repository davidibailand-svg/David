// STICKMAN standard kit (v2, approved 2026-12-04 with the 30 s movie-theater test, src/videos/cines-test/MovieTest.tsx).
// Use these building blocks for every STICKMAN video: layered saturated backgrounds, animated lights, parallax Cam,
// pop-in titles, rim-lit flat characters and a clean SFX timeline tied to on-screen events.
import React from "react";
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { clamp, eout, S } from "./core";

export const FPS = 30;
export const INK = "#17151a";
/** saturated palette (night purple, warm stand, cool blues, neon accents) */
export const PAL = {
  night: ["#140b3a", "#3b1a6e", "#c2407a"], warm: ["#ff7a3d", "#e2365a", "#7a1f5e"], cool: ["#4b6ae0", "#1c1550"], teal: ["#2fb8a8", "#1f5f8a"],
  gold: "#ffcf3f", money: "#2fd17a", red: "#e8344a", pink: "#ff4fd8", cyan: "#3dd6f5", cream: "#fff6dc",
};
/** brand narrator (navy suit, blue tie) — keep as the channel's recurring character */
export const HERO_LOOK = { hair: "swoop", hairColor: "#3b2a20", hairLight: "#5a4030", outfit: "suit", hoodie: ["#26386b", "#1b2a54", "#34498a"], shirt: "#ffffff", tie: "#3d8ad6" } as const;

export const useT = () => { const f = useCurrentFrame() / FPS; const w = (globalThis as any).__UBWARP as ((t: number) => number) | undefined; return w ? w(f) : f; };
export const pr = (s: number, t: number, d = 0.35, e = eout) => interpolate(s, [t, t + d], [0, 1], { ...clamp, easing: e });
/** overshoot pop-in used for every element that appears */
export const pop = (s: number, t: number) => interpolate(s, [t, t + 0.12, t + 0.26], [0, 1.18, 1], clamp);
/** deterministic pseudo-random (stars, windows, particles) */
export const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
/** neck y so a flat (bust) character sinks just below the floor line; draw the floor AFTER the character */
export const stand = (R: number, floor = 900) => floor + 40 - 1.85 * R;

/** full-frame svg layer. ALWAYS use this inside <Cam>: stacked svgs need left/top 0 or they fall out of frame */
export const Layer: React.FC<{ children: React.ReactNode }> = ({ children }) =>
  <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>{children}</svg>;
export const Glow: React.FC<{ cx: number; cy: number; r: number; color: string; o?: number }> = ({ cx, cy, r, color, o = 0.5 }) =>
  <circle cx={cx} cy={cy} r={r} fill={color} opacity={o} style={{ filter: `blur(${r * 0.35}px)` }} />;
/** big bold title with thick outline + drop shadow */
export const Title: React.FC<{ x: number; y: number; size: number; s: number; t: number; children: React.ReactNode; color?: string; rot?: number }> = ({ x, y, size, s, t, children, color = "#fff", rot = 0 }) =>
  s < t ? null : <text x={x} y={y} fontFamily={S.bold} fontWeight={900} fontSize={size} textAnchor="middle" fill={color} stroke={INK} strokeWidth={size * 0.14} paintOrder="stroke" strokeLinejoin="round"
    transform={`rotate(${rot} ${x} ${y}) translate(${x} ${y}) scale(${pop(s, t)}) translate(${-x} ${-y})`} style={{ filter: "drop-shadow(0 8px 0 rgba(0,0,0,0.35))" }}>{children}</text>;
/** handwritten caption (Kalam) */
export const Hand: React.FC<{ x: number; y: number; size: number; s: number; t: number; children: React.ReactNode; color?: string; rot?: number }> = ({ x, y, size, s, t, children, color = "#fff", rot = 0 }) =>
  s < t ? null : <text x={x} y={y} fontFamily={S.hand} fontWeight={700} fontSize={size} textAnchor="middle" fill={color} stroke={INK} strokeWidth={size * 0.1} paintOrder="stroke"
    transform={`rotate(${rot} ${x} ${y}) translate(${x} ${y}) scale(${pop(s, t)}) translate(${-x} ${-y})`}>{children}</text>;
/** animated chase bulbs along a rectangle (marquees, signs, title cards) */
export const Bulbs: React.FC<{ s: number; x: number; y: number; w: number; h: number; n?: number; speed?: number }> = ({ s, x, y, w, h, n = 56, speed = 10 }) => {
  const per = 2 * (w + h);
  return <g>{Array.from({ length: n }, (_, i) => { let d = (i / n) * per, px = x, py = y;
    if (d < w) px += d; else if (d < w + h) { px += w; py += d - w; } else if (d < 2 * w + h) { px += w - (d - w - h); py += h; } else py += h - (d - 2 * w - h);
    const on = (i + Math.floor(s * speed)) % 3 === 0;
    return <g key={i}><circle cx={px} cy={py} r={10} fill={on ? "#fff4b0" : "#8a6a2a"} stroke={INK} strokeWidth={3} />{on && <Glow cx={px} cy={py} r={22} color="#ffdf6b" o={0.6} />}</g>; })}</g>; };
/** twinkling stars */
export const Stars: React.FC<{ s: number; n?: number; h?: number }> = ({ s, n = 70, h = 420 }) =>
  <g>{Array.from({ length: n }, (_, i) => <circle key={i} cx={rnd(i) * 1920} cy={rnd(i + 99) * h} r={1.5 + rnd(i + 7) * 2.5} fill="#fff" opacity={0.35 + 0.65 * Math.abs(Math.sin(s * (1 + rnd(i) * 3) + i))} />)}</g>;
/** lit city skyline (put inside <Depth d={3}> for parallax) */
export const Skyline: React.FC<{ base?: number; color?: string }> = ({ base = 760, color = "#2a1450" }) =>
  <g>{Array.from({ length: 16 }, (_, i) => { const x = -200 + i * 150, h = 260 + rnd(i + 3) * 300; return <g key={i}><rect x={x} y={base - h} width={130} height={h} fill={color} />
    {Array.from({ length: 12 }, (_, k) => <rect key={k} x={x + 18 + (k % 3) * 36} y={base + 30 - h + Math.floor(k / 3) * 60} width={20} height={30} fill="#ffcf6b" opacity={rnd(i * 13 + k) > 0.45 ? 0.85 : 0.15} />)}</g>; })}</g>;
/** soft light beams from the ceiling */
export const Beams: React.FC<{ s: number; xs?: number[]; floor?: number }> = ({ s, xs = [300, 760, 1220, 1680], floor = 880 }) =>
  <g>{xs.map((x, i) => <polygon key={x} points={`${x - 40},0 ${x + 40},0 ${x + 220},${floor} ${x - 220},${floor}`} fill="#fff6c8" opacity={0.08 + 0.04 * Math.sin(s * 2 + i)} />)}</g>;

/** SFX timeline: [start s, file in public/sfx_foley, volume, optional end s => looped bed with fades]. Gain keeps effects under the voice. */
export type Sfx = [number, string, number, number?];
export const SfxTrack: React.FC<{ list: Sfx[]; gain?: number; map?: (t: number) => number }> = ({ list, gain = 0.5, map = (t) => t }) =>
  <>{list.map(([t0, n, v, e0], i) => { const t = map(t0), e = e0 !== undefined ? map(e0) : undefined; const len = e ? Math.round((e - t) * FPS) : undefined;
    return <Sequence key={i} from={Math.round(t * FPS)} durationInFrames={len}>
      <Audio src={staticFile(`sfx_foley/${n}.wav`)} volume={(f) => v * gain * (len ? Math.min(1, f / 10, (len - f) / 15) : 1)} loop={!!e} /></Sequence>; })}</>;
/** soft vignette finish */
export const Vignette: React.FC = () => <AbsoluteFill style={{ pointerEvents: "none", background: "radial-gradient(ellipse 80% 75% at 50% 50%, rgba(0,0,0,0) 60%, rgba(0,0,0,0.35) 100%)" }} />;
