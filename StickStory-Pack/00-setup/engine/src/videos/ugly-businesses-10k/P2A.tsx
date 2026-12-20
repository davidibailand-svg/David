// Part 2 · #1 DOG POOP SCOOPING (0 - 119.6 s). Times = words_p2.json.
import React from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { Cam, clamp, K, prog, S, useSec } from "../../styles/stickstory/core";
import { Sparkle } from "../../styles/stickstory/fx";
import { PhoneProp } from "./Common";
import { Poop, Scooper, Stink } from "./Icons";
import { Bag, Bucket, CarSmall, ClockIcon, DogBowl, DoorHanger, Flyer, ForSale, MovingTruck, Person, SchoolBus, SprayBottle, VanSmall } from "./Icons2";
import { housePos, Big, Caption, money, NumberCard, PopIn, PriceTag, ProTip, Scorecard, Stage, svgAbs, TownMap, YardDay } from "./Kit2";

// ---------- A1 number card ----------
export const A1: React.FC = () => <NumberCard n={1} title="DOG POOP SCOOPING" t={0.2} c="#e0a050" bg={["#3a2410", "#0b0603"]} icon={<Poop />} />;

// ---------- A2 yard: walk in, scoop, close gate, leave ----------
export const A2: React.FC = () => { const { s } = useSec();
  const dx = (t: number) => t < 5.5 ? -220 : t < 6.9 ? interpolate(t, [5.5, 6.9], [-220, 880], { ...clamp, easing: Easing.out(Easing.quad) }) : t < 9.3 ? interpolate(t, [7.6, 8.2], [880, 1060], clamp) : interpolate(t, [9.3, 11.3], [1060, -260], { ...clamp, easing: Easing.in(Easing.quad) });
  const walk = (t: number) => (t > 5.5 && t < 6.9) || (t > 9.3 && t < 11.3) ? 1 : 0;
  return <AbsoluteFill style={{ background: "#4fa3e0" }}>
    <Cam keys={[{ t: 2.8, x: 960, y: 560, z: 1.0 }, { t: 7.0, x: 960, y: 580, z: 1.12 }, { t: 11.8, x: 860, y: 570, z: 1.08 }]}>
      <YardDay dx={dx} walk={walk} gateClose={9.9} poops={[{ x: 960, y: 748, gone: 7.6 }, { x: 1140, y: 742, gone: 8.3 }, { x: 1300, y: 752 }]}
        pose={[{ t: 0, p: "idle" }, { t: 7.3, p: "scoop" }, { t: 7.7, p: "scoop2" }, { t: 8.1, p: "scoop" }, { t: 8.5, p: "scoop2" }, { t: 9.2, p: "idle" }]}
        expr={[{ t: 0, e: "happy" }, { t: 7.3, e: "focused" }, { t: 9.3, e: "happy" }]} />
      <svg width={1920} height={1080} style={svgAbs}><Sparkle x={970} y={720} t={7.6} size={30} /><Sparkle x={1150} y={715} t={8.3} size={30} /></svg>
    </Cam>
    <Caption x={960} y={90} t={3.0} t2={5.3} text="YES. IT'S A REAL BUSINESS." size={70} />
  </AbsoluteFill>; };

// ---------- A3 price tags ----------
export const A3: React.FC = () => <Stage c1="#3d2a14" c2="#0b0603"><svg width={1920} height={1080} style={svgAbs}>
  <PriceTag x={560} y={600} t={12.0} main="$15–30" sub="per weekly visit" subT={13.0} w={640} size={112} ringT={14.0} />
  <PriceTag x={1360} y={600} t={17.3} main="$110+" sub="avg per month" subT={18.0} w={600} size={112} c="#2b8a3e" ringT={19.6} />
</svg>
  <Caption x={560} y={840} t={12.1} text="cost guides" size={46} color="#e8c48a" /><Caption x={1360} y={840} t={16.2} text="one operator" size={46} color="#e8c48a" />
</Stage>;

// ---------- A4 town map: the math + one route ----------
const ROUTE12 = [2, 3, 4, 5, 6, 7].flatMap((jj) => [jj, 12 + 11 - jj]);
export const A4: React.FC = () => { const { s } = useSec(); const lit = Math.floor(interpolate(s, [22.9, 24.6], [0, 72], clamp));
  return <AbsoluteFill>
    <Cam keys={[{ t: 21.0, x: 960, y: 540, z: 1.0 }, { t: 27.3, x: 960, y: 540, z: 1.03 }, { t: 28.4, x: 960, y: 272, z: 1.85 }, { t: 33.6, x: 960, y: 272, z: 1.92 }]}>
      <TownMap state={(i) => ({ lit: i < lit ? 1 : 0, gold: s > 30.3 && ROUTE12.includes(i) ? 1 : 0 })} route={{ idx: ROUTE12, t: 30.4, d: 2.0 }} van />
    </Cam>
    <Caption x={960} y={60} t={21.4} t2={27.2} text="NOW DO THE MATH" size={72} />
    {s < 27.3 && s >= 22.9 && <div style={{ position: "absolute", left: 60, bottom: 60, padding: "16px 30px", borderRadius: 18, background: "rgba(10,14,10,0.88)", fontFamily: S.bold, fontWeight: 900, color: "#fff", fontSize: 48 }}>
      ≈ 90 weekly customers {s >= 25.6 && <span style={{ color: S.accent.green }}> = ${money(s, 25.6, 26.5, 0, 10000)}/mo</span>}</div>}
    <Caption x={960} y={960} t={28.3} t2={33.4} text="same street = close together" size={54} />
    <Caption x={960} y={70} t={31.6} t2={33.4} text="12 YARDS · 1 MORNING" size={70} color={S.accent.gold} />
  </AbsoluteFill>; };

// ---------- A5 startup kit ----------
const Kit: React.FC<{ x: number; t: number; label: string; children: React.ReactNode }> = ({ x, t, label, children }) => <PopIn x={x} y={640} t={t}>
  <circle r={150} fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.15)" strokeWidth={4} /><g transform="scale(0.9)">{children}</g>
  <text y={210} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={46} fill="#fff">{label}</text></PopIn>;
export const A5: React.FC = () => <Stage c1="#14324a" c2="#03080d">
  <svg width={1920} height={1080} style={svgAbs}>
    <Kit x={300} t={35.5} label="scooper"><g transform="translate(-30,-130) scale(0.9)"><Scooper /></g></Kit>
    <Kit x={630} t={36.2} label="bags"><Bag /></Kit>
    <Kit x={960} t={37.0} label="bucket"><Bucket /></Kit>
    <Kit x={1290} t={37.7} label="spray"><SprayBottle /></Kit>
    <Kit x={1620} t={39.9} label="your car"><g transform="scale(1.1)"><CarSmall /></g></Kit>
  </svg>
  <Caption x={960} y={70} t={33.5} text="STARTUP COST:" size={64} /><Big y={160} t={34.5} size={150} color={S.accent.green} stroke="#062a0a">TINY</Big>
</Stage>;

// ---------- A6 finding customers ----------
const Panel: React.FC<{ x: number; t: number; label: string; c: string; children: React.ReactNode }> = ({ x, t, label, c, children }) => <PopIn x={x} y={560} t={t} rot={-10}>
  <rect x={-250} y={-280} width={500} height={560} rx={28} fill="#14161f" stroke={c} strokeWidth={6} style={{ filter: `drop-shadow(0 0 20px ${c})` }} />
  {children}<text y={230} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={50} fill="#fff">{label}</text></PopIn>;
export const A6: React.FC = () => <Stage c1="#1d2c22" c2="#030805">
  <svg width={1920} height={1080} style={svgAbs}>
    <Panel x={400} t={43.6} label="door hangers" c="#76c043"><rect x={-110} y={-230} width={220} height={400} rx={6} fill="#8a4b3a" stroke={S.ink} strokeWidth={6} /><circle cx={70} cy={-30} r={12} fill="#ffd43b" stroke={S.ink} strokeWidth={4} /><g transform="translate(70,-10) scale(0.8)"><DoorHanger /></g></Panel>
    <Panel x={960} t={46.0} label="local groups" c="#47d7ff"><rect x={-130} y={-240} width={260} height={420} rx={30} fill="#0c0d11" stroke="#2c2f3a" strokeWidth={8} /><rect x={-110} y={-200} width={220} height={60} rx={10} fill="#1c7ed6" /><text x={0} y={-162} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={20} fill="#fff">NEIGHBORS</text>
      <rect x={-110} y={-120} width={220} height={240} rx={12} fill="#1f2430" /><circle cx={-80} cy={-90} r={18} fill="#76c043" /><text x={-54} y={-84} fontFamily="Montserrat" fontWeight={800} fontSize={16} fill="#fff">Danny · now</text>
      <text x={-96} y={-40} fontFamily="Kalam" fontWeight={700} fontSize={24} fill="#fff">Need your yard</text><text x={-96} y={-10} fontFamily="Kalam" fontWeight={700} fontSize={24} fill="#fff">poop-free? $15/wk</text><g transform="translate(40,70) scale(0.3)"><Poop flies={false} /></g></Panel>
    <Panel x={1520} t={48.3} label="vet & dog park" c="#ffc23d"><g transform="scale(1.4)"><Flyer /></g></Panel>
  </svg>
  <Caption x={960} y={60} t={41.6} text="FINDING CUSTOMERS" size={72} />
</Stage>;

// ---------- A7a Danny's Tuesday: route on 3 streets ----------
const R3 = [3, 4, 5, 6, 24 + 3, 24 + 4, 24 + 5, 24 + 6, 48 + 3, 48 + 4, 48 + 5, 48 + 6];
export const A7a: React.FC = () => { const { s } = useSec(); const n = Math.floor(interpolate(s, [54.2, 58.1], [0, 12.4], clamp));
  const hr = interpolate(s, [53.0, 55.8], [7, 12], { ...clamp, easing: Easing.inOut(Easing.cubic) }); const bus = interpolate(s, [59.5, 61.2], [-300, 2200], clamp);
  return <AbsoluteFill>
    <TownMap state={(i) => ({ lit: R3.indexOf(i) >= 0 && R3.indexOf(i) < n ? 1 : 0 })} route={{ idx: R3, t: 54.2, d: 3.9 }} van>
      {s > 59.4 && <g transform={`translate(${bus},560) scale(0.55)`}><SchoolBus /></g>}
    </TownMap>
    <svg width={1920} height={1080} style={svgAbs}>{s >= 52.8 && <g transform={`translate(1760,150) scale(${0.85 * prog(s, 52.8, 0.3, Easing.out(Easing.back(2)))})`}><ClockIcon h={Math.floor(hr)} m={(hr % 1) * 60} /></g>}</svg>
    <Caption x={70} y={60} t={51.0} text="DANNY'S TUESDAY" size={64} align="left" color={S.accent.gold} />
    {s >= 57.0 && <div style={{ position: "absolute", left: 60, bottom: 60, padding: "14px 28px", borderRadius: 16, background: "rgba(10,14,10,0.88)", fontFamily: S.bold, fontWeight: 900, fontSize: 46, color: "#fff" }}>12 houses · 3 streets · done by lunch</div>}
    <Caption x={1300} y={980} t={59.4} text="home before the school bus" size={50} />
  </AbsoluteFill>; };

// ---------- A7b auto-billing notifications ----------
export const A7b: React.FC = () => { const { s } = useSec(); const n = Math.floor(interpolate(s, [62.8, 66.7], [0, 8], clamp));
  return <Stage c1="#1a2a3a" c2="#04080c">
    <div style={{ position: "absolute", left: 960 - 250, top: 70, width: 500, height: 940, borderRadius: 56, background: "#0c0d11", border: "10px solid #23252d", boxShadow: "0 30px 80px rgba(0,0,0,0.7)", overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 190, top: 14, width: 110, height: 28, borderRadius: 14, background: "#000" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 80, textAlign: "center", fontFamily: S.bold, fontWeight: 900, fontSize: 80, color: "#fff" }}>12:04</div>
      {Array.from({ length: n }, (_, i) => { const k = n - 1 - i; const p = prog(s, 62.8 + (n - 1 - k) * 0.5, 0.3, Easing.out(Easing.back(1.5)));
        return <div key={i} style={{ position: "absolute", left: 22, top: 220 + k * 92, width: 436, height: 80, borderRadius: 18, background: "rgba(40,48,60,0.95)", transform: `translateY(${(1 - (k === 0 ? p : 1)) * -40}px)`, opacity: k === 0 ? p : 1, fontFamily: S.bold, color: "#fff" }}>
          <div style={{ position: "absolute", left: 16, top: 16, width: 46, height: 46, borderRadius: 12, background: S.accent.green }} />
          <div style={{ position: "absolute", left: 76, top: 12, fontSize: 18, fontWeight: 800, color: "#9fb3c8" }}>PAYMENT RECEIVED</div>
          <div style={{ position: "absolute", left: 76, top: 36, fontSize: 28, fontWeight: 900 }}>+$27.50 <span style={{ fontSize: 18, color: "#9fb3c8" }}>weekly scoop</span></div></div>; })}
    </div>
    <Caption x={380} y={300} t={62.5} text="billed automatically" size={54} color={S.accent.green} />
    <Caption x={380} y={420} t={64.2} t2={67.6} text="no chasing money" size={54} />
  </Stage>; };

// ---------- A8 pro tip ----------
export const A8: React.FC = () => <ProTip t={67.6} lines={[{ t: 68.5, text: "offer a deodorizer /" }, { t: 69.8, text: "sanitizing spray add-on" }, { t: 72.9, text: "same visit...", c: S.accent.gold }, { t: 74.0, text: "+ a few $ per house, every week", c: S.accent.green }]}>
  <PopIn x={1680} y={380} t={69.4} sc={0.9}><SprayBottle /></PopIn>
</ProTip>;

// ---------- A9 the catch: churn ----------
const LIT = Array.from({ length: 72 }, (_, i) => i % 3 !== 1);
export const A9: React.FC = () => { const { s } = useSec();
  const leave: [number, number][] = [[6, 80.4], [26, 82.9], [40, 85.4]]; const fresh = [1, 13, 34, 52, 61];
  return <AbsoluteFill>
    <TownMap state={(i) => { const lv = leave.find((l) => l[0] === i); if (lv) return { red: s >= lv[1] - 0.6 ? 1 : 0, gone: prog(s, lv[1] + 0.3, 0.4), lit: s < lv[1] - 0.6 ? 1 : 0 };
      const fi = fresh.indexOf(i); if (fi >= 0) return { lit: prog(s, 87.0 + fi * 0.2, 0.2), plus: s > 87.0 + fi * 0.2 ? prog(s, 87.0 + fi * 0.2, 0.8) : 0 }; return { lit: LIT[i] ? 1 : 0 }; }}>
      {s >= 82.9 && <PopIn x={housePosX(26)} y={housePosY(26) - 120} t={82.9} sc={0.5}><MovingTruck /></PopIn>}
      {s >= 84.5 && <PopIn x={housePosX(40)} y={housePosY(40) - 120} t={84.5} sc={0.55}><DogBowl /></PopIn>}
      {s >= 86.8 && <PopIn x={housePosX(13)} y={housePosY(13) - 120} t={86.8} sc={0.45}><DoorHanger /></PopIn>}
    </TownMap>
    <Caption x={960} y={50} t={77.2} t2={80.2} text="THE CATCH: CUSTOMERS LEAVE" size={66} color="#ff8a7a" />
    <Big y={40} t={81.0} t2={86.3} size={110} color="#ff5a4a" stroke="#2a0303">−4–5% / MONTH</Big>
    <Caption x={housePosX(26)} y={housePosY(26) + 60} t={82.9} t2={86.3} text="people move" size={44} />
    <Caption x={housePosX(40)} y={housePosY(40) + 60} t={84.5} t2={86.3} text="dogs pass away" size={44} />
    <Caption x={960} y={50} t={86.8} text="SO YOU'RE ALWAYS SELLING" size={66} color={S.accent.green} />
  </AbsoluteFill>; };
const housePosX = (i: number) => housePos(i)[0]; const housePosY = (i: number) => housePos(i)[1];

// ---------- A10a worked example ----------
export const A10a: React.FC = () => { const { s } = useSec();
  const line = (t: number, txt: React.ReactNode, y: number, c = "#fff") => s >= t && <div style={{ position: "absolute", left: 0, right: 0, top: y, textAlign: "center", fontFamily: S.bold, fontWeight: 900, fontSize: 92, color: c, opacity: prog(s, t, 0.2), transform: `scale(${0.8 + 0.2 * prog(s, t, 0.25, Easing.out(Easing.back(2)))})`, textShadow: "0 6px 0 #000" }}>{txt}</div>;
  return <Stage c1="#18324a" c2="#03080d">
    <Caption x={960} y={60} t={88.5} text="ONE WORKED EXAMPLE" size={64} color="#9fd3f5" />
    {line(89.8, "100 customers", 200)}{line(90.8, <span style={{ fontFamily: S.hand, fontSize: 80 }}>every other week</span>, 330, "#ffd8a8")}{line(92.1, "× $50", 450)}
    {s >= 93.4 && <div style={{ position: "absolute", left: 560, right: 560, top: 600, height: 8, background: "#fff", transform: `scaleX(${prog(s, 93.4, 0.25)})` }} />}
    {line(93.6, <span style={{ color: S.accent.green }}>= ${money(s, 93.6, 94.3, 0, 5000)} / month</span>, 650)}
  </Stage>; };

// ---------- A10b for-sale listing ----------
export const A10b: React.FC = () => { const { s } = useSec();
  return <Stage c1="#3a1414" c2="#0a0303"><svg width={1920} height={1080} style={svgAbs}>
    <PopIn x={520} y={560} t={96.7} sc={1.6} rot={-20}><ForSale sub="pet waste company" /></PopIn>
    {[0, 1, 2].map((i) => <PopIn key={i} x={1160 + i * 170} y={840} t={101.9 + i * 0.12} sc={0.8}><Person c={["#47d7ff", "#76c043", "#ffc23d"][i]} /></PopIn>)}
    {[0, 1, 2].map((i) => <PopIn key={`v${i}`} x={1160 + i * 230} y={990} t={102.9 + i * 0.12} sc={0.75}><VanSmall /></PopIn>)}
  </svg>
    <Big y={260} t={98.3} size={130} color={S.accent.green} stroke="#062a0a"><span style={{ marginLeft: 700 }}>${money(s, 98.3, 99.4, 0, 26000)}</span></Big>
    <Caption x={1400} y={420} t={99.7} text="per month" size={60} />
    <Caption x={1400} y={520} t={100.5} text="RECURRING revenue" size={58} color={S.accent.gold} />
  </Stage>; };

// ---------- A11 scorecard ----------
export const A11: React.FC = () => <Scorecard n={1} t0={104.3} rows={[{ t: 105.9, noteT: 107.2, fill: 1, note: "almost nothing" }, { t: 108.5, noteT: 109.6, fill: 4, note: "high" }, { t: 110.4, noteT: 111.9, fill: 3, note: "doable*" }]}
  expr={[{ t: 0, e: "happy" }, { t: 108.5, e: "worried" }, { t: 111.9, e: "smirk" }]} />;

// ---------- A12 yard: it smells... but the payments ----------
export const A12: React.FC = () => { const { s } = useSec();
  return <AbsoluteFill style={{ background: "#4fa3e0" }}>
    <Cam keys={[{ t: 114.6, x: 900, y: 540, z: 1.7 }, { t: 119.9, x: 905, y: 545, z: 1.85 }]}>
      <YardDay dx={() => 900} poops={[{ x: 1250, y: 748 }]} pose={[{ t: 0, p: "tieYank" }, { t: 116.4, p: "holdLook", stiff: 200 }]}
        expr={[{ t: 0, e: "worried" }, { t: 116.6, e: "happy" }, { t: 118.0, e: "laugh" }]} prop={(t) => t < 116.4 ? undefined : <PhoneProp screen="paid" />} />
      <svg width={1920} height={1080} style={svgAbs}>{s < 116.6 && <g transform="translate(1010,430) scale(0.45)"><Stink /></g>}</svg>
    </Cam>
    <Caption x={960} y={80} t={115.0} t2={116.4} text="it smells..." size={70} />
    {s >= 117.3 && <div style={{ position: "absolute", right: 70, top: 70, width: 470, padding: "18px 22px", borderRadius: 18, background: "rgba(14,20,16,0.92)", borderLeft: `8px solid ${S.accent.green}`, boxShadow: "0 10px 30px rgba(0,0,0,0.5)", transform: `translateY(${(1 - prog(s, 117.3, 0.3, Easing.out(Easing.back(1.6)))) * -160}px)`, fontFamily: S.bold }}>
      <div style={{ fontSize: 20, fontWeight: 800, color: "#8fdc9c" }}>PAYMENT RECEIVED · now</div><div style={{ fontSize: 54, fontWeight: 900, color: S.accent.green }}>+$110.00</div>
      <div style={{ fontFamily: S.hand, fontSize: 26, color: "#fff" }}>every single month</div></div>}
  </AbsoluteFill>; };
