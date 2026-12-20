// Ugly Businesses - icon set (SVG, centred at 0,0, ~200 px box). Cel-shaded, ink outline, one highlight.
import React from "react";
import { useSec } from "../../styles/stickstory/core";
const K = "#17110d";
const sw = 6;
const Shine: React.FC<{ d: string }> = ({ d }) => <path d={d} fill="#fff" opacity={0.28} />;

export const Poop: React.FC<{ flies?: boolean }> = ({ flies = true }) => { const { s } = useSec();
  return <g>
    <ellipse cx={0} cy={78} rx={84} ry={14} fill="rgba(0,0,0,0.3)" />
    <path d="M-80,70 Q-90,30 -50,26 Q-62,-10 -24,-14 Q-30,-50 6,-56 Q0,-80 18,-92 Q30,-60 30,-46 Q66,-40 50,-6 Q86,4 76,40 Q90,70 60,74Z" fill="#7a4a24" stroke={K} strokeWidth={sw} strokeLinejoin="round" />
    <path d="M-50,26 Q0,40 50,-6 M-24,-14 Q8,-2 30,-46" stroke="#4e2c12" strokeWidth={5} fill="none" />
    <Shine d="M-58,40 Q-56,30 -40,30 Q-50,40 -58,40Z M-14,-10 Q-10,-24 4,-24 Q-4,-12 -14,-10Z" />
    {flies && [0, 1, 2].map((i) => { const a = s * (3 + i) + i * 2; return <g key={i} transform={`translate(${Math.cos(a) * (60 + i * 14)},${-80 + Math.sin(a * 1.3) * 26})`}><ellipse rx={7} ry={5} fill={K} /><ellipse cx={-4} cy={-6} rx={6} ry={4} fill="#dfe8ff" opacity={0.8} /><ellipse cx={4} cy={-6} rx={6} ry={4} fill="#dfe8ff" opacity={0.8} /></g>; })}
  </g>; };

export const Grease: React.FC = () => <g>
  <rect x={-80} y={-20} width={160} height={90} rx={10} fill="#8d939b" stroke={K} strokeWidth={sw} />
  <rect x={-80} y={-34} width={160} height={22} rx={6} fill="#b7bdc4" stroke={K} strokeWidth={sw} />
  <path d="M-64,-12 Q-40,30 -10,-6 Q20,36 50,-4 L64,-4 L64,58 L-64,58Z" fill="#c9a23a" stroke={K} strokeWidth={4} opacity={0.95} />
  <path d="M-30,-34 Q-34,-70 -16,-90 M10,-34 Q6,-64 22,-84" stroke="#9aa3ad" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.7} />
  <path d="M40,70 Q44,92 36,104 Q28,92 40,70Z" fill="#c9a23a" stroke={K} strokeWidth={4} />
  <Shine d="M-72,-28 L-20,-28 L-24,-18 L-72,-18Z" />
</g>;

export const TrashBin: React.FC<{ clean?: boolean }> = ({ clean }) => { const { s } = useSec();
  return <g>
    <path d="M-62,-50 L62,-50 L52,92 L-52,92Z" fill={clean ? "#3a8fd6" : "#3d6b3a"} stroke={K} strokeWidth={sw} strokeLinejoin="round" />
    <rect x={-74} y={-72} width={148} height={26} rx={6} fill={clean ? "#5aa9ea" : "#4f8a4a"} stroke={K} strokeWidth={sw} />
    {[-28, 0, 28].map((x) => <line key={x} x1={x} y1={-30} x2={x * 0.85} y2={74} stroke={clean ? "#256aa6" : "#2b4d29"} strokeWidth={6} strokeLinecap="round" />)}
    <circle cx={-44} cy={96} r={12} fill="#222" stroke={K} strokeWidth={4} /><circle cx={44} cy={96} r={12} fill="#222" stroke={K} strokeWidth={4} />
    <Shine d="M-54,-42 L-36,-42 L-42,80 L-50,80Z" />
    {!clean && [0, 1, 2].map((i) => <path key={i} d={`M${-30 + i * 30},-84 q-12,-16 0,-30 q12,-14 0,-30`} stroke="#9bd35a" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.5 + 0.5 * Math.sin(s * 4 + i)} />)}
    {clean && [[-70, -90], [74, -60], [60, 40]].map(([x, y], i) => <path key={i} transform={`translate(${x},${y}) scale(${0.8 + 0.3 * Math.sin(s * 5 + i)})`} d="M0,-16 Q2,-2 16,0 Q2,2 0,16 Q-2,2 -16,0 Q-2,-2 0,-16Z" fill="#fff" />)}
  </g>; };

export const Junk: React.FC = () => <g>
  <path d="M-96,10 Q-96,-40 -60,-44 L60,-44 Q96,-40 96,10 L96,60 L-96,60Z" fill="#a0613a" stroke={K} strokeWidth={sw} />
  <rect x={-110} y={0} width={36} height={70} rx={10} fill="#8a4f2d" stroke={K} strokeWidth={sw} /><rect x={74} y={0} width={36} height={70} rx={10} fill="#8a4f2d" stroke={K} strokeWidth={sw} />
  <rect x={-74} y={20} width={148} height={34} rx={6} fill="#b8754a" stroke={K} strokeWidth={4} />
  <path d="M-20,-44 L-6,-10 L-26,10 M30,-30 L40,0" stroke={K} strokeWidth={4} fill="none" />
  <path d="M10,-6 Q30,-26 50,-8 Q36,10 10,-6Z" fill="#f1e2c4" stroke={K} strokeWidth={3} />
  <line x1={-100} y1={70} x2={-110} y2={92} stroke={K} strokeWidth={8} /><line x1={100} y1={70} x2={92} y2={92} stroke={K} strokeWidth={8} />
  <g transform="translate(46,-86) rotate(14)"><rect x={-40} y={-30} width={80} height={60} rx={6} fill="#3a3d45" stroke={K} strokeWidth={5} /><rect x={-30} y={-22} width={60} height={42} fill="#5f7486" /><path d="M-30,-22 L4,20 M10,-22 L-12,6" stroke="#cfe3f2" strokeWidth={3} /></g>
  <Shine d="M-80,-30 Q-60,-38 -30,-38 L-34,-28 Q-60,-28 -80,-20Z" />
</g>;

export const PressureWash: React.FC = () => { const { s } = useSec();
  return <g>
    <path d="M-90,60 L-30,0 L-14,16 L-74,76Z" fill="#f2c230" stroke={K} strokeWidth={sw} strokeLinejoin="round" />
    <rect x={-40} y={-14} width={80} height={18} rx={6} fill="#2a2d33" stroke={K} strokeWidth={5} transform="rotate(-45)" />
    <path d="M-60,40 L-78,56 L-70,74" stroke={K} strokeWidth={5} fill="none" />
    {Array.from({ length: 7 }, (_, i) => { const ph = (s * 2 + i / 7) % 1; return <circle key={i} cx={20 + ph * 80 + i * 2} cy={-40 - ph * 70 + (i % 2) * 10} r={6 + ph * 8} fill="#bfe8ff" stroke="#5aa9ea" strokeWidth={2} opacity={1 - ph} />; })}
    <path d="M10,-30 L96,-112 M18,-18 L110,-80" stroke="#bfe8ff" strokeWidth={6} strokeLinecap="round" opacity={0.85} />
  </g>; };

export const Striping: React.FC = () => <g>
  <path d="M-110,90 L-50,-90 L110,-90 L60,90Z" fill="#3b3f46" stroke={K} strokeWidth={sw} strokeLinejoin="round" />
  {[-40, 20].map((x, i) => <path key={i} d={`M${x - 28},90 L${x + 20},-90`} stroke="#ffd43b" strokeWidth={12} />)}
  <path d="M30,30 l20,-30 l20,30 m-20,-30 v60" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" transform="translate(10,-10) rotate(18)" />
  <g transform="translate(-60,40)"><circle r={22} fill="#fff" stroke={K} strokeWidth={4} /><path d="M-6,-12 a5,5 0 1,1 0.1,0 M-6,-4 v12 h12 l6,8" stroke="#1f6fd6" strokeWidth={5} fill="none" strokeLinecap="round" /></g>
</g>;

export const Dumpster: React.FC = () => <g>
  <path d="M-110,-30 L110,-30 L96,80 L-96,80Z" fill="#2e7d4f" stroke={K} strokeWidth={sw} strokeLinejoin="round" />
  <path d="M-116,-50 L116,-50 L110,-30 L-110,-30Z" fill="#1f5c39" stroke={K} strokeWidth={sw} />
  {[-60, 0, 60].map((x) => <line key={x} x1={x} y1={-24} x2={x * 0.9} y2={74} stroke="#1f5c39" strokeWidth={8} />)}
  <path d="M-80,-50 Q-60,-90 -30,-60 Q-10,-100 20,-62 Q40,-90 70,-54" fill="#b28a5a" stroke={K} strokeWidth={4} />
  <rect x={-30} y={-80} width={36} height={26} fill="#9aa3ad" stroke={K} strokeWidth={3} transform="rotate(-12)" />
  <circle cx={-80} cy={88} r={10} fill="#222" /><circle cx={80} cy={88} r={10} fill="#222" />
  <Shine d="M-100,-24 L-80,-24 L-84,70 L-92,70Z" />
</g>;

export const PortaPotty: React.FC = () => <g>
  <path d="M-62,-80 Q0,-116 62,-80 L62,-70 L-62,-70Z" fill="#e8eef3" stroke={K} strokeWidth={sw} />
  <rect x={-62} y={-72} width={124} height={170} rx={6} fill="#2f8fd6" stroke={K} strokeWidth={sw} />
  <rect x={-44} y={-56} width={88} height={142} rx={4} fill="#3fa2e8" stroke={K} strokeWidth={4} />
  <rect x={26} y={8} width={10} height={28} rx={4} fill="#e8eef3" stroke={K} strokeWidth={3} />
  <path d="M-20,-46 h40 v14 h-40Z" fill="#7ee08a" stroke={K} strokeWidth={3} />
  {[-30, 0, 30].map((x) => <rect key={x} x={x - 8} y={-100} width={16} height={6} fill="#9aa3ad" />)}
  <Shine d="M-56,-66 L-46,-66 L-46,90 L-56,90Z" />
</g>;

export const SepticTruck: React.FC = () => <g>
  <rect x={-120} y={-50} width={150} height={90} rx={44} fill="#e2e6ea" stroke={K} strokeWidth={sw} />
  <path d="M30,-30 L80,-30 L110,6 L110,40 L30,40Z" fill="#f2c230" stroke={K} strokeWidth={sw} strokeLinejoin="round" />
  <path d="M44,-20 L76,-20 L96,6 L44,6Z" fill="#bfe3ff" stroke={K} strokeWidth={4} />
  <rect x={-126} y={36} width={242} height={14} fill="#3a3d45" stroke={K} strokeWidth={4} />
  {[-80, 0, 80].map((x) => <g key={x}><circle cx={x} cy={56} r={22} fill="#222" stroke={K} strokeWidth={5} /><circle cx={x} cy={56} r={8} fill="#9aa3ad" /></g>)}
  <path d="M-120,-10 Q-150,-10 -150,30 Q-150,70 -130,90" stroke="#2a2d33" strokeWidth={12} fill="none" strokeLinecap="round" />
  <Shine d="M-100,-40 Q-60,-50 0,-46 L0,-36 Q-60,-40 -100,-30Z" />
</g>;

export const Biohazard: React.FC = () => <g>
  <circle r={96} fill="#ffd43b" stroke={K} strokeWidth={sw} />
  {[0, 120, 240].map((a) => <g key={a} transform={`rotate(${a})`}><circle cx={0} cy={-40} r={30} fill="none" stroke={K} strokeWidth={14} /><circle cx={0} cy={-52} r={18} fill="#ffd43b" /></g>)}
  <circle r={14} fill="none" stroke={K} strokeWidth={8} />
  <Shine d="M-70,-50 Q-50,-80 -10,-86 L-12,-76 Q-46,-70 -62,-44Z" />
</g>;

export const Washer: React.FC = () => { const { s } = useSec();
  return <g>
    <rect x={-80} y={-96} width={160} height={192} rx={14} fill="#eef1f4" stroke={K} strokeWidth={sw} />
    <rect x={-80} y={-96} width={160} height={36} rx={10} fill="#d3d9df" stroke={K} strokeWidth={sw} />
    <circle cx={40} cy={-78} r={8} fill="#47d7ff" stroke={K} strokeWidth={3} /><rect x={-64} y={-84} width={50} height={12} rx={4} fill="#2a2d33" />
    <circle cx={0} cy={18} r={58} fill="#9aa3ad" stroke={K} strokeWidth={sw} /><circle cx={0} cy={18} r={44} fill="#5aa9ea" stroke={K} strokeWidth={4} />
    <g transform={`rotate(${s * 220} 0 18)`}><path d="M-30,18 Q0,-10 30,18 Q0,46 -30,18Z" fill="#ff6b8b" opacity={0.8} /><circle cx={16} cy={4} r={10} fill="#ffd43b" opacity={0.85} /></g>
    <path d="M-30,-6 Q-20,-20 0,-22" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.7} />
  </g>; };

export const Bug: React.FC = () => { const { s } = useSec(); const w = Math.sin(s * 14) * 6;
  return <g>
    {[-1, 1].map((sd) => [0, 1, 2].map((i) => <path key={`${sd}${i}`} d={`M${sd * 30},${-10 + i * 26} q${sd * 40},${-10 + w * sd} ${sd * 62},${10 + i * 8}`} stroke={K} strokeWidth={7} fill="none" strokeLinecap="round" />))}
    <ellipse cx={0} cy={20} rx={44} ry={64} fill="#7a3b1e" stroke={K} strokeWidth={sw} />
    <path d="M0,-40 L0,82" stroke={K} strokeWidth={4} />
    <circle cx={0} cy={-54} r={28} fill="#5a2a14" stroke={K} strokeWidth={sw} />
    <path d="M-12,-78 Q-30,-110 -54,-112 M12,-78 Q30,-110 54,-112" stroke={K} strokeWidth={5} fill="none" strokeLinecap="round" />
    <Shine d="M-30,-10 Q-26,-30 -10,-34 L-12,-24 Q-24,-18 -22,0Z" />
    <circle cx={-10} cy={-58} r={6} fill="#fff" /><circle cx={10} cy={-58} r={6} fill="#fff" />
  </g>; };

// ---------- supporting objects ----------
export const Truck: React.FC<{ c?: string }> = ({ c = "#e8533a" }) => <g>
  <rect x={-110} y={-56} width={130} height={92} rx={8} fill={c} stroke={K} strokeWidth={sw} />
  <path d="M20,-34 L70,-34 L100,4 L100,36 L20,36Z" fill={c} stroke={K} strokeWidth={sw} strokeLinejoin="round" />
  <path d="M32,-24 L66,-24 L86,2 L32,2Z" fill="#bfe3ff" stroke={K} strokeWidth={4} />
  {[-70, 60].map((x) => <g key={x}><circle cx={x} cy={44} r={22} fill="#222" stroke={K} strokeWidth={5} /><circle cx={x} cy={44} r={8} fill="#9aa3ad" /></g>)}
  <Shine d="M-100,-48 L-20,-48 L-20,-40 L-100,-40Z" />
</g>;
export const FuelCan: React.FC = () => <g>
  <path d="M-60,-60 L40,-60 L70,-30 L70,90 L-60,90Z" fill="#e03131" stroke={K} strokeWidth={sw} strokeLinejoin="round" />
  <path d="M-40,-40 L50,40 M50,-40 L-40,40" stroke="#a51111" strokeWidth={8} />
  <rect x={40} y={-100} width={24} height={44} rx={4} fill="#ffd43b" stroke={K} strokeWidth={5} transform="rotate(30 52 -78)" />
  <path d="M-46,-60 Q-46,-96 -10,-96 L10,-96" stroke={K} strokeWidth={10} fill="none" strokeLinecap="round" />
  <Shine d="M-52,-52 L-40,-52 L-40,80 L-52,80Z" />
</g>;
export const TaxDoc: React.FC = () => <g>
  <path d="M-70,-96 L40,-96 L76,-60 L76,96 L-70,96Z" fill="#f8f6ef" stroke={K} strokeWidth={sw} strokeLinejoin="round" />
  <path d="M40,-96 L40,-60 L76,-60" fill="#ddd8c8" stroke={K} strokeWidth={4} />
  <text x={0} y={-30} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={40} fill="#c92a2a">TAX</text>
  {[0, 22, 44, 66].map((y) => <line key={y} x1={-50} y1={y} x2={56} y2={y} stroke="#9a9a94" strokeWidth={5} strokeLinecap="round" />)}
</g>;
export const Wallet: React.FC = () => <g>
  <rect x={-90} y={-56} width={180} height={120} rx={16} fill="#8a5a2b" stroke={K} strokeWidth={sw} />
  <path d="M-90,-30 L60,-30" stroke="#5e3a17" strokeWidth={5} />
  <rect x={30} y={-14} width={70} height={46} rx={12} fill="#a8723c" stroke={K} strokeWidth={5} /><circle cx={56} cy={9} r={8} fill="#ffd43b" stroke={K} strokeWidth={3} />
  <rect x={-70} y={-80} width={110} height={40} rx={4} fill="#5fbf5a" stroke={K} strokeWidth={4} transform="rotate(-8)" />
</g>;
export const Stink: React.FC = () => { const { s } = useSec();
  return <g>{[0, 1, 2].map((i) => <path key={i} d={`M${-50 + i * 50},80 q-26,-30 0,-60 q26,-30 0,-60 q-20,-24 0,-48`} stroke="#8fd14f" strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.6 + 0.4 * Math.sin(s * 4 + i)} />)}</g>; };
export const Mountain: React.FC = () => <g>
  <path d="M-110,80 L-30,-60 L10,0 L50,-90 L120,80Z" fill="#6b7a8f" stroke={K} strokeWidth={sw} strokeLinejoin="round" />
  <path d="M50,-90 L30,-46 L48,-54 L66,-40Z M-30,-60 L-46,-32 L-24,-40Z" fill="#fff" stroke={K} strokeWidth={3} />
  <path d="M50,-90 L50,-136 L86,-122 L50,-108" fill="#ffc23d" stroke={K} strokeWidth={4} />
  <text x={68} y={-116} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={14} fill={K}>$</text>
</g>;
export const Folder: React.FC<{ c?: string; label?: string }> = ({ c = "#ffc23d", label }) => <g>
  <path d="M-90,-60 L-30,-60 L-14,-44 L90,-44 L90,70 L-90,70Z" fill={c} stroke={K} strokeWidth={sw} strokeLinejoin="round" />
  <rect x={-74} y={-50} width={150} height={60} fill="#fff" stroke={K} strokeWidth={3} transform="rotate(-4)" />
  <path d="M-90,-24 L90,-24 L90,70 L-90,70Z" fill={c} stroke={K} strokeWidth={sw} strokeLinejoin="round" />
  {label && <text x={0} y={30} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={22} fill={K}>{label}</text>}
</g>;
export const BurstPipe: React.FC = () => { const { s } = useSec();
  return <g>
    <rect x={-110} y={-24} width={90} height={48} fill="#9aa3ad" stroke={K} strokeWidth={sw} /><rect x={20} y={-24} width={90} height={48} fill="#9aa3ad" stroke={K} strokeWidth={sw} />
    <path d="M-20,-24 L-6,-6 L-18,8 L-20,24 M20,-24 L8,-4 L18,10 L20,24" stroke={K} strokeWidth={5} fill="#9aa3ad" />
    {Array.from({ length: 9 }, (_, i) => { const ph = (s * 1.6 + i / 9) % 1; const a = -Math.PI / 2 + (i - 4) * 0.3; return <circle key={i} cx={Math.cos(a) * ph * 110} cy={Math.sin(a) * ph * 110 + ph * ph * 60} r={8 - ph * 4} fill="#5aa9ea" opacity={1 - ph} />; })}
  </g>; };
export const LoopHouse: React.FC = () => { const { s } = useSec();
  return <g>
    <g transform={`rotate(${s * 60})`}><path d="M0,-100 A100,100 0 1,1 -86,50" stroke="#76ff3a" strokeWidth={14} fill="none" strokeLinecap="round" /><path d="M-110,30 L-86,56 L-60,34" stroke="#76ff3a" strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
    <path d="M-44,10 L0,-30 L44,10 L44,56 L-44,56Z" fill="#f1e2c4" stroke={K} strokeWidth={sw} strokeLinejoin="round" /><path d="M-56,16 L0,-38 L56,16" stroke="#c0392b" strokeWidth={12} fill="none" strokeLinejoin="round" />
    <rect x={-10} y={26} width={20} height={30} fill="#8a5a2b" stroke={K} strokeWidth={3} />
  </g>; };
export const Shades: React.FC = () => <g>
  <path d="M-110,-20 h90 q0,56 -45,56 q-45,0 -45,-56Z M20,-20 h90 q0,56 -45,56 q-45,0 -45,-56Z" fill="#111" stroke={K} strokeWidth={sw} />
  <path d="M-20,-14 Q0,-26 20,-14" stroke={K} strokeWidth={8} fill="none" />
  <path d="M-96,-8 l30,0 M34,-8 l30,0" stroke="#fff" strokeWidth={6} opacity={0.5} strokeLinecap="round" />
</g>;
export const Cash: React.FC<{ w?: number }> = ({ w = 110 }) => <g>
  <rect x={-w / 2} y={-14} width={w} height={28} rx={3} fill="#5fbf5a" stroke={K} strokeWidth={4} />
  <rect x={-w / 2 + 6} y={-8} width={w - 12} height={16} rx={2} fill="none" stroke="#2f7d32" strokeWidth={2.5} />
  <rect x={-12} y={-14} width={24} height={28} fill="#e9f5e0" stroke={K} strokeWidth={3} />
  <circle cx={0} cy={0} r={6} fill="#2f7d32" />
</g>;
export const Diploma: React.FC = () => <g>
  <rect x={-80} y={-60} width={160} height={120} fill="#3b2a1c" stroke={K} strokeWidth={sw} />
  <rect x={-66} y={-46} width={132} height={92} fill="#f8f3e3" stroke={K} strokeWidth={3} />
  <text x={0} y={-16} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={14} fill="#3b2a1c">DIPLOMA</text>
  {[2, 14].map((y) => <line key={y} x1={-46} y1={y} x2={46} y2={y} stroke="#9a9a94" strokeWidth={3} />)}
  <circle cx={40} cy={30} r={12} fill="#d23b3b" stroke={K} strokeWidth={3} />
</g>;
export const Scooper: React.FC = () => <g>
  <line x1={0} y1={0} x2={30} y2={210} stroke="#c9a23a" strokeWidth={9} strokeLinecap="round" />
  <line x1={0} y1={0} x2={30} y2={210} stroke={K} strokeWidth={13} strokeLinecap="round" opacity={0.35} />
  <path d="M6,200 L60,206 L56,242 L2,236Z" fill="#9aa3ad" stroke={K} strokeWidth={5} strokeLinejoin="round" />
  {[12, 24, 36, 48].map((x) => <line key={x} x1={x} y1={236} x2={x - 2} y2={250} stroke={K} strokeWidth={4} />)}
</g>;
export const Glove: React.FC = () => <g>
  <path d="M-26,-10 Q-34,-60 -18,-64 Q-8,-64 -8,-40 L-6,-70 Q-4,-84 8,-82 Q18,-80 16,-62 L18,-70 Q22,-82 32,-78 Q40,-74 36,-54 L36,-40 Q48,-52 54,-42 Q58,-34 46,-18 L30,14 L-20,16Z" fill="#ffd43b" stroke={K} strokeWidth={5} strokeLinejoin="round" />
  <rect x={-24} y={10} width={58} height={22} rx={6} fill="#f2c230" stroke={K} strokeWidth={5} />
  <path d="M-14,-50 Q-12,-30 -10,-14" stroke="#fff" strokeWidth={5} opacity={0.5} strokeLinecap="round" />
</g>;
export const Report: React.FC = () => <g transform="rotate(-10)">
  {[6, 3, 0].map((o) => <rect key={o} x={-40 + o} y={-56 + o} width={80} height={104} fill={o ? "#e6e6e0" : "#fbfbf7"} stroke={K} strokeWidth={4} />)}
  <text x={0} y={-26} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={13} fill="#c92a2a">REPORT</text>
  {[-8, 6, 20, 34].map((y) => <line key={y} x1={-28} y1={y} x2={28} y2={y} stroke="#9a9a94" strokeWidth={3} />)}
</g>;
