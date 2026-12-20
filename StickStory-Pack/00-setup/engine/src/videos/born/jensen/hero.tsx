// VINTAGE COMIC v2 character — detailed chibi with eased poses, bent elbows, mitten hands, layered hair,
// shaded clothes, expressive eyes (iris + lids), anticipation/overshoot, walk bob and head life.
import React from "react";
import { INK } from "./kit";

export type HPose = "idle" | "wave" | "point" | "hold" | "scrub" | "present" | "cheer" | "think" | "hands" | "shrug" | "write" | "carry" | "hug" | "fist" | "sink";
export type HMood = "neutral" | "smile" | "happy" | "laugh" | "sad" | "worry" | "shock" | "focus" | "proud" | "tired";
export type HOutfit = "tee" | "apron" | "shirt90" | "leather" | "blouse" | "suit";
export type HHair = "kid" | "side" | "silver" | "bun" | "long" | "brownside";
export interface HeroP {
  s: number; x: number; y: number; sc?: number; flip?: boolean;
  age?: "kid" | "teen" | "adult"; hair?: HHair; outfit?: HOutfit; top?: string; pants?: string; skin?: string; glasses?: boolean;
  mood?: HMood | [number, HMood][]; poses?: [number, HPose][]; look?: number; tilt?: number; talk?: boolean; walk?: boolean; enter?: number; sweat?: boolean; ph?: number; item?: React.ReactNode; itemRot?: number;
}
// [L upper, L elbow bend, R upper, R elbow bend] in degrees; upper measured from straight down (outward +), bend adds forward/inward
const A: Record<HPose, [number, number, number, number]> = {
  idle: [10, 12, 10, 12], wave: [12, 10, 150, 35], point: [10, 12, 92, 4], hold: [38, 78, 38, 78], scrub: [30, 70, 58, 55], present: [12, 14, 74, 22],
  cheer: [158, 12, 158, 12], think: [12, 14, 34, 140], hands: [44, 96, 44, 96], shrug: [64, 112, 64, 112], write: [12, 14, 40, 88], carry: [26, 96, 26, 96],
  hug: [76, 104, 76, 104], fist: [10, 12, 120, 130], sink: [34, 64, 40, 60],
};
const backOut = (t: number) => { const c = 1.7; const u = t - 1; return 1 + (c + 1) * u * u * u + c * u * u; };
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const shade = (hex: string, k: number) => { const n = parseInt(hex.slice(1), 16); const f = (c: number) => Math.round(Math.max(0, Math.min(255, k < 0 ? c * (1 + k) : c + (255 - c) * k)));
  return `rgb(${f((n >> 16) & 255)},${f((n >> 8) & 255)},${f(n & 255)})`; };
let UID = 0;

export const Hero: React.FC<HeroP> = (p) => {
  const { s, x, y, sc = 1, flip, age = "adult", hair = "side", outfit = "tee", top = "#6a7d96", pants = "#3b3d4a", skin = "#f1c79e", glasses, look = 0, tilt = 0, talk, walk, enter, sweat, ph = 0, item, itemRot = 0 } = p;
  const id = `h${(UID = (UID + 1) % 100000)}`;
  const kid = age === "kid", teen = age === "teen";
  const hr = kid ? 98 : teen ? 92 : 90;
  const legH = kid ? 112 : teen ? 160 : 178, torsoH = kid ? 138 : teen ? 176 : 200, bw = kid ? 118 : teen ? 124 : 142;
  const up = kid ? 74 : teen ? 96 : 104, fo = kid ? 70 : teen ? 90 : 98, aw = kid ? 30 : 34;
  // ---- pose blending
  const poses = p.poses ?? [[0, "idle"]]; let i = 0; for (let k = 0; k < poses.length; k++) if (poses[k][0] <= s) i = k;
  const cur = A[poses[i][1]], prev = A[poses[Math.max(0, i - 1)][1]]; const kk = i === 0 ? 1 : backOut(clamp01((s - poses[i][0]) / 0.3));
  const ang = cur.map((v, j) => prev[j] + (v - prev[j]) * kk);
  const pose = poses[i][1];
  const moods = Array.isArray(p.mood) ? p.mood : [[0, p.mood ?? "neutral"] as [number, HMood]]; let mood: HMood = moods[0][1]; for (const [t, m] of moods) if (t <= s) mood = m;
  // ---- life
  const breathe = Math.sin(s * 2.2 + ph) * 3; const step = walk ? Math.sin(s * 9 + ph) : 0; const bob = walk ? -Math.abs(Math.cos(s * 9 + ph)) * 10 : 0;
  const ent = enter === undefined ? 1 : clamp01((s - enter) / 0.35); const sq = enter === undefined ? 1 : 0.86 + 0.14 * backOut(ent);
  const nod = talk ? Math.sin(s * 7.3 + ph) * 3 + Math.sin(s * 3.1) * 2 : 0; const headTilt = tilt + nod + (mood === "sad" ? 6 : mood === "proud" ? -4 : 0);
  const blink = ((s + ph * 1.7) % 3.6) > 3.47 || ((s + ph) % 5.3) > 5.2;
  const wig = pose === "scrub" ? Math.sin(s * 15) * 14 : pose === "wave" ? Math.sin(s * 10) * 20 : pose === "write" ? Math.sin(s * 18) * 5 : pose === "sink" ? Math.sin(s * 11) * 10 : pose === "present" ? Math.sin(s * 2.4 + ph) * 5 : 0;
  // ---- colors
  const skinS = shade(skin, -0.16); const topC = outfit === "leather" ? "#1d1b1e" : outfit === "apron" ? "#e9e4d8" : top; const topS = shade(topC, -0.3);
  const hairC = hair === "silver" ? "#cfd0d4" : hair === "brownside" ? "#5a3a24" : hair === "long" ? "#6a3e26" : "#1c1714"; const hairS = shade(hairC, hair === "silver" ? -0.25 : 0.25);
  const hipY = -legH, shY = -legH - torsoH + 26, neckY = -legH - torsoH + 4, hcY = neckY - hr * 0.86;
  const sleeveLong = outfit === "shirt90" || outfit === "leather" || outfit === "suit" || outfit === "blouse";
  // ---- arm geometry
  const handPos: [number, number][] = [];
  const arm = (side: -1 | 1, uA: number, bend: number, front: boolean) => {
    const w = side === 1 ? wig : -wig * 0.4;
    const ua = (uA + (pose === "scrub" || pose === "sink" ? w : side === 1 && (pose === "wave" || pose === "write" || pose === "present") ? w : 0)) * Math.PI / 180;
    const sx = side * bw * 0.44, sy = shY; const ex = sx + side * Math.sin(ua) * up, ey = sy + Math.cos(ua) * up;
    const fa = ua + side * 0 + (bend * Math.PI / 180) * 1; const fx = ex + side * Math.sin(fa) * fo * (1) , fy = ey + Math.cos(fa) * fo;
    // forearm bends toward body front: rotate forearm direction inward
    const inA = ua - (bend * Math.PI / 180); const hx = ex + side * Math.sin(inA) * fo, hy = ey + Math.cos(inA) * fo; void fx; void fy;
    handPos[side === 1 ? 1 : 0] = [hx, hy];
    const midx = (sx + ex) / 2, midy = (sy + ey) / 2;
    const upperC = sleeveLong ? topC : topC, foreC = sleeveLong ? topC : skin;
    const handA = Math.atan2(hy - ey, hx - ex) * 180 / Math.PI;
    return <g key={side} opacity={front ? 1 : 0.98}>
      <path d={`M${sx},${sy} Q${midx + side * 4},${midy} ${ex},${ey} L${hx},${hy}`} stroke={INK} strokeWidth={aw + 8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M${ex},${ey} L${hx},${hy}`} stroke={foreC} strokeWidth={aw - 2} fill="none" strokeLinecap="round" />
      <path d={`M${sx},${sy} Q${midx + side * 4},${midy} ${ex},${ey}`} stroke={upperC} strokeWidth={aw} fill="none" strokeLinecap="round" />
      {!sleeveLong && <path d={`M${sx},${sy} L${(sx * 0.35 + ex * 0.65)},${(sy * 0.35 + ey * 0.65)}`} stroke={topC} strokeWidth={aw + 4} fill="none" strokeLinecap="round" />}
      {!sleeveLong && <path d={`M${sx},${sy} L${(sx * 0.35 + ex * 0.65)},${(sy * 0.35 + ey * 0.65)}`} stroke={topS} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.45} transform={`translate(${side * 8},4)`} />}
      {outfit === "leather" && <path d={`M${ex},${ey} L${hx},${hy}`} stroke="#3a3639" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.8} transform={`translate(${-side * 6},-2)`} />}
      {sleeveLong && <circle cx={hx + (ex - hx) * 0.16} cy={hy + (ey - hy) * 0.16} r={aw * 0.52} fill={shade(topC, -0.15)} stroke={INK} strokeWidth={3} />}
      <g transform={`translate(${hx},${hy}) rotate(${handA - 90})`}>
        <ellipse cx={0} cy={aw * 0.34} rx={aw * 0.6} ry={aw * 0.72} fill={skin} stroke={INK} strokeWidth={4} />
        <ellipse cx={side * aw * 0.52} cy={aw * 0.1} rx={aw * 0.24} ry={aw * 0.38} fill={skin} stroke={INK} strokeWidth={3.5} transform={`rotate(${side * -30} ${side * aw * 0.52} ${aw * 0.1})`} />
        <path d={`M${-aw * 0.3},${aw * 0.7} Q0,${aw * 0.9} ${aw * 0.3},${aw * 0.7}`} stroke={skinS} strokeWidth={3} fill="none" />
      </g>
    </g>; };
  const backArm = arm(-1, ang[0], ang[1], false); const frontArm = arm(1, ang[2], ang[3], true);
  // ---- eyes / mouth
  const eyeY = hr * 0.08, eyeX = hr * 0.38, lx = look * hr * 0.1;
  const brow = (side: -1 | 1) => { const a = mood === "worry" || mood === "sad" ? -side * 14 : mood === "focus" ? side * 14 : mood === "shock" ? -side * 6 : mood === "proud" ? side * 4 : 0; const yb = eyeY - hr * (mood === "shock" ? 0.42 : 0.33);
    return <path key={side} d={`M${side * eyeX - hr * 0.17 + lx},${yb + 4} Q${side * eyeX + lx},${yb - 7} ${side * eyeX + hr * 0.17 + lx},${yb + 2}`} stroke={hairC === "#cfd0d4" ? "#8a8a90" : INK} strokeWidth={hr * 0.085} fill="none" strokeLinecap="round" transform={`rotate(${a} ${side * eyeX + lx} ${yb})`} />; };
  const eye = (side: -1 | 1) => { const cx = side * eyeX + lx, rx = hr * 0.155, ry = hr * (mood === "shock" ? 0.22 : 0.19);
    if (blink || mood === "laugh") return <path key={side} d={`M${cx - rx},${eyeY} Q${cx},${eyeY + (mood === "laugh" ? -ry * 0.9 : ry * 0.5)} ${cx + rx},${eyeY}`} stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />;
    const lid = mood === "tired" || mood === "sad" ? 0.42 : mood === "focus" ? 0.3 : 0.1; const ix = cx + look * rx * 0.35;
    return <g key={side}>
      <ellipse cx={cx} cy={eyeY} rx={rx} ry={ry} fill="#fffdf6" stroke={INK} strokeWidth={4} />
      <clipPath id={`${id}e${side}`}><ellipse cx={cx} cy={eyeY} rx={rx} ry={ry} /></clipPath>
      <g clipPath={`url(#${id}e${side})`}>
        <circle cx={ix} cy={eyeY + ry * 0.12} r={rx * 0.74} fill="#4a2e1c" /><circle cx={ix} cy={eyeY + ry * 0.12} r={rx * 0.74} fill="none" stroke="#2a180c" strokeWidth={3} />
        <circle cx={ix} cy={eyeY + ry * 0.12} r={rx * 0.38} fill="#120a06" />
        <circle cx={ix - rx * 0.28} cy={eyeY - ry * 0.18} r={rx * 0.22} fill="#fff" /><circle cx={ix + rx * 0.25} cy={eyeY + ry * 0.38} r={rx * 0.1} fill="#fff" opacity={0.85} />
        <rect x={cx - rx - 2} y={eyeY - ry - 2} width={rx * 2 + 4} height={ry * 2 * lid + 2} fill={skin} />
      </g>
      <path d={`M${cx - rx - 2},${eyeY - ry + ry * 2 * lid} Q${cx},${eyeY - ry - 4 + ry * 2 * lid} ${cx + rx + 2},${eyeY - ry + ry * 2 * lid}`} stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
      <path d={`M${cx + side * rx * 0.9},${eyeY - ry * 0.7} l${side * 8},-6`} stroke={INK} strokeWidth={4} strokeLinecap="round" />
    </g>; };
  const mY = hr * 0.5;
  const mouth = (() => { const w = hr * 0.24;
    if (mood === "shock") return <g><ellipse cx={lx * 0.6} cy={mY + 6} rx={w * 0.55} ry={w * 0.75} fill="#5a1f1a" stroke={INK} strokeWidth={4} /><path d={`M${lx * 0.6 - w * 0.35},${mY - 6} Q${lx * 0.6},${mY - 12} ${lx * 0.6 + w * 0.35},${mY - 6}`} stroke="#fff" strokeWidth={5} fill="none" /></g>;
    if (mood === "happy" || mood === "laugh") { const h = mood === "laugh" ? w * 1.1 : w * 0.8; return <g><path d={`M${lx * 0.6 - w},${mY - 6} Q${lx * 0.6},${mY + h * 1.4} ${lx * 0.6 + w},${mY - 6}Z`} fill="#5a1f1a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d={`M${lx * 0.6 - w * 0.8},${mY - 2} Q${lx * 0.6},${mY + 6} ${lx * 0.6 + w * 0.8},${mY - 2}`} stroke="#fff" strokeWidth={7} fill="none" /><ellipse cx={lx * 0.6} cy={mY + h * 0.7} rx={w * 0.4} ry={h * 0.22} fill="#c8564a" /></g>; }
    if (mood === "smile" || mood === "proud") return <path d={`M${lx * 0.6 - w},${mY} Q${lx * 0.6},${mY + w * 0.7} ${lx * 0.6 + w},${mY - 4}`} stroke={INK} strokeWidth={5.5} fill="none" strokeLinecap="round" />;
    if (mood === "sad" || mood === "tired") return <path d={`M${lx * 0.6 - w * 0.7},${mY + 10} Q${lx * 0.6},${mY - 4} ${lx * 0.6 + w * 0.7},${mY + 10}`} stroke={INK} strokeWidth={5.5} fill="none" strokeLinecap="round" />;
    if (mood === "worry") return <path d={`M${lx * 0.6 - w * 0.7},${mY + 6} q${w * 0.35},-8 ${w * 0.7},0 t${w * 0.7},0`} stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />;
    if (mood === "focus") return <path d={`M${lx * 0.6 - w * 0.55},${mY + 4} L${lx * 0.6 + w * 0.5},${mY + 1}`} stroke={INK} strokeWidth={5.5} strokeLinecap="round" />;
    const open = talk ? Math.max(0, Math.sin(s * 14 + ph)) * w * 0.4 : 0;
    return open > 2 ? <ellipse cx={lx * 0.6} cy={mY + 3} rx={w * 0.45} ry={open} fill="#5a1f1a" stroke={INK} strokeWidth={4} /> : <path d={`M${lx * 0.6 - w * 0.5},${mY + 2} Q${lx * 0.6},${mY + 8} ${lx * 0.6 + w * 0.5},${mY + 2}`} stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />; })();
  // ---- hair
  const hairBack = hair === "long" ? <path d={`M${-hr * 1.05},${-hr * 0.2} Q${-hr * 1.2},${hr * 1.3} ${-hr * 0.5},${hr * 1.35} L${hr * 0.5},${hr * 1.35} Q${hr * 1.2},${hr * 1.3} ${hr * 1.05},${-hr * 0.2}Z`} fill={hairC} stroke={INK} strokeWidth={4} />
    : hair === "bun" ? <circle cx={hr * 0.05} cy={-hr * 1.12} r={hr * 0.36} fill={hairC} stroke={INK} strokeWidth={4} /> : null;
  const hairFront = (() => {
    if (hair === "kid") return <g><path d={`M${-hr * 1.0},${-hr * 0.05} Q${-hr * 1.08},${-hr * 1.05} ${-hr * 0.1},${-hr * 1.12} Q${hr * 0.95},${-hr * 1.15} ${hr * 1.02},${-hr * 0.1} L${hr * 0.86},${-hr * 0.42} L${hr * 0.62},${-hr * 0.5} L${hr * 0.5},${-hr * 0.36} L${hr * 0.3},${-hr * 0.58} L${hr * 0.08},${-hr * 0.42} L${-hr * 0.12},${-hr * 0.62} L${-hr * 0.34},${-hr * 0.44} L${-hr * 0.56},${-hr * 0.6} L${-hr * 0.78},${-hr * 0.38}Z`} fill={hairC} stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
      <path d={`M${-hr * 0.55},${-hr * 0.9} Q${-hr * 0.2},${-hr * 1.04} ${hr * 0.2},${-hr * 0.96}`} stroke={hairS} strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.7} /><path d={`M${hr * 0.05},${-hr * 1.1} q${hr * 0.12},-${hr * 0.2} ${hr * 0.22},-${hr * 0.08}`} stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" /></g>;
    if (hair === "silver") return <g><path d={`M${-hr * 0.98},${-hr * 0.18} Q${-hr * 1.04},${-hr * 1.02} ${-hr * 0.05},${-hr * 1.1} Q${hr * 1.0},${-hr * 1.08} ${hr * 1.0},${-hr * 0.2} Q${hr * 0.86},${-hr * 0.66} ${hr * 0.35},${-hr * 0.72} Q${-hr * 0.2},${-hr * 0.8} ${-hr * 0.62},${-hr * 0.6} Q${-hr * 0.86},${-hr * 0.46} ${-hr * 0.98},${-hr * 0.18}Z`} fill={hairC} stroke={INK} strokeWidth={4.5} />
      {[-0.5, -0.15, 0.2, 0.52].map((k, j) => <path key={j} d={`M${hr * k},${-hr * 0.76} Q${hr * (k + 0.12)},${-hr * 1.0} ${hr * (k + 0.34)},${-hr * 1.02}`} stroke={hairS} strokeWidth={4} fill="none" strokeLinecap="round" />)}
      <path d={`M${-hr * 0.98},${-hr * 0.18} q${hr * 0.05},${hr * 0.3} ${hr * 0.02},${hr * 0.42} M${hr * 1.0},${-hr * 0.2} q-${hr * 0.05},${hr * 0.3} -${hr * 0.02},${hr * 0.42}`} stroke={INK} strokeWidth={4} fill={hairC} /></g>;
    if (hair === "bun" || hair === "long") return <g><path d={`M${-hr * 1.0},${hr * 0.05} Q${-hr * 1.06},${-hr * 1.08} 0,${-hr * 1.1} Q${hr * 1.06},${-hr * 1.08} ${hr * 1.0},${hr * 0.05} Q${hr * 0.86},${-hr * 0.5} ${hr * 0.1},${-hr * 0.66} Q${-hr * 0.2},${-hr * 0.5} ${-hr * 0.7},${-hr * 0.5} Q${-hr * 0.92},${-hr * 0.3} ${-hr * 1.0},${hr * 0.05}Z`} fill={hairC} stroke={INK} strokeWidth={4.5} />
      <path d={`M${-hr * 0.4},${-hr * 0.92} Q${hr * 0.05},${-hr * 1.04} ${hr * 0.5},${-hr * 0.9}`} stroke={hairS} strokeWidth={6} fill="none" opacity={0.6} strokeLinecap="round" /></g>;
    // side part (adult 90s / brown)
    return <g><path d={`M${-hr * 1.0},${-hr * 0.1} Q${-hr * 1.06},${-hr * 1.08} ${-hr * 0.1},${-hr * 1.14} Q${hr * 1.04},${-hr * 1.12} ${hr * 1.02},${-hr * 0.12} Q${hr * 0.9},${-hr * 0.5} ${hr * 0.62},${-hr * 0.62} Q${hr * 0.1},${-hr * 0.82} ${-hr * 0.3},${-hr * 0.72} Q${-hr * 0.38},${-hr * 0.5} ${-hr * 0.64},${-hr * 0.5} Q${-hr * 0.9},${-hr * 0.4} ${-hr * 1.0},${-hr * 0.1}Z`} fill={hairC} stroke={INK} strokeWidth={4.5} />
      <path d={`M${-hr * 0.3},${-hr * 0.72} Q${-hr * 0.24},${-hr * 0.98} ${-hr * 0.36},${-hr * 1.08}`} stroke={INK} strokeWidth={3.5} fill="none" /><path d={`M${hr * 0.0},${-hr * 0.92} Q${hr * 0.42},${-hr * 1.0} ${hr * 0.74},${-hr * 0.7}`} stroke={hairS} strokeWidth={6} fill="none" opacity={0.6} strokeLinecap="round" /></g>; })();
  // ---- torso by outfit
  const tor = `M${-bw / 2},${hipY + 8} Q${-bw / 2 - 8},${hipY - torsoH * 0.55} ${-bw * 0.42},${neckY + 22} Q${-bw * 0.2},${neckY + 6} 0,${neckY + 6} Q${bw * 0.2},${neckY + 6} ${bw * 0.42},${neckY + 22} Q${bw / 2 + 8},${hipY - torsoH * 0.55} ${bw / 2},${hipY + 8}Z`;
  const torso = <g>
    <clipPath id={`${id}t`}><path d={tor} /></clipPath>
    <path d={tor} fill={topC} stroke={INK} strokeWidth={4.5} />
    <g clipPath={`url(#${id}t)`}>
      <rect x={bw * 0.12} y={neckY} width={bw} height={torsoH + 20} fill={topS} opacity={0.42} transform={`skewX(-8)`} />
      <rect x={-bw} y={neckY} width={bw * 0.5} height={torsoH} fill="#fff" opacity={0.08} />
      {outfit === "tee" && <><rect x={-bw} y={hipY - torsoH * 0.42} width={bw * 2} height={18} fill={shade(topC, 0.35)} opacity={0.8} /><rect x={-bw} y={hipY - torsoH * 0.28} width={bw * 2} height={10} fill={shade(topC, 0.35)} opacity={0.6} /></>}
      {outfit === "apron" && <><path d={`M${-bw * 0.32},${neckY + 40} L${bw * 0.32},${neckY + 40} L${bw * 0.4},${hipY + 10} L${-bw * 0.4},${hipY + 10}Z`} fill="#fbfaf5" stroke={INK} strokeWidth={3.5} /><path d={`M${-bw * 0.32},${neckY + 40} L${-bw * 0.12},${neckY + 8} M${bw * 0.32},${neckY + 40} L${bw * 0.12},${neckY + 8}`} stroke={INK} strokeWidth={3} />
        <rect x={-bw * 0.22} y={hipY - torsoH * 0.38} width={bw * 0.44} height={28} rx={4} fill="none" stroke="#c9c2b0" strokeWidth={3} /><rect x={bw * 0.06} y={neckY + 54} width={30} height={14} rx={3} fill="#d9b25a" stroke={INK} strokeWidth={2} /></>}
      {outfit === "shirt90" && <><line x1={0} y1={neckY + 12} x2={0} y2={hipY} stroke={INK} strokeWidth={3} />{[0, 1, 2, 3].map((k) => <circle key={k} cx={5} cy={neckY + 40 + k * (torsoH - 60) / 4} r={3.5} fill="#e8e2d0" stroke={INK} strokeWidth={1.5} />)}
        <rect x={-bw * 0.36} y={neckY + 46} width={bw * 0.22} height={26} rx={3} fill="none" stroke={shade(topC, -0.35)} strokeWidth={3} /><rect x={-bw} y={hipY - 14} width={bw * 2} height={14} fill="#3a2a1e" /><rect x={-10} y={hipY - 14} width={20} height={14} fill="#c9a03a" stroke={INK} strokeWidth={2} /></>}
      {outfit === "leather" && <><path d={`M${-bw * 0.2},${neckY + 6} L0,${neckY + 70} L${bw * 0.2},${neckY + 6}Z`} fill="#26262a" /><path d={`M${-bw * 0.26},${neckY + 6} L${-bw * 0.04},${neckY + 74} L${-bw * 0.08},${hipY} M${bw * 0.26},${neckY + 6} L${bw * 0.04},${neckY + 74} L${bw * 0.08},${hipY}`} stroke="#4a4548" strokeWidth={5} fill="none" />
        <path d={`M${-bw * 0.42},${neckY + 22} L${-bw * 0.06},${neckY + 92} L${-bw * 0.3},${neckY + 70}Z M${bw * 0.42},${neckY + 22} L${bw * 0.06},${neckY + 92} L${bw * 0.3},${neckY + 70}Z`} fill="#2c2a2d" stroke={INK} strokeWidth={3} />
        <path d={`M${-bw * 0.36},${neckY + 60} Q${-bw * 0.3},${hipY - 40} ${-bw * 0.4},${hipY}`} stroke="#5a5558" strokeWidth={4} fill="none" opacity={0.7} /><line x1={bw * 0.1} y1={neckY + 90} x2={bw * 0.1} y2={hipY} stroke="#8a8a8a" strokeWidth={2} strokeDasharray="4 4" /></>}
      {outfit === "suit" && <><path d={`M${-bw * 0.18},${neckY + 6} L0,${neckY + 80} L${bw * 0.18},${neckY + 6}Z`} fill="#f4f1ea" /><path d={`M-8,${neckY + 14} L8,${neckY + 14} L11,${neckY + 80} L0,${neckY + 96} L-11,${neckY + 80}Z`} fill="#8a2a2a" stroke={INK} strokeWidth={2.5} />
        <path d={`M${-bw * 0.42},${neckY + 22} L${-bw * 0.04},${neckY + 100} M${bw * 0.42},${neckY + 22} L${bw * 0.04},${neckY + 100}`} stroke={INK} strokeWidth={3.5} /></>}
      {outfit === "blouse" && <><path d={`M${-bw * 0.22},${neckY + 8} Q0,${neckY + 46} ${bw * 0.22},${neckY + 8}`} stroke={INK} strokeWidth={3} fill={shade(topC, 0.2)} />{[0, 1, 2].map((k) => <circle key={k} cx={0} cy={neckY + 60 + k * 34} r={4} fill="#f4ecd6" stroke={INK} strokeWidth={1.5} />)}</>}
    </g>
    {(outfit === "tee" || outfit === "apron") && <path d={`M${-bw * 0.2},${neckY + 8} Q0,${neckY + 30} ${bw * 0.2},${neckY + 8}`} stroke={INK} strokeWidth={4} fill={skin} />}
    {outfit === "shirt90" && <path d={`M${-bw * 0.22},${neckY + 4} L${-bw * 0.02},${neckY + 30} L${-bw * 0.06},${neckY + 8} M${bw * 0.22},${neckY + 4} L${bw * 0.02},${neckY + 30} L${bw * 0.06},${neckY + 8}`} fill="#f4f1ea" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />}
  </g>;
  // ---- legs
  const legs = [-1, 1].map((sd) => { const a = walk ? sd * step * 22 : 0;
    return <g key={sd} transform={`translate(${sd * bw * 0.22},${hipY}) rotate(${a})`}>
      <path d={`M-20,-6 L20,-6 L18,${legH - 18} L-18,${legH - 18}Z`} fill={pants} stroke={INK} strokeWidth={4} strokeLinejoin="round" /><line x1={sd * 6} y1={10} x2={sd * 5} y2={legH - 26} stroke={shade(pants, 0.25)} strokeWidth={3} opacity={0.6} />
      <path d={`M-24,${legH - 22} Q-30,${legH + 6} ${sd * 6},${legH + 6} Q30,${legH + 6} 24,${legH - 22}Z`} fill="#2a2220" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d={`M-26,${legH + 1} Q${sd * 6},${legH + 9} 26,${legH + 1}`} stroke="#6a5a50" strokeWidth={4} fill="none" /><ellipse cx={-8} cy={legH - 8} rx={8} ry={4} fill="#fff" opacity={0.25} /></g>; });
  // ---- head
  const head = <g transform={`translate(${lx * 0.5},${hcY}) rotate(${headTilt})`}>
    {hairBack}
    {[-1, 1].map((sd) => <g key={sd}><ellipse cx={sd * hr * 0.98} cy={hr * 0.12} rx={hr * 0.19} ry={hr * 0.25} fill={skin} stroke={INK} strokeWidth={4} /><path d={`M${sd * hr * 0.98},${hr * 0.02} q${sd * 8},${hr * 0.1} 0,${hr * 0.22}`} stroke={skinS} strokeWidth={4} fill="none" /></g>)}
    <path d={`M${-hr},${-hr * 0.1} Q${-hr * 1.02},${-hr * 1.02} 0,${-hr * 1.02} Q${hr * 1.02},${-hr * 1.02} ${hr},${-hr * 0.1} Q${hr * 0.98},${hr * 0.62} ${hr * 0.5},${hr * 0.86} Q0,${hr * 1.02} ${-hr * 0.5},${hr * 0.86} Q${-hr * 0.98},${hr * 0.62} ${-hr},${-hr * 0.1}Z`} fill={skin} stroke={INK} strokeWidth={4.5} />
    <clipPath id={`${id}h`}><path d={`M${-hr},${-hr * 0.1} Q${-hr * 1.02},${-hr * 1.02} 0,${-hr * 1.02} Q${hr * 1.02},${-hr * 1.02} ${hr},${-hr * 0.1} Q${hr * 0.98},${hr * 0.62} ${hr * 0.5},${hr * 0.86} Q0,${hr * 1.02} ${-hr * 0.5},${hr * 0.86} Q${-hr * 0.98},${hr * 0.62} ${-hr},${-hr * 0.1}Z`} /></clipPath>
    <g clipPath={`url(#${id}h)`}><ellipse cx={hr * 0.95} cy={hr * 0.1} rx={hr * 0.5} ry={hr * 1.1} fill={skinS} opacity={0.55} /><ellipse cx={-hr * 0.45} cy={-hr * 0.5} rx={hr * 0.4} ry={hr * 0.3} fill="#fff" opacity={0.12} /></g>
    <ellipse cx={-hr * 0.58 + lx} cy={hr * 0.36} rx={hr * 0.16} ry={hr * 0.09} fill="#e88a78" opacity={0.45} /><ellipse cx={hr * 0.58 + lx} cy={hr * 0.36} rx={hr * 0.16} ry={hr * 0.09} fill="#e88a78" opacity={0.45} />
    {eye(-1)}{eye(1)}{brow(-1)}{brow(1)}
    <path d={`M${lx * 0.8 + 2},${hr * 0.2} q${hr * 0.07},${hr * 0.1} ${-hr * 0.02},${hr * 0.15}`} stroke={skinS} strokeWidth={5} fill="none" strokeLinecap="round" />
    {mouth}
    {glasses && <g>{[-1, 1].map((sd) => <g key={sd}><rect x={sd * eyeX + lx - hr * 0.26} y={eyeY - hr * 0.24} width={hr * 0.52} height={hr * 0.44} rx={hr * 0.14} fill="rgba(200,230,255,0.12)" stroke="#2a2420" strokeWidth={5} /><path d={`M${sd * eyeX + lx - hr * 0.16},${eyeY - hr * 0.14} l${hr * 0.12},${hr * 0.16}`} stroke="#fff" strokeWidth={4} opacity={0.6} /></g>)}<line x1={-eyeX + lx + hr * 0.26} y1={eyeY - hr * 0.06} x2={eyeX + lx - hr * 0.26} y2={eyeY - hr * 0.06} stroke="#2a2420" strokeWidth={5} /></g>}
    {hairFront}
    {sweat && <path d={`M${hr * 0.86},${-hr * 0.4} q${hr * 0.12},${hr * 0.18} 0,${hr * 0.26} q-${hr * 0.12},-${hr * 0.08} 0,-${hr * 0.26}Z`} fill="#bfe6ff" stroke={INK} strokeWidth={3} transform={`translate(0,${(s * 40) % 30})`} />}
  </g>;
  return <g transform={`translate(${x},${y + bob * sc}) scale(${(flip ? -sc : sc)},${sc * sq})`}>
    <ellipse cx={0} cy={4} rx={bw * 0.85} ry={14} fill="#000" opacity={0.25} />
    {legs}
    {backArm}
    <g transform={`translate(0,${breathe * 0.4})`}>
      <rect x={-hr * 0.16} y={neckY - 18} width={hr * 0.32} height={30} fill={skinS} stroke={INK} strokeWidth={4} />
      {torso}
      {head}
      {frontArm}
      {item && handPos[1] && <g transform={`translate(${handPos[1][0]},${handPos[1][1]}) rotate(${itemRot})`}>{item}</g>}
    </g>
  </g>; };
