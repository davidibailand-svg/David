// Ugly Businesses - shared looks, poses, plates and the reusable OFFICE set.
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, spring, staticFile } from "remotion";
import { clamp, Depth, prog, S, useSec } from "../../styles/stickstory/core";
import { Character, Look2, P2, usePose2, useExpr2, Expr } from "../../styles/stickstory/rig2";
import { Diploma, Report } from "./Icons";

export const SLUG = "ugly-businesses-10k";
export const plate = (n: string, style?: React.CSSProperties) => <Img src={staticFile(`${SLUG}/plate_UB${n}.png`)} style={{ position: "absolute", left: -240, top: -160, width: 2400, height: 1400, ...style }} />;
export const fmt = (n: number) => Math.round(n).toLocaleString("en-US");

const HAIR = { hair: "swoop" as const, hairColor: "#4a2f1e", hairLight: "#8a5a3a", brow: "#3a2414" };
export const DANNY: Look2 = { ...HAIR, outfit: "suit", hoodie: ["#7d8794", "#555e6a", "#a3acb8"], shirt: "#eef3f8", tie: "#2f6fd6" };
export const DANNY_WORK: Look2 = { ...HAIR, hoodie: ["#3aa655", "#1e6b30", "#6fd27f"], print: "#ffc23d" };
export const BOSS: Look2 = { hair: "bald", hairColor: "#6b6b6b", hairLight: "#9a9a9a", brow: "#4a4a4a", mustache: true, glasses: "rect", outfit: "suit", hoodie: ["#2c3f6b", "#1b2848", "#4a63a0"], tie: "#b3261e", wrinkles: true, skin: ["#ffd2a8", "#e8a676", "#ad6a40"] };

// extra poses for this video
Object.assign(P2, {
  scoop: { ls: 30, le: -50, rs: 40, re: -20, lean: 6, lookX: 0.3, lookY: 0.8, dy: 6 },
  scoop2: { ls: 34, le: -46, rs: 52, re: -6, lean: 9, lookX: 0.4, lookY: 0.9, dy: 10 },
  crossArms: { ls: 52, le: -150, rs: 52, re: -150, tilt: -5, lean: -3, lookX: -0.3 },
  tieYank: { ls: 14, le: -10, rs: 34, re: -152, tilt: 7, lookX: -0.2, lookY: -0.1, rh: "fist" },
  gloveSnap: { ls: 58, le: -112, rs: 64, re: -98, lookX: 0.2, lookY: 0.5, lh: "fist", rh: "open" },
  presentL: { ls: 98, le: -6, rs: 14, re: -10, lh: "point", lookX: -0.8 },
  bossPoint: { ls: 96, le: -2, rs: 44, re: -96, lh: "point", lookX: -0.9, lean: -4 },
  fistDesk: { ls: 38, le: -78, rs: 62, re: -34, tilt: -4, lookX: 0.1, lookY: 0.2 },
});
export { Character, usePose2, useExpr2 };
export type { Expr };

/** mini phone held in a character's hand (hand coords). screen: "lock" | "paid" | "bank" */
export const PhoneProp: React.FC<{ screen: "lock" | "paid" | "bank"; on?: number }> = ({ screen, on = 1 }) =>
  <g transform="translate(0,-6)">
    <rect x={-22} y={-80} width={44} height={80} rx={8} fill="#15161c" stroke={S.ink} strokeWidth={4} />
    <rect x={-18} y={-74} width={36} height={66} rx={4} fill={screen === "paid" ? "#0f2a17" : screen === "bank" ? "#2a0f0f" : "#1d2540"} opacity={on} />
    {screen === "paid" && <g><circle cx={0} cy={-52} r={9} fill="#76ff3a" /><path d="M-4,-52 l3,4 l6,-8" stroke="#0f2a17" strokeWidth={3} fill="none" /><text x={0} y={-28} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={11} fill="#76ff3a">+$110</text></g>}
    {screen === "bank" && <text x={0} y={-36} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={9} fill="#ff6b6b">$412</text>}
    {screen === "lock" && <text x={0} y={-44} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={10} fill="#9fb3d9">9:12</text>}
    <ellipse cx={0} cy={-41} rx={34} ry={46} fill={screen === "paid" ? "#76ff3a" : "#47d7ff"} opacity={0.12 * on} />
  </g>;

// ---------------- OFFICE set ----------------
type OfficeCfg = {
  danny?: { pose: { t: number; p: string; stiff?: number }[]; expr: { t: number; e: Expr }[]; prop?: (s: number) => React.ReactNode; talkFrom?: number; sweat?: boolean };
  screen?: "sheet" | "calendar"; calT?: number; fa?: [number, number]; noFg?: boolean; clockSweep?: number; van?: boolean; boss?: { tIn: number }; diplomaT?: number; reportT?: number;
};
const Van: React.FC<{ x: number }> = ({ x }) => <g transform={`translate(${x},470)`}>
  <ellipse cx={0} cy={6} rx={92} ry={10} fill="rgba(0,0,0,0.35)" />
  <path d="M-86,0 L-86,-70 Q-86,-78 -78,-78 L40,-78 L70,-46 L88,-40 L88,0Z" fill="#e9e2cf" stroke={S.ink} strokeWidth={4} strokeLinejoin="round" />
  <path d="M44,-72 L66,-46 L44,-46Z" fill="#9fc6e0" stroke={S.ink} strokeWidth={3} />
  <path d="M-86,-30 Q-40,-20 0,-34 Q30,-44 88,-30 L88,-14 L-86,-14Z" fill="#a8743f" opacity={0.55} />
  <text x={-24} y={-48} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={15} fill="#5b3a1a">SCOOP CREW</text>
  <path d="M-62,-26 q4,-10 10,-8 q2,-8 8,-6 q6,4 2,10 q8,0 6,8Z" fill="#7a4a24" stroke={S.ink} strokeWidth={2} />
  {[-56, 52].map((wx) => <g key={wx}><circle cx={wx} cy={0} r={15} fill="#222" stroke={S.ink} strokeWidth={4} /><circle cx={wx} cy={0} r={5} fill="#9aa3ad" /></g>)}
</g>;
export const vanX = (s: number) => s < 38.8 ? interpolate(s, [37.5, 38.8], [1250, 1640], { ...clamp, easing: Easing.out(Easing.quad) }) : s < 39.6 ? 1640 : interpolate(s, [39.6, 40.5], [1640, 2060], { ...clamp, easing: Easing.in(Easing.quad) });

const Clock: React.FC<{ sweep?: number }> = ({ sweep }) => { const { s } = useSec();
  const sp = sweep !== undefined ? prog(s, sweep, 0.7, Easing.inOut(Easing.cubic)) : 0;
  const hr = 270 + sp * 240, mn = s * 6 + sp * 360 * 8, sec = Math.floor(s) * 6;
  const hand = (a: number, l: number, w: number, c = S.ink) => <line x1={300} y1={190} x2={300 + Math.sin(a * Math.PI / 180) * l} y2={190 - Math.cos(a * Math.PI / 180) * l} stroke={c} strokeWidth={w} strokeLinecap="round" />;
  return <g>{hand(hr, 26, 7)}{hand(mn, 40, 5)}{hand(sec, 44, 2, "#d23b3b")}<circle cx={300} cy={190} r={5} fill={S.ink} /></g>; };

const Sheet: React.FC = () => <div style={{ position: "absolute", left: 912, top: 318, width: 416, height: 282, background: "#e9edf1", overflow: "hidden", fontFamily: S.bold }}>
  <div style={{ height: 22, background: "#1f7a4a", color: "#fff", fontSize: 11, fontWeight: 800, padding: "4px 8px" }}>Q3_report_FINAL_v7.xlsx</div>
  {Array.from({ length: 13 }, (_, r) => <div key={r} style={{ display: "flex", height: 20 }}>{Array.from({ length: 7 }, (_, c) => <div key={c} style={{ width: c ? 62 : 44, borderRight: "1px solid #c3cad1", borderBottom: "1px solid #c3cad1", background: r === 0 || c === 0 ? "#d5dbe1" : "#fff", fontSize: 9, color: "#556", padding: "3px 4px", fontWeight: 800 }}>{r && c ? ((r * 37 + c * 91) % 900 + 100) : ""}</div>)}</div>)}
</div>;
const Calendar: React.FC<{ t: number }> = ({ t }) => { const { s } = useSec(); const days = ["MON", "TUE", "WED", "THU", "FRI"];
  return <div style={{ position: "absolute", left: 912, top: 318, width: 416, height: 282, background: "#f4f6f8", overflow: "hidden", fontFamily: S.bold }}>
    <div style={{ height: 24, background: "#2f6fd6", color: "#fff", fontSize: 12, fontWeight: 900, padding: "5px 8px" }}>CALENDAR · THIS WEEK</div>
    <div style={{ display: "flex" }}>{days.map((d) => <div key={d} style={{ width: 83.2, textAlign: "center", fontSize: 11, fontWeight: 900, color: "#445", padding: 3 }}>{d}</div>)}</div>
    {Array.from({ length: 5 }, (_, c) => Array.from({ length: 6 }, (_, r) => { const i = r * 5 + c; const p = prog(s, t + ((i * 7) % 30) * 0.035, 0.18, Easing.out(Easing.back(2)));
      return <div key={i} style={{ position: "absolute", left: 4 + c * 83.2, top: 50 + r * 38, width: 76, height: 32, borderRadius: 5, background: ["#ff6b6b", "#ff922b", "#fa5252", "#f76707"][i % 4], transform: `scale(${p})`, color: "#fff", fontSize: 9, fontWeight: 900, padding: "4px 5px", boxShadow: "0 2px 0 rgba(0,0,0,0.2)" }}>MEETING</div>; }))}
  </div>; };

export const Office: React.FC<OfficeCfg> = ({ danny, fa, noFg, screen = "sheet", calT = 0, clockSweep, van, boss, diplomaT, reportT }) => {
  const { s, f, fps, fr } = useSec();
  const dp = usePose2(danny?.pose ?? [{ t: 0, p: "idle" }]); const de = useExpr2(danny?.expr ?? [{ t: 0, e: "neutral" }]);
  const bp = usePose2([{ t: 0, p: "bossPoint" }]); const bossX = boss ? interpolate(s, [boss.tIn, boss.tIn + 0.45], [2150, 1580], { ...clamp, easing: Easing.out(Easing.back(1.1)) }) : 0;
  const rp = reportT !== undefined ? prog(s, reportT, 0.45, Easing.in(Easing.quad)) : 0;
  const dip = diplomaT !== undefined && f >= fr(diplomaT) ? spring({ frame: f - fr(diplomaT), fps, config: { damping: 9, stiffness: 180 } }) : 0;
  return <>
    <Depth d={2.4} ax={fa?.[0]} ay={fa?.[1]}>{plate("OfficeFar")}{van && <svg width={2400} height={1400} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><Van x={vanX(s)} /></svg>}</Depth>
    {plate("OfficeWall")}
    <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
      <Clock sweep={clockSweep} />
      {dip > 0 && <g transform={`translate(1000,200) scale(${dip}) rotate(${(1 - dip) * 20})`}><Diploma /></g>}
    </svg>
    {screen === "sheet" ? <Sheet /> : <Calendar t={calT} />}
    {plate("OfficeDesk")}
    <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
      {danny && dp && de && <Character id={`dn${danny.pose[0].t}`} x={640} y={560} R={100} L={DANNY} pose={dp.pose} impact={dp.impact} expr={de} clipY={712} sweat={danny.sweat}
        talk={0} prop={danny.prop ? danny.prop(s) : undefined} />}
      {boss && s > boss.tIn - 0.05 && <Character id="boss" x={bossX} y={548} R={98} L={BOSS} pose={bp.pose} expr={{ e: s < 27.6 ? "angry" : "smirk", at: s < 27.6 ? boss.tIn : 27.6 }} clipY={712}
        prop={s < (reportT ?? 99) ? <g transform="translate(6,-20)"><Report /></g> : undefined} />}
      {reportT !== undefined && s >= reportT && <g transform={`translate(${interpolate(rp, [0, 1], [bossX + 160, 430])},${interpolate(rp, [0, 1], [500, 664]) - Math.sin(rp * Math.PI) * 120}) rotate(${(1 - rp) * 200 - 6}) scale(${1 + rp * 0.2})`}><Report /></g>}
    </svg>
    <div style={{ position: "absolute", left: 912, top: 318, width: 416, height: 282, background: "linear-gradient(120deg, rgba(255,255,255,0.12), rgba(255,255,255,0) 40%)", pointerEvents: "none" }} />
    <div style={{ position: "absolute", left: 500, top: 250, width: 1100, height: 600, background: "radial-gradient(ellipse at 55% 40%, rgba(200,225,255,0.12), rgba(0,0,0,0) 60%)", mixBlendMode: "screen", pointerEvents: "none" }} />
    {!noFg && <Depth d={0.7}>{plate("OfficeFg")}</Depth>}
  </>;
};

/** dark stage backgrounds */
export const Stage: React.FC<{ c1: string; c2: string; children?: React.ReactNode }> = ({ c1, c2, children }) =>
  <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 42%, ${c1} 0%, ${c2} 72%)` }}>{children}</AbsoluteFill>;
export const Label: React.FC<{ x: number; y: number; t: number; t2?: number; text: string; size?: number; color?: string; rot?: number; align?: "left" | "center" }> = ({ x, y, t, t2 = 999, text, size = 40, color = "#fff", rot = 0, align = "left" }) => {
  const { s } = useSec(); if (s < t || s > t2 + 0.2) return null; const o = Math.min(prog(s, t, 0.15), 1 - prog(s, t2, 0.2));
  return <div style={{ position: "absolute", left: x, top: y, transform: `translateX(${align === "center" ? "-50%" : "0"}) rotate(${rot}deg) scale(${0.85 + 0.15 * prog(s, t, 0.2, Easing.out(Easing.back(2)))})`, fontFamily: S.hand, fontWeight: 700, fontSize: size, color, opacity: o, whiteSpace: "nowrap", textShadow: "0 3px 10px #000, 0 0 2px #000" }}>{text}</div>;
};
