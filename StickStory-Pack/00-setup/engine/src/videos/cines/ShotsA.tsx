// Shots 0:00-3:37 (Friday night, the printer analogy, where the $11 goes).
import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { clamp, eio, eout, S, Cam } from "../../styles/stickstory/core";
import { INK, Layer, Glow, Title, Hand, pop, pr, rnd, useT } from "../../styles/stickstory/stickmanKit";
import { HERO, FRIEND, CLERK, STUDIO, OWNER, Actor, standY, Ticket, Bucket, Cup, Coin, Bill, Printer, Cartridge, Stamp, Tag, Card, Arrow,
  NightSet, NightFloor, LobbySet, Counter, DataSet, DarkSet, StudioSet, Photo, HL, img, Icon } from "./sets";

const walkX = (s: number, a: number, b: number, x0: number, x1: number) => interpolate(s, [a, b], [x0, x1], { ...clamp, easing: eio });
const bob = (s: number, a: number, b: number) => (s > a && s < b ? Math.abs(Math.sin(s * 10)) * -10 : 0);

export const A1: React.FC = () => { const s = useT(); const w = walkX(s, 1.4, 3.3, -250, 640); const b = bob(s, 1.4, 3.3); const tk = pr(s, 3.6, 0.6, eio);
  return <Cam keys={[{ t: 0, x: 960, y: 520, z: 1.0 }, { t: 3.3, x: 990, y: 540, z: 1.08 }, { t: 3.9, x: 1060, y: 600, z: 1.45 }, { t: 7.8, x: 1080, y: 600, z: 1.55 }]} shake={[{ t: 3.9, amp: 10, dur: 0.3 }]}>
    <NightSet s={s} />
    <Layer><Actor x={w} y={720 + b} R={88} L={FRIEND} poses={[[0, "idle"], [5.0, "shrug"]]} exprs={[[0, "happy"]]} rim="#ff6fd8" id="a1f" />
      <Actor x={w + 170} y={715 + b} R={92} L={HERO} poses={[[0, "idle"], [3.5, "point"], [5, "holdLook"]]} exprs={[[0, "happy"], [5, "smirk"]]} rim="#ff6fd8" id="a1h" /></Layer>
    <NightFloor />
    <Layer>{s >= 3.6 && [0, 1].map((i) => <g key={i} transform={`translate(${interpolate(tk, [0, 1], [1030, 760 + i * 140])},${interpolate(tk, [0, 1], [660, 800 - i * 20]) - Math.sin(tk * Math.PI) * 160}) rotate(${-10 + i * 16}) scale(${0.45 + tk * 0.2})`}><Ticket /></g>)}
      <Tag s={s} t={5.0} x={760} y={690} text="$11" /><Tag s={s} t={5.4} x={900} y={670} text="$11" rot={5} /><Tag s={s} t={6.3} x={1180} y={560} text="= $22" c="#ffcf3f" tc={INK} size={64} /></Layer>
  </Cam>; };

export const A2: React.FC = () => { const s = useT(); const w = walkX(s, 8.1, 9.6, -200, 470); const b = bob(s, 8.1, 9.6); const total = interpolate(s, [18.6, 19.5], [0, 24], { ...clamp, easing: eout });
  return <Cam keys={[{ t: 7.7, x: 900, y: 540, z: 1.12 }, { t: 10.4, x: 960, y: 540, z: 1.0 }, { t: 14.0, x: 900, y: 520, z: 1.1 }, { t: 18.5, x: 1080, y: 520, z: 1.12 }, { t: 19.0, x: 1330, y: 470, z: 1.6 }, { t: 20.4, x: 1340, y: 470, z: 1.66 }]} shake={[{ t: 19.2, amp: 14, dur: 0.35 }]}>
    <LobbySet s={s} />
    <Layer><Actor x={1700} y={standY(80, 700)} R={80} L={CLERK} poses={[[0, "idle"], [10.5, "point"]]} exprs={[[0, "happy"]]} rim="#ffd36b" id="a2c" />
      <Actor x={w} y={640 + b} R={95} L={HERO} poses={[[7.7, "idle"], [10.5, "point"], [19.2, "recoil"]]} exprs={[[7.7, "happy"], [19.2, "shock"]]} rim="#ffd36b" id="a2h" /></Layer>
    <Counter />
    <Layer><g transform={`translate(860,${560 + (1 - pop(s, 11.2)) * 60}) scale(${pop(s, 11.2) * 0.9})`}><Bucket s={s} /></g>
      <g transform={`translate(1080,570) scale(${pop(s, 12.2)})`}><Cup color="#e8344a" sc={0.95} /></g><g transform={`translate(1200,575) scale(${pop(s, 12.6)})`}><Cup color="#2fd17a" sc={0.9} /></g>
      {s >= 13.4 && s < 18.4 && <g><Card s={s} t={14.2} x={760} y={300} w={300} h={150} fill="#fff"><text y={-8} fontFamily={S.bold} fontWeight={900} fontSize={40} textAnchor="middle" fill={INK}>MEDIUM</text><text y={44} fontFamily={S.bold} fontWeight={900} fontSize={44} textAnchor="middle" fill="#888">$8.50</text></Card>
        <Card s={s} t={15.0} x={1120} y={300} w={300} h={150} fill="#fff"><text y={-8} fontFamily={S.bold} fontWeight={900} fontSize={40} textAnchor="middle" fill={INK}>LARGE</text><text y={44} fontFamily={S.bold} fontWeight={900} fontSize={44} textAnchor="middle" fill="#2fd17a">$9.50</text></Card>
        <Tag s={s} t={15.4} x={940} y={200} text="+$1" c="#ffcf3f" tc={INK} /></g>}
      <g transform="translate(1340,520)"><rect x={-110} y={-30} width={220} height={190} rx={14} fill="#2a2440" stroke={INK} strokeWidth={8} /><rect x={-90} y={-110} width={180} height={90} rx={10} fill="#0e2a1e" stroke={INK} strokeWidth={7} />
        <text y={-48} fontFamily={S.bold} fontWeight={900} fontSize={54} textAnchor="middle" fill="#3dff8a">${total.toFixed(2)}</text>{s > 19.4 && <Glow cx={0} cy={-65} r={120} color="#3dff8a" o={0.35} />}
        {Array.from({ length: 9 }, (_, i) => <rect key={i} x={-75 + (i % 3) * 55} y={10 + Math.floor(i / 3) * 45} width={40} height={32} rx={6} fill="#5a5470" stroke={INK} strokeWidth={4} />)}</g></Layer>
  </Cam>; };

export const A3: React.FC = () => { const s = useT(); const a = pr(s, 20.6, 0.6, eio), b = pr(s, 21.4, 0.7, eio);
  return <AbsoluteFill><DataSet s={s} /><Layer>
    <rect x={440} y={850 - 420 * a} width={300} height={420 * a} rx={14} fill="#ffcf3f" stroke={INK} strokeWidth={9} /><rect x={1180} y={850 - 480 * b} width={300} height={480 * b} rx={14} fill="#ff4f6d" stroke={INK} strokeWidth={9} />
    <g transform="translate(590,935)"><Ticket w={200} /></g><g transform="translate(1330,940) scale(0.42)"><Bucket s={s} /></g>
    <Title x={590} y={820 - 420 * a} size={84} s={s} t={20.6}>$22</Title><Title x={1330} y={820 - 480 * b} size={84} s={s} t={21.4}>$24</Title>
    <Hand x={590} y={250} size={58} s={s} t={20.8}>the movie</Hand><Hand x={1330} y={210} size={58} s={s} t={21.5}>snacks & drinks</Hand>
    <Title x={960} y={120} size={76} s={s} t={22.0} color="#ffcf3f" rot={-3}>MORE FOR SNACKS?!</Title>
    <Actor x={960} y={standY(95, 1000)} R={95} L={HERO} poses={[[20.3, "idle"], [22.0, "headGrab"]]} exprs={[[20.3, "neutral"], [22.0, "shock"]]} rim="#9fb4ff" id="a3" />
    <rect y={1000} width={1920} height={80} fill="#1c1550" /></Layer></AbsoluteFill>; };

export const A4: React.FC = () => { const s = useT(); const w = walkX(s, 24.0, 25.8, 300, 700);
  const ing: [number, string, string][] = [[29.9, "corn", "#ffcf3f"], [30.5, "oil", "#f2b84b"], [31.0, "salt", "#e9eef3"], [31.5, "cardboard", "#c98b5a"]];
  return <Cam keys={[{ t: 23.9, x: 960, y: 560, z: 1.0 }, { t: 33.0, x: 960, y: 560, z: 1.1 }, { t: 33.3, x: 900, y: 520, z: 1.25 }, { t: 34.5, x: 900, y: 520, z: 1.3 }]} shake={[{ t: 33.1, amp: 14, dur: 0.5 }]}>
    <Layer><defs><linearGradient id="a4" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2fb8a8" /><stop offset="1" stopColor="#1f5f8a" /></linearGradient></defs>
      <rect width={1920} height={1080} fill="url(#a4)" />{Array.from({ length: 9 }, (_, i) => <rect key={i} x={i * 230 - 40} y={80} width={150} height={220} rx={10} fill="#fff" opacity={0.08} />)}</Layer>
    <Layer><Actor x={w} y={standY(110, 860) + bob(s, 24.0, 25.8)} R={110} L={HERO} poses={[[23.9, "holdLook"], [33.1, "point"]]} exprs={[[23.9, "neutral"], [26.9, "focused"], [33.1, "angry"]]} rim="#7ff5e4" id="a4h" prop={<g transform="scale(0.45)"><Bucket s={s} /></g>} />
      <rect y={860} width={1920} height={220} fill="#123c5a" />
      {s >= 26.9 && <g transform={`translate(1300,440) scale(${pop(s, 26.9) * 0.95})`}><circle cx={-300} cy={240} r={18} fill="#fff" stroke={INK} strokeWidth={5} /><circle cx={-240} cy={180} r={28} fill="#fff" stroke={INK} strokeWidth={5} />
        <ellipse rx={420} ry={230} fill="#fff" stroke={INK} strokeWidth={8} />
        {ing.map(([t, n, c], i) => s >= t ? <g key={n} transform={`translate(${-290 + i * 150},-40) scale(${pop(s, t)})`}><circle r={48} fill={c} stroke={INK} strokeWidth={6} /><text y={100} fontFamily={S.hand} fontWeight={700} fontSize={36} textAnchor="middle" fill={INK}>{n}</text></g> : null)}
        {s >= 28.9 && <g transform={`translate(0,140) scale(${pop(s, 28.9)})`}><text fontFamily={S.bold} fontWeight={900} fontSize={60} textAnchor="middle" fill={INK}>= a few <tspan fill="#c9853a">¢</tspan></text></g>}</g>}
      <Stamp s={s} t={33.1} x={1300} y={200} text="OVERCHARGED!" size={78} /></Layer>
  </Cam>; };

export const A5: React.FC = () => { const s = useT(); const dim = pr(s, 34.4, 0.6);
  return <Cam keys={[{ t: 34.4, x: 960, y: 560, z: 1.05 }, { t: 39.2, x: 960, y: 520, z: 1.25 }]}>
    <DarkSet s={s} spot={dim} />
    <Layer><Actor x={960} y={standY(115, 900)} R={115} L={HERO} poses={[[34.4, "shrug"], [37.5, "point"]]} exprs={[[34.4, "smirk"], [37.5, "focused"]]} rim="#ffe7a0" id="a5" /><rect y={900} width={1920} height={180} fill="#120828" />
      <Hand x={960} y={190} size={70} s={s} t={34.7} color="#d8cdf5">the funny thing is...</Hand>
      <Title x={560} y={480} size={84} s={s} t={36.5} color="#2fd17a" rot={-6}>YOU'RE RIGHT ✓</Title>
      <Title x={1450} y={560} size={240} s={s} t={37.9} color="#ffcf3f" rot={8}>?</Title>
      <Hand x={960} y={300} size={58} s={s} t={37.5} color="#ffcf3f">just not for the reason you think</Hand></Layer>
  </Cam>; };

export const A6: React.FC = () => { const s = useT();
  return <Cam keys={[{ t: 39.1, x: 960, y: 400, z: 1.6 }, { t: 42.2, x: 960, y: 420, z: 1.75 }, { t: 46.4, x: 960, y: 440, z: 1.45 }]}>
    <NightSet s={s} title="TONIGHT'S BIG MOVIE" />
    <Layer><Arrow s={s} t={41.6} x1={1500} y1={150} x2={1220} y2={370} c="#ffcf3f" bend={-40} />
      <Tag s={s} t={44.9} x={960} y={600} text="LEAST MONEY" c="#e8344a" size={58} rot={-3} />
      {s >= 45.4 && <g transform={`translate(1240,600) scale(${pop(s, 45.4)})`}><Coin r={36} label="¢" c="#c9853a" /></g>}</Layer>
  </Cam>; };

const People: React.FC<{ s: number; t: number; n: number }> = ({ s, t, n }) => <g>{Array.from({ length: n }, (_, i) => { const tt = t + i * 0.03; if (s < tt) return null; const x = 200 + (i % 20) * 52, y = 360 + Math.floor(i / 20) * 70;
  return <g key={i} transform={`translate(${x},${y}) scale(${pop(s, tt)})`}><circle cy={-18} r={14} fill="#f3c99b" stroke={INK} strokeWidth={3} /><rect x={-14} y={-2} width={28} height={28} rx={8} fill={["#ffcf3f", "#3dd6f5", "#ff6fd8", "#2fd17a"][i % 4]} stroke={INK} strokeWidth={3} /></g>; })}</g>;
export const A7: React.FC = () => { const s = useT(); const loss = s >= 57.0;
  return <Cam keys={[{ t: 46.3, x: 960, y: 540, z: 1.0 }, { t: 55.4, x: 960, y: 540, z: 1.06 }, { t: 57.4, x: 1400, y: 560, z: 1.35 }, { t: 60.6, x: 1400, y: 560, z: 1.4 }]} shake={[{ t: 57.3, amp: 16, dur: 0.5 }]}>
    <DataSet s={s} c1={loss ? "#a0283c" : "#4b6ae0"} c2={loss ? "#3a0a18" : "#1c1550"} />
    <Layer><Tag s={s} t={46.6} x={300} y={150} text="2023" c="#ffcf3f" tc={INK} size={64} />
      <Hand x={980} y={170} size={60} s={s} t={47.8}>the largest U.S. movie theater chain</Hand>
      <People s={s} t={49.9} n={80} />
      <Title x={760} y={760} size={110} s={s} t={50.8} color="#ffcf3f">240 MILLION</Title><Hand x={760} y={840} size={52} s={s} t={52.1}>moviegoers worldwide</Hand>
      {s >= 54.0 && [0, 1, 2].map((i) => <g key={i} transform={`translate(${1380 + i * 120},${840 - i * 20}) scale(${pop(s, 54.0 + i * 0.15) * 0.4})`}><Bucket s={s} /></g>)}
      <Hand x={1500} y={990} size={46} s={s} t={54.3}>tons of popcorn</Hand>
      {loss && <rect width={1920} height={1080} fill="#ff2a2a" opacity={0.12 + 0.08 * Math.sin(s * 10)} />}
      <Title x={1450} y={330} size={130} s={s} t={57.9} color="#ff5a5a">-$400M</Title>
      <Stamp s={s} t={57.3} x={1450} y={540} text="NET LOSS" size={80} /></Layer>
  </Cam>; };

export const A8: React.FC = () => { const s = useT();
  return <Cam keys={[{ t: 60.5, x: 960, y: 540, z: 1.05 }, { t: 66.9, x: 760, y: 540, z: 1.12 }, { t: 67.4, x: 1160, y: 540, z: 1.12 }, { t: 72.3, x: 1160, y: 540, z: 1.18 }]}>
    <DarkSet s={s} spot={0.5} />
    <Layer><Hand x={960} y={150} size={64} s={s} t={60.8} color="#ffcf3f">two key questions</Hand>
      <Card s={s} t={62.7} x={560} y={540} w={640} h={520} fill="#fff6dc" rot={-2}><text y={-180} fontFamily={S.bold} fontWeight={900} fontSize={70} textAnchor="middle" fill="#4b6ae0">1</text>
        <g transform="translate(-150,-30) scale(0.4)"><Bucket s={s} /></g><Tag s={s} t={64.1} x={130} y={-60} text="HIGH MARGIN ▲" c="#2fd17a" size={34} />
        <Tag s={s} t={66.2} x={130} y={40} text="LOSING MONEY ▼" c="#e8344a" size={34} /><text y={190} fontFamily={S.hand} fontWeight={700} fontSize={46} textAnchor="middle" fill={INK}>how?</text></Card>
      <Card s={s} t={67.3} x={1360} y={540} w={640} h={520} fill="#fff6dc" rot={2}><text y={-180} fontFamily={S.bold} fontWeight={900} fontSize={70} textAnchor="middle" fill="#4b6ae0">2</text>
        <g transform="translate(-150,-40) scale(0.7)"><Ticket /></g><text x={150} y={-20} fontFamily={S.bold} fontWeight={900} fontSize={110} textAnchor="middle" fill="#e8344a">✗</text>
        <text y={130} fontFamily={S.hand} fontWeight={700} fontSize={42} textAnchor="middle" fill={INK}>what are they</text><text y={185} fontFamily={S.hand} fontWeight={700} fontSize={42} textAnchor="middle" fill={INK}>really selling you?</text></Card></Layer>
  </Cam>; };

export const A9: React.FC = () => { const s = useT();
  const items: [number, string, React.ReactNode][] = [[74.1, "where every dollar goes", <Coin key="c" r={50} />], [76.9, "why snacks cost so much", <g key="b" transform="scale(0.32)"><Bucket s={s} /></g>], [79.8, "the biggest problem", <text key="q" y={30} fontFamily={S.bold} fontWeight={900} fontSize={110} textAnchor="middle" fill="#ffcf3f" stroke={INK} strokeWidth={8} paintOrder="stroke">?</text>]];
  return <Cam keys={[{ t: 72.2, x: 960, y: 540, z: 1.0 }, { t: 84.8, x: 960, y: 540, z: 1.08 }]}>
    <DataSet s={s} c1="#7a3ae0" c2="#22104a" />
    <Layer><Hand x={960} y={160} size={64} s={s} t={72.5} color="#fff">by the end of this video...</Hand>
      {items.map(([t, l, ic], i) => <Card key={i} s={s} t={t} x={420 + i * 540} y={560} w={460} h={420} rot={[-3, 1, 3][i]}><text y={-150} fontFamily={S.bold} fontWeight={900} fontSize={60} textAnchor="middle" fill="#7a3ae0">{i + 1}</text>
        <g transform="translate(0,-10)">{ic}</g><text y={150} fontFamily={S.hand} fontWeight={700} fontSize={36} textAnchor="middle" fill={INK}>{l}</text></Card>)}</Layer>
  </Cam>; };

export const A10: React.FC = () => { const s = useT(); const shock = s >= 96.5;
  return <Cam keys={[{ t: 84.7, x: 960, y: 540, z: 1.0 }, { t: 92.0, x: 700, y: 540, z: 1.12 }, { t: 95.4, x: 1200, y: 540, z: 1.12 }, { t: 97.2, x: 1100, y: 520, z: 1.3 }, { t: 99.0, x: 1100, y: 520, z: 1.32 }]} shake={[{ t: 96.6, amp: 10, dur: 0.3 }]}>
    <DataSet s={s} c1="#3dd6f5" c2="#1f5f8a" />
    <Layer><Title x={960} y={150} size={70} s={s} t={86.4}>THEATER = PRINTER?</Title>
      <g transform={`translate(640,560) scale(${pop(s, 87.8)})`}><Printer /></g><Tag s={s} t={92.2} x={640} y={780} text="$49" c="#2fd17a" size={70} />
      <Hand x={640} y={890} size={46} s={s} t={92.3}>surprisingly cheap</Hand>
      <g transform={`translate(1260,560) scale(${pop(s, 95.6) * 1.2})`}><Cartridge /></g><Tag s={s} t={96.5} x={1260} y={780} text="$45" c="#e8344a" size={70} rot={5} />
      <Actor x={1640} y={standY(95, 1000)} R={95} L={HERO} poses={[[84.7, "idle"], [96.5, "recoil"]]} exprs={[[84.7, "neutral"], [96.5, "shock"]]} rim="#bff4ff" id="a10" sweat={shock} />
      <rect y={1000} width={1920} height={80} fill="#1f5f8a" /></Layer>
  </Cam>; };

export const A11: React.FC = () => { const s = useT(); const yrs = Math.floor(interpolate(s, [108.4, 110.8], [0, 6], clamp));
  return <Cam keys={[{ t: 98.9, x: 960, y: 540, z: 1.0 }, { t: 110.9, x: 960, y: 540, z: 1.08 }]}>
    <DataSet s={s} c1="#3dd6f5" c2="#1f5f8a" />
    <Layer><Hand x={960} y={150} size={64} s={s} t={99.1}>that's no accident</Hand>
      <g transform={`translate(520,520) scale(${pop(s, 100.6)})`}><Printer /></g><Tag s={s} t={103.5} x={520} y={740} text="-$ loss" c="#e8344a" size={56} />
      <Hand x={520} y={850} size={44} s={s} t={104.4}>on the hardware</Hand>
      <g transform={`translate(1350,500) scale(${pop(s, 108.3) * 1.1})`}><Cartridge /></g>
      {Array.from({ length: yrs }, (_, i) => <g key={i} transform={`translate(${1150 + i * 80},${760 - (i % 2) * 30}) scale(${pop(s, 108.4 + i * 0.4)})`}><Coin r={34} /></g>)}
      <Hand x={1350} y={890} size={50} s={s} t={109.6} color="#ffcf3f">+$$ for years</Hand>
      <Tag s={s} t={106.5} x={960} y={330} text="LOCKED IN" c="#7a3ae0" size={46} /></Layer>
  </Cam>; };

export const A12: React.FC = () => { const s = useT();
  const Eq: React.FC<{ y: number; t1: number; t2: number; left: React.ReactNode; right: React.ReactNode; lt: string; rt: string }> = ({ y, t1, t2, left, right, lt, rt }) => <g>
    <Card s={s} t={t1} x={560} y={y} w={460} h={300}>{left}<text y={120} fontFamily={S.bold} fontWeight={900} fontSize={42} textAnchor="middle" fill={INK}>{lt}</text></Card>
    {s >= t2 && <text x={960} y={y + 30} fontFamily={S.bold} fontWeight={900} fontSize={120} textAnchor="middle" fill="#fff" stroke={INK} strokeWidth={10} paintOrder="stroke" transform={`translate(960 ${y}) scale(${pop(s, t2)}) translate(-960 ${-y})`}>=</text>}
    <Card s={s} t={t2} x={1360} y={y} w={460} h={300}>{right}<text y={120} fontFamily={S.bold} fontWeight={900} fontSize={42} textAnchor="middle" fill={INK}>{rt}</text></Card></g>;
  return <Cam keys={[{ t: 110.9, x: 960, y: 330, z: 1.25 }, { t: 117.9, x: 960, y: 360, z: 1.2 }, { t: 118.6, x: 960, y: 760, z: 1.25 }, { t: 120.4, x: 960, y: 760, z: 1.28 }]}>
    <DataSet s={s} c1="#ff7a3d" c2="#7a1f5e" floor={false} />
    <Layer><Eq y={330} t1={113.5} t2={114.2} left={<g transform="translate(0,-30) scale(0.75)"><Ticket /></g>} right={<g transform="translate(0,-30) scale(0.6)"><Printer /></g>} lt="TICKET" rt="PRINTER" />
      <Eq y={760} t1={118.5} t2={119.7} left={<g transform="translate(0,-30) scale(0.42)"><Bucket s={s} /></g>} right={<g transform="translate(0,-30) scale(0.7)"><Cartridge /></g>} lt="POPCORN" rt="INK" /></Layer>
  </Cam>; };

export const A13: React.FC = () => { const s = useT(); const k = pr(s, 127.8, 3.0, eio); const bx = interpolate(k, [0, 1], [700, 1650]);
  return <Cam keys={[{ t: 120.3, x: 960, y: 540, z: 1.1 }, { t: 127.6, x: 760, y: 540, z: 1.15 }, { t: 130.9, x: 1250, y: 540, z: 1.15 }]}>
    <NightSet s={s} />
    <Layer><rect x={0} y={0} width={1920} height={1080} fill="#140b3a" opacity={0.35} />
      <path d="M700,820 C1000,760 1300,880 1700,800" stroke="#ffcf3f" strokeWidth={8} fill="none" strokeDasharray="20 18" opacity={k > 0 ? 1 : 0} />
      <g transform={`translate(${bx},${800 - Math.abs(Math.sin(s * 9)) * 20}) rotate(${Math.sin(s * 9) * 6}) scale(${pop(s, 126.4)})`}><Bill w={220} label="$11" />
        <line x1={-30} y1={50} x2={-40 + Math.sin(s * 18) * 15} y2={110} stroke={INK} strokeWidth={8} strokeLinecap="round" /><line x1={30} y1={50} x2={40 - Math.sin(s * 18) * 15} y2={110} stroke={INK} strokeWidth={8} strokeLinecap="round" />
        <circle cx={-30} cy={-8} r={6} fill={INK} /><circle cx={30} cy={-8} r={6} fill={INK} /></g>
      <Title x={960} y={170} size={72} s={s} t={121.7}>WHY SO LITTLE?</Title>
      <Hand x={960} y={980} size={58} s={s} t={127.8} color="#ffcf3f">let's follow your $11...</Hand></Layer>
  </Cam>; };

export const A14: React.FC = () => { const s = useT(); const fly = pr(s, 133.9, 1.2, eio);
  return <Cam keys={[{ t: 130.8, x: 960, y: 540, z: 1.0 }, { t: 137.5, x: 960, y: 520, z: 1.06 }, { t: 141.6, x: 760, y: 560, z: 1.15 }, { t: 145.9, x: 760, y: 560, z: 1.2 }]}>
    <StudioSet s={s} />
    <Layer><Actor x={1300} y={standY(105, 880)} R={105} L={STUDIO} poses={[[130.8, "idle"], [134.7, "holdLook"], [141.9, "point"]]} exprs={[[130.8, "neutral"], [134.7, "smirk"]]} rim="#fff3a0" id="a14s" />
      <Actor x={520} y={standY(100, 880)} R={100} L={OWNER} poses={[[130.8, "idle"], [134.7, "shrug"]]} exprs={[[130.8, "neutral"], [134.7, "worried"]]} rim="#fff3a0" id="a14o" />
      <rect y={880} width={1920} height={200} fill="#d9b88a" />
      <g transform={`translate(${interpolate(fly, [0, 1], [700, 1180])},${interpolate(fly, [0, 1], [520, 480]) - Math.sin(fly * Math.PI) * 140}) rotate(${fly * 20}) scale(${pop(s, 131.3) * 0.8})`}><Ticket /></g>
      <Hand x={960} y={160} size={58} s={s} t={133.9} color="#fff">a huge share goes back to the studio</Hand>
      <Tag s={s} t={137.9} x={1560} y={300} text="DISNEY" c="#4b6ae0" size={40} rot={3} /><Tag s={s} t={138.5} x={1600} y={390} text="UNIVERSAL" c="#2fb8a8" size={40} rot={-2} /><Tag s={s} t={139.4} x={1570} y={480} text="WARNER BROS." c="#7a3ae0" size={40} rot={3} />
      <Card s={s} t={141.9} x={760} y={560} w={420} h={260} rot={-3}><circle cx={-110} r={70} fill="#2a2440" stroke={INK} strokeWidth={6} />{Array.from({ length: 5 }, (_, i) => <circle key={i} cx={-110 + Math.cos(i * 1.26 + s) * 40} cy={Math.sin(i * 1.26 + s) * 40} r={14} fill="#cfd8dc" />)}
        <text x={70} y={-10} fontFamily={S.bold} fontWeight={900} fontSize={44} textAnchor="middle" fill={INK}>RENT:</text><text x={70} y={60} fontFamily={S.bold} fontWeight={900} fontSize={64} textAnchor="middle" fill="#e8344a">% / ticket</text></Card></Layer>
  </Cam>; };

export const A15: React.FC = () => { const s = useT(); const weeks = [0.65, 0.6, 0.55, 0.5, 0.45, 0.4]; const g = pr(s, 146.5, 2.4, eio);
  return <Cam keys={[{ t: 145.8, x: 960, y: 560, z: 1.0 }, { t: 158.3, x: 960, y: 560, z: 1.08 }]}>
    <DataSet s={s} />
    <Layer><Title x={960} y={140} size={64} s={s} t={146.0}>THE SPLIT CHANGES OVER TIME</Title>
      {weeks.map((st, i) => { const x = 380 + i * 220, H = 560 * Math.min(1, Math.max(0, g * 6 - i)); const hs = H * st;
        return <g key={i}><rect x={x - 70} y={880 - H} width={140} height={H - hs} fill="#2fd17a" stroke={INK} strokeWidth={6} /><rect x={x - 70} y={880 - hs} width={140} height={hs} fill="#e8344a" stroke={INK} strokeWidth={6} />
          <text x={x} y={940} fontFamily={S.bold} fontWeight={900} fontSize={34} textAnchor="middle" fill="#fff">WEEK {i + 1}</text></g>; })}
      <Tag s={s} t={151.2} x={460} y={240} text="STUDIO ▼" c="#e8344a" size={42} /><Tag s={s} t={154.5} x={1440} y={240} text="THEATER ▲" c="#2fd17a" size={42} />
      <Hand x={500} y={330} size={46} s={s} t={152.8}>peak demand = bigger cut</Hand><Hand x={1440} y={330} size={46} s={s} t={155.6}>grows the longer it plays</Hand>
      <Arrow s={s} t={155.3} x1={460} y1={400} x2={1440} y2={400} c="#2fd17a" bend={-60} /></Layer>
  </Cam>; };

export const A16: React.FC = () => { const s = useT(); const big = pr(s, 159.0, 1.0);
  return <Cam keys={[{ t: 158.2, x: 960, y: 540, z: 1.0 }, { t: 167.5, x: 960, y: 520, z: 1.05 }, { t: 168.0, x: 1050, y: 440, z: 1.3 }, { t: 171.8, x: 1050, y: 440, z: 1.33 }, { t: 176.1, x: 960, y: 560, z: 1.08 }]} shake={[{ t: 167.8, amp: 16, dur: 0.5 }]}>
    <DarkSet s={s} spot={0.7} x={1300} />
    <Layer><g transform={`translate(1560,900) scale(${1 + big * 0.2}) translate(-1560,-900)`}><Actor x={1560} y={standY(120, 900)} R={120} L={STUDIO} poses={[[158.2, "idle"], [160.2, "shrug"], [167.7, "point"]]} exprs={[[158.2, "smirk"]]} rim="#ffcf3f" id="a16s" /></g>
      <Actor x={420} y={standY(80, 900)} R={80} L={OWNER} poses={[[158.2, "idle"], [167.7, "recoil"]]} exprs={[[158.2, "worried"], [167.7, "shock"]]} rim="#9fb4ff" id="a16o" sweat={s > 167.7} />
      <rect y={900} width={1920} height={180} fill="#120828" />
      <Title x={960} y={150} size={70} s={s} t={160.6} color="#ffcf3f">MASSIVE LEVERAGE</Title>
      <Card s={s} t={162.6} x={620} y={330} w={560} h={190} fill="#101018" rot={-3}><text y={-20} fontFamily={S.bold} fontWeight={900} fontSize={40} textAnchor="middle" fill="#ffe14d">STAR WARS:</text><text y={30} fontFamily={S.bold} fontWeight={900} fontSize={40} textAnchor="middle" fill="#ffe14d">THE LAST JEDI</text><text y={75} fontFamily={S.bold} fontWeight={900} fontSize={30} textAnchor="middle" fill="#bbb">2017</text></Card>
      <Title x={1000} y={470} size={220} s={s} t={167.7} color="#ff5a5a">65%</Title><Hand x={1000} y={550} size={46} s={s} t={168.6}>of ticket revenue (reported)</Hand>
      <Card s={s} t={172.1} x={560} y={620} w={520} h={200} rot={2}><text y={-20} fontFamily={S.hand} fontWeight={700} fontSize={40} textAnchor="middle" fill={INK}>biggest auditorium</text><text y={40} fontFamily={S.hand} fontWeight={700} fontSize={40} textAnchor="middle" fill={INK}>for several weeks</text></Card></Layer>
  </Cam>; };

export const A17: React.FC = () => { const s = useT(); const cut = pr(s, 179.0, 1.2, eio);
  return <Cam keys={[{ t: 176.0, x: 960, y: 540, z: 1.0 }, { t: 184.7, x: 960, y: 540, z: 1.08 }]}>
    <DataSet s={s} c1="#ff7a3d" c2="#7a1f5e" />
    <Layer><g transform={`translate(760,520) scale(${pop(s, 176.2) * 1.8})`}><clipPath id="tL"><rect x={-130} y={-80} width={169} height={160} /></clipPath><clipPath id="tR"><rect x={39} y={-80} width={100} height={160} /></clipPath>
        <g clipPath="url(#tL)" transform={`translate(${cut * 280},${-cut * 120}) rotate(${cut * 10})`}><Ticket /></g><g clipPath="url(#tR)"><Ticket /></g></g>
      <Tag s={s} t={177.0} x={560} y={290} text="65%" c="#e8344a" size={60} /><Tag s={s} t={179.4} x={1300} y={300} text="≈ $7 → STUDIO" c="#e8344a" size={50} rot={4} />
      <Tag s={s} t={182.0} x={900} y={800} text="before the theater pays a single bill" c="#ffcf3f" tc={INK} size={36} rot={-2} />
      <g transform={`translate(1640,560) scale(${pop(s, 180.3)})`}><rect x={-120} y={-120} width={240} height={200} fill="#f2e2c4" stroke={INK} strokeWidth={8} /><path d="M-130,-120 Q0,-230 130,-120 Z" fill="#d9c09a" stroke={INK} strokeWidth={8} /><text y={10} fontFamily={S.bold} fontWeight={900} fontSize={40} textAnchor="middle" fill={INK}>STUDIO</text></g></Layer>
  </Cam>; };

// AMC "Selected Financial Data" screenshot is 922x757; card shows it at 1.6x
const TW = 922 * 1.55, TH = 757 * 1.55, sc = 1.55;
export const AmcTable: React.FC<{ rows: [number, number][]; z0?: number; focusY?: number; a: number; b: number }> = ({ rows, z0 = 1, focusY = 200, a, b }) => { const s = useT();
  const z = interpolate(s, [a, b], [z0, z0 + 0.12], clamp); const fy = focusY * sc;
  return <AbsoluteFill style={{ background: "#2a2b33" }}>
    <div style={{ position: "absolute", left: 960 - TW / 2, top: 540 - fy, width: TW, height: TH, transform: `scale(${z})`, transformOrigin: `50% ${fy}px`, background: "#fff", boxShadow: "0 30px 80px rgba(0,0,0,0.55)" }}>
      <Photo src={img("amc_table.png")} x={TW / 2} y={TH / 2} w={TW} h={TH} s={s} t={a - 1} rot={0} contain>
        {rows.map(([t, y], i) => <HL key={i} s={s} t={t} x={78 * sc} y={(y - 9) * sc} w={455 * sc} h={18 * sc} />)}</Photo></div>
  </AbsoluteFill>; };
export const A18: React.FC = () => { const s = useT();
  return <AbsoluteFill><AmcTable a={184.6} b={199.7} rows={[[190.9, 244], [195.1, 167]]} focusY={205} z0={1.05} />
    <AbsoluteFill><svg width={1920} height={1080}><Tag s={s} t={188.6} x={330} y={110} text="AMC · 2023" c="#ffcf3f" tc={INK} size={48} />
      <Tag s={s} t={194.4} x={1500} y={900} text="≈ HALF goes to the studios" c="#e8344a" size={46} rot={-2} /></svg></AbsoluteFill></AbsoluteFill>; };

export const A19: React.FC = () => { const s = useT();
  const costs: [number, string, string][] = [[204.9, "building", "building"], [205.5, "equipment", "gear"], [206.2, "electricity", "bolt"], [207.0, "projectors", "projector"], [207.8, "seats", "seat"], [208.4, "cleaning", "broom"]];
  const left = 5 - costs.filter(([t]) => s >= t + 0.3).length * 0.8;
  return <Cam keys={[{ t: 199.7, x: 960, y: 540, z: 1.0 }, { t: 211.9, x: 960, y: 540, z: 1.08 }]}>
    <DataSet s={s} c1="#2fb8a8" c2="#0f3a4a" />
    <Layer><Title x={960} y={150} size={70} s={s} t={201.6}>THE THEATER KEEPS ≈ $5</Title>
      {Array.from({ length: 5 }, (_, i) => <g key={i} transform={`translate(${760 + i * 100},${380}) scale(${pop(s, 202.2 + i * 0.08) * (i < Math.ceil(left) ? 1 : 0.0001)})`}><Coin r={44} /></g>)}
      {costs.map(([t, n, e], i) => s >= t ? <g key={n} transform={`translate(${260 + i * 280},${700}) scale(${pop(s, t)})`}><circle r={90} fill="#fff6dc" stroke={INK} strokeWidth={7} /><Icon k={e} sz={1.1} />
        <text y={150} fontFamily={S.hand} fontWeight={700} fontSize={40} textAnchor="middle" fill="#fff" stroke={INK} strokeWidth={4} paintOrder="stroke">{n}</text></g> : null)}
      <Hand x={960} y={1000} size={50} s={s} t={209.3} color="#ffcf3f">...and everything else to keep the doors open</Hand></Layer>
  </Cam>; };

export const A20: React.FC = () => { const s = useT(); const wob = s > 214.6 ? Math.sin(s * 14) * 3 * Math.max(0, 1 - (s - 214.6)) : 0;
  return <Cam keys={[{ t: 211.9, x: 960, y: 560, z: 1.1 }, { t: 216.9, x: 960, y: 520, z: 1.0 }]}>
    <NightSet s={s} />
    <Layer><g transform={`rotate(${wob} 960 850)`}><rect x={400} y={200} width={1120} height={660} fill="none" /></g>
      <Actor x={960} y={720} R={95} L={HERO} poses={[[211.9, "holdLook"], [214.7, "headGrab"]]} exprs={[[211.9, "happy"], [214.7, "worried"]]} rim="#ff6fd8" id="a20" prop={<g transform="scale(0.35)"><Ticket /></g>} /></Layer>
    <NightFloor />
    <Layer><Hand x={960} y={1000} size={50} s={s} t={213.6} color="#ffcf3f">a ticket alone can't hold up the whole building</Hand></Layer>
  </Cam>; };
