// Shots 3:37-7:32 (popcorn history, AMC numbers, captive audience, menu pricing, Dune bucket, ads, extras).
import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { clamp, eio, S, Cam } from "../../styles/stickstory/core";
import { INK, Layer, Glow, Title, Hand, pop, pr, rnd, useT } from "../../styles/stickstory/stickmanKit";
import { HERO, CLERK, OWNER, GUEST, Actor, standY, Ticket, Bucket, Cup, Coin, Stamp, Tag, Card, Arrow, Icon,
  LobbySet, Counter, DataSet, DarkSet, TheaterSet, VintageSet, Photo, HL, img } from "./sets";
import { AmcTable } from "./ShotsA";

export const B1: React.FC = () => { const s = useT(); const spin = interpolate(s, [219.0, 225.5], [0, -1440], { ...clamp, easing: eio }); const sep = pr(s, 222.2, 2.5);
  return <Cam keys={[{ t: 216.8, x: 960, y: 540, z: 1.0 }, { t: 225.9, x: 960, y: 540, z: 1.25 }]}>
    <DarkSet s={s} spot={0.6} />
    <Layer><Title x={960} y={170} size={74} s={s} t={217.2} color="#ffcf3f">SO WHERE'S THE PROFIT?</Title>
      <g transform={`translate(960,560) scale(${pop(s, 219.1)})`}><circle r={210} fill="#fff6dc" stroke={INK} strokeWidth={12} />{Array.from({ length: 12 }, (_, i) => <rect key={i} x={-5} y={-195} width={10} height={26} fill={INK} transform={`rotate(${i * 30})`} />)}
        <line x1={0} y1={0} x2={0} y2={-150} stroke={INK} strokeWidth={14} strokeLinecap="round" transform={`rotate(${spin})`} /><line x1={0} y1={0} x2={0} y2={-100} stroke="#e8344a" strokeWidth={14} strokeLinecap="round" transform={`rotate(${spin / 12})`} /><circle r={16} fill={INK} /></g>
      <Tag s={s} t={222.4} x={1460} y={620} text="1920s" c="#c9a46a" tc={INK} size={70} rot={6} />
      <rect width={1920} height={1080} fill="#c9a46a" opacity={sep * 0.55} /></Layer>
  </Cam>; };

export const B2: React.FC = () => { const s = useT();
  return <Cam keys={[{ t: 226.0, x: 960, y: 540, z: 1.12 }, { t: 230.6, x: 1100, y: 560, z: 1.05 }, { t: 236.1, x: 960, y: 540, z: 1.0 }]}>
    <VintageSet s={s} />
    <Layer><Actor x={1250} y={standY(105, 860)} R={105} L={{ ...OWNER, hoodie: ["#8a1020", "#6a0c18", "#a8182c"], tie: "#ffcf3f" }} poses={[[226, "idle"], [229.0, "point"]]} exprs={[[226, "neutral"], [229.0, "angry"]]} id="b2u" />
      <rect y={860} width={1920} height={220} fill="#8a1020" /><rect y={860} width={1920} height={20} fill="#ffcf3f" />
      <Card s={s} t={229.5} x={1500} y={420} w={380} h={200} fill="#fff6dc" rot={4}><g transform="translate(-100,0) scale(0.28)"><Bucket s={s} /></g><line x1={-160} y1={-70} x2={-40} y2={70} stroke="#e8344a" strokeWidth={14} strokeLinecap="round" /><text x={70} y={-10} fontFamily={S.bold} fontWeight={900} fontSize={44} textAnchor="middle" fill={INK}>NO</text><text x={70} y={45} fontFamily={S.bold} fontWeight={900} fontSize={34} textAnchor="middle" fill={INK}>POPCORN</text></Card>
      {s >= 230.3 && <g transform={`translate(420,760) scale(${pop(s, 230.3)})`}><rect x={-120} y={-160} width={240} height={200} rx={12} fill="#e8344a" stroke={INK} strokeWidth={8} /><rect x={-100} y={-140} width={200} height={120} fill="#fff7d6" stroke={INK} strokeWidth={6} />
        {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={-80 + rnd(i) * 160} cy={-40 - rnd(i + 3) * 70} r={12} fill="#fff" stroke={INK} strokeWidth={3} />)}{[-80, 80].map((x) => <circle key={x} cx={x} cy={60} r={36} fill="#2a2440" stroke={INK} strokeWidth={6} />)}</g>}
      <Hand x={420} y={480} size={46} s={s} t={231.0} color="#fff">"a messy street snack"</Hand>
      <Hand x={960} y={180} size={56} s={s} t={232.9} color="#fff6dc">luxury · plush carpets · silent films</Hand></Layer>
  </Cam>; };

export const B3: React.FC = () => { const s = useT(); const gray = s >= 240.2;
  return <Cam keys={[{ t: 236.0, x: 960, y: 540, z: 1.05 }, { t: 240.2, x: 960, y: 540, z: 1.12 }, { t: 240.5, x: 960, y: 540, z: 1.0 }, { t: 247.4, x: 960, y: 560, z: 1.12 }]}>
    <VintageSet s={s} gray={gray} />
    <Layer>{!gray ? <g><g transform={`translate(760,520) scale(${pop(s, 237.0)})`}><rect x={-240} y={-140} width={480} height={280} rx={16} fill="#2a2a30" stroke={INK} strokeWidth={8} />{Array.from({ length: 8 }, (_, i) => <rect key={i} x={-220 + i * 58} y={-125} width={36} height={22} fill="#fff6dc" />)}{Array.from({ length: 8 }, (_, i) => <rect key={i} x={-220 + i * 58} y={103} width={36} height={22} fill="#fff6dc" />)}
          <rect x={-180} y={-80} width={360} height={160} fill="#fff6dc" stroke={INK} strokeWidth={5} /></g>
        <path d={Array.from({ length: 40 }, (_, i) => `${i ? "L" : "M"}${1150 + i * 14},${520 + Math.sin(i * 0.9 + s * 10) * (30 + 30 * Math.sin(i * 0.3))}`).join(" ")} stroke="#ffcf3f" strokeWidth={10} fill="none" opacity={s >= 237.8 ? 1 : 0} />
        <Title x={1430} y={360} size={70} s={s} t={237.8} color="#ffcf3f">SOUND!</Title></g>
      : <g>{Array.from({ length: 9 }, (_, i) => <g key={i} transform={`translate(${200 + i * 120},${700 + (i % 2) * 6})`}><circle cy={-120} r={36} fill="#4a4a52" stroke={INK} strokeWidth={5} /><rect x={-34} y={-86} width={68} height={140} rx={16} fill="#3a3a42" stroke={INK} strokeWidth={5} /><rect x={-40} y={-160} width={80} height={16} rx={6} fill="#2a2a30" /></g>)}
        <rect y={860} width={1920} height={220} fill="#1e1e24" />
        <Title x={960} y={170} size={80} s={s} t={240.4} color="#e9eef3">THE GREAT DEPRESSION</Title>
        <g transform={`translate(1500,620) scale(${pop(s, 243.0) * 1.1})`}><path d="M-80,-120 L80,-120 L65,120 L-65,120 Z" fill="#fff6dc" stroke={INK} strokeWidth={8} />{[-1, 0, 1].map((k) => <rect key={k} x={k * 45 - 12} y={-120} width={24} height={240} fill="#e8344a" opacity={0.85} />)}
          {Array.from({ length: 6 }, (_, i) => <circle key={i} cx={-55 + i * 22} cy={-130 - (i % 2) * 16} r={20} fill="#fff6dc" stroke={INK} strokeWidth={4} />)}</g>
        <Tag s={s} t={244.6} x={1500} y={850} text="just a few ¢" c="#ffcf3f" tc={INK} size={52} />
        <Hand x={1500} y={380} size={46} s={s} t={245.9} color="#fff">an affordable treat</Hand></g>}</Layer>
  </Cam>; };

export const B4: React.FC = () => { const s = useT(); const z = interpolate(s, [247.3, 257.4], [1, 1.08], clamp);
  return <AbsoluteFill style={{ background: "#2a2440" }}><AbsoluteFill style={{ transform: `scale(${z})` }}>
    <Photo src={img("smithsonian.png")} x={700} y={500} w={1000} h={696} s={s} t={247.5} rot={-2} />
    <AbsoluteFill><svg width={1920} height={1080}><Tag s={s} t={248.3} x={1500} y={260} text="Andrew F. Smith" c="#ffcf3f" tc={INK} size={46} rot={3} />
      <Hand x={1500} y={340} size={36} s={s} t={248.7} color="#fff">food historian</Hand>
      <Card s={s} t={252.4} x={1460} y={640} w={640} h={330} rot={2}><text y={-80} fontFamily={S.hand} fontWeight={700} fontSize={44} textAnchor="middle" fill={INK}>theaters that embraced</text><text y={-20} fontFamily={S.hand} fontWeight={700} fontSize={44} textAnchor="middle" fill={INK}>popcorn weathered the crisis</text>
        <text y={40} fontFamily={S.hand} fontWeight={700} fontSize={44} textAnchor="middle" fill={INK}>far better</text><text y={115} fontFamily={S.bold} fontWeight={900} fontSize={70} textAnchor="middle" fill="#2fd17a">✓</text></Card></svg></AbsoluteFill>
  </AbsoluteFill></AbsoluteFill>; };

export const B5: React.FC = () => { const s = useT(); const g = pr(s, 261.8, 2.2, eio); const pie = pr(s, 267.9, 1.6, eio);
  return <Cam keys={[{ t: 257.4, x: 960, y: 540, z: 1.0 }, { t: 266.8, x: 760, y: 560, z: 1.08 }, { t: 268.0, x: 1300, y: 560, z: 1.15 }, { t: 273.2, x: 1300, y: 560, z: 1.18 }]}>
    <VintageSet s={s} />
    <Layer><rect width={1920} height={1080} fill="#3a4a2a" opacity={0.35} />
      <Title x={960} y={150} size={72} s={s} t={257.9} color="#fff6dc">WORLD WAR II</Title>
      <Card s={s} t={259.6} x={420} y={460} w={420} h={260} fill="#e9dcc0" rot={-4}><text y={-60} fontFamily={S.bold} fontWeight={900} fontSize={36} textAnchor="middle" fill="#8a1020">RATION BOOK</text>
        {Array.from({ length: 8 }, (_, i) => <rect key={i} x={-170 + (i % 4) * 88} y={-30 + Math.floor(i / 4) * 70} width={74} height={56} rx={6} fill="#fff" stroke={INK} strokeWidth={4} />)}<text y={130} fontFamily={S.bold} fontWeight={900} fontSize={32} textAnchor="middle" fill={INK}>SUGAR</text></Card>
      {s >= 260.6 && <g transform={`translate(420,760) scale(${pop(s, 260.6)})`}><rect x={-90} y={-40} width={180} height={80} rx={20} fill="#ff6fd8" stroke={INK} strokeWidth={7} /><text y={14} fontFamily={S.bold} fontWeight={900} fontSize={36} textAnchor="middle" fill={INK}>CANDY</text><line x1={-110} y1={-60} x2={110} y2={60} stroke="#e8344a" strokeWidth={16} strokeLinecap="round" /></g>}
      <g transform="translate(860,860)"><rect x={-70} y={-420 * g} width={140} height={420 * g} rx={10} fill="#ffcf3f" stroke={INK} strokeWidth={7} /><text y={60} fontFamily={S.bold} fontWeight={900} fontSize={34} textAnchor="middle" fill="#fff">POPCORN ▲</text></g>
      {s >= 267.9 && <g transform={`translate(1300,540) scale(${pop(s, 267.9)})`}><circle r={200} fill="#e9dcc0" stroke={INK} strokeWidth={8} />
        <path d={`M0,0 L0,-200 A200,200 0 ${pie * 0.55 > 0.5 ? 1 : 0} 1 ${Math.sin(pie * 0.55 * 2 * Math.PI) * 200},${-Math.cos(pie * 0.55 * 2 * Math.PI) * 200} Z`} fill="#e8344a" stroke={INK} strokeWidth={6} />
        <text y={280} fontFamily={S.hand} fontWeight={700} fontSize={44} textAnchor="middle" fill="#fff" stroke={INK} strokeWidth={4} paintOrder="stroke">eaten at the movies</text></g>}
      <Tag s={s} t={269.5} x={1300} y={300} text="OVER HALF · by 1945" c="#e8344a" size={42} />
      <Hand x={1300} y={1000} size={32} s={s} t={265.9} color="#fff6dc">source: Smithsonian</Hand></Layer>
  </Cam>; };

export const B6: React.FC = () => { const s = useT(); const lift = pr(s, 275.4, 1.2, eio);
  return <Cam keys={[{ t: 273.1, x: 960, y: 560, z: 1.0 }, { t: 280.9, x: 960, y: 520, z: 1.1 }]}>
    <DataSet s={s} c1="#ff7a3d" c2="#7a1f5e" />
    <Layer><g transform={`translate(960,${300 - lift * 40})`}><rect x={-360} y={-140} width={720} height={260} fill="#5a2a7a" stroke={INK} strokeWidth={9} /><rect x={-390} y={-80} width={780} height={90} rx={12} fill="#1c1030" stroke={INK} strokeWidth={8} />
        <text y={-20} fontFamily={S.bold} fontWeight={900} fontSize={50} textAnchor="middle" fill="#ffcf3f">CINEMA</text></g>
      <g transform={`translate(960,${720 - lift * 40})`}><path d="M-120,-60 Q-260,80 -200,220 L-60,40 Z" fill="#e8344a" stroke={INK} strokeWidth={7} opacity={lift} /><path d="M120,-60 Q260,80 200,220 L60,40 Z" fill="#e8344a" stroke={INK} strokeWidth={7} opacity={lift} />
        <g transform="scale(0.85)"><Bucket s={s} /></g><line x1={-80} y1={-140} x2={-160} y2={-280} stroke={INK} strokeWidth={14} strokeLinecap="round" /><line x1={80} y1={-140} x2={160} y2={-280} stroke={INK} strokeWidth={14} strokeLinecap="round" /></g>
      <Hand x={960} y={1000} size={52} s={s} t={275.4} color="#fff">it helped keep the business alive — and still does</Hand></Layer>
  </Cam>; };

export const B7: React.FC = () => { const s = useT();
  return <AbsoluteFill><AmcTable a={280.9} b={294.9} rows={[[287.6, 213], [292.2, 167], [293.4, 183]]} focusY={195} z0={1.1} />
    <AbsoluteFill><svg width={1920} height={1080}><Tag s={s} t={281.3} x={330} y={110} text="AMC · 2023" c="#ffcf3f" tc={INK} size={48} />
      <Tag s={s} t={289.6} x={1550} y={160} text="≈ $4.8 BILLION" c="#2fd17a" size={52} rot={3} />
      <Tag s={s} t={292.5} x={1500} y={880} text="tickets + food & drinks" c="#4b6ae0" size={40} rot={-2} /></svg></AbsoluteFill></AbsoluteFill>; };

// AMC 2023 (Selected Financial Data): admissions 2,690.5 / film exhibition 1,291.1; food & beverage 1,669.8 / F&B costs 315.3
export const B8: React.FC = () => { const s = useT(); const a = pr(s, 295.2, 0.8, eio), b = pr(s, 300.4, 0.8, eio), cutA = pr(s, 297.6, 0.7, eio), cutB = pr(s, 303.2, 0.7, eio);
  const H = 600, k = H / 2700;
  const Bar: React.FC<{ x: number; total: number; cost: number; g: number; c: number; label: string; costLabel: string; keep: string; tk: number }> = ({ x, total, cost, g, c, label, costLabel, keep, tk }) => <g>
    <rect x={x - 130} y={900 - total * k * g} width={260} height={total * k * g} rx={12} fill="#2fd17a" stroke={INK} strokeWidth={8} />
    <rect x={x - 130} y={900 - total * k * g} width={260} height={cost * k * c} rx={12} fill="#e8344a" stroke={INK} strokeWidth={8} />
    <text x={x} y={960} fontFamily={S.bold} fontWeight={900} fontSize={40} textAnchor="middle" fill="#fff">{label}</text>
    {c > 0.5 && <text x={x} y={900 - total * k + cost * k / 2 + 14} fontFamily={S.bold} fontWeight={900} fontSize={34} textAnchor="middle" fill="#fff" stroke={INK} strokeWidth={4} paintOrder="stroke">{costLabel}</text>}
    {s >= tk && <g transform={`translate(${x + 260},${900 - (total - cost) * k / 2}) scale(${pop(s, tk)})`}><text fontFamily={S.bold} fontWeight={900} fontSize={44} textAnchor="middle" fill="#2fd17a" stroke={INK} strokeWidth={5} paintOrder="stroke">{keep}</text></g>}</g>;
  return <Cam keys={[{ t: 294.9, x: 960, y: 540, z: 1.0 }, { t: 309.9, x: 960, y: 540, z: 1.06 }]}>
    <DataSet s={s} />
    <Layer><Title x={960} y={130} size={60} s={s} t={295.1}>WHAT EACH ONE REALLY LEAVES</Title>
      <Bar x={560} total={2690.5} cost={1291.1} g={a} c={cutA} label="TICKETS" costLabel="to studios" keep="keeps ≈ $1.4B" tk={298.9} />
      <Bar x={1260} total={1669.8} cost={315.3} g={b} c={cutB} label="FOOD & DRINKS" costLabel="cost" keep="keeps ≈ $1.35B" tk={305.0} />
      <Tag s={s} t={303.6} x={1260} y={230} text="cost ≈ 19¢ per $1" c="#ffcf3f" tc={INK} size={40} rot={3} />
      <Hand x={960} y={1040} size={34} s={s} t={296.0} color="#d8cdf5">AMC 2023, Selected Financial Data (gross, before rent, payroll & operations)</Hand></Layer>
  </Cam>; };

export const B9: React.FC = () => { const s = useT(); const cols = ["#5fb3ff", "#ff7a9a", "#7ad67a", "#c39bff", "#ffd36b"];
  return <Cam keys={[{ t: 309.8, x: 960, y: 540, z: 1.0 }, { t: 320.4, x: 900, y: 560, z: 1.08 }, { t: 320.8, x: 1150, y: 520, z: 1.25 }, { t: 325.5, x: 1150, y: 520, z: 1.3 }]}>
    <LobbySet s={s} />
    <Layer>{cols.map((c, i) => <Actor key={i} x={150 + i * 130 + Math.sin(s * 2 + i) * 4} y={standY(70, 880)} R={70} L={GUEST(c, (["swoop", "bob", "spiky", "bald", "bob"] as const)[i])} poses={[[309, "idle"]]} exprs={[[309, i % 2 ? "happy" : "neutral"]]} rim="#ffd36b" id={`b9g${i}`} />)}
      <Actor x={1700} y={standY(90, 700)} R={90} L={OWNER} poses={[[309.8, "idle"], [319.8, "shrug"]]} exprs={[[309.8, "smirk"], [319.8, "laugh"]]} rim="#ffd36b" id="b9o" /></Layer>
    <Counter x={980} w={940} />
    <Layer><Title x={960} y={110} size={60} s={s} t={310.3} color="#fff">CONCESSIONS CARRY THE WEIGHT</Title>
      <Arrow s={s} t={320.6} x1={1500} y1={400} x2={820} y2={640} c="#ffcf3f" bend={-160} /><Tag s={s} t={321.1} x={1200} y={330} text="the line they want you in" c="#ffcf3f" tc={INK} size={40} />
      {Array.from({ length: Math.floor(Math.max(0, s - 316.6) * 3) }, (_, i) => i < 10 ? <g key={i} transform={`translate(${1250 + (i % 5) * 80},${640 - Math.floor(i / 5) * 60}) scale(${pop(s, 316.6 + i / 3)})`}><Coin r={30} /></g> : null)}</Layer>
  </Cam>; };

export const B10: React.FC = () => { const s = useT();
  return <Cam keys={[{ t: 325.4, x: 960, y: 540, z: 1.0 }, { t: 334.5, x: 960, y: 540, z: 1.08 }]} shake={[{ t: 328.8, amp: 8, dur: 0.3 }]}>
    <DataSet s={s} c1="#e8344a" c2="#5a0a1e" />
    <Layer><Actor x={520} y={standY(110, 1000)} R={110} L={HERO} poses={[[325.4, "idle"], [328.6, "point"]]} exprs={[[325.4, "happy"]]} rim="#ffc0c8" id="b10" />
      <rect y={1000} width={1920} height={80} fill="#5a0a1e" />
      {s >= 328.8 && <g transform={`translate(1200,480) scale(${pop(s, 328.8)})`}><rect x={-300} y={-80} width={600} height={160} rx={40} fill="#fff" stroke={INK} strokeWidth={10} /><text y={26} fontFamily={S.bold} fontWeight={900} fontSize={76} textAnchor="middle" fill="#e8344a">SUBSCRIBE</text>
        <g transform={`translate(380,0) rotate(${Math.sin(s * 12) * 12})`}><path d="M-40,26 Q-40,-44 0,-46 Q40,-44 40,26 L52,38 L-52,38 Z" fill="#ffcf3f" stroke={INK} strokeWidth={7} /><circle cy={50} r={11} fill="#ffcf3f" stroke={INK} strokeWidth={5} /></g></g>}
      <Hand x={1200} y={720} size={50} s={s} t={330.6} color="#fff">more hidden revenue streams ahead</Hand></Layer>
  </Cam>; };

export const B11: React.FC = () => { const s = useT(); const cage = pr(s, 344.3, 0.8, eio);
  return <Cam keys={[{ t: 334.5, x: 960, y: 540, z: 1.0 }, { t: 344.0, x: 960, y: 540, z: 1.05 }, { t: 344.4, x: 960, y: 520, z: 1.25 }, { t: 346.1, x: 960, y: 520, z: 1.28 }]} shake={[{ t: 344.3, amp: 12, dur: 0.4 }]}>
    <DarkSet s={s} spot={0.6} />
    <Layer>{s < 341.6 ? <g><Title x={960} y={200} size={60} s={s} t={337.6} color="#fff">WHY NOT CHEAPER?</Title>
        <g transform="translate(960,560)"><line x1={-400} y1={0} x2={400} y2={0} stroke="#fff" strokeWidth={12} strokeLinecap="round" /><circle cx={interpolate(s, [339.3, 340.4], [300, -300], clamp)} r={40} fill="#ffcf3f" stroke={INK} strokeWidth={7} />
          <text x={-400} y={80} fontFamily={S.bold} fontWeight={900} fontSize={34} fill="#2fd17a">LOW PRICE</text><text x={400} y={80} fontFamily={S.bold} fontWeight={900} fontSize={34} textAnchor="end" fill="#e8344a">HIGH PRICE</text></g>
        <Hand x={960} y={760} size={52} s={s} t={340.5} color="#ffcf3f">...and sell more?</Hand></g>
      : <g><Title x={960} y={200} size={88} s={s} t={344.3} color="#ffcf3f">A CAPTIVE AUDIENCE</Title>
        <Actor x={960} y={standY(100, 900)} R={100} L={HERO} poses={[[341.6, "idle"], [344.3, "headGrab"]]} exprs={[[341.6, "neutral"], [344.3, "worried"]]} rim="#ffe7a0" id="b11" prop={<g transform="scale(0.35)"><Bucket s={s} /></g>} />
        <rect y={900} width={1920} height={180} fill="#120828" />
        {Array.from({ length: 9 }, (_, i) => <rect key={i} x={640 + i * 80} y={300 + (1 - cage) * -700} width={18} height={600} rx={9} fill="#9aa3ad" stroke={INK} strokeWidth={5} />)}
        <rect x={620} y={290 + (1 - cage) * -700} width={680} height={24} rx={10} fill="#9aa3ad" stroke={INK} strokeWidth={5} /></g>}</Layer>
  </Cam>; };

export const B12: React.FC = () => { const s = useT();
  return <Cam keys={[{ t: 346.0, x: 960, y: 540, z: 1.0 }, { t: 356.0, x: 760, y: 540, z: 1.1 }, { t: 356.4, x: 1300, y: 540, z: 1.12 }, { t: 367.2, x: 1200, y: 540, z: 1.0 }]}>
    <DataSet s={s} c1="#2fb8a8" c2="#0f3a4a" />
    <Layer><g transform={`translate(560,560) scale(${pop(s, 346.4)})`}><rect x={-160} y={-120} width={320} height={240} fill="#5a2a7a" stroke={INK} strokeWidth={8} /><rect x={-180} y={-160} width={360} height={60} rx={10} fill="#1c1030" stroke={INK} strokeWidth={7} /><text y={-118} fontFamily={S.bold} fontWeight={900} fontSize={34} textAnchor="middle" fill="#ffcf3f">CINEMA</text>
        <circle r={330} fill="none" stroke="#fff" strokeWidth={6} strokeDasharray="20 16" opacity={0.6} /></g>
      {s >= 349.4 && <g transform={`translate(260,300) scale(${pop(s, 349.4)})`}><Icon k="store" sz={1.4} /><line x1={-80} y1={-80} x2={80} y2={80} stroke="#e8344a" strokeWidth={14} strokeLinecap="round" /><line x1={80} y1={-80} x2={-80} y2={80} stroke="#e8344a" strokeWidth={14} strokeLinecap="round" /></g>}
      <Hand x={260} y={440} size={40} s={s} t={349.6} color="#fff">no store next door</Hand>
      <Card s={s} t={355.1} x={560} y={900} w={520} h={130} fill="#fff" rot={-2}><text y={16} fontFamily={S.bold} fontWeight={900} fontSize={42} textAnchor="middle" fill="#e8344a">NO OUTSIDE FOOD</text></Card>
      {s >= 357.8 && <g><g transform={`translate(1240,420) scale(${pop(s, 357.8) * 1.6})`}><Icon k="water" /></g><Tag s={s} t={358.6} x={1240} y={600} text="$$$" c="#e8344a" size={50} />
        <g transform={`translate(1560,330) scale(${pop(s, 360.0)})`}><Icon k="plane" sz={1.2} /></g><g transform={`translate(1600,560) scale(${pop(s, 360.7)})`}><Icon k="stadium" sz={1.2} /></g></g>}
      <Tag s={s} t={362.3} x={1380} y={820} text="convenience + exclusivity" c="#ffcf3f" tc={INK} size={40} rot={2} /></Layer>
  </Cam>; };

export const B13: React.FC = () => { const s = useT(); const choose = s >= 378.0;
  return <Cam keys={[{ t: 367.1, x: 960, y: 540, z: 1.0 }, { t: 379.2, x: 960, y: 540, z: 1.06 }, { t: 379.6, x: 960, y: 600, z: 1.2 }, { t: 384.3, x: 960, y: 600, z: 1.22 }]}>
    <LobbySet s={s} boards={false} />
    <Layer><Title x={960} y={140} size={64} s={s} t={368.4}>THE MENU TRICK</Title>
      <g transform={`translate(640,560) scale(${pop(s, 369.7) * 0.75})`}><Bucket s={s} /></g><Tag s={s} t={370.2} x={640} y={800} text="MEDIUM $8.50" c="#9aa3ad" size={40} />
      <g transform={`translate(1280,540) scale(${pop(s, 369.9) * 1.0})`}><Bucket s={s} /></g><Tag s={s} t={370.6} x={1280} y={800} text="LARGE $9.50" c="#2fd17a" size={44} rot={3} />
      <Tag s={s} t={371.7} x={960} y={330} text="only +$1" c="#ffcf3f" tc={INK} size={56} />
      {s >= 374.8 && <g transform={`translate(1560,360) scale(${pop(s, 374.8)})`}><Icon k="refill" sz={1.2} /><text y={110} fontFamily={S.hand} fontWeight={700} fontSize={40} textAnchor="middle" fill="#fff" stroke={INK} strokeWidth={4} paintOrder="stroke">free refills</text></g>}
      {choose && <text x={1280} y={260} fontFamily={S.bold} fontWeight={900} fontSize={110} textAnchor="middle" fill="#2fd17a" stroke={INK} strokeWidth={8} paintOrder="stroke" transform={`translate(1280 260) scale(${pop(s, 378.0)}) translate(-1280 -260)`}>✓</text>}
      {s >= 380.3 && <g><g transform={`translate(760,960) scale(${pop(s, 380.3)})`}><Coin r={30} label="¢" c="#c9853a" /></g><text x={960} y={980} fontFamily={S.bold} fontWeight={900} fontSize={60} textAnchor="middle" fill="#fff" stroke={INK} strokeWidth={6} paintOrder="stroke">vs</text>
        <g transform={`translate(1160,960) scale(${pop(s, 383.0) * 1.2})`}><Coin r={40} label="$1" /></g></g>}</Layer>
  </Cam>; };

export const B14: React.FC = () => { const s = useT(); const z = interpolate(s, [384.2, 397.6], [1, 1.08], clamp);
  return <AbsoluteFill style={{ background: "#3a2a1a" }}><AbsoluteFill style={{ transform: `scale(${z})` }}>
    <Photo src={img("dune.jpg")} x={760} y={520} w={1080} h={720} s={s} t={384.4} rot={-2} />
    <AbsoluteFill><svg width={1920} height={1080}><Title x={960} y={110} size={60} s={s} t={384.6} color="#ffcf3f">THE BUCKET IS THE PRODUCT</Title>
      <Tag s={s} t={388.0} x={1560} y={300} text="Dune: Part Two · 2024" c="#c98b5a" tc={INK} size={40} rot={4} />
      <Tag s={s} t={392.4} x={1560} y={420} text="WENT VIRAL" c="#ff6fd8" size={48} rot={-3} />
      <Card s={s} t={395.3} x={1560} y={680} w={420} h={240} rot={3}><text y={-50} fontFamily={S.bold} fontWeight={900} fontSize={40} textAnchor="middle" fill="#4b6ae0">resold on eBay</text><text y={40} fontFamily={S.bold} fontWeight={900} fontSize={70} textAnchor="middle" fill="#2fd17a">$100s</text></Card></svg></AbsoluteFill>
  </AbsoluteFill></AbsoluteFill>; };

export const B15: React.FC = () => { const s = useT();
  return <Cam keys={[{ t: 397.6, x: 960, y: 540, z: 1.0 }, { t: 406.3, x: 960, y: 540, z: 1.1 }]}>
    <Layer><rect width={1920} height={1080} fill="#1f4f9a" />{Array.from({ length: 40 }, (_, i) => <line key={i} x1={i * 50} y1={0} x2={i * 50} y2={1080} stroke="#fff" strokeWidth={1.5} opacity={0.2} />)}{Array.from({ length: 22 }, (_, i) => <line key={i} x1={0} y1={i * 50} x2={1920} y2={i * 50} stroke="#fff" strokeWidth={1.5} opacity={0.2} />)}
      <Title x={960} y={150} size={64} s={s} t={397.8} color="#fff">NOT AN ACCIDENT</Title>
      {[[400.3, 600, 520, "large = +$1"], [401.0, 960, 460, "combo deals"], [401.6, 1320, 520, "refills"]].map(([t, x, y, l], i) => <g key={i}><rect x={(x as number) - 150} y={(y as number) - 60} width={300} height={120} rx={10} fill="none" stroke="#fff" strokeWidth={5} strokeDasharray="14 10" opacity={s >= (t as number) ? 1 : 0} />
        <Hand x={x as number} y={(y as number) + 14} size={42} s={s} t={t as number} color="#fff">{l as string}</Hand></g>)}
      <Tag s={s} t={402.7} x={960} y={760} text="engineered to capture margin" c="#ffcf3f" tc={INK} size={50} />
      <Hand x={960} y={880} size={44} s={s} t={404.2} color="#d8e6ff">when you're already inside and ready to spend</Hand></Layer>
  </Cam>; };

const AdScreen: React.FC<{ s: number }> = ({ s }) => { const k = Math.floor((s - 409) / 2.4) % 3;
  return <g><rect width={1180} height={500} fill={["#e8344a", "#2fb8a8", "#4b6ae0"][Math.max(0, k)]} />
    {k === 0 && <g><text x={590} y={160} fontFamily={S.bold} fontWeight={900} fontSize={80} textAnchor="middle" fill="#fff">FIZZY COLA</text><g transform="translate(590,330) scale(1.1)"><Cup color="#fff" /></g></g>}
    {k === 1 && <g><text x={590} y={150} fontFamily={S.bold} fontWeight={900} fontSize={80} textAnchor="middle" fill="#fff">NEW CAR!</text><rect x={390} y={260} width={400} height={110} rx={40} fill="#ffcf3f" stroke={INK} strokeWidth={8} />{[460, 720].map((x) => <circle key={x} cx={x} cy={380} r={40} fill="#2a2440" stroke={INK} strokeWidth={7} />)}</g>}
    {k === 2 && <g><text x={590} y={200} fontFamily={S.bold} fontWeight={900} fontSize={70} textAnchor="middle" fill="#fff">COMING SOON</text><text x={590} y={300} fontFamily={S.hand} fontWeight={700} fontSize={56} textAnchor="middle" fill="#ffcf3f">(trailer)</text></g>}</g>; };
export const B16: React.FC = () => { const s = useT();
  return <Cam keys={[{ t: 406.2, x: 960, y: 540, z: 1.0 }, { t: 417.4, x: 960, y: 420, z: 1.12 }, { t: 426.5, x: 960, y: 480, z: 1.06 }, { t: 429.7, x: 960, y: 540, z: 1.0 }]}>
    <TheaterSet s={s} fill={0.6} screen={<AdScreen s={s} />} />
    <Layer><Title x={960} y={660} size={64} s={s} t={406.6} color="#ffcf3f">THEY SELL YOUR ATTENTION</Title>
      <Tag s={s} t={411.4} x={300} y={180} text="ads + previews" c="#ff6fd8" size={40} rot={-4} />
      <Tag s={s} t={417.6} x={1620} y={170} text="National CineMedia" c="#4b6ae0" size={38} rot={4} />
      {s >= 424.1 && <g transform={`translate(1640,420) scale(${pop(s, 424.1)})`}><Icon k="lock" sz={1.3} /><text y={110} fontFamily={S.hand} fontWeight={700} fontSize={38} textAnchor="middle" fill="#fff" stroke={INK} strokeWidth={4} paintOrder="stroke">can't skip</text></g>}
      {s >= 426.8 && <g><Arrow s={s} t={426.8} x1={960} y1={600} x2={1480} y2={760} c="#ffcf3f" bend={40} /><g transform={`translate(1600,780) scale(${pop(s, 428.3) * 0.6})`}><Ticket /></g></g>}</Layer>
  </Cam>; };

export const B17: React.FC = () => { const s = useT();
  const items: [number, string, string][] = [[433.3, "imax", "premium formats"], [434.0, "dolby", ""], [435.1, "recliner", "recliner seats"], [436.6, "party", "private events"], [439.9, "card", "AMC Stubs A-List"]];
  return <Cam keys={[{ t: 429.6, x: 960, y: 540, z: 1.0 }, { t: 444.7, x: 960, y: 540, z: 1.08 }]}>
    <DataSet s={s} c1="#7a3ae0" c2="#22104a" />
    <Layer><Title x={960} y={150} size={64} s={s} t={429.9}>MORE REVENUE BOOSTERS</Title>
      {items.map(([t, k, l], i) => s >= t ? <g key={k} transform={`translate(${280 + i * 340},${540}) scale(${pop(s, t)})`}><circle r={120} fill="#fff6dc" stroke={INK} strokeWidth={8} /><Icon k={k} sz={1.3} />
        <text y={190} fontFamily={S.hand} fontWeight={700} fontSize={36} textAnchor="middle" fill="#fff" stroke={INK} strokeWidth={4} paintOrder="stroke">{l}</text></g> : null)}
      <Hand x={1640} y={820} size={40} s={s} t={441.4} color="#ffcf3f">more visits offset the monthly fee</Hand></Layer>
  </Cam>; };

export const B18: React.FC = () => { const s = useT(); const m = interpolate(s, [446.8, 449.5], [0.15, 0.9], clamp);
  return <Cam keys={[{ t: 444.6, x: 960, y: 560, z: 1.05 }, { t: 452.1, x: 960, y: 560, z: 1.15 }]}>
    <DarkSet s={s} spot={0.6} />
    <Layer><Title x={960} y={170} size={64} s={s} t={444.8} color="#ffcf3f">REVENUE PER GUEST</Title>
      <g transform="translate(960,640)"><path d="M-300,0 A300,300 0 0 1 300,0" fill="none" stroke="#3a2a5a" strokeWidth={50} /><path d="M-300,0 A300,300 0 0 1 300,0" fill="none" stroke="#2fd17a" strokeWidth={50} strokeDasharray={942} strokeDashoffset={942 * (1 - m)} />
        <line x1={0} y1={0} x2={-Math.cos(m * Math.PI) * 240} y2={-Math.sin(m * Math.PI) * 240} stroke="#fff" strokeWidth={14} strokeLinecap="round" /><circle r={24} fill="#fff" stroke={INK} strokeWidth={6} /></g>
      <Hand x={960} y={820} size={46} s={s} t={448.4} color="#fff">because a ticket alone runs on tight margins</Hand></Layer>
  </Cam>; };
