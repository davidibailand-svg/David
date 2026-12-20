// Part 5 · #10 CRIME SCENE / BIOHAZARD (0-86.2) and #11 LAUNDROMAT (86.2-173.8). Times = words_p5.json.
import React from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { measureText } from "@remotion/layout-utils";
import { Cam, clamp, FreezeLook, prog, S, tr, useSec } from "../../styles/stickstory/core";
import { Sparkle, Tag } from "../../styles/stickstory/fx";
import { RingBox } from "../../styles/stickstory/fx2";
import { Biohazard, Washer, Wallet } from "./Icons";
import { Apartment, Bag as BagI, CalendarIcon, SprayBottle, VanSmall } from "./Icons2";
import { Big, Caption, Character, money, NumberCard, PopIn, PriceTag, ProTip, Scorecard, Stage, svgAbs, useExpr2, usePose2 } from "./Kit2";
import { KeyIcon } from "./Kit3";
import { Clipboard } from "./Kit4";
import { Bed, Bill, CardPay, Certificate, DANNY_HAZ, Dumbbell, HallSet, Handshake, LaundrySet, Lily, Mop, Respirator, Scissors, Suit } from "./Kit5";

// ================= #10 (serious tone) =================
export const J1: React.FC = () => <NumberCard n={10} title="CRIME SCENE CLEANUP" t={0.2} c="#ffd43b" bg={["#2a2a14", "#070704"]} icon={<Biohazard />} />;
export const J2: React.FC = () => <AbsoluteFill style={{ background: "#2a2d38" }}>
  <Cam keys={[{ t: 4.1, x: 960, y: 560, z: 1.05 }, { t: 14.3, x: 960, y: 580, z: 1.18 }]}>
    <HallSet pose={[{ t: 0, p: "idle" }, { t: 10.8, p: "holdLook", stiff: 120 }]} expr={[{ t: 0, e: "focused" }, { t: 10.8, e: "sad" }]} />
  </Cam>
  <Caption x={960} y={60} t={4.3} t2={6.4} text="the hardest one on this list" size={64} color="#ffe08a" />
  {[[7.0, "after a death"], [7.9, "an accident"], [9.4, "severe hoarding"]].map(([t, txt], i) => <Caption key={i} x={420 + i * 540} y={60} t={t as number} t2={10.6} text={txt as string} size={50} color="#e9eef5" />)}
  <Caption x={960} y={60} t={10.8} text="families need someone to clean — safely & quietly" size={54} color="#e9eef5" />
</AbsoluteFill>;
export const J3: React.FC = () => { const { s } = useSec();
  return <Stage c1="#2a2a14" c2="#070704"><svg width={1920} height={1080} style={svgAbs}>
    <PriceTag x={960} y={360} t={14.2} main="$3,000–5,000" sub="average job (cost guides)" subT={14.8} w={980} size={112} ringT={16.3} c="#b8860b" />
    <PopIn x={960} y={800} t={21.0} sc={1.3}><CalendarIcon label="THIS MONTH" /></PopIn>
    {[0, 1, 2].map((i) => <PopIn key={i} x={960 - 60 + i * 50} y={820} t={21.2 + i * 0.25} sc={0.6} rot={-15}><circle r={30} fill="none" stroke="#e03131" strokeWidth={8} /></PopIn>)}
  </svg><Caption x={960} y={560} t={18.2} text="big cases: up to $25,000" size={56} color="#ffb3a8" /><Caption x={1500} y={760} t={21.4} text="2–4 jobs → $10K" size={58} color={S.accent.green} /></Stage>; };
const Need: React.FC<{ x: number; t: number; label: string; children: React.ReactNode }> = ({ x, t, label, children }) => <PopIn x={x} y={600} t={t} rot={-10}>
  <rect x={-240} y={-240} width={480} height={480} rx={26} fill="#14161f" stroke="#ffd43b" strokeWidth={5} /><g transform="translate(0,-30)">{children}</g>
  <text y={190} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={48} fill="#fff">{label}</text></PopIn>;
export const J4: React.FC = () => { const { s } = useSec();
  return <Stage c1="#1c2030" c2="#04050a"><svg width={1920} height={1080} style={svgAbs}>
    {s < 26.5 && <PopIn x={960} y={560} t={25.6} sc={1.6}><Mop /><path d="M-120,-120 L120,120 M120,-120 L-120,120" stroke="#ff3b30" strokeWidth={16} strokeLinecap="round" /></PopIn>}
    {s >= 26.5 && <><Need x={400} t={27.2} label="proper training"><Certificate /></Need><Need x={960} t={27.8} label="protective gear"><Suit /></Need><Need x={1520} t={29.9} label="legal waste disposal"><Biohazard /></Need></>}
  </svg><Caption x={960} y={60} t={24.5} text="you can't just show up with a mop" size={62} color="#ffe08a" /></Stage>; };
export const J5: React.FC = () => { const { s } = useSec(); const refs: [React.ReactNode, number, string, number, number][] = [[<Clipboard />, 34.2, "insurance adjusters", 420, 330], [<KeyIcon />, 35.5, "property managers", 1500, 330], [<Lily />, 36.8, "funeral homes", 420, 790], [<Apartment />, 37.9, "landlords", 1500, 790]];
  return <Stage c1="#1c2030" c2="#04050a"><svg width={1920} height={1080} style={svgAbs}>
    {refs.map(([icon, t, , x, y], i) => <g key={i}><line x1={x} y1={y} x2={960} y2={560} stroke="#ffd43b" strokeWidth={5} strokeDasharray="14 10" opacity={prog(s, t + 0.2, 0.3)} /><PopIn x={x} y={y} t={t} sc={0.7}>{icon}</PopIn></g>)}
    <PopIn x={960} y={560} t={32.4} sc={1.0}><g><circle r={110} fill="#14161f" stroke="#ffd43b" strokeWidth={6} /><g transform="scale(0.55)"><Biohazard /></g></g></PopIn>
    {s >= 39.2 && <PopIn x={960} y={900} t={39.3} sc={0.8}><Handshake /></PopIn>}
  </svg>
    {refs.map(([, t, lab, x, y], i) => <Caption key={i} x={x} y={y + 90} t={t} text={lab} size={44} />)}
    <Caption x={960} y={60} t={32.2} text="most work comes through REFERRALS" size={62} color="#ffe08a" /></Stage>; };
const STEPS: [number, string][] = [[43.3, "seal the room"], [44.4, "remove"], [46.2, "clean"], [47.0, "disinfect"], [48.1, "test"], [49.0, "haul waste properly"]];
export const J6: React.FC = () => { const { s } = useSec();
  return <AbsoluteFill style={{ background: "#2a2d38" }}>
    <Cam keys={[{ t: 40.4, x: 960, y: 560, z: 1.2 }, { t: 51.4, x: 900, y: 560, z: 1.25 }]}>
      <HallSet tape={false} pose={[{ t: 0, p: "idle" }, { t: 43.3, p: "point" }, { t: 46.2, p: "mouse" }, { t: 47.0, p: "leanIn" }, { t: 48.1, p: "holdLook" }, { t: 49.0, p: "point" }]} expr={[{ t: 0, e: "focused" }]}>
        {s > 43.3 && <rect x={260} y={140} width={1400 * prog(s, 43.3, 0.8)} height={590} fill="rgba(220,235,255,0.18)" stroke="rgba(255,255,255,0.4)" strokeWidth={3} />}
        <Sparkle x={1250} y={420} t={47.1} size={50} /><Sparkle x={700} y={460} t={47.3} size={36} />
      </HallSet>
    </Cam>
    <Caption x={70} y={60} t={40.6} text="ONE JOB: 1–2 DAYS" size={62} align="left" color="#ffe08a" />
    <div style={{ position: "absolute", right: 50, top: 170, display: "flex", flexDirection: "column", gap: 12 }}>{STEPS.map(([t, txt], i) => <div key={i} style={{ padding: "8px 24px", borderRadius: 12, background: s >= t ? "rgba(20,22,31,0.95)" : "rgba(20,22,31,0.45)", fontFamily: S.hand, fontWeight: 700, fontSize: 44, color: s >= t ? "#fff" : "#6a7088", borderLeft: `6px solid ${s >= t ? "#ffd43b" : "#3a3f50"}` }}>{s >= t ? "✓" : "○"} {txt}</div>)}</div>
  </AbsoluteFill>; };
export const J7: React.FC = () => <ProTip t={51.2} lines={[{ t: 52.3, text: "a TRUST business," }, { t: 53.8, text: "not an advertising business", c: S.accent.gold }, { t: 55.6, text: "families don't compare 10 quotes" }, { t: 57.9, text: "they call the name they're given", c: S.accent.green }]}>
  <PopIn x={1660} y={560} t={53.1} sc={0.8}><Handshake /></PopIn></ProTip>;
export const J8: React.FC = () => { const { s } = useSec(); const dp = usePose2([{ t: 0, p: "slump" }, { t: 66.8, p: "holdLook", stiff: 160 }]); const de = useExpr2([{ t: 0, e: "sad" }, { t: 66.9, e: "worried" }, { t: 70.4, e: "focused" }]);
  const ring = s > 66.8 && s < 68.6 ? Math.sin(s * 40) * 4 : 0;
  return <Stage c1="#141a30" c2="#020308"><svg width={1920} height={1080} style={svgAbs}>
    <rect x={1240} y={160} width={420} height={300} rx={20} fill="#0c1024" stroke="#3a3f50" strokeWidth={8} /><circle cx={1520} cy={250} r={40} fill="#fff6d8" opacity={0.85} />{Array.from({ length: 12 }, (_, i) => <circle key={i} cx={1280 + (i * 97) % 340} cy={190 + (i * 53) % 240} r={2} fill="#fff" />)}
    <Character id="j8" x={820 + ring} y={760} R={130} L={DANNY_HAZ} pose={dp.pose} impact={dp.impact} expr={de} prop={s > 66.8 ? <g><rect x={-30} y={-110} width={60} height={104} rx={10} fill="#15161c" stroke="#17110d" strokeWidth={5} /><rect x={-24} y={-102} width={48} height={86} rx={6} fill="#47d7ff" opacity={0.6 + 0.4 * Math.sin(s * 12)} /></g> : undefined} />
    {s < 66.6 && <g transform="translate(1110,880) rotate(-20) scale(1.2)"><path d="M-52,-26 Q0,-50 52,-26 L44,30 Q0,52 -44,30Z" fill="#3a3d45" stroke="#17110d" strokeWidth={6} /><circle cx={-40} cy={10} r={20} fill="#ff922b" /><circle cx={40} cy={10} r={20} fill="#ff922b" /></g>}
  </svg>
    <Caption x={960} y={60} t={62.0} t2={66.6} text="emotionally heavy · often the worst day of their lives" size={52} color="#cfd8ff" />
    <Tag x={70} y={70} text="2:00 AM" sub="ON CALL 24/7" t={66.8} cps={18} color="#ffd43b" size={44} />
    <Caption x={1400} y={600} t={70.4} text="not a route." size={64} color="#cfd8ff" /><Caption x={1400} y={700} t={71.5} text="a calling." size={72} color="#ffe08a" />
  </Stage>; };
export const J9: React.FC = () => <Scorecard n={10} t0={72.8} rows={[{ t: 74.2, noteT: 75.2, fill: 3, note: "training + gear" }, { t: 77.9, noteT: 79.0, fill: 5, note: "MAX + emotional cost" }, { t: 81.5, noteT: 82.8, fill: 3, note: "never predictable" }]}
  expr={[{ t: 0, e: "focused" }, { t: 79.0, e: "sad" }, { t: 84.2, e: "worried" }]} />;

// ================= #11 =================
export const K1: React.FC = () => <NumberCard n={11} title="THE LAUNDROMAT" t={86.3} c="#47d7ff" bg={["#0f2a44", "#02060c"]} icon={<Washer />} />;
export const K2: React.FC = () => { const { s } = useSec();
  return <AbsoluteFill style={{ background: "#d9e8ef" }}>
    <Cam keys={[{ t: 88.6, x: 960, y: 560, z: 1.0 }, { t: 94.8, x: 960, y: 580, z: 1.1 }]}>
      <LaundrySet danny={{ pose: [{ t: 0, p: "holdLook" }, { t: 93.4, p: "shrug" }], expr: [{ t: 0, e: "smirk" }, { t: 93.4, e: "laugh" }], prop: <g transform="translate(-60,-60)"><rect x={0} y={0} width={120} height={80} fill="#f1efe8" stroke="#17110d" strokeWidth={4} />{[16, 32, 48, 64].map((y) => <line key={y} x1={10} y1={y} x2={110} y2={y} stroke="#9a9a94" strokeWidth={3} />)}</g> }}>
        {s > 93.4 && Array.from({ length: 6 }, (_, i) => { const ph = (s * 1.4 + i / 6) % 1; return <circle key={i} cx={1300 + (i % 3) * 30} cy={600 + ph * 160} r={14} fill="#ffc23d" stroke="#17110d" strokeWidth={3} opacity={1 - ph} />; })}
      </LaundrySet>
    </Cam>
    <Caption x={760} y={60} t={88.8} t2={90.4} text="sounds like a dream…" size={64} color="#1c2340" />
    {[[90.5, "machines do the work"], [91.9, "customers pay"], [93.2, "you collect"]].map(([t, txt], i) => <Caption key={i} x={420 + i * 540} y={940} t={t as number} text={txt as string} size={52} color="#1c2340" />)}
  </AbsoluteFill>; };
export const K3a: React.FC = () => { const { s } = useSec(); const x0 = 260, W = 1400; const X = (v: number) => x0 + v / 400 * W; const band = prog(s, 96.2, 1.2);
  return <Stage c1="#0f2a44" c2="#02060c"><svg width={1920} height={1080} style={svgAbs}>
    <rect x={x0} y={500} width={W} height={60} rx={30} fill="rgba(255,255,255,0.08)" stroke="#9fc6e0" strokeWidth={4} />
    <rect x={X(100)} y={500} width={(X(300) - X(100)) * band} height={60} rx={20} fill="#47d7ff" opacity={0.8} />
    {[0, 100, 200, 300, 400].map((v) => <text key={v} x={X(v)} y={620} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={36} fill="#9fc6e0">${v}K</text>)}
    {s >= 100.4 && <g opacity={prog(s, 100.4, 0.3)}><path d={`M${X(120)},380 L${X(120)},490`} stroke={S.accent.green} strokeWidth={8} /><path d={`M${X(120) - 18},466 L${X(120)},492 L${X(120) + 18},466`} stroke={S.accent.green} strokeWidth={8} fill="none" /><text x={X(120)} y={360} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={48} fill={S.accent.green}>$10K/mo = $120K</text></g>}
  </svg><Caption x={960} y={120} t={94.6} text="many stores: $100K–300K a year" size={62} /><Caption x={960} y={720} t={98.6} text="a mid-sized store ≈ $10K a month" size={54} color="#bfe8ff" /></Stage>; };
const D1 = { L: 300, T: 380, size: 150 };
export const K3b: React.FC = () => { const { s } = useSec(); const fz = s >= 108.7 && s < 109.6; const m = measureText({ text: "≤10%", fontFamily: "Montserrat", fontWeight: "900", fontSize: D1.size });
  return <Stage c1="#2a1a3a" c2="#06030a">
    <Caption x={960} y={80} t={102.0} text="but the profit numbers are a FIGHT" size={62} color="#e0b3ff" />
    {s >= 104.8 && <div style={{ position: "absolute", left: D1.L, top: D1.T, fontFamily: S.bold, fontWeight: 900, fontSize: D1.size, lineHeight: 1, color: S.accent.green, transform: `translateX(${Math.sin(s * 20) * (s < 107 ? 4 : 0)}px)` }}>20–35%</div>}
    {s >= 107.8 && <div style={{ position: "absolute", left: 1220, top: D1.T, fontFamily: S.bold, fontWeight: 900, fontSize: D1.size, lineHeight: 1, color: "#ff6b6b" }}>≤10%</div>}
    <Caption x={560} y={580} t={104.8} text="some sources" size={46} /><Caption x={1400} y={580} t={107.8} text="others" size={46} />
    {s >= 108.7 && <svg width={1920} height={1080} style={svgAbs}><RingBox x={1220 - 4} y={D1.T + 16} w={m.width + 8} h={D1.size * 0.76} t={108.75} pad={10} sw={7} color={S.accent.gold} /></svg>}
    <Caption x={960} y={760} t={108.9} text="DISPUTED" size={80} color={S.accent.gold} />
    <FreezeLook t={108.7} t2={109.6} />
  </Stage>; };
export const K4: React.FC = () => { const { s } = useSec(); const empty = prog(s, 114.4, 1.0);
  return <Stage c1="#3a1414" c2="#0a0303"><svg width={1920} height={1080} style={svgAbs}>
    <PriceTag x={960} y={420} t={110.0} main="3–5× net cash flow" sub="typical store price (Coin Laundry Assn.)" subT={112.0} w={1240} size={96} c="#c92a2a" />
    <g transform={`translate(960,820) scale(1.3)`}><Wallet />{Array.from({ length: 4 }, (_, i) => <g key={i} transform={`translate(${-40 + i * 26},${-80 - empty * (120 + i * 30)}) rotate(${empty * (i % 2 ? 40 : -30)})`} opacity={1 - empty}><rect x={-30} y={-14} width={60} height={28} fill="#5fbf5a" stroke="#17110d" strokeWidth={3} /></g>)}</g>
  </svg><Caption x={960} y={80} t={109.9} text="and getting in isn't cheap" size={62} color="#ff8a7a" /></Stage>; };
export const K5: React.FC = () => <Stage c1="#0f2a44" c2="#02060c"><svg width={1920} height={1080} style={svgAbs}>
  <PopIn x={960} y={560} t={117.1} sc={1.2}><Washer /></PopIn>
  {([[<BagI />, 119.0, "wash & fold", 420, 330], [<VanSmall />, 120.1, "pickup & delivery", 1500, 330], [<Dumbbell />, 122.1, "gyms", 360, 800], [<Scissors />, 122.7, "salons", 960, 900], [<Bed />, 123.7, "small hotels", 1560, 800]] as [React.ReactNode, number, string, number, number][]).map(([ic, t, lab, x, y], i) =>
    <PopIn key={i} x={x} y={y} t={t} sc={0.7}>{ic}<text y={150} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={56} fill="#fff">{lab}</text></PopIn>)}
</svg><Caption x={960} y={50} t={117.0} text="the extra money is in SERVICES" size={62} color={S.accent.cyan} /></Stage>;
const LSTEPS: [number, string][] = [[126.1, "open at 6"], [127.5, "check machines"], [128.6, "fix a dryer belt"], [130.1, "fold orders"], [131.7, "empty coin boxes"]];
export const K6: React.FC = () => { const { s } = useSec();
  return <AbsoluteFill style={{ background: "#d9e8ef" }}>
    <Cam keys={[{ t: 124.8, x: 900, y: 560, z: 1.15 }, { t: 133.5, x: 880, y: 570, z: 1.2 }]}>
      <LaundrySet danny={{ pose: [{ t: 0, p: "idle" }, { t: 127.5, p: "point" }, { t: 128.6, p: "leanIn" }, { t: 130.1, p: "mouse" }, { t: 131.7, p: "holdLook" }], expr: [{ t: 0, e: "focused" }, { t: 131.7, e: "happy" }] }} />
    </Cam>
    <Caption x={70} y={60} t={125.0} text="DANNY'S DAY" size={62} align="left" color="#1c2340" />
    <div style={{ position: "absolute", right: 50, top: 190, display: "flex", flexDirection: "column", gap: 12 }}>{LSTEPS.map(([t, txt], i) => <div key={i} style={{ padding: "8px 24px", borderRadius: 12, background: s >= t ? "rgba(20,22,31,0.92)" : "rgba(20,22,31,0.35)", fontFamily: S.hand, fontWeight: 700, fontSize: 44, color: s >= t ? "#fff" : "#9aa3ad" }}>{s >= t ? "✓" : "○"} {txt}</div>)}</div>
  </AbsoluteFill>; };
export const K7: React.FC = () => <ProTip t={133.3} lines={[{ t: 134.7, text: "add CARD & APP payments" }, { t: 137.1, text: "✓ fewer quarters to count", c: S.accent.green }, { t: 139.2, text: "✓ no-cash customers walk in", c: S.accent.green }]}>
  <PopIn x={1660} y={560} t={134.9} sc={0.9}><CardPay /></PopIn></ProTip>;
export const K8a: React.FC = () => { const { s } = useSec();
  return <Stage c1="#3a1414" c2="#0a0303"><svg width={1920} height={1080} style={svgAbs}>
    <PopIn x={500} y={560} t={142.8} sc={1.1}><g><Washer />{s > 143.2 && Array.from({ length: 4 }, (_, i) => { const ph = (s * 0.8 + i / 4) % 1; return <circle key={i} cx={-20 + i * 14} cy={-120 - ph * 140} r={20 + ph * 30} fill="#6a7078" opacity={(1 - ph) * 0.6} />; })}</g></PopIn>
    <PopIn x={1420} y={560} t={144.1} sc={1.2}><Bill /></PopIn>
  </svg><Caption x={500} y={800} t={143.0} text="machines break" size={56} color="#ffb3a8" /><Caption x={1420} y={800} t={144.5} text="water & power climb" size={56} color="#ffb3a8" /><Caption x={960} y={80} t={146.1} text="and the LEASE can make or break it" size={60} color={S.accent.gold} /></Stage>; };
const LEASE = { L: 560, T: 520, size: 64 };
export const K8b: React.FC = () => { const { s } = useSec(); const fz = s >= 153.4 && s < 154.3; const m = measureText({ text: tr("TERM: 2 YEARS LEFT"), fontFamily: "Montserrat", fontWeight: "900", fontSize: LEASE.size });
  return <Stage c1="#2a2010" c2="#080502">
    <div style={{ position: "absolute", left: 500, top: 160, width: 920, height: 760, background: "#f8f6ef", border: "8px solid #17110d", borderRadius: 10, boxShadow: "0 20px 50px rgba(0,0,0,0.6)", opacity: prog(s, 148.7, 0.3) }}>
      <div style={{ textAlign: "center", marginTop: 40, fontFamily: S.bold, fontWeight: 900, fontSize: 72, color: "#17110d" }}>LEASE</div>
      {[200, 260, 460, 520, 580].map((y) => <div key={y} style={{ position: "absolute", left: 60, top: y, width: 800, height: 12, borderRadius: 6, background: "#cfcac0" }} />)}
    </div>
    <div style={{ position: "absolute", left: LEASE.L, top: LEASE.T, fontFamily: S.bold, fontWeight: 900, fontSize: LEASE.size, lineHeight: 1, color: "#c92a2a", opacity: prog(s, 151.0, 0.3) }}>TERM: 2 YEARS LEFT</div>
    {s >= 153.4 && <svg width={1920} height={1080} style={svgAbs}><RingBox x={LEASE.L - 4} y={LEASE.T + 8} w={m.width + 8} h={LEASE.size * 0.76} t={153.45} pad={10} sw={7} /></svg>}
    <FreezeLook t={153.4} t2={154.3} />
    <Caption x={960} y={60} t={148.7} t2={152.5} text="check how many years are left" size={60} color={S.accent.gold} />
    <Caption x={960} y={60} t={152.7} text="great store + short lease = a TRAP" size={64} color="#ff8a7a" />
    <Caption x={960} y={960} t={155.0} text="when it ends, the landlord holds all the cards" size={52} />
  </Stage>; };
export const K9: React.FC = () => <Scorecard n={11} t0={158.2} rows={[{ t: 159.6, noteT: 160.6, fill: 5, note: "the MOST expensive" }, { t: 162.1, noteT: 163.3, fill: 1, note: "almost clean" }, { t: 164.5, noteT: 165.8, fill: 3, note: "if you buy right" }]}
  expr={[{ t: 0, e: "focused" }, { t: 160.6, e: "shock" }, { t: 163.3, e: "happy" }]} />;
export const K10: React.FC = () => <AbsoluteFill style={{ background: "#d9e8ef" }}>
  <Cam keys={[{ t: 169.5, x: 960, y: 560, z: 1.3 }, { t: 174.0, x: 960, y: 560, z: 1.4 }]}>
    <LaundrySet danny={{ pose: [{ t: 0, p: "mouse" }, { t: 171.2, p: "point" }], expr: [{ t: 0, e: "focused" }, { t: 171.2, e: "smirk" }] }} />
  </Cam>
  <Caption x={960} y={60} t={169.7} t2={171.0} text="so it's not passive…" size={64} color="#1c2340" />
  <Big y={60} t={171.2} size={110} color={S.accent.cyan} stroke="#04182a">SEMI-PASSIVE</Big>
  <Caption x={960} y={200} t={172.2} text="if you buy right" size={56} color="#1c2340" />
</AbsoluteFill>;
