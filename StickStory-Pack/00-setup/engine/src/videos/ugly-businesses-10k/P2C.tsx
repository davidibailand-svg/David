// Part 2 · #3 PRESSURE WASHING (212.8 - 321.9 s).
import React from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { measureText } from "@remotion/layout-utils";
import { Cam, clamp, FreezeLook, prog, S, useSec } from "../../styles/stickstory/core";
import { Sparkle } from "../../styles/stickstory/fx";
import { RingBox } from "../../styles/stickstory/fx2";
import { P2 } from "../../styles/stickstory/rig2";
import { PressureWash } from "./Icons";
import { Apartment, CalendarIcon, CarSmall, ClockIcon, Deck, Fence, GasStation, Gutter, HouseIcon, ParkingLot, PhotoMsg, PriceDown, RainCloud, Restaurant, Roof, Snowflake, Storefront, WindowIcon } from "./Icons2";
import { Big, Caption, Character, DANNY_WORK, housePos, money, NumberCard, PopIn, PriceTag, ProTip, Scorecard, Stage, Street, svgAbs, TownMap, useExpr2, usePose2 } from "./Kit2";

Object.assign(P2, { wand: { ls: 50, le: -70, rs: 82, re: -18, lookX: 0.9, lookY: 0.35, rh: "fist" } });
const Wand: React.FC<{ on: boolean }> = ({ on }) => { const { s } = useSec();
  return <g><line x1={0} y1={0} x2={110} y2={36} stroke="#2a2d33" strokeWidth={10} strokeLinecap="round" /><rect x={-14} y={-8} width={28} height={24} rx={5} fill="#f2c230" stroke="#17110d" strokeWidth={4} />
    {on && Array.from({ length: 10 }, (_, i) => { const ph = (s * 3 + i / 10) % 1; return <circle key={i} cx={110 + ph * 160} cy={36 + ph * 70 + Math.sin(i * 3) * ph * 20} r={4 + ph * 9} fill="#dff3ff" opacity={0.9 - ph * 0.8} />; })}</g>; };

export const C1: React.FC = () => <NumberCard n={3} title="PRESSURE WASHING" t={213.0} c="#47d7ff" bg={["#0f2c44", "#02070c"]} icon={<PressureWash />} />;

// ---------- C2 driveway reveal + surfaces ----------
const SURF: [React.FC, number, string][] = [[HouseIcon, 222.1, "houses"], [Deck, 222.9, "decks"], [Fence, 223.7, "fences"], [Roof, 224.6, "roofs"], [ParkingLot, 225.4, "parking lots"], [GasStation, 226.6, "gas stations"]];
export const C2: React.FC = () => { const { s } = useSec(); const band = prog(s, 221.9, 0.35);
  return <AbsoluteFill style={{ background: "#4fa3e0" }}>
    <Cam keys={[{ t: 215.0, x: 1180, y: 660, z: 1.75 }, { t: 221.4, x: 1200, y: 670, z: 1.85 }, { t: 222.2, x: 1060, y: 560, z: 1.05 }, { t: 228.4, x: 1060, y: 560, z: 1.08 }]}>
      <Street grime={[217.7, 221.1]} fgMachine={1000}
        danny={{ x: 1000, y: 650, R: 72, pose: [{ t: 0, p: "idle" }, { t: 216.6, p: "wand", stiff: 200 }], expr: [{ t: 0, e: "happy" }, { t: 217.7, e: "focused" }, { t: 221.1, e: "laugh" }], prop: <Wand on={s > 217.5 && s < 221.3} /> }}>
        <Sparkle x={1300} y={690} t={221.0} size={60} /><Sparkle x={1440} y={720} t={221.2} size={40} color={S.accent.cyan} />
      </Street>
    </Cam>
    <Caption x={960} y={80} t={215.4} t2={217.5} text="pure satisfaction" size={70} />
    {band > 0 && <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 420, background: "linear-gradient(rgba(5,10,20,0.88), rgba(5,10,20,0.6) 80%, rgba(5,10,20,0))", opacity: band }} />}
    <svg width={1920} height={1080} style={svgAbs}>{SURF.map(([I, t, lab], i) => <PopIn key={i} x={250 + i * 284} y={170} t={t} sc={0.62}><I /><text y={170} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={60} fill="#fff">{lab}</text></PopIn>)}</svg>
  </AbsoluteFill>; };

// ---------- C3 it sells itself ----------
export const C3: React.FC = () => { const { s } = useSec(); const likes = money(s, 230.0, 232.2, 0, 2400); const booked = Math.floor(interpolate(s, [232.3, 233.6], [0, 7], clamp));
  return <Stage c1="#14324a" c2="#03080d">
    <div style={{ position: "absolute", left: 300, top: 90, width: 520, height: 900, borderRadius: 56, background: "#0c0d11", border: "10px solid #23252d", boxShadow: "0 30px 80px rgba(0,0,0,0.7)", overflow: "hidden", fontFamily: S.bold }}>
      <div style={{ position: "absolute", left: 24, top: 60, fontSize: 24, fontWeight: 900, color: "#fff" }}>Neighborhood Group</div>
      <div style={{ position: "absolute", left: 24, top: 110, width: 452, height: 460, borderRadius: 18, overflow: "hidden", display: "flex" }}>
        <div style={{ flex: 1, background: "linear-gradient(#4a4236, #2a241c)", position: "relative" }}><div style={{ position: "absolute", left: 12, top: 12, color: "#fff", fontWeight: 900, fontSize: 22 }}>BEFORE</div></div>
        <div style={{ flex: 1, background: "linear-gradient(#e9e6df, #cfcac0)", position: "relative" }}><div style={{ position: "absolute", left: 12, top: 12, color: "#17110d", fontWeight: 900, fontSize: 22 }}>AFTER</div></div>
        <div style={{ position: "absolute", left: 186, top: 190, width: 80, height: 80, borderRadius: 40, background: "rgba(0,0,0,0.6)", color: "#fff", fontSize: 40, textAlign: "center", lineHeight: "80px" }}>▶</div></div>
      <div style={{ position: "absolute", left: 24, top: 600, fontSize: 40, fontWeight: 900, color: "#ff6b8b" }}>♥ {likes}</div>
      <div style={{ position: "absolute", left: 24, top: 670, fontFamily: S.hand, fontSize: 30, color: "#fff", opacity: prog(s, 231.0, 0.3) }}>"can you do mine??"</div>
      <div style={{ position: "absolute", left: 24, top: 720, fontFamily: S.hand, fontSize: 30, color: "#fff", opacity: prog(s, 231.6, 0.3) }}>"how much for a deck?"</div>
    </div>
    <svg width={1920} height={1080} style={svgAbs}><PopIn x={1340} y={520} t={232.3} sc={2.2}><CalendarIcon label="NEXT WEEK" /></PopIn>
      {Array.from({ length: booked }, (_, i) => { const c = i % 4, r = Math.floor(i / 4); return <g key={i} transform={`translate(${1340 - 185 + 22 + c * 97 + 30},${520 - 75 + 22 + r * 88 + 30}) rotate(-12)`}><rect x={-40} y={-18} width={80} height={36} rx={6} fill="none" stroke="#e03131" strokeWidth={5} /><text y={9} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={18} fill="#e03131">BOOKED</text></g>; })}
    </svg>
    <Caption x={1340} y={110} t={228.6} text="it sells itself" size={70} color={S.accent.cyan} />
  </Stage>; };

// ---------- C4 price + one job a day ----------
const DAYS = ["MON", "TUE", "WED", "THU", "FRI"];
export const C4: React.FC = () => { const { s } = useSec();
  return <Stage c1="#14324a" c2="#03080d"><svg width={1920} height={1080} style={svgAbs}>
    <PriceTag x={960} y={380} t={234.4} main="a few $100s" sub="per job" subT={235.4} w={900} size={110} c="#1c7ed6" />
    {DAYS.map((d, i) => { const t = 237.8 + i * 0.25; const on = prog(s, t, 0.2, Easing.out(Easing.back(2)));
      return <g key={d} transform={`translate(${500 + i * 230},800)`} opacity={prog(s, 237.2, 0.3)}><rect x={-90} y={-90} width={180} height={180} rx={18} fill="#14161f" stroke={on > 0 ? S.accent.green : "#3a3f50"} strokeWidth={6} />
        <text y={-40} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={34} fill="#9fb3c8">{d}</text><g transform={`translate(0,30) scale(${on})`}><path d="M-34,0 L-10,26 L36,-24" stroke={S.accent.green} strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g></g>; })}
  </svg><Caption x={960} y={950} t={239.8} text="1 solid job every workday → $10K/month within reach" size={54} color={S.accent.green} /></Stage>; };

// ---------- C5 census reveal ----------
const CEN = { size: 210, top: 330 };
export const C5: React.FC = () => { const { s } = useSec(); const m = measureText({ text: "$40,915", fontFamily: "Montserrat", fontWeight: "900", fontSize: CEN.size });
  const fz = s >= 251.8 && s < 252.8;
  return <Stage c1="#2a1530" c2="#06030a">
    <Caption x={960} y={70} t={242.3} t2={244.4} text="a number most videos skip…" size={64} color="#e0b3ff" />
    {s >= 244.6 && <div style={{ position: "absolute", left: 960 - 330, top: 80, width: 660, padding: "14px 0", textAlign: "center", borderRadius: 14, background: "#1c2c4a", border: "4px solid #9fb3d9", fontFamily: S.bold, fontWeight: 900, fontSize: 40, color: "#fff", opacity: prog(s, 244.6, 0.3) }}>US CENSUS · <span style={{ fontSize: 30, color: "#9fb3d9" }}>Nonemployer Statistics</span></div>}
    {s >= 249.3 && <div style={{ position: "absolute", left: 0, right: 0, top: CEN.top, textAlign: "center", fontFamily: S.bold, fontWeight: 900, fontSize: CEN.size, lineHeight: 1, color: "#fff", textShadow: "0 10px 0 #000, 0 0 50px rgba(224,179,255,0.4)" }}>${money(s, 249.3, 251.7, 0, 40915)}</div>}
    <Caption x={960} y={590} t={248.0} text="avg pressure washer · no employees · per year" size={50} color="#cfd8ff" />
    {s >= 251.8 && s < 255.6 && <svg width={1920} height={1080} style={svgAbs}><RingBox x={960 - m.width / 2 - 4} y={CEN.top + 22} w={m.width + 8} h={CEN.size * 0.76} t={251.85} pad={10} sw={8} /></svg>}
    <Big y={720} t={253.3} size={92} color="#ff5a4a" stroke="#2a0303">= under $3,500 / month</Big>
    <FreezeLook t={251.8} t2={252.8} />
  </Stage>; };

// ---------- C6 why so low ----------
const Why: React.FC<{ x: number; t: number; label: string; children: React.ReactNode; c: string }> = ({ x, t, label, children, c }) => <PopIn x={x} y={620} t={t} rot={-12}>
  <rect x={-240} y={-250} width={480} height={500} rx={28} fill="#14161f" stroke={c} strokeWidth={6} style={{ filter: `drop-shadow(0 0 18px ${c})` }} />
  <g transform="translate(0,-40) scale(1.05)">{children}</g><text y={190} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={54} fill="#fff">{label}</text></PopIn>;
export const C6: React.FC = () => <Stage c1="#2a1a14" c2="#070402">
  <svg width={1920} height={1080} style={svgAbs}>
    <Why x={400} t={257.4} label="part-time" c="#ffc23d"><ClockIcon h={1} m={0} half /></Why>
    <Why x={960} t={259.2} label="stop in winter" c="#47d7ff"><Snowflake /></Why>
    <Why x={1520} t={260.4} label="charge too little" c="#ff6b6b"><PriceDown /></Why>
  </svg>
  <Big y={60} t={255.8} size={120} color="#fff" stroke="#000">WHY SO LOW?</Big>
  <Caption x={960} y={940} t={262.4} text="anyone can buy one at the hardware store" size={42} color="#ffb3a8" />
</Stage>;

// ---------- C7a contracts ----------
const BIZ: [React.FC, number, number, string][] = [[Restaurant, 27, 270.0, "restaurants"], [GasStation, 31, 270.9, "gas stations"], [Apartment, 40, 272.0, "apartments"], [Storefront, 45, 273.4, "store fronts"]];
export const C7a: React.FC = () => { const { s } = useSec(); const loop = prog(s, 274.5, 0.6);
  return <AbsoluteFill>
    <TownMap dim={prog(s, 268.4, 0.5)} state={(i) => { const b = BIZ.find((x) => x[1] === i); return b ? { gold: s > b[2] ? 1 : 0 } : { red: s > 266.3 && s < 268.3 && i % 7 === 2 ? 1 : 0 }; }}>
      {BIZ.map(([I, idx, t], i) => { const [x, y] = housePos(idx); return <PopIn key={i} x={x} y={y - 20} t={t} sc={0.62}><I /></PopIn>; })}
      {loop > 0 && BIZ.map(([, idx], i) => { const [x, y] = housePos(idx); return <circle key={i} cx={x} cy={y - 20} r={110} fill="none" stroke={S.accent.green} strokeWidth={6} strokeDasharray="20 14" strokeDashoffset={-s * 80} opacity={loop} />; })}
    </TownMap>
    <Caption x={960} y={40} t={265.6} t2={268.2} text="stop chasing one-off driveways" size={62} color="#ff8a7a" />
    <Caption x={960} y={40} t={268.4} t2={274.3} text="start signing CONTRACTS" size={70} color={S.accent.green} />
    <Caption x={960} y={40} t={274.5} text="same buildings · every month" size={66} color={S.accent.gold} />
  </AbsoluteFill>; };

// ---------- C7b add services ----------
export const C7b: React.FC = () => { const { s } = useSec(); const tick = s < 283.5 ? "$" : "$$$";
  return <Stage c1="#14324a" c2="#03080d"><svg width={1920} height={1080} style={svgAbs}>
    <PopIn x={960} y={560} t={277.0} sc={1.4}><HouseIcon /></PopIn>
    <PopIn x={520} y={330} t={278.9} sc={0.9}><Gutter /></PopIn><PopIn x={1400} y={330} t={279.7} sc={0.8}><WindowIcon /></PopIn><PopIn x={960} y={180} t={280.7} sc={0.9}><Roof /></PopIn>
  </svg>
    <Caption x={520} y={440} t={279.0} text="gutters" size={50} /><Caption x={1400} y={440} t={279.8} text="windows" size={50} /><Caption x={1200} y={150} t={280.8} text="soft-wash roofs" size={50} align="left" />
    <Caption x={960} y={60} t={277.0} t2={280.5} text="…and they add services" size={62} />
    {s >= 282.3 && <div style={{ position: "absolute", left: 0, right: 0, top: 800, textAlign: "center", fontFamily: S.bold, fontWeight: 900, fontSize: 64, color: "#fff" }}>same customer · <span style={{ color: S.accent.green, fontSize: s >= 283.5 ? 110 : 64 }}>{tick}</span> ticket</div>}
  </Stage>; };

// ---------- C8 Danny's day ----------
const Slot: React.FC<{ x: number; t: number; h: number; label: string; children: React.ReactNode; rain: number }> = ({ x, t, h, label, children, rain }) => <PopIn x={x} y={480} t={t}>
  <g opacity={1 - rain * 0.55}><rect x={-230} y={-230} width={460} height={460} rx={26} fill="#14161f" stroke="#47d7ff" strokeWidth={5} /><g transform="translate(0,10) scale(0.95)">{children}</g>
    <g transform="translate(-170,-170) scale(0.32)"><ClockIcon h={h} m={0} /></g><text y={200} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={48} fill="#fff">{label}</text></g></PopIn>;
export const C8: React.FC = () => { const { s } = useSec(); const rain = prog(s, 293.2, 0.4); const dp = usePose2([{ t: 0, p: "holdLook" }]); const de = useExpr2([{ t: 0, e: "focused" }, { t: 295.0, e: "happy" }]);
  return <Stage c1="#14324a" c2="#03080d">
    <svg width={1920} height={1080} style={svgAbs}>
      <Slot x={400} t={287.2} h={8} label="driveway" rain={rain}><HouseIcon /></Slot>
      <Slot x={960} t={289.0} h={11} label="gas station" rain={rain}><GasStation /></Slot>
      <Slot x={1520} t={291.1} h={3} label="deck" rain={rain}><Deck /></Slot>
      {rain > 0 && <g transform={`translate(960,${200 + (1 - rain) * -300}) scale(1.6)`}><RainCloud /></g>}
      {s >= 294.0 && <g opacity={prog(s, 294.0, 0.3)}><Character id="c8d" x={1690} y={1010} R={110} L={DANNY_WORK} pose={dp.pose} impact={dp.impact} expr={de} prop={<g><rect x={-30} y={-110} width={60} height={104} rx={10} fill="#15161c" stroke="#17110d" strokeWidth={5} /><rect x={-24} y={-102} width={48} height={86} rx={6} fill="#1c7ed6" /></g>} /></g>}
    </svg>
    <Caption x={960} y={60} t={284.8} t2={292.8} text="A DAY FOR DANNY" size={66} color={S.accent.cyan} />
    <Caption x={700} y={850} t={294.2} text="rainy day = answer quotes" size={58} color="#bfe3ff" />
  </Stage>; };

// ---------- C9 pro tip ----------
export const C9: React.FC = () => { const { s } = useSec();
  return <ProTip t={296.5} lines={[{ t: 297.8, text: "ask customers to TEXT A PHOTO" }, { t: 299.4, text: "before you quote" }, { t: 300.6, text: "✓ you'll price better", c: S.accent.green }, { t: 302.9, text: "✓ no driving across town for nothing", c: S.accent.green }]}>
    <PopIn x={1680} y={360} t={298.6} sc={0.85}><PhotoMsg /></PopIn>
    {s > 303.3 && <g transform="translate(1680,720) scale(0.8)"><PopIn x={0} y={0} t={303.3} sc={0.9}><CarSmall /><path d="M-90,-70 L90,70 M90,-70 L-90,70" stroke="#ff3b30" strokeWidth={14} strokeLinecap="round" /></PopIn></g>}
  </ProTip>; };

// ---------- C10 scorecard ----------
export const C10: React.FC = () => <Scorecard n={3} t0={306.3} rows={[{ t: 308.1, noteT: 309.3, fill: 2, note: "low" }, { t: 310.4, noteT: 311.8, fill: 2, note: "low, finally!" }, { t: 313.6, noteT: 315.1, fill: 3, note: "with contracts" }]}
  expr={[{ t: 0, e: "happy" }, { t: 312.4, e: "laugh" }, { t: 315.1, e: "focused" }]} />;

// ---------- C11 same machine, different business ----------
export const C11: React.FC = () => { const { s } = useSec(); const end = interpolate(s, [321.4, 321.9], [0, 1], clamp);
  return <Stage c1="#14324a" c2="#03080d">
    <svg width={1920} height={1080} style={svgAbs}>
      <PopIn x={960} y={470} t={318.6} sc={1.6}><PressureWash /></PopIn>
      <PopIn x={420} y={760} t={319.8} rot={-10}><rect x={-230} y={-120} width={460} height={240} rx={24} fill="#2a1a14" stroke="#ff8a7a" strokeWidth={6} /><text y={-20} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={54} fill="#fff">one-off driveways</text><text y={70} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={80} fill="#ff8a7a">$</text></PopIn>
      <PopIn x={1500} y={760} t={320.1} rot={10}><rect x={-230} y={-120} width={460} height={240} rx={24} fill="#0f2a17" stroke={S.accent.green} strokeWidth={6} /><text y={-20} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={54} fill="#fff">monthly contracts</text><text y={70} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={80} fill={S.accent.green}>$$$</text></PopIn>
    </svg>
    <Caption x={960} y={80} t={318.6} text="same machine. very different business." size={66} />
    <AbsoluteFill style={{ background: "#000", opacity: end }} />
  </Stage>; };
