// Warren Buffett documentary (EN), part 3 (0-347 s): Graham-Newman, back to Omaha, the $100 partnership, the house,
// the 2010 letter, the Berkshire Hathaway pride mistake, and Charlie Munger. STICKMAN MIX.
import React from "react";
import { AbsoluteFill, Audio, Img, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { clamp, eout, eio, S, Finish } from "../../styles/stickstory/core";
import { Character, usePose2, useExpr2, type Look2 } from "../../styles/stickstory/rig2";
import { WARREN_OLD, WARREN_YOUNG } from "./ModelSheet";
import { Hand, Svg, Full, FlatHouse, PriceTag } from "./P1";
import { tx } from "./es/dict";
import { Pop, Zoom, Floor, Note, Certificate, Hourglass, Stamp, Bubble, MiniHouse, stand } from "./P2";

export const P3_DUR = 347.9;
const FPS = 30;
const INK = "#17151a";
const GOLD = "#e3c45a";
const PAPER = "#f4efe6";
const RED = "#b5332b";
const GREEN = "#6eaa6e";
const img = (n: string) => staticFile(`buffett/p3/${n}`);
/** story time; the Spanish dub sets a global ES->EN time warp */
const useT = () => { const f = useCurrentFrame() / FPS; const w = (globalThis as any).__UBWARP as ((t: number) => number) | undefined; return w ? w(f) : f; };
const pr = (s: number, t: number, d = 0.35, e = eout) => interpolate(s, [t, t + d], [0, 1], { ...clamp, easing: e });
const pop = (s: number, t: number) => interpolate(s, [t, t + 0.1, t + 0.22], [0, 1.15, 1], clamp);
/** strike-through text label */
export const Struck: React.FC<{ s: number; t: number; x: number; y: number; text: string; fs?: number; strike?: number }> = ({ s, t, x, y, text, fs = 56, strike }) => { const w = tx(text).length * fs * 0.42;
  return <Pop s={s} t={t} x={x} y={y}><text fontFamily={S.hand} fontWeight={700} fontSize={fs} textAnchor="middle" fill="#d8cdb8" stroke={INK} strokeWidth={fs * 0.09} paintOrder="stroke">{text}</text>
    {strike !== undefined && <line x1={-w / 2} y1={-fs * 0.3} x2={w / 2} y2={-fs * 0.3} stroke={RED} strokeWidth={9} strokeLinecap="round" strokeDasharray={w} strokeDashoffset={w * (1 - pr(s, strike, 0.3))} />}</Pop>; };

const GRAHAM: Look2 = { hair: "side", hairColor: "#2b2421", hairLight: "#4a3d36", outfit: "suit", hoodie: ["#2f3440", "#232731", "#454b5a"], shirt: "#f2f2f2", tie: "#7a4a2a" };
const STANTON: Look2 = { hair: "bald", hairColor: "#9a9590", hairLight: "#b9b4ae", outfit: "suit", hoodie: ["#6a6e74", "#55595e", "#80858b"], shirt: "#f2f2f2", tie: "#3a3a3a", mustache: true, wrinkles: true, glasses: "round" };
const MUNGER: Look2 = { hair: "side", hairColor: "#e6e4de", hairLight: "#c4c1ba", brow: "#b9b6ae", glasses: "round", wrinkles: true, outfit: "suit", hoodie: ["#2f3a52", "#232c40", "#43506c"], shirt: "#dfe8f2", tie: "#2f3f6a" };
const PARTNER = (c: string, h: Look2["hair"] = "swoop"): Look2 => ({ hair: h, hairColor: "#4a3628", hairLight: "#6a5040", outfit: "suit", hoodie: [c, c, c], shirt: "#f2f2f2", tie: "#5a5a5a" });

// ---------- flat props ----------
export const Bag: React.FC<{ label: string; sc?: number }> = ({ label, sc = 1 }) => <g transform={`scale(${sc})`}><path d="M-110,90 Q-150,-30 -60,-85 L60,-85 Q150,-30 110,90 Z" fill="#c9a24a" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
  <path d="M-55,-85 L-75,-125 L75,-125 L55,-85" fill="#a8853a" stroke={INK} strokeWidth={7} strokeLinejoin="round" /><text y={40} fontFamily={S.bold} fontWeight={900} fontSize={54} textAnchor="middle" fill={INK}>{label}</text></g>;
export const Bill: React.FC<{ w?: number; label?: string }> = ({ w = 220, label = "$" }) => { const h = w * 0.46; return <g><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={w * 0.04} fill={GREEN} stroke={INK} strokeWidth={w * 0.03} />
  <ellipse rx={w * 0.17} ry={h * 0.32} fill="none" stroke={INK} strokeWidth={w * 0.02} /><text y={h * 0.14} fontFamily={S.bold} fontWeight={900} fontSize={h * 0.38} textAnchor="middle" fill={INK}>{label}</text></g>; };
const Mill: React.FC<{ wheels?: number }> = ({ wheels = 0 }) => <g>
  <rect x={-260} y={-150} width={520} height={240} fill="#a8553c" stroke={INK} strokeWidth={8} /><rect x={140} y={-300} width={70} height={160} fill="#8a4430" stroke={INK} strokeWidth={7} />
  {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={-230 + i * 95} y={-110} width={55} height={70} fill="#e8dcc0" stroke={INK} strokeWidth={5} />)}
  <rect x={-60} y={0} width={120} height={90} fill="#5b4636" stroke={INK} strokeWidth={6} />
  {wheels > 0 && [-170, 170].map((x) => <g key={x} transform={`translate(${x},115) rotate(${wheels * 360})`} opacity={Math.min(1, wheels * 3)}><circle r={55} fill="#3a3c48" stroke={INK} strokeWidth={8} /><line x1={-50} x2={50} stroke="#9aa3ad" strokeWidth={8} /><line y1={-50} y2={50} stroke="#9aa3ad" strokeWidth={8} /></g>)}</g>;
export const Frame: React.FC<{ c: string }> = ({ c }) => <g><rect x={-90} y={-70} width={180} height={140} fill="#7a604a" stroke={INK} strokeWidth={7} /><rect x={-70} y={-50} width={140} height={100} fill={c} stroke={INK} strokeWidth={4} />
  <circle cx={-25} cy={0} r={18} fill="#f3c99b" stroke={INK} strokeWidth={3} /><circle cx={25} cy={5} r={14} fill="#f3c99b" stroke={INK} strokeWidth={3} /></g>;
const Box: React.FC<{ good?: boolean }> = ({ good }) => <g><rect x={-110} y={-90} width={220} height={180} rx={10} fill={good ? "#e9c96a" : "#9a8a72"} stroke={INK} strokeWidth={8} />
  {good ? <path d="M-60,-120 l10,-30 l10,30 l30,10 l-30,10 l-10,30 l-10,-30 l-30,-10 Z" fill={PAPER} stroke={INK} strokeWidth={4} transform="translate(150,40)" />
    : <path d="M-40,-90 l20,50 l-25,30 l20,40" fill="none" stroke={INK} strokeWidth={6} strokeLinejoin="round" />}</g>;

/** paper excerpt (screenshot) with marker highlights that the camera reads */
const LetterSheet: React.FC<{ s: number; fx: number; fy: number; z: number; hls: [number, number, number, number, number][] }> = ({ s, fx, fy, z, hls }) =>
  <div style={{ position: "absolute", left: 0, top: 0, width: 797, height: 142, transformOrigin: "0 0", background: "#fff", padding: 10,
    transform: `translate(${960 - fx * z}px, ${540 - fy * z}px) scale(${z}) rotate(-0.6deg)`, boxShadow: "0 24px 60px rgba(0,0,0,0.5)" }}>
    {hls.map(([t, x0, x1, y0, y1], i) => <div key={i} style={{ position: "absolute", left: 10 + x0 - 2, top: 10 + y0 - 2, height: y1 - y0 + 4, width: (x1 - x0 + 4) * pr(s, t, 1.0, eio), background: "rgba(227,196,90,0.6)", borderRadius: 3 }} />)}
    <Img src={img("letter.png")} style={{ position: "absolute", left: 10, top: 10, width: 777, height: 122, mixBlendMode: "multiply" }} /></div>;

// ---------- shots ----------
const Offer: React.FC = () => { const s = useT(); const R = 110;
  const pw = usePose2([{ t: 0, p: "idle" }, { t: 4.6, p: "point" }]); const ew = useExpr2([{ t: 0, e: "focused" }, { t: 4.6, e: "happy" }]);
  const pg = usePose2([{ t: 0, p: "idle" }]); const eg = useExpr2([{ t: 0, e: "neutral" }, { t: 6.4, e: "smirk" }]);
  return <Zoom s={s} a={0} b={8.9} bg="#8f7962">
    <rect x={1150} y={300} width={560} height={110} rx={10} fill="#2f3440" stroke={INK} strokeWidth={7} /><text x={1430} y={372} fontFamily={S.bold} fontWeight={900} fontSize={44} textAnchor="middle" fill={PAPER}>GRAHAM-NEWMAN</text>
    <Character x={560} y={stand(R)} R={R} L={WARREN_YOUNG} pose={pw.pose} impact={pw.impact} expr={ew} id="of" />
    <Character x={1430} y={stand(R)} R={R} L={GRAHAM} pose={pg.pose} impact={pg.impact} expr={eg} id="og" />
    <Floor />
    {s >= 5.2 && <Bubble x={800} y={220} w={620} h={180} tx={640} ty={430}><text y={18} fontFamily={S.hand} fontWeight={700} fontSize={54} textAnchor="middle" fill={INK}>I'll work for FREE!</text></Bubble>}
    <Note s={s} t={7.5} x={960} y={720} w={300} text="$0 salary" r={-3} fs={58} fill={GOLD} />
  </Zoom>; };

const No: React.FC = () => { const s = useT(); const R = 150;
  const p = usePose2([{ t: 8.8, p: "idle" }, { t: 10.5, p: "point" }]); const e = useExpr2([{ t: 8.8, e: "neutral" }, { t: 10.5, e: "smirk" }]);
  return <Zoom s={s} a={8.8} b={11.6} z0={1.05} z1={1.15} ox={800} oy={500} bg="#2f3440">
    <Character x={760} y={stand(R)} R={R} L={GRAHAM} pose={p.pose} impact={p.impact} expr={e} id="no" />
    <Floor c="#232731" />
    {s >= 10.6 && <Hand x={1400} y={500} size={300} t={10.6} s={s} color="#e05a4f" rot={-6}>NO.</Hand>}
  </Zoom>; };

const Insist: React.FC = () => { const s = useT(); const R = 110; const n = Math.floor(interpolate(s, [12.3, 14.4], [0, 7], clamp));
  const p = usePose2([{ t: 11.5, p: "holdLook" }]); const e = useExpr2([{ t: 11.5, e: "focused" }]);
  return <Zoom s={s} a={11.5} b={14.7} bg="#8f7962">
    <Character x={500} y={stand(R)} R={R} L={WARREN_YOUNG} pose={p.pose} impact={p.impact} expr={e} id="in" />
    <Floor />
    {Array.from({ length: n }, (_, i) => <g key={i} transform={`translate(${1200 + ((i * 47) % 160) - 80},${820 - i * 46}) rotate(${(i * 23) % 16 - 8}) scale(${pop(s, 12.3 + i * 0.3)})`}>
      <rect x={-130} y={-40} width={260} height={80} rx={6} fill={PAPER} stroke={INK} strokeWidth={6} /><text y={14} fontFamily={S.hand} fontWeight={700} fontSize={40} textAnchor="middle" fill={INK}>please?</text></g>)}
    {s >= 13.3 && <Hand x={500} y={220} size={80} t={13.3} s={s} color={GOLD}>he kept insisting</Hand>}
  </Zoom>; };

const NewYork: React.FC = () => { const s = useT();
  return <Full src={img("ny_color.jpg")} a={14.6} b={24.5} z0={1.02} z1={1.14} fx={0.4} fy={0.45} dim={0.08}
    fixed={<><Note s={s} t={15.0} x={300} y={150} w={300} text="1954" r={-4} fs={80} fill={GOLD} />
      <Note s={s} t={17.7} x={300} y={300} w={360} text="New York" r={3} fs={60} />
      {s >= 19.4 && <PriceTag x={1500} y={880} label="$12,000/yr" s={s} t={19.4} />}
      {s >= 22.8 && <Hand x={960} y={600} size={96} t={22.8} s={s} color={GOLD}>a dream come true</Hand>}</>} />; };

const Closed: React.FC = () => { const s = useT(); const R = 110;
  const pg = usePose2([{ t: 24.4, p: "idle" }, { t: 28.5, p: "shrug" }]); const eg = useExpr2([{ t: 24.4, e: "neutral" }, { t: 28.5, e: "happy" }]);
  const pw = usePose2([{ t: 24.4, p: "idle" }, { t: 31.0, p: "headGrab" }]); const ew = useExpr2([{ t: 24.4, e: "happy" }, { t: 28.5, e: "worried" }]);
  return <Zoom s={s} a={24.4} b={35.0} bg="#7d8a8f">
    <rect x={660} y={240} width={600} height={110} rx={10} fill="#2f3440" stroke={INK} strokeWidth={7} /><text x={960} y={312} fontFamily={S.bold} fontWeight={900} fontSize={44} textAnchor="middle" fill={PAPER}>GRAHAM-NEWMAN</text>
    <Stamp s={s} t={29.8} x={960} y={300} text="CLOSED" />
    <Character x={500} y={stand(R)} R={R} L={GRAHAM} pose={pg.pose} impact={pg.impact} expr={eg} id="cg" />
    <Character x={1420} y={stand(R)} R={R} L={WARREN_YOUNG} pose={pw.pose} impact={pw.impact} expr={ew} id="cw" />
    <Floor c="#5d6b6f" />
    {s >= 29.0 && <Note s={s} t={29.0} x={500} y={520} w={300} text="retires" r={-3} fs={56} />}
    <Note s={s} t={31.7} x={1420} y={520} w={300} text="age 25" r={3} fs={60} fill={GOLD} />
    {s >= 33.3 && <Hand x={1700} y={420} size={160} t={33.3} s={s} rot={10}>?</Hand>}
  </Zoom>; };

const Capital: React.FC = () => { const s = useT();
  return <Full src={img("ny1938.jpg")} a={34.9} b={42.3} z0={1.04} z1={1.16} fx={0.5} fy={0.4} dim={0.1}
    fixed={<><Note s={s} t={36.6} x={960} y={140} w={760} text="the financial capital of the world" r={-1} fs={54} />
      <Note s={s} t={38.9} x={330} y={900} w={330} text="money" r={-4} fs={64} fill={GOLD} />
      <Note s={s} t={39.6} x={960} y={930} w={420} text="connections" r={2} fs={64} fill={GOLD} />
      <Note s={s} t={40.9} x={1590} y={900} w={360} text="prestige" r={-2} fs={64} fill={GOLD} /></>} />; };

const BackHome: React.FC = () => { const s = useT(); const R = 95; const k = pr(s, 42.8, 2.4, eio);
  const p = usePose2([{ t: 42.1, p: "holdLook" }]); const e = useExpr2([{ t: 42.1, e: "happy" }]);
  const x = interpolate(k, [0, 1], [1500, 420]);
  return <Zoom s={s} a={42.1} b={46.4} bg="#9fb0b8">
    <path d="M1520,330 Q960,120 420,330" stroke={INK} strokeWidth={8} fill="none" strokeDasharray="22 18" />
    <Pop s={s} t={42.1} x={1520} y={360}><rect x={-170} y={-55} width={340} height={100} rx={14} fill={PAPER} stroke={INK} strokeWidth={7} /><text y={18} fontFamily={S.hand} fontWeight={700} fontSize={52} textAnchor="middle" fill={INK}>New York</text></Pop>
    <Pop s={s} t={45.3} x={420} y={360} sc={1.15}><rect x={-150} y={-55} width={300} height={100} rx={14} fill={GOLD} stroke={INK} strokeWidth={7} /><text y={18} fontFamily={S.hand} fontWeight={700} fontSize={56} textAnchor="middle" fill={INK}>Omaha</text></Pop>
    <Character x={x} y={stand(R) + Math.abs(Math.sin(s * 9)) * -8} R={R} L={WARREN_YOUNG} pose={p.pose} impact={p.impact} expr={e} id="bh"
      prop={<g><rect x={-50} y={-30} width={100} height={70} rx={8} fill="#7a4a2a" stroke={INK} strokeWidth={5} /><rect x={-20} y={-45} width={40} height={18} rx={6} fill="none" stroke={INK} strokeWidth={5} /></g>} />
    <Floor c="#7f8f6a" />
    {s >= 43.7 && <Hand x={960} y={560} size={84} t={43.7} s={s} color={PAPER}>the exact opposite</Hand>}
  </Zoom>; };

const DidntNeed: React.FC = () => { const s = useT(); const R = 115;
  const p = usePose2([{ t: 46.3, p: "idle" }, { t: 52.5, p: "point" }]); const e = useExpr2([{ t: 46.3, e: "focused" }, { t: 52.5, e: "smirk" }]);
  return <Zoom s={s} a={46.3} b={57.9} bg="#8f7962">
    <Character x={380} y={stand(R)} R={R} L={WARREN_YOUNG} pose={p.pose} impact={p.impact} expr={e} id="dn" />
    <Floor />
    <Note s={s} t={46.5} x={380} y={170} w={300} text="age 25" r={-4} fs={60} />
    {s >= 48.9 && <Hand x={1180} y={200} size={64} t={48.9} s={s} color="#e9d9bf">he didn't need...</Hand>}
    <Struck s={s} t={53.1} x={1180} y={400} text="a fancy office" fs={74} strike={53.7} />
    <Struck s={s} t={54.4} x={1180} y={560} text="a prestigious address" fs={74} strike={55.0} />
    <Struck s={s} t={56.0} x={1180} y={720} text="an audience" fs={74} strike={56.8} />
  </Zoom>; };

const Needed: React.FC = () => { const s = useT(); const R = 115;
  const p = usePose2([{ t: 57.8, p: "holdLook" }, { t: 66.8, p: "point" }]); const e = useExpr2([{ t: 57.8, e: "happy" }, { t: 61.6, e: "neutral" }, { t: 66.8, e: "smirk" }]);
  return <Zoom s={s} a={57.8} b={69.0} bg="#9fb0b8">
    <Character x={380} y={stand(R)} R={R} L={WARREN_YOUNG} pose={p.pose} impact={p.impact} expr={e} id="nd" />
    <Floor c="#7f8f6a" />
    <Pop s={s} t={58.3} x={900} y={360}><g transform="scale(0.9)"><Hourglass c={GOLD} /></g></Pop>
    {s >= 58.3 && <Hand x={900} y={560} size={60} t={58.5} s={s}>time to think</Hand>}
    <Pop s={s} t={59.6} x={1450} y={430}><g transform="scale(0.8)"><MiniHouse c="#d9cbb0" r="#8a4b3c" /></g></Pop>
    {s >= 60.3 && <Hand x={1450} y={560} size={60} t={60.3} s={s}>feeling at home</Hand>}
    <Struck s={s} t={62.7} x={1180} y={720} text="lack of ambition?" fs={66} strike={65.0} />
    {s >= 66.8 && <Hand x={1180} y={850} size={78} t={66.8} s={s} color={GOLD}>knowing what mattered</Hand>}
  </Zoom>; };

const Beginning: React.FC = () => { const s = useT(); const R = 105; const glow = pr(s, 72.2, 1.0);
  const p = usePose2([{ t: 68.9, p: "idle" }, { t: 72.3, p: "shrug" }]); const e = useExpr2([{ t: 68.9, e: "neutral" }, { t: 72.3, e: "happy" }]);
  return <Zoom s={s} a={68.9} b={74.4} bg="#2a2b33">
    <circle cx={960} cy={1000} r={200 + glow * 700} fill={GOLD} opacity={glow * 0.25} />
    <Character x={960} y={stand(R)} R={R} L={WARREN_YOUNG} pose={p.pose} impact={p.impact} expr={e} id="bg" />
    <Floor c="#1d1f27" />
    {s >= 70.9 && s < 72.2 && <Hand x={960} y={300} size={80} t={70.9} s={s} color="#d8cdb8">a step backward?</Hand>}
    {s >= 72.3 && <Hand x={960} y={300} size={110} t={72.3} s={s} color={GOLD}>the beginning of everything</Hand>}
  </Zoom>; };

const Partnership: React.FC = () => { const s = useT(); const R = 62; const cols = ["#5b6170", "#6a5a4a", "#4b6a8a", "#7a4a4a", "#5c7a5c", "#6a6e74", "#8a6a3a"];
  const p = usePose2([{ t: 74.3, p: "idle" }]); const e = useExpr2([{ t: 74.3, e: "happy" }]);
  return <Zoom s={s} a={74.3} b={85.0} bg="#8f7962">
    <Note s={s} t={74.6} x={300} y={130} w={360} text="May 1956" r={-4} fs={64} fill={GOLD} />
    <Pop s={s} t={76.5} x={1150} y={160}><rect x={-450} y={-60} width={900} height={110} rx={12} fill="#2f3440" stroke={INK} strokeWidth={7} />
      <text y={16} fontFamily={S.bold} fontWeight={900} fontSize={48} textAnchor="middle" fill={PAPER}>BUFFETT PARTNERSHIP</text></Pop>
    {cols.map((c, i) => s >= 79.1 + i * 0.12 ? <g key={i} transform={`scale(1)`}><Character x={240 + i * 150} y={stand(R)} R={R} L={PARTNER(c, i % 3 === 1 ? "bob" : i % 3 === 2 ? "bald" : "swoop")} pose={p.pose} impact={p.impact} expr={e} id={`pp${i}`} /></g> : null)}
    <Floor />
    {s >= 79.1 && <Hand x={690} y={560} size={64} t={79.4} s={s}>7 partners</Hand>}
    <Pop s={s} t={82.2} x={1550} y={620} sc={1.4}><Bag label="$105,000" /></Pop>
  </Zoom>; };

const Hundred: React.FC = () => { const s = useT(); const R = 110; const bulb = s >= 91.4;
  const p = usePose2([{ t: 84.9, p: "idle" }, { t: 86.9, p: "holdLook" }, { t: 91.4, p: "point" }]); const e = useExpr2([{ t: 84.9, e: "neutral" }, { t: 86.9, e: "smirk" }, { t: 91.4, e: "happy" }]);
  return <Zoom s={s} a={84.9} b={94.0} bg="#8f7962">
    <g transform="translate(450,560)"><Bag label="$105,000" sc={1.3} /></g><Hand x={450} y={820} size={54} t={85.0} s={s} color="#e9d9bf">partners</Hand>
    <Hand x={830} y={580} size={90} t={85.3} s={s}>vs</Hand>
    <Pop s={s} t={86.9} x={1150} y={560} r={-6}><Bill w={300} label="$100" /></Pop><Hand x={1150} y={820} size={54} t={87.2} s={s} color={GOLD}>Warren</Hand>
    <Character x={1640} y={stand(R)} R={R} L={WARREN_YOUNG} pose={p.pose} impact={p.impact} expr={e} id="hd" />
    <Floor />
    {bulb && <Pop s={s} t={91.4} x={1640} y={200}><circle r={60} fill="#fff3b0" stroke={INK} strokeWidth={7} /><rect x={-26} y={55} width={52} height={36} rx={6} fill="#9aa3ad" stroke={INK} strokeWidth={6} /></Pop>}
    {s >= 92.6 && <Hand x={1640} y={110} size={64} t={92.6} s={s} color={GOLD}>his MIND</Hand>}
  </Zoom>; };

const Susan: React.FC = () => { const s = useT();
  return <Full src={img("susan.png")} a={93.9} b={101.6} z0={1.0} z1={1.06} fx={0.65} fy={0.15} dim={0.05}
    fixed={<><Note s={s} t={95.5} x={1500} y={900} w={560} text="Susan Thompson" r={2} fs={64} fill={GOLD} />
      <Note s={s} t={97.3} x={1500} y={1010} w={380} text="married 1952" r={-2} fs={50} /></>} />; };

const Renting: React.FC = () => { const s = useT();
  return <Full src={img("house_b.jpg")} a={101.5} b={107.4} z0={1.0} z1={1.08} fx={0.55} fy={0.45} dim={0.1}
    fixed={<><Note s={s} t={102.9} x={330} y={150} w={420} text="renting · 1956" r={-4} fs={58} />
      <Note s={s} t={104.2} x={1500} y={150} w={560} text="5505 Farnam Street" r={3} fs={58} fill={GOLD} /></>} />; };

const Bought: React.FC = () => { const s = useT();
  return <Full src={img("house_a.jpg")} a={107.3} b={112.2} z0={1.0} z1={1.09} fx={0.5} fy={0.5} dim={0.1}
    fixed={<>{s >= 107.5 && <Hand x={330} y={230} size={170} t={107.5} s={s} color={GOLD} rot={-4}>1958</Hand>}
      {s >= 109.5 && <PriceTag x={1440} y={860} label="$31,500" s={s} t={109.5} />}</>} />; };

const Ordinary: React.FC = () => { const s = useT();
  return <Zoom s={s} a={112.1} b={117.9} bg="#9fb0b8">
    <FlatHouse x={960} y={760} sc={0.95} />
    <Floor c="#7f8f6a" y={860} />
    {s >= 112.5 && <Hand x={960} y={150} size={80} t={112.5} s={s} color={PAPER}>nice... but ordinary</Hand>}
    <Struck s={s} t={115.7} x={330} y={500} text="giant walls" fs={64} strike={116.2} />
    <Struck s={s} t={116.7} x={1600} y={500} text="golden gates" fs={64} strike={117.2} />
  </Zoom>; };

const Corner: React.FC = () => { const s = useT();
  return <Full src={img("house_air.jpg")} a={117.8} b={122.9} z0={1.0} z1={1.1} fx={0.38} fy={0.37} dim={0.05}
    fixed={<><Note s={s} t={118.0} x={1500} y={150} w={620} text="a quiet neighborhood" r={2} fs={58} />
      <Note s={s} t={120.2} x={1500} y={900} w={620} text="5 minutes from his office" r={-2} fs={54} fill={GOLD} /></>} />; };

const Family: React.FC = () => { const s = useT();
  return <Full src={img("family.jpg")} a={122.8} b={129.1} z0={1.02} z1={1.1} fx={0.45} fy={0.35} dim={0.05}
    fixed={<><Note s={s} t={123.6} x={960} y={900} w={500} text="his three children" r={-1} fs={60} fill={GOLD} />
      <Note s={s} t={126.0} x={330} y={150} w={260} text="dinners" r={-4} fs={50} />
      <Note s={s} t={126.7} x={960} y={110} w={300} text="birthdays" r={2} fs={50} />
      <Note s={s} t={127.6} x={1590} y={150} w={320} text="Christmases" r={-2} fs={50} /></>} />; };

const Simple: React.FC = () => { const s = useT(); const g = pr(s, 130.2, 3.2, eio);
  const pts = Array.from({ length: 21 }, (_, i) => { const f = i / 20; return `${200 + f * 760},${800 - Math.pow(f * g, 2.2) * 560}`; }).slice(0, Math.max(2, Math.ceil(g * 21)));
  return <Zoom s={s} a={129.0} b={136.6} bg="#1d1f27">
    <line x1={200} y1={800} x2={980} y2={800} stroke={PAPER} strokeWidth={5} /><line x1={200} y1={800} x2={200} y2={200} stroke={PAPER} strokeWidth={5} />
    <polyline points={pts.join(" ")} fill="none" stroke={GREEN} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
    <Hand x={590} y={900} size={60} t={130.2} s={s} color={GREEN}>his fortune</Hand>
    <g transform="translate(1440,700) scale(0.6)"><FlatHouse x={0} y={0} /></g>
    <Hand x={1440} y={900} size={60} t={131.0} s={s} color="#d8cdb8">his house</Hand>
    {s >= 134.4 && <Hand x={960} y={160} size={84} t={134.4} s={s} color={GOLD}>a surprisingly simple life</Hand>}
  </Zoom>; };

// letter.png word boxes (px in the 777x122 screenshot): line2 y37-52, line3 y57-72, line4 y77-92, line5 y97-108
const HL1: [number, number, number, number, number] = [140.3, 253, 707, 37, 52];   // "the third best investment I ever made was the purchase of my home,"
const HL2: [number, number, number, number, number] = [148.0, 8, 670, 57, 72];     // "would have made far more money had I instead rented ... to buy stocks."
const HL3a: [number, number, number, number, number] = [171.6, 689, 768, 77, 92];  // "52 years of"
const HL3b: [number, number, number, number, number] = [172.6, 8, 256, 97, 108];   // "terrific memories with more to come."
const Letter: React.FC = () => { const s = useT();
  const k = interpolate(s, [146.0, 147.6], [0, 1], { ...clamp, easing: eio });
  const z = interpolate(s, [136.6, 154.6], [2.0, 2.25], clamp) + k * 0.15;
  return <AbsoluteFill style={{ background: "#2a2b33" }}>
    <LetterSheet s={s} fx={398} fy={interpolate(k, [0, 1], [50, 72])} z={Math.min(z, 2.3)} hls={[HL1, HL2]} />
    <Svg><Note s={s} t={137.1} x={960} y={190} w={720} text="Berkshire letter · 2010" r={-1} fs={60} fill={GOLD} />
      {s >= 140.3 && s < 148.0 && <Hand x={960} y={930} size={90} t={140.3} s={s} color={GOLD}>"the third best investment"</Hand>}
      {s >= 148.0 && <Hand x={960} y={930} size={(globalThis as any).__ES ? 58 : 76} t={148.0} s={s} color={PAPER}>{(globalThis as any).__ES ? "\"habría ganado mucho más si hubiera rentado e invertido en acciones\"" : "\"far more money had I instead rented\""}</Hand>}</Svg></AbsoluteFill>; };

const NotBest: React.FC = () => { const s = useT(); const R = 110; const g = pr(s, 159.3, 1.6, eio);
  const p = usePose2([{ t: 154.6, p: "idle" }, { t: 158.2, p: "shrug" }]); const e = useExpr2([{ t: 154.6, e: "neutral" }, { t: 158.2, e: "smirk" }]);
  return <Zoom s={s} a={154.6} b={163.1} bg="#8f7962">
    <Character x={360} y={stand(R)} R={R} L={WARREN_OLD} pose={p.pose} impact={p.impact} expr={e} id="nb" />
    <Floor />
    <Note s={s} t={156.4} x={360} y={160} w={480} text="greatest investor" r={-3} fs={54} />
    <rect x={850} y={800 - 120 - g * 60} width={220} height={120 + g * 60} fill="#b9ab95" stroke={INK} strokeWidth={8} /><Hand x={960} y={860} size={56} t={159.3} s={s}>the house</Hand>
    <rect x={1300} y={800 - 120 - g * 520} width={220} height={120 + g * 520} fill={GREEN} stroke={INK} strokeWidth={8} strokeDasharray="22 14" /><Hand x={1410} y={860} size={56} t={159.6} s={s}>stocks</Hand>
    <line x1={780} y1={800} x2={1600} y2={800} stroke={INK} strokeWidth={7} />
    {s >= 161.3 && <Hand x={1190} y={180} size={64} t={161.3} s={s} color="#e05a4f">not the most profitable</Hand>}
  </Zoom>; };

const Why: React.FC = () => { const s = useT();
  return <Zoom s={s} a={163.0} b={166.1} z1={1.1} bg="#1d1f27"><Hand x={960} y={560} size={120} t={163.2} s={s} color={GOLD}>so why?</Hand></Zoom>; };

const Memories: React.FC = () => { const s = useT();
  return <Zoom s={s} a={166.0} b={169.7} bg="#7d6f62">
    {[["#c9d6e0", -330, -40, -6], ["#e0d0b8", 0, -80, 3], ["#d6e0c9", 330, -30, -2]].map(([c, x, y, r], i) =>
      <Pop key={i} s={s} t={166.2 + i * 0.25} x={960 + (x as number)} y={480 + (y as number)} r={r as number} sc={1.4}><Frame c={c as string} /></Pop>)}
    {s >= 167.6 && <Hand x={960} y={850} size={84} t={167.6} s={s} color={PAPER}>can't be measured in dollars</Hand>}
  </Zoom>; };

const Letter52: React.FC = () => { const s = useT(); const z = interpolate(s, [169.6, 178.6], [2.15, 2.3], clamp);
  return <AbsoluteFill style={{ background: "#2a2b33" }}>
    <LetterSheet s={s} fx={398} fy={interpolate(s, [169.6, 171.4], [70, 92], { ...clamp, easing: eio })} z={z} hls={[HL1, HL2, HL3a, HL3b]} />
    <Svg>{(globalThis as any).__ES && s >= 171.6 && s < 175.4 && <Hand x={960} y={930} size={64} t={171.6} s={s} color={PAPER}>"52 años de recuerdos maravillosos, y vendrán más"</Hand>}
      {s >= 175.4 && <Hand x={960} y={930} size={84} t={175.4} s={s} color={GOLD}>worth more than any return</Hand>}</Svg></AbsoluteFill>; };

const Today: React.FC = () => { const s = useT();
  return <Full src={img("house_b.jpg")} a={178.5} b={188.1} z0={1.08} z1={1.0} fx={0.55} fy={0.45} dim={0.15}
    fixed={<><Note s={s} t={180.5} x={300} y={150} w={300} text="today" r={-4} fs={70} />
      {s >= 184.5 && <PriceTag x={1380} y={860} label="$1.2–1.4M" s={s} t={184.5} />}</>} />; };

const Speck: React.FC = () => { const s = useT(); const g = pr(s, 189.8, 1.0);
  return <Zoom s={s} a={188.0} b={195.2} bg="#1d1f27">
    <rect x={260} y={180} width={1100 * g} height={640} fill={GOLD} stroke={INK} strokeWidth={8} opacity={0.9} />
    {g > 0.5 && <Hand x={810} y={530} size={110} t={190.4} s={s} color={INK}>$157.5 BILLION</Hand>}
    <circle cx={1560} cy={800} r={6} fill={PAPER} />
    {s >= 190.0 && <g><line x1={1560} y1={790} x2={1600} y2={640} stroke={PAPER} strokeWidth={4} /><Hand x={1640} y={620} size={56} t={190.0} s={s}>the house</Hand></g>}
    {s >= 192.6 && <Hand x={960} y={980} size={84} t={192.6} s={s} color={PAPER}>less than 0.001%</Hand>}
  </Zoom>; };

const OneDollar: React.FC = () => { const s = useT(); const R = 100;
  const p = usePose2([{ t: 195.1, p: "point" }]); const e = useExpr2([{ t: 195.1, e: "happy" }]);
  return <Zoom s={s} a={195.1} b={200.3} bg="#8f7962">
    <Character x={420} y={stand(R)} R={R} L={{ hair: "swoop", hairColor: "#3a2e26", hairLight: "#55463a", hoodie: ["#5c8a74", "#46705d", "#74a28c"] }} pose={p.pose} impact={p.impact} expr={e} id="od" />
    <Floor />
    <Pop s={s} t={196.2} x={420} y={250}><Bag label="$100,000" sc={0.9} /></Pop>
    <g transform="translate(1250,640) scale(0.55)"><MiniHouse c="#d9cbb0" r="#8a4b3c" /></g>
    {s >= 199.2 && <PriceTag x={1300} y={380} label="$1" s={s} t={199.2} />}
  </Zoom>; };

const Worst: React.FC = () => { const s = useT();
  return <Zoom s={s} a={200.2} b={211.4} z1={1.08} bg="#1d1f27">
    <Hand x={960} y={420} size={110} t={204.3} s={s} color="#e05a4f">the worst mistake of his career</Hand>
    {s >= 208.2 && <Hand x={960} y={640} size={74} t={208.2} s={s} color={PAPER}>...is the reason we know his name</Hand>}
  </Zoom>; };

const MillPhoto: React.FC<{ a: number; b: number; late?: boolean }> = ({ a, b, late }) => { const s = useT();
  return <Full src={img("mill.jpg")} a={a} b={b} z0={1.0} z1={1.1} fx={0.35} fy={0.4} dim={late ? 0.35 : 0.05}
    fixed={late ? <Hand x={960} y={960} size={78} t={a + 1.2} s={s} color={PAPER}>stuck with a dying textile mill</Hand>
      : <><Note s={s} t={211.9} x={330} y={150} w={460} text="early 1960s" r={-4} fs={62} />
        <Note s={s} t={214.9} x={1550} y={150} w={520} text="old textile mill" r={3} fs={58} />
        <Note s={s} t={218.1} x={960} y={950} w={820} text="BERKSHIRE HATHAWAY" r={-1} fs={78} fill={GOLD} /></>} />; };
const Mill1 = () => <MillPhoto a={211.3} b={219.5} />;
const Mill2 = () => <MillPhoto a={259.3} b={263.4} late />;

const Plan: React.FC = () => { const s = useT(); const k = pr(s, 221.8, 1.2, eio);
  return <Zoom s={s} a={219.4} b={225.3} bg="#8f7962">
    <g transform="translate(1300,700) scale(0.9)"><Mill /></g>
    <g transform={`translate(${interpolate(k, [0, 1], [450, 1100])},${interpolate(k, [0, 1], [520, 500])}) scale(0.45)`}><Certificate title="BERKSHIRE" sub="shares" /></g>
    <Note s={s} t={220.8} x={450} y={260} w={360} text="1. buy cheap" r={-3} fs={58} />
    <Note s={s} t={221.8} x={960} y={150} w={560} text="2. sell them back" r={2} fs={58} />
    <Note s={s} t={224.1} x={1500} y={260} w={420} text="+ small profit" r={-2} fs={58} fill={GOLD} />
    <Floor y={960} />
  </Zoom>; };

const Handshake: React.FC = () => { const s = useT(); const R = 110;
  const pw = usePose2([{ t: 225.2, p: "idle" }, { t: 227.2, p: "point" }]); const ew = useExpr2([{ t: 225.2, e: "neutral" }, { t: 227.9, e: "happy" }]);
  const ps = usePose2([{ t: 225.2, p: "idle" }, { t: 227.2, p: "point" }]); const es = useExpr2([{ t: 225.2, e: "neutral" }, { t: 227.9, e: "smirk" }]);
  return <Zoom s={s} a={225.2} b={234.6} bg="#7d8a8f">
    <Character x={720} y={stand(R)} R={R} L={WARREN_YOUNG} pose={pw.pose} impact={pw.impact} expr={ew} id="hw" />
    <g transform="translate(2400,0) scale(-1,1)"><Character x={1200} y={stand(R)} R={R} L={STANTON} pose={ps.pose} impact={ps.impact} expr={es} id="hs" /></g>
    <Floor c="#5d6b6f" />
    {s >= 227.3 && <Hand x={960} y={200} size={70} t={227.3} s={s} color={PAPER}>a handshake deal</Hand>}
    <Note s={s} t={230.0} x={1450} y={330} w={460} text="Seabury Stanton" r={3} fs={56} />
    {s >= 232.4 && <PriceTag x={960} y={420} label="$11.50" s={s} t={232.4} />}
  </Zoom>; };

const Written: React.FC = () => { const s = useT();
  return <Zoom s={s} a={234.5} b={245.1} bg="#2a2b33">
    <Pop s={s} t={234.9} x={960} y={500} r={-2}><rect x={-420} y={-300} width={840} height={600} rx={8} fill={PAPER} stroke={INK} strokeWidth={8} />
      <text y={-200} fontFamily={S.bold} fontWeight={900} fontSize={54} textAnchor="middle" fill={INK}>WRITTEN OFFER</text>
      {[0, 1].map((i) => <line key={i} x1={-340} x2={340} y1={-120 + i * 50} y2={-120 + i * 50} stroke="#b9ad98" strokeWidth={10} strokeLinecap="round" />)}
      <text y={40} fontFamily={S.bold} fontWeight={900} fontSize={84} textAnchor="middle" fill="#9a907d">$11.50</text>
      {s >= 237.4 && <line x1={-170} y1={12} x2={170} y2={12} stroke={RED} strokeWidth={12} strokeLinecap="round" strokeDasharray={340} strokeDashoffset={340 * (1 - pr(s, 237.4, 0.3))} />}
      {s >= 238.7 && <text y={200} fontFamily={S.bold} fontWeight={900} fontSize={110} textAnchor="middle" fill={RED} transform={`scale(${pop(s, 238.7)})`}>$11.375</text>}</Pop>
    {s >= 242.7 && <Note s={s} t={242.7} x={1600} y={850} w={400} text="−12½¢" r={4} fs={90} fill={GOLD} />}
  </Zoom>; };

const Played: React.FC = () => { const s = useT(); const R = 150;
  const p = usePose2([{ t: 245.0, p: "idle" }, { t: 247.5, p: "slump" }]); const e = useExpr2([{ t: 245.0, e: "neutral" }, { t: 247.7, e: "angry" }]);
  return <Zoom s={s} a={245.0} b={252.6} z1={1.12} ox={960} oy={480} bg="#5a4a44">
    <Character x={960} y={stand(R)} R={R} L={WARREN_YOUNG} pose={p.pose} impact={p.impact} expr={e} id="pl" />
    <Floor c="#3a302c" />
    {s >= 245.1 && s < 247.5 && <Hand x={960} y={180} size={70} t={245.1} s={s} color="#d8cdb8">a trivial amount...</Hand>}
    {s >= 248.3 && <Hand x={960} y={180} size={90} t={248.3} s={s} color="#e05a4f">he felt PLAYED</Hand>}
  </Zoom>; };

const Takeover: React.FC = () => { const s = useT(); const R = 105; const n = Math.floor(interpolate(s, [253.4, 255.5], [0, 10], clamp));
  const pw = usePose2([{ t: 252.5, p: "point" }, { t: 255.6, p: "shrug" }]); const ew = useExpr2([{ t: 252.5, e: "angry" }, { t: 255.6, e: "smirk" }]);
  const ps = usePose2([{ t: 252.5, p: "idle" }, { t: 257.1, p: "recoil", stiff: 240 }]); const es = useExpr2([{ t: 252.5, e: "worried" }, { t: 257.1, e: "shock" }]);
  return <Zoom s={s} a={252.5} b={259.4} bg="#7d6f62">
    <Character x={360} y={stand(R)} R={R} L={WARREN_YOUNG} pose={pw.pose} impact={pw.impact} expr={ew} id="tw" />
    <Character x={1600} y={stand(R)} R={R} L={STANTON} pose={ps.pose} impact={ps.impact} expr={es} id="ts" />
    <Floor />
    {Array.from({ length: n }, (_, i) => <g key={i} transform={`translate(${800 + (i % 2) * 40},${820 - i * 40}) rotate(${(i * 17) % 10 - 5}) scale(0.4)`}><Certificate title="BERKSHIRE" sub="shares" /></g>)}
    {s >= 253.4 && <Hand x={820} y={200} size={64} t={253.4} s={s} color={PAPER}>buying every share</Hand>}
    {s >= 255.6 && <Note s={s} t={255.6} x={360} y={360} w={320} text="CONTROL" r={-3} fs={60} fill={GOLD} />}
    <Stamp s={s} t={257.1} x={1600} y={300} text="FIRED" />
  </Zoom>; };

const Cnbc: React.FC = () => { const s = useT();
  return <Full src={img("cnbc.jpg")} a={263.3} b={270.5} z0={1.0} z1={1.1} fx={0.55} fy={0.4}
    fixed={<><defs><linearGradient id="cb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.75} /></linearGradient></defs>
      <Note s={s} t={264.6} x={1640} y={130} w={360} text="CNBC · 2010" r={3} fs={56} />
      {s >= 267.4 && <rect y={760} width={1920} height={320} fill="url(#cb)" />}
      {s >= 268.2 && <Hand x={1150} y={980} size={78} t={268.2} s={s} color={GOLD}>"the dumbest stock I ever bought"</Hand>}</>} />; };

const Cost: React.FC = () => { const s = useT(); const v = interpolate(s, [273.5, 274.9], [0, 200], { ...clamp, easing: eout }); const rev = s >= 284.1;
  return <Zoom s={s} a={270.4} b={287.5} z1={1.06} bg="#1d1f27">
    <Hand x={960} y={220} size={60} t={270.6} s={s} color="#d8cdb8">what the mistake cost him</Hand>
    {s >= 273.5 && <g><text x={960} y={560} fontFamily={S.hand} fontWeight={700} fontSize={220} textAnchor="middle" fill={rev ? "#6b6560" : "#e05a4f"} stroke={INK} strokeWidth={14} paintOrder="stroke">${Math.round(v)}B</text>
      {rev && <line x1={620} y1={480} x2={1300} y2={480} stroke={RED} strokeWidth={16} strokeLinecap="round" strokeDasharray={680} strokeDashoffset={680 * (1 - pr(s, 284.1, 0.3))} />}</g>}
    {s >= 275.6 && s < 280.0 && <Hand x={960} y={760} size={58} t={275.6} s={s} color={PAPER}>vs. a good business from the start</Hand>}
    <Note s={s} t={280.8} x={500} y={800} w={420} text="2015 letter" r={-3} fs={60} />
    {s >= 284.1 && <Hand x={1300} y={830} size={150} t={284.1} s={s} color={GOLD}>~$100B</Hand>}
  </Zoom>; };

const Pride: React.FC = () => { const s = useT(); const R = 120;
  const p = usePose2([{ t: 287.4, p: "idle" }, { t: 299.2, p: "slump" }]); const e = useExpr2([{ t: 287.4, e: "smirk" }, { t: 299.2, e: "angry" }]);
  return <Zoom s={s} a={287.4} b={302.9} z1={1.08} bg="#7d6f62">
    <Character x={520} y={stand(R)} R={R} L={WARREN_OLD} pose={p.pose} impact={p.impact} expr={e} id="pr" />
    <Floor />
    <Note s={s} t={292.4} x={1300} y={250} w={620} text="the Oracle of Omaha" r={-2} fs={66} fill={GOLD} />
    <Note s={s} t={294.2} x={1300} y={420} w={680} text="the most rational investor" r={2} fs={54} />
    {s >= 299.4 && <Hand x={1300} y={700} size={220} t={299.4} s={s} color="#e05a4f" rot={-4}>PRIDE</Hand>}
    {s >= 300.7 && <Hand x={1300} y={880} size={84} t={300.7} s={s} color={PAPER}>over 12½ cents</Hand>}
  </Zoom>; };

const Vehicle: React.FC = () => { const s = useT(); const w = pr(s, 309.2, 1.6, eio); const drive = interpolate(s, [309.6, 311.1], [0, 220], clamp);
  return <Zoom s={s} a={302.8} b={311.1} bg="#9fb0b8">
    <g transform={`translate(${960 + drive},640)`}><Mill wheels={w} /></g>
    <Floor c="#7f8f6a" y={780} />
    <Hand x={960} y={190} size={84} t={303.5} s={s} color={PAPER}>what he did next</Hand>
    {s >= 310.0 && <Hand x={500} y={460} size={100} t={310.0} s={s} color={GOLD} rot={-6}>a VEHICLE</Hand>}
  </Zoom>; };

const Logo: React.FC<{ src: string; w: number; h: number; s: number; t: number; x: number; y: number; r?: number }> = ({ src, w, h, s, t, x, y, r = 0 }) => s < t ? null :
  <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, background: "#fff", border: `7px solid ${INK}`, borderRadius: 18, padding: 18, boxSizing: "border-box",
    transform: `rotate(${r}deg) scale(${pop(s, t)})`, boxShadow: "0 14px 30px rgba(0,0,0,0.3)" }}><Img src={src} style={{ width: "100%", height: "100%", objectFit: "contain" }} /></div>;
const Empire: React.FC = () => { const s = useT(); const z = interpolate(s, [311.0, 321.4], [1, 1.05], clamp);
  return <AbsoluteFill style={{ background: "#8f7962" }}><AbsoluteFill style={{ transform: `scale(${z})` }}>
    <Svg><g transform="translate(960,540)"><rect x={-330} y={-80} width={660} height={160} rx={16} fill="#2f3440" stroke={INK} strokeWidth={8} />
      <text y={20} fontFamily={S.bold} fontWeight={900} fontSize={56} textAnchor="middle" fill={PAPER}>BERKSHIRE HATHAWAY</text></g>
      {s >= 312.0 && s < 315.4 && <Hand x={960} y={780} size={60} t={312.0} s={s} color={PAPER}>leaving textiles behind...</Hand>}
      {s >= 319.2 && <Hand x={960} y={1000} size={64} t={319.2} s={s} color={GOLD}>some of the strongest companies in the world</Hand>}</Svg>
    <Logo src={img("geico.png")} w={520} h={180} s={s} t={315.5} x={420} y={240} r={-3} />
    <Logo src={img("sees.png")} w={300} h={300} s={s} t={316.9} x={1500} y={240} r={3} />
    <Logo src={img("dq.png")} w={380} h={240} s={s} t={317.4} x={960} y={800} r={-2} />
  </AbsoluteFill></AbsoluteFill>; };

const Legend: React.FC = () => { const s = useT(); const g = pr(s, 323.3, 1.2, eio);
  return <Zoom s={s} a={321.3} b={326.0} z1={1.08} bg="#1d1f27">
    <circle cx={960} cy={560} r={200 + g * 300} fill={GOLD} opacity={0.12 + g * 0.1} />
    <g transform={`translate(960,${620 - g * 40}) scale(${0.8 + g * 0.3})`}><rect x={-160} y={-260} width={320} height={420} fill="#2f3440" stroke={INK} strokeWidth={8} />
      {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-120 + (i % 3) * 90} y={-220 + Math.floor(i / 3) * 90} width={60} height={60} fill={GOLD} stroke={INK} strokeWidth={4} />)}
      <path d="M-90,-300 l30,-60 l30,40 l30,-50 l30,50 l30,-40 l30,60 Z" fill={GOLD} stroke={INK} strokeWidth={6} strokeLinejoin="round" /></g>
    <Hand x={960} y={180} size={70} t={321.5} s={s} color="#d8cdb8">the worst mistake became...</Hand>
    {s >= 323.6 && <Hand x={960} y={980} size={100} t={323.6} s={s} color={GOLD}>the EMPIRE</Hand>}
  </Zoom>; };

const MungerYoung: React.FC = () => { const s = useT();
  return <Full src={img("bm_young.jpg")} a={325.8} b={334.2} z0={1.0} z1={1.12} fx={0.72} fy={0.35} dim={0.05}
    fixed={<><Note s={s} t={328.6} x={1450} y={130} w={460} text="Charlie Munger" r={2} fs={64} fill={GOLD} />
      <Note s={s} t={329.7} x={1450} y={930} w={460} text="California lawyer" r={-2} fs={56} />
      <Note s={s} t={332.1} x={450} y={930} w={520} text="razor-sharp humor" r={2} fs={56} /></>} />; };

const Partners: React.FC = () => { const s = useT();
  return <Full src={img("buffett_munger.jpg")} a={334.1} b={339.7} z0={1.0} z1={1.08} fx={0.5} fy={0.35} dim={0.05}
    fixed={<><Note s={s} t={335.1} x={330} y={130} w={300} text="partner" r={-3} fs={60} />
      <Note s={s} t={335.9} x={960} y={110} w={400} text="vice chairman" r={2} fs={58} />
      <Note s={s} t={337.0} x={1580} y={130} w={460} text="friend · ~60 years" r={-2} fs={56} fill={GOLD} /></>} />; };

const Wonderful: React.FC = () => { const s = useT(); const R = 105;
  const p = usePose2([{ t: 339.6, p: "idle" }, { t: 341.6, p: "point" }]); const e = useExpr2([{ t: 339.6, e: "neutral" }, { t: 344.6, e: "smirk" }]);
  return <Zoom s={s} a={339.6} b={P3_DUR} z1={1.05} bg="#8f7962">
    <Character x={300} y={stand(R)} R={R} L={MUNGER} pose={p.pose} impact={p.impact} expr={e} id="mw" />
    <Floor />
    <Note s={s} t={340.1} x={300} y={330} w={300} text="Munger" r={-3} fs={58} fill={GOLD} />
    <Pop s={s} t={342.0} x={860} y={560}><Box /></Pop>
    {s >= 342.5 && <Hand x={860} y={780} size={54} t={342.5} s={s} color="#d8cdb8">cheap but mediocre</Hand>}
    {s >= 343.6 && <line x1={720} y1={460} x2={1000} y2={680} stroke={RED} strokeWidth={14} strokeLinecap="round" strokeDasharray={360} strokeDashoffset={360 * (1 - pr(s, 343.6, 0.3))} />}
    <Pop s={s} t={345.2} x={1530} y={540} sc={1.2}><Box good /></Pop>
    {s >= 345.2 && <Hand x={1530} y={800} size={58} t={345.2} s={s} color={GOLD}>wonderful, at a fair price</Hand>}
  </Zoom>; };

const XF = 0.25;
const SHOTS: [number, number, React.FC][] = [[0, 8.8, Offer], [8.8, 11.5, No], [11.5, 14.6, Insist], [14.6, 24.4, NewYork], [24.4, 34.9, Closed], [34.9, 42.1, Capital],
  [42.1, 46.3, BackHome], [46.3, 57.8, DidntNeed], [57.8, 68.9, Needed], [68.9, 74.3, Beginning], [74.3, 84.9, Partnership], [84.9, 93.9, Hundred], [93.9, 101.5, Susan],
  [101.5, 107.3, Renting], [107.3, 112.1, Bought], [112.1, 117.8, Ordinary], [117.8, 122.8, Corner], [122.8, 129.0, Family], [129.0, 136.6, Simple], [136.6, 154.6, Letter],
  [154.6, 163.0, NotBest], [163.0, 166.0, Why], [166.0, 169.6, Memories], [169.6, 178.5, Letter52], [178.5, 188.0, Today], [188.0, 195.1, Speck], [195.1, 200.2, OneDollar],
  [200.2, 211.3, Worst], [211.3, 219.4, Mill1], [219.4, 225.2, Plan], [225.2, 234.5, Handshake], [234.5, 245.0, Written], [245.0, 252.5, Played], [252.5, 259.3, Takeover],
  [259.3, 263.3, Mill2], [263.3, 270.4, Cnbc], [270.4, 287.4, Cost], [287.4, 302.8, Pride], [302.8, 311.0, Vehicle], [311.0, 321.3, Empire], [321.3, 325.8, Legend],
  [325.8, 334.1, MungerYoung], [334.1, 339.6, Partners], [339.6, P3_DUR, Wonderful]];
const SFX_GAIN = 0.3;
// key moments only: Warren's $100 lands, the written offer, Stanton fired
export const SFX_P3: [number, string, number][] = [[86.9, "paper_slap", 0.8], [234.9, "paper_flip", 0.7], [257.1, "stamp", 0.9]];

export const BuffettP3: React.FC = () => { const s = useT(); (globalThis as any).__RIG = "flat";
  return <AbsoluteFill style={{ background: "#000" }}>
    {SHOTS.map(([a, b, C], i) => s >= a && s < b + XF ? <AbsoluteFill key={i} style={{ opacity: i === 0 ? 1 : interpolate(s, [a, a + XF], [0, 1], clamp) }}><C /></AbsoluteFill> : null)}
    <Finish />
    <AbsoluteFill style={{ background: "#000", opacity: interpolate(s, [0, 0.3], [1, 0], clamp) }} />
    {!(globalThis as any).__ES && <Audio src={img("vo.wav")} />}
    {!(globalThis as any).__ES && SFX_P3.map(([t, n, v], i) => <Sequence key={i} from={Math.round(t * FPS)}><Audio src={staticFile(`sfx_foley/${n}.wav`)} volume={v * SFX_GAIN} /></Sequence>)}
  </AbsoluteFill>; };
