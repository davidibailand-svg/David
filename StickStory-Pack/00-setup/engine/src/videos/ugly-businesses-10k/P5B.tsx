// Part 5 · #12 PEST CONTROL (173.8-254.8) + recap / tiers / stomach / routes (254.8-297.0).
import React from "react";
import { AbsoluteFill, Easing, interpolate, random, spring } from "remotion";
import { measureText } from "@remotion/layout-utils";
import { Cam, clamp, FreezeLook, prog, S, useSec } from "../../styles/stickstory/core";
import { Particles, Sparkle } from "../../styles/stickstory/fx";
import { RingBox } from "../../styles/stickstory/fx2";
import { Biohazard, Bug, Dumpster, Grease, Junk, Poop, PortaPotty, PressureWash, SepticTruck, Striping, TrashBin, Washer } from "./Icons";
import { Apartment, Restaurant } from "./Icons2";
import { Big, Caption, Character, DANNY_WORK, housePos, money, NumberCard, PopIn, ProTip, Scorecard, Stage, svgAbs, TownMap, useExpr2, usePose2 } from "./Kit2";
import { Clipboard } from "./Kit4";
import { Ant, License, Mouse, PestKitchen, Roach, Shield, Sprayer, Termite, Warehouse } from "./Kit5";

export const L1: React.FC = () => { const { s } = useSec(); return <AbsoluteFill><NumberCard n={12} title="PEST CONTROL" t={174.0} c="#76ff3a" bg={["#123a1a", "#020803"]} icon={<Bug />} /><Caption x={960} y={860} t={175.2} text="the quiet king" size={66} color={S.accent.gold} /></AbsoluteFill>; };
const PESTS: [React.FC, number, string][] = [[Roach, 178.0, "roaches"], [Ant, 178.8, "ants"], [Termite, 179.5, "termites"], [Mouse, 180.5, "mice"]];
export const L2: React.FC = () => { const { s } = useSec(); const band = prog(s, 177.9, 0.3);
  return <AbsoluteFill style={{ background: "#1b2027" }}>
    <Cam keys={[{ t: 177.6, x: 1100, y: 430, z: 1.3 }, { t: 185.7, x: 1150, y: 440, z: 1.35 }]}>
      <PestKitchen roach={177.9} spray={182.9} danny={{ x: (t) => interpolate(t, [180.8, 182.0], [2300, 1650], { ...clamp, easing: Easing.out(Easing.cubic) }), pose: [{ t: 0, p: "idle" }, { t: 182.6, p: "point", stiff: 200 }], expr: [{ t: 0, e: "focused" }, { t: 183.6, e: "smirk" }] }} />
    </Cam>
    {band > 0 && <div style={{ position: "absolute", left: 0, bottom: 0, width: 1920, height: 330, background: "linear-gradient(rgba(5,10,8,0), rgba(5,10,8,0.9) 40%)" }} />}
    <svg width={1920} height={1080} style={svgAbs}>{PESTS.map(([I, t, lab], i) => <PopIn key={i} x={330 + i * 420} y={900} t={t} sc={0.75}><I /><path d="M-90,-70 L90,70" stroke="#ff3b30" strokeWidth={12} strokeLinecap="round" opacity={0.85} /><text y={140} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={52} fill="#fff">{lab}</text></PopIn>)}</svg>
    <Caption x={960} y={60} t={181.5} text="nobody wants them — or to deal with them" size={58} />
  </AbsoluteFill>; };
const Donut: React.FC<{ cx: number; cy: number; r: number; pct: number; t: number; c: string; label: string }> = ({ cx, cy, r, pct, t, c, label }) => { const { s } = useSec(); const p = prog(s, t, 1.0, Easing.out(Easing.cubic)); const C = 2 * Math.PI * r;
  return <g opacity={prog(s, t - 0.3, 0.3)}><circle cx={cx} cy={cy} r={r} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth={70} />
    <circle cx={cx} cy={cy} r={r} fill="none" stroke={c} strokeWidth={70} strokeDasharray={`${C * pct * p} ${C}`} transform={`rotate(-90 ${cx} ${cy})`} style={{ filter: `drop-shadow(0 0 14px ${c})` }} />
    <text x={cx} y={cy + 30} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={96} fill="#fff">{Math.round(pct * 100 * p)}%</text>
    <text x={cx} y={cy + r + 110} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={54} fill={c}>{label}</text></g>; };
export const L3: React.FC = () => { const { s } = useSec(); const fz = s >= 192.3 && s < 193.3;
  return <Stage c1="#123a1a" c2="#020803"><svg width={1920} height={1080} style={svgAbs}>
    {s >= 187.3 && s < 190.5 && <PopIn x={960} y={540} t={187.4} sc={1.6} out={190.1}><Clipboard /></PopIn>}
    <Donut cx={600} cy={500} r={210} pct={0.74} t={190.6} c={S.accent.green} label="recurring revenue" />
    <Donut cx={1320} cy={500} r={210} pct={0.58} t={199.4} c={S.accent.gold} label="avg gross margin" />
    {s >= 192.3 && s < 197.4 && <RingBox x={600 - 245} y={500 - 245} w={490} h={490} t={192.35} pad={-60} sw={7} color="#fff" />}
  </svg><FreezeLook t={192.3} t2={193.3} />
    <Caption x={960} y={50} t={185.5} text="why this one stands out" size={62} />
    <Caption x={960} y={800} t={187.5} t2={190.2} text="2025 industry cost study" size={58} color="#bfeec8" />
    <Caption x={600} y={940} t={192.6} t2={197.3} text="THE MAGIC NUMBER" size={56} color="#fff" />
    <div style={{ position: "absolute", left: 60, bottom: 24, fontFamily: S.bold, fontWeight: 800, fontSize: 20, color: "rgba(255,255,255,0.55)", opacity: prog(s, 188.3, 0.4) }}>Source: NPMA & PCO Bookkeepers 2025 pest control industry cost study</div>
  </Stage>; };
export const L4: React.FC = () => { const { s } = useSec(); const dp = usePose2([{ t: 0, p: "idle" }, { t: 210.0, p: "point", stiff: 200 }]); const de = useExpr2([{ t: 0, e: "focused" }, { t: 208.1, e: "laugh" }]);
  return <Stage c1="#123a1a" c2="#020803"><svg width={1920} height={1080} style={svgAbs}>
    <Character id="l4" x={420} y={900} R={150} L={{ ...DANNY_WORK, outfit: "tshirt", hoodie: ["#1aa39a", "#0f6b65", "#4fd1c8"] }} pose={dp.pose} impact={dp.impact} expr={de} prop={<g transform="translate(0,-20) scale(0.7)"><Sprayer /></g>} />
  </svg>
    <Caption x={1200} y={150} t={202.0} text="avg production per technician" size={54} color="#bfeec8" />
    {s >= 205.2 && <div style={{ position: "absolute", left: 760, right: 60, top: 240, textAlign: "center", fontFamily: S.bold, fontWeight: 900, fontSize: 120, color: "#fff", textShadow: "0 8px 0 #000" }}>${money(s, 205.2, 206.6, 0, 136250)}<span style={{ fontSize: 56 }}> /yr</span></div>}
    {s >= 207.7 && <div style={{ position: "absolute", left: 760, right: 60, top: 420, textAlign: "center", fontFamily: S.bold, fontWeight: 900, fontSize: 130, color: S.accent.green, WebkitTextStroke: "7px #062a0a", paintOrder: "stroke fill", transform: `scale(${interpolate(s, [207.7, 207.9, 208.2], [0.3, 1.15, 1], clamp)})` }}>≈ $11,400/mo</div>}
    <Caption x={1200} y={660} t={210.0} text="from ONE busy technician" size={64} color={S.accent.gold} />
  </Stage>; };
export const L5: React.FC = () => <Stage c1="#1c2340" c2="#04060c"><svg width={1920} height={1080} style={svgAbs}>
  <PopIn x={420} y={520} t={213.6} sc={1.1}><Restaurant /></PopIn><PopIn x={960} y={520} t={214.2} sc={1.1}><Warehouse /></PopIn><PopIn x={1500} y={520} t={215.1} sc={1.0}><Apartment /></PopIn>
  <PopIn x={1500} y={860} t={217.5} sc={0.6} rot={-15}><Clipboard /></PopIn>
</svg><Caption x={960} y={60} t={212.1} text="and it's not just homes" size={62} /><Caption x={420} y={720} t={213.6} text="restaurants" size={50} /><Caption x={960} y={720} t={214.2} text="warehouses" size={50} /><Caption x={1500} y={720} t={215.1} text="apartments" size={50} />
  <Caption x={960} y={880} t={217.4} text="regular service to pass inspections" size={54} color={S.accent.green} /></Stage>;
const PR = [24, 25, 26, 27, 28, 29, 30, 31, 32, 33];
const PSTEPS: [number, string][] = [[224.1, "spray"], [225.0, "inspect"], [226.0, "set traps"], [227.1, "log it"], [227.9, "next stop"]];
export const L6: React.FC = () => { const { s } = useSec();
  return <AbsoluteFill><TownMap dim={0.6} state={(i) => ({ lit: PR.includes(i) && PR.indexOf(i) < interpolate(s, [220.6, 228.4], [0, 10.4], clamp) ? 1 : 0 })} route={{ idx: PR, t: 220.6, d: 7.6, c: "#1aa39a" }} van>
    {[27, 31].map((i) => { const [x, y] = housePos(i); return <g key={i} transform={`translate(${x},${y - 10}) scale(0.42)`}><Restaurant /></g>; })}
  </TownMap>
    <Caption x={70} y={60} t={219.2} text="DANNY'S DAY: 8 houses + 2 restaurants" size={56} align="left" color={S.accent.cyan} />
    <div style={{ position: "absolute", right: 50, top: 650, display: "flex", gap: 10 }}>{PSTEPS.map(([t, txt], i) => <div key={i} style={{ padding: "8px 18px", borderRadius: 12, background: s >= t ? "rgba(10,30,30,0.95)" : "rgba(10,30,30,0.4)", fontFamily: S.hand, fontWeight: 700, fontSize: 38, color: s >= t ? "#fff" : "#6a8a88" }}>{s >= t ? "✓" : "○"} {txt}</div>)}</div>
  </AbsoluteFill>; };
export const L7: React.FC = () => <ProTip t={229.1} lines={[{ t: 230.2, text: "never sell a single visit" }, { t: 231.6, text: "if you can sell a PLAN" }, { t: 233.4, text: "one-time spray = a JOB", c: "#ff8a7a" }, { t: 235.4, text: "quarterly plan = a BUSINESS", c: S.accent.gold }]}>
  <PopIn x={1660} y={560} t={230.5} sc={0.9}><Sprayer /></PopIn></ProTip>;
export const L8: React.FC = () => <Stage c1="#3a1414" c2="#0a0303"><svg width={1920} height={1080} style={svgAbs}>
  <PopIn x={420} y={540} t={239.1} sc={1.0}><License /></PopIn><PopIn x={960} y={540} t={240.5} sc={1.0}><Sprayer /></PopIn><PopIn x={1500} y={540} t={242.1} sc={1.0}><Shield /></PopIn>
</svg><Caption x={960} y={60} t={237.8} text="the catch" size={66} color="#ff8a7a" /><Caption x={420} y={760} t={239.1} text="state license" size={52} /><Caption x={960} y={760} t={240.5} text="chemicals" size={52} /><Caption x={1500} y={760} t={242.1} text="serious insurance" size={52} /></Stage>;
export const L9: React.FC = () => <Scorecard n={12} t0={243.9} rows={[{ t: 245.2, noteT: 246.1, fill: 3, note: "medium (licensing)" }, { t: 248.4, noteT: 249.5, fill: 3, note: "depends on the bug" }, { t: 250.8, noteT: 252.1, fill: 2, note: "most reliable path?" }]}
  expr={[{ t: 0, e: "happy" }, { t: 249.5, e: "smirk" }, { t: 252.1, e: "laugh" }]} />;

// ---------- recap ----------
const TW: React.FC[] = [() => <Poop flies={false} />, () => <TrashBin clean />, PressureWash, Striping, Grease, Junk, Dumpster, PortaPotty, SepticTruck, Biohazard, Washer, Bug];
export const L10: React.FC = () => { const { s, f, fr, fps } = useSec(); const dim = prog(s, 259.9, 0.6);
  return <Stage c1="#2a1d3d" c2="#06040a"><svg width={1920} height={1080} style={svgAbs}>
    {TW.map((Ic, i) => { const c = i % 4, r = Math.floor(i / 4); const x = 345 + c * 410, y = 330 + r * 270; const t = 255.0 + i * 0.06; if (f < fr(t)) return null; const p = spring({ frame: f - fr(t), fps, config: { damping: 12, stiffness: 160 } });
      const col = i < 4 ? S.accent.green : i < 8 ? S.accent.cyan : S.accent.gold;
      return <g key={i} transform={`translate(${x},${y}) scale(${p})`} opacity={1 - dim * 0.6}><rect x={-170} y={-115} width={340} height={230} rx={24} fill="#15121d" stroke={col} strokeWidth={5} style={{ filter: `drop-shadow(0 0 14px ${col})` }} /><g transform="translate(20,0) scale(0.78)"><Ic /></g>
        <circle cx={-128} cy={-74} r={28} fill={col} /><text x={-128} y={-62} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={32} fill="#15121d">{i + 1}</text></g>; })}
  </svg><Caption x={960} y={60} t={254.8} t2={259.7} text="that's the full list — 12 businesses most people scroll past" size={52} />
    <Big y={460} t={259.9} size={78} color={S.accent.green} stroke="#062a0a">what matters: the money you KEEP</Big></Stage>; };
const TIERS: { title: string; c: string; x: number; items: [React.FC, number][] }[] = [
  { title: "LITTLE MONEY", c: S.accent.green, x: 340, items: [[() => <Poop flies={false} />, 266.4], [PressureWash, 267.8], [Striping, 268.8]] },
  { title: "SOME MONEY", c: S.accent.cyan, x: 960, items: [[Junk, 271.9], [() => <TrashBin clean />, 272.9], [Bug, 274.2], [Biohazard, 275.1]] },
  { title: "BIG MONEY", c: S.accent.gold, x: 1580, items: [[SepticTruck, 279.6], [Dumpster, 280.1], [PortaPotty, 280.9], [Grease, 281.9], [Washer, 282.8]] }];
export const L11: React.FC = () => { const { s } = useSec(); const tt = [264.6, 270.1, 276.8];
  return <Stage c1="#1c2340" c2="#04060c"><svg width={1920} height={1080} style={svgAbs}>
    {TIERS.map((tier, k) => <g key={k} opacity={prog(s, tt[k], 0.3)}>
      <rect x={tier.x - 280} y={160} width={560} height={860} rx={30} fill="rgba(255,255,255,0.03)" stroke={tier.c} strokeWidth={5} style={{ filter: `drop-shadow(0 0 16px ${tier.c})` }} />
      <text x={tier.x} y={240} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={50} fill={tier.c}>{tier.title}</text>
      {tier.items.map(([I, t], i) => { const n = tier.items.length; const col = n > 3 ? i % 2 : 0; const row = n > 3 ? Math.floor(i / 2) : i; const x = n > 3 ? tier.x - 125 + col * 250 : tier.x; const y = 380 + row * (n > 3 ? 220 : 230);
        return <PopIn key={i} x={x} y={y} t={t} sc={n > 3 ? 0.62 : 0.75}><I /></PopIn>; })}
    </g>)}
  </svg><Caption x={960} y={40} t={264.5} text="so where do YOU start?" size={60} /></Stage>; };
export const L12: React.FC = () => { const { s } = useSec(); const dp = usePose2([{ t: 0, p: "idle" }, { t: 285.8, p: "headGrab", stiff: 200 }, { t: 287.0, p: "shrug" }]); const de = useExpr2([{ t: 0, e: "worried" }, { t: 285.8, e: "shock" }, { t: 287.0, e: "neutral" }, { t: 288.3, e: "focused" }]);
  return <Stage c1="#1c2340" c2="#04060c"><svg width={1920} height={1080} style={svgAbs}>
    <Character id="l12" x={560} y={900} R={170} L={DANNY_WORK} pose={dp.pose} impact={dp.impact} expr={de} />
  </svg><Caption x={1300} y={300} t={284.3} text="be honest about your stomach" size={64} color="#bfe08a" />
    <Caption x={1300} y={460} t={286.7} text="a business you quit after 2 weeks…" size={52} />
    <Big y={560} t={288.3} size={96} color="#ff5a4a" stroke="#2a0303"><span style={{ marginLeft: 700 }}>= $0 / month</span></Big></Stage>; };
const ALL = Array.from({ length: 72 }, (_, i) => i).filter((i) => i % 5 !== 2);
export const L13: React.FC = () => { const { s } = useSec(); const end = interpolate(s, [296.4, 297.0], [0, 1], clamp); const waves = [293.4, 294.3, 295.3];
  return <AbsoluteFill><TownMap state={(i) => { const on = ALL.includes(i); const w = waves.reduce((m, t) => s >= t && s < t + 0.9 ? Math.max(m, prog(s, t + (i % 12) * 0.02, 0.8)) : m, 0); return { lit: on ? 1 : 0, plus: on && w > 0 && w < 1 ? w : 0 }; }} />
    <Caption x={960} y={50} t={291.0} text="once your routes are full…" size={64} color={S.accent.green} />
    {waves.map((t, i) => <Caption key={i} x={500 + i * 460} y={960} t={t} text="again" size={62} color={S.accent.gold} />)}
    <AbsoluteFill style={{ background: "#000", opacity: end }} /></AbsoluteFill>; };
