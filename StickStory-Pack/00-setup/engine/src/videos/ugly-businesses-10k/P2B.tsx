// Part 2 · #2 TRASH CAN CLEANING (119.6 - 212.8 s).
import React from "react";
import { AbsoluteFill, Easing, interpolate, random } from "remotion";
import { Cam, clamp, prog, S, useSec } from "../../styles/stickstory/core";
import { Sparkle, Tag } from "../../styles/stickstory/fx";
import { Cash, TrashBin } from "./Icons";
import { Apartment, CalendarIcon, CleanRig, ForSale, LockIcon } from "./Icons2";
import { Big, Caption, money, NumberCard, PopIn, PriceTag, ProTip, Scorecard, Stage, Street, svgAbs, TownMap } from "./Kit2";

export const B1: React.FC = () => <NumberCard n={2} title="TRASH CAN CLEANING" t={119.8} c="#5fbf5a" bg={["#123a1a", "#020803"]} icon={<TrashBin />} />;

// ---------- B2 curb: stinky bin, rig arrives, clean ----------
export const B2: React.FC = () => { const { s } = useSec();
  const rig = (t: number) => interpolate(t, [126.6, 127.7], [2400, 1120], { ...clamp, easing: Easing.out(Easing.cubic) });
  return <AbsoluteFill style={{ background: "#3b4f8a" }}>
    <Cam keys={[{ t: 122.0, x: 760, y: 620, z: 1.9 }, { t: 125.9, x: 770, y: 630, z: 2.0 }, { t: 126.6, x: 900, y: 700, z: 1.35 }, { t: 131.4, x: 910, y: 700, z: 1.4 }]}>
      <Street dawn bins={[{ x: 380 }, { x: 760, lid: 122.4, clean: 129.5, sc: 0.95 }, { x: 1700 }]} rig={rig} rigSpray={s > 128.9 && s < 130.2}
        danny={{ x: 760, y: 640, R: 78, pose: [{ t: 0, p: "idle" }, { t: 124.4, p: "recoil", stiff: 240 }, { t: 125.6, p: "shrug" }, { t: 129.6, p: "point" }], expr: [{ t: 0, e: "neutral" }, { t: 123.3, e: "worried" }, { t: 124.4, e: "shock" }, { t: 129.6, e: "happy" }] }} />
      <svg width={1920} height={1080} style={svgAbs}>
        {s > 128.9 && s < 130.4 && Array.from({ length: 14 }, (_, i) => { const ph = (s * 2.4 + i / 14) % 1; return <circle key={i} cx={1000 - ph * 220} cy={760 - Math.sin(ph * Math.PI) * 80 + (i % 3) * 8} r={6 + ph * 6} fill="#bfe8ff" opacity={1 - ph} />; })}
        <Sparkle x={790} y={660} t={129.6} size={50} /><Sparkle x={720} y={720} t={129.8} size={34} color={S.accent.cyan} />
      </svg>
    </Cam>
    <Caption x={960} y={80} t={122.4} t2={125.9} text="your trash bin… in July" size={64} />
    <Caption x={960} y={80} t={126.6} t2={131.0} text="hot water + pressure wand, right at the curb" size={56} color={S.accent.cyan} />
  </AbsoluteFill>; };

// ---------- B3 timing: garbage truck, then the rig ----------
const BINS = [250, 650, 1000, 1650, 1950];
const rigX = (t: number) => interpolate(t, [144.0, 147.6], [-450, 2350], clamp);
const cleanAt = (x: number) => 144.0 + (x + 450) / 2800 * 3.6;
export const B3: React.FC = () => { const { s } = useSec();
  const truck = s < 138 ? [-500, 2500, 133.2, 135.8] as [number, number, number, number] : [-500, 2500, 141.3, 143.6] as [number, number, number, number];
  return <AbsoluteFill style={{ background: "#3b4f8a" }}>
    <Cam keys={[{ t: 131.0, x: 1000, y: 560, z: 1.0 }, { t: 147.9, x: 1000, y: 570, z: 1.06 }]}>
      <Street dawn bins={BINS.map((x) => ({ x, clean: cleanAt(x) }))} truck={truck} rig={(t) => t > 143.9 ? rigX(t) : null} rigSpray>
        {BINS.map((x, i) => <Sparkle key={i} x={x + 10} y={680} t={cleanAt(x)} size={36} />)}
      </Street>
    </Cam>
    <Caption x={960} y={60} t={131.4} t2={138.8} text="THE TRICK: TIMING" size={70} color={S.accent.gold} />
    <Caption x={960} y={150} t={135.6} t2={138.8} text="bins empty + already at the curb" size={52} />
    <Tag x={70} y={70} text="6:30 AM" sub="DANNY'S MORNING" t={139.3} cps={18} color={S.accent.gold} size={44} />
    <Caption x={960} y={140} t={143.2} t2={147.6} text="+10 minutes later…" size={60} color={S.accent.cyan} />
  </AbsoluteFill>; };

// ---------- B4 price ----------
export const B4: React.FC = () => <Stage c1="#163a20" c2="#020803"><svg width={1920} height={1080} style={svgAbs}>
  <PriceTag x={1060} y={600} t={147.9} main="$15–35" sub="most charge $25–30" subT={152.0} w={760} size={120} ringT={149.0} c="#2b8a3e" />
  <PopIn x={360} y={640} t={148.3} sc={1.5}><TrashBin clean /></PopIn>
</svg><Caption x={1060} y={860} t={150.6} text="per bin, per month" size={52} color="#bfeec8" /></Stage>;

// ---------- B5 volume ----------
export const B5: React.FC = () => { const { s } = useSec(); const n = Math.floor(interpolate(s, [156.3, 160.7], [0, 350], { ...clamp, easing: Easing.in(Easing.quad) }));
  return <Stage c1="#14301c" c2="#020803">
    <svg width={1920} height={1080} style={svgAbs}>{Array.from({ length: n }, (_, i) => { const c = i % 35, r = Math.floor(i / 35); const x = 170 + c * 46, y = 980 - r * 62;
      return <g key={i} transform={`translate(${x},${y})`}><rect x={-15} y={-34} width={30} height={40} rx={3} fill="#3a8fd6" stroke="#17110d" strokeWidth={3} /><rect x={-18} y={-42} width={36} height={10} rx={3} fill="#5aa9ea" stroke="#17110d" strokeWidth={3} /></g>; })}</svg>
    <Caption x={960} y={50} t={155.1} t2={159.4} text="BUT LOOK AT THE VOLUME" size={66} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 200, textAlign: "center", fontFamily: S.bold, fontWeight: 900, fontSize: 110, color: "#fff", textShadow: "0 8px 0 #000" }}>{n} <span style={{ fontSize: 60 }}>bins</span></div>
    <Big y={40} t={159.6} size={110} color={S.accent.gold}>300–400 BINS</Big>
    <Caption x={960} y={330} t={161.2} text="on subscription" size={60} color={S.accent.cyan} />
  </Stage>; };

// ---------- B6a the money split ----------
export const B6a: React.FC = () => { const { s } = useSec(); const W = 1400, x0 = 260; const cut = prog(s, 166.4, 0.7, Easing.inOut(Easing.cubic));
  const chunks = [["water", "#47d7ff"], ["fuel", "#ff922b"], ["wastewater", "#9b6bff"], ["insurance", "#ff6b6b"]];
  return <Stage c1="#14301c" c2="#020803">
    <Caption x={960} y={80} t={163.7} text="100 customers…" size={64} />
    <svg width={1920} height={1080} style={svgAbs}>
      {s >= 165.0 && <g opacity={prog(s, 165.0, 0.25)}>
        <rect x={x0} y={420} width={W * 0.2} height={160} rx={12} fill={s > 167.2 ? "#ff5a4a" : S.accent.green} stroke="#17110d" strokeWidth={6} />
        {chunks.map(([lab, c], i) => { const cw = W * 0.2; const x = x0 + W * 0.2 + i * cw; const fly = cut * (1 + i * 0.15);
          return <g key={i} transform={`translate(${x + fly * 60 * (i - 1)},${420 - fly * (260 + i * 40)}) rotate(${fly * (i % 2 ? 18 : -14)})`} opacity={1 - prog(s, 167.6, 0.4)}>
            <rect x={0} y={0} width={cw} height={160} rx={12} fill={S.accent.green} stroke="#17110d" strokeWidth={6} />
            {cut > 0.2 && <text x={cw / 2} y={-20} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={44} fill={c}>{lab}</text>}</g>; })}
      </g>}
    </svg>
    {s >= 165.2 && <div style={{ position: "absolute", left: x0, top: 610, fontFamily: S.bold, fontWeight: 900, fontSize: 72, color: S.accent.green, opacity: 1 - prog(s, 167.0, 0.3) }}>${money(s, 165.2, 166.0, 0, 3500)} IN / month</div>}
    {s >= 167.3 && <div style={{ position: "absolute", left: x0, top: 610, fontFamily: S.bold, fontWeight: 900, fontSize: 72, color: "#ff5a4a", opacity: prog(s, 167.3, 0.25) }}>$500–1,000 LEFT</div>}
    <Caption x={1300} y={860} t={168.8} text="after costs" size={56} color="#ffb3a8" />
  </Stage>; };

// ---------- B6b barely used rig for sale ----------
export const B6b: React.FC = () => { const { s } = useSec();
  return <Stage c1="#2a1f14" c2="#070402"><svg width={1920} height={1080} style={svgAbs}>
    <PopIn x={980} y={700} t={170.9} sc={2.0}><CleanRig /></PopIn>
    {s > 173 && Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${700 + i * 110},${560 + (i % 2) * 30} q20,-30 40,0`} stroke="#cfc4b4" strokeWidth={3} fill="none" opacity={0.5 * prog(s, 173 + i * 0.1, 0.3)} />)}
    <PopIn x={1500} y={560} t={173.8} sc={1.15} rot={14}><ForSale text="FOR SALE" sub="barely used" /></PopIn>
  </svg>
    <Big y={120} t={174.6} size={130} color="#ff5a4a" stroke="#2a0303">$30,000 rig</Big>
    <Caption x={960} y={900} t={175.9} text="…a few months later" size={60} color="#ffb3a8" />
  </Stage>; };

// ---------- B7a winners: whole neighbourhoods ----------
export const B7a: React.FC = () => { const { s } = useSec();
  return <AbsoluteFill>
    <TownMap state={(i) => { const row = Math.floor(i / 12); const t = 179.8 + row * 0.18 + (i % 12) * 0.015; const st = Math.floor(row / 2); const g = s > 183.3 + st * 0.5 && s < 185.5 + st * 0.0 ? 1 : 0; return { lit: prog(s, t, 0.2), gold: g }; }}>
      <PopIn x={300} y={150} t={180.7} sc={0.7}><Apartment /></PopIn>
      <PopIn x={1620} y={150} t={182.0} sc={0.7}><Apartment /></PopIn>
      <PopIn x={960} y={560} t={185.6} sc={1.3}><CalendarIcon label="TRASH DAY" circle /></PopIn>
    </TownMap>
    <Caption x={960} y={40} t={177.8} t2={179.6} text="HOW DO THE WINNERS DO IT?" size={64} color={S.accent.gold} />
    <Caption x={960} y={40} t={179.8} text="sign WHOLE neighbourhoods" size={64} color={S.accent.green} />
    <Caption x={300} y={260} t={180.9} text="HOAs" size={48} /><Caption x={1620} y={260} t={182.2} text="apartments" size={48} />
    <Caption x={960} y={980} t={183.3} text="one street at a time · same trash day" size={54} />
  </AbsoluteFill>; };

// ---------- B7b pro tip: annual plan ----------
export const B7b: React.FC = () => <ProTip t={186.8} lines={[{ t: 187.7, text: "sell an ANNUAL plan" }, { t: 189.2, text: "paid up front", c: S.accent.gold }, { t: 190.6, text: "✓ you get the cash early", c: S.accent.green }, { t: 192.1, text: "✓ they can't quit after one summer", c: S.accent.green }]}>
  <PopIn x={1660} y={380} t={190.9} sc={1.8}><g>{[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(0,${-i * 30})`}><Cash /></g>)}</g></PopIn>
  <PopIn x={1660} y={720} t={192.8} sc={0.75}><LockIcon /></PopIn>
</ProTip>;

// ---------- B8 scorecard ----------
export const B8: React.FC = () => <Scorecard n={2} t0={194.6} rows={[{ t: 196.2, noteT: 197.0, fill: 3, note: "medium (rig)" }, { t: 199.5, noteT: 201.1, fill: 4, note: "very high" }, { t: 202.8, noteT: 204.5, fill: 4, note: "hard" }]}
  expr={[{ t: 0, e: "happy" }, { t: 199.5, e: "worried" }, { t: 204.5, e: "focused" }]} />;

// ---------- B9 density ----------
const CLUSTER = [3, 4, 5, 6, 7, 8, 15, 16, 17, 18, 19, 20];
export const B9: React.FC = () => { const { s } = useSec();
  return <AbsoluteFill>
    <Cam keys={[{ t: 207.4, x: 960, y: 540, z: 1.0 }, { t: 213.0, x: 960, y: 330, z: 1.5 }]}>
      <TownMap dim={prog(s, 207.8, 0.5)} state={(i) => ({ gold: CLUSTER.includes(i) ? prog(s, 208.0 + CLUSTER.indexOf(i) * 0.04, 0.2) : 0 })} />
    </Cam>
    <Big y={80} t={208.8} size={150} color={S.accent.gold}>DENSITY</Big>
    <Caption x={960} y={900} t={210.9} text="= real recurring money" size={66} color={S.accent.green} />
  </AbsoluteFill>; };
