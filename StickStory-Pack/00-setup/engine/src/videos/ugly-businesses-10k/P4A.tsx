// Part 4 · #7 DUMPSTER RENTAL (0-80.7) and #8 PORTABLE TOILET RENTAL (80.7-165.2). Times = words_p4.json.
import React from "react";
import { AbsoluteFill, Easing, interpolate, random } from "remotion";
import { measureText } from "@remotion/layout-utils";
import { Cam, clamp, FreezeLook, prog, S, useSec } from "../../styles/stickstory/core";
import { Sparkle } from "../../styles/stickstory/fx";
import { RingBox } from "../../styles/stickstory/fx2";
import { Dumpster, PortaPotty, SepticTruck } from "./Icons";
import { ClockIcon, Fence, HouseIcon, Roof } from "./Icons2";
import { Big, Caption, housePos, money, NumberCard, PopIn, PriceTag, ProTip, Scorecard, Stage, svgAbs, TownMap } from "./Kit2";
import { DumpSign } from "./Kit3";
import { ConstructionSet, Hammer, HandWash, HardHat, LuxTrailer, RollOff } from "./Kit4";

// ================= #7 =================
export const G1: React.FC = () => <NumberCard n={7} title="DUMPSTER RENTAL" t={0.2} c="#2e9e5f" bg={["#103a22", "#020804"]} icon={<Dumpster />} />;
export const G2: React.FC = () => {
  const truckX = (t: number) => t < 5.9 ? interpolate(t, [3.0, 5.5], [2500, 1180], { ...clamp, easing: Easing.out(Easing.cubic) }) : t < 8.2 ? interpolate(t, [5.5, 6.3], [1180, 1700], { ...clamp, easing: Easing.inOut(Easing.quad) }) : interpolate(t, [8.2, 9.8], [1180, -700], clamp);
  const dumpX = (t: number) => t < 5.6 ? null : t < 8.3 ? 1250 : null;
  return <AbsoluteFill style={{ background: "#4fa3e0" }}>
    <Cam keys={[{ t: 2.8, x: 1100, y: 640, z: 1.15 }, { t: 9.9, x: 1080, y: 660, z: 1.22 }]}>
      <ConstructionSet truckX={(t) => t < 6.3 || t >= 8.2 ? truckX(t) : null} truckBin={(t) => t < 5.6 || t >= 8.2} dumpX={dumpX} fill={7.2} />
    </Cam>
    <Caption x={960} y={70} t={3.0} t2={5.3} text="the dumpster does the work" size={64} />
    <Caption x={960} y={70} t={5.4} t2={9.6} text={0 ? "" : "drop it · they fill it · haul it away"} size={60} color={S.accent.green} />
  </AbsoluteFill>; };
export const G3: React.FC = () => <Stage c1="#103a22" c2="#020804"><svg width={1920} height={1080} style={svgAbs}>
  <PriceTag x={760} y={560} t={9.8} main="~$385" sub="national avg rental" subT={10.5} w={700} size={120} ringT={11.7} c="#2b8a3e" />
  <PopIn x={1500} y={600} t={13.6} sc={1.1}><Dumpster /><text y={140} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={52} fill="#ffc23d">commercial: higher ↑</text></PopIn>
</svg></Stage>;
const SITES = [26, 31, 41, 46];
export const G4a: React.FC = () => { const { s } = useSec(); const turns = Math.min(4, Math.floor(interpolate(s, [16.8, 19.0], [0, 4], clamp)));
  const k = Math.min(3, Math.floor((s - 16.6) / 0.55)); const [x0, y0] = housePos(SITES[Math.max(0, k)]);
  return <AbsoluteFill><TownMap dim={0.6} state={(i) => ({ gold: SITES.indexOf(i) >= 0 && SITES.indexOf(i) < turns ? 1 : 0 })}>
    {s > 16.6 && <g transform={`translate(${x0},${y0 - 80}) scale(0.45)`}><Dumpster /></g>}
  </TownMap>
    <Big y={50} t={17.0} t2={20.6} size={110} color="#fff" stroke="#000">×3–4 / month</Big>
    <Caption x={960} y={200} t={18.9} t2={26.2} text="at a $450 ticket…" size={56} color={S.accent.gold} />
    {s >= 21.0 && <div style={{ position: "absolute", left: 0, right: 0, top: 820, textAlign: "center" }}><span style={{ padding: "16px 34px", borderRadius: 18, background: "rgba(6,20,10,0.92)", fontFamily: S.bold, fontWeight: 900, fontSize: 64, color: S.accent.green }}>$1,350–1,800 per dumpster / month</span></div>}
  </AbsoluteFill>; };
export const G4b: React.FC = () => { const { s } = useSec();
  return <Stage c1="#103a22" c2="#020804"><svg width={1920} height={1080} style={svgAbs}>
    {Array.from({ length: 7 }, (_, i) => <PopIn key={i} x={300 + i * 220} y={620} t={26.7 + i * 0.12} sc={0.8}><Dumpster /></PopIn>)}
  </svg><Caption x={960} y={120} t={26.3} text="6–8 dumpsters, kept BUSY" size={68} /><Big y={820} t={30.1} size={110} color={S.accent.green} stroke="#062a0a">≈ ${money(s, 30.1, 30.9, 0, 10000)} / month</Big></Stage>; };
const Card: React.FC<{ x: number; t: number; label: string; c: string; children: React.ReactNode }> = ({ x, t, label, c, children }) => <PopIn x={x} y={560} t={t} rot={-10}>
  <rect x={-250} y={-250} width={500} height={500} rx={28} fill="#14161f" stroke={c} strokeWidth={6} style={{ filter: `drop-shadow(0 0 18px ${c})` }} /><g transform="translate(0,-40)">{children}</g>
  <text y={190} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={54} fill="#fff">{label}</text></PopIn>;
export const G5: React.FC = () => <Stage c1="#1c2340" c2="#04060c"><svg width={1920} height={1080} style={svgAbs}>
  <Card x={400} t={33.0} label="roofers" c="#e8533a"><Roof /></Card>
  <Card x={960} t={33.6} label="remodelers" c="#ffc23d"><Hammer /></Card>
  <Card x={1520} t={34.4} label="contractors" c="#47d7ff"><HardHat /></Card>
</svg><Caption x={960} y={60} t={31.9} text="YOUR BEST CUSTOMERS" size={70} color={S.accent.gold} /><Caption x={960} y={900} t={36.0} text="a dumpster on EVERY job · they hate waiting" size={54} /></Stage>;
const Slot: React.FC<{ x: number; t: number; h: number; m?: number; label: string; children: React.ReactNode }> = ({ x, t, h, m = 0, label, children }) => <PopIn x={x} y={480} t={t}>
  <rect x={-230} y={-230} width={460} height={460} rx={26} fill="#14161f" stroke="#2e9e5f" strokeWidth={5} /><g transform="translate(0,10)">{children}</g>
  <g transform="translate(-170,-170) scale(0.32)"><ClockIcon h={h} m={m} /></g><text y={200} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={46} fill="#fff">{label}</text></PopIn>;
export const G6: React.FC = () => { const { s } = useSec(); const tx = interpolate(s, [46.5, 48.8], [-500, 2400], clamp);
  return <Stage c1="#103a22" c2="#020804"><svg width={1920} height={1080} style={svgAbs}>
    <Slot x={400} t={40.9} h={6} m={45} label="drop 2 empties"><g transform="scale(0.7)"><Dumpster /></g></Slot>
    <Slot x={960} t={43.0} h={12} label="swap a full one"><g transform="scale(0.7)"><Dumpster /></g><path d="M-80,-90 Q0,-150 80,-90" stroke="#ffc23d" strokeWidth={8} fill="none" /></Slot>
    <Slot x={1520} t={44.6} h={3} label="pick up 2 more"><g transform="scale(0.7)"><Dumpster /></g></Slot>
    {s > 46.4 && <g transform={`translate(${tx},900) scale(0.9)`}><RollOff /></g>}
  </svg><Caption x={960} y={50} t={39.8} t2={46.4} text="DANNY'S DAY" size={68} color={S.accent.green} /><Caption x={960} y={50} t={46.7} text="the truck never stops moving" size={62} color={S.accent.gold} /></Stage>; };
export const G7: React.FC = () => <ProTip t={48.7} lines={[{ t: 49.7, text: "one friendly roofing company" }, { t: 51.3, text: "= dozens of rentals a year", c: S.accent.green }, { t: 53.5, text: "treat them like GOLD", c: S.accent.gold }, { t: 55.0, text: "and show up early" }]}>
  <PopIn x={1660} y={420} t={50.4} sc={0.8}><Roof /></PopIn><PopIn x={1660} y={720} t={51.7} sc={0.6}><Dumpster /></PopIn></ProTip>;
export const G8a: React.FC = () => <Stage c1="#3a1414" c2="#0a0303"><svg width={1920} height={1080} style={svgAbs}>
  <PopIn x={600} y={620} t={57.8} sc={1.4}><RollOff /></PopIn><PopIn x={1480} y={620} t={60.4} sc={1.3}><DumpSign /></PopIn>
</svg><Caption x={960} y={80} t={56.6} text="the catch: a roll-off truck…" size={62} color="#ff8a7a" /><Caption x={1480} y={820} t={60.4} text="+ a landfill fee every load" size={50} color="#ffb3a8" /></Stage>;
export const G8b: React.FC = () => { const { s } = useSec(); const fz = s >= 63.3 && s < 64.2; const go = prog(s, 66.6, 0.6, Easing.in(Easing.cubic));
  return <Stage c1="#2a2620" c2="#0a0806">
    <svg width={1920} height={1080} style={svgAbs}>
      <rect x={0} y={700} width={1920} height={380} fill="#8a8072" /><g opacity={0.8}>{Array.from({ length: 24 }, (_, i) => <path key={i} d={`M${i * 80},500 l80,200 M${80 + i * 80},500 l-80,200`} stroke="#6a7078" strokeWidth={3} />)}</g><rect x={0} y={500} width={1920} height={200} fill="none" stroke="#5b636b" strokeWidth={6} />
      <g transform={`translate(${960 + go * 1500},760) scale(1.8)`}><Dumpster />{s < 66.5 && <g stroke="#ddd" strokeWidth={2} opacity={0.6} fill="none"><path d="M-110,-50 Q-80,-20 -60,-50 Q-40,-20 -20,-50" /><path d="M60,-50 l30,30 M90,-50 l-30,30" /></g>}</g>
      {s >= 63.3 && s < 66.4 && <RingBox x={960 - 170} y={760 - 100} w={340} h={260} t={63.35} pad={10} sw={7} />}
    </svg>
    <FreezeLook t={63.3} t2={64.2} />
    <Caption x={960} y={80} t={61.9} t2={66.4} text="the real enemy: the IDLE dumpster" size={64} color="#ff8a7a" />
    <Caption x={1500} y={420} t={63.5} t2={66.4} text="EMPTY = $0" size={66} color="#ff5a4a" />
    <Caption x={960} y={80} t={66.5} text="keep them OUT on jobs" size={70} color={S.accent.green} />
  </Stage>; };
export const G9: React.FC = () => <Scorecard n={7} t0={69.6} rows={[{ t: 70.9, noteT: 71.8, fill: 4, note: "expensive" }, { t: 72.9, noteT: 74.1, fill: 2, note: "low" }, { t: 76.5, noteT: 77.8, fill: 2, note: "small, busy fleet" }]}
  expr={[{ t: 0, e: "focused" }, { t: 74.1, e: "happy" }, { t: 77.8, e: "smirk" }]} />;

// ================= #8 =================
export const H1: React.FC = () => <NumberCard n={8} title="PORTABLE TOILET RENTAL" t={80.8} c="#2f8fd6" bg={["#0f2a44", "#02060c"]} icon={<PortaPotty />} />;
export const H2: React.FC = () => <AbsoluteFill style={{ background: "#4fa3e0" }}>
  <Cam keys={[{ t: 83.4, x: 1000, y: 600, z: 1.5 }, { t: 86.4, x: 1010, y: 610, z: 1.55 }, { t: 87.0, x: 1000, y: 560, z: 1.05 }, { t: 91.7, x: 1000, y: 560, z: 1.1 }]}>
    <ConstructionSet potty={{ x: 1100, door: 84.4, doorClose: 85.4 }} danny={{ pose: [{ t: 0, p: "idle" }, { t: 84.4, p: "point" }, { t: 84.9, p: "recoil", stiff: 260 }, { t: 85.9, p: "shrug" }], expr: [{ t: 0, e: "neutral" }, { t: 84.6, e: "shock" }, { t: 86.0, e: "worried" }] }}>
      {(() => { const { s } = useSec(); return s > 84.6 && s < 86.4 ? Array.from({ length: 5 }, (_, i) => { const ph = (s * 0.9 + i / 5) % 1; return <path key={i} d={`M${1040 + i * 30},${640 - ph * 220} q-20,-26 0,-52 q20,-26 0,-52`} stroke="#9bd35a" strokeWidth={12} fill="none" opacity={(1 - ph) * 0.8} />; }) : null; })()}
    </ConstructionSet>
  </Cam>
  <Caption x={960} y={70} t={83.7} t2={86.3} text="nobody DREAMS of renting porta-potties" size={58} />
  <Caption x={960} y={70} t={86.5} text="but every site & every event needs them" size={58} color={S.accent.cyan} />
  <Caption x={1100} y={350} t={89.2} text="somebody OWNS these" size={52} color={S.accent.gold} />
</AbsoluteFill>;
export const H3: React.FC = () => { const { s } = useSec(); const n = Math.floor(interpolate(s, [96.3, 97.6], [0, 350], clamp));
  return <Stage c1="#0f2a44" c2="#02060c">
    <Big y={120} t={93.2} size={170} color={S.accent.cyan} stroke="#04182a">$3.3 BILLION</Big>
    <Caption x={960} y={330} t={94.6} text="US industry (IBISWorld, 2025)" size={46} color="#9fc6e0" />
    <svg width={1920} height={1080} style={svgAbs}>{Array.from({ length: n }, (_, i) => <rect key={i} x={260 + (i % 50) * 28} y={480 + Math.floor(i / 50) * 40} width={18} height={28} rx={3} fill="#2f8fd6" stroke="#04182a" strokeWidth={2} />)}</svg>
    <Caption x={960} y={800} t={96.6} text="split among ~3,500 companies" size={60} />
  </Stage>; };
export const H4: React.FC = () => { const { s } = useSec(); const n = Math.floor(interpolate(s, [107.6, 109.6], [0, 100], clamp));
  return <Stage c1="#0f2a44" c2="#02060c"><svg width={1920} height={1080} style={svgAbs}>
    <PriceTag x={560} y={420} t={99.0} main="$100–300" sub="construction / month" subT={99.6} w={680} size={104} ringT={101.0} c="#1c7ed6" />
    <PriceTag x={1380} y={420} t={103.2} main="$150–600" sub="per unit, per event" subT={103.8} w={680} size={104} c="#9b37c9" />
    {Array.from({ length: n }, (_, i) => <rect key={i} x={360 + (i % 50) * 24} y={760 + Math.floor(i / 50) * 44} width={16} height={34} rx={3} fill="#2f8fd6" stroke="#04182a" strokeWidth={2} />)}
  </svg><Caption x={960} y={880} t={107.0} text="50–100 units on contracts → ≈ $10K/month" size={56} color={S.accent.green} /></Stage>; };
export const H5: React.FC = () => { const { s } = useSec(); const p = prog(s, 113.2, 1.2, Easing.inOut(Easing.quad));
  const pts = Array.from({ length: 49 }, (_, i) => { const x = 160 + i * 33; const spike = [14, 26, 38].some((k) => Math.abs(i - k) < 2) && s > 115.3 ? 220 : 0; return [x, 760 - 160 - spike * (1 - Math.abs(i - [14, 26, 38].reduce((a, b) => Math.abs(b - i) < Math.abs(a - i) ? b : a)) / 2)]; });
  const vis = Math.floor(p * pts.length);
  return <Stage c1="#0f2a44" c2="#02060c"><svg width={1920} height={1080} style={svgAbs}>
    <line x1={160} y1={760} x2={1760} y2={760} stroke="#5a6a80" strokeWidth={4} />
    <rect x={160} y={600} width={(1760 - 160) * p} height={160} fill="rgba(47,143,214,0.35)" />
    {vis > 1 && <polyline points={pts.slice(0, vis).map((q) => q.join(",")).join(" ")} fill="none" stroke={S.accent.cyan} strokeWidth={8} strokeLinejoin="round" style={{ filter: "drop-shadow(0 0 8px #47d7ff)" }} />}
    {s > 115.3 && [["weddings", 14], ["festivals", 26], ["sports", 38]].map(([lab, k], i) => <text key={i} x={160 + (k as number) * 33} y={340} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={44} fill={S.accent.gold} opacity={prog(s, 115.3 + i * 0.6, 0.3)}>{lab as string}</text>)}
    <PopIn x={1560} y={300} t={118.9} sc={0.75}><LuxTrailer /></PopIn>
  </svg><Caption x={960} y={830} t={113.1} text="construction = the steady base" size={56} color={S.accent.cyan} /><Caption x={960} y={60} t={117.6} text="events = the bonus · fancier trailers, bigger tickets" size={54} color={S.accent.gold} /></Stage>; };
const STEPS: [number, string][] = [[125.2, "pump"], [125.5, "wipe"], [126.0, "restock"], [126.7, "lock"], [127.5, "next!"]];
export const H6: React.FC = () => { const { s } = useSec(); const sites = [5, 9, 29, 34, 50, 56];
  return <AbsoluteFill><TownMap dim={0.65} state={(i) => ({ gold: sites.includes(i) ? 1 : 0 })} route={{ idx: sites, t: 122.6, d: 6.0, c: "#2f8fd6" }} van>
    {sites.map((i, k) => { const [x, y] = housePos(i); return <g key={i}>{[0, 1, 2, 3, 4].map((j) => <g key={j} transform={`translate(${x - 44 + j * 22},${y - 10}) scale(0.16)`} opacity={prog(s, 122.6 + k * 0.08, 0.3)}><PortaPotty /></g>)}</g>; })}
  </TownMap>
    <Caption x={70} y={60} t={121.5} text="ROUTE DAY: 30 units · 6 sites" size={60} align="left" color={S.accent.cyan} />
    <div style={{ position: "absolute", right: 60, top: 300, display: "flex", flexDirection: "column", gap: 14 }}>{STEPS.map(([t, txt], i) => <div key={i} style={{ padding: "10px 26px", borderRadius: 14, background: s >= t ? "rgba(10,30,50,0.95)" : "rgba(10,30,50,0.4)", fontFamily: S.hand, fontWeight: 700, fontSize: 48, color: s >= t ? "#fff" : "#5a6a80" }}>{s >= t ? "✓" : "○"} {txt}</div>)}</div>
    <Caption x={960} y={980} t={128.6} text="over and over" size={56} color={S.accent.gold} />
  </AbsoluteFill>; };
export const H7: React.FC = () => <ProTip t={130.4} lines={[{ t: 131.4, text: "rent hand-wash stations" }, { t: 132.7, text: "+ temporary fencing" }, { t: 133.7, text: "to the SAME builders", c: S.accent.gold }, { t: 134.9, text: "✓ they already trust you", c: S.accent.green }, { t: 136.2, text: "✓ the truck's already there", c: S.accent.green }]}>
  <PopIn x={1660} y={420} t={131.6} sc={1.0}><HandWash /></PopIn><PopIn x={1660} y={760} t={133.2} sc={0.7}><Fence /></PopIn></ProTip>;
export const H8a: React.FC = () => { const { s } = useSec();
  return <Stage c1="#0f2a44" c2="#02060c"><svg width={1920} height={1080} style={svgAbs}>
    <PopIn x={560} y={600} t={138.2} sc={1.5}><SepticTruck /></PopIn><PopIn x={1280} y={560} t={138.4} sc={1.6}><PortaPotty /></PopIn>
    <path d="M700,560 Q1000,420 1200,560" stroke="#2a2d33" strokeWidth={20} fill="none" opacity={prog(s, 139.4, 0.3)} />
  </svg><Caption x={960} y={80} t={138.1} text="the real work: servicing" size={62} /><Caption x={960} y={900} t={139.5} text="pump · clean · restock · EVERY week" size={58} color={S.accent.cyan} /></Stage>; };
export const H8b: React.FC = () => { const { s } = useSec(); const k = 0.5 + 0.5 * Math.sin(s * 3.2);
  return <Stage c1="#2a1a3a" c2="#06030a"><svg width={1920} height={1080} style={svgAbs}>
    <g opacity={prog(s, 144.5, 0.3) * (1 - prog(s, 150.8, 0.3))}><rect x={360} y={460} width={1200} height={30} rx={15} fill="rgba(255,255,255,0.1)" stroke="#fff" strokeWidth={3} />
      <rect x={360 + 1200 * 0.2} y={460} width={1200 * 0.5} height={30} rx={15} fill="#9b6bff" opacity={0.6} />
      <circle cx={360 + 1200 * (0.2 + 0.5 * k)} cy={475} r={30} fill="#fff" stroke="#17110d" strokeWidth={5} />
      <text x={360 + 240} y={560} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={56} fill="#e0b3ff">20%</text><text x={360 + 840} y={560} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={56} fill="#e0b3ff">70%</text></g>
  </svg><Caption x={960} y={140} t={143.0} t2={150.8} text="profit margins? sources disagree WILDLY" size={60} color="#e0b3ff" />
    <Big y={380} t={151.4} size={84} color={S.accent.green} stroke="#062a0a">construction never stops</Big><Big y={490} t={152.7} size={84} color={S.accent.green} stroke="#062a0a">needing a toilet</Big></Stage>; };
export const H9: React.FC = () => <Scorecard n={8} t0={154.3} rows={[{ t: 155.7, noteT: 156.6, fill: 3, note: "units + a truck" }, { t: 158.5, noteT: 159.7, fill: 5, note: "OFF THE CHARTS" }, { t: 160.9, noteT: 162.4, fill: 3, note: "once builders trust you" }]}
  expr={[{ t: 0, e: "happy" }, { t: 158.5, e: "shock" }, { t: 162.4, e: "smirk" }]} />;
