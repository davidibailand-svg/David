// Part 6 · THE HONEST MATH + OUTRO (0-111) + on-screen disclaimer (111-115.5). Times = words_p6.json.
import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, staticFile } from "remotion";
import { measureText } from "@remotion/layout-utils";
import { Cam, clamp, Finish, FreezeLook, prog, S, Shot, tr, useSec } from "../../styles/stickstory/core";
import { HandText, Particles, Sparkle } from "../../styles/stickstory/fx";
import { RingBox } from "../../styles/stickstory/fx2";
import { Biohazard, Bug, Cash, Dumpster, FuelCan, Grease, Junk, Poop, PortaPotty, PressureWash, SepticTruck, Striping, TaxDoc, TrashBin, Truck, Washer } from "./Icons";
import { CarSmall, Person, VanSmall } from "./Icons2";
import { Big, Caption, Character, DANNY_WORK, money, PopIn, Stage, Street, svgAbs, useExpr2, usePose2 } from "./Kit2";
import { Shield } from "./Kit5";

const Board: React.FC<{ children?: React.ReactNode }> = ({ children }) => <svg width={1920} height={1080} style={svgAbs}>
  <rect x={150} y={110} width={1100} height={760} rx={18} fill="#f8f9fa" stroke="#9aa3ad" strokeWidth={16} /><rect x={150} y={870} width={1100} height={24} fill="#9aa3ad" />{children}</svg>;
const Presenter: React.FC<{ pose: { t: number; p: string; stiff?: number }[]; expr: { t: number; e: "happy" | "focused" | "smirk" | "laugh" | "worried" | "shock" | "neutral" | "sad" }[] }> = ({ pose, expr }) => { const dp = usePose2(pose); const de = useExpr2(expr);
  return <svg width={1920} height={1080} style={svgAbs}><Character id="m" x={1560} y={840} R={130} L={DANNY_WORK} pose={dp.pose} impact={dp.impact} expr={de} /></svg>; };
const ink: React.CSSProperties = { position: "absolute", fontFamily: S.hand, fontWeight: 700, color: "#1c2340" };

export const M1: React.FC = () => { const { s } = useSec(); const m = measureText({ text: tr("REVENUE"), fontFamily: "Kalam", fontWeight: "700", fontSize: 150 });
  return <Stage c1="#2a3a4a" c2="#06090c"><Board>{s >= 7.4 && <RingBox x={700 - m.width / 2 - 4} y={560} w={m.width + 8} h={140} t={7.6} pad={10} sw={8} color="#e03131" />}</Board>
    <div style={{ ...ink, left: 200, top: 150, width: 1000, fontSize: 56, opacity: prog(s, 0.2, 0.3) }}>Can they really bring in $10,000 a month?</div>
    {s >= 4.4 && <div style={{ ...ink, left: 200, top: 300, fontSize: 150, color: "#2b8a3e", transform: `scale(${prog(s, 4.4, 0.25, Easing.out(Easing.back(2)))})`, transformOrigin: "0 50%" }}>YES.</div>}
    {s >= 5.4 && <div style={{ ...ink, left: 0, width: 1400, textAlign: "center", top: 470, fontSize: 52, color: "#5b636b", opacity: prog(s, 5.4, 0.3) }}>but remember the word…</div>}
    {s >= 7.5 && <div style={{ ...ink, left: 0, width: 1400, textAlign: "center", top: 570, fontSize: 150, lineHeight: 1, color: "#e03131", opacity: prog(s, 7.5, 0.2) }}>REVENUE</div>}
    <Presenter pose={[{ t: 0, p: "idle" }, { t: 4.4, p: "presentL", stiff: 200 }, { t: 7.5, p: "point" }]} expr={[{ t: 0, e: "focused" }, { t: 4.4, e: "happy" }, { t: 7.5, e: "smirk" }]} />
  </Stage>; };
const SPOTS = [[420, 300], [1500, 300], [300, 560], [1620, 560], [420, 820], [1500, 820]];
const BITES: [React.FC, number, string][] = [[Truck, 10.8, "truck"], [FuelCan, 11.7, "fuel"], [TaxDoc, 12.6, "dump fees"], [Shield, 13.6, "insurance"], [() => <Person c="#ff922b" />, 15.0, "helper"], [TaxDoc, 15.9, "taxes"]];
export const M2: React.FC = () => { const { s } = useSec(); const gone = BITES.filter(([, t]) => s >= t).length; const n = 14 - gone * 2; const wob = s > 17.9 ? (s < 18.8 ? 1 : interpolate(s, [18.8, 19.6], [1, 0.3], clamp)) : 1;
  return <Stage c1="#14301c" c2="#020803"><svg width={1920} height={1080} style={svgAbs}>
    <ellipse cx={960} cy={900} rx={300} ry={40} fill="#76ff3a" opacity={0.15} />
    {Array.from({ length: Math.max(1, Math.round(n * wob)) }, (_, i) => <g key={i} transform={`translate(960,${880 - i * 36}) scale(2.6)`}><Cash /></g>)}
    {BITES.map(([I, t, lab], i) => { const u = prog(s, t, 0.9, Easing.out(Easing.cubic)); const side = i % 2 ? 1 : -1; if (s < t) return null;
      return <g key={i}><g transform={`translate(${960 + (SPOTS[i][0] - 960) * u},${560 + (SPOTS[i][1] - 560) * u}) scale(0.62)`}><I /><text y={150} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={56} fill="#ff8a7a">{lab}</text></g>
        {u < 1 && <g transform={`translate(${960 + side * u * 300},${700 - u * 300}) rotate(${u * 200}) scale(2.2)`} opacity={1 - u}><Cash /></g>}</g>; })}
  </svg><Big y={50} t={8.8} t2={16.7} size={110} color={S.accent.green} stroke="#062a0a">$10,000</Big>
    <Caption x={960} y={60} t={16.9} t2={18.6} text="what's left could be a lot…" size={60} color={S.accent.green} /><Caption x={960} y={60} t={18.7} text="…or very little" size={64} color="#ff8a7a" /></Stage>; };
export const M3: React.FC = () => { const { s } = useSec(); const C = 2 * Math.PI * 200;
  return <Stage c1="#1c2340" c2="#04060c"><svg width={1920} height={1080} style={svgAbs}>
    <g opacity={prog(s, 20.6, 0.3)}><circle cx={560} cy={520} r={200} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth={70} /><circle cx={560} cy={520} r={200} fill="none" stroke="#ff8a7a" strokeWidth={70} strokeDasharray={`${C * 0.1 * prog(s, 23.6, 0.8)} ${C}`} transform="rotate(-90 560 520)" />
      <text x={560} y={550} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={90} fill="#fff">~10%</text><text x={560} y={830} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={54} fill="#ff8a7a">septic: net profit</text></g>
    <g opacity={prog(s, 25.6, 0.3)}><circle cx={1360} cy={520} r={200} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth={70} /><circle cx={1360} cy={520} r={200} fill="none" stroke={S.accent.green} strokeWidth={70} strokeDasharray={`${C * 0.58 * prog(s, 27.8, 0.8)} ${C}`} transform="rotate(-90 1360 520)" />
      <text x={1360} y={550} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={90} fill="#fff">58%</text><text x={1360} y={830} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={54} fill={S.accent.green}>pest control: gross margin</text></g>
  </svg><Big y={930} t={29.4} size={70} color={S.accent.gold}>same $10K · very different paycheck</Big></Stage>; };
const KEYS: [number, string, string][] = [[36.5, "RECURRING", "plans, not one-off jobs"], [39.7, "DENSITY", "customers close together"], [43.5, "PRICING", "charge enough"]];
export const M4: React.FC = () => { const { s } = useSec();
  return <Stage c1="#2a2010" c2="#080502"><svg width={1920} height={1080} style={svgAbs}>
    {KEYS.map(([t, lab, sub], i) => <PopIn key={i} x={400 + i * 560} y={560} t={t} rot={-20}><g>
      <circle cx={0} cy={-80} r={90} fill="#ffc23d" stroke="#17110d" strokeWidth={8} /><circle cx={0} cy={-80} r={32} fill="#2a2010" /><rect x={-18} y={0} width={36} height={180} fill="#ffc23d" stroke="#17110d" strokeWidth={6} /><rect x={18} y={110} width={40} height={24} fill="#ffc23d" stroke="#17110d" strokeWidth={5} /><rect x={18} y={150} width={30} height={22} fill="#ffc23d" stroke="#17110d" strokeWidth={5} />
      <text y={260} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={60} fill="#ffc23d">{lab}</text><text y={320} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={44} fill="#fff">{sub}</text></g></PopIn>)}
  </svg><Caption x={960} y={60} t={33.2} text="the winners do 3 things" size={66} color={S.accent.gold} /></Stage>; };
const CEN = { size: 180, top: 230 };
export const M5: React.FC = () => { const { s } = useSec(); const m = measureText({ text: "$40,915", fontFamily: "Montserrat", fontWeight: "900", fontSize: CEN.size });
  return <Stage c1="#2a1530" c2="#06030a">
    {s >= 48.3 && <div style={{ position: "absolute", left: 0, right: 0, top: CEN.top, textAlign: "center", fontFamily: S.bold, fontWeight: 900, fontSize: CEN.size, lineHeight: 1, color: "#fff", textShadow: "0 10px 0 #000", transform: `scale(${prog(s, 48.3, 0.25, Easing.out(Easing.back(2)))})` }}>$40,915</div>}
    {s >= 48.6 && s < 52.6 && <svg width={1920} height={1080} style={svgAbs}><RingBox x={960 - m.width / 2 - 4} y={CEN.top + 20} w={m.width + 8} h={CEN.size * 0.76} t={48.7} pad={10} sw={8} /></svg>}
    <Caption x={960} y={440} t={49.1} t2={52.5} text="avg solo pressure washer / year" size={52} color="#cfd8ff" />
    {s >= 52.7 && <svg width={1920} height={1080} style={svgAbs}><g opacity={prog(s, 52.7, 0.3)}><rect x={420} y={560} width={300} height={60} rx={10} fill="#ff8a7a" /><text x={570} y={680} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={48} fill="#ff8a7a">them: $40K/yr</text>
      <rect x={1200} y={560} width={300 * Math.min(3, 1 + 2 * prog(s, 53.4, 0.8))} height={60} rx={10} fill={S.accent.green} transform="translate(-300,0)" /><text x={1350} y={680} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={48} fill={S.accent.green}>$10K/mo crowd: $120K/yr</text></g></svg>}
    <Caption x={960} y={60} t={47.0} t2={52.5} text="remember this number?" size={62} color="#e0b3ff" />
    <Caption x={960} y={780} t={55.6} text="the difference usually isn't the work…" size={56} />
    <Big y={860} t={57.3} size={110} color={S.accent.gold}>it's the SYSTEM</Big></Stage>; };
const STEPS: [number, string][] = [[60.8, "1. pick one that fits your money + stomach"], [63.7, "2. call 20 customers BEFORE you buy"], [66.5, "3. start small · used equipment"], [69.7, "4. profits back in (not a new car!)"]];
export const M6a: React.FC = () => { const { s } = useSec(); const m = measureText({ text: tr(STEPS[2][1]), fontFamily: "Kalam", fontWeight: "700", fontSize: 54 });
  return <Stage c1="#2a3a4a" c2="#06090c"><Board>{s >= 72.3 && <RingBox x={200 - 4} y={300 + 2 * 120 + 6} w={m.width + 8} h={66} t={72.4} pad={6} sw={7} color="#e03131" />}</Board>
    <div style={{ ...ink, left: 200, top: 150, fontSize: 58, opacity: prog(s, 58.6, 0.3) }}>If you're Danny, where do you start?</div>
    {STEPS.map(([t, txt], i) => s >= t && <div key={i} style={{ ...ink, left: 200, top: 300 + i * 120, fontSize: 54, whiteSpace: "nowrap", opacity: prog(s, t, 0.2), transform: `translateX(${(1 - prog(s, t, 0.25)) * -40}px)` }}>{txt}</div>)}
    <Presenter pose={[{ t: 0, p: "idle" }, { t: 60.8, p: "presentL", stiff: 180 }, { t: 69.7, p: "point" }]} expr={[{ t: 0, e: "focused" }, { t: 61.0, e: "happy" }, { t: 72.2, e: "smirk" }]} />
  </Stage>; };
export const M6b: React.FC = () => { const { s } = useSec();
  return <Stage c1="#3a1414" c2="#0a0303"><svg width={1920} height={1080} style={svgAbs}>
    <PopIn x={600} y={560} t={77.0} sc={1.6}><g>{[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(0,${-i * 30})`}><Cash /></g>)}</g></PopIn>
    <PopIn x={1320} y={560} t={79.5} sc={1.4}><Person c="#9aa3ad" /></PopIn>
    {s >= 80.2 && <g opacity={prog(s, 80.2, 0.2)}><path d="M1200,420 L1440,700 M1440,420 L1200,700" stroke="#ff3b30" strokeWidth={18} strokeLinecap="round" /></g>}
  </svg><Caption x={960} y={80} t={73.9} t2={76.9} text="the biggest mistake isn't the wrong business…" size={56} color="#ffb3a8" />
    <Big y={70} t={77.2} size={88} color="#ff5a4a" stroke="#2a0303">$30,000 spent…</Big><Caption x={1320} y={780} t={78.8} text="…before the first YES" size={56} color="#ffb3a8" /></Stage>; };
const ALL12: [React.FC, number][] = [[() => <Poop flies={false} />, 81.3], [() => <TrashBin clean />, 82.0], [PressureWash, 82.8], [Striping, 83.5], [Grease, 84.3], [Junk, 85.0], [Dumpster, 85.7], [PortaPotty, 86.3], [SepticTruck, 87.1], [Biohazard, 87.8], [Washer, 88.6], [Bug, 89.3]];
export const M7: React.FC = () => { const { s } = useSec(); const dp = usePose2([{ t: 0, p: "idle" }, { t: 89.3, p: "headGrab", stiff: 200 }]); const de = useExpr2([{ t: 0, e: "happy" }, { t: 89.3, e: "laugh" }]);
  return <Stage c1="#2a1d3d" c2="#06040a"><svg width={1920} height={1080} style={svgAbs}>
    <Particles w={1920} h={1080} n={50} color="rgba(255,194,61,0.35)" seed="m7" rise={30} />
    {ALL12.map(([I, t], i) => { const a = (i / 12) * Math.PI * 2 - Math.PI / 2 + s * 0.25; return <PopIn key={i} x={960 + Math.cos(a) * 470} y={540 + Math.sin(a) * 390} t={t} sc={0.52}><I /></PopIn>; })}
    <Character id="m7" x={960} y={700} R={120} L={DANNY_WORK} pose={dp.pose} impact={dp.impact} expr={de} />
  </svg></Stage>; };
export const M8: React.FC = () => { const { s } = useSec();
  return <AbsoluteFill style={{ background: "#3b4f8a" }}>
    <Cam keys={[{ t: 90.2, x: 1000, y: 620, z: 1.4 }, { t: 95.7, x: 960, y: 540, z: 1.0 }]}><Street dawn bins={[{ x: 250, clean: 0 }, { x: 650, clean: 0 }, { x: 1650, clean: 0 }]} /></Cam>
    <Caption x={960} y={80} t={90.5} text="none of them are glamorous" size={64} color="#fff" />
    <Caption x={960} y={180} t={92.1} text="all of them are NEEDED" size={70} color={S.accent.gold} />
    <Big y={820} t={93.5} size={96} color={S.accent.green} stroke="#062a0a">that's why they work</Big>
  </AbsoluteFill>; };
export const M9: React.FC = () => { const { s } = useSec(); const vx = interpolate(s, [97.6, 102.8], [1100, 2300], { ...clamp, easing: Easing.in(Easing.quad) });
  return <AbsoluteFill style={{ background: "#4fa3e0" }}>
    <Cam keys={[{ t: 95.3, x: 1000, y: 620, z: 1.2 }, { t: 103.3, x: 1060, y: 620, z: 1.25 }]}>
      <Street><g transform={`translate(${vx},880) scale(1.8)`}><VanSmall /><rect x={-96} y={-56} width={120} height={22} rx={4} fill="#2b8a3e" /><text x={-36} y={-40} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={14} fill="#fff">DANNY'S ROUTES</text></g></Street>
    </Cam>
    <Caption x={960} y={70} t={95.6} t2={97.8} text="Danny never went back to the grey office" size={58} />
    <Caption x={960} y={70} t={97.9} t2={99.2} text="he doesn't love the smell…" size={60} color="#bfe08a" />
    <Caption x={960} y={70} t={99.3} text="he loves a calendar full of paying customers" size={56} color={S.accent.green} />
  </AbsoluteFill>; };
export const M10: React.FC = () => { const { s } = useSec();
  return <Stage c1="#14161f" c2="#030305"><svg width={1920} height={1080} style={svgAbs}>
    {[0, 1, 2, 3, 4].map((i) => <PopIn key={i} x={300 + i * 330} y={880} t={104.0 + i * 0.25} sc={0.9}><g><path d="M-120,-60 h240 a20,20 0 0 1 20,20 v80 a20,20 0 0 1 -20,20 h-170 l-40,40 v-40 h-30 a20,20 0 0 1 -20,-20 v-80 a20,20 0 0 1 20,-20Z" fill="#1f2430" stroke={["#76ff3a", "#47d7ff", "#ffc23d", "#ff6b8b", "#9b6bff"][i]} strokeWidth={5} /><text y={10} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={36} fill="#fff">{["#11 for sure", "never septic 🙅", "poop guy lol", "pest control!", "dumpsters"][i].replace(" 🙅", "")}</text></g></PopIn>)}
  </svg>
    <HandText x={960} y={170} text="Which one would you START?" t={104.7} wps={4} size={96} align="center" color={S.accent.green} />
    <HandText x={960} y={380} text="Which would you NEVER touch?" t={107.2} wps={4} size={96} align="center" color="#ff8a7a" />
    <Caption x={960} y={560} t={109.0} text="…not even for $10K a month" size={60} color={S.accent.gold} />
  </Stage>; };
export const M11: React.FC = () => { const { s } = useSec(); const end = interpolate(s, [114.8, 115.5], [0, 1], clamp);
  return <Stage c1="#14161f" c2="#030305">
    <div style={{ position: "absolute", left: 260, right: 260, top: 330, textAlign: "center", fontFamily: S.bold, fontWeight: 800, fontSize: 40, lineHeight: 1.5, color: "#cfd8ff", opacity: prog(s, 111.1, 0.4) }}>
      Numbers in this video come from industry reports, cost guides and franchise disclosures.<br /><span style={{ color: S.accent.gold }}>They're estimates, not promises.</span><br />Do your own local research before you spend a single dollar.</div>
    <AbsoluteFill style={{ background: "#000", opacity: end }} /></Stage>; };

export const P6_DUR = 115.5;
const SH: [React.FC, number, number | string][] = [[M1, 0, 8.8], [M2, 8.8, 20.6], [M3, 20.6, 33.2], [M4, 33.2, 47.0], [M5, 47.0, 58.6], [M6a, 58.6, 73.8], [M6b, 73.8, 80.9], [M7, 80.9, 90.4], [M8, 90.4, 95.5], [M9, 95.5, 103.1], [M10, 103.1, 111.0], [M11, 111.0, P6_DUR + 1]];
export const UBPart6: React.FC<{ audio?: boolean }> = ({ audio = true }) => <AbsoluteFill style={{ background: "#000" }}>
  {SH.map(([C, a, b], i) => <Shot key={i} id={`p6${i}`} a={a} b={b as number} inTr={i === 0 ? "cut" : i === SH.length - 1 ? "zoom" : "whip"} outTr={i === SH.length - 1 ? "cut" : i === SH.length - 2 ? "zoom" : "whip"} dir={i % 2 ? -1 : 1}><C /></Shot>)}
  <Finish />
  {audio && <Audio src={staticFile("ugly-businesses-10k/mix_p6.wav")} />}
</AbsoluteFill>;
