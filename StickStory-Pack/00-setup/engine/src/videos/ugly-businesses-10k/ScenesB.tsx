// Ugly Businesses - Part 1 scenes 10-15 (40.45 - 94.8 s).
import React from "react";
import { AbsoluteFill, Easing, interpolate, random, spring } from "remotion";
import { measureText } from "@remotion/layout-utils";
import { Cam, clamp, Flash, K, prog, S, tr, useSec } from "../../styles/stickstory/core";
import { HandText, Particles, Sparkle } from "../../styles/stickstory/fx";
import { RingBox } from "../../styles/stickstory/fx2";
import { Character, DANNY, fmt, Label, Office, PhoneProp, Stage, useExpr2, usePose2 } from "./Common";
import { Biohazard, BurstPipe, Bug, Cash, Dumpster, Folder, FuelCan, Glove, Grease, Junk, LoopHouse, Mountain, Poop, PortaPotty, PressureWash, SepticTruck, Shades, Stink, Striping, TaxDoc, TrashBin, Truck, Wallet, Washer } from "./Icons";

const svgAbs: React.CSSProperties = { position: "absolute", left: 0, top: 0, overflow: "visible" };

// ============ 10. THREE SECRET WEAPONS ============
const Weapon: React.FC<{ x: number; t: number; n: number; title: string; sub: string; c: string; icon: React.ReactNode; active: boolean }> = ({ x, t, n, title, sub, c, icon, active }) => {
  const { s, f, fr, fps } = useSec(); const sp = f >= fr(t) ? spring({ frame: f - fr(t), fps, config: { damping: 13, stiffness: 120 } }) : 0;
  const rot = (1 - sp) * 180; const front = rot < 90; const app = prog(s, 40.6 + n * 0.12, 0.4, Easing.out(Easing.back(1.5)));
  return <div style={{ position: "absolute", left: x - 230, top: 260, width: 460, height: 580, perspective: 1400, opacity: (active || s < t ? 1 : 0.45) * app, transform: `scale(${(active ? 1.04 : 0.96) * (0.6 + 0.4 * app)})` }}>
    <div style={{ position: "absolute", inset: 0, transform: `rotateY(${front ? rot : rot - 180}deg)`, borderRadius: 30, overflow: "hidden",
      background: front ? `linear-gradient(160deg, #1b2030, #0b0d14)` : "repeating-linear-gradient(45deg, #1a1d29 0 18px, #141722 18px 36px)", border: `6px solid ${front ? c : "#2c3142"}`, boxShadow: front ? `0 0 40px ${c}` : "0 10px 30px rgba(0,0,0,0.5)" }}>
      {front ? <>
        <div style={{ position: "absolute", left: 24, top: 20, width: 70, height: 70, borderRadius: 35, background: c, color: "#0b0d14", fontFamily: S.bold, fontWeight: 900, fontSize: 44, textAlign: "center", lineHeight: "70px" }}>{n}</div>
        <svg width={460} height={300} style={{ position: "absolute", left: 0, top: 60 }}><g transform="translate(230,150) scale(1.1)">{icon}</g></svg>
        <div style={{ position: "absolute", left: 0, right: 0, top: 370, textAlign: "center", fontFamily: S.hand, fontWeight: 700, fontSize: 54, color: "#fff" }}>{title}</div>
        <div style={{ position: "absolute", left: 30, right: 30, top: 450, textAlign: "center", fontFamily: S.bold, fontWeight: 800, fontSize: 26, color: c }}>{sub}</div>
      </> : <div style={{ position: "absolute", inset: 0, textAlign: "center", lineHeight: "560px", fontFamily: S.hand, fontWeight: 700, fontSize: 180, color: "#2c3142" }}>?</div>}
    </div>
  </div>; };
export const S10Weapons: React.FC = () => { const { s, f, fr, fps } = useSec();
  const cam: K[] = [{ t: 40.3, x: 960, y: 560, z: 0.92 }, { t: 42.8, x: 960, y: 560, z: 0.95 }, { t: 43.3, x: 470, y: 560, z: 1.18 }, { t: 45.6, x: 480, y: 560, z: 1.2 }, { t: 46.1, x: 960, y: 560, z: 1.18 }, { t: 49.1, x: 965, y: 560, z: 1.2 }, { t: 49.6, x: 1450, y: 560, z: 1.18 }, { t: 52.2, x: 1455, y: 560, z: 1.22 }, { t: 52.6, x: 1450, y: 560, z: 1.32 }, { t: 53.4, x: 1450, y: 560, z: 1.34 }];
  const act = s < 43.22 ? 0 : s < 45.86 ? 1 : s < 49.37 ? 2 : 3;
  const st = f >= fr(52.38) ? spring({ frame: f - fr(52.38), fps, config: { damping: 8, stiffness: 260, mass: 0.6 } }) : 0;
  return <Stage c1="#202a44" c2="#05070d">
    <svg width={1920} height={1080} style={svgAbs}><Particles w={1920} h={1080} n={50} color="rgba(155,107,255,0.35)" seed="s10" rise={20} /></svg>
    <Cam keys={cam} shake={[{ t: 52.4, amp: 10, dur: 0.3 }]}>
      <Weapon x={470} t={43.22} n={1} title="NEED, NOT WANT" sub="nobody skips a full septic tank" c="#47d7ff" active={act === 1} icon={<BurstPipe />} />
      <Weapon x={960} t={45.86} n={2} title="THEY COME BACK" sub="weekly, monthly, forever" c="#76ff3a" active={act === 2} icon={<LoopHouse />} />
      <Weapon x={1450} t={49.37} n={3} title="NO COOL KIDS" sub="nobody wants to be 'that guy'" c="#ffc23d" active={act === 3} icon={<g><Shades /><path d="M-90,-80 L90,80 M90,-80 L-90,80" stroke="#ff3b30" strokeWidth={14} strokeLinecap="round" opacity={0.85} /></g>} />
      {st > 0 && <div style={{ position: "absolute", left: 1450 - 260, top: 330, width: 520, height: 120, whiteSpace: "nowrap", transform: `rotate(-10deg) scale(${2.4 - 1.4 * st})`, opacity: Math.min(1, st * 2), background: "#ffd43b", border: "6px solid #17110d", borderRadius: 14, boxShadow: "0 12px 0 rgba(0,0,0,0.4)", display: "flex", alignItems: "center", justifyContent: "center", gap: 14 }}>
        <svg width={90} height={90}><g transform="translate(45,52) scale(0.42)"><Poop flies={false} /></g></svg>
        <div style={{ fontFamily: S.bold, fontWeight: 900, fontSize: 46, color: "#17110d" }}>THE POOP GUY</div></div>}
    </Cam>
    <HandText x={960} y={60} text="3 SECRET WEAPONS" t={40.52} wps={5} size={84} align="center" glow="rgba(155,107,255,0.7)" />
  </Stage>; };

// ============ 11. OFFICE: No way. Degree. Bank account. ============
const BAL = { L: 1180, T: 300, size: 110 };
const balBox = () => { const m = measureText({ text: "$412.08", fontFamily: "Montserrat", fontWeight: "900", fontSize: BAL.size }); return { x: BAL.L + 32 - 4, y: BAL.T + 70 + 11, w: m.width + 8, h: 89 }; };
export const S11NoWay: React.FC = () => { const { s } = useSec();
  const cam: K[] = [{ t: 53.0, x: 760, y: 470, z: 1.55 }, { t: 54.45, x: 770, y: 460, z: 1.58 }, { t: 54.9, x: 860, y: 400, z: 1.42 }, { t: 55.6, x: 850, y: 405, z: 1.44 }, { t: 56.1, x: 720, y: 470, z: 1.62 }, { t: 58.2, x: 700, y: 480, z: 1.78 }];
  return <AbsoluteFill style={{ background: "#1b2027" }}>
    <Cam keys={cam}>
      <Office diplomaT={54.59} danny={{ pose: [{ t: 0, p: "deskRest" }, { t: 53.32, p: "crossArms", stiff: 200 }, { t: 55.85, p: "holdLook", stiff: 180 }, { t: 57.14, p: "leanIn", stiff: 140 }],
        expr: [{ t: 0, e: "neutral" }, { t: 53.32, e: "smirk" }, { t: 54.13, e: "angry" }, { t: 55.91, e: "worried" }, { t: 57.14, e: "focused" }], sweat: s > 56.3,
        prop: (t) => t >= 55.85 && t < 57.2 ? <PhoneProp screen="bank" /> : undefined }} />
      <svg width={1920} height={1080} style={svgAbs}><Sparkle x={1080} y={150} t={54.75} size={40} color={S.accent.gold} /></svg>
    </Cam>
    <Label x={330} y={150} t={54.13} t2={54.55} text="NO WAY." size={80} color="#ff8a7a" rot={-6} />
    {s >= 56.3 && s < 58.1 && <div style={{ position: "absolute", left: BAL.L, top: BAL.T, width: 560, height: 230, borderRadius: 22, background: "rgba(12,14,20,0.94)", border: "3px solid #3a2020", boxShadow: "0 16px 40px rgba(0,0,0,0.6)", fontFamily: S.bold, transform: `translateX(${(1 - prog(s, 56.3, 0.3, Easing.out(Easing.back(1.4)))) * 700}px)` }}>
      <div style={{ position: "absolute", left: 32, top: 24, fontSize: 24, fontWeight: 800, color: "#9aa3b5", letterSpacing: 2 }}>CHECKING BALANCE</div>
      <div style={{ position: "absolute", left: 32, top: 70, fontSize: BAL.size, fontWeight: 900, lineHeight: 1, color: "#ff5a4a", textShadow: "0 0 24px rgba(255,90,74,0.5)" }}>$412.08</div>
    </div>}
    {s >= 56.3 && s < 58.1 && <svg width={1920} height={1080} style={svgAbs}><RingBox {...balBox()} t={56.62} pad={6} sw={6} /></svg>}
  </AbsoluteFill>; };

// ============ 12. $10K/mo = $120K/yr · REVENUE ============
const MONTHS = "JFMAMJJASOND".split("");
export const S12Revenue: React.FC = () => { const { s } = useSec();
  const spread = prog(s, 59.3, 0.9, Easing.inOut(Easing.cubic)); const dim = s > 61.1 && s < 63.25 ? 0.35 : 1;
  const bites = [64.56, 65.04, 65.54]; const z = interpolate(s, [57.8, 70], [1, 1.05]);
  const yr = s >= 59.9; const val = yr ? interpolate(s, [59.9, 60.6], [10000, 120000], { ...clamp, easing: Easing.out(Easing.cubic) }) : interpolate(s, [58.1, 58.9], [0, 10000], { ...clamp, easing: Easing.out(Easing.cubic) });
  const revUp = prog(s, 63.2, 0.5, Easing.inOut(Easing.cubic)); const revSize = 160 - 80 * revUp; const revY = 330 - 250 * revUp;
  const m = measureText({ text: tr("REVENUE"), fontFamily: "Montserrat", fontWeight: "900", fontSize: 160 });
  return <Stage c1="#0f3d22" c2="#020a05">
    <AbsoluteFill style={{ transform: `scale(${z})` }}>
      <svg width={1920} height={1080} style={svgAbs}>
        <Particles w={1920} h={1080} n={40} color="rgba(118,255,58,0.3)" seed="s12" rise={30} />
        <ellipse cx={960} cy={790} rx={820} ry={50} fill="#76ff3a" opacity={0.12} style={{ filter: "blur(16px)" }} />
        {MONTHS.map((mo, i) => { const x0 = 960, x1 = 300 + i * 120; const show = i === 0 ? prog(s, 58.16, 0.3) : prog(s, 59.4 + i * 0.08, 0.25, Easing.out(Easing.back(2)));
          const x = i === 0 ? interpolate(spread, [0, 1], [x0, x1]) : x1; const sc = i === 0 ? interpolate(spread, [0, 1], [2.0, 0.9]) : 0.9;
          const group = Math.floor(i / 4); const lost = s >= bites[group] ? 3 : 0; const nB = 8 - lost;
          return <g key={i} opacity={show * dim}>
            {Array.from({ length: nB }, (_, b) => <g key={b} transform={`translate(${x},${770 - b * 27 * (sc / 0.9)}) scale(${sc})`}><Cash /></g>)}
            {s >= bites[group] && s < bites[group] + 0.8 && Array.from({ length: 3 }, (_, b) => { const u = (s - bites[group]) / 0.8; return <g key={b} transform={`translate(${x + (b - 1) * 30 * u},${770 - (5 + b) * 27 - u * 220}) rotate(${u * 200 * (b - 1)}) scale(0.9)`} opacity={1 - u}><Cash /></g>; })}
            {spread > 0.9 && <text x={x} y={830} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={30} fill="#bfeec8" opacity={spread}>{mo}</text>}
          </g>; })}
        {[[Truck, 64.56, 480], [FuelCan, 65.04, 960], [TaxDoc, 65.54, 1440]].map(([Ic, t, x], i) => { const I = Ic as React.FC; const p = prog(s, t as number, 0.3, Easing.out(Easing.back(2))); const out = prog(s, 66.6, 0.3);
          return s >= (t as number) ? <g key={i} transform={`translate(${x as number},${480 - out * 40}) scale(${0.85 * p})`} opacity={1 - out}><I /><text x={0} y={150} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={46} fill="#ff8a7a">{["trucks", "fuel", "taxes"][i]}</text></g> : null; })}
      </svg>
      {s < 61.1 && <div style={{ position: "absolute", left: 0, right: 0, top: 90, textAlign: "center", fontFamily: S.bold, fontWeight: 900, fontSize: 130, color: S.accent.green, WebkitTextStroke: "8px #052a10", paintOrder: "stroke fill", textShadow: "0 0 40px rgba(118,255,58,0.5)" }}>
        ${fmt(val)}<span style={{ fontFamily: S.hand, fontWeight: 700, fontSize: 72, color: "#fff", WebkitTextStroke: "0px", marginLeft: 20 }}>{yr ? "a year" : "a month"}</span></div>}
      {s >= 62.42 && <div style={{ position: "absolute", left: 0, right: 0, top: revY, textAlign: "center", fontFamily: S.bold, fontWeight: 900, fontSize: revSize, lineHeight: 1, color: "#fff", textShadow: "0 0 30px rgba(255,255,255,0.4), 0 8px 0 #000", transform: `scale(${prog(s, 62.42, 0.22, Easing.out(Easing.back(2.5)))})` }}>REVENUE</div>}
      {s >= 62.42 && s < 63.2 && <svg width={1920} height={1080} style={svgAbs}><RingBox x={960 - m.width / 2 - 4} y={330 + 16} w={m.width + 8} h={128} t={62.6} pad={8} sw={7} color={S.accent.gold} /></svg>}
      <Label x={960} y={880} t={66.89} text="REVENUE ≠ PROFIT" size={74} color={S.accent.gold} align="center" />
    </AbsoluteFill>
    <Flash t={69.02} d={0.3} color="255,230,140" max={0.35} />
  </Stage>; };

// ============ 13. SCORECARD ============
const Row: React.FC<{ y: number; t: number; label: string; icon: React.ReactNode; fill: number; c: string }> = ({ y, t, label, icon, fill, c }) => {
  const { s } = useSec(); if (s < t) return null; const p = prog(s, t, 0.3, Easing.out(Easing.back(1.6)));
  return <g transform={`translate(0,${y}) scale(1,${p})`} opacity={p}>
    <rect x={220} y={-80} width={920} height={160} rx={20} fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.1)" strokeWidth={2} />
    <g transform="translate(320,0) scale(0.55)">{icon}</g>
    <text x={430} y={-14} fontFamily="Montserrat" fontWeight={900} fontSize={44} fill="#fff">{label}</text>
    {Array.from({ length: 5 }, (_, i) => { const on = prog(s, t + 0.45 + i * 0.12, 0.15) * (i < fill ? 1 : 0); return <g key={i}><circle cx={455 + i * 64} cy={40} r={22} fill="rgba(255,255,255,0.08)" stroke={c} strokeWidth={4} /><circle cx={455 + i * 64} cy={40} r={16 * on} fill={c} style={{ filter: `drop-shadow(0 0 8px ${c})` }} /></g>; })}
  </g>; };
export const S13Score: React.FC = () => { const { s } = useSec();
  const { pose, impact } = usePose2([{ t: 69.5, p: "idle" }, { t: 71.06, p: "presentL", stiff: 180 }, { t: 72.4, p: "shrug" }, { t: 72.91, p: "presentL" }, { t: 74.42, p: "headGrab", stiff: 220 }, { t: 75.3, p: "presentL" }]);
  const expr = useExpr2([{ t: 69.5, e: "happy" }, { t: 74.42, e: "shock" }, { t: 75.61, e: "focused" }, { t: 77.17, e: "smirk" }]);
  const z = interpolate(s, [69.6, 78.6], [1, 1.05]);
  return <Stage c1="#1c2340" c2="#04060c">
    <AbsoluteFill style={{ transform: `scale(${z})` }}>
      <svg width={1920} height={1080} style={svgAbs}>
        <rect x={180} y={140} width={1000} height={800} rx={34} fill="rgba(12,16,28,0.92)" stroke={S.accent.cyan} strokeWidth={5} style={{ filter: "drop-shadow(0 0 24px rgba(71,215,255,0.45))" }} opacity={prog(s, 69.9, 0.35)} />
        <Row y={400} t={72.91} label="COST TO START" icon={<Wallet />} fill={2} c={S.accent.green} />
        <Row y={590} t={74.42} label="GROSS FACTOR" icon={<g><Stink /><g transform="translate(0,60) scale(0.6)"><Poop flies={false} /></g></g>} fill={4} c="#c08a3e" />
        <Row y={780} t={75.61} label="HOW HARD IS $10K?" icon={<Mountain />} fill={3} c={S.accent.gold} />
        <Character id="d13" x={1560} y={820} R={125} L={DANNY} pose={pose} impact={impact} expr={expr} talk={0} />
      </svg>
      <HandText x={230} y={180} text="DANNY'S SCORECARD" t={70.0} wps={5} size={70} color={S.accent.cyan} w={900} />
    </AbsoluteFill>
  </Stage>; };

// ============ 14a. OFFICE: tie off, glove on ============
export const S14Glove: React.FC = () => { const { s } = useSec();
  const cam: K[] = [{ t: 78.2, x: 700, y: 470, z: 1.75 }, { t: 79.4, x: 690, y: 480, z: 1.95 }];
  return <AbsoluteFill style={{ background: "#1b2027" }}>
    <Cam keys={cam} shake={[{ t: 79.0, amp: 6, dur: 0.25 }]}>
      <Office danny={{ pose: [{ t: 0, p: "deskRest" }, { t: 78.58, p: "tieYank", stiff: 230 }, { t: 79.0, p: "gloveSnap", stiff: 260 }], expr: [{ t: 0, e: "focused" }, { t: 78.58, e: "smirk" }, { t: 79.0, e: "laugh" }],
        prop: (t) => t >= 79.0 ? <g transform="translate(0,-10) scale(0.8)"><Glove /></g> : undefined }} />
      <svg width={1920} height={1080} style={svgAbs}><Sparkle x={760} y={590} t={79.02} size={46} color="#ffd43b" /></svg>
    </Cam>
  </AbsoluteFill>; };

// ============ 14b. 12 UGLY BUSINESSES grid ============
const TWELVE: React.FC[] = [() => <Poop />, () => <TrashBin clean />, PressureWash, Striping, Grease, Junk, Dumpster, PortaPotty, SepticTruck, Biohazard, Washer, Bug];
export const S14Grid: React.FC = () => { const { s, f, fr, fps } = useSec(); const z = interpolate(s, [79.2, 83.4], [1, 1.05]);
  const sweep = interpolate(s, [80.68, 82.3], [-1, 12], clamp);
  return <Stage c1="#2a1d3d" c2="#06040a">
    <AbsoluteFill style={{ transform: `scale(${z})` }}>
      <svg width={1920} height={1080} style={svgAbs}>
        {TWELVE.map((Ic, i) => { const c = i % 4, r = Math.floor(i / 4); const x = 345 + c * 410, y = 330 + r * 270; const t = 79.45 + i * 0.07;
          if (f < fr(t)) return null; const p = spring({ frame: f - fr(t), fps, config: { damping: 12, stiffness: 160, mass: 0.7 } });
          const a = random(`ga${i}`) * Math.PI * 2; const ox = Math.cos(a) * 1400 * (1 - p), oy = Math.sin(a) * 900 * (1 - p);
          const hot = Math.max(0, 1 - Math.abs(sweep - i) / 1.2); const col = i < 4 ? S.accent.green : i < 8 ? S.accent.cyan : S.accent.gold;
          return <g key={i} transform={`translate(${x + ox},${y + oy}) rotate(${(1 - p) * 90}) scale(${1 + hot * 0.12})`}>
            <rect x={-170} y={-115} width={340} height={230} rx={24} fill="#15121d" stroke={col} strokeWidth={4 + hot * 4} style={{ filter: `drop-shadow(0 0 ${8 + hot * 26}px ${col})` }} />
            <g transform="translate(20,0) scale(0.78)"><Ic /></g>
            <circle cx={-128} cy={-74} r={28} fill={col} /><text x={-128} y={-62} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={32} fill="#15121d">{i + 1}</text>
          </g>; })}
      </svg>
      <HandText x={960} y={70} text="12 UGLY BUSINESSES" t={79.45} wps={6} size={88} align="center" glow="rgba(155,107,255,0.7)" />
      <Label x={60} y={970} t={80.68} t2={83.3} text="$ cheapest to start" size={46} color={S.accent.green} />
      <Label x={1430} y={970} t={82.08} t2={83.3} text="most surprising ?!" size={46} color={S.accent.gold} />
    </AbsoluteFill>
  </Stage>; };

// ============ 15. QUICK NOTE ============
export const S15Note: React.FC = () => { const { s } = useSec(); const end = interpolate(s, [94.25, 94.78], [0, 1], clamp);
  const needle = s < 90.83 ? 0 : s < 91.37 ? interpolate(s, [90.83, 91.1], [0, 62], { ...clamp, easing: Easing.out(Easing.back(2)) }) : s < 91.9 ? interpolate(s, [91.37, 91.65], [62, -62], { ...clamp, easing: Easing.out(Easing.back(2)) }) : interpolate(s, [91.9, 92.3], [-62, 0], { ...clamp, easing: Easing.out(Easing.back(1.5)) });
  const folderOut = prog(s, 89.9, 0.4, Easing.in(Easing.cubic)); const gauge = prog(s, 90.0, 0.4, Easing.out(Easing.back(1.5)));
  const ink: React.CSSProperties = { position: "absolute", fontFamily: S.hand, fontWeight: 700, color: "#2b2418" };
  const flag = prog(s, 92.73, 0.35, Easing.out(Easing.back(2.2)));
  return <Stage c1="#163a3f" c2="#030b0c">
    <AbsoluteFill style={{ transform: `scale(${interpolate(s, [82.9, 94.8], [1, 1.05])})` }}>
      <div style={{ position: "absolute", left: 230, top: 150, width: 820, height: 780, background: "linear-gradient(170deg, #fff6b0, #f5e27a)", boxShadow: "0 20px 50px rgba(0,0,0,0.6)", transform: `rotate(-2deg) translateY(${(1 - prog(s, 83.15, 0.4, Easing.out(Easing.back(1.4)))) * 900}px)` }}>
        <div style={{ position: "absolute", left: 380, top: -18, width: 44, height: 44, borderRadius: 22, background: "#e03131", border: "4px solid #17110d", boxShadow: "0 6px 8px rgba(0,0,0,0.4)" }} />
        <div style={{ ...ink, left: 60, top: 60, fontSize: 92, opacity: prog(s, 83.31, 0.2) }}>QUICK NOTE</div>
        <div style={{ position: "absolute", left: 60, top: 185, width: 520, height: 6, background: "#e03131", transform: `scaleX(${prog(s, 83.56, 0.35)})`, transformOrigin: "0 50%" }} />
        <div style={{ ...ink, left: 60, top: 240, fontSize: 64, width: 700, lineHeight: 1.2, opacity: prog(s, 84.79, 0.25) }}>All prices here are</div>
        <div style={{ ...ink, left: 60, top: 320, fontSize: 84, color: "#c92a2a", opacity: prog(s, 85.67, 0.25), transform: `scale(${0.8 + 0.2 * prog(s, 85.67, 0.3, Easing.out(Easing.back(2)))})`, transformOrigin: "0 50%" }}>US ESTIMATES</div>
        <div style={{ ...ink, left: 60, top: 470, fontSize: 54, width: 700, opacity: prog(s, 90.14, 0.25) }}>Your city might differ.</div>
        <div style={{ ...ink, left: 60, top: 560, fontSize: 54, width: 420, opacity: prog(s, 92.08, 0.25) }}>Use them as a</div>
        <div style={{ ...ink, left: 60, top: 640, fontSize: 70, color: "#2b8a3e", opacity: prog(s, 92.73, 0.25) }}>starting point.</div>
        {flag > 0 && <svg width={420} height={260} style={{ position: "absolute", left: 520, top: 560 }}><g transform={`translate(60,200) scale(${flag})`}><line x1={0} y1={0} x2={0} y2={-170} stroke="#17110d" strokeWidth={10} strokeLinecap="round" /><path d="M0,-170 L190,-135 L0,-100Z" fill="#2fb344" stroke="#17110d" strokeWidth={6} strokeLinejoin="round" /><text x={22} y={-127} fontFamily="Montserrat" fontWeight={900} fontSize={24} fill="#fff">START</text></g></svg>}
      </div>
      <svg width={1920} height={1080} style={svgAbs}>
        {[[86.65, 260, "COST GUIDES", "#ffc23d"], [87.6, 520, "INDUSTRY STUDIES", "#47d7ff"], [88.58, 780, "FRANCHISE DOCS", "#ff8a7a"]].map(([t, y, lab, c], i) => { const p = prog(s, t as number, 0.3, Easing.out(Easing.back(2)));
          return s >= (t as number) && folderOut < 1 ? <g key={i} transform={`translate(${1460 + folderOut * 700},${y as number}) scale(${p})`}><Folder c={c as string} /><text x={0} y={120} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={44} fill="#fff">{lab as string}</text></g> : null; })}
        {gauge > 0 && s >= 90.0 && <g transform={`translate(1460,600) scale(${gauge})`}>
          <path d="M-260,0 A260,260 0 0,1 260,0" fill="none" stroke="#2c3e45" strokeWidth={60} />
          <path d="M-260,0 A260,260 0 0,1 -130,-225" fill="none" stroke="#47d7ff" strokeWidth={60} /><path d="M130,-225 A260,260 0 0,1 260,0" fill="none" stroke="#ff6b6b" strokeWidth={60} /><path d="M-130,-225 A260,260 0 0,1 130,-225" fill="none" stroke="#ffc23d" strokeWidth={60} />
          <g transform={`rotate(${needle})`}><path d="M-14,0 L0,-230 L14,0Z" fill="#fff" stroke="#17110d" strokeWidth={5} /></g><circle r={30} fill="#17110d" stroke="#fff" strokeWidth={5} />
          <text x={-260} y={70} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={46} fill="#47d7ff">LOWER</text><text x={260} y={70} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={46} fill="#ff6b6b">HIGHER</text>
          <text x={0} y={130} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={50} fill="#fff">YOUR CITY</text>
        </g>}
        <Sparkle x={500} y={720} t={92.8} size={50} color={S.accent.green} />
      </svg>
    </AbsoluteFill>
    <AbsoluteFill style={{ background: "#000", opacity: end }} />
  </Stage>; };
