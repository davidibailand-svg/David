// Shots 0:00–5:48 — intro, #1 heat press, #2 mug press, #3 hat press, #4 cutting machine, #5 laser (first half).
import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { clamp, eio, eout, S, Cam } from "../../styles/stickstory/core";
import { Actor, GUEST, Photo, Arrow, Icon } from "../cines/sets";
import { DAVID, TABLE_Y, WorkSet, Table, Board, Spot, MachineCard, Price, Cross, Check, Pop, Label, Shirt, Mug, Cap, Phone, Box, Coin, Bill, Smoke, Steam,
  Clock, Gear, Calendar, Laptop, HeatPress, MugPress, HatPress, Cutter, Laser, Sparkle, walkX, bob, DG, mimg, T, Title, Hand, Stamp, Glow, pop, pr, INK, Layer, rnd } from "./kit";
import { useT } from "../../styles/stickstory/stickmanKit";
const useS = useT;

const DY = TABLE_Y + 40 - 1.85 * 118; // bust y behind the table
const D = (p: { x: number; poses: [number, string][]; exprs: [number, any][]; id: string; flip?: boolean; y?: number; R?: number; rim?: string }) =>
  <Actor x={p.x} y={p.y ?? DY} R={p.R ?? 118} L={DAVID} poses={p.poses} exprs={p.exprs} rim={p.rim ?? "#ffe08a"} id={p.id} flip={p.flip} />;

// ===================== INTRO =====================
export const I1: React.FC = () => { const s = useS(); const x = walkX(s, 0.2, 2.0, -200, 560); const b = bob(s, 0.2, 2.0);
  return <Cam keys={[{ t: 0, x: 960, y: 540, z: 1.0 }, { t: 6, x: 900, y: 560, z: 1.1 }]}>
    <WorkSet s={s} pal="teal" />
    <Layer>{[0, 1, 2].map((i) => { const gx = walkX(s, 2.6 + i * 0.5, 5.6 + i * 0.5, 2100 + i * 200, -300); return <Actor key={i} x={gx} y={DG(80) + bob(s, 2.6 + i * 0.5, 5.6 + i * 0.5)} R={80} L={GUEST(["#ff7a9a", "#7fc8ff", "#5fd38a"][i], (["bob", "spiky", "side"] as const)[i])} poses={[[0, "idle"]]} exprs={[[0, "neutral"]]} id={`g${i}`} flip />; })}
      {D({ x, poses: [[0, "idle"], [2.2, "shrug"], [4.0, "point"]], exprs: [[0, "happy"], [3.2, "smirk"]], id: "i1d", y: DY + b })}</Layer>
    <Table />
    <Layer><Pop s={s} t={1.0} x={1180} y={TABLE_Y + 12} sc={0.6}><HeatPress /></Pop><Pop s={s} t={1.4} x={1500} y={TABLE_Y + 8} sc={0.55}><Cutter s={s} /></Pop>
      <Hand x={960} y={980} size={64} s={s} t={1.6} color="#fff">businesses that fit on a kitchen table</Hand></Layer></Cam>; };

export const I2: React.FC = () => { const s = useS();
  const Item = ({ t, x, label, children }: { t: number; x: number; label: string; children: React.ReactNode }) => s < t ? null :
    <g transform={`translate(${x},500) scale(${pop(s, t)})`}><circle r={210} fill="#fff6dc" stroke={INK} strokeWidth={10} />{children}<g transform="translate(0,270)"><Label text={label} /></g></g>;
  return <Cam keys={[{ t: 6.1, x: 960, y: 540, z: 1.06 }, { t: 12, x: 960, y: 540, z: 1.0 }]}>
    <Board s={s} c1="#e8735a" c2="#7a2a3a" />
    <Layer><Item t={6.3} x={420} label="MUG + PHOTO"><Mug art="#ffcf3f" /></Item>
      <Item t={8.1} x={960} label="KEY IN 2 MIN"><g transform="rotate(-30)"><circle cx={-70} r={50} fill="#ffcf3f" stroke={INK} strokeWidth={8} /><circle cx={-70} r={16} fill="#fff6dc" stroke={INK} strokeWidth={6} />
        <path d="M-20,-14 L120,-14 L120,14 L100,14 L100,34 L80,34 L80,14 L60,14 L60,30 L40,30 L40,14 L-20,14Z" fill="#ffcf3f" stroke={INK} strokeWidth={7} strokeLinejoin="round" /></g><Clock s={s} r={44} speed={1.5} /></Item>
      <Item t={9.9} x={1500} label="CLEAN COUCH"><g transform="translate(0,30)"><rect x={-150} y={-40} width={300} height={90} rx={24} fill="#7fc8ff" stroke={INK} strokeWidth={8} /><rect x={-170} y={-100} width={60} height={150} rx={24} fill="#7fc8ff" stroke={INK} strokeWidth={8} /><rect x={110} y={-100} width={60} height={150} rx={24} fill="#7fc8ff" stroke={INK} strokeWidth={8} />
        <rect x={-110} y={-130} width={220} height={100} rx={24} fill="#7fc8ff" stroke={INK} strokeWidth={8} />{s < 10.9 && <ellipse cx={-20} cy={-80} rx={40} ry={22} fill="#8a5a2a" opacity={interpolate(s, [10.3, 10.9], [0.8, 0], clamp)} />}</g><Sparkle s={s} t={10.6} x={0} y={-40} /></Item></Layer></Cam>; };

export const I3: React.FC = () => { const s = useS();
  return <Cam keys={[{ t: 12, x: 960, y: 560, z: 1.0 }, { t: 14, x: 1000, y: 560, z: 1.12 }, { t: 21.4, x: 960, y: 540, z: 1.05 }]}>
    <WorkSet s={s} pal="mustard" />
    <Layer>{D({ x: 420, poses: [[12, "point"], [17.4, "shrug"], [19.6, "holdLook"]], exprs: [[12, "happy"], [17.4, "smirk"]], id: "i3d" })}</Layer>
    <Table />
    <Layer><Pop s={s} t={12.3} x={1000} y={TABLE_Y + 10} sc={0.75}><MugPress clamp={1} s={s} art /></Pop>
      <Pop s={s} t={14.4} x={1460} y={560}><Phone sc={1.2} /></Pop><Pop s={s} t={14.9} x={1460} y={360}><Label text="PHONE: $$$" c="#ff7a9a" /></Pop><Pop s={s} t={15.4} x={1000} y={380}><Label text="MACHINE: $" c="#5fd38a" /></Pop>
      <Pop s={s} t={17.3} x={1620} y={TABLE_Y - 30} sc={0.9}><Box label={<T x={0} y={14} size={36} c={INK}>ONLINE</T>} /></Pop>
      {[0, 1, 2, 3, 4].map((i) => <Pop key={i} s={s} t={19.4 + i * 0.15} x={700 + i * 70} y={TABLE_Y - 30 - (i % 2) * 20}><Coin /></Pop>)}
      <Hand x={1000} y={990} size={58} s={s} t={19.6} color="#fff">a product… or a service</Hand></Layer></Cam>; };

export const I4: React.FC = () => { const s = useS(); const k = interpolate(s, [21.6, 24.0], [0, 30], clamp);
  return <AbsoluteFill><Board s={s} />
    <Layer><Title x={960} y={220} size={140} s={s} t={21.6} color="#ffcf3f">30 MACHINES</Title>
      {Array.from({ length: 30 }, (_, i) => i < k && <g key={i} transform={`translate(${330 + (i % 10) * 140},${360 + Math.floor(i / 10) * 120}) scale(${pop(s, 21.6 + i * 0.08) * 0.55})`}><rect x={-80} y={-60} width={160} height={110} rx={20} fill={["#ffcf3f", "#5fd38a", "#ff7a9a", "#7fc8ff", "#ffffff"][i % 5]} stroke={INK} strokeWidth={9} /><T x={0} y={16} size={52}>{i + 1}</T></g>)}
      {s >= 24.4 && <g opacity={interpolate(s, [24.4, 24.8], [0, 1], clamp)}><rect x={0} y={0} width={1920} height={1080} fill="#162058" opacity={0.75} />
        <Pop s={s} t={24.6} x={600} y={560}><Label text="MACHINE PRICE" size={56} c="#7fc8ff" /></Pop><Pop s={s} t={25.0} x={960} y={560}><T x={0} y={20} size={90} c="#fff">+</T></Pop><Pop s={s} t={26.3} x={1320} y={560}><Label text="SELLING PRICE" size={56} c="#5fd38a" /></Pop>
        <Stamp s={s} t={29.6} x={960} y={760} text="MISLEADING" /></g>}</Layer></AbsoluteFill>; };

export const I5: React.FC = () => { const s = useS();
  const C = ({ t, x, title, children }: { t: number; x: number; title: string; children: React.ReactNode }) => <Pop s={s} t={t} x={x} y={330} sc={0.9} bounce><rect x={-200} y={-170} width={400} height={330} rx={30} fill="#fff6dc" stroke={INK} strokeWidth={10} style={{ filter: "drop-shadow(0 12px 0 rgba(0,0,0,0.25))" }} />{children}<T x={0} y={120} size={42}>{title}</T></Pop>;
  return <Cam keys={[{ t: 31.9, x: 960, y: 520, z: 1.05 }, { t: 40.8, x: 960, y: 540, z: 1.0 }]}>
    <WorkSet s={s} pal="violet" win={false} />
    <Layer>{D({ x: 1700, poses: [[31.9, "idle"], [32.3, "point"], [34.5, "holdLook"], [37.4, "shrug"]], exprs: [[31.9, "happy"], [34.5, "focused"], [37.4, "smirk"]], id: "i5d", flip: true })}</Layer><Table />
    <Layer><C t={32.2} x={330} title="HOW IT WORKS"><g transform="translate(0,-30)"><Gear r={70} rot={s * 60} /></g></C>
      <C t={34.4} x={790} title="HIDDEN MATH"><T x={0} y={10} size={110} c="#e8344a">$ ?</T></C>
      <C t={37.3} x={1250} title="THE STORY"><g transform="translate(0,-30)"><rect x={-90} y={-70} width={180} height={130} rx={10} fill="#e8734a" stroke={INK} strokeWidth={8} /><line x1={0} y1={-70} x2={0} y2={60} stroke={INK} strokeWidth={6} /></g></C></Layer></Cam>; };

export const I6: React.FC = () => { const s = useS();
  return <Cam keys={[{ t: 40.8, x: 960, y: 540, z: 1.0 }, { t: 54, x: 960, y: 520, z: 1.08 }]}>
    <Spot s={s} x={600} />
    <Layer>{D({ x: 600, y: 640, poses: [[40.8, "idle"], [42.6, "shrug"], [45.4, "point"], [51.2, "holdLook"]], exprs: [[40.8, "neutral"], [42.6, "focused"], [51.2, "happy"]], id: "i6d" })}</Layer>
    <Layer><rect x={0} y={860} width={1920} height={220} fill="#120e22" />
      <Pop s={s} t={42.6} x={1330} y={300}><rect x={-430} y={-110} width={860} height={220} rx={28} fill="#fff" stroke={INK} strokeWidth={10} /><T x={0} y={-20} size={56}>INFORMATION</T><T x={0} y={60} size={46} c="#e8344a">NOT BUSINESS ADVICE</T></Pop>
      <Pop s={s} t={45.4} x={1330} y={570}><Label text="US $ · TYPICAL MARKET RANGES" size={44} c="#7fc8ff" /></Pop>
      <Pop s={s} t={51.2} x={1330} y={760}><Label text="LINKS ↓ DESCRIPTION" size={48} c="#ffcf3f" /></Pop>
      {s > 51.6 && <g transform={`translate(1330,${880 + Math.sin(s * 6) * 12})`}><path d="M-30,0 L30,0 L0,40Z" fill="#ffcf3f" stroke={INK} strokeWidth={6} /></g>}</Layer></Cam>; };

export const I7: React.FC = () => { const s = useS(); const lift = pr(s, 67.6, 0.5, eio);
  return <Cam keys={[{ t: 54, x: 960, y: 560, z: 1.0 }, { t: 58.6, x: 1060, y: 540, z: 1.2 }, { t: 69.4, x: 1060, y: 540, z: 1.25 }]} shake={[{ t: 55.6, amp: 8, dur: 0.3 }]}>
    <Spot s={s} x={1100} c="#140f26" />
    <Layer>{D({ x: 520, y: 640, poses: [[54, "idle"], [55.5, "point"], [59, "holdLook"], [63.9, "shrug"]], exprs: [[54, "smirk"], [59, "focused"], [63.9, "happy"]], id: "i7d" })}</Layer>
    <Layer><rect x={0} y={860} width={1920} height={220} fill="#0e0a1c" />
      <g transform="translate(1100,860)"><path d="M-230,0 Q-250,-300 0,-330 Q250,-300 230,0Z" fill="#6a5acd" stroke={INK} strokeWidth={10} /><path d="M-120,-60 Q-100,-200 -40,-260 M60,-80 Q90,-200 120,-240" stroke="#4b3fa0" strokeWidth={8} fill="none" />
        <T x={0} y={-140} size={150} c="#ffcf3f">?</T><Glow cx={0} cy={-180} r={260} color="#9a8aff" o={0.25 + 0.08 * Math.sin(s * 3)} /></g>
      {[["MAKES", 59.0], ["PRINTS", 60.3], ["EDIBLE", 61.8]].map(([l, t], i) => <g key={i}><Pop s={s} t={t as number} x={1500} y={260 + i * 150}><Label text={l as string} size={44} c="#fff" /></Pop><Cross s={s} t={(t as number) + 0.25} x={1700} y={260 + i * 150} r={44} /></g>)}
      {s > 63.9 && [0, 1, 2, 3, 4, 5].map((i) => { const p = ((s - 63.9) * 0.9 + i * 0.17) % 1; return <g key={i} transform={`translate(${900 + i * 50},${120 + p * 700})`} opacity={1 - p}><Coin r={28} /></g>; })}
      <Pop s={s} t={68.0} x={1100} y={400}><Label text="#30 — AT THE END" size={50} c="#ffcf3f" /></Pop></Layer></Cam>; };

export const I8: React.FC = () => { const s = useS();
  const Obj = ({ x, t, kind }: { x: number; t: number; kind: number }) => { const on = s >= t; return <g transform={`translate(${x},${TABLE_Y - 110})`}>
    {kind === 0 && <Mug art={on ? "#ffcf3f" : undefined} />}{kind === 1 && <g transform="scale(0.8)"><Shirt c="#fff" logo={on ? <g><circle cy={-10} r={40} fill="#3d8ad6" stroke={INK} strokeWidth={5} /><T x={0} y={4} size={34} c="#fff">★</T></g> : undefined} /></g>}
    {kind === 2 && <Cap c={on ? "#e8344a" : "#f4f6f8"} logo={on ? "D" : undefined} />}<Sparkle s={s} t={t} x={0} y={-40} /></g>; };
  return <Cam keys={[{ t: 69.4, x: 960, y: 560, z: 1.0 }, { t: 75.3, x: 960, y: 580, z: 1.12 }]}>
    <WorkSet s={s} pal="coral" />
    <Layer>{D({ x: 1600, poses: [[69.4, "idle"], [71.4, "point"]], exprs: [[69.4, "happy"]], id: "i8d", flip: true })}</Layer><Table />
    <Layer><Obj x={420} t={72.0} kind={0} /><Obj x={760} t={72.6} kind={1} /><Obj x={1100} t={73.2} kind={2} />
      <Title x={760} y={300} size={110} s={s} t={71.4} color="#fff">PERSONALIZE IT</Title></Layer></Cam>; };

// ===================== #1 HEAT PRESS =====================
export const H1: React.FC = () => { const s = useS();
  return <Cam keys={[{ t: 75.3, x: 960, y: 540, z: 1.0 }, { t: 84.9, x: 960, y: 560, z: 1.06 }]}>
    <WorkSet s={s} pal="teal" />
    <Layer>{D({ x: 1550, poses: [[75.3, "idle"], [77.7, "point"]], exprs: [[75.3, "happy"]], id: "h1d", flip: true })}</Layer><Table />
    <Layer><MachineCard s={s} t={75.4} n={1} name="HEAT PRESS" /></Layer>
    <Photo src={mimg("heatpress3.jpg")} x={760} y={590} w={620} h={470} s={s} t={77.6} contain rot={-2} />
    <Layer><Pop s={s} t={79.6} x={1170} y={380}><Label text="BEST-KNOWN" c="#ffcf3f" size={46} /></Pop></Layer></Cam>; };

export const H2: React.FC = () => { const s = useS(); const open = 1 - pr(s, 86.4, 0.5, eio) + pr(s, 90.6, 0.5, eio);
  return <Cam keys={[{ t: 84.9, x: 960, y: 560, z: 1.0 }, { t: 86.4, x: 900, y: 600, z: 1.25 }, { t: 91.4, x: 960, y: 560, z: 1.05 }]} shake={[{ t: 86.9, amp: 10, dur: 0.3 }]}>
    <WorkSet s={s} pal="teal" />
    <Layer>{D({ x: 1450, poses: [[84.9, "leanIn"], [91.4, "point"]], exprs: [[84.9, "focused"], [91.4, "happy"]], id: "h2d" })}</Layer><Table />
    <Layer><g transform={`translate(860,${TABLE_Y + 10})`}><HeatPress open={Math.max(0, Math.min(1, open))} hot={s > 86.9 && s < 90.6} s={s} />
      {open < 0.95 && <g transform="translate(0,-92) scale(0.45,0.12)"><Shirt c="#fff" /></g>}{s > 87 && s < 90.6 && <Steam s={s} x={0} y={-180} />}</g>
      <Pop s={s} t={87.1} x={860} y={320}><Label text="HEAT + PRESSURE" c="#ff9a3d" size={46} /></Pop>
      <Title x={960} y={170} size={92} s={s} t={91.6} color="#ffcf3f">THE MATERIAL MATTERS</Title></Layer></Cam>; };

export const H3: React.FC = () => { const s = useS(); const dots = pr(s, 100.5, 1.2, eio);
  return <AbsoluteFill><Board s={s} c1="#2f8f8a" c2="#123b40" />
    <Layer>{s < 102.4 ? <g>
      <Pop s={s} t={95.0} x={520} y={500}><rect x={-300} y={-200} width={600} height={400} rx={30} fill="#fff6dc" stroke={INK} strokeWidth={9} />
        {Array.from({ length: 9 }, (_, i) => <rect key={i} x={-260 + i * 58} y={0} width={40} height={140} rx={18} fill="#e9eef3" stroke={INK} strokeWidth={5} />)}<rect x={-270} y={-50} width={540} height={46} rx={10} fill="#e8344a" stroke={INK} strokeWidth={7} />
        <T x={0} y={-120} size={48}>VINYL: ON TOP</T></Pop>
      <Pop s={s} t={97.6} x={1400} y={500}><rect x={-300} y={-200} width={600} height={400} rx={30} fill="#fff6dc" stroke={INK} strokeWidth={9} />
        {Array.from({ length: 9 }, (_, i) => <rect key={i} x={-260 + i * 58} y={0} width={40} height={140} rx={18} fill="#e9eef3" stroke={INK} strokeWidth={5} />)}
        {Array.from({ length: 27 }, (_, i) => <circle key={i} cx={-240 + (i % 9) * 58} cy={-60 + dots * (90 + (i % 3) * 25)} r={9} fill={["#ff4f9a", "#3dd6f5", "#ffcf3f"][i % 3]} stroke={INK} strokeWidth={2} />)}
        <T x={0} y={-120} size={44}>SUBLIMATION: INSIDE</T></Pop></g>
      : <g><Pop s={s} t={102.5} x={560} y={480}><Shirt c="#fff" logo={<circle cy={-10} r={45} fill="#3d8ad6" stroke={INK} strokeWidth={5} />} /></Pop><Pop s={s} t={103.4} x={560} y={700}><Label text="10 WASHES" c="#5fd38a" size={46} /></Pop><Check s={s} t={103.9} x={760} y={380} />
        <Pop s={s} t={105.2} x={1360} y={480}><Shirt c="#fff" crack={1} logo={<circle cy={-10} r={45} fill="#3d8ad6" stroke={INK} strokeWidth={5} />} /></Pop><Pop s={s} t={106.0} x={1360} y={700}><Label text="1 MONTH" c="#ff7a9a" size={46} /></Pop><Cross s={s} t={106.4} x={1560} y={380} />
        <Pop s={s} t={108.6} x={960} y={900}><Label text="TECHNIQUE + FABRIC > PRESS" size={52} c="#ffcf3f" /></Pop></g>}</Layer></AbsoluteFill>; };

export const H4: React.FC = () => { const s = useS(); const bars = [["SHIRT", 124.0, "#7fc8ff"], ["TRANSFER", 125.3, "#ff7a9a"], ["FILE TIME", 126.8, "#ffcf3f"]] as const;
  return <Cam keys={[{ t: 112.4, x: 960, y: 540, z: 1.0 }, { t: 129.4, x: 960, y: 540, z: 1.05 }]}>
    <WorkSet s={s} pal="mustard" win={false} />
    <Photo src={mimg("heatpress1.jpg")} x={420} y={380} w={440} h={330} s={s} t={112.6} contain rot={-4} />
    <Photo src={mimg("heatpress2.jpg")} x={420} y={760} w={380} h={340} s={s} t={113.4} contain rot={3} />
    <Layer><Pop s={s} t={114.0} x={1000} y={260}><Label text="15 × 15 IN" size={50} c="#7fc8ff" /></Pop><Price s={s} t={115.6} x={1000} y={470} label="ON AMAZON" v="$100–$200" />
      <Pop s={s} t={119.0} x={1500} y={300}><Shirt c="#fff" logo={<circle cy={-10} r={40} fill="#e8344a" stroke={INK} strokeWidth={5} />} /></Pop><Price s={s} t={120.6} x={1500} y={520} label="CUSTOM TEE" v="$15–$25" c="#3d8ad6" />
      {bars.map(([l, t, c], i) => s >= t && <g key={l} transform={`translate(${1100},${700 + i * 95})`}><rect x={0} y={-36} width={460 * pr(s, t, 0.5)} height={70} rx={14} fill={c} stroke={INK} strokeWidth={6} /><T x={20} y={14} size={40} a="start">{l}</T></g>)}</Layer></Cam>; };

export const H5: React.FC = () => { const s = useS(); const items: [number, number, number, React.ReactNode, string][] = [
  [130.6, 520, 330, <g transform="scale(0.55)"><rect x={-170} y={-60} width={340} height={150} rx={20} fill="#e9eef3" stroke={INK} strokeWidth={8} /><rect x={-110} y={-150} width={220} height={90} fill="#fff" stroke={INK} strokeWidth={6} /></g>, "PRINTER"],
  [131.9, 760, 220, <g><rect x={-40} y={-60} width={80} height={120} rx={12} fill="#2a2440" stroke={INK} strokeWidth={6} /><rect x={-28} y={-10} width={56} height={56} rx={6} fill="#ff4f9a" /></g>, "SUB INK"],
  [133.3, 1160, 220, <g><rect x={-60} y={-70} width={120} height={140} fill="#fff" stroke={INK} strokeWidth={6} /><rect x={-50} y={-60} width={120} height={140} fill="#fff" stroke={INK} strokeWidth={6} /></g>, "PAPER"],
  [134.6, 1400, 330, <g><circle r={50} fill="#c99a5a" stroke={INK} strokeWidth={6} /><circle r={22} fill="#fff6dc" stroke={INK} strokeWidth={5} /></g>, "HEAT TAPE"],
  [135.9, 1500, 560, <g transform="scale(0.6)"><Laptop /></g>, "COMPUTER + SOFTWARE"]];
  return <Cam keys={[{ t: 129.4, x: 960, y: 560, z: 1.08 }, { t: 138.2, x: 960, y: 540, z: 1.0 }, { t: 142, x: 960, y: 540, z: 1.04 }]} shake={[{ t: 138.5, amp: 12, dur: 0.35 }]}>
    <WorkSet s={s} pal="mustard" />
    <Layer>{D({ x: 340, poses: [[129.4, "point"], [133, "holdLook"], [138.4, "recoil"]], exprs: [[129.4, "focused"], [138.4, "shock"]], id: "h5d" })}</Layer><Table />
    <Layer><g transform={`translate(960,${TABLE_Y + 10}) scale(0.7)`}><HeatPress /></g>
      {items.map(([t, x, y, node, l], i) => <Pop key={i} s={s} t={t} x={x} y={y} bounce>{node}<g transform="translate(0,95)"><Label text={l} size={30} c="#fff" /></g></Pop>)}
      <Pop s={s} t={138.5} x={960} y={140}><Label text="ALL TOGETHER > THE PRESS" size={54} c="#ff7a9a" /></Pop></Layer></Cam>; };

export const H6: React.FC = () => { const s = useS(); const n = Math.floor(interpolate(s, [145.0, 147.4], [1, 20], clamp));
  return <Cam keys={[{ t: 142, x: 960, y: 540, z: 1.0 }, { t: 150.4, x: 960, y: 520, z: 1.06 }]}>
    <Board s={s} c1="#3d8ad6" c2="#14306a" />
    <Layer>{s < 144.8 ? <Pop s={s} t={142.2} x={960} y={520} sc={1.4}><Shirt c="#fff" logo={<circle cy={-10} r={40} fill="#e8344a" stroke={INK} strokeWidth={5} />} /></Pop>
      : Array.from({ length: n }, (_, i) => <g key={i} transform={`translate(${300 + (i % 10) * 145},${380 + Math.floor(i / 10) * 260}) scale(0.62)`}><Shirt c={i % 2 ? "#ffcf3f" : "#fff"} logo={<g><circle cy={-10} r={38} fill="#3d8ad6" stroke={INK} strokeWidth={5} /><T x={0} y={4} size={34} c="#fff">CO</T></g>} /></g>)}
      <Pop s={s} t={142.6} x={960} y={150}><Label text={s < 144.8 ? "1 SHIRT" : "20 UNIFORMS"} size={60} c="#fff" /></Pop>
      <Title x={960} y={960} size={96} s={s} t={147.6} color="#5fd38a">REAL MARGIN</Title></Layer></Cam>; };

// ===================== #2 MUG PRESS =====================
export const G1: React.FC = () => { const s = useS(); const c = pr(s, 153.0, 0.5, eio);
  return <Cam keys={[{ t: 150.4, x: 960, y: 560, z: 1.0 }, { t: 155.3, x: 960, y: 600, z: 1.1 }]}>
    <WorkSet s={s} pal="coral" />
    <Layer>{D({ x: 1500, poses: [[150.4, "idle"], [152.9, "leanIn"]], exprs: [[150.4, "happy"], [152.9, "focused"]], id: "g1d" })}</Layer><Table />
    <Layer><g transform={`translate(860,${TABLE_Y + 10})`}><MugPress clamp={c} s={s} /></g><MachineCard s={s} t={150.5} n={2} name="MUG PRESS" c="#ff7a9a" /></Layer></Cam>; };

export const G2: React.FC = () => { const s = useS(); const gas = pr(s, 160.0, 1.6, eio); const trap = pr(s, 167.2, 0.8, eio);
  return <AbsoluteFill><Board s={s} c1="#e8735a" c2="#5a1f2a" />
    <Layer><g transform="translate(330,560)"><rect x={-40} y={-260} width={80} height={420} rx={40} fill="#fff" stroke={INK} strokeWidth={9} /><rect x={-22} y={140 - 380 * pr(s, 155.6, 2.2)} width={44} height={380 * pr(s, 155.6, 2.2)} rx={20} fill="#e8344a" /><circle cy={170} r={70} fill="#e8344a" stroke={INK} strokeWidth={9} /></g>
      <Pop s={s} t={157.6} x={330} y={180}><Label text="400°F" size={56} c="#ff9a3d" /></Pop>
      <Pop s={s} t={160.0} x={760} y={300}><Label text="SOLID" c="#fff" size={44} /></Pop><Pop s={s} t={161.4} x={1100} y={300}><Label text="→ GAS" c="#ffcf3f" size={44} /></Pop>
      <g transform="translate(1100,680)"><path d="M-260,-200 L260,-200 L260,200 L-260,200Z" fill="#fff" stroke={INK} strokeWidth={10} /><rect x={-240} y={-190} width={480} height={90} fill="#bfe8ff" stroke={INK} strokeWidth={6} /><T x={0} y={-60} size={34}>POLYESTER COATING</T>
        {Array.from({ length: 24 }, (_, i) => { const x0 = -400 + rnd(i) * 200, y0 = 120 + rnd(i + 3) * 80; const x1 = -220 + (i % 12) * 40, y1 = -150; const p = Math.min(1, gas * 1.4 - rnd(i + 8) * 0.4);
          return <circle key={i} cx={interpolate(Math.max(0, p), [0, 1], [x0, x1])} cy={interpolate(Math.max(0, p), [0, 1], [y0, y1])} r={trap > 0 ? 13 : 16 + Math.sin(s * 6 + i) * 4} fill={["#ff4f9a", "#3dd6f5", "#ffcf3f"][i % 3]} stroke={INK} strokeWidth={2} opacity={p > 0 ? 1 : 0} />; })}
        {trap > 0 && <rect x={-240} y={-190} width={480} height={90} fill="none" stroke="#2fd17a" strokeWidth={10 * trap} />}</g>
      <Pop s={s} t={167.4} x={1100} y={960}><Label text="COOLS → TRAPPED INSIDE" size={46} c="#5fd38a" /></Pop></Layer></AbsoluteFill>; };

export const G3: React.FC = () => { const s = useS(); const slide = pr(s, 179.9, 1.2, eio);
  return <Cam keys={[{ t: 171.7, x: 960, y: 540, z: 1.0 }, { t: 182.2, x: 960, y: 540, z: 1.05 }]}>
    <WorkSet s={s} pal="coral" win={false} />
    <Layer>{D({ x: 960, poses: [[171.7, "point"], [175.3, "shrug"]], exprs: [[171.7, "happy"], [175.3, "worried"]], id: "g3d" })}</Layer><Table />
    <Layer><Pop s={s} t={171.9} x={450} y={TABLE_Y - 110}><Mug art="#ffcf3f" coat /></Pop><Pop s={s} t={172.6} x={450} y={420}><Label text="DISHWASHER SAFE" size={38} c="#5fd38a" /></Pop><Check s={s} t={173.6} x={620} y={560} r={50} />
      <Pop s={s} t={175.5} x={1480} y={TABLE_Y - 110}><Mug c="#f4f0e8" /></Pop>{s > 176.5 && <g transform={`translate(1480,${TABLE_Y - 120 + slide * 120})`} opacity={1 - slide * 0.8}><circle r={34} fill="#ffcf3f" stroke={INK} strokeWidth={5} /></g>}
      <Pop s={s} t={176.0} x={1480} y={420}><Label text="REGULAR CERAMIC" size={38} c="#ff7a9a" /></Pop><Cross s={s} t={178.4} x={1650} y={560} r={50} />
      <Hand x={1300} y={300} size={52} s={s} t={180.0} color="#fff">nothing to grab onto</Hand></Layer></Cam>; };

export const G4: React.FC = () => { const s = useS();
  return <Cam keys={[{ t: 182.2, x: 960, y: 560, z: 1.05 }, { t: 192.4, x: 960, y: 540, z: 1.0 }]}>
    <WorkSet s={s} pal="teal" />
    <Layer>{D({ x: 1650, poses: [[182.2, "point"], [189.2, "holdLook"]], exprs: [[182.2, "happy"], [189.2, "smirk"]], id: "g4d", flip: true })}</Layer><Table />
    <Layer><g transform={`translate(420,${TABLE_Y + 10}) scale(0.6)`}><MugPress clamp={1} s={s} art /></g>
      <Price s={s} t={182.6} x={480} y={330} label="MUG PRESS" v="$70–$150" c="#ff7a9a" />
      <Pop s={s} t={186.2} x={960} y={TABLE_Y - 100}><Mug /></Pop><Price s={s} t={186.6} x={960} y={360} label="BLANK MUG" v="$2–$4" c="#7fc8ff" />
      <Pop s={s} t={189.2} x={1320} y={TABLE_Y - 100}><Mug art="#ffcf3f" /></Pop><Price s={s} t={189.6} x={1330} y={360} label="PERSONALIZED" v="$10–$20" /></Layer></Cam>; };

export const G5: React.FC = () => { const s = useS(); const months = [["FEB", 199.0, "VALENTINE'S"], ["MAY", 195.4, "MOTHER'S DAY"], ["JUN", 196.6, "FATHER'S DAY"], ["MAY", 200.2, "GRADUATION"], ["DEC", 201.6, "HOLIDAYS"]] as const;
  const weeks = [0.9, 0.2, 0.15, 1, 0.3, 0.1, 0.95, 0.25];
  return <AbsoluteFill><Board s={s} c1="#6a5acd" c2="#241a5a" />
    <Layer><Title x={960} y={170} size={96} s={s} t={192.6} color="#ffcf3f">THE CALENDAR</Title>
      {months.map(([m, t, l], i) => <Pop key={i} s={s} t={t} x={280 + i * 340} y={430} sc={1.35} bounce><Calendar m={m} hot c={["#e8344a", "#ff7a9a", "#3d8ad6", "#5fd38a", "#2fb8a8"][i]} /><g transform="translate(0,140)"><Label text={l} size={28} c="#fff" /></g></Pop>)}
      {s > 202.6 && weeks.map((v, i) => { const h = 260 * v * pr(s, 202.6 + i * 0.12, 0.5); return <g key={i}><rect x={420 + i * 140} y={980 - h} width={100} height={h} rx={10} fill={v > 0.5 ? "#5fd38a" : "#ff7a9a"} stroke={INK} strokeWidth={6} /></g>; })}
      {s > 204 && <><Hand x={560} y={700} size={44} s={s} t={204} color="#5fd38a">busy</Hand><Hand x={1000} y={700} size={44} s={s} t={205.2} color="#ff7a9a">almost empty</Hand></>}</Layer></AbsoluteFill>; };

// ===================== #3 HAT PRESS =====================
export const C1: React.FC = () => { const s = useS(); const d = pr(s, 212.0, 0.5, eio);
  return <Cam keys={[{ t: 208, x: 960, y: 560, z: 1.0 }, { t: 215, x: 960, y: 580, z: 1.08 }]}>
    <WorkSet s={s} pal="mustard" />
    <Layer>{D({ x: 420, poses: [[208, "idle"], [210.4, "point"]], exprs: [[208, "happy"]], id: "c1d" })}</Layer><Table />
    <Layer><g transform={`translate(1100,${TABLE_Y + 10})`}><HatPress down={d} /></g><MachineCard s={s} t={208.1} n={3} name="HAT PRESS" c="#3d8ad6" /></Layer></Cam>; };

export const C2: React.FC = () => { const s = useS();
  return <Cam keys={[{ t: 215, x: 960, y: 540, z: 1.0 }, { t: 224.7, x: 1000, y: 500, z: 1.08 }]}>
    <Layer><rect width={1920} height={1080} fill="#8a96a8" /><rect y={760} width={1920} height={320} fill="#5a6474" />
      {Array.from({ length: 4 }, (_, i) => <g key={i} transform={`translate(${260 + i * 460},760)`}><rect x={-170} y={-380} width={340} height={380} rx={14} fill="#c9ced6" stroke={INK} strokeWidth={9} /><rect x={-130} y={-340} width={260} height={120} rx={10} fill="#2a2440" stroke={INK} strokeWidth={6} />
        <circle cx={-90} cy={-150} r={44} fill="#9aa6b8" stroke={INK} strokeWidth={7} transform={`rotate(${s * 90} ${-90} -150)`} /><line x1={-90} y1={-194} x2={-90} y2={-106} stroke={INK} strokeWidth={6} transform={`rotate(${s * 90} ${-90} -150)`} /><rect x={20} y={-190} width={110} height={80} rx={10} fill="#ffcf3f" stroke={INK} strokeWidth={6} /></g>)}
      <rect x={560} y={70} width={800} height={130} rx={18} fill="#1d1d24" stroke={INK} strokeWidth={9} /><T x={960} y={158} size={64} c="#ffcf3f">BIG PRINT SHOP</T></Layer>
    <Layer><Pop s={s} t={216.4} x={960} y={330}><rect x={-380} y={-100} width={760} height={200} rx={24} fill="#fff" stroke={INK} strokeWidth={10} /><T x={0} y={-22} size={50}>MINIMUM ORDER</T><T x={0} y={60} size={64} c="#e8344a">{s > 219.2 ? "48+" : s > 218.2 ? "24" : "…"}</T></Pop>
      <Hand x={960} y={520} size={50} s={s} t={220.4} color="#fff">small runs aren't worth it for them</Hand></Layer></Cam>; };

export const C3: React.FC = () => { const s = useS();
  return <Cam keys={[{ t: 224.7, x: 960, y: 540, z: 1.02 }, { t: 234.8, x: 960, y: 540, z: 1.0 }]}>
    <WorkSet s={s} pal="coral" win={false} />
    <Layer>{D({ x: 1720, poses: [[224.7, "shrug"]], exprs: [[224.7, "worried"]], id: "c3d", flip: true })}
      {s >= 227.2 && <g transform={`scale(${pop(s, 227.2)})`} style={{ transformOrigin: "380px 700px" }}><Actor x={380} y={DG(72)} R={72} L={GUEST("#3d8ad6", "spiky", "#6a3a1a")} poses={[[0, "holdLook"]]} exprs={[[0, "sad"]]} id="c3a" /></g>}
      {s >= 229.8 && <g transform={`scale(${pop(s, 229.8)})`} style={{ transformOrigin: "800px 700px" }}><Actor x={740} y={DG(80)} R={80} L={GUEST("#5fd38a", "bob")} poses={[[0, "shrug"]]} exprs={[[0, "worried"]]} id="c3b" /><Actor x={880} y={DG(66)} R={66} L={GUEST("#ffcf3f", "swoop")} poses={[[0, "idle"]]} exprs={[[0, "sad"]]} id="c3c" /></g>}
      {s >= 232.2 && <g transform={`scale(${pop(s, 232.2)})`} style={{ transformOrigin: "1250px 700px" }}><Actor x={1250} y={DG(84)} R={84} L={GUEST("#ff7a9a", "side")} poses={[[0, "point"]]} exprs={[[0, "worried"]]} id="c3e" /></g>}</Layer><Table />
    <Layer><Pop s={s} t={227.6} x={380} y={300}><Label text="LITTLE LEAGUE: 12" size={36} c="#7fc8ff" /></Pop><Pop s={s} t={230.2} x={810} y={260}><Label text="FAMILY REUNION" size={36} c="#5fd38a" /></Pop><Pop s={s} t={232.6} x={1250} y={300}><Label text="SMALL BIZ: 15" size={36} c="#ff7a9a" /></Pop>
      <Stamp s={s} t={233.6} x={820} y={540} text="LEFT OUT" /></Layer></Cam>; };

export const C4: React.FC = () => { const s = useS(); const d = pr(s, 236.0, 0.5, eio);
  return <Cam keys={[{ t: 234.8, x: 760, y: 600, z: 1.25 }, { t: 240.8, x: 960, y: 560, z: 1.0 }, { t: 255.1, x: 960, y: 560, z: 1.05 }]} shake={[{ t: 236.5, amp: 10, dur: 0.3 }]}>
    <WorkSet s={s} pal="mustard" />
    <Layer>{D({ x: 1580, poses: [[234.8, "leanIn"], [243.8, "point"], [248.4, "holdLook"]], exprs: [[234.8, "focused"], [243.8, "happy"], [248.4, "smirk"]], id: "c4d", flip: true })}</Layer><Table />
    <Layer><g transform={`translate(700,${TABLE_Y + 10})`}><HatPress down={d} logo={s > 236.6} /></g>
      <Pop s={s} t={237.0} x={700} y={300}><Label text="CURVED PLATE" size={44} c="#7fc8ff" /></Pop>
      <Price s={s} t={241.1} x={1180} y={300} label="HAT PRESS" v="$90–$200" c="#3d8ad6" />
      <Price s={s} t={244.0} x={1180} y={560} label="CUSTOM HAT" v="$15–$30" />
      <Pop s={s} t={248.6} x={760} y={150}><Label text="ORDERS BIG SHOPS SKIP" size={52} c="#ffcf3f" /></Pop></Layer></Cam>; };

// ===================== #4 CUTTING MACHINE =====================
export const K1: React.FC = () => { const s = useS(); const p = pr(s, 258.4, 9.0, (t) => t);
  return <Cam keys={[{ t: 255.1, x: 960, y: 560, z: 1.0 }, { t: 258.4, x: 900, y: 600, z: 1.08 }, { t: 269.6, x: 900, y: 600, z: 1.12 }]}>
    <WorkSet s={s} pal="violet" />
    <Layer>{D({ x: 1600, poses: [[255.1, "idle"], [258.0, "leanIn"]], exprs: [[255.1, "happy"], [258.0, "focused"]], id: "k1d", flip: true })}</Layer><Table />
    <Layer><g transform={`translate(860,${TABLE_Y + 6})`}><Cutter s={s} p={p} /></g><MachineCard s={s} t={255.2} n={4} name="CUTTING MACHINE" c="#3dc2b0" />
      <Pop s={s} t={260.2} x={860} y={440}><Label text="COMPUTER-CONTROLLED BLADE" size={36} c="#fff" /></Pop></Layer></Cam>; };

export const K2: React.FC = () => { const s = useS(); const g1 = pr(s, 285.8, 1.0, eio), g2 = pr(s, 290.4, 1.0, eio), g3 = pr(s, 292.8, 1.0, eio); const H = 520;
  const bar = (x: number, parts: [number, string, string][], k: number[]) => { let y = 900; return parts.map(([v, c, l], i) => { const h = (v / 800) * H * k[i]; y -= h; return <g key={i}><rect x={x} y={y} width={240} height={h} fill={c} stroke={INK} strokeWidth={7} />{k[i] > 0.6 && <T x={x + 120} y={y + h / 2 + 14} size={34} c={INK}>{l}</T>}</g>; }); };
  return <AbsoluteFill><Board s={s} />
    <Layer><Pop s={s} t={275.0} x={960} y={140}><Label text="CRICUT · NASDAQ IPO · 2021" size={54} c="#ffcf3f" /></Pop>
      <Pop s={s} t={279.2} x={960} y={280}><T x={0} y={30} size={110} c="#fff">≈ $1.3 BILLION</T></Pop><Hand x={960} y={350} size={40} s={s} t={280.6} color="#bfe8ff">2021 revenue</Hand>
      {bar(560, [[552, "#ff7a9a", "$552M"], [206, "#ffcf3f", "$206M"]], [g1, g2])}{bar(1120, [[548, "#7fc8ff", "$548M"]], [g3])}
      {g1 > 0.6 && <T x={680} y={960} size={36} c="#fff">MATERIALS + SUBS</T>}{g3 > 0.6 && <T x={1240} y={960} size={36} c="#fff">MACHINES</T>}
      {g2 > 0.6 && <Pop s={s} t={291.6} x={330} y={520}><Label text="SUBSCRIPTIONS" size={30} c="#ffcf3f" /></Pop>}
      <Pop s={s} t={297.0} x={960} y={1030}><Label text="WHAT GETS USED UP ≈ THE MACHINE ITSELF" size={42} c="#5fd38a" /></Pop></Layer></AbsoluteFill>; };

export const K3: React.FC = () => { const s = useS(); const ic: [number, number, string, React.ReactNode][] = [
  [313.0, 1100, "VINYL", <g><rect x={-60} y={-40} width={120} height={80} rx={40} fill="#ff7a9a" stroke={INK} strokeWidth={6} /><circle cx={-60} r={40} fill="#ff9ab4" stroke={INK} strokeWidth={6} /></g>],
  [314.6, 1380, "BLADES", <path d="M-50,30 L40,-40 L60,-20 L-30,50Z" fill="#c9ced6" stroke={INK} strokeWidth={6} />],
  [317.4, 1660, "SUBSCRIPTION", <g><rect x={-55} y={-45} width={110} height={90} rx={12} fill="#3dc2b0" stroke={INK} strokeWidth={6} /><path d="M-20,-10 a20,20 0 1 1 0,20" stroke="#fff" strokeWidth={8} fill="none" /></g>]];
  return <Cam keys={[{ t: 302.6, x: 960, y: 560, z: 1.0 }, { t: 319.4, x: 960, y: 540, z: 1.04 }]}>
    <WorkSet s={s} pal="violet" win={false} />
    <Layer>{D({ x: 300, poses: [[302.6, "point"], [312.5, "shrug"]], exprs: [[302.6, "happy"], [312.5, "smirk"]], id: "k3d" })}</Layer><Table />
    <Layer><g transform={`translate(760,${TABLE_Y + 6}) scale(0.7)`}><Cutter s={s} p={1} /></g>
      <Price s={s} t={306.0} x={700} y={260} label="ENTRY LEVEL" v="~$150" c="#3dc2b0" /><Price s={s} t={308.6} x={700} y={520} label="MORE COMPLETE" v="$250–$400" c="#6a5acd" />
      {ic.map(([t, x, l, n], i) => <Pop key={i} s={s} t={t} x={x} y={420} bounce><circle r={95} fill="#fff6dc" stroke={INK} strokeWidth={8} />{n}<g transform="translate(0,140)"><Label text={l} size={30} c="#fff" /></g></Pop>)}
      {s > 317.8 && <path d={`M1100,250 Q1380,${150 + Math.sin(s * 3) * 10} 1660,250`} stroke="#ffcf3f" strokeWidth={12} fill="none" strokeDasharray="20 14" strokeDashoffset={-s * 60} />}
      <Pop s={s} t={313.0} x={1380} y={170}><Label text="ONGOING COSTS" size={44} c="#ff7a9a" /></Pop></Layer></Cam>; };

export const K4: React.FC = () => { const s = useS();
  return <Cam keys={[{ t: 319.4, x: 960, y: 540, z: 1.0 }, { t: 326.2, x: 1300, y: 560, z: 1.2 }, { t: 330.3, x: 1300, y: 560, z: 1.24 }]}>
    <Board s={s} c1="#2fb8a8" c2="#0f3b40" />
    <Layer><Pop s={s} t={320.0} x={300} y={300}><rect x={-120} y={-90} width={240} height={180} rx={20} fill="#fff" stroke={INK} strokeWidth={8} /><path d="M-60,0 L0,-50 L60,0 L0,50Z" fill="#ff7a9a" stroke={INK} strokeWidth={6} /><g transform="translate(0,130)"><Label text="DECALS" size={30} /></g></Pop>
      <Pop s={s} t={321.0} x={700} y={300}><rect x={-160} y={-100} width={320} height={200} rx={10} fill="#bfe8ff" stroke={INK} strokeWidth={8} /><T x={0} y={14} size={48} c="#e8344a">OPEN</T><g transform="translate(0,140)"><Label text="STOREFRONTS" size={30} /></g></Pop>
      <Pop s={s} t={322.6} x={300} y={700}><g transform="scale(0.8)"><Shirt c="#3d8ad6" logo={<T x={0} y={20} size={70} c="#fff">23</T>} /></g><g transform="translate(0,140)"><Label text="JERSEYS" size={30} /></g></Pop>
      <Pop s={s} t={323.8} x={700} y={700}><path d="M-170,-60 L170,-60 L150,40 L-150,40Z" fill="none" /><g>{["#ff7a9a", "#ffcf3f", "#7fc8ff", "#5fd38a"].map((c, i) => <path key={i} d={`M${-150 + i * 80},-50 l70,0 l-35,70z`} fill={c} stroke={INK} strokeWidth={5} />)}</g><g transform="translate(0,90)"><Label text="PARTIES" size={30} /></g></Pop>
      <Pop s={s} t={326.0} x={1350} y={520}><path d="M-300,40 L-300,-90 Q-300,-130 -260,-130 L120,-130 L220,-40 L300,-40 L300,40Z" fill="#fff" stroke={INK} strokeWidth={9} /><T x={-80} y={-40} size={48} c="#3d8ad6">JOE'S PLUMBING</T>
        <circle cx={-180} cy={50} r={50} fill="#2a2a32" stroke={INK} strokeWidth={8} /><circle cx={180} cy={50} r={50} fill="#2a2a32" stroke={INK} strokeWidth={8} /></Pop>
      <Pop s={s} t={327.6} x={1200} y={820}><Label text="MATERIAL: $" size={40} c="#7fc8ff" /></Pop><Pop s={s} t={328.4} x={1560} y={820}><Label text="PRICE: $$$" size={40} c="#5fd38a" /></Pop></Layer></Cam>; };

export const K5: React.FC = () => { const s = useS(); const v = pr(s, 337.5, 2.6, eio); const sep = pr(s, 343.0, 1.2, eio);
  return <Cam keys={[{ t: 330.3, x: 960, y: 540, z: 1.0 }, { t: 347.7, x: 960, y: 540, z: 1.05 }]}>
    <WorkSet s={s} pal="teal" win={false} />
    <Layer>{D({ x: 1640, poses: [[330.3, "idle"], [333.8, "point"], [336.0, "holdLook"], [342.6, "shrug"]], exprs: [[330.3, "happy"], [336.0, "focused"], [342.6, "smirk"]], id: "k5d", flip: true })}</Layer><Table />
    <Layer><Pop s={s} t={334.0} x={330} y={180}><Label text="CUTTING = EASY" size={44} c="#5fd38a" /></Pop><Check s={s} t={334.6} x={560} y={180} r={40} />
      <g transform="translate(560,520)">{Array.from({ length: 64 }, (_, i) => { const gx = i % 8, gy = Math.floor(i / 8); const inside = Math.hypot(gx - 3.5, gy - 3.5) < 3.4; return inside && <rect key={i} x={-160 + gx * 40} y={-160 + gy * 40} width={40} height={40} fill="#e8344a" stroke={INK} strokeWidth={2} opacity={1 - v} />; })}
        {v > 0 && <circle r={150} fill="#e8344a" stroke={INK} strokeWidth={8} opacity={v} />}{v > 0.5 && <path d="M-70,-40 L0,40 L70,-40" stroke="#fff" strokeWidth={26} fill="none" strokeLinejoin="round" opacity={v} />}</g>
      <Pop s={s} t={336.4} x={560} y={260}><Label text={v < 0.5 ? "PIXELATED LOGO" : "CLEAN VECTOR"} size={36} c="#fff" /></Pop>
      {s > 343 && [["#e8344a", 0], ["#ffffff", 1]].map(([c, i]) => <g key={i as number} transform={`translate(${1100 + (i as number) * 260 * sep},${520 - (i as number) * 40 * sep})`}><circle r={130} fill={c as string} stroke={INK} strokeWidth={7} opacity={0.95} /><T x={0} y={14} size={36}>{i ? "COLOR 2" : "COLOR 1"}</T></g>)}
      <Hand x={1240} y={760} size={46} s={s} t={344.4} color="#fff">one color at a time</Hand></Layer></Cam>; };

// ===================== #5 LASER (part) =====================
export const L1: React.FC = () => { const s = useS();
  return <Cam keys={[{ t: 347.7, x: 960, y: 560, z: 1.0 }, { t: 357.6, x: 960, y: 560, z: 1.06 }]}>
    <Layer><rect width={1920} height={1080} fill="#4a4038" /><rect width={1920} height={1080} fill="#d9b382" opacity={0.18} /></Layer>
    <Layer><g transform="translate(960,860)"><rect x={-420} y={-360} width={840} height={360} rx={18} fill="#6a6a72" stroke={INK} strokeWidth={10} /><rect x={-380} y={-320} width={760} height={200} rx={10} fill="#2a2a32" stroke={INK} strokeWidth={7} /><Glow cx={0} cy={-220} r={160} color="#ff3d6a" o={0.2 + 0.1 * Math.sin(s * 5)} /><rect x={-420} y={-60} width={840} height={60} fill="#4a4a52" stroke={INK} strokeWidth={8} /></g>
      <rect y={860} width={1920} height={220} fill="#3a3028" /><MachineCard s={s} t={347.8} n={5} name="LASER ENGRAVER" c="#ff9a3d" />
      <Pop s={s} t={350.6} x={500} y={500}><Label text="~10 YEARS AGO" size={44} c="#e9dcc0" /></Pop><Pop s={s} t={352.4} x={1420} y={500}><Label text="$ THOUSANDS" size={56} c="#ff7a9a" /></Pop>
      <Hand x={960} y={980} size={48} s={s} t={354.6} color="#e9dcc0">only for established shops</Hand></Layer></Cam>; };

