// Part 3 · #6 JUNK REMOVAL (182.3-286.4).
import React from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { measureText } from "@remotion/layout-utils";
import { Cam, clamp, prog, S, useSec } from "../../styles/stickstory/core";
import { Sparkle } from "../../styles/stickstory/fx";
import { RingBox } from "../../styles/stickstory/fx2";
import { Cash, FuelCan, Junk, SepticTruck, Stink, TaxDoc, Truck } from "./Icons";
import { Apartment, ClockIcon, ForSale, HouseIcon, MovingTruck, Person } from "./Icons2";
import { Big, Caption, money, NumberCard, PopIn, ProTip, Scorecard, Stage, svgAbs } from "./Kit2";
import { Bar3, Couch, DonateBox, Frame, GarageSet, KeyIcon, Recycle, Shed } from "./Kit3";

export const F1: React.FC = () => <NumberCard n={6} title="JUNK REMOVAL" t={182.4} c="#e8533a" bg={["#3a1610", "#0a0403"]} icon={<Junk />} />;
const ITEMS: [number, string, number, number][] = [[188.2, "old couches", 520, 330], [189.7, "broken fridges", 420, 500], [191.2, "garage chaos", 1500, 330], [192.8, "whole-house cleanouts", 1420, 500]];
export const F2: React.FC = () => { const { s } = useSec(); const junk = 1;
  return <AbsoluteFill style={{ background: "#b9b4aa" }}>
    <Cam keys={[{ t: 184.6, x: 960, y: 560, z: 1.0 }, { t: 194.4, x: 980, y: 580, z: 1.08 }]}>
      <GarageSet junk={junk} couchX={(t) => interpolate(t, [186.9, 194.4], [760, 1650], clamp)} dExpr={[{ t: 0, e: "focused" }, { t: 190.0, e: "happy" }]} />
    </Cam>
    <Caption x={960} y={60} t={184.9} t2={188.0} text="make a pile of stuff DISAPPEAR" size={64} />
    {ITEMS.map(([t, txt, x, y], i) => <Caption key={i} x={x} y={y - 200} t={t} t2={194.2} text={txt} size={50} color={["#c9a0ff", "#bfe3ff", "#ffd8a8", "#ff8a7a"][i]} />)}
  </AbsoluteFill>; };
export const F3: React.FC = () => { const { s } = useSec(); const scale = 1.68 / 1.68; const base = 820; const H = 560;
  const goalH = H * 0.12 / 1.68;
  const m = measureText({ text: "$120K", fontFamily: "Montserrat", fontWeight: "900", fontSize: 64 });
  return <Stage c1="#241a3a" c2="#05030a"><svg width={1920} height={1080} style={svgAbs}>
    <path d="M200,820 L1720,820 L1760,780 L240,780Z" fill="rgba(155,107,255,0.15)" />
    <Bar3 x={420} base={base} h={H * 0.551 / 1.68} c={["#e8533a", "#a83420", "#ff9a7a"]} label="Junk King" value={`$${money(s, 199.4, 200.6, 0, 551)}K`} t={199.4} />
    <Bar3 x={960} base={base} h={H} c={["#2b8a3e", "#1b5c28", "#8ce99a"]} label="1-800-GOT-JUNK" value={s >= 207.6 ? `$${(Math.min(1.68, interpolate(s, [207.6, 209.0], [0, 1.68], clamp))).toFixed(2)}M` : ""} t={207.6} />
    <Bar3 x={1500} base={base} h={goalH * scale} w={160} c={["#47d7ff", "#1c7ed6", "#bfe8ff"]} label="your goal" value="" t={213.5} />
    {s >= 213.9 && <text x={1520} y={base - goalH - 70} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={64} fill="#bfe8ff" stroke="#000" strokeWidth={6} paintOrder="stroke">$120K</text>}
    {s >= 214.1 && s < 218.2 && <RingBox x={1520 - m.width / 2 - 4} y={base - goalH - 70 - 50} w={m.width + 8} h={52} t={214.2} pad={8} sw={6} color={S.accent.cyan} />}
  </svg>
    <Caption x={960} y={60} t={194.2} text="the franchise numbers show how big this gets" size={58} color="#e0b3ff" />
    <Caption x={1500} y={900} t={215.4} text="$10K/mo = $120K/yr · a fraction" size={48} color={S.accent.cyan} />
    <div style={{ position: "absolute", left: 60, bottom: 24, fontFamily: S.bold, fontWeight: 800, fontSize: 18, color: "rgba(255,255,255,0.55)", opacity: prog(s, 200.5, 0.4) }}>Average gross sales per unit · franchise disclosure (Item 19) summaries · bars to scale</div>
  </Stage>; };
const Who: React.FC<{ x: number; t: number; label: string; children: React.ReactNode; c: string }> = ({ x, t, label, children, c }) => <PopIn x={x} y={580} t={t} rot={-10}>
  <rect x={-250} y={-260} width={500} height={520} rx={28} fill="#14161f" stroke={c} strokeWidth={6} style={{ filter: `drop-shadow(0 0 18px ${c})` }} />
  <g transform="translate(0,-50)">{children}</g><text y={200} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={50} fill="#fff">{label}</text></PopIn>;
export const F4: React.FC = () => <Stage c1="#1c2340" c2="#04060c"><svg width={1920} height={1080} style={svgAbs}>
  <Who x={400} t={219.5} label="real estate agents" c="#e03131"><g transform="translate(0,80) scale(0.85)"><ForSale /></g></Who>
  <Who x={960} t={222.6} label="landlords" c="#ffc23d"><g transform="scale(0.9)"><KeyIcon /></g></Who>
  <Who x={1520} t={224.9} label="families after a move" c="#47d7ff"><g transform="scale(0.9)"><MovingTruck /></g></Who>
</svg><Caption x={960} y={60} t={218.3} text="WHO CALLS?" size={72} color={S.accent.gold} /><Caption x={1520} y={900} t={227.0} text="…or after losing a parent" size={44} color="#cfd8ff" /></Stage>;
const Slot: React.FC<{ x: number; t: number; h: number; label: string; children: React.ReactNode }> = ({ x, t, h, label, children }) => <PopIn x={x} y={560} t={t}>
  <rect x={-230} y={-230} width={460} height={460} rx={26} fill="#14161f" stroke="#e8533a" strokeWidth={5} /><g transform="translate(0,10)">{children}</g>
  <g transform="translate(-170,-170) scale(0.32)"><ClockIcon h={h} m={0} /></g><text y={200} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={48} fill="#fff">{label}</text></PopIn>;
export const F5: React.FC = () => <Stage c1="#2a1610" c2="#070302"><svg width={1920} height={1080} style={svgAbs}>
  <Slot x={400} t={231.3} h={9} label="attic"><HouseIcon /><rect x={-26} y={-60} width={52} height={36} fill="#ffe066" stroke="#17110d" strokeWidth={4} /></Slot>
  <Slot x={960} t={232.6} h={12} label="office cleanout"><g transform="scale(0.9)"><Apartment /></g></Slot>
  <Slot x={1520} t={234.3} h={5} label="backyard shed"><Shed /></Slot>
</svg><Caption x={960} y={60} t={228.7} text="A DAY FOR DANNY: 3 JOBS" size={66} color={S.accent.gold} /></Stage>;
export const F6: React.FC = () => { const { s } = useSec(); const lvl = s < 240.2 ? 0 : s < 241.2 ? 0.25 : s < 242.2 ? 0.5 : 1; const lab = s < 240.2 ? "" : s < 241.2 ? "¼ load" : s < 242.2 ? "½ load" : "full load";
  return <ProTip t={236.5} lines={[{ t: 237.4, text: "price by how much of the truck you fill" }, { t: 243.2, text: "✓ simple for the customer", c: S.accent.green }, { t: 244.7, text: "✓ fair for you", c: S.accent.green }]}>
    <g transform="translate(1450,780)"><rect x={-260} y={-110} width={420} height={200} rx={10} fill="none" stroke="#ffc23d" strokeWidth={8} /><rect x={-252} y={90 - 192 * lvl - 8 + 8} width={404} height={192 * lvl} fill="#c9a26a" opacity={0.85} />
      <path d="M160,-60 L230,-60 L270,-10 L270,90 L160,90Z" fill="#e8533a" stroke="#17110d" strokeWidth={6} />{[-180, 200].map((x) => <circle key={x} cx={x} cy={104} r={30} fill="#222" stroke="#17110d" strokeWidth={5} />)}
      <text x={-50} y={-140} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={60} fill="#ffc23d">{lab}</text></g>
  </ProTip>; };
const COSTS: [React.FC, number, string, number][] = [[Truck, 248.1, "truck", 360], [FuelCan, 249.0, "fuel", 660], [TaxDoc, 250.0, "dump fees", 960], [() => <Person c="#ff922b" />, 251.1, "a helper", 1260], [TaxDoc, 252.6, "franchise fees", 1560]];
export const F7: React.FC = () => { const { s } = useSec(); const left = 1 - COSTS.filter(([, t]) => s >= t).length * 0.15;
  return <Stage c1="#3a1414" c2="#0a0303"><svg width={1920} height={1080} style={svgAbs}>
    {COSTS.map(([I, t, lab, x], i) => <PopIn key={i} x={x} y={440} t={t} sc={0.8}><I /><text y={170} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={50} fill="#ff8a7a">{lab}</text></PopIn>)}
    <rect x={360} y={820} width={1200 * left} height={70} rx={12} fill={S.accent.green} stroke="#17110d" strokeWidth={5} /><text x={360} y={800} fontFamily="Kalam" fontWeight={700} fontSize={42} fill="#bfeec8">what's left</text>
  </svg><Caption x={960} y={60} t={246.0} text="but costs are HEAVY" size={70} color="#ff8a7a" /></Stage>; };
export const F8: React.FC = () => { const { s } = useSec(); const pile = 1 - prog(s, 259.0, 1.0) * 0.6;
  return <Stage c1="#14301c" c2="#020803"><svg width={1920} height={1080} style={svgAbs}>
    <PopIn x={300} y={560} t={255.2} sc={0.9}><Couch /></PopIn>
    {[[256.1, 860, 300, "sell", <g key="a"><path d="M-80,-40 L40,-40 L80,0 L40,40 L-80,40Z" fill="#fff6ea" stroke="#17110d" strokeWidth={6} /><text x={-20} y={14} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={40} fill="#2b8a3e">$</text></g>],
      [256.8, 1160, 560, "donate", <DonateBox key="b" />], [257.4, 860, 820, "recycle", <Recycle key="c" />]].map(([t, x, y, lab, icon], i) =>
      <g key={i}><path d={`M480,560 Q${((x as number) + 480) / 2},${y as number} ${(x as number) - 110},${y as number}`} stroke="#76ff3a" strokeWidth={8} fill="none" strokeDasharray="18 12" opacity={prog(s, t as number, 0.3)} />
        <PopIn x={x as number} y={y as number} t={t as number} sc={0.75}>{icon as React.ReactNode}<text y={140} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={50} fill="#fff">{lab as string}</text></PopIn></g>)}
    <g transform={`translate(1620,${720 + (1 - pile) * 60}) scale(${pile})`} opacity={prog(s, 258.9, 0.3)}><path d="M-160,80 Q-120,-60 -20,-40 Q40,-120 120,-30 Q170,0 170,80Z" fill="#7a6a5a" stroke="#17110d" strokeWidth={6} /><text y={150} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={46} fill="#ffb3a8">landfill</text></g>
  </svg><Caption x={960} y={60} t={255.1} text="smart operators sell · donate · recycle" size={60} color={S.accent.green} /><Caption x={1620} y={940} t={260.9} text="= pay less per load" size={50} color={S.accent.gold} /></Stage>; };
export const F9: React.FC = () => <Scorecard n={6} t0={262.7} rows={[{ t: 264.1, noteT: 264.8, fill: 3, note: "medium" }, { t: 265.7, noteT: 266.9, fill: 3, note: "depends on the house" }, { t: 268.2, noteT: 269.6, fill: 2, note: "one of the easiest!" }]}
  expr={[{ t: 0, e: "happy" }, { t: 266.9, e: "smirk" }, { t: 269.6, e: "laugh" }]} />;
export const F10: React.FC = () => <AbsoluteFill style={{ background: "#b9b4aa" }}>
  <Cam keys={[{ t: 273.0, x: 960, y: 520, z: 1.85 }, { t: 278.6, x: 960, y: 520, z: 1.95 }]}>
    <GarageSet junk={0} couchX={() => 960} cheer={274.8} dExpr={[{ t: 0, e: "sad" }, { t: 274.8, e: "laugh" }]} />
    <svg width={1920} height={1080} style={svgAbs}><Sparkle x={700} y={400} t={275.0} size={40} /><Sparkle x={1230} y={380} t={275.2} size={34} /></svg>
  </Cam>
  <Caption x={960} y={60} t={273.2} t2={274.7} text="heavy, sweaty work…" size={62} />
  <Caption x={960} y={60} t={274.8} text="but people call you again every time they move" size={52} color={S.accent.green} />
</AbsoluteFill>;
export const F11: React.FC = () => { const { s } = useSec(); const bar = prog(s, 278.6, 0.8, Easing.out(Easing.cubic));
  return <Stage c1="#1b1726" c2="#050407"><svg width={1920} height={1080} style={svgAbs}>
    <rect x={460} y={430} width={1000} height={44} rx={22} fill="rgba(255,255,255,0.08)" stroke="#fff" strokeWidth={3} /><rect x={460} y={430} width={500 * bar} height={44} rx={22} fill={S.accent.gold} />
    {Array.from({ length: 12 }, (_, i) => <circle key={i} cx={460 + 41 + i * 83} cy={452} r={7} fill={i < 6 ? "#17110d" : "rgba(255,255,255,0.4)"} />)}
    <PopIn x={500} y={700} t={280.6} sc={0.75}><SepticTruck /></PopIn><PopIn x={960} y={700} t={281.8} sc={1.4}><g>{[0, 1, 2].map((i) => <g key={i} transform={`translate(0,${-i * 30})`}><Cash /></g>)}</g></PopIn><PopIn x={1420} y={720} t={282.9} sc={0.8}><Stink /></PopIn>
  </svg>
    <Big y={180} t={278.4} size={140} color="#fff" stroke="#000">THAT'S 6.</Big>
    <Caption x={500} y={850} t={280.6} text="bigger trucks" size={50} /><Caption x={960} y={850} t={281.8} text="bigger checks" size={50} color={S.accent.green} /><Caption x={1420} y={850} t={282.9} text="stronger stomachs" size={50} color="#bfe08a" />
    <Big y={950} t={284.3} size={70} color={S.accent.gold}>LET'S KEEP GOING →</Big>
  </Stage>; };
