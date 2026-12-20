// Shots 5:57–11:33 — #5 laser (rest), #6 button maker, #7 embroidery, #8 3D printer, #9 tufting gun, #10 thermal label printer, CTA.
import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { clamp, eio, eout, S, Cam } from "../../styles/stickstory/core";
import { useT } from "../../styles/stickstory/stickmanKit";
import { Actor, GUEST, Photo } from "../cines/sets";
import { DAVID, TABLE_Y, WorkSet, Table, Board, Spot, MachineCard, Price, Cross, Check, Pop, Label, Shirt, Phone, Box, Coin, Smoke, Clock, Gear, Calendar, Laptop,
  Laser, ButtonPress, Embroidery, Printer3D, TuftGun, LabelPrinter, Pin, Yarn, Rug, Jar, Sparkle, walkX, bob, DG, mimg, T, Title, Hand, Stamp, Glow, pop, pr, INK, Layer, rnd } from "./kit";

const useS = useT;
const DY = TABLE_Y + 40 - 1.85 * 118;
const D = (p: { x: number; poses: [number, string][]; exprs: [number, any][]; id: string; flip?: boolean; y?: number; R?: number; sweat?: boolean }) =>
  <Actor x={p.x} y={p.y ?? DY} R={p.R ?? 118} L={DAVID} poses={p.poses} exprs={p.exprs} rim="#ffe08a" id={p.id} flip={p.flip} sweat={p.sweat} />;

// ===================== #5 LASER (rest) =====================
export const L2: React.FC = () => { const s = useS(); const drop = pr(s, 358.0, 1.6, eio);
  return <AbsoluteFill><Board s={s} c1="#e8735a" c2="#5a1f2a" />
    <Layer><g><line x1={300} y1={900} x2={1000} y2={900} stroke="#fff" strokeWidth={6} /><line x1={300} y1={900} x2={300} y2={380} stroke="#fff" strokeWidth={6} />
      <path d={`M320,${420} Q${560},${430 + 380 * drop} ${320 + 640 * drop},${420 + 420 * drop}`} stroke="#ffcf3f" strokeWidth={14} fill="none" strokeLinecap="round" />
      {drop > 0.9 && <circle cx={960} cy={840} r={22} fill="#ffcf3f" stroke={INK} strokeWidth={6} />}<T x={300} y={950} size={34} c="#fff" a="start">THEN</T><T x={980} y={950} size={34} c="#fff" a="end">NOW</T></g>
      <Price s={s} t={359.4} x={760} y={260} label="ENTRY DIODE LASER" v="$170–$300" c="#ff9a3d" />
      {[["DIODE", 0.25, "#5fd38a", 365.6], ["CO2", 0.7, "#ff7a9a", 367.6], ["FIBER", 0.95, "#ff7a9a", 368.4]].map(([l, v, c, t], i) => s >= (t as number) && <g key={i} transform={`translate(1220,${380 + i * 120})`}>
        <rect x={0} y={-40} width={560 * (v as number) * pr(s, t as number, 0.5)} height={76} rx={14} fill={c as string} stroke={INK} strokeWidth={6} /><T x={-20} y={12} size={38} c="#fff" a="end">{l as string}</T></g>)}
      <Pop s={s} t={365.6} x={1500} y={260}><Label text="COST TO BUILD" size={38} c="#fff" /></Pop>
      {["xTool", "Atomstack", "Ortur"].map((b, i) => <Pop key={b} s={s} t={371.6 + i * 0.6} x={1260 + i * 230} y={780}><Label text={b} size={36} c="#fff" /></Pop>)}
      <Hand x={1500} y={920} size={44} s={s} t={375.4} color="#ffe08a">open-frame, assembled at home</Hand></Layer></AbsoluteFill>; };

export const L3: React.FC = () => { const s = useS(); const p = pr(s, 379.2, 6.4, (t) => t); const name = "EMMA"; const shown = name.slice(0, Math.ceil(p * name.length));
  return <Cam keys={[{ t: 378.8, x: 860, y: 620, z: 1.25 }, { t: 386.2, x: 960, y: 560, z: 1.0 }, { t: 393, x: 960, y: 560, z: 1.04 }]}>
    <WorkSet s={s} pal="mustard" />
    <Layer>{D({ x: 1600, poses: [[378.8, "leanIn"], [386.4, "point"]], exprs: [[378.8, "focused"], [386.4, "happy"]], id: "l3d", flip: true })}</Layer><Table />
    <Layer><g transform={`translate(860,${TABLE_Y + 6})`}><rect x={-200} y={-70} width={400} height={60} rx={10} fill="#d9a066" stroke={INK} strokeWidth={6} /><T x={0} y={-26} size={44} c="#5a2f1a" f={S.hand}>{shown}</T><Laser s={s} on={s > 379.2 && s < 385.6} /></g>
      {s > 379.2 && s < 385.6 && <Smoke s={s} x={860} y={TABLE_Y - 80} n={4} o={0.4} />}
      <Pop s={s} t={381.6} x={860} y={250}><Label text="WOOD · LEATHER · ACRYLIC · COATED METAL" size={34} c="#fff" /></Pop>
      <Pop s={s} t={386.6} x={1240} y={420}><g><rect x={-50} y={-70} width={100} height={130} rx={24} fill="#d9a066" stroke={INK} strokeWidth={6} /><circle cy={-50} r={10} fill="#fff6dc" stroke={INK} strokeWidth={4} /><T x={0} y={20} size={36} c="#5a2f1a" f={S.hand}>Max</T></g></Pop>
      <Price s={s} t={387.4} x={1240} y={640} label="KEYCHAIN" v="$5–$10" sz={0.85} />
      <Pop s={s} t={389.6} x={420} y={420}><rect x={-150} y={-90} width={300} height={180} rx={30} fill="#c48850" stroke={INK} strokeWidth={7} /><T x={0} y={14} size={44} c="#5a2f1a" f={S.hand}>The Smiths</T></Pop>
      <Price s={s} t={390.2} x={420} y={640} label="CUTTING BOARD" v="$25–$45" sz={0.85} /></Layer></Cam>; };

export const L4: React.FC = () => { const s = useS();
  return <Cam keys={[{ t: 393, x: 960, y: 560, z: 1.0 }, { t: 396.4, x: 900, y: 520, z: 1.15 }, { t: 409.9, x: 960, y: 540, z: 1.02 }]} shake={[{ t: 396.6, amp: 8, dur: 0.4 }]}>
    <WorkSet s={s} pal="mustard" win={false} />
    <Layer>{D({ x: 1300, poses: [[393, "point"], [396.4, "recoil"], [398.5, "headGrab"], [402.5, "holdLook"], [406.2, "shrug"]], exprs: [[393, "focused"], [396.4, "shock"], [398.5, "worried"], [402.5, "happy"], [406.2, "smirk"]], id: "l4d", sweat: s > 396.4 && s < 402.4 })}</Layer><Table />
    <Layer><g transform={`translate(700,${TABLE_Y + 6})`}><Laser s={s} on={s < 402.4} /></g>{s > 396.2 && <Smoke s={s} x={700} y={TABLE_Y - 120} n={8} c="#9a9aa8" o={s > 403 ? 0.25 : 0.8} />}
      <Pop s={s} t={396.6} x={700} y={240}><Label text="SMOKE + FUMES" size={46} c="#ff7a9a" /></Pop>
      <Pop s={s} t={402.6} x={1640} y={300}><circle r={90} fill="#c9ced6" stroke={INK} strokeWidth={8} /><g transform={`rotate(${s * 400})`}>{[0, 1, 2, 3].map((i) => <path key={i} d="M0,0 Q30,-40 0,-75 Q-20,-40 0,0" fill="#7fc8ff" stroke={INK} strokeWidth={4} transform={`rotate(${i * 90})`} />)}</g><circle r={14} fill={INK} /><g transform="translate(0,130)"><Label text="EXHAUST FAN" size={30} c="#fff" /></g></Pop>
      <Pop s={s} t={404.8} x={1640} y={640}><g><rect x={-110} y={-36} width={220} height={72} rx={36} fill="#5fd38a" stroke={INK} strokeWidth={7} opacity={0.85} /><line x1={0} y1={-36} x2={0} y2={36} stroke={INK} strokeWidth={6} /></g><g transform="translate(0,100)"><Label text="EYE PROTECTION" size={30} c="#fff" /></g></Pop>
      <Pop s={s} t={406.4} x={700} y={150}><Label text="EXTRA COST + SAFETY" size={54} c="#ffcf3f" /></Pop></Layer></Cam>; };

// ===================== #6 BUTTON MAKER =====================
export const B1: React.FC = () => { const s = useS();
  return <Cam keys={[{ t: 409.9, x: 960, y: 560, z: 1.0 }, { t: 420.6, x: 960, y: 540, z: 1.08 }]}>
    <Layer><rect width={1920} height={1080} fill="#d9c4a0" /><rect width={1920} height={1080} fill="#7a5a3a" opacity={0.25} />{Array.from({ length: 40 }, (_, i) => <circle key={i} cx={rnd(i) * 1920} cy={rnd(i + 3) * 1080} r={2 + rnd(i + 1) * 3} fill="#5a3a1a" opacity={0.25} />)}</Layer>
    <Photo src={mimg("button_maker.jpg")} x={560} y={600} w={520} h={560} s={s} t={410.2} contain rot={-3} />
    <Layer><MachineCard s={s} t={410.0} n={6} name="BUTTON MAKER" c="#8fd3ff" />
      <Pop s={s} t={415.2} x={1340} y={430}><T x={0} y={40} size={170} c="#5a3a1a" f={S.hand}>1896</T></Pop>
      <Pop s={s} t={417.4} x={1340} y={620}><Label text="WHITEHEAD & HOAG · NEW JERSEY" size={36} c="#e9dcc0" /></Pop>
      <Pop s={s} t={419.0} x={1340} y={780}><Label text="PATENT" size={44} c="#ffcf3f" /></Pop></Layer></Cam>; };

export const B2: React.FC = () => { const s = useS(); const ex = pr(s, 420.8, 0.8, eio);
  return <AbsoluteFill><Board s={s} c1="#a07850" c2="#4a3020" />
    <Layer>{s < 425.6 ? <g transform="translate(960,560)">
      {[["PRINTED PAPER", "#fff6dc", 421.0], ["CLEAR FILM", "rgba(200,235,255,0.7)", 422.2], ["METAL SHELL", "#c9ced6", 423.4], ["PIN", "#9aa6b8", 424.4]].map(([l, c, t], i) => s >= (t as number) &&
        <g key={i} transform={`translate(${(i - 1.5) * 300 * ex},0) scale(${pop(s, t as number)})`}><ellipse rx={120} ry={i === 3 ? 20 : 120} fill={c as string} stroke={INK} strokeWidth={7} />{i === 0 && <T x={0} y={14} size={40} c="#e8344a">VOTE</T>}<g transform="translate(0,190)"><Label text={l as string} size={28} c="#fff" /></g></g>)}</g>
      : <g><Pop s={s} t={425.8} x={960} y={150}><Label text="1896 PRESIDENTIAL ELECTION" size={50} c="#e9dcc0" /></Pop>
        {Array.from({ length: Math.floor(interpolate(s, [427, 431], [0, 16], clamp)) }, (_, i) => <g key={i} transform={`translate(${330 + (i % 8) * 180},${430 + Math.floor(i / 8) * 220}) scale(${pop(s, 427 + i * 0.25) * 0.95}) rotate(${(rnd(i) - 0.5) * 20})`}>
          <Pin vintage c={i % 2 ? "#b3261e" : "#26386b"} txt={i % 2 ? "BRYAN" : "McKINLEY"} r={70} /></g>)}
        <Pop s={s} t={430.0} x={960} y={950}><Label text="2,000+ DESIGNS" size={56} c="#ffcf3f" /></Pop></g>}</Layer></AbsoluteFill>; };

export const B3: React.FC = () => { const s = useS(); const lev = Math.max(0, Math.sin(Math.max(0, s - 437.0) * 2.6));
  return <Cam keys={[{ t: 433.5, x: 960, y: 560, z: 1.0 }, { t: 441, x: 900, y: 600, z: 1.12 }]}>
    <WorkSet s={s} pal="navy" />
    <Layer>{D({ x: 1450, poses: [[433.5, "idle"], [437.0, "leanIn"]], exprs: [[433.5, "happy"], [437.0, "focused"]], id: "b3d" })}</Layer><Table />
    <Layer><g transform={`translate(800,${TABLE_Y + 6})`}><ButtonPress lever={lev} /></g>{s > 438 && <Sparkle s={s} t={438.6} x={720} y={TABLE_Y - 120} />}
      <Pop s={s} t={433.8} x={800} y={200}><Label text="SAME MECHANICS, 100+ YEARS" size={44} c="#ffcf3f" /></Pop>
      <Pop s={s} t={438.8} x={360} y={420}><g><rect x={-50} y={-30} width={100} height={60} rx={10} fill="#fff" stroke={INK} strokeWidth={6} /><rect x={-30} y={30} width={14} height={40} fill="#c9ced6" stroke={INK} strokeWidth={4} /><rect x={16} y={30} width={14} height={40} fill="#c9ced6" stroke={INK} strokeWidth={4} /></g></Pop><Cross s={s} t={439.2} x={430} y={360} r={40} />
      <Pop s={s} t={439.4} x={360} y={560}><Label text="NO ELECTRICITY" size={34} c="#fff" /></Pop></Layer></Cam>; };

export const B4: React.FC = () => { const s = useS(); const groups = [["BANDS", 451.3, "#ff7a9a"], ["SCHOOLS", 452.4, "#7fc8ff"], ["CAMPAIGNS", 453.4, "#ffcf3f"], ["CONVENTIONS", 454.5, "#5fd38a"]] as const;
  return <Cam keys={[{ t: 441, x: 960, y: 540, z: 1.0 }, { t: 458, x: 960, y: 540, z: 1.04 }]}>
    <WorkSet s={s} pal="navy" win={false} />
    <Photo src={mimg("button_uses.jpg")} x={380} y={420} w={480} h={480} s={s} t={441.2} contain rot={-3} />
    <Layer><Price s={s} t={441.6} x={960} y={250} label="BASIC MACHINE" v="$40–$100" c="#3d8ad6" /><Pop s={s} t={444.6} x={1500} y={250}><Label text="FEW CENTS / BUTTON" size={40} c="#5fd38a" /></Pop>
      <Pop s={s} t={447.6} x={1200} y={430}><Label text="THE BUSINESS = VOLUME" size={50} c="#ffcf3f" /></Pop>
      {groups.map(([l, t, c], i) => s >= t && <g key={l} transform={`translate(${780 + i * 300},800)`}>{Array.from({ length: Math.min(12, Math.floor((s - t) * 8)) }, (_, k) => <g key={k} transform={`translate(${(k % 3 - 1) * 40},${-Math.floor(k / 3) * 34})`}><Pin c={c} r={28} /></g>)}
        <g transform="translate(0,90)"><Label text={l} size={28} c="#fff" /></g></g>)}
      <Pop s={s} t={455.6} x={1200} y={560}><Label text="100–200 PER ORDER" size={40} c="#fff" /></Pop></Layer></Cam>; };

// ===================== #7 EMBROIDERY =====================
export const E1: React.FC = () => { const s = useS();
  return <Cam keys={[{ t: 458, x: 960, y: 560, z: 1.0 }, { t: 464.3, x: 960, y: 600, z: 1.1 }]}>
    <WorkSet s={s} pal="violet" />
    <Layer>{D({ x: 1550, poses: [[458, "idle"], [460.8, "point"]], exprs: [[458, "happy"]], id: "e1d", flip: true })}</Layer><Table />
    <Layer><g transform={`translate(800,${TABLE_Y + 6})`}><Embroidery s={s} p={pr(s, 459, 5)} /></g><MachineCard s={s} t={458.1} n={7} name="EMBROIDERY MACHINE" c="#ff7a9a" />
      <Pop s={s} t={461.6} x={800} y={420}><Label text="A DIFFERENT PRICING MODEL" size={40} c="#fff" /></Pop></Layer></Cam>; };

export const E2: React.FC = () => { const s = useS(); const c1 = Math.floor(interpolate(s, [468.6, 470.6], [0, 6000], clamp)); const c2 = Math.floor(interpolate(s, [472.4, 475.4], [0, 30000], clamp));
  return <AbsoluteFill><Board s={s} c1="#6a5acd" c2="#241a5a" />
    <Layer><Title x={960} y={170} size={92} s={s} t={464.4} color="#ffcf3f">PRICED PER STITCH</Title>
      <Pop s={s} t={468.4} x={560} y={560}><g transform="scale(1.3)"><Shirt c="#fff" logo={<g transform="translate(40,-50)"><circle r={22} fill="#e8344a" stroke={INK} strokeWidth={4} /></g>} /></g></Pop>
      {s > 468.6 && <g transform="translate(560,860)"><Label text={`CHEST LOGO ≈ ${c1.toLocaleString("en-US")}`} size={40} c="#fff" /></g>}
      <Pop s={s} t={472.2} x={1360} y={560}><g transform="scale(1.3)"><Shirt c="#3d8ad6" logo={<g><circle cy={0} r={70} fill="#ffcf3f" stroke={INK} strokeWidth={5} /><T x={0} y={14} size={40}>★★</T></g>} /></g></Pop>
      {s > 472.4 && <g transform="translate(1360,860)"><Label text={`BACK DESIGN ${c2.toLocaleString("en-US")}+`} size={40} c="#ffcf3f" /></g>}</Layer></AbsoluteFill>; };

export const E3: React.FC = () => { const s = useS();
  return <AbsoluteFill><Board s={s} c1="#2fb8a8" c2="#0f3b40" />
    <Layer><Pop s={s} t={477.2} x={960} y={220}><Label text="INDUSTRY GUIDES: $1–$3 PER 1,000 STITCHES" size={46} c="#fff" /></Pop>
      <g transform="translate(960,560)"><rect x={-640} y={-140} width={1280} height={280} rx={30} fill="#fff6dc" stroke={INK} strokeWidth={10} />
        {s > 482.8 && <T x={-420} y={30} size={90}>8,000</T>}{s > 484.2 && <T x={-180} y={30} size={90} c="#888">×</T>}{s > 485.0 && <T x={60} y={30} size={90}>$2/1K</T>}{s > 486.6 && <T x={300} y={30} size={90} c="#888">=</T>}
        {s > 487.4 && <g transform={`translate(500,0) scale(${pop(s, 487.4)})`}><T x={0} y={30} size={110} c="#2fa85a">$16</T></g>}</g>
      <Hand x={960} y={860} size={50} s={s} t={488.2} color="#fff">not counting the garment</Hand></Layer></AbsoluteFill>; };

export const E4: React.FC = () => { const s = useS(); const p = pr(s, 493.2, 2.2, eio);
  return <Cam keys={[{ t: 489.6, x: 960, y: 540, z: 1.0 }, { t: 498.8, x: 960, y: 540, z: 1.06 }]}>
    <WorkSet s={s} pal="violet" win={false} />
    <Layer>{D({ x: 330, poses: [[489.6, "shrug"], [493, "point"]], exprs: [[489.6, "smirk"], [493, "focused"]], id: "e4d" })}</Layer><Table />
    <Layer><Pop s={s} t={490.0} x={760} y={430}><circle r={130} fill="#e8344a" stroke={INK} strokeWidth={9} /><T x={0} y={30} size={90} c="#fff">CO</T><g transform="translate(0,180)"><Label text="LOGO.PNG" size={30} c="#fff" /></g></Pop>
      {s > 493.2 && <path d={`M920,430 L${920 + 300 * p},430`} stroke="#ffcf3f" strokeWidth={16} strokeDasharray="24 14" />}
      <Pop s={s} t={495.0} x={1420} y={430}><g transform="scale(0.8)"><Laptop screen={<g>{Array.from({ length: 30 }, (_, i) => <path key={i} d={`M${-110 + (i % 10) * 22},${-150 + Math.floor(i / 10) * 40} l14,24`} stroke="#e8344a" strokeWidth={4} />)}</g>} /></g><g transform="translate(0,120)"><Label text="DIGITIZING" size={34} c="#7fc8ff" /></g></Pop>
      <Stamp s={s} t={497.0} x={1100} y={720} text="CHARGED SEPARATELY" size={64} /></Layer></Cam>; };

export const E5: React.FC = () => { const s = useS(); const multi = s > 512.4;
  return <Cam keys={[{ t: 498.8, x: 960, y: 560, z: 1.05 }, { t: 512.4, x: 960, y: 560, z: 1.0 }, { t: 516.1, x: 960, y: 540, z: 0.98 }]}>
    <WorkSet s={s} pal={multi ? "navy" : "violet"} />
    <Layer>{D({ x: 1650, poses: [[498.8, "point"], [505.8, "holdLook"], [512.4, "shrug"]], exprs: [[498.8, "happy"], [505.8, "focused"], [512.4, "worried"]], id: "e5d", flip: true })}</Layer><Table />
    <Layer><g transform={`translate(${multi ? 820 : 700},${TABLE_Y + 6})`}><Embroidery s={s} p={(s * 0.3) % 1} heads={multi ? 6 : 1} /></g>
      {!multi && <><Price s={s} t={499.2} x={1150} y={250} label="HOME MACHINE" v="$300–$500" c="#ff7a9a" />
        <Pop s={s} t={505.9} x={1150} y={470}><Label text="1 PIECE AT A TIME" size={38} c="#fff" /></Pop><Pop s={s} t={507.8} x={1150} y={570}><Label text="MANUAL COLOR CHANGES" size={38} c="#fff" /></Pop>
        <Pop s={s} t={510.0} x={700} y={240}><Label text="SMALL + PERSONALIZED ✓" size={40} c="#5fd38a" /></Pop></>}
      {multi && <Pop s={s} t={512.6} x={820} y={200}><Label text="MULTI-HEAD SHOP" size={54} c="#ffcf3f" /></Pop>}</Layer></Cam>; };

// ===================== #8 3D PRINTER =====================
export const P1: React.FC = () => { const s = useS();
  return <Cam keys={[{ t: 516.1, x: 960, y: 560, z: 1.0 }, { t: 522, x: 960, y: 600, z: 1.08 }]}>
    <WorkSet s={s} pal="teal" />
    <Layer>{D({ x: 1550, poses: [[516.1, "idle"], [518.9, "shrug"]], exprs: [[516.1, "happy"], [518.9, "smirk"]], id: "p1d", flip: true })}</Layer><Table />
    <Layer><g transform={`translate(800,${TABLE_Y + 6})`}><Printer3D s={s} p={pr(s, 516.4, 5.6)} /></g><MachineCard s={s} t={516.2} n={8} name="3D PRINTER" c="#3dc2b0" />
      <Pop s={s} t={519.4} x={800} y={250}><Label text="IMAGE ≠ REALITY" size={46} c="#ff7a9a" /></Pop></Layer></Cam>; };

export const P2: React.FC = () => { const s = useS(); const real = s > 527.4; const hrs = interpolate(s, [528, 534], [0, 10], clamp);
  return <Cam keys={[{ t: 522, x: 960, y: 560, z: 1.0 }, { t: 542.4, x: 960, y: 560, z: 1.04 }]}>
    <WorkSet s={s} pal="teal" win={false} />
    <Layer>{D({ x: 330, poses: [[522, "point"], [527.4, "shrug"], [535.8, "holdLook"]], exprs: [[522, "happy"], [527.4, "worried"], [535.8, "focused"]], id: "p2d" })}</Layer><Table />
    <Layer>{!real ? <g><Pop s={s} t={522.4} x={900} y={TABLE_Y - 60}><circle r={60} fill="#e8344a" stroke={INK} strokeWidth={8} /><T x={0} y={14} size={34} c="#fff">PRINT</T></Pop><Sparkle s={s} t={524.6} x={1200} y={TABLE_Y - 120} /><Pop s={s} t={524.8} x={1200} y={TABLE_Y - 80}><Gear r={50} c="#ff7a3a" /></Pop>
        <Pop s={s} t={523.4} x={1050} y={300}><Label text="WHAT PEOPLE PICTURE: MINUTES" size={40} c="#fff" /></Pop></g>
      : <g><g transform={`translate(950,${TABLE_Y + 6})`}><Printer3D s={s} p={Math.min(1, (s - 527.4) / 12)} /></g><g transform="translate(1500,330)"><Clock s={s} r={100} speed={3} /></g>
        <Pop s={s} t={528.0} x={1500} y={510}><Label text={`${Math.round(hrs)} HOURS`} size={54} c="#ffcf3f" /></Pop><Pop s={s} t={531.0} x={950} y={180}><Label text="LAYER BY LAYER · ~400°F" size={40} c="#fff" /></Pop>
        {s > 536 && <g><Pop s={s} t={536.2} x={1500} y={700}><Label text="PLASTIC = CHEAP" size={36} c="#5fd38a" /></Pop><Pop s={s} t={540.9} x={1500} y={800}><Label text="MACHINE HOURS = SCARCE" size={36} c="#ff7a9a" /></Pop></g>}</g>}</Layer></Cam>; };

export const P3: React.FC = () => { const s = useS(); const hi = s > 553.4;
  return <AbsoluteFill><Board s={s} c1="#3d8ad6" c2="#14306a" />
    <Layer><Price s={s} t={542.8} x={960} y={190} label="RELIABLE ENTRY MODELS" v="$180–$300" c="#3dc2b0" />
      <g opacity={hi ? 0.35 : 1}><Pop s={s} t={548.2} x={420} y={600}><g><circle cy={-60} r={50} fill="#ff9ab4" stroke={INK} strokeWidth={7} /><rect x={-50} y={-10} width={100} height={130} rx={30} fill="#ff9ab4" stroke={INK} strokeWidth={7} /></g><g transform="translate(0,200)"><Label text="FIGURES" size={34} c="#fff" /></g></Pop></g>
      {[["DISCONTINUED PART", 553.8, <Gear r={60} c="#ff7a3a" />], ["CUSTOM BRACKET", 556.2, <path d="M-60,40 L-60,-50 L-20,-50 L-20,0 L60,0 L60,40Z" fill="#7fc8ff" stroke={INK} strokeWidth={7} />], ["APPLIANCE GEAR", 557.8, <Gear r={45} c="#5fd38a" rot={s * 50} />]].map(([l, t, n], i) =>
        <Pop key={i} s={s} t={t as number} x={900 + i * 380} y={600} bounce><circle r={110} fill="#fff6dc" stroke={INK} strokeWidth={8} />{n as React.ReactNode}<g transform="translate(0,200)"><Label text={l as string} size={30} c="#ffcf3f" /></g></Pop>)}
      {hi && <Pop s={s} t={553.6} x={1280} y={370}><Label text="WHAT NOBODY ELSE HAS → PAYS BETTER" size={40} c="#5fd38a" /></Pop>}</Layer></AbsoluteFill>; };

export const P4: React.FC = () => { const s = useS();
  return <Cam keys={[{ t: 559.9, x: 960, y: 560, z: 1.0 }, { t: 568.9, x: 1000, y: 520, z: 1.12 }]}>
    <WorkSet s={s} pal="navy" win={false} />
    <Layer>{D({ x: 1550, poses: [[559.9, "point"], [563.4, "mouse"]], exprs: [[559.9, "smirk"], [563.4, "focused"]], id: "p4d", flip: true })}</Layer><Table />
    <Layer><g transform={`translate(860,${TABLE_Y + 6}) scale(1.6)`}><Laptop screen={<g transform={`translate(0,-95) rotate(${s * 40})`}><g opacity={0.9}>{Array.from({ length: 10 }, (_, i) => <line key={i} x1={0} y1={0} x2={0} y2={-58} stroke="#3d8ad6" strokeWidth={3} transform={`rotate(${i * 36})`} />)}<circle r={44} fill="none" stroke="#3d8ad6" strokeWidth={3} /><circle r={16} fill="none" stroke="#3d8ad6" strokeWidth={3} /></g></g>} /></g>
      <Pop s={s} t={560.2} x={860} y={180}><Label text="THE REAL SKILL" size={50} c="#ffcf3f" /></Pop>
      <Pop s={s} t={563.6} x={400} y={360}><Label text="DESIGN > PRINT" size={56} c="#5fd38a" /></Pop></Layer></Cam>; };

// ===================== #9 TUFTING GUN =====================
export const T1: React.FC = () => { const s = useS(); const p = pr(s, 572.0, 5.5);
  return <Cam keys={[{ t: 568.9, x: 960, y: 560, z: 1.0 }, { t: 578.5, x: 960, y: 560, z: 1.06 }]}>
    <WorkSet s={s} pal="coral" />
    <Layer>{D({ x: 420, poses: [[568.9, "idle"], [571.4, "holdLook"]], exprs: [[568.9, "happy"], [571.4, "laugh"]], id: "t1d" })}</Layer><Table />
    <Layer><MachineCard s={s} t={569.0} n={9} name="TUFTING GUN" c="#ff7a9a" />
      <Pop s={s} t={571.4} x={1200} y={560} sc={2.1}><Phone screen={<g transform="translate(0,-10) scale(0.25)"><Rug p={p} /></g>} /></Pop>
      {s > 572 && [0, 1, 2, 3].map((i) => { const q = ((s - 572) * 0.6 + i * 0.25) % 1; return <g key={i} transform={`translate(${1420 + i * 30},${700 - q * 400})`} opacity={1 - q}><path d="M0,10 C-30,-20 -10,-40 0,-20 C10,-40 30,-20 0,10Z" fill="#ff4f6d" stroke={INK} strokeWidth={4} /></g>; })}
      <Pop s={s} t={573.0} x={1560} y={260}><Label text="SOCIAL MEDIA FAMOUS" size={36} c="#fff" /></Pop></Layer></Cam>; };

export const T2: React.FC = () => { const s = useS(); const p = pr(s, 578.6, 5.0); const items = [["FRAME", 587.6], ["BACKING FABRIC", 588.8], ["GLUE", 590.4], ["LOTS OF YARN", 591.6]] as const;
  return <Cam keys={[{ t: 578.5, x: 760, y: 500, z: 1.15 }, { t: 584, x: 960, y: 540, z: 1.0 }, { t: 593.6, x: 960, y: 540, z: 1.04 }]}>
    <WorkSet s={s} pal="coral" win={false} />
    <Layer><g transform="translate(700,470)"><rect x={-280} y={-280} width={560} height={560} rx={10} fill="#d9a066" stroke={INK} strokeWidth={10} /><rect x={-240} y={-240} width={480} height={480} fill="#fff6dc" stroke={INK} strokeWidth={6} /><Rug p={p} w={380} />
      <g transform={`translate(${Math.cos(s * 4) * 120 * (1 - p) + 260},${Math.sin(s * 4) * 120 * (1 - p)})`}><TuftGun s={s} fire={p < 1} /></g></g>
      <Price s={s} t={583.9} x={1400} y={230} label="TUFTING GUN" v="$100–$200" c="#ff7a9a" />
      {items.map(([l, t], i) => <Pop key={l} s={s} t={t} x={1400} y={470 + i * 110}><Label text={`+ ${l}`} size={38} c="#fff" /></Pop>)}</Layer></Cam>; };

export const T3: React.FC = () => { const s = useS(); const eat = pr(s, 600.0, 4.0, eio);
  return <Cam keys={[{ t: 593.6, x: 960, y: 540, z: 1.0 }, { t: 613.5, x: 960, y: 540, z: 1.05 }]}>
    <WorkSet s={s} pal="mustard" win={false} />
    <Layer>{D({ x: 1680, poses: [[593.6, "point"], [598.5, "holdLook"], [606, "shrug"]], exprs: [[593.6, "focused"], [598.5, "worried"], [606, "smirk"]], id: "t3d", flip: true })}</Layer><Table />
    <Layer><Pop s={s} t={594.0} x={760} y={150}><Label text="THE MATH NOBODY DOES" size={54} c="#ffcf3f" /></Pop>
      {["#ff7a9a", "#ffcf3f", "#7fc8ff", "#5fd38a", "#c08aff"].map((c, i) => <Pop key={i} s={s} t={598.6 + i * 0.35} x={300 + i * 150} y={TABLE_Y - 70}><Yarn c={c} /></Pop>)}
      {s > 600 && <g transform="translate(560,380)"><rect x={-300} y={-40} width={600} height={80} rx={20} fill="#5fd38a" stroke={INK} strokeWidth={7} /><rect x={-300} y={-40} width={600 * 0.55 * eat} height={80} rx={20} fill="#ff7a9a" stroke={INK} strokeWidth={7} />
        <T x={0} y={14} size={36} c={INK}>SELLING PRICE</T>{eat > 0.5 && <Hand x={-300 + 330 * eat} y={-60} size={34} s={s} t={602} color="#fff">materials</Hand>}</g>}
      {s > 606 && <g><Pop s={s} t={606.2} x={1250} y={TABLE_Y - 60}><g><rect x={-130} y={-50} width={260} height={100} rx={50} fill="#f4ecd8" stroke={INK} strokeWidth={7} />{Array.from({ length: 8 }, (_, i) => <line key={i} x1={-100 + i * 28} y1={-40} x2={-100 + i * 28} y2={40} stroke="#d9c9a0" strokeWidth={4} />)}<circle cx={-130} r={50} fill="#e9dcc0" stroke={INK} strokeWidth={7} /></g></Pop>
        <Pop s={s} t={608.2} x={1250} y={400}><Label text="MONK'S CLOTH" size={44} c="#fff" /></Pop><Pop s={s} t={610.6} x={1250} y={520}><Box w={180} h={110} label={<T x={0} y={10} size={22}>SPECIALTY</T>} /></Pop></g>}</Layer></Cam>; };

export const T4: React.FC = () => { const s = useS(); const steps = [["DRAWING", 620.9], ["TUFTING", 621.9], ["TRIMMING", 622.9], ["GLUING", 623.9], ["FINISHING", 625.0]] as const; const rate = interpolate(s, [627.2, 631.4], [250, 25], clamp);
  return <AbsoluteFill><Board s={s} c1="#e8735a" c2="#5a1f2a" />
    <Layer><Pop s={s} t={613.8} x={360} y={330}><Rug w={300} /></Pop><Price s={s} t={614.6} x={360} y={620} label="CUSTOM RUG" v="$100–$250" />
      <g transform="translate(960,330)"><Clock s={s} r={110} speed={4} /></g><Pop s={s} t={618.6} x={960} y={520}><Label text="COUNT THE HOURS" size={40} c="#ffcf3f" /></Pop>
      {steps.map(([l, t], i) => <Pop key={l} s={s} t={t} x={960} y={620 + i * 76}><Label text={l} size={32} c="#fff" /></Pop>)}
      {s > 627 && <g transform="translate(1520,520)"><rect x={-220} y={-160} width={440} height={320} rx={30} fill="#fff6dc" stroke={INK} strokeWidth={9} /><T x={0} y={-70} size={40}>$ PER HOUR</T><T x={0} y={50} size={110} c={rate < 80 ? "#e8344a" : "#2fa85a"}>${Math.round(rate)}</T>
        <path d={`M150,-40 L150,${40 + 40 * pr(s, 627.2, 4)}`} stroke="#e8344a" strokeWidth={14} strokeLinecap="round" /></g>}
      <Hand x={1520} y={830} size={42} s={s} t={629.6} color="#fff">a lot more modest</Hand></Layer></AbsoluteFill>; };

export const T5: React.FC = () => { const s = useS();
  return <Cam keys={[{ t: 632.3, x: 960, y: 560, z: 1.0 }, { t: 641.3, x: 960, y: 560, z: 1.08 }]}>
    <WorkSet s={s} pal="coral" />
    <Layer>{D({ x: 1550, poses: [[632.3, "point"], [636.4, "holdLook"]], exprs: [[632.3, "happy"], [636.4, "smirk"]], id: "t5d", flip: true })}</Layer><Table />
    <Layer><Pop s={s} t={633.4} x={560} y={480}><Rug w={340} brand /></Pop><Pop s={s} t={634.8} x={560} y={210}><Label text="ORIGINAL DESIGNS" size={44} c="#fff" /></Pop>
      <Pop s={s} t={637.4} x={1000} y={330}><Label text="BRAND COMMISSIONS" size={44} c="#ffcf3f" /></Pop><Pop s={s} t={638.6} x={1000} y={460}><Label text="→ CHARGE MORE" size={48} c="#5fd38a" /></Pop></Layer></Cam>; };

// ===================== #10 THERMAL LABEL PRINTER =====================
export const Z1: React.FC = () => { const s = useS(); const out = pr(s, 646.0, 5.5, (t) => t);
  return <Cam keys={[{ t: 641.3, x: 960, y: 560, z: 1.0 }, { t: 645.4, x: 960, y: 580, z: 1.04 }, { t: 653.3, x: 960, y: 580, z: 1.06 }]}>
    <WorkSet s={s} pal="navy" />
    <Layer>{D({ x: 1550, poses: [[641.3, "idle"], [644.1, "shrug"], [646, "leanIn"]], exprs: [[641.3, "happy"], [644.1, "smirk"], [646, "focused"]], id: "z1d", flip: true })}</Layer><Table />
    <Layer><g transform={`translate(800,${TABLE_Y - 260})`}><LabelPrinter out={out} heat={s > 646 && s < 651.5} s={s} /></g><MachineCard s={s} t={641.4} n={10} name="THERMAL LABEL PRINTER" c="#7fc8ff" />
      <Pop s={s} t={644.2} x={350} y={460}><g><rect x={-55} y={-80} width={110} height={160} rx={14} fill="#2a2440" stroke={INK} strokeWidth={7} /><rect x={-40} y={-20} width={80} height={80} rx={8} fill="#3dd6f5" stroke={INK} strokeWidth={5} /></g><g transform="translate(0,120)"><Label text="NO INK" size={36} c="#fff" /></g></Pop><Cross s={s} t={644.6} x={420} y={380} r={44} />
      <Pop s={s} t={647.6} x={1200} y={330}><Label text="HEAT DARKENS THE PAPER" size={40} c="#ff9a3d" /></Pop></Layer></Cam>; };

export const Z2: React.FC = () => { const s = useS(); const net = s > 661.4;
  return <Cam keys={[{ t: 653.3, x: 960, y: 540, z: 1.0 }, { t: 664.1, x: 960, y: 540, z: 1.04 }]}>
    <WorkSet s={s} pal="teal" win={false} />
    {!net && <Photo src={mimg("label_print.jpg")} x={480} y={500} w={560} h={560} s={s} t={653.4} contain rot={-3} />}
    <Layer>{!net ? <g><Price s={s} t={653.8} x={1250} y={300} label="THERMAL LABEL PRINTER" v="$60–$150" c="#3d8ad6" /><Pop s={s} t={656.6} x={1250} y={560}><Label text="PENNIES PER LABEL" size={44} c="#5fd38a" /></Pop>
        {[0, 1, 2].map((i) => <Pop key={i} s={s} t={657.0 + i * 0.2} x={1100 + i * 150} y={720}><Coin r={30} /></Pop>)}<Pop s={s} t={658.6} x={1250} y={880}><Label text="NOT THE BUSINESS ITSELF…" size={38} c="#fff" /></Pop></g>
      : <g><g transform="translate(960,560)"><circle r={120} fill="#fff6dc" stroke={INK} strokeWidth={9} /><g transform="translate(0,90) scale(0.55)"><LabelPrinter /></g></g>
        {[["SHOP", -420, -260, "#ff7a9a"], ["CRAFTS", 420, -260, "#ffcf3f"], ["ONLINE", -420, 260, "#7fc8ff"], ["FOOD", 420, 260, "#5fd38a"]].map(([l, dx, dy, c], i) => <g key={i}>
          <line x1={960} y1={560} x2={960 + (dx as number) * pr(s, 661.6 + i * 0.3, 0.5)} y2={560 + (dy as number) * pr(s, 661.6 + i * 0.3, 0.5)} stroke="#fff" strokeWidth={8} strokeDasharray="18 12" />
          <Pop s={s} t={661.9 + i * 0.3} x={960 + (dx as number)} y={560 + (dy as number)}><Label text={l as string} size={40} c={c as string} /></Pop></g>)}
        <Pop s={s} t={662.0} x={960} y={130}><Label text="…IT MAKES OTHER BUSINESSES WORK" size={44} c="#ffcf3f" /></Pop></g>}</Layer></Cam>; };

export const Z3: React.FC = () => { const s = useS(); const shelf = s > 671.6;
  return <Cam keys={[{ t: 664.1, x: 960, y: 540, z: 1.0 }, { t: 679.5, x: 960, y: 540, z: 1.04 }]}>
    {!shelf ? <WorkSet s={s} pal="mustard" win={false} /> : <Layer><rect width={1920} height={1080} fill="#f0e6d0" />{[380, 620, 860].map((y) => <rect key={y} x={180} y={y} width={1560} height={24} fill="#b9773f" stroke={INK} strokeWidth={6} />)}
      {Array.from({ length: 18 }, (_, i) => <g key={i} transform={`translate(${260 + (i % 9) * 175},${(i < 9 ? 380 : 620) - 60}) scale(0.7)`}><Jar label c={["#ff9a3d", "#e8344a", "#5fd38a", "#7fc8ff"][i % 4]} /></g>)}</Layer>}
    {!shelf && <Photo src={mimg("label_desk.jpg")} x={470} y={480} w={620} h={500} s={s} t={664.3} rot={-2} />}
    <Layer>{!shelf ? <g><Pop s={s} t={664.6} x={1300} y={240}><Label text="SHIPPING LABELS" size={44} c="#7fc8ff" /></Pop><Pop s={s} t={665.2} x={1300} y={420}><Box label={<rect x={-70} y={-30} width={140} height={60} fill="#fff" stroke={INK} strokeWidth={5} />} /></Pop>
        <Pop s={s} t={668.0} x={1300} y={700}><Jar label /></Pop><Pop s={s} t={668.8} x={1300} y={880}><Label text="NAME · INGREDIENTS · DATE" size={38} c="#5fd38a" /></Pop></g>
      : <g><Pop s={s} t={672.0} x={960} y={860} sc={1.3}><Jar c="#c9c9c9" /></Pop>
        <Pop s={s} t={672.4} x={960} y={160}><Label text="STORES & MARKETS: LABEL REQUIRED" size={48} c="#ffcf3f" /></Pop><Cross s={s} t={676.0} x={1130} y={800} r={50} /><Hand x={1400} y={820} size={44} s={s} t={676.4} color="#e8344a">no label, no shelf</Hand></g>}</Layer></Cam>; };

export const Z4: React.FC = () => { const s = useS(); const open = pr(s, 682.6, 1.2, eio);
  return <Cam keys={[{ t: 679.5, x: 960, y: 540, z: 1.0 }, { t: 686.4, x: 960, y: 520, z: 1.1 }]}>
    <Spot s={s} x={1200} c="#1d2f60" />
    <Layer>{D({ x: 500, y: 640, poses: [[679.5, "point"], [683, "shrug"]], exprs: [[679.5, "happy"], [683, "laugh"]], id: "z4d" })}</Layer>
    <Layer><rect y={860} width={1920} height={220} fill="#14214a" />
      <g transform="translate(1200,860)"><rect x={-170} y={-480} width={340} height={480} fill="#fff6c8" /><Glow cx={0} cy={-240} r={260} color="#fff6c8" o={0.45 * open} />
        <path d={`M-170,-480 L${-170 + 340 * (1 - open * 0.75)},${-480 + 40 * open} L${-170 + 340 * (1 - open * 0.75)},${-40 * open} L-170,0Z`} fill="#b9773f" stroke={INK} strokeWidth={9} /><rect x={-170} y={-480} width={340} height={480} fill="none" stroke={INK} strokeWidth={10} /></g>
      <Pop s={s} t={680.0} x={560} y={220}><Label text="ONE OF THE CHEAPEST" size={44} c="#5fd38a" /></Pop><Pop s={s} t={683.6} x={1200} y={240}><Label text="OPENS THE MOST DOORS" size={48} c="#ffcf3f" /></Pop></Layer></Cam>; };

export const CTA: React.FC = () => { const s = useS(); const click = s > 690.4;
  return <Cam keys={[{ t: 686.4, x: 960, y: 540, z: 1.0 }, { t: 694, x: 960, y: 540, z: 1.05 }]} shake={[{ t: 690.5, amp: 8, dur: 0.3 }]}>
    <WorkSet s={s} pal="teal" />
    <Layer>{D({ x: 600, poses: [[686.4, "idle"], [687.2, "point"], [690.4, "shrug"]], exprs: [[686.4, "happy"], [690.4, "laugh"]], id: "ctad" })}</Layer><Table />
    <Layer><Pop s={s} t={687.0} x={1250} y={420}><rect x={-300} y={-80} width={600} height={160} rx={40} fill={click ? "#8a8a96" : "#e8344a"} stroke={INK} strokeWidth={10} /><T x={0} y={24} size={66} c="#fff">{click ? "SUBSCRIBED" : "SUBSCRIBE"}</T></Pop>
      <Pop s={s} t={688.4} x={1640} y={420}><circle r={70} fill="#ffcf3f" stroke={INK} strokeWidth={8} /><path d="M-30,20 Q-30,-40 0,-40 Q30,-40 30,20 L40,30 L-40,30Z" fill="#fff" stroke={INK} strokeWidth={6} transform={`rotate(${click ? Math.sin(s * 30) * 15 : 0})`} /></Pop>
      {click && <g transform={`translate(${1250 + 120},${480})`}><path d="M0,0 L0,70 L18,54 L32,84 L44,78 L30,48 L54,48Z" fill="#fff" stroke={INK} strokeWidth={5} /></g>}
      <Hand x={1250} y={650} size={50} s={s} t={688.0} color="#fff">support the channel</Hand></Layer></Cam>; };
