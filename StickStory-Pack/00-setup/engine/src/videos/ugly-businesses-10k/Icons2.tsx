// Ugly Businesses - icon set 2 (Part 2+). Centred at 0,0, ~200 px box.
import React from "react";
import { useSec } from "../../styles/stickstory/core";
const K = "#17110d", sw = 6;
const Sh: React.FC<{ d: string }> = ({ d }) => <path d={d} fill="#fff" opacity={0.28} />;

export const DoorHanger: React.FC = () => <g>
  <path d="M-50,-100 L50,-100 L50,100 L-50,100Z M-22,-62 a22,22 0 1,0 44,0 a22,22 0 1,0 -44,0Z" fillRule="evenodd" fill="#76c043" stroke={K} strokeWidth={sw} />
  <text x={0} y={10} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={20} fill="#fff">POOP</text><text x={0} y={34} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={20} fill="#fff">PATROL</text>
  <text x={0} y={70} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={14} fill="#173b0c">555-0199</text></g>;
export const Flyer: React.FC = () => <g>
  <rect x={-110} y={-90} width={220} height={180} rx={6} fill="#8a5a2b" stroke={K} strokeWidth={sw} />
  <rect x={-60} y={-64} width={120} height={140} fill="#fff7d6" stroke={K} strokeWidth={4} transform="rotate(-6)" /><circle cx={-6} cy={-60} r={8} fill="#d23b3b" />
  <text x={0} y={-20} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={16} fill="#c92a2a" transform="rotate(-6)">DOG</text><text x={0} y={2} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={16} fill="#c92a2a" transform="rotate(-6)">POOP?</text>
  {[24, 38, 52].map((y) => <line key={y} x1={-40} y1={y} x2={40} y2={y - 6} stroke="#9a9a94" strokeWidth={3} />)}
  <rect x={70} y={-60} width={30} height={40} fill="#cfe8ff" stroke={K} strokeWidth={3} transform="rotate(10)" /></g>;
export const SprayBottle: React.FC = () => <g>
  <path d="M-36,-20 L36,-20 L44,100 L-44,100Z" fill="#47d7ff" stroke={K} strokeWidth={sw} strokeLinejoin="round" />
  <rect x={-18} y={-50} width={36} height={32} fill="#eef1f4" stroke={K} strokeWidth={5} /><path d="M-18,-50 L-18,-74 L50,-74 L60,-60 L18,-56" fill="#ff6b6b" stroke={K} strokeWidth={5} strokeLinejoin="round" />
  <rect x={-24} y={20} width={48} height={40} rx={4} fill="#fff" stroke={K} strokeWidth={3} /><Sh d="M-28,-12 L-18,-12 L-22,90 L-32,90Z" /></g>;
export const Bag: React.FC = () => <g><path d="M-50,-40 Q-60,90 0,96 Q60,90 50,-40Z" fill="#3a3d45" stroke={K} strokeWidth={sw} /><path d="M-30,-40 Q-20,-80 0,-60 Q20,-80 30,-40" fill="#3a3d45" stroke={K} strokeWidth={5} /><Sh d="M-36,-20 Q-40,40 -24,70 L-30,70 Q-48,30 -42,-20Z" /></g>;
export const Bucket: React.FC = () => <g><path d="M-60,-40 L60,-40 L46,90 L-46,90Z" fill="#f08c00" stroke={K} strokeWidth={sw} strokeLinejoin="round" /><ellipse cx={0} cy={-40} rx={60} ry={14} fill="#c46f00" stroke={K} strokeWidth={5} /><path d="M-60,-40 Q0,-130 60,-40" stroke={K} strokeWidth={6} fill="none" /><Sh d="M-48,-26 L-36,-26 L-30,80 L-40,80Z" /></g>;
export const CarSmall: React.FC<{ c?: string }> = ({ c = "#3a73c9" }) => <g>
  <path d="M-110,30 L-110,-6 Q-108,-20 -90,-22 L-60,-26 L-30,-62 L50,-62 L80,-26 L106,-20 Q116,-14 116,6 L116,30Z" fill={c} stroke={K} strokeWidth={sw} strokeLinejoin="round" />
  <path d="M-22,-54 L-44,-28 L10,-28 L10,-54Z M20,-54 L20,-28 L70,-28 L48,-54Z" fill="#bfe3ff" stroke={K} strokeWidth={4} />
  {[-64, 70].map((x) => <g key={x}><circle cx={x} cy={32} r={20} fill="#222" stroke={K} strokeWidth={5} /><circle cx={x} cy={32} r={7} fill="#9aa3ad" /></g>)}</g>;
export const SchoolBus: React.FC = () => <g>
  <rect x={-130} y={-60} width={240} height={100} rx={12} fill="#ffc81a" stroke={K} strokeWidth={sw} /><path d="M110,-30 L140,-20 L140,40 L110,40Z" fill="#ffc81a" stroke={K} strokeWidth={sw} />
  {[-110, -66, -22, 22, 66].map((x) => <rect key={x} x={x} y={-46} width={36} height={30} fill="#bfe3ff" stroke={K} strokeWidth={4} />)}
  <rect x={-130} y={0} width={270} height={8} fill={K} />{[-90, 90].map((x) => <g key={x}><circle cx={x} cy={44} r={20} fill="#222" stroke={K} strokeWidth={5} /><circle cx={x} cy={44} r={7} fill="#9aa3ad" /></g>)}</g>;
export const MovingTruck: React.FC = () => <g>
  <rect x={-130} y={-80} width={170} height={120} rx={6} fill="#f1f3f5" stroke={K} strokeWidth={sw} /><text x={-45} y={-14} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={22} fill="#e8590c">MOVING</text>
  <path d="M40,-40 L90,-40 L120,0 L120,40 L40,40Z" fill="#e8590c" stroke={K} strokeWidth={sw} strokeLinejoin="round" /><path d="M52,-30 L86,-30 L104,-4 L52,-4Z" fill="#bfe3ff" stroke={K} strokeWidth={4} />
  {[-90, 80].map((x) => <g key={x}><circle cx={x} cy={46} r={20} fill="#222" stroke={K} strokeWidth={5} /><circle cx={x} cy={46} r={7} fill="#9aa3ad" /></g>)}</g>;
export const DogBowl: React.FC = () => { const { s } = useSec();
  return <g><ellipse cx={0} cy={-120} rx={56} ry={14} fill="none" stroke="#ffe08a" strokeWidth={8} opacity={0.6 + 0.3 * Math.sin(s * 3)} style={{ filter: "drop-shadow(0 0 10px #ffe08a)" }} />
    <path d="M-80,20 Q-70,70 0,72 Q70,70 80,20Z" fill="#c0392b" stroke={K} strokeWidth={sw} /><ellipse cx={0} cy={20} rx={80} ry={20} fill="#7a2018" stroke={K} strokeWidth={5} />
    <text x={0} y={58} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={20} fill="#fff">REX</text>
    <path d="M-24,-40 a12,12 0 1,1 0.1,0 M24,-40 a12,12 0 1,1 0.1,0 M0,-60 a12,12 0 1,1 0.1,0 M-36,-62 a10,10 0 1,1 0.1,0" fill="#cfa77a" stroke={K} strokeWidth={4} opacity={0.0} /></g>; };
export const ForSale: React.FC<{ text?: string; sub?: string }> = ({ text = "FOR SALE", sub }) => <g>
  <rect x={-8} y={-40} width={16} height={180} fill="#8a5a2b" stroke={K} strokeWidth={4} /><rect x={-150} y={-160} width={300} height={130} rx={10} fill="#e03131" stroke={K} strokeWidth={sw} />
  <rect x={-136} y={-146} width={272} height={102} rx={6} fill="none" stroke="#fff" strokeWidth={4} />
  <text x={0} y={sub ? -100 : -82} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={40} fill="#fff">{text}</text>
  {sub && <text x={0} y={-58} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={30} fill="#ffe3e3">{sub}</text>}</g>;
export const Person: React.FC<{ c?: string }> = ({ c = "#47d7ff" }) => <g><circle cy={-50} r={30} fill="#f1b583" stroke={K} strokeWidth={5} /><path d="M-46,60 Q-46,-6 0,-6 Q46,-6 46,60Z" fill={c} stroke={K} strokeWidth={5} /></g>;
export const VanSmall: React.FC = () => <g>
  <path d="M-100,30 L-100,-50 Q-100,-60 -90,-60 L40,-60 L76,-24 L100,-18 L100,30Z" fill="#e9e2cf" stroke={K} strokeWidth={sw} strokeLinejoin="round" /><path d="M46,-52 L70,-24 L46,-24Z" fill="#9fc6e0" stroke={K} strokeWidth={4} />
  <text x={-26} y={-18} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={18} fill="#5b3a1a">SCOOP</text>
  {[-60, 64].map((x) => <g key={x}><circle cx={x} cy={32} r={18} fill="#222" stroke={K} strokeWidth={5} /><circle cx={x} cy={32} r={6} fill="#9aa3ad" /></g>)}</g>;
export const GarbageTruck: React.FC = () => <g>
  <path d="M-200,40 L-200,-90 Q-200,-110 -180,-110 L60,-110 L60,40Z" fill="#2f9e44" stroke={K} strokeWidth={sw} strokeLinejoin="round" />
  {[-160, -110, -60, -10].map((x) => <line key={x} x1={x} y1={-100} x2={x} y2={30} stroke="#1e6b30" strokeWidth={8} />)}
  <path d="M60,-70 L140,-70 L180,-20 L180,40 L60,40Z" fill="#eef1f4" stroke={K} strokeWidth={sw} strokeLinejoin="round" /><path d="M76,-60 L134,-60 L162,-24 L76,-24Z" fill="#bfe3ff" stroke={K} strokeWidth={4} />
  {[-150, -60, 130].map((x) => <g key={x}><circle cx={x} cy={46} r={28} fill="#222" stroke={K} strokeWidth={5} /><circle cx={x} cy={46} r={10} fill="#9aa3ad" /></g>)}
  <rect x={-216} y={-60} width={18} height={80} fill="#1e6b30" stroke={K} strokeWidth={4} /></g>;
export const CleanRig: React.FC<{ spray?: boolean }> = ({ spray }) => { const { s } = useSec();
  return <g>
    <rect x={-160} y={-70} width={220} height={100} rx={10} fill="#eef1f4" stroke={K} strokeWidth={sw} /><ellipse cx={-50} cy={-20} rx={80} ry={36} fill="#47d7ff" stroke={K} strokeWidth={5} />
    <text x={-50} y={-12} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={22} fill="#0b3b5a">BIN BRITE</text>
    <rect x={60} y={-10} width={60} height={12} fill="#555" stroke={K} strokeWidth={3} />
    {[-120, 20].map((x) => <g key={x}><circle cx={x} cy={36} r={22} fill="#222" stroke={K} strokeWidth={5} /><circle cx={x} cy={36} r={8} fill="#9aa3ad" /></g>)}
    <path d="M-150,-70 Q-170,-140 -100,-150 L-60,-150" stroke="#2a2d33" strokeWidth={10} fill="none" strokeLinecap="round" />
    {spray && Array.from({ length: 8 }, (_, i) => { const ph = (s * 2.5 + i / 8) % 1; return <circle key={i} cx={-60 + ph * 120} cy={-150 + ph * 40 + Math.sin(i) * 10} r={5 + ph * 8} fill="#bfe8ff" opacity={1 - ph} />; })}
  </g>; };
export const CalendarIcon: React.FC<{ label?: string; circle?: boolean }> = ({ label = "TRASH DAY", circle }) => <g>
  <rect x={-100} y={-90} width={200} height={180} rx={14} fill="#fff" stroke={K} strokeWidth={sw} /><rect x={-100} y={-90} width={200} height={44} rx={12} fill="#e03131" stroke={K} strokeWidth={sw} />
  {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-84 + (i % 4) * 44} y={-34 + Math.floor(i / 4) * 40} width={34} height={30} rx={4} fill={i === 6 ? "#ffe066" : "#eef1f4"} />)}
  {circle && <ellipse cx={8} cy={26} rx={30} ry={24} fill="none" stroke="#e03131" strokeWidth={6} />}
  <text x={0} y={-60} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={18} fill="#fff">{label}</text></g>;
export const Snowflake: React.FC = () => <g stroke="#bfe8ff" strokeWidth={12} strokeLinecap="round">{[0, 60, 120].map((a) => <g key={a} transform={`rotate(${a})`}><line x1={0} y1={-90} x2={0} y2={90} /><path d="M-24,-70 L0,-50 L24,-70 M-24,70 L0,50 L24,70" fill="none" /></g>)}</g>;
export const ClockIcon: React.FC<{ h?: number; m?: number; half?: boolean }> = ({ h = 7, m = 0, half }) => <g>
  <circle r={90} fill="#fff" stroke={K} strokeWidth={sw} />{half && <path d="M0,0 L0,-84 A84,84 0 0,1 0,84Z" fill="#ffd8a8" />}
  {Array.from({ length: 12 }, (_, i) => <line key={i} x1={Math.sin(i * Math.PI / 6) * 72} y1={-Math.cos(i * Math.PI / 6) * 72} x2={Math.sin(i * Math.PI / 6) * 82} y2={-Math.cos(i * Math.PI / 6) * 82} stroke={K} strokeWidth={4} />)}
  <line x1={0} y1={0} x2={Math.sin((h % 12 + m / 60) * Math.PI / 6) * 46} y2={-Math.cos((h % 12 + m / 60) * Math.PI / 6) * 46} stroke={K} strokeWidth={9} strokeLinecap="round" />
  <line x1={0} y1={0} x2={Math.sin(m * Math.PI / 30) * 66} y2={-Math.cos(m * Math.PI / 30) * 66} stroke={K} strokeWidth={6} strokeLinecap="round" /><circle r={7} fill={K} /></g>;
export const PriceDown: React.FC = () => <g>
  <path d="M-90,-50 L50,-50 L100,0 L50,50 L-90,50Z" fill="#fff6ea" stroke={K} strokeWidth={sw} strokeLinejoin="round" /><circle cx={50} cy={0} r={10} fill={K} />
  <text x={-24} y={14} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={40} fill="#c92a2a">$</text>
  <path d="M-60,70 L-60,130 M-84,108 L-60,132 L-36,108" stroke="#e03131" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>;
export const Restaurant: React.FC = () => <g>
  <rect x={-100} y={-60} width={200} height={140} fill="#f4e3c8" stroke={K} strokeWidth={sw} />{Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${-110 + i * 37},-60 L${-90 + i * 37},-90 L${-72 + i * 37},-60Z`} fill={i % 2 ? "#e03131" : "#fff"} stroke={K} strokeWidth={4} />)}
  <rect x={-24} y={10} width={48} height={70} fill="#8a4b3a" stroke={K} strokeWidth={4} /><rect x={-86} y={-30} width={50} height={40} fill="#a9d4f0" stroke={K} strokeWidth={4} /><rect x={36} y={-30} width={50} height={40} fill="#a9d4f0" stroke={K} strokeWidth={4} /></g>;
export const GasStation: React.FC = () => <g>
  <rect x={-120} y={-90} width={240} height={30} fill="#e03131" stroke={K} strokeWidth={sw} /><rect x={-100} y={-60} width={14} height={140} fill="#9aa3ad" stroke={K} strokeWidth={3} /><rect x={86} y={-60} width={14} height={140} fill="#9aa3ad" stroke={K} strokeWidth={3} />
  <rect x={-40} y={-10} width={70} height={90} rx={6} fill="#f1f3f5" stroke={K} strokeWidth={5} /><rect x={-30} y={4} width={50} height={26} fill="#2a2d33" /><path d="M30,10 Q56,20 50,60" stroke={K} strokeWidth={6} fill="none" /></g>;
export const Apartment: React.FC = () => <g>
  <rect x={-80} y={-110} width={160} height={210} fill="#b9c4d0" stroke={K} strokeWidth={sw} />{Array.from({ length: 12 }, (_, i) => <rect key={i} x={-62 + (i % 3) * 46} y={-94 + Math.floor(i / 3) * 44} width={32} height={28} fill={i % 4 ? "#a9d4f0" : "#ffe066"} stroke={K} strokeWidth={3} />)}
  <rect x={-18} y={62} width={36} height={38} fill="#5b4430" stroke={K} strokeWidth={3} /></g>;
export const Storefront: React.FC = () => <g>
  <rect x={-110} y={-70} width={220} height={150} fill="#e9ecef" stroke={K} strokeWidth={sw} /><path d="M-120,-70 L120,-70 L110,-36 L-110,-36Z" fill="#1c7ed6" stroke={K} strokeWidth={5} />
  {[-80, -40, 0, 40, 80].map((x, i) => <path key={i} d={`M${x - 20},-36 Q${x},-20 ${x + 20},-36`} fill={i % 2 ? "#fff" : "#1c7ed6"} stroke={K} strokeWidth={3} />)}
  <rect x={-90} y={-14} width={110} height={80} fill="#a9d4f0" stroke={K} strokeWidth={4} /><rect x={36} y={-14} width={50} height={94} fill="#8a4b3a" stroke={K} strokeWidth={4} /></g>;
export const HouseIcon: React.FC<{ c?: string }> = ({ c = "#f1e2c4" }) => <g><path d="M-90,0 L0,-80 L90,0 L90,90 L-90,90Z" fill={c} stroke={K} strokeWidth={sw} strokeLinejoin="round" /><path d="M-106,8 L0,-92 L106,8" stroke="#c0392b" strokeWidth={16} fill="none" strokeLinejoin="round" /><rect x={-20} y={30} width={40} height={60} fill="#8a5a2b" stroke={K} strokeWidth={4} /><rect x={-70} y={16} width={36} height={32} fill="#a9d4f0" stroke={K} strokeWidth={3} /><rect x={34} y={16} width={36} height={32} fill="#a9d4f0" stroke={K} strokeWidth={3} /></g>;
export const Deck: React.FC = () => <g><path d="M-120,0 L120,0 L90,70 L-90,70Z" fill="#c08a52" stroke={K} strokeWidth={sw} />{[-80, -40, 0, 40, 80].map((x) => <line key={x} x1={x} y1={0} x2={x * 0.75} y2={70} stroke="#8a5a2b" strokeWidth={4} />)}{[-110, -40, 40, 110].map((x) => <rect key={x} x={x - 6} y={-70} width={12} height={72} fill="#a8723c" stroke={K} strokeWidth={3} />)}<rect x={-116} y={-70} width={232} height={12} fill="#a8723c" stroke={K} strokeWidth={3} /></g>;
export const Fence: React.FC = () => <g>{Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${-120 + i * 42},70 L${-120 + i * 42},-50 L${-100 + i * 42},-70 L${-80 + i * 42},-50 L${-80 + i * 42},70Z`} fill="#f1f3f5" stroke={K} strokeWidth={5} />)}<rect x={-126} y={-20} width={256} height={14} fill="#dfe3e7" stroke={K} strokeWidth={3} /><rect x={-126} y={30} width={256} height={14} fill="#dfe3e7" stroke={K} strokeWidth={3} /></g>;
export const Roof: React.FC = () => <g><path d="M-130,40 L0,-70 L130,40Z" fill="#7a3b2e" stroke={K} strokeWidth={sw} strokeLinejoin="round" />{[-20, 0, 20].map((y, i) => <line key={i} x1={-100 + i * 24} y1={y + 10} x2={100 - i * 24} y2={y + 10} stroke="#5b2416" strokeWidth={4} />)}<rect x={-110} y={40} width={220} height={50} fill="#f1e2c4" stroke={K} strokeWidth={sw} /></g>;
export const ParkingLot: React.FC = () => <g><rect x={-130} y={-80} width={260} height={160} rx={8} fill="#4a4f56" stroke={K} strokeWidth={sw} />{[-90, -30, 30, 90].map((x) => <line key={x} x1={x} y1={-70} x2={x} y2={0} stroke="#fff" strokeWidth={6} />)}<text x={0} y={60} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={44} fill="#fff">P</text></g>;
export const Gutter: React.FC = () => <g><path d="M-130,-40 L130,-40 L120,0 L-120,0Z" fill="#9aa3ad" stroke={K} strokeWidth={sw} /><path d="M-100,-30 Q-60,-50 -20,-30 Q20,-50 60,-30" stroke="#8a5a2b" strokeWidth={10} fill="none" /><rect x={96} y={0} width={24} height={100} fill="#9aa3ad" stroke={K} strokeWidth={5} /></g>;
export const WindowIcon: React.FC = () => <g><rect x={-90} y={-90} width={180} height={180} fill="#a9d4f0" stroke={K} strokeWidth={sw} /><line x1={0} y1={-90} x2={0} y2={90} stroke={K} strokeWidth={6} /><line x1={-90} y1={0} x2={90} y2={0} stroke={K} strokeWidth={6} /><path d="M-70,-40 L-40,-70 M-70,-10 L-10,-70" stroke="#fff" strokeWidth={8} strokeLinecap="round" /></g>;
export const Bulb: React.FC = () => { const { s } = useSec();
  return <g><circle cy={-30} r={70} fill="#ffe066" stroke={K} strokeWidth={sw} style={{ filter: `drop-shadow(0 0 ${20 + 8 * Math.sin(s * 4)}px #ffe066)` }} /><rect x={-30} y={34} width={60} height={40} rx={6} fill="#9aa3ad" stroke={K} strokeWidth={5} /><path d="M-20,-30 Q0,-60 20,-30 Q0,0 -20,-30" stroke="#f08c00" strokeWidth={6} fill="none" /></g>; };
export const LockIcon: React.FC = () => <g><path d="M-44,-20 L-44,-60 Q-44,-100 0,-100 Q44,-100 44,-60 L44,-20" stroke={K} strokeWidth={16} fill="none" /><path d="M-44,-20 L-44,-60 Q-44,-100 0,-100 Q44,-100 44,-60 L44,-20" stroke="#9aa3ad" strokeWidth={8} fill="none" /><rect x={-70} y={-24} width={140} height={110} rx={14} fill="#ffc23d" stroke={K} strokeWidth={sw} /><circle cy={20} r={14} fill={K} /><rect x={-5} y={20} width={10} height={36} fill={K} /></g>;
export const RainCloud: React.FC = () => { const { s } = useSec();
  return <g><path d="M-90,10 Q-110,-40 -60,-50 Q-50,-100 0,-90 Q50,-110 70,-60 Q120,-50 100,10Z" fill="#9aa3ad" stroke={K} strokeWidth={sw} />{Array.from({ length: 6 }, (_, i) => { const ph = (s * 2 + i / 6) % 1; return <line key={i} x1={-70 + i * 28} y1={30 + ph * 80} x2={-76 + i * 28} y2={50 + ph * 80} stroke="#47d7ff" strokeWidth={6} strokeLinecap="round" opacity={1 - ph} />; })}</g>; };
export const PhotoMsg: React.FC = () => <g><rect x={-100} y={-80} width={200} height={140} rx={16} fill="#47d7ff" stroke={K} strokeWidth={sw} /><rect x={-80} y={-62} width={160} height={100} rx={6} fill="#cfcac0" stroke={K} strokeWidth={4} /><path d="M-80,10 L-30,-30 L10,0 L40,-20 L80,10 L80,38 L-80,38Z" fill="#6b7a8f" /><path d="M-60,60 L-80,90 L-30,60" fill="#47d7ff" stroke={K} strokeWidth={5} /></g>;
