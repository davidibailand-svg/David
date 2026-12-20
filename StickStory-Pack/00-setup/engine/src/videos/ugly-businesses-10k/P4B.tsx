// Part 4 · #9 SEPTIC PUMPING (165.2-249.9).
import React from "react";
import { AbsoluteFill, Easing, interpolate, random } from "remotion";
import { measureText } from "@remotion/layout-utils";
import { clamp, FreezeLook, prog, S, useSec } from "../../styles/stickstory/core";
import { RingBox } from "../../styles/stickstory/fx2";
import { SepticTruck } from "./Icons";
import { CalendarIcon, ForSale, HouseIcon, Storefront } from "./Icons2";
import { Big, Caption, money, NumberCard, PopIn, PriceTag, ProTip, Scorecard, Stage, svgAbs } from "./Kit2";
import { Notebook } from "./Kit3";
import { Clipboard, Postcard, Wrench } from "./Kit4";

export const I1: React.FC = () => <NumberCard n={9} title="SEPTIC PUMPING" t={165.3} c="#c08a3e" bg={["#2e2010", "#080502"]} icon={<SepticTruck />} />;
/** ground cutaway: house + pipe + buried tank */
const Cutaway: React.FC<{ fill: number; backup?: number; pump?: number }> = ({ fill, backup = 0, pump = 0 }) => <g>
  <rect x={0} y={0} width={1920} height={560} fill="#9fd3f5" /><rect x={0} y={520} width={1920} height={60} fill="#5aa548" stroke="#17110d" strokeWidth={4} />
  <rect x={0} y={580} width={1920} height={500} fill="#8a6440" /><rect x={0} y={580} width={1920} height={500} fill="url(#soilp)" opacity={0.4} />
  <defs><pattern id="soilp" width="60" height="60" patternUnits="userSpaceOnUse"><circle cx="15" cy="20" r="4" fill="#5b3f24" /><circle cx="45" cy="45" r="3" fill="#5b3f24" /></pattern></defs>
  <g transform="translate(560,390) scale(1.5)"><HouseIcon /></g>
  <path d="M640,560 L640,700 L1060,700" stroke="#9aa3ad" strokeWidth={30} fill="none" /><path d="M640,560 L640,700 L1060,700" stroke="#17110d" strokeWidth={38} fill="none" opacity={0.25} />
  <rect x={1060} y={640} width={420} height={260} rx={40} fill="#6a727a" stroke="#17110d" strokeWidth={8} /><rect x={1072} y={652} width={396} height={236} rx={32} fill="#3a2f22" />
  <rect x={1072} y={888 - 236 * fill * (1 - pump)} width={396} height={236 * fill * (1 - pump)} rx={20} fill="#7a5a2a" opacity={0.95} />
  <rect x={1240} y={560} width={60} height={86} fill="#6a727a" stroke="#17110d" strokeWidth={6} /><text x={1270} y={960} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={50} fill="#fff">septic tank</text>
  {backup > 0 && <ellipse cx={560} cy={540} rx={200 * backup} ry={24 * backup} fill="#7a5a2a" stroke="#17110d" strokeWidth={4} />}
</g>;
export const I2: React.FC = () => { const { s } = useSec(); const f = prog(s, 171.1, 2.4);
  return <Stage c1="#2e2010" c2="#080502"><svg width={1920} height={1080} style={svgAbs}>
    <g opacity={prog(s, 167.9, 0.3)}><Cutaway fill={f} /></g>
    <PopIn x={1700} y={250} t={174.2} sc={0.9}><CalendarIcon label="EVERY FEW YRS" /></PopIn>
  </svg><Caption x={960} y={50} t={167.9} t2={170.6} text="millions of homes: NO city sewer" size={62} color="#3a2410" /><Caption x={960} y={50} t={170.8} text="a tank buried in the yard" size={62} color="#3a2410" /></Stage>; };
const DAYS = ["MON", "TUE", "WED", "THU", "FRI"];
export const I3: React.FC = () => { const { s } = useSec();
  return <Stage c1="#2e2010" c2="#080502"><svg width={1920} height={1080} style={svgAbs}>
    <PriceTag x={960} y={360} t={175.9} main="$350–600" sub="per residential pump-out" subT={176.9} w={860} size={116} ringT={178.6} c="#8a5a2b" />
    {DAYS.map((d, i) => { const on = prog(s, 185.2 + i * 0.25, 0.2, Easing.out(Easing.back(2))); return <g key={d} transform={`translate(${500 + i * 230},800)`} opacity={prog(s, 184.8, 0.3)}><rect x={-90} y={-90} width={180} height={180} rx={18} fill="#14161f" stroke={on > 0 ? S.accent.green : "#3a3f50"} strokeWidth={6} /><text y={-40} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={34} fill="#9fb3c8">{d}</text><g transform={`translate(0,30) scale(${on})`}><path d="M-34,0 L-10,26 L36,-24" stroke={S.accent.green} strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g></g>; })}
  </svg><Caption x={1500} y={560} t={182.9} t2={184.6} text="avg ≈ $424" size={60} color={S.accent.gold} /><Caption x={960} y={960} t={187.3} text="1 a day, 5 days a week → ≈ $10K/month" size={56} color={S.accent.green} /></Stage>; };
export const I4: React.FC = () => <Stage c1="#3a1414" c2="#0a0303"><svg width={1920} height={1080} style={svgAbs}>
  <PopIn x={960} y={760} t={189.8} sc={2.2}><SepticTruck /></PopIn>
  <PriceTag x={520} y={360} t={192.6} main="$50–80K" sub="used truck" subT={193.2} w={660} size={96} c="#c92a2a" />
  <PriceTag x={1400} y={360} t={195.3} main="$120–160K" sub="new truck" subT={196.0} w={700} size={90} c="#c92a2a" />
</svg><Caption x={960} y={40} t={189.7} t2={192.4} text="the catch: the truck" size={62} color="#ff8a7a" /></Stage>;
const PIE = { cx: 960, cy: 600, r: 300 };
export const I5: React.FC = () => { const { s } = useSec(); const sl = prog(s, 206.4, 0.4); const fz = s >= 206.5 && s < 207.4; const a = 0.1 * Math.PI * 2;
  const x1 = PIE.cx + Math.sin(0) * PIE.r, y1 = PIE.cy - Math.cos(0) * PIE.r, x2 = PIE.cx + Math.sin(a) * PIE.r, y2 = PIE.cy - Math.cos(a) * PIE.r;
  return <Stage c1="#2e2010" c2="#080502"><svg width={1920} height={1080} style={svgAbs}>
    <g opacity={prog(s, 202.3, 0.4)}><circle cx={PIE.cx} cy={PIE.cy} r={PIE.r} fill="#5aa548" stroke="#17110d" strokeWidth={8} />
      <path d={`M${PIE.cx},${PIE.cy} L${x1},${y1} A${PIE.r},${PIE.r} 0 0,1 ${x2},${y2}Z`} fill={S.accent.gold} stroke="#17110d" strokeWidth={6} transform={`translate(${sl * 40},${-sl * 40})`} opacity={sl} />
      <text x={PIE.cx - 40} y={PIE.cy + 60} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={60} fill="#0b2a0b">costs</text></g>
    {s >= 206.6 && s < 207.7 && <RingBox x={PIE.cx + 36} y={PIE.cy - PIE.r - 44} w={186} h={310} t={206.65} pad={4} sw={7} />}
  </svg><FreezeLook t={206.5} t2={207.4} />
    <Caption x={960} y={50} t={199.3} t2={202.2} text="here's the SOBER number" size={64} />
    <Big y={50} t={203.1} size={96} color="#fff" stroke="#000">avg gross ≈ $150K / year</Big>
    <Caption x={1250} y={380} t={206.4} text="~10% net = THE REAL PROFIT" size={44} color={S.accent.gold} align="left" /></Stage>; };
export const I6: React.FC = () => <Stage c1="#1c2340" c2="#04060c"><svg width={1920} height={1080} style={svgAbs}>
  <PopIn x={400} y={540} t={210.3} sc={1.1}><g><Clipboard /><g transform="translate(110,60) scale(0.45)"><ForSale text="SOLD" /></g></g></PopIn>
  <PopIn x={960} y={540} t={212.1} sc={1.0}><Wrench /></PopIn>
  <PopIn x={1520} y={540} t={213.0} sc={1.1}><Storefront /></PopIn>
</svg><Caption x={960} y={60} t={207.8} text="smarter operators add services" size={64} color={S.accent.gold} />
  <Caption x={400} y={790} t={210.3} text="inspections at sale" size={48} /><Caption x={960} y={790} t={212.1} text="repairs" size={48} /><Caption x={1520} y={790} t={213.0} text="commercial accounts" size={48} />
  <Caption x={1520} y={870} t={214.3} text="pay more per visit" size={44} color={S.accent.green} /></Stage>;
const FARMS = [[300, 300], [820, 720], [1340, 260], [1660, 760]];
export const I7: React.FC = () => { const { s } = useSec(); const p = prog(s, 217.2, 4.5, Easing.inOut(Easing.quad)); const fill = interpolate(s, [218.0, 222.6], [0.1, 0.92], clamp);
  const path = "M300,300 C500,520 600,720 820,720 S1200,260 1340,260 S1600,620 1660,760";
  return <AbsoluteFill style={{ background: "#7bb35a" }}><svg width={1920} height={1080} style={svgAbs}>
    {Array.from({ length: 10 }, (_, i) => <rect key={i} x={(i % 5) * 400 - 40} y={Math.floor(i / 5) * 540 + 20} width={360} height={480} rx={10} fill={i % 3 ? "#8cc46a" : "#c9b46a"} opacity={0.7} />)}
    <path d={path} stroke="#c9b48a" strokeWidth={46} fill="none" strokeLinecap="round" /><path d={path} stroke="#e9dcb8" strokeWidth={6} fill="none" strokeDasharray="24 20" />
    <path d={path} stroke={S.accent.gold} strokeWidth={14} fill="none" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} strokeLinecap="round" style={{ filter: "drop-shadow(0 0 8px #ffc23d)" }} />
    {FARMS.map(([x, y], i) => <g key={i} transform={`translate(${x},${y - 80}) scale(0.5)`}><HouseIcon /></g>)}
    <g transform="translate(1680,160)"><rect x={-40} y={-110} width={80} height={220} rx={16} fill="#14161f" stroke="#fff" strokeWidth={5} /><rect x={-30} y={100 - 200 * fill} width={60} height={200 * fill} rx={8} fill="#a0613a" /><text y={150} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={36} fill="#fff">tank</text></g>
  </svg><Caption x={70} y={950} t={216.0} text="A DAY: 3–4 houses · long country roads" size={56} align="left" color="#17110d" />
    <Caption x={1380} y={430} t={221.6} text="fills faster than you'd think" size={44} color="#3a1a00" /></AbsoluteFill>; };
export const I8: React.FC = () => <ProTip t={223.7} lines={[{ t: 224.6, text: "keep a list of every tank you pump" }, { t: 226.6, text: "most homeowners forget…", c: "#ff8a7a" }, { t: 228.1, text: "a reminder a few years later" }, { t: 229.9, text: "✓ brings the job right back", c: S.accent.green }]}>
  <PopIn x={1660} y={420} t={224.9} sc={0.8}><Notebook /></PopIn><PopIn x={1660} y={760} t={228.4} sc={0.7}><Postcard /></PopIn></ProTip>;
export const I9: React.FC = () => { const { s } = useSec(); const b = prog(s, 234.7, 0.6, Easing.out(Easing.back(1.5)));
  return <Stage c1="#2e2010" c2="#080502"><svg width={1920} height={1080} style={svgAbs}>
    <Cutaway fill={1} backup={b} />
    {s >= 234.7 && <text x={560} y={300} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={90} fill="#e03131" stroke="#000" strokeWidth={6} paintOrder="stroke" transform={`rotate(-6 560 300) scale(${b})`} style={{ transformOrigin: "560px 300px" }}>BACKUP!</text>}
  </svg><Caption x={960} y={50} t={232.0} t2={236.1} text="and the demand is PERMANENT" size={64} color="#3a2410" />
    <Caption x={1300} y={420} t={236.3} text="nobody shops for the cheapest price" size={52} color="#3a2410" /></Stage>; };
export const I10: React.FC = () => { const { s } = useSec(); const end = interpolate(s, [249.4, 249.9], [0, 1], clamp);
  return <AbsoluteFill><Scorecard n={9} t0={239.2} rows={[{ t: 240.4, noteT: 241.3, fill: 5, note: "very expensive" }, { t: 242.5, noteT: 243.5, fill: 5, note: "MAXIMUM" }, { t: 244.3, noteT: 245.5, fill: 2, note: "quite reachable" }]}
    expr={[{ t: 0, e: "focused" }, { t: 242.5, e: "shock" }, { t: 246.5, e: "worried" }]} />
    <Caption x={960} y={960} t={246.5} text="keeping a big slice of it: the HARD part" size={54} color="#ff8a7a" />
    <AbsoluteFill style={{ background: "#000", opacity: end }} /></AbsoluteFill>; };
