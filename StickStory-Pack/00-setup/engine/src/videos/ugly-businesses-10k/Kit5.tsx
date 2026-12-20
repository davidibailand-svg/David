// Part 5 kit: hazmat/pest looks, respirator, sets (hallway, laundromat, kitchen-pest), icons.
import React from "react";
import { Easing, interpolate } from "remotion";
import { clamp, prog, S, useSec } from "../../styles/stickstory/core";
import { Look2 } from "../../styles/stickstory/rig2";
import { Character, plate, useExpr2, usePose2, Expr } from "./Common";
import { svgAbs } from "./Kit2";
const K = "#17110d", sw = 6;

const HAIR = { hair: "swoop" as const, hairColor: "#4a2f1e", hairLight: "#8a5a3a", brow: "#3a2414" };
export const DANNY_HAZ: Look2 = { ...HAIR, hoodie: ["#eef1f4", "#c3cbd2", "#ffffff"] };
export const DANNY_PEST: Look2 = { ...HAIR, outfit: "tshirt", hoodie: ["#1aa39a", "#0f6b65", "#4fd1c8"], print: "#ffd43b" };
export const Respirator: React.FC<{ x: number; y: number; R: number }> = ({ x, y, R }) => { const k = R / 100;
  return <g transform={`translate(${x},${y - R * 0.86 + R * 0.4}) scale(${k})`}><path d="M-52,-26 Q0,-50 52,-26 L44,30 Q0,52 -44,30Z" fill="#3a3d45" stroke={K} strokeWidth={6} />
    <circle cx={-40} cy={10} r={20} fill="#ff922b" stroke={K} strokeWidth={5} /><circle cx={40} cy={10} r={20} fill="#ff922b" stroke={K} strokeWidth={5} /><rect x={-12} y={-6} width={24} height={30} rx={6} fill="#5b636b" stroke={K} strokeWidth={4} />
    <path d="M-52,-20 L-96,-40 M52,-20 L96,-40" stroke="#2a2d33" strokeWidth={8} /></g>; };

// icons
export const Mop: React.FC = () => <g><line x1={-40} y1={-110} x2={30} y2={60} stroke="#a8723c" strokeWidth={12} strokeLinecap="round" /><path d="M0,50 L70,60 L80,110 L-10,110Z" fill="#e9e6df" stroke={K} strokeWidth={5} />{[0, 16, 32, 48, 64].map((x) => <line key={x} x1={x} y1={100} x2={x - 4} y2={124} stroke="#cfcac0" strokeWidth={6} />)}</g>;
export const Certificate: React.FC = () => <g><rect x={-110} y={-80} width={220} height={160} fill="#fff7d6" stroke={K} strokeWidth={sw} /><text y={-30} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={20} fill={K}>CERTIFIED</text><text y={-4} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={14} fill="#5b636b">BLOODBORNE PATHOGENS</text>{[20, 40].map((y) => <line key={y} x1={-70} y1={y} x2={70} y2={y} stroke="#9a9a94" strokeWidth={3} />)}<circle cx={70} cy={56} r={22} fill="#e03131" stroke={K} strokeWidth={4} /><path d="M58,74 L52,104 L70,92 L88,104 L82,74" fill="#e03131" stroke={K} strokeWidth={3} /></g>;
export const Suit: React.FC = () => <g><path d="M-60,-60 Q0,-90 60,-60 L80,100 L-80,100Z" fill="#eef1f4" stroke={K} strokeWidth={sw} /><circle cy={-90} r={46} fill="#eef1f4" stroke={K} strokeWidth={sw} /><g transform="translate(0,-80) scale(0.6)"><path d="M-52,-26 Q0,-50 52,-26 L44,30 Q0,52 -44,30Z" fill="#3a3d45" stroke={K} strokeWidth={6} /><circle cx={-40} cy={10} r={20} fill="#ff922b" /><circle cx={40} cy={10} r={20} fill="#ff922b" /></g><path d="M0,-40 L0,100" stroke="#c3cbd2" strokeWidth={5} /></g>;
export const Lily: React.FC = () => <g>{[0, 72, 144, 216, 288].map((a) => <path key={a} d="M0,0 Q-24,-60 0,-90 Q24,-60 0,0Z" fill="#f8f6ef" stroke={K} strokeWidth={4} transform={`rotate(${a})`} />)}<circle r={16} fill="#ffd43b" stroke={K} strokeWidth={4} /><path d="M0,20 Q10,90 -10,140" stroke="#2b8a3e" strokeWidth={8} fill="none" /></g>;
export const Handshake: React.FC = () => <g><path d="M-140,10 L-50,-30 L10,-10 L-20,20 Z" fill="#f1b583" stroke={K} strokeWidth={sw} strokeLinejoin="round" /><path d="M140,10 L50,-30 L-10,-10 L20,20 Z" fill="#e9b98f" stroke={K} strokeWidth={sw} strokeLinejoin="round" /><rect x={-190} y={-10} width={60} height={60} fill="#47d7ff" stroke={K} strokeWidth={5} /><rect x={130} y={-10} width={60} height={60} fill="#76c043" stroke={K} strokeWidth={5} /></g>;
export const Dumbbell: React.FC = () => <g><rect x={-90} y={-12} width={180} height={24} fill="#9aa3ad" stroke={K} strokeWidth={5} />{[-90, 70].map((x) => <rect key={x} x={x - 10} y={-50} width={40} height={100} rx={8} fill="#3a3d45" stroke={K} strokeWidth={5} />)}</g>;
export const Scissors: React.FC = () => <g><circle cx={-40} cy={50} r={28} fill="none" stroke="#e03131" strokeWidth={14} /><circle cx={40} cy={50} r={28} fill="none" stroke="#e03131" strokeWidth={14} /><path d="M-24,28 L50,-90 M24,28 L-50,-90" stroke="#9aa3ad" strokeWidth={14} strokeLinecap="round" /></g>;
export const Bed: React.FC = () => <g><rect x={-130} y={-20} width={260} height={70} rx={10} fill="#f8f6ef" stroke={K} strokeWidth={sw} /><rect x={-130} y={-70} width={30} height={160} fill="#8a5a2b" stroke={K} strokeWidth={5} /><rect x={-96} y={-46} width={70} height={30} rx={10} fill="#bfe3ff" stroke={K} strokeWidth={4} /><rect x={-20} y={-30} width={150} height={30} fill="#9b6bff" stroke={K} strokeWidth={4} /><line x1={-130} y1={90} x2={130} y2={90} stroke={K} strokeWidth={8} /></g>;
export const CardPay: React.FC = () => <g><rect x={-120} y={-75} width={240} height={150} rx={16} fill="#1c7ed6" stroke={K} strokeWidth={sw} /><rect x={-120} y={-40} width={240} height={30} fill={K} /><rect x={-90} y={20} width={60} height={34} rx={6} fill="#ffd43b" /></g>;
export const Bill: React.FC = () => <g><rect x={-90} y={-110} width={180} height={220} rx={8} fill="#fff" stroke={K} strokeWidth={sw} /><text y={-60} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={26} fill={K}>UTILITIES</text>{[-20, 10, 40].map((y) => <line key={y} x1={-60} y1={y} x2={60} y2={y} stroke="#9a9a94" strokeWidth={4} />)}<path d="M40,90 L40,40 M20,60 L40,40 L60,60" stroke="#e03131" strokeWidth={8} fill="none" strokeLinecap="round" /></g>;
export const Warehouse: React.FC = () => <g><path d="M-130,100 L-130,-20 L0,-80 L130,-20 L130,100Z" fill="#9aa3ad" stroke={K} strokeWidth={sw} strokeLinejoin="round" /><rect x={-60} y={10} width={120} height={90} fill="#5b636b" stroke={K} strokeWidth={5} />{[30, 50, 70].map((y) => <line key={y} x1={-60} y1={y} x2={60} y2={y} stroke="#3a3d45" strokeWidth={4} />)}</g>;
export const Shield: React.FC = () => <g><path d="M0,-110 L90,-70 Q90,40 0,110 Q-90,40 -90,-70Z" fill="#2b8a3e" stroke={K} strokeWidth={sw} /><path d="M-36,0 L-8,28 L40,-26" stroke="#fff" strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>;
export const License: React.FC = () => <g><rect x={-130} y={-80} width={260} height={160} rx={14} fill="#f8f6ef" stroke={K} strokeWidth={sw} /><rect x={-110} y={-56} width={70} height={90} rx={6} fill="#bfe3ff" stroke={K} strokeWidth={4} /><circle cx={-75} cy={-24} r={16} fill="#f1b583" /><text x={30} y={-34} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={22} fill="#1c7ed6">STATE</text><text x={30} y={-8} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={22} fill="#1c7ed6">LICENSE</text>{[20, 42].map((y) => <line key={y} x1={-20} y1={y} x2={100} y2={y} stroke="#9a9a94" strokeWidth={4} />)}</g>;
export const Sprayer: React.FC = () => <g><rect x={-50} y={-60} width={100} height={170} rx={30} fill="#ffd43b" stroke={K} strokeWidth={sw} /><rect x={-14} y={-90} width={28} height={34} fill="#3a3d45" stroke={K} strokeWidth={4} /><path d="M14,-80 Q90,-90 130,-40" stroke="#2a2d33" strokeWidth={10} fill="none" /><path d="M0,0 L30,50 L-30,50Z" fill="none" stroke="#e03131" strokeWidth={6} /><text y={44} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={26} fill="#e03131">!</text></g>;
export const Roach: React.FC = () => <g>{[-1, 1].map((sd) => [0, 1, 2].map((i) => <path key={`${sd}${i}`} d={`M${sd * 14},${-10 + i * 14} q${sd * 26},-6 ${sd * 38},${8 + i * 4}`} stroke={K} strokeWidth={4} fill="none" />))}<ellipse cx={0} cy={6} rx={20} ry={32} fill="#6a3a1a" stroke={K} strokeWidth={4} /><circle cy={-30} r={12} fill="#4a2a10" stroke={K} strokeWidth={4} /><path d="M-6,-40 Q-20,-70 -36,-74 M6,-40 Q20,-70 36,-74" stroke={K} strokeWidth={3} fill="none" /></g>;
export const Mouse: React.FC = () => <g><ellipse cx={0} cy={0} rx={70} ry={44} fill="#9aa3ad" stroke={K} strokeWidth={sw} /><circle cx={50} cy={-34} r={20} fill="#c9d0d6" stroke={K} strokeWidth={5} /><circle cx={72} cy={0} r={6} fill={K} /><path d="M-70,0 Q-120,-10 -130,40" stroke={K} strokeWidth={5} fill="none" /></g>;
export const Ant: React.FC = () => <g fill="#3a1a0a" stroke={K} strokeWidth={4}><circle cx={-40} cy={0} r={24} /><circle cx={0} cy={0} r={18} /><circle cx={36} cy={0} r={22} />{[-1, 1].map((sd) => [-16, 0, 16].map((x) => <path key={`${sd}${x}`} d={`M${x},0 l${(x / 8)},${sd * 40}`} fill="none" />))}</g>;
export const Termite: React.FC = () => <g fill="#f1e2c4" stroke={K} strokeWidth={4}><ellipse cx={-30} cy={0} rx={50} ry={22} /><ellipse cx={34} cy={0} rx={22} ry={20} fill="#c08a52" />{[-1, 1].map((sd) => [-40, -20, 0].map((x) => <path key={`${sd}${x}`} d={`M${x},0 l-8,${sd * 34}`} fill="none" />))}<path d="M50,-8 l20,-16 M50,8 l20,16" fill="none" /></g>;

// sets
export const HallSet: React.FC<{ pose: { t: number; p: string; stiff?: number }[]; expr: { t: number; e: Expr }[]; tape?: boolean; mask?: boolean; children?: React.ReactNode }> = ({ pose, expr, tape = true, mask = true, children }) => {
  const dp = usePose2(pose); const de = useExpr2(expr);
  return <>{plate("Hallway")}<svg width={1920} height={1080} style={svgAbs}>
    {tape && <g>{[[760, 300, 1160, 520], [760, 520, 1160, 300]].map(([a, b, c, d], i) => <g key={i}><line x1={a} y1={b} x2={c} y2={d} stroke="#ffd43b" strokeWidth={30} /><text x={(a + c) / 2} y={(b + d) / 2 + 8} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={18} fill={K} transform={`rotate(${Math.atan2(d - b, c - a) * 57.3} ${(a + c) / 2} ${(b + d) / 2})`}>DO NOT CROSS · DO NOT CROSS</text></g>)}</g>}
    <Character id="hzd" x={950} y={640} R={86} L={DANNY_HAZ} pose={dp.pose} impact={dp.impact} expr={de} />
    {mask && <Respirator x={950 + (dp.pose.dx ?? 0) * 0.86} y={640 + (dp.pose.dy ?? 0) * 0.86} R={86} />}
    {children}
  </svg>{plate("BioFg")}</>;
};
export const LaundrySet: React.FC<{ danny?: { pose: { t: number; p: string; stiff?: number }[]; expr: { t: number; e: Expr }[]; prop?: React.ReactNode }; children?: React.ReactNode }> = ({ danny, children }) => {
  const { s } = useSec(); const dp = usePose2(danny?.pose ?? [{ t: 0, p: "idle" }]); const de = useExpr2(danny?.expr ?? [{ t: 0, e: "neutral" }]);
  return <>{plate("Laundromat")}<svg width={1920} height={1080} style={svgAbs}>
    {Array.from({ length: 9 }, (_, i) => <g key={i} transform={`translate(${i * 220},560) rotate(${s * (180 + i * 23)})`}><path d="M-34,0 Q0,-30 34,0 Q0,30 -34,0Z" fill={["#ff6b8b", "#ffd43b", "#76c043", "#9b6bff"][i % 4]} opacity={0.75} /><circle cx={18} cy={-14} r={10} fill="#fff" opacity={0.7} /></g>)}
    {danny && <Character id="lnd" x={960} y={640} R={86} L={DANNY_PEST.outfit ? { ...DANNY_PEST, hoodie: ["#5f3dc4", "#3b2590", "#8d6fe8"] } : DANNY_PEST} pose={dp.pose} impact={dp.impact} expr={de} prop={danny.prop} />}
    {children}
  </svg>{danny && plate("LaundryFg")}</>;
};
export const PestKitchen: React.FC<{ roach?: number; danny?: { x: (s: number) => number; pose: { t: number; p: string; stiff?: number }[]; expr: { t: number; e: Expr }[] }; spray?: number }> = ({ roach, danny, spray }) => {
  const { s } = useSec(); const dp = usePose2(danny?.pose ?? [{ t: 0, p: "idle" }]); const de = useExpr2(danny?.expr ?? [{ t: 0, e: "neutral" }]);
  const rx = roach !== undefined ? interpolate(s, [roach, roach + 1.6], [1700, 300], clamp) : null; const sp = spray !== undefined && s > spray;
  return <>{plate("Kitchen")}<svg width={1920} height={1080} style={svgAbs}>
    {danny && <Character id="pkk" x={danny.x(s)} y={300} R={86} L={DANNY_PEST} pose={dp.pose} impact={dp.impact} expr={de} prop={<g transform="translate(0,-10) scale(0.5)"><Sprayer /></g>} />}
    <rect x={-240} y={410} width={2400} height={22} fill="#e6eaee" stroke={K} strokeWidth={4} /><rect x={-240} y={430} width={2400} height={290} fill="#aab2ba" stroke={K} strokeWidth={6} />
    {rx !== null && <g transform={`translate(${rx + Math.sin(s * 40) * 3},400) rotate(-90) scale(0.9)`} opacity={sp ? 1 - prog(s, spray! + 0.2, 0.3) : 1}><Roach /></g>}
    {sp && Array.from({ length: 12 }, (_, i) => { const ph = (s * 2.5 + i / 12) % 1; return <circle key={i} cx={(danny ? danny.x(s) : 960) + 120 + ph * 300} cy={360 + ph * 40 + Math.sin(i) * 20} r={6 + ph * 10} fill="#dff3ff" opacity={0.8 - ph * 0.7} />; })}
  </svg></>;
};
export { interpolate, clamp, Easing, S };
