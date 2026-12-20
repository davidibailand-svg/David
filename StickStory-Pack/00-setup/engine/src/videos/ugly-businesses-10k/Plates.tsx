// Ugly Businesses - painted plates (rendered once at 1.6x). Canvas 2400x1400; world = px - 240/160.
import React from "react";
import { AbsoluteFill, random } from "remotion";
const OX = 240, OY = 160, INK = "#17110d";
const W = (children: React.ReactNode) => <AbsoluteFill><svg width={2400} height={1400}><g transform={`translate(${OX},${OY})`}>{children}</g></svg></AbsoluteFill>;
const r = (k: string) => random(k);
const Tex: React.FC<{ id: string; f: string; a?: number; seed?: number }> = ({ id, f, a = 0.14, seed = 3 }) =>
  <filter id={id} x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency={f} numOctaves="3" seed={seed} /><feColorMatrix type="saturate" values="0" /><feComponentTransfer><feFuncA type="table" tableValues={`0 ${a}`} /></feComponentTransfer><feComposite in2="SourceGraphic" operator="in" /></filter>;

// ======================= OFFICE =======================
// window opening (world): x 1460..1860, y 130..520. Monitor screen hole: x 912..1328, y 318..600. Desk top y 720.
export const OfficeFar: React.FC = () => W(<>
  <defs><linearGradient id="osky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#8fa3b8" /><stop offset="100%" stopColor="#c9d3dc" /></linearGradient>
    <filter id="ob3"><feGaussianBlur stdDeviation="2.2" /></filter></defs>
  <rect x={1100} y={-OY} width={1300} height={900} fill="url(#osky)" />
  {/* soft clouds */}
  {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={1300 + i * 230} cy={120 + (i % 2) * 50} rx={160} ry={34} fill="#fff" opacity={0.35} filter="url(#ob3)" />)}
  {/* buildings across the street */}
  <g filter="url(#ob3)">{Array.from({ length: 9 }, (_, i) => { const x = 1120 + i * 120, w = 110 + r(`ow${i}`) * 30, top = 150 + r(`oh${i}`) * 170; const c = ["#7b8796", "#8a93a0", "#6f7a88"][i % 3];
    return <g key={i}><rect x={x} y={top} width={w} height={600} fill={c} stroke="#4c5560" strokeWidth={3} />
      {Array.from({ length: 18 }, (_, j) => <rect key={j} x={x + 10 + (j % 3) * (w - 20) / 3} y={top + 14 + Math.floor(j / 3) * 34} width={(w - 20) / 3 - 10} height={20} fill={r(`owl${i}${j}`) > 0.7 ? "#e8e1c8" : "#5b6673"} />)}</g>; })}</g>
  {/* sidewalk + street (van drives at y≈470) */}
  <rect x={1100} y={420} width={1300} height={30} fill="#9aa1a8" stroke="#666d75" strokeWidth={3} />
  <rect x={1100} y={450} width={1300} height={300} fill="#4a4f56" />
  {Array.from({ length: 10 }, (_, i) => <rect key={i} x={1120 + i * 140} y={500} width={70} height={8} fill="#e6e1d0" opacity={0.8} />)}
  {[1250, 1700].map((x) => <g key={x}><rect x={x} y={300} width={8} height={125} fill="#3b4048" /><path d={`M${x + 4},302 q30,-12 52,4`} stroke="#3b4048" strokeWidth={6} fill="none" /><ellipse cx={x + 56} cy={310} rx={10} ry={6} fill="#f5edc9" /></g>)}
</>);

export const OfficeWall: React.FC = () => W(<>
  <defs>
    <Tex id="opl" f="0.85" a={0.12} seed={7} />
    <linearGradient id="owg" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#5d6b78" /><stop offset="55%" stopColor="#748391" /><stop offset="100%" stopColor="#5a6774" /></linearGradient>
    <linearGradient id="ofloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#3d4650" /><stop offset="100%" stopColor="#262c33" /></linearGradient>
    <mask id="owin"><rect x={-OX} y={-OY} width={2400} height={1400} fill="#fff" /><rect x={1460} y={130} width={400} height={390} fill="#000" /></mask>
    <linearGradient id="oglass" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#fff" stopOpacity="0.22" /><stop offset="45%" stopColor="#fff" stopOpacity="0" /><stop offset="62%" stopColor="#fff" stopOpacity="0.1" /><stop offset="72%" stopColor="#fff" stopOpacity="0" /></linearGradient>
    <linearGradient id="ofab" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#8b939c" /><stop offset="100%" stopColor="#68717b" /></linearGradient>
    <Tex id="ofabt" f="1.6" a={0.22} seed={11} />
    <radialGradient id="oao" cx="50%" cy="42%" r="72%"><stop offset="55%" stopColor="#000" stopOpacity="0" /><stop offset="100%" stopColor="#000" stopOpacity="0.5" /></radialGradient>
    <linearGradient id="otube" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#f4fbff" stopOpacity="0.9" /><stop offset="100%" stopColor="#f4fbff" stopOpacity="0" /></linearGradient>
    <filter id="ob8"><feGaussianBlur stdDeviation="8" /></filter><filter id="ob22"><feGaussianBlur stdDeviation="22" /></filter>
  </defs>
  <g mask="url(#owin)">
    <rect x={-OX} y={-OY} width={2400} height={1400} fill="url(#owg)" />
    <rect x={-OX} y={-OY} width={2400} height={1400} fill="#fff" filter="url(#opl)" />
    {/* drop ceiling + fluorescent tubes */}
    <rect x={-OX} y={-OY} width={2400} height={190} fill="#c9cdd1" stroke={INK} strokeWidth={4} />
    {Array.from({ length: 12 }, (_, i) => <line key={i} x1={-OX + i * 220} y1={-OY} x2={-OX + i * 220} y2={30} stroke="#a9aeb3" strokeWidth={3} />)}
    {[180, 820, 1460].map((x) => <g key={x}><rect x={x} y={4} width={420} height={22} rx={4} fill="#f6fbff" stroke="#9aa0a6" strokeWidth={3} /><rect x={x - 40} y={26} width={500} height={160} fill="url(#otube)" opacity={0.3} /></g>)}
    <rect x={-OX} y={28} width={2400} height={8} fill="#8b9096" />
    {/* clock frame (hands are live) */}
    <circle cx={300} cy={190} r={62} fill="#f7f5ef" stroke={INK} strokeWidth={7} /><circle cx={300} cy={190} r={52} fill="none" stroke="#ccc" strokeWidth={2} />
    {Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return <line key={i} x1={300 + Math.sin(a) * 44} y1={190 - Math.cos(a) * 44} x2={300 + Math.sin(a) * 50} y2={190 - Math.cos(a) * 50} stroke={INK} strokeWidth={i % 3 ? 2.5 : 5} />; })}
    {/* motivational poster */}
    <g transform="translate(470,120)"><rect width={190} height={150} fill="#1d2633" stroke={INK} strokeWidth={6} /><rect x={12} y={12} width={166} height={92} fill="#3b5b7a" /><path d="M12,104 L70,50 L110,80 L140,60 L178,104Z" fill="#26384c" /><circle cx={150} cy={36} r={12} fill="#f3d26b" />
      <text x={95} y={130} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={22} fill="#e9eef5" letterSpacing={3}>SYNERGY</text></g>
    {/* window frame + sill + blinds (half open) */}
    <rect x={1446} y={116} width={428} height={418} fill="none" stroke="#dfe3e7" strokeWidth={28} /><rect x={1446} y={116} width={428} height={418} fill="none" stroke={INK} strokeWidth={4} />
    <line x1={1660} y1={130} x2={1660} y2={520} stroke="#dfe3e7" strokeWidth={14} />
    <rect x={1430} y={530} width={460} height={22} fill="#e9ecef" stroke={INK} strokeWidth={4} />
    {Array.from({ length: 6 }, (_, i) => <rect key={i} x={1460} y={130 + i * 16} width={400} height={12} fill="#eef0f2" stroke="#9aa0a6" strokeWidth={2} />)}
    {/* filing cabinet + plant (left) */}
    <g transform="translate(40,420)"><rect width={220} height={310} rx={6} fill="#8a939c" stroke={INK} strokeWidth={6} />{[0, 1, 2].map((i) => <g key={i}><rect x={14} y={14 + i * 98} width={192} height={86} rx={4} fill="#9aa3ac" stroke={INK} strokeWidth={3} /><rect x={86} y={46 + i * 98} width={48} height={12} rx={6} fill="#5b636b" /></g>)}
      <rect x={150} width={70} height={310} fill="#000" opacity={0.12} /></g>
    <g transform="translate(120,330)"><path d="M-30,90 L-22,20 L52,20 L60,90Z" fill="#d0d5da" stroke={INK} strokeWidth={4} />{[[-40, -70], [-10, -100], [20, -84], [50, -60], [64, -20], [-50, -20]].map(([x, y], i) => <path key={i} d={`M15,20 Q${x * 0.4},${y * 0.6} ${x},${y} Q${x * 0.7 + 8},${y * 0.4} 15,20`} fill={i % 2 ? "#4f8a5b" : "#3f7550"} stroke={INK} strokeWidth={3} />)}</g>
    {/* cubicle partition behind the desk */}
    <rect x={380} y={430} width={1080} height={300} fill="url(#ofab)" stroke={INK} strokeWidth={6} />
    <rect x={380} y={430} width={1080} height={300} fill="#fff" filter="url(#ofabt)" />
    <rect x={380} y={422} width={1080} height={16} rx={4} fill="#b9bfc5" stroke={INK} strokeWidth={4} />
    {/* pinned memos on partition */}
    {[[440, 470, -6, "#fff6a8"], [520, 490, 4, "#ffd0d0"], [1380, 470, 5, "#cfe8ff"]].map(([x, y, a, c], i) => <g key={i} transform={`rotate(${a} ${x} ${y})`}><rect x={x as number} y={y as number} width={60} height={60} fill={c as string} stroke={INK} strokeWidth={2.5} /><circle cx={(x as number) + 30} cy={(y as number) + 6} r={5} fill="#d23b3b" />{[18, 30, 42].map((yy) => <line key={yy} x1={(x as number) + 10} y1={(y as number) + yy} x2={(x as number) + 50} y2={(y as number) + yy} stroke="#7a7a7a" strokeWidth={2} />)}</g>)}
    {/* floor under desk */}
    <rect x={-OX} y={730} width={2400} height={510} fill="url(#ofloor)" />
    <rect x={-OX} y={-OY} width={2400} height={1400} fill="url(#oao)" />
  </g>
  <rect x={1460} y={226} width={400} height={294} fill="url(#oglass)" />
</>);

export const OfficeDesk: React.FC = () => W(<>
  <defs>
    <linearGradient id="odt" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#cfc4b4" /><stop offset="100%" stopColor="#b4a894" /></linearGradient>
    <linearGradient id="odf" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#8f8676" /><stop offset="100%" stopColor="#4e483f" /></linearGradient>
    <linearGradient id="obez" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#2b2f36" /><stop offset="100%" stopColor="#111317" /></linearGradient>
    <Tex id="olam" f="0.006 0.6" a={0.12} seed={5} />
    <filter id="od4"><feGaussianBlur stdDeviation="4" /></filter>
    <radialGradient id="omg" cx="50%" cy="0%" r="70%"><stop offset="0%" stopColor="#cfe6ff" stopOpacity="0.35" /><stop offset="100%" stopColor="#cfe6ff" stopOpacity="0" /></radialGradient>
  </defs>
  {/* monitor stand + bezel with transparent screen */}
  <rect x={1100} y={600} width={40} height={110} fill="#22262c" stroke={INK} strokeWidth={4} /><path d="M1020,712 Q1120,700 1220,712 L1212,726 L1028,726Z" fill="#22262c" stroke={INK} strokeWidth={4} />
  <path fillRule="evenodd" d="M896,300 h448 a16,16 0 0 1 16,16 v284 a16,16 0 0 1 -16,16 h-448 a16,16 0 0 1 -16,-16 v-284 a16,16 0 0 1 16,-16Z M912,318 v282 h416 v-282Z" fill="url(#obez)" stroke={INK} strokeWidth={6} />
  <circle cx={1120} cy={609} r={3} fill="#7ee08a" />
  {/* desk */}
  <path d="M120,712 L1920,712 L1940,742 L100,742Z" fill="url(#odt)" stroke={INK} strokeWidth={5} />
  <path d="M120,712 L1920,712 L1940,742 L100,742Z" fill="#fff" filter="url(#olam)" />
  <rect x={100} y={742} width={1840} height={360} fill="url(#odf)" stroke={INK} strokeWidth={5} />
  <rect x={100} y={742} width={1840} height={6} fill="#e3d9c8" opacity={0.8} />
  {[300, 1500].map((x) => <g key={x}><rect x={x} y={790} width={300} height={140} rx={6} fill="none" stroke="#3a352e" strokeWidth={4} /><rect x={x + 120} y={850} width={60} height={10} rx={5} fill="#3a352e" /></g>)}
  <ellipse cx={1120} cy={720} rx={360} ry={18} fill="url(#omg)" />
  {/* in-tray with paper pile, mug, phone stand, sticky notes */}
  <g transform="translate(250,640)"><path d="M0,70 L170,70 L180,40 L-10,40Z" fill="#3c4148" stroke={INK} strokeWidth={4} />{Array.from({ length: 9 }, (_, i) => <rect key={i} x={-4 + (i % 3) * 2} y={34 - i * 6} width={176} height={6} fill={i % 2 ? "#f4f4f0" : "#e6e6e0"} stroke="#9a9a94" strokeWidth={1.5} transform={`rotate(${(i % 3 - 1) * 1.5} 88 ${34 - i * 6})`} />)}</g>
  <g transform="translate(1440,640)"><rect x={0} y={0} width={60} height={72} rx={8} fill="#e9e3d8" stroke={INK} strokeWidth={4} /><path d="M60,16 Q86,18 84,40 Q82,58 60,56" stroke={INK} strokeWidth={6} fill="none" /><text x={30} y={46} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={13} fill="#7d7468">MON</text><ellipse cx={30} cy={4} rx={26} ry={5} fill="#5a3a22" /></g>
  <g transform="translate(1560,690)"><rect x={0} y={0} width={70} height={22} rx={4} fill="#fff07a" stroke={INK} strokeWidth={3} transform="rotate(-8)" /><rect x={24} y={-6} width={70} height={22} rx={4} fill="#ffb3c7" stroke={INK} strokeWidth={3} transform="rotate(6)" /></g>
  {/* keyboard + mouse */}
  <rect x={930} y={716} width={300} height={22} rx={5} fill="#d9dde2" stroke={INK} strokeWidth={4} />
  {Array.from({ length: 14 }, (_, i) => <rect key={i} x={940 + i * 20.5} y={720} width={16} height={12} rx={2} fill="#f5f7f9" stroke="#9ba2a9" strokeWidth={1.5} />)}
  <ellipse cx={1290} cy={728} rx={20} ry={11} fill="#d9dde2" stroke={INK} strokeWidth={4} />
</>);

export const OfficeFg: React.FC = () => W(<>
  <defs><filter id="ofgb"><feGaussianBlur stdDeviation="10" /></filter></defs>
  <g filter="url(#ofgb)">
    <rect x={1780} y={300} width={500} height={1100} fill="#5f6873" /><rect x={1772} y={290} width={30} height={1100} fill="#9aa1a9" />
    {[[-140, 1240, -60, 860], [-60, 1240, 60, 900], [20, 1240, 170, 980]].map(([a, b, c, d], i) => <path key={i} d={`M${a},${b} Q${(a + c) / 2 - 40},${(b + d) / 2} ${c},${d} Q${(a + c) / 2 + 30},${(b + d) / 2 + 30} ${a + 70},${b}Z`} fill={i % 2 ? "#2f5a3a" : "#244a30"} />)}
  </g>
</>);

// ======================= BACKYARD (night) =======================
export const YardFar: React.FC<{ day?: boolean }> = ({ day }) => W(<>
  <defs><linearGradient id="ysky" x1="0" y1="0" x2="0" y2="1">{day ? <><stop offset="0%" stopColor="#4fa3e0" /><stop offset="70%" stopColor="#9fd3f5" /><stop offset="100%" stopColor="#d6efff" /></> : <><stop offset="0%" stopColor="#070b22" /><stop offset="60%" stopColor="#16204a" /><stop offset="100%" stopColor="#2c3566" /></>}</linearGradient>
    <radialGradient id="ymoon"><stop offset="0%" stopColor="#fffbe8" /><stop offset="30%" stopColor="#fff2c2" stopOpacity="0.55" /><stop offset="100%" stopColor="#fff2c2" stopOpacity="0" /></radialGradient>
    <filter id="yb2"><feGaussianBlur stdDeviation="2" /></filter></defs>
  <rect x={-OX} y={-OY} width={2400} height={1400} fill="url(#ysky)" />
  {!day && Array.from({ length: 160 }, (_, i) => <circle key={i} cx={-OX + r(`ys${i}`) * 2400} cy={-OY + r(`yy${i}`) * 560} r={0.6 + r(`yr${i}`) * 1.6} fill="#fff" opacity={0.3 + r(`yo${i}`) * 0.6} />)}
  {!day && <><circle cx={1540} cy={150} r={170} fill="url(#ymoon)" /><circle cx={1540} cy={150} r={44} fill="#fff6d8" /><circle cx={1528} cy={140} r={8} fill="#efe2b8" /><circle cx={1556} cy={162} r={5} fill="#efe2b8" /></>}
  {day && <><circle cx={1560} cy={130} r={160} fill="#fff6c8" opacity={0.35} /><circle cx={1560} cy={130} r={60} fill="#fff3b0" />{[0, 1, 2, 3].map((i) => <ellipse key={i} cx={200 + i * 520} cy={90 + (i % 2) * 60} rx={150} ry={40} fill="#fff" opacity={0.85} />)}</>}
  {/* distant roofs + trees */}
  <g filter="url(#yb2)">{Array.from({ length: 11 }, (_, i) => { const x = -200 + i * 230, w = 200, top = 300 + r(`yh${i}`) * 50;
    return <g key={i}><path d={`M${x},${top + 60} L${x + w / 2},${top} L${x + w},${top + 60} L${x + w},${600} L${x},${600}Z`} fill={day ? ["#c9a27e", "#b98e6a", "#d4b48f"][i % 3] : "#121733"} />
      {day && <path d={`M${x - 10},${top + 64} L${x + w / 2},${top - 6} L${x + w + 10},${top + 64}`} stroke="#8a4b3a" strokeWidth={14} fill="none" />}
      {!day && r(`ylw${i}`) > 0.35 && <rect x={x + 60} y={top + 90} width={34} height={30} fill="#ffcf6a" opacity={0.85} />}{!day && r(`ylw2${i}`) > 0.6 && <rect x={x + 120} y={top + 90} width={34} height={30} fill="#ffcf6a" opacity={0.7} />}</g>; })}
    {Array.from({ length: 8 }, (_, i) => <ellipse key={i} cx={-100 + i * 320} cy={340} rx={90} ry={110} fill={day ? "#4f8a4a" : "#0d1229"} />)}</g>
</>);

export const YardMid: React.FC<{ day?: boolean }> = ({ day }) => W(<>
  <defs>
    <linearGradient id="ygr" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={day ? "#5aa548" : "#1d3b2a"} /><stop offset="100%" stopColor={day ? "#78c05a" : "#2c5a35"} /></linearGradient>
    <Tex id="ygt" f="0.02 0.4" a={0.25} seed={2} />
    <linearGradient id="yfen" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={day ? "#b98a5c" : "#5b4430"} /><stop offset="100%" stopColor={day ? "#8f6640" : "#3a2a1d"} /></linearGradient>
    <Tex id="ywood" f="0.01 0.3" a={0.25} seed={8} />
    <radialGradient id="yporch" cx="50%" cy="20%" r="70%"><stop offset="0%" stopColor="#ffd27a" stopOpacity="0.55" /><stop offset="100%" stopColor="#ffd27a" stopOpacity="0" /></radialGradient>
    <filter id="yb6"><feGaussianBlur stdDeviation="6" /></filter>
  </defs>
  {/* fence */}
  <g>{Array.from({ length: 26 }, (_, i) => { const x = -220 + i * 92; return <g key={i}><path d={`M${x},400 L${x + 42},378 L${x + 84},400 L${x + 84},640 L${x},640Z`} fill="url(#yfen)" stroke={INK} strokeWidth={4} /><path d={`M${x + 20},410 L${x + 22},630`} stroke="#2a1e14" strokeWidth={2} opacity={0.5} /></g>; })}
    <rect x={-OX} y={378} width={2400} height={270} fill="#fff" filter="url(#ywood)" opacity={0.6} />
    <rect x={-OX} y={450} width={2400} height={16} fill="#3a2a1d" stroke={INK} strokeWidth={3} /><rect x={-OX} y={570} width={2400} height={16} fill="#3a2a1d" stroke={INK} strokeWidth={3} /></g>
  {/* house back wall with lit window + porch light (left) */}
  <g><rect x={-OX} y={150} width={560} height={520} fill={day ? "#e6dccb" : "#3b3f5c"} stroke={INK} strokeWidth={6} />{Array.from({ length: 14 }, (_, i) => <line key={i} x1={-OX} y1={180 + i * 34} x2={320} y2={180 + i * 34} stroke={day ? "#c9bca6" : "#2e3149"} strokeWidth={3} />)}
    <rect x={20} y={260} width={180} height={160} fill={day ? "#a9d4f0" : "#ffcf6a"} stroke={INK} strokeWidth={6} /><line x1={110} y1={260} x2={110} y2={420} stroke={INK} strokeWidth={5} /><line x1={20} y1={340} x2={200} y2={340} stroke={INK} strokeWidth={5} />
    {!day && <rect x={20} y={260} width={180} height={160} fill="#fff" opacity={0.25} filter="url(#yb6)" />}
    <rect x={240} y={200} width={26} height={36} rx={6} fill="#ffe7a8" stroke={INK} strokeWidth={4} /><clipPath id="ypc"><path d="M-240,150 L320,150 L320,378 L2160,378 L2160,1240 L-240,1240Z" /></clipPath>{!day && <ellipse cx={253} cy={430} rx={330} ry={280} fill="url(#yporch)" clipPath="url(#ypc)" />}</g>
  {/* lawn */}
  <rect x={-OX} y={636} width={2400} height={604} fill="url(#ygr)" stroke={INK} strokeWidth={4} />
  <rect x={-OX} y={636} width={2400} height={604} fill="#fff" filter="url(#ygt)" />
  {Array.from({ length: 140 }, (_, i) => { const x = -200 + r(`gb${i}`) * 2350, y = 650 + r(`gy${i}`) * 560; return <path key={i} d={`M${x},${y} l-4,-14 M${x + 5},${y} l2,-16 M${x + 10},${y} l6,-12`} stroke="#3f7a49" strokeWidth={3} strokeLinecap="round" />; })}
  {/* doghouse + bowl + ball (right) */}
  <g transform="translate(1440,470)"><path d="M0,90 L120,0 L240,90 L240,240 L0,240Z" fill="#a8452f" stroke={INK} strokeWidth={6} /><path d="M-16,96 L120,-8 L256,96" stroke="#5b2416" strokeWidth={22} fill="none" strokeLinejoin="round" /><path d="M-16,96 L120,-8 L256,96" stroke={INK} strokeWidth={4} fill="none" />
    <path d="M70,240 L70,150 Q120,100 170,150 L170,240Z" fill="#140c0a" stroke={INK} strokeWidth={5} /><rect x={86} y={58} width={68} height={20} rx={4} fill="#e8d6a8" stroke={INK} strokeWidth={3} /><text x={120} y={74} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={14} fill="#5b2416">REX</text></g>
  <g transform="translate(1730,690)"><ellipse cx={0} cy={0} rx={44} ry={14} fill="#c0392b" stroke={INK} strokeWidth={4} /><ellipse cx={0} cy={-4} rx={34} ry={8} fill="#7a2018" /></g>
  <circle cx={1300} cy={760} r={18} fill="#d8e85a" stroke={INK} strokeWidth={4} />
  {/* garden hose reel */}
  <g transform="translate(400,600)"><circle r={46} fill="#2f8a43" stroke={INK} strokeWidth={5} /><circle r={18} fill="#1f5c2c" stroke={INK} strokeWidth={4} /><path d="M40,20 Q120,80 60,120 Q0,150 80,170" stroke="#2f8a43" strokeWidth={12} fill="none" strokeLinecap="round" /></g>
</>);

export const YardFg: React.FC<{ day?: boolean }> = ({ day }) => W(<>
  <defs><filter id="yfb"><feGaussianBlur stdDeviation="7" /></filter><linearGradient id="yfg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={day ? "#2f6b34" : "#173322"} /><stop offset="100%" stopColor={day ? "#1b4a22" : "#0a1a10"} /></linearGradient></defs>
  <g filter="url(#yfb)">
    <path d={"M-240,1240 L-240,760 " + Array.from({ length: 30 }, (_, i) => `Q${-200 + i * 85},${790 + (i % 2) * 40 + r(`fq${i}`) * 30} ${-160 + i * 85},${830 + r(`fh${i}`) * 40}`).join(" ") + " L2160,1240Z"} fill="url(#yfg)" />
    {Array.from({ length: 34 }, (_, i) => <ellipse key={i} cx={-220 + i * 72} cy={860 + r(`fl${i}`) * 40} rx={50} ry={26} fill={day ? (i % 2 ? "#3f8a44" : "#357a3a") : (i % 2 ? "#204a2e" : "#1a3d26")} transform={`rotate(${r(`fa${i}`) * 60 - 30} ${-220 + i * 72} 860)`} />)}
  </g>
</>);

export const YardFarDay: React.FC = () => <YardFar day />;
export const YardMidDay: React.FC = () => <YardMid day />;
export const YardFgDay: React.FC = () => <YardFg day />;

// ======================= STREET (curb + driveway) =======================
// sidewalk y 760-800, curb 800, road 806+. Driveway (live dirt overlay) from garage x 1060..1400 (y 600) to x 980..1480 (y 760).
export const StreetFar: React.FC<{ dawn?: boolean }> = ({ dawn }) => W(<>
  <defs><linearGradient id="ssky" x1="0" y1="0" x2="0" y2="1">{dawn ? <><stop offset="0%" stopColor="#3b4f8a" /><stop offset="60%" stopColor="#f2a17a" /><stop offset="100%" stopColor="#ffd9a0" /></> : <><stop offset="0%" stopColor="#4fa3e0" /><stop offset="70%" stopColor="#a8daf7" /><stop offset="100%" stopColor="#dff3ff" /></>}</linearGradient>
    <filter id="sb3"><feGaussianBlur stdDeviation="3" /></filter></defs>
  <rect x={-OX} y={-OY} width={2400} height={1400} fill="url(#ssky)" />
  {dawn ? <><circle cx={1700} cy={420} r={200} fill="#ffe2a0" opacity={0.35} /><circle cx={1700} cy={420} r={70} fill="#fff1c2" /></> : <><circle cx={1650} cy={110} r={150} fill="#fff6c8" opacity={0.35} /><circle cx={1650} cy={110} r={56} fill="#fff3b0" /></>}
  {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={100 + i * 560} cy={110 + (i % 2) * 50} rx={160} ry={36} fill={dawn ? "#ffd2b8" : "#fff"} opacity={0.75} />)}
  <g filter="url(#sb3)">{Array.from({ length: 16 }, (_, i) => <ellipse key={i} cx={-200 + i * 160} cy={420 + (i % 3) * 20} rx={110} ry={130} fill={dawn ? "#5a6a5a" : "#5d9a52"} />)}</g>
</>);
export const StreetFarDawn: React.FC = () => <StreetFar dawn />;
export const StreetFarDay: React.FC = () => <StreetFar />;
const House: React.FC<{ x: number; w: number; c: string; roof: string; garage?: boolean }> = ({ x, w, c, roof, garage }) => <g>
  <path d={`M${x - 30},300 L${x + w / 2},150 L${x + w + 30},300Z`} fill={roof} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
  <rect x={x} y={300} width={w} height={330} fill={c} stroke={INK} strokeWidth={6} />
  {Array.from({ length: 10 }, (_, i) => <line key={i} x1={x} y1={330 + i * 30} x2={x + w} y2={330 + i * 30} stroke="#000" strokeWidth={2} opacity={0.08} />)}
  <rect x={x + 40} y={360} width={110} height={100} fill="#a9d4f0" stroke={INK} strokeWidth={5} /><line x1={x + 95} y1={360} x2={x + 95} y2={460} stroke={INK} strokeWidth={4} />
  {garage ? <g><rect x={x + w - 380} y={430} width={340} height={200} fill="#e9e6df" stroke={INK} strokeWidth={6} />{[0, 1, 2, 3].map((i) => <line key={i} x1={x + w - 380} y1={480 + i * 40} x2={x + w - 40} y2={480 + i * 40} stroke="#b9b4aa" strokeWidth={4} />)}</g>
    : <g><rect x={x + w - 150} y={470} width={80} height={160} fill="#8a4b3a" stroke={INK} strokeWidth={5} /><circle cx={x + w - 84} cy={555} r={5} fill="#ffd43b" /><rect x={x + w - 290} y={360} width={110} height={100} fill="#a9d4f0" stroke={INK} strokeWidth={5} /></g>}
  <rect x={x} y={300} width={w} height={330} fill="#000" opacity={0.0} />
</g>;
export const StreetMid: React.FC = () => W(<>
  <defs><linearGradient id="slawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#5aa548" /><stop offset="100%" stopColor="#78c05a" /></linearGradient>
    <Tex id="sconc" f="0.9" a={0.18} seed={4} /><Tex id="sasph" f="0.7" a={0.25} seed={6} /></defs>
  <House x={-180} w={560} c="#e3c9a8" roof="#8a4b3a" />
  <House x={520} w={420} c="#b9d1e0" roof="#4a5a6b" />
  <House x={1020} w={520} c="#f0e2c4" roof="#7a3b2e" garage />
  <House x={1660} w={480} c="#cfe0b9" roof="#5b4a3a" />
  <rect x={-OX} y={630} width={2400} height={130} fill="url(#slawn)" stroke={INK} strokeWidth={4} />
  {Array.from({ length: 90 }, (_, i) => { const x = -220 + r(`sg${i}`) * 2380, y = 650 + r(`sgy${i}`) * 100; return <path key={i} d={`M${x},${y} l-3,-10 M${x + 4},${y} l2,-12`} stroke="#3f7a3a" strokeWidth={3} strokeLinecap="round" />; })}
  {/* driveway */}
  <path d="M1140,630 L1500,630 L1520,760 L1100,760Z" fill="#cfcac0" stroke={INK} strokeWidth={5} />
  <path d="M1140,630 L1500,630 L1520,760 L1100,760Z" fill="#fff" filter="url(#sconc)" />
  {/* sidewalk + curb + road */}
  <rect x={-OX} y={760} width={2400} height={42} fill="#d8d4cb" stroke={INK} strokeWidth={4} />
  {Array.from({ length: 16 }, (_, i) => <line key={i} x1={-200 + i * 160} y1={760} x2={-200 + i * 160} y2={802} stroke="#a9a49a" strokeWidth={3} />)}
  <rect x={-OX} y={802} width={2400} height={14} fill="#b9b4aa" stroke={INK} strokeWidth={3} />
  <rect x={-OX} y={816} width={2400} height={430} fill="#4a4f56" />
  <rect x={-OX} y={816} width={2400} height={430} fill="#fff" filter="url(#sasph)" />
  {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-200 + i * 220} y={1000} width={120} height={12} fill="#f1e9c8" opacity={0.85} />)}
  {/* mailbox + small tree */}
  <g transform="translate(980,700)"><rect x={-6} y={0} width={12} height={62} fill="#5b4430" stroke={INK} strokeWidth={3} /><path d="M-30,-30 h48 a12,12 0 0 1 12,12 v28 h-60Z" fill="#3a6fb5" stroke={INK} strokeWidth={4} /></g>
</>);

// ======================= PARKING LOT (night / dawn) =======================
// store facade y 180-560; asphalt from y 560; stall lines (faded) from (x,690) to (x-90,920), x = 160..1840 step 168.
export const ParkingFar: React.FC<{ dawn?: boolean }> = ({ dawn }) => W(<>
  <defs><linearGradient id="psky" x1="0" y1="0" x2="0" y2="1">{dawn ? <><stop offset="0%" stopColor="#38508a" /><stop offset="70%" stopColor="#f2a17a" /><stop offset="100%" stopColor="#ffd9a0" /></> : <><stop offset="0%" stopColor="#060a1e" /><stop offset="100%" stopColor="#1c2350" /></>}</linearGradient>
    <linearGradient id="pfac" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={dawn ? "#c9c2b6" : "#3a3f52"} /><stop offset="100%" stopColor={dawn ? "#a9a196" : "#262a38"} /></linearGradient></defs>
  <rect x={-OX} y={-OY} width={2400} height={1400} fill="url(#psky)" />
  {!dawn && Array.from({ length: 120 }, (_, i) => <circle key={i} cx={-OX + r(`ps${i}`) * 2400} cy={-OY + r(`py${i}`) * 330} r={0.6 + r(`pr${i}`) * 1.4} fill="#fff" opacity={0.3 + r(`po${i}`) * 0.6} />)}
  {dawn && <><circle cx={1750} cy={170} r={160} fill="#ffe2a0" opacity={0.4} /><circle cx={1750} cy={170} r={60} fill="#fff1c2" /></>}
  <rect x={-100} y={200} width={2120} height={370} fill="url(#pfac)" stroke={INK} strokeWidth={6} />
  <rect x={-100} y={180} width={2120} height={34} fill={dawn ? "#8a8276" : "#20232e"} stroke={INK} strokeWidth={5} />
  <rect x={640} y={226} width={640} height={86} rx={10} fill={dawn ? "#c92a2a" : "#2a0d0d"} stroke={INK} strokeWidth={5} />
  <text x={960} y={290} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={62} fill={dawn ? "#fff" : "#ff6b6b"} style={dawn ? undefined : { filter: "drop-shadow(0 0 14px #ff3b30)" }}>MEGA MART</text>
  {[[60, 520], [1440, 1820]].map(([a, b], k) => Array.from({ length: 4 }, (_, i) => <rect key={`${k}${i}`} x={a + i * (b - a) / 4 + 10} y={360} width={(b - a) / 4 - 20} height={140} fill={dawn ? "#bcd3e3" : "#ffd98a"} opacity={dawn ? 0.9 : 0.55} stroke={INK} strokeWidth={4} />))}
  <rect x={820} y={380} width={280} height={190} fill={dawn ? "#bcd3e3" : "#ffe7a8"} opacity={dawn ? 0.9 : 0.7} stroke={INK} strokeWidth={5} /><line x1={960} y1={380} x2={960} y2={570} stroke={INK} strokeWidth={4} />
</>);
export const ParkingFarNight: React.FC = () => <ParkingFar />;
export const ParkingFarDawn: React.FC = () => <ParkingFar dawn />;
export const ParkingGround: React.FC = () => W(<>
  <defs><Tex id="pasph" f="0.75" a={0.28} seed={12} /><linearGradient id="pag" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#3b3f46" /><stop offset="100%" stopColor="#2b2e33" /></linearGradient>
    <radialGradient id="plamp" cx="50%" cy="0%" r="80%"><stop offset="0%" stopColor="#ffd98a" stopOpacity="0.28" /><stop offset="100%" stopColor="#ffd98a" stopOpacity="0" /></radialGradient></defs>
  <rect x={-OX} y={560} width={2400} height={700} fill="url(#pag)" />
  <rect x={-OX} y={560} width={2400} height={700} fill="#fff" filter="url(#pasph)" />
  <rect x={-OX} y={560} width={2400} height={24} fill="#8f8a80" stroke={INK} strokeWidth={4} />
  {Array.from({ length: 11 }, (_, i) => { const x = 160 + i * 168; return <path key={i} d={`M${x},690 L${x - 90},920`} stroke="#d8cf8a" strokeWidth={9} opacity={0.28} strokeDasharray={`${18 + (i % 3) * 10} 26`} />; })}
  <path d="M-240,680 L2160,680" stroke="#d8cf8a" strokeWidth={6} opacity={0.2} strokeDasharray="30 40" />
  {[300, 1620].map((x) => <g key={x}><rect x={x - 8} y={300} width={16} height={460} fill="#2a2d33" stroke={INK} strokeWidth={3} /><path d={`M${x},304 q60,-20 90,6`} stroke="#2a2d33" strokeWidth={10} fill="none" /><ellipse cx={x + 90} cy={318} rx={26} ry={10} fill="#fff1c2" /><ellipse cx={x + 90} cy={760} rx={320} ry={120} fill="url(#plamp)" /></g>)}
</>);

// ======================= RESTAURANT KITCHEN (night) =======================
export const Kitchen: React.FC = () => W(<>
  <defs><pattern id="ktile" width="60" height="40" patternUnits="userSpaceOnUse"><rect width="60" height="40" fill="#e9eef1" /><path d="M0,0 H60 M0,0 V40" stroke="#c4ccd2" strokeWidth={3} /></pattern>
    <linearGradient id="ksteel" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#d9dee3" /><stop offset="50%" stopColor="#aab2ba" /><stop offset="100%" stopColor="#8a929a" /></linearGradient>
    <radialGradient id="kdim" cx="50%" cy="40%" r="75%"><stop offset="40%" stopColor="#000" stopOpacity="0" /><stop offset="100%" stopColor="#000" stopOpacity="0.55" /></radialGradient></defs>
  <rect x={-OX} y={-OY} width={2400} height={900} fill="url(#ktile)" />
  <path d="M300,-160 L1620,-160 L1500,140 L420,140Z" fill="url(#ksteel)" stroke={INK} strokeWidth={6} />
  <rect x={420} y={140} width={1080} height={24} fill="#7a828a" stroke={INK} strokeWidth={4} />
  <rect x={-OX} y={420} width={2400} height={300} fill="url(#ksteel)" stroke={INK} strokeWidth={6} />
  <rect x={-OX} y={410} width={2400} height={22} fill="#e6eaee" stroke={INK} strokeWidth={4} />
  {[120, 620, 1120, 1620].map((x) => <g key={x}><rect x={x} y={460} width={360} height={220} rx={8} fill="none" stroke="#6a727a" strokeWidth={4} /><rect x={x + 150} y={480} width={60} height={10} rx={5} fill="#6a727a" /></g>)}
  <g transform="translate(1040,300)"><rect x={-110} y={0} width={220} height={110} fill="#bfc6cd" stroke={INK} strokeWidth={5} /><path d="M-10,0 L-10,-80 Q-10,-110 30,-110 L60,-110" stroke="#9aa3ad" strokeWidth={14} fill="none" strokeLinecap="round" /></g>
  {[[300, 260, "#c92a2a"], [520, 250, "#3a3d45"], [1500, 270, "#f08c00"]].map(([x, y, c], i) => <g key={i}><ellipse cx={x as number} cy={(y as number) + 130} rx={70} ry={18} fill={c as string} stroke={INK} strokeWidth={4} /><rect x={(x as number) - 60} y={(y as number) + 80} width={120} height={50} fill={c as string} stroke={INK} strokeWidth={4} /></g>)}
  <rect x={-OX} y={720} width={2400} height={540} fill="#5b5f66" />
  {Array.from({ length: 20 }, (_, i) => Array.from({ length: 6 }, (_, j) => (i + j) % 2 ? <rect key={`${i}${j}`} x={-240 + i * 130} y={720 + j * 90} width={130} height={90} fill="#3e4248" /> : null))}
  <rect x={-OX} y={-OY} width={2400} height={1400} fill="url(#kdim)" />
</>);

// ======================= GARAGE interior (junk + empty) =======================
export const GarageEmpty: React.FC = () => W(<>
  <defs><pattern id="gpeg" width="30" height="30" patternUnits="userSpaceOnUse"><rect width="30" height="30" fill="#c9a77a" /><circle cx="15" cy="15" r="3" fill="#8a6a44" /></pattern>
    <linearGradient id="gfl" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#9a968e" /><stop offset="100%" stopColor="#bdb8ae" /></linearGradient><Tex id="gcon" f="0.8" a={0.2} seed={9} /></defs>
  <rect x={-OX} y={-OY} width={2400} height={900} fill="#b9b4aa" />
  <rect x={300} y={150} width={1320} height={420} fill="url(#gpeg)" stroke={INK} strokeWidth={6} />
  {[[420, 260], [560, 250], [700, 270], [1400, 260], [1500, 240]].map(([x, y], i) => <g key={i}><line x1={x} y1={y - 40} x2={x} y2={y - 20} stroke={INK} strokeWidth={4} /><rect x={x - 18} y={y - 20} width={36} height={90} rx={6} fill={["#c92a2a", "#1c7ed6", "#2b8a3e", "#f08c00", "#5f3dc4"][i]} stroke={INK} strokeWidth={4} /></g>)}
  <rect x={-OX} y={600} width={2400} height={660} fill="url(#gfl)" stroke={INK} strokeWidth={5} />
  <rect x={-OX} y={600} width={2400} height={660} fill="#fff" filter="url(#gcon)" />
  <ellipse cx={1100} cy={880} rx={140} ry={30} fill="#7d786e" opacity={0.35} />
  <rect x={-OX} y={-OY} width={180} height={1400} fill="#8f8a80" stroke={INK} strokeWidth={6} /><rect x={1980} y={-OY} width={180} height={1400} fill="#8f8a80" stroke={INK} strokeWidth={6} />
  <rect x={-60} y={-OY} width={2040} height={130} fill="#d9d4c9" stroke={INK} strokeWidth={6} />
  {[0, 1, 2].map((i) => <line key={i} x1={-60} y1={-140 + i * 40} x2={1980} y2={-140 + i * 40} stroke="#a9a49a" strokeWidth={4} />)}
</>);
export const GarageJunk: React.FC = () => W(<>
  {Array.from({ length: 16 }, (_, i) => { const x = 220 + r(`gx${i}`) * 1480, y = 470 + r(`gy${i}`) * 220, w = 90 + r(`gw${i}`) * 120, h = 70 + r(`gh${i}`) * 90;
    return <g key={i} transform={`rotate(${(r(`ga${i}`) - 0.5) * 16} ${x} ${y})`}><rect x={x} y={y} width={w} height={h} fill={["#c9a26a", "#b98a52", "#d4b48f"][i % 3]} stroke={INK} strokeWidth={5} /><line x1={x} y1={y + h / 2} x2={x + w} y2={y + h / 2} stroke="#8a6a44" strokeWidth={6} /></g>; })}
  <g transform="translate(330,620)"><rect x={0} y={-220} width={150} height={250} rx={10} fill="#eef1f4" stroke={INK} strokeWidth={6} /><line x1={0} y1={-130} x2={150} y2={-130} stroke={INK} strokeWidth={5} /><rect x={120} y={-200} width={10} height={50} fill="#9aa3ad" /></g>
  <g transform="translate(1520,640)"><circle cx={-60} cy={0} r={46} fill="none" stroke={INK} strokeWidth={8} /><circle cx={60} cy={0} r={46} fill="none" stroke={INK} strokeWidth={8} /><path d="M-60,0 L-10,-60 L50,-60 L60,0 M-10,-60 L0,0 L-60,0" stroke="#c92a2a" strokeWidth={8} fill="none" /></g>
  <g transform="translate(900,560) rotate(-8)"><rect x={-70} y={-50} width={140} height={100} rx={8} fill="#3a3d45" stroke={INK} strokeWidth={5} /><rect x={-56} y={-38} width={112} height={72} fill="#5f7486" /></g>
  <path d="M600,700 Q700,640 820,700 L800,760 L620,760Z" fill="#8a5a2b" stroke={INK} strokeWidth={5} />
</>);

// ======================= CONSTRUCTION SITE (day) =======================
// ground from y 640 (dirt). House frame x 300..1100. Lumber pile fg at x 640..1060, y 770..1000.
export const ConstructionGround: React.FC = () => W(<>
  <defs><linearGradient id="cdirt" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#b98a5c" /><stop offset="100%" stopColor="#9a6e45" /></linearGradient><Tex id="cdt" f="0.5" a={0.3} seed={21} /></defs>
  <rect x={-OX} y={640} width={2400} height={620} fill="url(#cdirt)" stroke={INK} strokeWidth={4} />
  <rect x={-OX} y={640} width={2400} height={620} fill="#fff" filter="url(#cdt)" />
  {Array.from({ length: 30 }, (_, i) => <ellipse key={i} cx={-200 + r(`cs${i}`) * 2350} cy={680 + r(`cy${i}`) * 500} rx={10 + r(`cr${i}`) * 18} ry={5 + r(`cr${i}`) * 6} fill="#7a5638" opacity={0.6} />)}
  {/* house frame */}
  <g stroke={INK} strokeWidth={5}>
    <rect x={300} y={640} width={800} height={20} fill="#9aa3ad" />
    {Array.from({ length: 11 }, (_, i) => <rect key={i} x={310 + i * 76} y={380} width={22} height={260} fill="#e0b47a" />)}
    <rect x={300} y={370} width={800} height={22} fill="#e0b47a" />
    <path d="M280,372 L700,170 L1120,372" fill="none" stroke="#c99a5f" strokeWidth={22} /><path d="M280,372 L700,170 L1120,372" fill="none" />
    {Array.from({ length: 9 }, (_, i) => <line key={i} x1={360 + i * 85} y1={372} x2={700} y2={180} stroke="#d4a86e" strokeWidth={8} opacity={0.0} />)}
    {Array.from({ length: 7 }, (_, i) => { const x = 380 + i * 100; const y = 372 - (x < 700 ? (x - 280) : (1120 - x)) * 0.48; return <line key={i} x1={x} y1={372} x2={x} y2={y} stroke="#d4a86e" strokeWidth={10} />; })}
    <rect x={540} y={480} width={110} height={160} fill="none" stroke="#8a6a44" strokeWidth={10} />
  </g>
  {/* chain-link fence */}
  <g opacity={0.8}><rect x={1300} y={500} width={900} height={150} fill="none" stroke="#7a828a" strokeWidth={5} />{Array.from({ length: 30 }, (_, i) => <path key={i} d={`M${1300 + i * 30},500 l30,150 M${1330 + i * 30},500 l-30,150`} stroke="#9aa3ad" strokeWidth={2} />)}{[1300, 1600, 1900, 2190].map((x) => <rect key={x} x={x - 6} y={490} width={12} height={170} fill="#5b636b" />)}</g>
  <g transform="translate(1180,600)"><path d="M0,40 L60,-40 L120,40Z" fill="#ff922b" stroke={INK} strokeWidth={4} /><rect x={50} y={-40} width={20} height={80} fill="#ff922b" /></g>
</>);
export const ConstructionFg: React.FC = () => W(<>
  {Array.from({ length: 6 }, (_, i) => <g key={i} transform={`translate(${660 + (i % 2) * 20},${790 + i * 36})`}><rect width={400} height={34} fill={i % 2 ? "#d9a86a" : "#c99a5f"} stroke={INK} strokeWidth={4} />{[60, 160, 260, 340].map((x) => <circle key={x} cx={x} cy={17} r={5} fill="#8a6a44" />)}</g>)}
</>);

// ======================= HALLWAY (dusk, muted) =======================
export const Hallway: React.FC = () => W(<>
  <defs><linearGradient id="hw" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#4a4e5e" /><stop offset="50%" stopColor="#5d6274" /><stop offset="100%" stopColor="#43475a" /></linearGradient>
    <Tex id="hwt" f="0.9" a={0.12} seed={31} /><radialGradient id="hwl" cx="50%" cy="20%" r="70%"><stop offset="0%" stopColor="#ffd9a0" stopOpacity="0.25" /><stop offset="100%" stopColor="#ffd9a0" stopOpacity="0" /></radialGradient>
    <linearGradient id="hfl" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#5b4636" /><stop offset="100%" stopColor="#3a2c22" /></linearGradient></defs>
  <rect x={-OX} y={-OY} width={2400} height={1400} fill="url(#hw)" /><rect x={-OX} y={-OY} width={2400} height={1400} fill="#fff" filter="url(#hwt)" />
  <rect x={-OX} y={-OY} width={2400} height={140} fill="#3a3d4a" />
  <rect x={780} y={170} width={360} height={560} fill="#2c2420" stroke={INK} strokeWidth={8} /><rect x={800} y={190} width={320} height={540} fill="#4a3a30" /><circle cx={1090} cy={470} r={10} fill="#c9a23a" />
  <rect x={300} y={260} width={240} height={180} fill="#2a2d38" stroke={INK} strokeWidth={6} /><rect x={318} y={278} width={204} height={144} fill="#6a7088" opacity={0.6} />
  <rect x={1400} y={220} width={300} height={220} fill="#2a2d38" stroke={INK} strokeWidth={6} /><rect x={1420} y={240} width={260} height={180} fill="#3c4a6a" /><circle cx={1600} cy={300} r={26} fill="#ffe7a8" opacity={0.7} />
  <rect x={-OX} y={730} width={2400} height={530} fill="url(#hfl)" stroke={INK} strokeWidth={5} />
  {Array.from({ length: 12 }, (_, i) => <line key={i} x1={-240 + i * 220} y1={730} x2={-240 + i * 220 - 80} y2={1260} stroke="#2a2018" strokeWidth={3} opacity={0.5} />)}
  <rect x={-OX} y={712} width={2400} height={22} fill="#2a2d38" />
  <ellipse cx={960} cy={300} rx={700} ry={500} fill="url(#hwl)" />
</>);

// ======================= LAUNDROMAT interior =======================
export const Laundromat: React.FC = () => W(<>
  <defs><linearGradient id="lw" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#d9e8ef" /><stop offset="100%" stopColor="#b9ccd6" /></linearGradient>
    <pattern id="lfl" width="80" height="80" patternUnits="userSpaceOnUse"><rect width="80" height="80" fill="#e9eef1" /><rect width="40" height="40" fill="#cdd6dc" /><rect x="40" y="40" width="40" height="40" fill="#cdd6dc" /></pattern></defs>
  <rect x={-OX} y={-OY} width={2400} height={900} fill="url(#lw)" />
  <rect x={1500} y={40} width={560} height={300} fill="#1c2340" stroke={INK} strokeWidth={8} />
  <text x={1780} y={210} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={64} fill="#ff6bd6" style={{ filter: "drop-shadow(0 0 14px #ff6bd6)" }}>WASH &amp; FOLD</text>
  <rect x={-OX} y={330} width={2400} height={20} fill="#9aa3ad" />
  {Array.from({ length: 9 }, (_, i) => <g key={i} transform={`translate(${-100 + i * 220},360)`}><rect width={200} height={360} rx={12} fill="#f4f6f8" stroke={INK} strokeWidth={6} /><rect width={200} height={60} rx={10} fill="#dfe4ea" stroke={INK} strokeWidth={5} /><circle cx={160} cy={30} r={10} fill="#47d7ff" stroke={INK} strokeWidth={3} /><rect x={20} y={22} width={60} height={16} rx={4} fill="#2a2d33" /><circle cx={100} cy={200} r={70} fill="#9aa3ad" stroke={INK} strokeWidth={6} /><circle cx={100} cy={200} r={54} fill="#7ab3d6" stroke={INK} strokeWidth={4} /></g>)}
  <rect x={-OX} y={720} width={2400} height={540} fill="url(#lfl)" stroke={INK} strokeWidth={5} />
</>);
export const LaundryFg: React.FC = () => W(<>
  <rect x={540} y={780} width={840} height={40} rx={8} fill="#c9a26a" stroke={INK} strokeWidth={6} /><rect x={560} y={820} width={800} height={420} fill="#a8723c" stroke={INK} strokeWidth={6} />
  {[0, 1, 2].map((i) => <rect key={i} x={620 + i * 70} y={740 - i * 4} width={160} height={40} rx={6} fill={["#ffb3c7", "#bfe3ff", "#fff07a"][i]} stroke={INK} strokeWidth={4} transform={`rotate(${(i - 1) * 3} ${700 + i * 70} 760)`} />)}
</>);
export const BioFg: React.FC = () => W(<>
  <rect x={700} y={780} width={500} height={460} rx={14} fill="#e03131" stroke={INK} strokeWidth={8} /><rect x={690} y={760} width={520} height={40} rx={10} fill="#c92a2a" stroke={INK} strokeWidth={6} />
  <g transform="translate(950,950) scale(0.8)"><circle r={96} fill="#ffd43b" stroke={INK} strokeWidth={6} />{[0, 120, 240].map((a) => <g key={a} transform={`rotate(${a})`}><circle cx={0} cy={-40} r={30} fill="none" stroke={INK} strokeWidth={14} /><circle cx={0} cy={-52} r={18} fill="#ffd43b" /></g>)}<circle r={14} fill="none" stroke={INK} strokeWidth={8} /></g>
  <text x={950} y={1110} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={44} fill="#fff">BIOHAZARD</text>
</>);
