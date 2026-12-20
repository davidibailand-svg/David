// Part 3 kit: icons + sets (parking lot, kitchen trap box, garage with couch carry) + faux-3D bars.
import React from "react";
import { Easing, interpolate } from "remotion";
import { clamp, Depth, prog, S, useSec } from "../../styles/stickstory/core";
import { Character, DANNY_WORK, plate, useExpr2, usePose2, Expr } from "./Common";
import { svgAbs } from "./Kit2";
import { Look2 } from "../../styles/stickstory/rig2";
const K = "#17110d", sw = 6;

// ---------- icons ----------
export const Church: React.FC = () => <g><path d="M-70,100 L-70,-10 L0,-70 L70,-10 L70,100Z" fill="#f1e2c4" stroke={K} strokeWidth={sw} strokeLinejoin="round" /><rect x={-14} y={-130} width={28} height={70} fill="#f1e2c4" stroke={K} strokeWidth={5} /><path d="M0,-170 L0,-130 M-14,-155 L14,-155" stroke={K} strokeWidth={7} /><path d="M-22,100 L-22,40 Q0,14 22,40 L22,100Z" fill="#8a5a2b" stroke={K} strokeWidth={4} /></g>;
export const School: React.FC = () => <g><rect x={-120} y={-40} width={240} height={140} fill="#e8a25a" stroke={K} strokeWidth={sw} /><path d="M-40,-40 L0,-90 L40,-40Z" fill="#c0392b" stroke={K} strokeWidth={5} /><circle cy={-58} r={10} fill="#fff" stroke={K} strokeWidth={3} />{[-90, -50, 30, 70].map((x) => <rect key={x} x={x} y={-10} width={26} height={30} fill="#a9d4f0" stroke={K} strokeWidth={3} />)}<rect x={-18} y={40} width={36} height={60} fill="#8a4b3a" stroke={K} strokeWidth={4} /><path d="M100,-40 L100,-110 L140,-96 L100,-82" fill="#e03131" stroke={K} strokeWidth={4} /></g>;
export const Ticket: React.FC = () => <g transform="rotate(-6)"><rect x={-90} y={-110} width={180} height={220} rx={8} fill="#fff6c8" stroke={K} strokeWidth={sw} /><rect x={-90} y={-110} width={180} height={44} rx={8} fill="#e03131" stroke={K} strokeWidth={sw} /><text y={-80} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={26} fill="#fff">FINE</text><text y={0} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={54} fill="#c92a2a">$$$</text>{[30, 54, 78].map((y) => <line key={y} x1={-60} y1={y} x2={60} y2={y} stroke="#9a9a94" strokeWidth={4} />)}</g>;
export const Roller: React.FC = () => <g><rect x={-60} y={-90} width={140} height={90} rx={10} fill="#f2c230" stroke={K} strokeWidth={sw} /><rect x={-30} y={-80} width={60} height={50} fill="#bfe3ff" stroke={K} strokeWidth={4} /><rect x={-150} y={-30} width={120} height={80} rx={40} fill="#5b5f66" stroke={K} strokeWidth={sw} /><circle cx={60} cy={20} r={36} fill="#222" stroke={K} strokeWidth={5} /><rect x={-60} y={0} width={140} height={20} fill="#d9a520" stroke={K} strokeWidth={4} /></g>;
export const Notebook: React.FC = () => <g><rect x={-90} y={-110} width={180} height={220} rx={10} fill="#1c7ed6" stroke={K} strokeWidth={sw} /><rect x={-70} y={-90} width={150} height={190} fill="#fff" stroke={K} strokeWidth={3} />{[-50, -20, 10, 40, 70].map((y, i) => <g key={y}><line x1={-56} y1={y} x2={64} y2={y} stroke="#cfd8e3" strokeWidth={3} /><text x={-52} y={y - 4} fontFamily="Kalam" fontWeight={700} fontSize={20} fill="#2b2418">{["Mega Mart 3/26", "Church 5/26", "Plaza 6/26", "School 8/26", ""][i]}</text></g>)}{Array.from({ length: 6 }, (_, i) => <circle key={i} cx={-90} cy={-90 + i * 36} r={7} fill="#9aa3ad" stroke={K} strokeWidth={3} />)}</g>;
export const OilJug: React.FC = () => <g><path d="M-60,-60 L40,-60 L60,-40 L60,100 L-60,100Z" fill="#ffd43b" stroke={K} strokeWidth={sw} strokeLinejoin="round" /><rect x={10} y={-96} width={36} height={36} fill="#e8a520" stroke={K} strokeWidth={5} /><path d="M-60,-30 Q-100,-30 -100,10 Q-100,40 -60,40" stroke={K} strokeWidth={10} fill="none" /><rect x={-40} y={0} width={80} height={60} rx={6} fill="#fff" stroke={K} strokeWidth={3} /><text y={38} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={22} fill="#b8860b">OIL</text></g>;
export const DumpSign: React.FC = () => <g><rect x={-8} y={-20} width={16} height={140} fill="#5b4430" stroke={K} strokeWidth={4} /><rect x={-150} y={-150} width={300} height={130} rx={10} fill="#2b8a3e" stroke={K} strokeWidth={sw} /><text y={-100} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={30} fill="#fff">LANDFILL</text><text y={-58} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={26} fill="#ffe066">TIPPING FEES</text></g>;
export const Warning: React.FC = () => <g><path d="M0,-100 L110,90 L-110,90Z" fill="#ffd43b" stroke={K} strokeWidth={sw} strokeLinejoin="round" /><rect x={-10} y={-40} width={20} height={80} rx={6} fill={K} /><circle cy={64} r={12} fill={K} /></g>;
export const DonateBox: React.FC = () => <g><path d="M-90,-30 L90,-30 L80,90 L-80,90Z" fill="#c9a26a" stroke={K} strokeWidth={sw} /><path d="M-90,-30 L-60,-80 L60,-80 L90,-30" fill="#b98a52" stroke={K} strokeWidth={5} /><path d="M0,60 C-50,20 -40,-10 -16,-10 C-4,-10 0,0 0,6 C0,0 4,-10 16,-10 C40,-10 50,20 0,60Z" fill="#e03131" stroke={K} strokeWidth={4} /></g>;
export const Recycle: React.FC = () => <g><path d="M-70,-80 L70,-80 L60,100 L-60,100Z" fill="#1c7ed6" stroke={K} strokeWidth={sw} /><g fill="none" stroke="#fff" strokeWidth={12} strokeLinecap="round">{[0, 120, 240].map((a) => <path key={a} transform={`translate(0,14) rotate(${a})`} d="M-10,-40 L20,-40 L34,-14" />)}</g></g>;
export const Shed: React.FC = () => <g><path d="M-110,-10 L0,-90 L110,-10Z" fill="#7a3b2e" stroke={K} strokeWidth={sw} strokeLinejoin="round" /><rect x={-90} y={-10} width={180} height={110} fill="#b98a52" stroke={K} strokeWidth={sw} /><rect x={-34} y={20} width={68} height={80} fill="#8a5a2b" stroke={K} strokeWidth={4} /><path d="M-34,20 L34,100 M34,20 L-34,100" stroke="#5b3a1a" strokeWidth={4} /></g>;
export const KeyIcon: React.FC = () => <g><circle cx={-50} cy={0} r={46} fill="#ffc23d" stroke={K} strokeWidth={sw} /><circle cx={-50} cy={0} r={16} fill="#14161f" /><rect x={-6} y={-14} width={130} height={28} fill="#ffc23d" stroke={K} strokeWidth={5} /><rect x={80} y={14} width={16} height={26} fill="#ffc23d" stroke={K} strokeWidth={4} /><rect x={104} y={14} width={16} height={18} fill="#ffc23d" stroke={K} strokeWidth={4} /></g>;
export const Frame: React.FC = () => <g><rect x={-90} y={-80} width={180} height={160} rx={8} fill="#8a5a2b" stroke={K} strokeWidth={sw} /><rect x={-72} y={-62} width={144} height={124} fill="#ffe8cc" /><circle cx={-24} cy={-14} r={18} fill="#f1b583" stroke={K} strokeWidth={3} /><circle cx={26} cy={-10} r={16} fill="#f1b583" stroke={K} strokeWidth={3} /><path d="M-52,60 Q-24,10 4,60 M0,60 Q26,16 52,60" fill="#47d7ff" stroke={K} strokeWidth={3} /></g>;
export const Couch: React.FC = () => <g><path d="M-170,0 Q-170,-60 -120,-62 L120,-62 Q170,-60 170,0 L170,60 L-170,60Z" fill="#8a4fbf" stroke={K} strokeWidth={sw} /><rect x={-196} y={-10} width={50} height={80} rx={14} fill="#7240a0" stroke={K} strokeWidth={sw} /><rect x={146} y={-10} width={50} height={80} rx={14} fill="#7240a0" stroke={K} strokeWidth={sw} /><rect x={-146} y={10} width={292} height={44} rx={8} fill="#9b64d0" stroke={K} strokeWidth={4} /><line x1={0} y1={10} x2={0} y2={54} stroke={K} strokeWidth={4} /><path d="M-120,-50 L-80,-50" stroke="#fff" strokeWidth={6} opacity={0.35} strokeLinecap="round" /></g>;
export const StripeMachine: React.FC = () => <g><rect x={-90} y={-70} width={180} height={90} rx={12} fill="#f2c230" stroke={K} strokeWidth={sw} /><rect x={-70} y={-56} width={70} height={46} rx={6} fill="#2a2d33" /><rect x={20} y={-110} width={40} height={50} rx={6} fill="#ffd43b" stroke={K} strokeWidth={4} /><path d="M80,-60 L140,-150" stroke="#2a2d33" strokeWidth={10} strokeLinecap="round" />{[-60, 60].map((x) => <circle key={x} cx={x} cy={34} r={22} fill="#222" stroke={K} strokeWidth={5} />)}</g>;

// ---------- PARKING LOT set ----------
export const lineD = (i: number) => { const x = 160 + i * 168; return `M${x},690 L${x - 90},920`; };
export const ParkingSet: React.FC<{ dawn?: boolean; fresh?: (i: number, s: number) => number; danny?: { x: (s: number) => number; pose: { t: number; p: string; stiff?: number }[]; expr: { t: number; e: Expr }[] }; children?: React.ReactNode; gleam?: boolean }> = ({ dawn, fresh, danny, children, gleam }) => {
  const { s } = useSec(); const dp = usePose2(danny?.pose ?? [{ t: 0, p: "idle" }]); const de = useExpr2(danny?.expr ?? [{ t: 0, e: "neutral" }]); const dx = danny ? danny.x(s) : 0;
  return <>
    <Depth d={2.2}>{plate(dawn ? "ParkingFarDawn" : "ParkingFarNight")}</Depth>
    {plate("ParkingGround")}
    <svg width={1920} height={1080} style={svgAbs}>
      {fresh && Array.from({ length: 11 }, (_, i) => { const p = fresh(i, s); return p > 0 ? <path key={i} d={lineD(i)} stroke="#ffd43b" strokeWidth={10} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} strokeLinecap="round" style={gleam ? { filter: "drop-shadow(0 0 8px #ffd43b)" } : undefined} /> : null; })}
      {children}
      {danny && <g><Character id="pkd" x={dx} y={720} R={78} L={DANNY_WORK} pose={dp.pose} impact={dp.impact} expr={de} /><g transform={`translate(${dx + 40},860) scale(1.25)`}><StripeMachine /></g></g>}
    </svg>
  </>;
};

// ---------- KITCHEN set (trap box in front) ----------
export const KitchenSet: React.FC<{ lid?: number; pose: { t: number; p: string; stiff?: number }[]; expr: { t: number; e: Expr }[]; stink?: number; hose?: boolean }> = ({ lid, pose, expr, stink, hose }) => {
  const { s } = useSec(); const dp = usePose2(pose); const de = useExpr2(expr); const lp = lid !== undefined ? prog(s, lid, 0.35, Easing.out(Easing.back(1.6))) : 0; const st = stink !== undefined ? prog(s, stink, 0.5) : 0;
  return <>{plate("Kitchen")}<svg width={1920} height={1080} style={svgAbs}>
    <Character id="ktd" x={940} y={640} R={88} L={DANNY_WORK} pose={dp.pose} impact={dp.impact} expr={de} />
    <g transform="translate(960,800)">
      <rect x={-200} y={-90} width={400} height={230} rx={14} fill="#aab2ba" stroke={K} strokeWidth={7} /><rect x={-200} y={-90} width={400} height={30} fill="#d9dee3" stroke={K} strokeWidth={5} />
      {lp > 0 && <rect x={-190} y={-110} width={380} height={24} rx={6} fill="#c9d0d6" stroke={K} strokeWidth={5} transform={`rotate(${-75 * lp} -190 -98)`} />}
      {lp > 0.3 && <ellipse cx={0} cy={-84} rx={170} ry={18} fill="#8a6a2a" stroke={K} strokeWidth={4} />}
      <text y={60} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={34} fill="#5b636b">GREASE TRAP</text>
      {hose && <path d="M120,-90 Q160,-260 360,-220" stroke="#2a2d33" strokeWidth={22} fill="none" strokeLinecap="round" />}
    </g>
    {st > 0 && Array.from({ length: 5 }, (_, i) => { const ph = (s * 0.7 + i / 5) % 1; return <path key={i} d={`M${820 + i * 70},${700 - ph * 260} q-24,-30 0,-60 q24,-30 0,-60`} stroke="#9bd35a" strokeWidth={16} fill="none" strokeLinecap="round" opacity={st * (1 - ph) * 0.8} />; })}
  </svg></>;
};

// ---------- GARAGE set (couch carry) ----------
export const HELPER: Look2 = { hair: "spiky", hairColor: "#1d1a22", hairLight: "#4a4458", hoodie: ["#f08c00", "#b35f00", "#ffb04a"], brow: "#1d1a22", skin: ["#e9b98f", "#c98e62", "#8a5a3a"] };
export const GarageSet: React.FC<{ junk?: number; couchX?: (s: number) => number; cheer?: number; dExpr: { t: number; e: Expr }[] }> = ({ junk = 1, couchX, cheer, dExpr }) => {
  const { s } = useSec(); const de = useExpr2(dExpr); const cx = couchX ? couchX(s) : null; const up = cheer !== undefined && s >= cheer;
  const dp = usePose2(up ? [{ t: 0, p: "idle" }, { t: cheer!, p: "headGrab", stiff: 200 }] : [{ t: 0, p: "deskRest" }]); const hp = usePose2(up ? [{ t: 0, p: "idle" }, { t: cheer!, p: "headGrab", stiff: 200 }] : [{ t: 0, p: "deskRest" }]);
  return <>{plate("GarageEmpty")}<div style={{ position: "absolute", left: 0, top: 0, opacity: junk }}>{plate("GarageJunk")}</div>
    <svg width={1920} height={1080} style={svgAbs}>
      {cx !== null && <g>
        <Character id="gd" x={cx - 140} y={700} R={74} L={DANNY_WORK} pose={dp.pose} impact={dp.impact} expr={de} />
        <Character id="gh" x={cx + 150} y={700} R={74} L={HELPER} pose={hp.pose} impact={hp.impact} expr={{ e: up ? "laugh" : "focused", at: up ? cheer! : 0 }} />
        {!up && <g transform={`translate(${cx},${860 + Math.abs(Math.sin(s * 8)) * -6}) scale(1.15)`}><Couch /></g>}
      </g>}
    </svg></>;
};

// ---------- faux 3D bar ----------
export const Bar3: React.FC<{ x: number; base: number; h: number; w?: number; c: [string, string, string]; label: string; value: string; t: number }> = ({ x, base, h, w = 200, c, label, value, t }) => {
  const { s } = useSec(); const p = prog(s, t, 0.8, Easing.out(Easing.cubic)); const hh = h * p; const d = 40;
  return <g opacity={prog(s, t - 0.2, 0.2)}>
    <path d={`M${x - w / 2},${base - hh} L${x - w / 2 + d},${base - hh - d} L${x + w / 2 + d},${base - hh - d} L${x + w / 2},${base - hh}Z`} fill={c[2]} stroke={K} strokeWidth={4} />
    <path d={`M${x + w / 2},${base} L${x + w / 2 + d},${base - d} L${x + w / 2 + d},${base - hh - d} L${x + w / 2},${base - hh}Z`} fill={c[1]} stroke={K} strokeWidth={4} />
    <rect x={x - w / 2} y={base - hh} width={w} height={hh} fill={c[0]} stroke={K} strokeWidth={4} />
    <rect x={x - w / 2 + 12} y={base - hh + 10} width={16} height={Math.max(0, hh - 20)} fill="#fff" opacity={0.25} />
    <text x={x} y={base + 56} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={42} fill="#fff">{label}</text>
    {p > 0.6 && <text x={x + d / 2} y={base - hh - d - 20} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={64} fill={c[2]} stroke="#000" strokeWidth={6} paintOrder="stroke">{value}</text>}
  </g>; };
export { interpolate, clamp, S };
