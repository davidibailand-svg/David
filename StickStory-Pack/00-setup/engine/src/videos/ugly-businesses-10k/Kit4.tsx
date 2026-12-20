// Part 4 kit: icons + construction set.
import React from "react";
import { Easing, interpolate } from "remotion";
import { clamp, Depth, prog, S, useSec } from "../../styles/stickstory/core";
import { Character, DANNY_WORK, plate, useExpr2, usePose2, Expr } from "./Common";
import { svgAbs } from "./Kit2";
import { Dumpster, PortaPotty } from "./Icons";
const K = "#17110d", sw = 6;

export const RollOff: React.FC<{ bin?: boolean; tilt?: number }> = ({ bin = true, tilt = 0 }) => <g>
  <rect x={-200} y={10} width={330} height={20} fill="#3a3d45" stroke={K} strokeWidth={4} />
  {bin && <g transform={`translate(-60,10) rotate(${-tilt} 130 0)`}><g transform="translate(0,-48) scale(0.75)"><Dumpster /></g></g>}
  <path d="M130,-60 L190,-60 L230,-10 L230,30 L130,30Z" fill="#e8533a" stroke={K} strokeWidth={sw} strokeLinejoin="round" /><path d="M142,-50 L186,-50 L212,-14 L142,-14Z" fill="#bfe3ff" stroke={K} strokeWidth={4} />
  {[-150, -60, 190].map((x) => <g key={x}><circle cx={x} cy={44} r={24} fill="#222" stroke={K} strokeWidth={5} /><circle cx={x} cy={44} r={8} fill="#9aa3ad" /></g>)}</g>;
export const HardHat: React.FC = () => <g><path d="M-90,30 Q-90,-70 0,-74 Q90,-70 90,30Z" fill="#ffd43b" stroke={K} strokeWidth={sw} /><rect x={-120} y={24} width={240} height={26} rx={10} fill="#ffd43b" stroke={K} strokeWidth={sw} /><path d="M-12,-72 L-12,24 M12,-72 L12,24" stroke={K} strokeWidth={4} /></g>;
export const Hammer: React.FC = () => <g transform="rotate(-30)"><rect x={-10} y={-40} width={20} height={150} rx={6} fill="#a8723c" stroke={K} strokeWidth={5} /><path d="M-70,-70 L60,-70 L60,-30 L-50,-30 L-70,-50Z" fill="#9aa3ad" stroke={K} strokeWidth={sw} /></g>;
export const HandWash: React.FC = () => <g><rect x={-60} y={-110} width={120} height={210} rx={10} fill="#eef1f4" stroke={K} strokeWidth={sw} /><rect x={-50} y={-40} width={100} height={30} rx={8} fill="#47d7ff" stroke={K} strokeWidth={4} /><path d="M0,-60 L0,-80 L20,-80" stroke={K} strokeWidth={6} fill="none" /><rect x={-36} y={0} width={72} height={60} rx={6} fill="#cfd6dc" stroke={K} strokeWidth={4} /><text y={-80} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={16} fill={K} transform="translate(-18,0)">WASH</text></g>;
export const LuxTrailer: React.FC = () => <g><rect x={-180} y={-90} width={340} height={130} rx={16} fill="#f8f6ef" stroke={K} strokeWidth={sw} /><rect x={-180} y={-90} width={340} height={20} fill="#c9a23a" /><rect x={-150} y={-56} width={60} height={70} fill="#8a5a2b" stroke={K} strokeWidth={4} /><rect x={30} y={-56} width={60} height={70} fill="#8a5a2b" stroke={K} strokeWidth={4} /><rect x={-70} y={-50} width={80} height={36} fill="#a9d4f0" stroke={K} strokeWidth={4} /><path d="M160,0 L220,10" stroke={K} strokeWidth={8} /><circle cx={-60} cy={52} r={22} fill="#222" stroke={K} strokeWidth={5} /><text x={-10} y={-74} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={16} fill={K}>LUXURY</text></g>;
export const Wrench: React.FC = () => <g transform="rotate(40)"><rect x={-14} y={-20} width={28} height={140} rx={10} fill="#9aa3ad" stroke={K} strokeWidth={sw} /><path d="M-40,-60 a44,44 0 1,0 80,0 L20,-80 L20,-40 L-20,-40 L-20,-80Z" fill="#9aa3ad" stroke={K} strokeWidth={sw} strokeLinejoin="round" /></g>;
export const Clipboard: React.FC = () => <g><rect x={-80} y={-100} width={160} height={210} rx={10} fill="#a8723c" stroke={K} strokeWidth={sw} /><rect x={-62} y={-78} width={124} height={170} fill="#fff" stroke={K} strokeWidth={3} /><rect x={-30} y={-114} width={60} height={30} rx={6} fill="#9aa3ad" stroke={K} strokeWidth={4} />{[-40, -10, 20, 50].map((y) => <g key={y}><path d={`M-48,${y} l8,8 l14,-16`} stroke="#2b8a3e" strokeWidth={5} fill="none" /><line x1={-14} y1={y} x2={46} y2={y} stroke="#9a9a94" strokeWidth={4} /></g>)}</g>;
export const Postcard: React.FC = () => <g transform="rotate(-6)"><rect x={-130} y={-80} width={260} height={160} rx={8} fill="#fff7d6" stroke={K} strokeWidth={sw} /><rect x={60} y={-64} width={50} height={60} fill="#ffc23d" stroke={K} strokeWidth={3} /><text x={-110} y={-30} fontFamily="Kalam" fontWeight={700} fontSize={28} fill="#c92a2a">Time to pump</text><text x={-110} y={4} fontFamily="Kalam" fontWeight={700} fontSize={28} fill="#c92a2a">your tank!</text>{[30, 54].map((y) => <line key={y} x1={-110} y1={y} x2={40} y2={y} stroke="#9a9a94" strokeWidth={3} />)}</g>;

/** construction site with optional porta potty, dumpster, Danny behind lumber */
export const ConstructionSet: React.FC<{ potty?: { x: number; door?: number; doorClose?: number }; dumpX?: (s: number) => number | null; truckX?: (s: number) => number | null; truckBin?: (s: number) => boolean; fill?: number;
  danny?: { pose: { t: number; p: string; stiff?: number }[]; expr: { t: number; e: Expr }[] }; children?: React.ReactNode }> = ({ potty, dumpX, truckX, truckBin, fill, danny, children }) => {
  const { s } = useSec(); const dp = usePose2(danny?.pose ?? [{ t: 0, p: "idle" }]); const de = useExpr2(danny?.expr ?? [{ t: 0, e: "neutral" }]);
  const dx = dumpX ? dumpX(s) : null, tx = truckX ? truckX(s) : null;
  const door = potty?.door !== undefined ? (s < (potty.doorClose ?? 999) ? prog(s, potty.door, 0.3) : 1 - prog(s, potty.doorClose!, 0.12)) : 0;
  const fp = fill !== undefined ? prog(s, fill, 1.0) : 0;
  return <>
    <Depth d={2.4}>{plate("StreetFarDay")}</Depth>
    {plate("ConstructionGround")}
    <svg width={1920} height={1080} style={svgAbs}>
      {dx !== null && <g transform={`translate(${dx},760) scale(1.5)`}><Dumpster />
        {fp > 0 && Array.from({ length: 5 }, (_, i) => { const u = Math.min(1, Math.max(0, fp * 5 - i)); return u > 0 && u < 1 ? <rect key={i} x={-120 + i * 50 - (1 - u) * 300} y={-60 - Math.sin(u * Math.PI) * 120} width={34} height={24} fill={["#c9a26a", "#9aa3ad", "#8a5a2b", "#e9e6df", "#c92a2a"][i]} stroke={K} strokeWidth={3} transform={`rotate(${u * 300})`} /> : null; })}</g>}
      {potty && <g transform={`translate(${potty.x},700) scale(1.3)`}><PortaPotty />{door > 0 && <rect x={-44} y={-56} width={88} height={142} rx={4} fill="#3fa2e8" stroke={K} strokeWidth={4} transform={`translate(-44,0) scale(${1 - door * 0.8},1) translate(44,0)`} />}{door > 0 && <rect x={-44 + 88 * (1 - door * 0.8) - 88 + 44 + 44} y={-56} width={0} height={0} />}</g>}
      {danny && <Character id="csd" x={820} y={680} R={84} L={DANNY_WORK} pose={dp.pose} impact={dp.impact} expr={de} />}
      {tx !== null && <g transform={`translate(${tx},900) scale(1.5)`}><RollOff bin={truckBin ? truckBin(s) : true} /></g>}
      {children}
    </svg>
    {danny && plate("ConstructionFg")}
  </>;
};
export { interpolate, clamp, Easing, S };
