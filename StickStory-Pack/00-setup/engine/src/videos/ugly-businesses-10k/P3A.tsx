// Part 3 · #4 PARKING LOT STRIPING (0-91.5) and #5 GREASE TRAP CLEANING (91.5-182.3). Times = words_p3.json.
import React from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { Cam, clamp, FreezeLook, prog, S, useSec } from "../../styles/stickstory/core";
import { Sparkle, Tag } from "../../styles/stickstory/fx";
import { RingBox } from "../../styles/stickstory/fx2";
import { Grease, SepticTruck, Striping, Cash } from "./Icons";
import { Apartment, CalendarIcon, ClockIcon, Person, Restaurant, Snowflake, Storefront, RainCloud } from "./Icons2";
import { Big, Caption, housePos, NumberCard, PopIn, PriceTag, ProTip, Scorecard, Stage, svgAbs, TownMap } from "./Kit2";
import { Church, DumpSign, KitchenSet, lineD, Notebook, OilJug, ParkingSet, Roller, School, Ticket, Warning } from "./Kit3";

// ================= #4 =================
export const D1: React.FC = () => <NumberCard n={4} title="PARKING LOT STRIPING" t={0.1} c="#ffd43b" bg={["#2a2a10", "#070702"]} icon={<Striping />} />;
const PLACES: [React.FC, number, string][] = [[Storefront, 3.5, "stores"], [Church, 4.2, "churches"], [School, 4.8, "schools"], [Apartment, 5.5, "office parks"]];
export const D2: React.FC = () => { const { s } = useSec(); const band = 1 - prog(s, 6.3, 0.3);
  return <AbsoluteFill style={{ background: "#060a1e" }}>
    <Cam keys={[{ t: 3.0, x: 960, y: 560, z: 1.0 }, { t: 6.2, x: 960, y: 600, z: 1.05 }, { t: 7.2, x: 760, y: 760, z: 1.55 }, { t: 12.4, x: 800, y: 770, z: 1.6 }]}>
      <ParkingSet fresh={(i, t) => i === 4 ? prog(t, 8.4, 2.4, Easing.inOut(Easing.quad)) : 0}
        danny={{ x: (t) => interpolate(t, [7.6, 8.4, 10.8], [1250, 1000, 930], clamp), pose: [{ t: 0, p: "deskRest" }], expr: [{ t: 0, e: "focused" }, { t: 10.5, e: "happy" }] }}>
        {s > 6.3 && s < 8.3 && <RingBox x={566} y={690} w={106} h={230} t={6.45} pad={6} sw={6} color={S.accent.red} />}
      </ParkingSet>
    </Cam>
    {band > 0 && <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 400, background: "linear-gradient(rgba(5,8,20,0.9), rgba(5,8,20,0))", opacity: band }} />}
    {band > 0 && <svg width={1920} height={1080} style={svgAbs}><g opacity={band}>{PLACES.map(([I, t, lab], i) => <PopIn key={i} x={360 + i * 400} y={170} t={t} sc={0.62}><I /><text y={180} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={56} fill="#fff">{lab}</text></PopIn>)}</g></svg>}
    <Caption x={960} y={70} t={6.4} t2={8.3} text="faded lines" size={66} color="#ff8a7a" />
    <Caption x={960} y={70} t={9.4} t2={12.2} text="usually at night, when the lot is empty" size={56} color="#bfd3ff" />
  </AbsoluteFill>; };
export const D3: React.FC = () => { const { s } = useSec(); const n = Math.floor(interpolate(s, [16.4, 17.6], [0, 20], clamp));
  return <Stage c1="#2a2a10" c2="#070702"><svg width={1920} height={1080} style={svgAbs}>
    <PriceTag x={960} y={360} t={12.3} main="$400–1,000" sub="per commercial job" subT={13.0} w={860} size={112} ringT={14.1} c="#b8860b" />
    {Array.from({ length: 20 }, (_, i) => <g key={i} transform={`translate(${430 + (i % 10) * 118},${720 + Math.floor(i / 10) * 120})`} opacity={i < n ? 1 : 0.15}><rect x={-46} y={-46} width={92} height={92} rx={12} fill={i < 10 ? "#2b8a3e" : "#5c940d"} stroke="#17110d" strokeWidth={4} /><path d="M-18,0 L-4,16 L22,-14" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" /></g>)}
  </svg><Caption x={960} y={960} t={16.3} text="10–20 jobs a month → $10K" size={58} color={S.accent.green} /></Stage>; };
const Stencil: React.FC<{ x: number; y: number; t: number; children: React.ReactNode }> = ({ x, y, t, children }) => { const { s } = useSec(); const p = prog(s, t, 0.3); return p > 0 ? <g transform={`translate(${x},${y}) scale(1,0.45)`} opacity={p}>{children}</g> : null; };
export const D4: React.FC = () => { const { s } = useSec();
  return <AbsoluteFill style={{ background: "#060a1e" }}>
    <Cam keys={[{ t: 19.4, x: 960, y: 760, z: 1.3 }, { t: 30.2, x: 980, y: 770, z: 1.38 }]}>
      <ParkingSet fresh={() => 1}>
        <Stencil x={480} y={800} t={21.3}><path d="M-30,60 L-30,-20 L-60,-20 L0,-90 L60,-20 L30,-20 L30,60Z" fill="#fff" /></Stencil>
        <Stencil x={820} y={800} t={22.1}><text y={40} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={120} fill="#fff">12</text></Stencil>
        {s >= 22.9 && <g opacity={prog(s, 22.9, 0.3)}><rect x={-240} y={584} width={2400} height={20} fill="#e03131" /><text x={1380} y={660} fontFamily="Montserrat" fontWeight={900} fontSize={44} fill="#ff6b6b" transform="skewX(-20)">FIRE LANE</text></g>}
        <Stencil x={1180} y={810} t={23.9}><circle r={80} fill="#1c7ed6" /><circle cy={-38} r={12} fill="#fff" /><path d="M-6,-20 L-6,20 L26,20 L40,46 M-6,6 L20,6" stroke="#fff" strokeWidth={12} fill="none" strokeLinecap="round" /><path d="M-30,0 A40,40 0 1,0 30,40" stroke="#fff" strokeWidth={10} fill="none" /></Stencil>
      </ParkingSet>
    </Cam>
    <Caption x={960} y={70} t={19.7} t2={25.6} text="it's more than lines" size={64} />
    {s >= 25.8 && <svg width={1920} height={1080} style={svgAbs}><PopIn x={1560} y={360} t={28.8} sc={1.1} rot={-20}><Ticket /></PopIn></svg>}
    <Caption x={960} y={70} t={25.8} text="markings have RULES · nobody wants fines" size={58} color={S.accent.gold} />
  </AbsoluteFill>; };
export const D5a: React.FC = () => { const { s } = useSec(); const won = s >= 35.2; const all = s >= 36.8;
  return <Stage c1="#1c2340" c2="#04060c"><svg width={1920} height={1080} style={svgAbs}>
    {Array.from({ length: 12 }, (_, i) => { const a = -Math.PI / 2 + (i / 12) * Math.PI * 2; const x = 960 + Math.cos(a) * 400, y = 560 + Math.sin(a) * 330; const p = prog(s, 32.8 + i * 0.08, 0.25, Easing.out(Easing.back(2)));
      return <g key={i} transform={`translate(${x},${y}) scale(${0.36 * p})`}><rect x={-140} y={-90} width={280} height={180} rx={16} fill="#3b3f46" stroke={all ? S.accent.gold : "#6a7080"} strokeWidth={all ? 14 : 8} style={all ? { filter: "drop-shadow(0 0 20px #ffc23d)" } : undefined} />{[-80, -20, 40, 100].map((xx) => <line key={xx} x1={xx} y1={-80} x2={xx - 20} y2={20} stroke="#ffd43b" strokeWidth={10} />)}</g>; })}
    <PopIn x={960} y={600} t={30.3} sc={2.4}><Person c={won ? S.accent.green : "#47d7ff"} /></PopIn>
    <g transform="translate(1030,620) rotate(10)" opacity={prog(s, 30.6, 0.3)}><rect x={0} y={0} width={70} height={90} rx={6} fill="#c9a26a" stroke="#17110d" strokeWidth={4} /><rect x={8} y={14} width={54} height={70} fill="#fff" /></g>
  </svg>
    <Caption x={960} y={60} t={30.1} t2={35.0} text="best customers: PROPERTY MANAGERS" size={60} color={S.accent.cyan} />
    <Caption x={960} y={60} t={35.2} text="win one → maybe the WHOLE list" size={64} color={S.accent.gold} />
    <Caption x={960} y={980} t={32.8} text="one manager · a dozen properties" size={52} />
  </Stage>; };
export const D5b: React.FC = () => { const { s } = useSec(); const ln = prog(s, 43.2, 1.0, Easing.inOut(Easing.quad));
  return <Stage c1="#1c2340" c2="#04060c"><svg width={1920} height={1080} style={svgAbs}>
    <PopIn x={460} y={420} t={39.4} sc={1.3}><Roller /></PopIn>
    <PopIn x={960} y={420} t={39.0}><text y={30} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={120} fill="#fff">+</text></PopIn>
    <PopIn x={1460} y={420} t={39.2} sc={1.0}><Striping /></PopIn>
    <g opacity={prog(s, 41.8, 0.4)}><path d="M260,920 L560,700 L1360,700 L1660,920Z" fill="#26282c" stroke="#17110d" strokeWidth={5} />
      {[0, 1, 2, 3, 4, 5].map((i) => { const x = 600 + i * 150; return <path key={i} d={`M${x},710 L${x - 60},910`} stroke="#ffd43b" strokeWidth={10} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - ln} />; })}</g>
  </svg>
    <Caption x={960} y={60} t={38.1} text="another trick: team up with pavers" size={62} color={S.accent.gold} />
    <Caption x={460} y={580} t={41.8} text="they fix the asphalt" size={48} /><Caption x={1460} y={580} t={43.2} text="you paint right after" size={48} color={S.accent.green} />
  </Stage>; };
export const D6: React.FC = () => { const { s } = useSec(); const dust = s > 49.4 && s < 50.6; const chalk = prog(s, 50.6, 0.5); const dawnO = prog(s, 54.0, 1.2);
  return <AbsoluteFill style={{ background: "#060a1e" }}>
    <Cam keys={[{ t: 45.2, x: 960, y: 640, z: 1.08 }, { t: 58.0, x: 1000, y: 650, z: 1.2 }]}>
      <ParkingSet fresh={(i, t) => i >= 6 && i <= 9 ? prog(t, 51.8 + (i - 6) * 0.25, 0.6) : 0}
        danny={{ x: (t) => interpolate(t, [49.0, 53.5, 55.6, 57.8], [1000, 1500, 1500, 2300], clamp), pose: [{ t: 0, p: "deskRest" }], expr: [{ t: 0, e: "focused" }, { t: 54.2, e: "sad" }, { t: 55.4, e: "happy" }] }}>
        {dust && Array.from({ length: 20 }, (_, i) => { const ph = (s * 1.5 + i / 20) % 1; return <circle key={i} cx={1100 + i * 30 + ph * 60} cy={820 - ph * 120} r={6 + ph * 14} fill="#bfb8aa" opacity={(1 - ph) * 0.5} />; })}
        {chalk > 0 && [6, 7, 8, 9].map((i) => <path key={i} d={lineD(i)} stroke="#fff" strokeWidth={2} opacity={0.7 * chalk} />)}
        {s > 52.8 && <g transform="translate(1660,800) scale(1,0.45)" opacity={prog(s, 52.8, 0.3)}><path d="M-30,60 L-30,-20 L-60,-20 L0,-90 L60,-20 L30,-20 L30,60Z" fill="#fff" /></g>}
      </ParkingSet>
      <div style={{ position: "absolute", left: -240, top: -160, width: 2400, height: 1400, background: "linear-gradient(rgba(242,161,122,0.35), rgba(0,0,0,0) 40%)", opacity: dawnO * 0.8, pointerEvents: "none" }} />
    </Cam>
    <Tag x={70} y={70} text={s < 54.0 ? "10:00 PM" : "4:00 AM"} sub="DANNY'S SHIFT" t={s < 54.0 ? 45.5 : 54.0} cps={18} color={S.accent.gold} size={44} />
    <Caption x={960} y={960} t={49.4} t2={53.8} text={s < 50.6 ? "blow off the dust" : s < 51.8 ? "snap chalk lines" : s < 52.8 ? "paint" : "stencil"} size={58} />
    <Caption x={960} y={960} t={55.5} text="machine back in the truck" size={54} />
  </AbsoluteFill>; };
export const D7: React.FC = () => <ProTip t={57.9} lines={[{ t: 59.1, text: "write down every lot + the date" }, { t: 61.3, text: "lines fade…", c: "#ff8a7a" }, { t: 62.4, text: "1–2 years later: same lot needs you" }, { t: 65.6, text: "✓ you're the first one they call", c: S.accent.green }]}>
  <PopIn x={1680} y={480} t={59.3} sc={1.0}><Notebook /></PopIn></ProTip>;
export const D8: React.FC = () => { const { s } = useSec(); const segs: [string, string, string][] = [["SPRING", "#69db7c", ""], ["SUMMER", "#ffd43b", ""], ["FALL", "#ff922b", ""], ["WINTER", "#adb5bd", ""]];
  return <Stage c1="#1c2340" c2="#04060c"><svg width={1920} height={1080} style={svgAbs}>
    <g transform={`translate(760,580) rotate(${interpolate(s, [67.3, 73.7], [-20, 10])})`}>{segs.map(([lab, c], i) => { const a0 = (i * 90 - 90) * Math.PI / 180, a1 = ((i + 1) * 90 - 90) * Math.PI / 180; const p = prog(s, 67.6 + i * 0.15, 0.3);
      return <g key={i} opacity={p}><path d={`M0,0 L${Math.cos(a0) * 330},${Math.sin(a0) * 330} A330,330 0 0,1 ${Math.cos(a1) * 330},${Math.sin(a1) * 330}Z`} fill={c} stroke="#17110d" strokeWidth={6} opacity={i === 3 && s > 71.0 ? 0.45 : 1} />
        <text x={Math.cos((a0 + a1) / 2) * 200} y={Math.sin((a0 + a1) / 2) * 200 + 14} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={40} fill="#17110d">{lab}</text></g>; })}</g>
    <PopIn x={1460} y={330} t={69.0} sc={1.1}><RainCloud /></PopIn><PopIn x={1460} y={700} t={71.2} sc={0.9}><Snowflake /></PopIn>
  </svg>
    <Caption x={960} y={60} t={67.4} text="the catch: WEATHER" size={66} color="#ff8a7a" />
    <Caption x={1460} y={880} t={71.4} text="seasonal · long nights" size={54} />
  </Stage>; };
export const D9: React.FC = () => <Scorecard n={4} t0={73.7} rows={[{ t: 75.1, noteT: 76.2, fill: 2, note: "low" }, { t: 78.3, noteT: 79.5, fill: 1, note: "almost zero" }, { t: 80.9, noteT: 82.3, fill: 3, note: "in season" }]}
  expr={[{ t: 0, e: "happy" }, { t: 79.5, e: "laugh" }, { t: 83.9, e: "worried" }]} />;
export const D10: React.FC = () => { const { s } = useSec();
  return <AbsoluteFill style={{ background: "#38508a" }}>
    <Cam keys={[{ t: 85.2, x: 960, y: 640, z: 1.25 }, { t: 91.7, x: 960, y: 600, z: 1.05 }]}>
      <ParkingSet dawn gleam fresh={() => 1}>{[1, 3, 5, 7, 9].map((i, k) => <Sparkle key={i} x={160 + i * 168 - 45} y={800} t={88.6 + k * 0.2} size={40} color="#ffd43b" />)}</ParkingSet>
    </Cam>
    <Caption x={960} y={70} t={85.4} t2={88.2} text="quiet work, strange hours…" size={60} />
    <Caption x={960} y={70} t={88.5} text="brand new by sunrise" size={70} color={S.accent.gold} />
  </AbsoluteFill>; };

// ================= #5 =================
export const E1: React.FC = () => <NumberCard n={5} title="GREASE TRAP CLEANING" t={91.6} c="#e0b23a" bg={["#33280a", "#080602"]} icon={<Grease />} />;
export const E2: React.FC = () => { const { s } = useSec(); const fat = prog(s, 98.2, 1.6); const pump = prog(s, 101.8, 1.4);
  return <Stage c1="#1a2a3a" c2="#04080c"><svg width={1920} height={1080} style={svgAbs}>
    <g opacity={prog(s, 94.6, 0.3)}>
      <rect x={160} y={230} width={300} height={90} rx={10} fill="#bfc6cd" stroke="#17110d" strokeWidth={6} /><text x={310} y={210} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={44} fill="#fff">sink</text>
      <path d="M310,320 L310,520 L700,520" stroke="#8a929a" strokeWidth={40} fill="none" /><path d="M310,320 L310,520 L700,520" stroke="#17110d" strokeWidth={48} fill="none" opacity={0.25} />
      <rect x={700} y={420} width={480} height={300} rx={16} fill="#5b636b" stroke="#17110d" strokeWidth={7} /><rect x={712} y={432} width={456} height={276} rx={10} fill="#5a7a8a" />
      <rect x={712} y={432} width={456} height={20 + fat * 110} fill="#d9a520" opacity={0.95} /><text x={940} y={790} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={48} fill="#fff">grease trap</text>
      <path d="M1180,620 L1760,620" stroke="#8a929a" strokeWidth={40} /><text x={1500} y={770} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={44} fill="#fff">city sewer</text>
      {Array.from({ length: 8 }, (_, i) => { const ph = (s * 0.6 + i / 8) % 1; const x = ph < 0.4 ? 310 : 310 + (ph - 0.4) / 0.6 * 390; const y = ph < 0.4 ? 330 + ph / 0.4 * 190 : 520; return s > 95.4 && s < 101.5 ? <circle key={i} cx={x} cy={y} r={12} fill="#e0b23a" stroke="#17110d" strokeWidth={3} /> : null; })}
      {s > 99.2 && s < 101.6 && <g opacity={prog(s, 99.2, 0.2)}><circle cx={1500} cy={620} r={60} fill="none" stroke="#ff3b30" strokeWidth={10} /><path d="M1460,580 L1540,660 M1540,580 L1460,660" stroke="#ff3b30" strokeWidth={12} /><text x={1500} y={520} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={40} fill="#ff8a7a">without it: clogged!</text></g>}
      {pump > 0 && <g><path d={`M940,${100 + pump * 0} L940,${300 + pump * 140}`} stroke="#2a2d33" strokeWidth={26} strokeLinecap="round" /><rect x={812} y={40} width={256} height={70} rx={10} fill="#e2e6ea" stroke="#17110d" strokeWidth={5} /><text x={940} y={88} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={28} fill="#17110d">PUMP TRUCK</text></g>}
    </g>
  </svg></Stage>; };
export const E3: React.FC = () => <AbsoluteFill style={{ background: "#1b2027" }}>
  <Cam keys={[{ t: 103.2, x: 960, y: 640, z: 1.3 }, { t: 107.6, x: 960, y: 620, z: 1.5 }]}>
    <KitchenSet lid={103.6} stink={103.8} pose={[{ t: 0, p: "deskRest" }, { t: 103.7, p: "recoil", stiff: 250 }, { t: 104.8, p: "headGrab" }]} expr={[{ t: 0, e: "neutral" }, { t: 103.7, e: "shock" }, { t: 105.1, e: "worried" }]} />
  </Cam>
  <Caption x={960} y={70} t={104.6} text="worse than anything else on this list" size={60} color="#bfe08a" />
</AbsoluteFill>;
export const E4: React.FC = () => { const { s } = useSec();
  return <Stage c1="#33280a" c2="#080602"><svg width={1920} height={1080} style={svgAbs}>
    <PopIn x={520} y={540} t={109.2} sc={1.8}><CalendarIcon label="PUMP DAY" /></PopIn>
    {[0, 1, 2, 3].map((i) => <PopIn key={i} x={520 - 120 + (i % 2) * 180} y={540 - 30 + Math.floor(i / 2) * 120} t={109.7 + i * 0.15} sc={0.7} rot={-15}><circle r={34} fill="none" stroke="#e03131" strokeWidth={8} /></PopIn>)}
    <PopIn x={1360} y={520} t={111.5} sc={1.2}><g><rect x={-140} y={-170} width={280} height={340} rx={8} fill="#f8f6ef" stroke="#17110d" strokeWidth={6} /><text y={-110} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={30} fill="#17110d">CITY GREASE</text><text y={-74} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={30} fill="#17110d">RULES</text>{[-20, 10, 40, 70].map((y) => <line key={y} x1={-100} y1={y} x2={100} y2={y} stroke="#9a9a94" strokeWidth={5} />)}<g transform="translate(60,120) rotate(-14)"><rect x={-80} y={-28} width={160} height={56} rx={6} fill="none" stroke="#e03131" strokeWidth={6} /><text y={12} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={26} fill="#e03131">REQUIRED</text></g></g></PopIn>
  </svg>
    <Caption x={960} y={60} t={107.4} text="the beauty: it's on a SCHEDULE" size={62} color={S.accent.gold} />
    <Big y={880} t={115.3} size={110} color={S.accent.green} stroke="#062a0a">NOT OPTIONAL = RECURRING</Big>
  </Stage>; };
const RESTOS = [14, 15, 16, 17, 18, 30, 31, 32];
export const E5: React.FC = () => { const { s } = useSec(); const full = s >= 122.5;
  return <AbsoluteFill>
    <TownMap dim={0.6} state={(i) => ({ gold: RESTOS.includes(i) ? 1 : 0 })} route={{ idx: RESTOS, t: 120.5, d: 2.2, c: "#e0b23a" }} van>
      {RESTOS.map((i, k) => { const [x, y] = housePos(i); return <PopIn key={i} x={x} y={y - 10} t={117.0 + k * 0.1} sc={0.45}><Restaurant /></PopIn>; })}
    </TownMap>
    <Caption x={960} y={40} t={116.7} text="a ROUTE business, more than a pumping business" size={56} color={S.accent.gold} />
    {full && <div style={{ position: "absolute", right: 60, bottom: 60, padding: "14px 28px", borderRadius: 16, background: "rgba(14,12,6,0.9)", fontFamily: S.bold, fontWeight: 900, fontSize: 46, color: S.accent.green, opacity: prog(s, 122.5, 0.3) }}>every truck day: FULL</div>}
  </AbsoluteFill>; };
export const E6: React.FC = () => { const { s } = useSec(); const items: [number, string][] = [[127.2, "show up on time"], [128.3, "clean paperwork"], [129.9, "never let a trap overflow"]];
  return <Stage c1="#1c2340" c2="#04060c">
    <PopInDiv t={124.5}><svg width={1920} height={1080} style={svgAbs}><PopIn x={1500} y={560} t={124.6} sc={1.6}><Restaurant /></PopIn></svg></PopInDiv>
    <Caption x={180} y={120} t={124.5} text="restaurant owners don't want to think about grease" size={50} align="left" color="#bfd3ff" />
    {items.map(([t, txt], i) => s >= t && <div key={i} style={{ position: "absolute", left: 200, top: 300 + i * 140, fontFamily: S.hand, fontWeight: 700, fontSize: 72, color: "#fff", opacity: prog(s, t, 0.2), transform: `translateX(${(1 - prog(s, t, 0.25)) * -60}px)` }}><span style={{ color: S.accent.green }}>✓</span> {txt}</div>)}
    <Big y={800} t={131.6} size={100} color={S.accent.gold}>→ they rarely switch</Big>
  </Stage>; };
const PopInDiv: React.FC<{ t: number; children: React.ReactNode }> = ({ children }) => <>{children}</>;
const BLOCK = [26, 27, 28];
export const E7: React.FC = () => { const { s } = useSec();
  return <AbsoluteFill>
    <Cam keys={[{ t: 133.0, x: 960, y: 560, z: 1.0 }, { t: 135.5, x: 840, y: 560, z: 1.9 }, { t: 142.0, x: 840, y: 560, z: 1.95 }]}>
      <TownMap dim={0.75} state={(i) => ({ gold: BLOCK.includes(i) ? prog(s, 137.7 + BLOCK.indexOf(i) * 0.6, 0.2) : 0 })} route={{ idx: BLOCK, t: 137.7, d: 1.6, c: "#e0b23a" }} van>
        {BLOCK.map((i) => { const [x, y] = housePos(i); return <g key={i} transform={`translate(${x},${y - 10}) scale(0.42)`}><Restaurant /></g>; })}
      </TownMap>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, background: "rgba(8,12,40,0.45)", pointerEvents: "none" }} />
    </Cam>
    <svg width={1920} height={1080} style={svgAbs}>{s >= 134.6 && <g transform={`translate(1760,170) scale(${0.85 * prog(s, 134.6, 0.3, Easing.out(Easing.back(2)))})`}><ClockIcon h={2} m={0} /></g>}</svg>
    <Caption x={70} y={60} t={133.2} text="A TYPICAL NIGHT · 2 AM" size={60} align="left" color={S.accent.gold} />
    <Caption x={960} y={960} t={137.7} text="3 traps · same block · before anyone wakes up" size={54} />
  </AbsoluteFill>; };
export const E8: React.FC = () => <ProTip t={141.9} lines={[{ t: 142.9, text: "many grease haulers also collect" }, { t: 144.2, text: "used cooking oil" , c: S.accent.gold}, { t: 145.4, text: "from the same restaurants" }, { t: 146.9, text: "✓ one stop, two services", c: S.accent.green }]}>
  <PopIn x={1640} y={380} t={143.5} sc={0.8}><Grease /></PopIn><PopIn x={1640} y={720} t={144.8} sc={0.8}><OilJug /></PopIn></ProTip>;
export const E9: React.FC = () => { const { s } = useSec(); const shrink = prog(s, 158.2, 1.2);
  return <Stage c1="#3a1414" c2="#0a0303"><svg width={1920} height={1080} style={svgAbs}>
    <PopIn x={520} y={560} t={150.0} sc={2.0}><SepticTruck /></PopIn>
    <PopIn x={1450} y={560} t={155.7} sc={1.4}><DumpSign /></PopIn>
    {s > 156.1 && Array.from({ length: 6 }, (_, i) => { const ph = (s * 1.2 + i / 6) % 1; return <g key={i} transform={`translate(${1450 + (i - 2.5) * 30},${380 + ph * 200})`} opacity={1 - ph}><circle r={16} fill="#ffc23d" stroke="#17110d" strokeWidth={3} /></g>; })}
    {s >= 158.2 && <g><rect x={460} y={880} width={1000 * (1 - shrink * 0.6)} height={60} rx={10} fill={S.accent.green} stroke="#17110d" strokeWidth={5} /><text x={460} y={860} fontFamily="Kalam" fontWeight={700} fontSize={40} fill="#ff8a7a">disposal costs eat every job</text></g>}
  </svg><Big y={100} t={152.3} size={110} color="#ff5a4a" stroke="#2a0303">$40,000–120,000</Big><Caption x={960} y={230} t={149.4} t2={155.3} text="the catch: the truck" size={56} /></Stage>; };
export const E10: React.FC = () => { const { s } = useSec();
  return <Stage c1="#14161f" c2="#030305"><svg width={1920} height={1080} style={svgAbs}><PopIn x={300} y={360} t={161.1} sc={1.1}><Warning /></PopIn></svg>
    <Caption x={460} y={290} t={161.0} text="I'll be honest…" size={66} align="left" />
    <Caption x={460} y={400} t={162.2} text="most profit numbers here come from" size={54} align="left" color="#bfd3ff" />
    <Caption x={460} y={470} t={164.2} text="companies SELLING business plans" size={54} align="left" color="#ff8a7a" />
    <Caption x={460} y={580} t={166.4} text="→ treat huge claims with care" size={54} align="left" />
    <Caption x={460} y={720} t={168.7} text="✓ demand: REAL" size={70} align="left" color={S.accent.green} />
    <Caption x={460} y={820} t={170.0} text="margins: depend on your route" size={70} align="left" color={S.accent.gold} />
  </Stage>; };
export const E11: React.FC = () => <Scorecard n={5} t0={172.2} rows={[{ t: 173.6, noteT: 174.6, fill: 4, note: "expensive" }, { t: 175.7, noteT: 176.9, fill: 5, note: "MAXIMUM" }, { t: 177.9, noteT: 179.2, fill: 3, note: "once route is full" }]}
  expr={[{ t: 0, e: "focused" }, { t: 175.7, e: "shock" }, { t: 179.2, e: "smirk" }]} />;
