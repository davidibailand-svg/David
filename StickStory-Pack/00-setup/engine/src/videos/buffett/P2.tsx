// Warren Buffett documentary (EN), part 2 (0-190 s): childhood, Cities Service lesson, Harvard rejection, Graham.
// STICKMAN MIX: real photos (Depression, Coke bottles, Harvard, Columbia, Graham, book) + flat stickman scenes.
import React from "react";
import { AbsoluteFill, Audio, Img, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { clamp, eout, eio, S, Finish } from "../../styles/stickstory/core";
import { Character, usePose2, useExpr2, type Look2 } from "../../styles/stickstory/rig2";
import { WARREN_OLD, WARREN_KID, WARREN_YOUNG } from "./ModelSheet";
import { Hand, Svg, Full, FlatHouse } from "./P1";
import { tx } from "./es/dict";

export const P2_DUR = 190.9;
const FPS = 30;
const INK = "#17151a";
const GOLD = "#e3c45a";
const PAPER = "#f4efe6";
const RED = "#b5332b";
const GREEN = "#6eaa6e";
const img = (n: string) => staticFile(`buffett/p2/${n}`);
/** story time; the Spanish dub sets a global ES->EN time warp */
const useT = () => { const f = useCurrentFrame() / FPS; const w = (globalThis as any).__UBWARP as ((t: number) => number) | undefined; return w ? w(f) : f; };
const pr = (s: number, t: number, d = 0.35, e = eout) => interpolate(s, [t, t + d], [0, 1], { ...clamp, easing: e });
const pop = (s: number, t: number) => interpolate(s, [t, t + 0.1, t + 0.22], [0, 1.15, 1], clamp);
export const Pop: React.FC<{ s: number; t: number; x: number; y: number; r?: number; sc?: number; children: React.ReactNode }> = ({ s, t, x, y, r = 0, sc = 1, children }) =>
  s >= t ? <g transform={`translate(${x},${y}) rotate(${r}) scale(${pop(s, t) * sc})`}>{children}</g> : null;
/** slow push for a whole flat shot */
export const Zoom: React.FC<{ s: number; a: number; b: number; z0?: number; z1?: number; ox?: number; oy?: number; bg: string; children: React.ReactNode }> = ({ s, a, b, z0 = 1, z1 = 1.07, ox = 960, oy = 540, bg, children }) => {
  const z = interpolate(s, [a, b], [z0, z1], clamp);
  return <AbsoluteFill style={{ background: bg }}><Svg><g transform={`translate(${ox},${oy}) scale(${z}) translate(${-ox},${-oy})`}>{children}</g></Svg></AbsoluteFill>; };
export const Floor: React.FC<{ c?: string; y?: number }> = ({ c = "#6c5847", y = 900 }) => <rect y={y} width={1920} height={1080 - y} fill={c} />;
/** neck y so the torso sinks just below the floor line (the flat rig is a bust) */
export const stand = (R: number, floor = 900) => floor + 40 - 1.85 * R;
export const Note: React.FC<{ s: number; t: number; x: number; y: number; w: number; text: string; r?: number; fs?: number; fill?: string; color?: string }> = ({ s, t, x, y, w: w0, text, r = -3, fs = 54, fill = PAPER, color = INK }) => {
  const w = Math.max(w0, tx(text).length * fs * 0.47 + 50); return <Pop s={s} t={t} x={x} y={y} r={r}><rect x={-w / 2} y={-fs * 0.95} width={w} height={fs * 1.6} rx={14} fill={fill} stroke={INK} strokeWidth={7} />
    <text y={fs * 0.22} fontFamily={S.hand} fontWeight={700} fontSize={fs} textAnchor="middle" fill={color}>{text}</text></Pop>; };

const HOWARD: Look2 = { hair: "side", hairColor: "#3a2e26", hairLight: "#55463a", glasses: "round", outfit: "suit", hoodie: ["#6a5a4a", "#54473a", "#7e6d5b"], shirt: "#f2f2f2", tie: "#2f4f6a" };
const DORIS: Look2 = { hair: "bob", hairColor: "#5a3d2a", hairLight: "#7a5640", outfit: "tshirt", hoodie: ["#c46a6a", "#a65555", "#d88484"] };
const TEEN: Look2 = { hair: "swoop", hairColor: "#3b2c22", hairLight: "#5a4636", outfit: "tshirt", hoodie: ["#5c7fa8", "#48678c", "#7395bd"] };
const KID2: Look2 = { hair: "spiky", hairColor: "#c79a5a", hairLight: "#dcb478", outfit: "tshirt", hoodie: ["#6e9a6e", "#587e58", "#86b086"] };
const GRAHAM: Look2 = { hair: "side", hairColor: "#2b2421", hairLight: "#4a3d36", outfit: "suit", hoodie: ["#2f3440", "#232731", "#454b5a"], shirt: "#f2f2f2", tie: "#7a4a2a" };

// ---------- flat props ----------
export const Bottle: React.FC<{ sc?: number }> = ({ sc = 1 }) => <g transform={`scale(${sc})`}>
  <path d="M-18,-150 L18,-150 L20,-95 Q52,-55 46,0 Q36,40 50,95 L46,150 L-46,150 L-50,95 Q-36,40 -46,0 Q-52,-55 -20,-95 Z" fill="#5a2a1e" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
  <rect x={-20} y={-165} width={40} height={18} rx={4} fill="#9aa3ad" stroke={INK} strokeWidth={5} /><path d="M-28,-60 Q-34,0 -26,60" stroke="#c98b6a" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.6} /></g>;
export const Coin: React.FC<{ r?: number }> = ({ r = 40 }) => <g><circle r={r} fill="#d8b04a" stroke={INK} strokeWidth={r * 0.14} /><circle r={r * 0.66} fill="none" stroke="#a8853a" strokeWidth={r * 0.1} />
  <text y={r * 0.32} fontFamily={S.bold} fontWeight={900} fontSize={r * 0.9} textAnchor="middle" fill="#7a5f22">¢</text></g>;
const Gum: React.FC = () => <g><rect x={-46} y={-22} width={92} height={44} rx={8} fill="#e08aa0" stroke={INK} strokeWidth={5} /><rect x={-46} y={-6} width={92} height={12} fill="#f4efe6" stroke={INK} strokeWidth={3} />
  <text y={-8} fontFamily={S.bold} fontWeight={900} fontSize={16} textAnchor="middle" fill={INK}>GUM</text></g>;
export const MiniHouse: React.FC<{ c: string; r: string }> = ({ c, r }) => <g><rect x={-110} y={-120} width={220} height={160} fill={c} stroke={INK} strokeWidth={7} /><polygon points="-130,-120 0,-210 130,-120" fill={r} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
  <rect x={-25} y={-50} width={50} height={90} fill="#5b4636" stroke={INK} strokeWidth={6} /><rect x={-90} y={-95} width={45} height={40} fill="#e8dcc0" stroke={INK} strokeWidth={5} /><rect x={45} y={-95} width={45} height={40} fill="#e8dcc0" stroke={INK} strokeWidth={5} /></g>;
export const Certificate: React.FC<{ title: string; sub: string }> = ({ title, sub }) => <g><rect x={-300} y={-180} width={600} height={360} rx={10} fill="#efe6cf" stroke={INK} strokeWidth={8} />
  <rect x={-270} y={-150} width={540} height={300} rx={6} fill="none" stroke="#5c7a5c" strokeWidth={10} /><rect x={-252} y={-132} width={504} height={264} rx={4} fill="none" stroke="#5c7a5c" strokeWidth={3} />
  <text y={-50} fontFamily={S.bold} fontWeight={900} fontSize={54} textAnchor="middle" fill="#2f4f3a">{title}</text><text y={30} fontFamily={S.hand} fontWeight={700} fontSize={50} textAnchor="middle" fill={INK}>{sub}</text>
  <circle cx={200} cy={95} r={36} fill="#c9a24a" stroke={INK} strokeWidth={5} /></g>;
export const Puzzle: React.FC<{ c?: string }> = ({ c = GOLD }) => <g><path d="M-90,-90 L-25,-90 A28,28 0 1 1 25,-90 L90,-90 L90,-25 A28,28 0 1 1 90,25 L90,90 L-90,90 Z" fill={c} stroke={INK} strokeWidth={8} strokeLinejoin="round" /></g>;
export const Hourglass: React.FC<{ c?: string }> = ({ c = "#c9a24a" }) => <g><rect x={-70} y={-110} width={140} height={18} rx={6} fill="#7a604a" stroke={INK} strokeWidth={6} /><rect x={-70} y={92} width={140} height={18} rx={6} fill="#7a604a" stroke={INK} strokeWidth={6} />
  <path d="M-55,-92 L55,-92 L8,0 L55,92 L-55,92 L-8,0 Z" fill="#e8eef2" stroke={INK} strokeWidth={6} strokeLinejoin="round" /><path d="M-30,92 L30,92 L0,45 Z" fill={c} /><path d="M-35,-80 L35,-80 L6,-25 L-6,-25 Z" fill={c} /></g>;
const Envelope: React.FC = () => <g><rect x={-260} y={-170} width={520} height={340} rx={10} fill="#efe6cf" stroke={INK} strokeWidth={8} /><path d="M-260,-170 L0,30 L260,-170" fill="none" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
  <text y={120} fontFamily={S.bold} fontWeight={900} fontSize={34} textAnchor="middle" fill="#7a2a2a">HARVARD BUSINESS SCHOOL</text></g>;
export const Stamp: React.FC<{ s: number; t: number; x: number; y: number; text: string; c?: string }> = ({ s, t, x, y, text, c = RED }) => { if (s < t) return null;
  const k = interpolate(s, [t, t + 0.12], [1.8, 1], clamp);
  return <g transform={`translate(${x},${y}) rotate(-12) scale(${k})`} opacity={interpolate(s, [t, t + 0.08], [0, 0.92], clamp)}><rect x={-230} y={-70} width={460} height={140} rx={14} fill="none" stroke={c} strokeWidth={12} />
    <text y={30} fontFamily={S.bold} fontWeight={900} fontSize={92} textAnchor="middle" fill={c}>{text}</text></g>; };
export const Shop: React.FC = () => <g><rect x={-170} y={-120} width={340} height={230} fill="#d9cbb0" stroke={INK} strokeWidth={8} />
  {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${-185 + i * 62},-120 l62,0 l0,40 q-31,22 -62,0 Z`} fill={i % 2 ? PAPER : RED} stroke={INK} strokeWidth={5} />)}
  <rect x={-140} y={-40} width={130} height={100} fill="#a9c6d6" stroke={INK} strokeWidth={6} /><rect x={30} y={-40} width={90} height={150} fill="#5b4636" stroke={INK} strokeWidth={6} />
  <rect x={-120} y={-200} width={240} height={60} rx={8} fill={PAPER} stroke={INK} strokeWidth={6} /><text y={-158} fontFamily={S.bold} fontWeight={900} fontSize={36} textAnchor="middle" fill={INK}>BUSINESS</text></g>;
export const Bubble: React.FC<{ x: number; y: number; w: number; h: number; tx: number; ty: number; children: React.ReactNode }> = ({ x, y, w, h, tx, ty, children }) => <g>
  <circle cx={tx} cy={ty} r={12} fill={PAPER} stroke={INK} strokeWidth={5} /><circle cx={(tx + x) / 2} cy={(ty + y + h / 2) / 2} r={20} fill={PAPER} stroke={INK} strokeWidth={5} />
  <ellipse cx={x} cy={y} rx={w / 2} ry={h / 2} fill={PAPER} stroke={INK} strokeWidth={7} /><g transform={`translate(${x},${y})`}>{children}</g></g>;

// ---------- shots ----------
const Born: React.FC = () => { const s = useT();
  return <Zoom s={s} a={0} b={5.4} bg="#1d1f27">
    <Hand x={960} y={420} size={60} t={0.2} s={s} color="#d8cdb8">Warren Edward Buffett</Hand>
    <Hand x={960} y={580} size={150} t={2.0} s={s} color={GOLD}>August 30, 1930</Hand>
    <Note s={s} t={4.2} x={960} y={760} w={560} text="Omaha, Nebraska" r={2} />
  </Zoom>; };

const Depression: React.FC = () => { const s = useT();
  return <Full src={img("depression.jpg")} a={5.4} b={11.4} z0={1.02} z1={1.12} fx={0.4} fy={0.5} dim={0.08}
    fixed={s >= 9.8 ? <Pop s={s} t={9.8} x={960} y={970}><rect x={-520} y={-75} width={1040} height={120} rx={16} fill={PAPER} stroke={INK} strokeWidth={8} />
      <text y={14} fontFamily={S.hand} fontWeight={700} fontSize={72} textAnchor="middle" fill={INK}>THE GREAT DEPRESSION</text></Pop> : null} />; };

const Crowd: React.FC = () => { const s = useT();
  return <Full src={img("crowd.jpg")} a={11.2} b={16.4} z0={1.04} z1={1.14} fx={0.6} fy={0.4} dim={0.1}
    fixed={<><Note s={s} t={11.8} x={1580} y={200} w={520} text="banks collapsing" r={3} />
      <Note s={s} t={13.1} x={1580} y={360} w={520} text="savings gone" r={-2} />
      <Note s={s} t={14.5} x={1580} y={520} w={520} text="millions out of work" r={2} fs={48} /></>} />; };

const Howard: React.FC = () => { const s = useT(); const dark = pr(s, 21.2, 1.2);
  const p = usePose2([{ t: 16.3, p: "point" }, { t: 21.2, p: "slump" }]); const e = useExpr2([{ t: 16.3, e: "neutral" }, { t: 19.8, e: "smirk" }, { t: 21.2, e: "worried" }]);
  const R = 120;
  return <Zoom s={s} a={16.3} b={26.2} bg="#7d8a8f">
    {/* stock board */}
    <rect x={820} y={150} width={900} height={460} rx={14} fill="#2a2b33" stroke={INK} strokeWidth={9} />
    {["STEEL", "RAIL", "OIL", "AUTO", "BANK"].map((n, i) => { const down = dark > 0.3 || i % 2; return <g key={n} transform={`translate(880,${230 + i * 80})`}>
      <text fontFamily={S.bold} fontWeight={900} fontSize={44} fill="#d8cdb8">{n}</text>
      <text x={600} fontFamily={S.bold} fontWeight={900} fontSize={44} fill={down ? "#e05a4f" : GREEN} textAnchor="end">{down ? "▼" : "▲"} {(17 + i * 7.3).toFixed(2)}</text></g>; })}
    <Character x={460} y={stand(R)} R={R} L={HOWARD} pose={p.pose} impact={p.impact} expr={e} id="hw" />
    <Floor c="#5d6b6f" />
    <Note s={s} t={16.9} x={460} y={170} w={420} text="his father, Howard" r={-2} fs={48} />
    {s < 19.8 ? <Note s={s} t={17.7} x={1270} y={760} w={480} text="STOCKBROKER" r={2} /> : <Note s={s} t={19.8} x={1270} y={760} w={560} text="→ CONGRESSMAN" r={2} fill={GOLD} />}
    <rect width={1920} height={1080} fill="#20242a" opacity={dark * 0.35} />
  </Zoom>; };

const Obsession: React.FC = () => { const s = useT(); const R = 105;
  const p = usePose2([{ t: 26.1, p: "idle" }, { t: 31.4, p: "holdLook" }, { t: 33.6, p: "point" }]); const e = useExpr2([{ t: 26.1, e: "focused" }, { t: 31.5, e: "happy" }, { t: 33.6, e: "focused" }]);
  const bob = Math.sin(s * 2.2) * 10;
  return <Zoom s={s} a={26.1} b={35.1} bg="#a48b70">
    <Character x={560} y={stand(R)} R={R} L={WARREN_KID} pose={p.pose} impact={p.impact} expr={e} id="ob" />
    <Floor />
    <Pop s={s} t={28.4} x={1200} y={380 + bob}><circle r={170} fill="#d8b04a" stroke={INK} strokeWidth={12} /><circle r={120} fill="none" stroke="#a8853a" strokeWidth={10} />
      <text y={60} fontFamily={S.bold} fontWeight={900} fontSize={170} textAnchor="middle" fill="#7a5f22">$</text></Pop>
    {s >= 31.5 && <Hand x={1200} y={660} size={110} t={31.5} s={s} color={GOLD}>MONEY</Hand>}
    {s >= 32.4 && <Pop s={s} t={32.4} x={900} y={760}><text fontFamily={S.hand} fontWeight={700} fontSize={56} textAnchor="middle" fill="#d8cdb8" stroke={INK} strokeWidth={5} paintOrder="stroke">to spend it</text>
      <line x1={-170} y1={-16} x2={170} y2={-16} stroke={RED} strokeWidth={9} strokeLinecap="round" strokeDasharray={340} strokeDashoffset={340 * (1 - pr(s, 32.7, 0.3))} /></Pop>}
    {s >= 33.7 && <Hand x={1480} y={770} size={64} t={33.7} s={s}>to UNDERSTAND it</Hand>}
  </Zoom>; };

const GumShot: React.FC = () => { const s = useT(); const R = 90; const walk = interpolate(s, [37.6, 41.3], [380, 1500], clamp);
  const p = usePose2([{ t: 35.0, p: "holdLook" }]); const e = useExpr2([{ t: 35.0, e: "happy" }]);
  return <Zoom s={s} a={35.0} b={41.4} bg="#9fb0b8">
    {[300, 800, 1300, 1800].map((x, i) => <g key={x} transform={`translate(${x},760)`}><MiniHouse c={["#d9cbb0", "#c9b8a0", "#d6c7a8", "#cdbb9c"][i]} r={["#8a4b3c", "#5c6a8a", "#6e6258", "#8a4b3c"][i]} /></g>)}
    <Character x={walk} y={stand(R) + Math.abs(Math.sin(s * 9)) * -8} R={R} L={WARREN_KID} pose={p.pose} impact={p.impact} expr={e} id="gm"
      prop={<g><Gum /></g>} />
    <Floor c="#7f8f6a" />
    <Note s={s} t={35.2} x={260} y={150} w={340} text="age 6" r={-4} fs={64} />
    {[0, 1, 2].map((i) => <Pop key={i} s={s} t={36.1 + i * 0.25} x={1300 + i * 130} y={170}><g transform="scale(1.4)"><Gum /></g></Pop>)}
    {s >= 38.3 && <Hand x={1000} y={330} size={70} t={38.3} s={s}>door to door</Hand>}
  </Zoom>; };

const Coke: React.FC = () => { const s = useT();
  return <Full src={img("coke.jpg")} a={41.3} b={50.3} z0={1.05} z1={1.5} fx={0.66} fy={0.45} dim={0.05}
    fixed={<>{s >= 44.9 && <Note s={s} t={44.9} x={420} y={180} w={560} text="6 bottles = 25¢" r={-4} fs={64} fill={GOLD} />}
      {s >= 46.3 && <Note s={s} t={46.3} x={420} y={360} w={460} text="resold 1 by 1" r={3} fs={56} />}
      {[0, 1, 2, 3].map((i) => <Pop key={i} s={s} t={48.3 + i * 0.25} x={260 + i * 110} y={560}><Coin r={46} /></Pop>)}</>} />; };

const Letter: React.FC = () => { const s = useT(); const R = 110;
  const p = usePose2([{ t: 50.3, p: "holdLook" }]); const e = useExpr2([{ t: 50.3, e: "happy" }]);
  return <Zoom s={s} a={50.2} b={54.8} bg="#8f7962">
    <Character x={520} y={stand(R)} R={R} L={WARREN_OLD} pose={p.pose} impact={p.impact} expr={e} id="lt" />
    <Floor />
    <Pop s={s} t={50.5} x={1250} y={500} r={3}><rect x={-330} y={-330} width={660} height={660} rx={8} fill={PAPER} stroke={INK} strokeWidth={8} />
      <text y={-240} fontFamily={S.bold} fontWeight={900} fontSize={40} textAnchor="middle" fill={INK}>BERKSHIRE HATHAWAY INC.</text>
      <text y={-180} fontFamily={S.hand} fontWeight={700} fontSize={52} textAnchor="middle" fill={INK}>Letter to Shareholders</text>
      {Array.from({ length: 8 }, (_, i) => <line key={i} x1={-260} x2={i === 7 ? 60 : 260} y1={-100 + i * 50} y2={-100 + i * 50} stroke="#b9ad98" strokeWidth={10} strokeLinecap="round" />)}
      <rect x={-270} y={40} width={540 * pr(s, 52.4, 0.8)} height={44} fill="rgba(227,196,90,0.55)" /></Pop>
    {s >= 51.8 && <Hand x={1250} y={950} size={60} t={51.8} s={s}>decades later</Hand>}
  </Zoom>; };

const Remember: React.FC = () => { const s = useT(); const glow = 0.5 + 0.5 * Math.sin(s * 4);
  return <Zoom s={s} a={54.7} b={61.9} z1={1.12} bg="#1d1f27">
    <circle cx={960} cy={520} r={260} fill={GOLD} opacity={0.08 + glow * 0.06} />
    <Pop s={s} t={54.8} x={960} y={540}><Bottle sc={1.6} /></Pop>
    {s >= 55.2 && <Hand x={960} y={180} size={96} t={55.2} s={s} color={GOLD}>remember this</Hand>}
    {s >= 59.5 && <Hand x={1420} y={560} size={200} t={59.5} s={s} rot={10}>?</Hand>}
  </Zoom>; };

const Cities: React.FC = () => { const s = useT(); const R = 92;
  const p = usePose2([{ t: 61.8, p: "idle" }, { t: 66.5, p: "point" }]); const e = useExpr2([{ t: 61.8, e: "happy" }]);
  const pd = usePose2([{ t: 61.8, p: "idle" }]); const ed = useExpr2([{ t: 61.8, e: "smirk" }]);
  return <Zoom s={s} a={61.8} b={71.5} bg="#9a8d7a">
    <Character x={330} y={stand(R)} R={R} L={WARREN_KID} pose={p.pose} impact={p.impact} expr={e} id="ck" />
    <Character x={600} y={stand(R * 0.95)} R={R * 0.95} L={DORIS} pose={pd.pose} impact={pd.impact} expr={ed} id="cd" />
    <Floor />
    <Note s={s} t={61.9} x={330} y={180} w={300} text="age 11" r={-4} fs={60} />
    <Note s={s} t={65.8} x={600} y={330} w={320} text="sister Doris" r={3} fs={46} />
    <Pop s={s} t={68.3} x={1330} y={480} r={-3}><Certificate title="CITIES SERVICE" sub="3 shares" /></Pop>
    {s >= 69.7 && <Note s={s} t={69.7} x={1500} y={760} w={360} text="$38 each" r={4} fs={60} fill={GOLD} />}
  </Zoom>; };

// Cities Service price path in "chart time" k: 0..5 = the first weeks (dip, back to $40), 5..10 = the later run to $202
const PTS: [number, number][] = [[0, 38], [1, 31], [2, 27], [3, 29], [4, 35], [5, 40], [6, 52], [7, 75], [8, 112], [9, 158], [10, 202]];
const kAt = (s: number) => interpolate(s, [71.6, 72.9, 80.5, 82.2, 91.7, 95.5], [0, 2, 3.4, 5, 5, 10], clamp);
const Chart: React.FC<{ s: number; x0?: number; y0?: number; w?: number; h?: number }> = ({ s, x0 = 160, y0 = 860, w = 1150, h = 640 }) => {
  const k = kAt(s); const ymax = interpolate(k, [5, 9.2], [50, 215], { ...clamp, easing: eio });
  const X = (i: number) => x0 + (i / 10) * w, Y = (v: number) => y0 - (v / ymax) * h;
  const pts: string[] = []; for (let i = 0; i <= Math.floor(k); i++) pts.push(`${X(i)},${Y(PTS[i][1])}`);
  if (k < 10) { const i = Math.floor(k), f = k - i, v = PTS[i][1] + (PTS[i + 1][1] - PTS[i][1]) * f; pts.push(`${X(k)},${Y(v)}`); }
  const tipV = k >= 10 ? 202 : PTS[Math.floor(k)][1] + (PTS[Math.min(10, Math.floor(k) + 1)][1] - PTS[Math.floor(k)][1]) * (k - Math.floor(k));
  const sold = s >= 83.3;
  return <g>
    <rect x={x0 - 40} y={y0 - h - 60} width={w + 80} height={h + 120} rx={18} fill="#f0e7d6" stroke={INK} strokeWidth={8} />
    {[0.25, 0.5, 0.75].map((f) => <line key={f} x1={x0} x2={x0 + w} y1={y0 - f * h} y2={y0 - f * h} stroke="#d6cab3" strokeWidth={4} />)}
    <line x1={x0} y1={y0} x2={x0 + w} y2={y0} stroke={INK} strokeWidth={6} /><line x1={x0} y1={y0} x2={x0} y2={y0 - h} stroke={INK} strokeWidth={6} />
    <text x={x0 + 10} y={y0 - h - 10} fontFamily={S.hand} fontWeight={700} fontSize={40} fill="#5a5048">Cities Service</text>
    <polyline points={pts.join(" ")} fill="none" stroke={k > 5 ? GREEN : tipV < 38 ? "#d0554a" : "#4b6a8a"} strokeWidth={12} strokeLinejoin="round" strokeLinecap="round" />
    <circle cx={X(Math.min(k, 10))} cy={Y(tipV)} r={14} fill={INK} />
    <text x={X(Math.min(k, 10)) + 24} y={Y(tipV) + 14} fontFamily={S.bold} fontWeight={900} fontSize={46} fill={INK}>${Math.round(tipV)}</text>
    {sold && <g><circle cx={X(5)} cy={Y(40)} r={16} fill={RED} stroke={INK} strokeWidth={5} />
      <g transform={`translate(${X(5)},${Y(40) - 70}) scale(${pop(s, 83.3)})`}><rect x={-140} y={-42} width={280} height={74} rx={10} fill={RED} stroke={INK} strokeWidth={6} />
        <text y={14} fontFamily={S.bold} fontWeight={900} fontSize={44} textAnchor="middle" fill={PAPER}>SOLD $40</text></g></g>}
  </g>; };

const Dip: React.FC = () => { const s = useT(); const R = 88;
  const p = usePose2([{ t: 71.4, p: "idle" }, { t: 73.7, p: "headGrab" }, { t: 83.3, p: "shrug" }]); const e = useExpr2([{ t: 71.4, e: "neutral" }, { t: 72.9, e: "worried" }, { t: 84.4, e: "happy" }]);
  const pd = usePose2([{ t: 71.4, p: "idle" }]); const ed = useExpr2([{ t: 71.4, e: "neutral" }, { t: 77.5, e: "angry" }, { t: 84.4, e: "smirk" }]);
  return <Zoom s={s} a={71.4} b={88.7} z1={1.05} bg="#8f7962">
    <Chart s={s} />
    <Character x={1500} y={stand(R)} R={R} L={WARREN_KID} pose={p.pose} impact={p.impact} expr={e} sweat={s > 73.7 && s < 83.3} id="dk" />
    <Character x={1760} y={stand(R * 0.95)} R={R * 0.95} L={DORIS} pose={pd.pose} impact={pd.impact} expr={ed} id="dd" />
    <Floor />
    {s >= 74.3 && s < 80.2 && <Hand x={1620} y={250} size={64} t={74.3} s={s}>weeks on edge</Hand>}
    {s >= 86.4 && <Note s={s} t={86.4} x={1620} y={260} w={380} text="+$2 a share" r={3} fs={56} fill={GOLD} />}
  </Zoom>; };

const Rocket: React.FC = () => { const s = useT(); const R = 88;
  const p = usePose2([{ t: 88.6, p: "idle" }, { t: 93.5, p: "recoil", stiff: 240 }]); const e = useExpr2([{ t: 88.6, e: "neutral" }, { t: 93.5, e: "shock" }]);
  return <Zoom s={s} a={88.6} b={96.4} z0={1.08} z1={1} bg="#8f7962">
    <Chart s={s} />
    <Character x={1600} y={stand(R)} R={R} L={WARREN_KID} pose={p.pose} impact={p.impact} expr={e} id="rk" />
    <Floor />
    {s >= 89.9 && s < 93.5 && <Hand x={1600} y={260} size={60} t={89.9} s={s}>but then...</Hand>}
  </Zoom>; };

const Missed: React.FC = () => { const s = useT(); const R = 120;
  const p = usePose2([{ t: 96.4, p: "idle" }, { t: 101.3, p: "slump" }]); const e = useExpr2([{ t: 96.4, e: "shock" }, { t: 101.3, e: "sad" }]);
  return <Zoom s={s} a={96.4} b={103.9} z1={1.1} ox={700} bg="#1d1f27">
    <Character x={1450} y={stand(R)} R={R} L={WARREN_KID} pose={p.pose} impact={p.impact} expr={e} id="ms" />
    <Floor c="#2a2b33" />
    <Hand x={620} y={300} size={70} t={96.5} s={s} color="#d8cdb8">if he had waited...</Hand>
    {s >= 99.0 && <Hand x={620} y={600} size={300} t={99.0} s={s} color={GREEN}>×5</Hand>}
    {s >= 101.7 && <Hand x={620} y={820} size={80} t={101.7} s={s} color="#e05a4f">he got scared</Hand>}
  </Zoom>; };

const Piece: React.FC = () => { const s = useT(); const spin = interpolate(s, [104.2, 107.0], [-30, 0], { ...clamp, easing: eout });
  return <Zoom s={s} a={103.8} b={108.5} z1={1.1} bg="#2a2b33">
    <Pop s={s} t={104.2} x={960} y={520} r={spin} sc={1.6}><Puzzle /></Pop>
    {s >= 106.5 && <Hand x={960} y={850} size={84} t={106.5} s={s} color={GOLD}>piece #1 of the puzzle</Hand>}
  </Zoom>; };

const Lesson: React.FC = () => { const s = useT();
  return <Zoom s={s} a={108.4} b={116.3} z1={1.05} bg="#1d1f27">
    <Hand x={960} y={190} size={64} t={108.5} s={s} color="#d8cdb8">the most important lesson of his life</Hand>
    <line x1={960} y1={300} x2={960} y2={960} stroke="#3a3c48" strokeWidth={6} />
    <Pop s={s} t={113.3} x={500} y={560}><Hourglass c={GREEN} /></Pop>
    {s >= 113.3 && <Hand x={500} y={820} size={90} t={113.3} s={s} color={GREEN}>the PATIENT win</Hand>}
    <Pop s={s} t={114.7} x={1420} y={560} r={8}><Hourglass c="#e05a4f" /></Pop>
    {s >= 114.7 && <Hand x={1420} y={820} size={90} t={114.7} s={s} color="#e05a4f">the IMPATIENT lose</Hand>}
  </Zoom>; };

const ToHouse: React.FC = () => { const s = useT(); const fly = pr(s, 117.0, 1.6, eio);
  return <Zoom s={s} a={116.2} b={122.9} z1={1.08} ox={1200} bg="#7d8a8f">
    <FlatHouse x={1200} y={760} sc={0.95} />
    <Floor c="#5d6b5a" y={860} />
    <g transform={`translate(${interpolate(fly, [0, 1], [300, 1200])},${interpolate(fly, [0, 1], [300, 470]) - Math.sin(fly * Math.PI) * 150}) rotate(${fly * 360}) scale(${0.8 - fly * 0.4})`}><Puzzle /></g>
    {s >= 117.7 && <Hand x={480} y={760} size={70} t={117.7} s={s}>many years later...</Hand>}
    {s >= 120.9 && <Hand x={1200} y={160} size={70} t={120.9} s={s} color={GOLD}>we'll get to that</Hand>}
  </Zoom>; };

const Teen: React.FC = () => { const s = useT(); const R = 105; const jar = Math.floor(interpolate(s, [127.4, 128.9], [0, 6], clamp));
  const p = usePose2([{ t: 122.8, p: "holdLook" }, { t: 125.6, p: "point" }, { t: 127.4, p: "idle" }]); const e = useExpr2([{ t: 122.8, e: "happy" }, { t: 125.6, e: "focused" }]);
  return <Zoom s={s} a={122.8} b={129.2} bg="#a48b70">
    <Character x={420} y={stand(R)} R={R} L={TEEN} pose={p.pose} impact={p.impact} expr={e} id="tn"
      prop={<g><rect x={-60} y={-30} width={120} height={70} rx={6} fill="#e9e1cf" stroke={INK} strokeWidth={5} /><line x1={-45} x2={45} y1={-8} y2={-8} stroke="#9a907d" strokeWidth={6} /><line x1={-45} x2={30} y1={12} y2={12} stroke="#9a907d" strokeWidth={6} /></g>} />
    <Floor />
    <Note s={s} t={122.9} x={420} y={170} w={300} text="age 13" r={-4} fs={60} />
    <Pop s={s} t={124.3} x={900} y={430} r={-6}><rect x={-150} y={-100} width={300} height={200} rx={6} fill="#e9e1cf" stroke={INK} strokeWidth={7} /><text y={-50} fontFamily={S.bold} fontWeight={900} fontSize={40} textAnchor="middle" fill={INK}>THE NEWS</text>
      {[0, 1, 2].map((i) => <line key={i} x1={-120} x2={120} y1={-5 + i * 35} y2={-5 + i * 35} stroke="#9a907d" strokeWidth={8} />)}</Pop>
    <Pop s={s} t={125.9} x={1280} y={430} r={5}><rect x={-160} y={-110} width={320} height={220} rx={6} fill={PAPER} stroke={INK} strokeWidth={7} /><text y={-55} fontFamily={S.bold} fontWeight={900} fontSize={34} textAnchor="middle" fill={RED}>RACE TIPS</text>
      <path d="M-70,50 q20,-60 70,-50 q30,-30 60,0 l10,-30 l15,40 q-10,40 -40,40 l-10,40 m-60,-40 l-20,40" stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" /></Pop>
    <g transform="translate(1660,760)"><rect x={-100} y={-170} width={200} height={240} rx={30} fill="rgba(200,225,235,0.5)" stroke={INK} strokeWidth={8} />
      {Array.from({ length: jar }, (_, i) => <g key={i} transform={`translate(${(i % 2) * 70 - 35},${40 - Math.floor(i / 2) * 50}) scale(${pop(s, 127.4 + i * 0.25)})`}><Coin r={34} /></g>)}</g>
    {s >= 127.4 && <Hand x={1660} y={520} size={58} t={127.4} s={s}>every cent</Hand>}
  </Zoom>; };

const Dream: React.FC = () => { const s = useT(); const R = 92;
  const p = usePose2([{ t: 129.1, p: "idle" }, { t: 134.4, p: "point" }]); const e = useExpr2([{ t: 129.1, e: "focused" }, { t: 134.8, e: "smirk" }, { t: 137.8, e: "happy" }]);
  const po = usePose2([{ t: 129.1, p: "shrug" }]); const eo = useExpr2([{ t: 129.1, e: "happy" }]);
  const free = s >= 137.8;
  return <Zoom s={s} a={129.1} b={139.7} bg="#9fb0b8">
    <Character x={380} y={stand(R)} R={R} L={KID2} pose={po.pose} impact={po.impact} expr={eo} id="o1" />
    <Character x={1380} y={stand(R)} R={R} L={TEEN} pose={p.pose} impact={p.impact} expr={e} id="dr" />
    <Floor c="#7f8f6a" />
    {s >= 129.6 && <Bubble x={560} y={300} w={360} h={250} tx={430} ty={560}><g transform={`scale(${pop(s, 129.9)})`}><circle r={70} fill={PAPER} stroke={INK} strokeWidth={7} />
      <path d="M-45,-50 Q-20,0 -45,50 M45,-50 Q20,0 45,50" stroke={RED} strokeWidth={6} fill="none" /><rect x={50} y={-110} width={26} height={170} rx={12} fill="#c98b4a" stroke={INK} strokeWidth={6} transform="rotate(30)" /></g></Bubble>}
    {s >= 131.8 && <Bubble x={1560} y={300} w={420} h={280} tx={1440} ty={570}><g transform={`scale(${pop(s, 132.0)})`}>
      {!free ? <text y={60} fontFamily={S.bold} fontWeight={900} fontSize={180} textAnchor="middle" fill="#5c8a5c" stroke={INK} strokeWidth={6} paintOrder="stroke">$</text>
        : <g><path d="M-120,10 q60,-90 120,-20 q60,-70 120,20" stroke={INK} strokeWidth={10} fill="none" strokeLinecap="round" /><text y={90} fontFamily={S.hand} fontWeight={700} fontSize={62} textAnchor="middle" fill="#3b6b8a">FREEDOM</text></g>}</g></Bubble>}
    {s >= 134.8 && <Hand x={1380} y={140} size={80} t={134.8} s={s} color={GOLD}>being rich</Hand>}
    {s >= 135.9 && s < 137.8 && <Pop s={s} t={135.9} x={960} y={720}><text fontFamily={S.hand} fontWeight={700} fontSize={60} textAnchor="middle" fill="#d8cdb8" stroke={INK} strokeWidth={5} paintOrder="stroke">luxuries</text>
      <line x1={-130} y1={-18} x2={130} y2={-18} stroke={RED} strokeWidth={9} strokeLinecap="round" strokeDasharray={260} strokeDashoffset={260 * (1 - pr(s, 136.4, 0.3))} /></Pop>}
  </Zoom>; };

const Harvard: React.FC = () => { const s = useT();
  return <Full src={img("harvard.jpg")} a={139.6} b={147.3} z0={1.0} z1={1.12} fx={0.42} fy={0.55} dim={0.05}
    fixed={<>{s >= 141.2 && <Note s={s} t={141.2} x={330} y={150} w={420} text="the plan:" r={-4} fs={64} />}
      {s >= 144.7 && <Note s={s} t={144.7} x={1560} y={150} w={480} text="most prestigious" r={3} fs={54} fill={GOLD} />}</>} />; };

const Rejected: React.FC = () => { const s = useT(); const R = 110;
  const p = usePose2([{ t: 147.1, p: "holdLook" }, { t: 147.8, p: "recoil", stiff: 240 }, { t: 151.4, p: "slump" }]); const e = useExpr2([{ t: 147.1, e: "neutral" }, { t: 147.8, e: "shock" }, { t: 151.4, e: "sad" }]);
  return <Zoom s={s} a={147.1} b={153.0} z1={1.06} bg="#7d6f62">
    <Character x={460} y={stand(R)} R={R} L={WARREN_YOUNG} pose={p.pose} impact={p.impact} expr={e} id="rj" />
    <Floor />
    <g transform="translate(1260,470) rotate(4)"><Envelope /></g>
    <Stamp s={s} t={147.8} x={1260} y={430} text="REJECTED" />
    {s >= 151.7 && <Hand x={1260} y={860} size={70} t={151.7} s={s}>a hard blow</Hand>}
  </Zoom>; };

const Columbia: React.FC = () => { const s = useT();
  return <Full src={img("columbia.jpg")} a={152.9} b={164.6} z0={1.02} z1={1.16} fx={0.5} fy={0.5} dim={0.05}
    fixed={<>{s >= 153.7 && s < 160.1 && <Note s={s} t={153.7} x={960} y={950} w={980} text="the best thing that ever happened to him" r={-1} fs={50} />}
      {s >= 160.1 && <Note s={s} t={160.1} x={960} y={950} w={720} text="Columbia University" r={1} fs={64} fill={GOLD} />}</>} />; };

const Graham: React.FC = () => { const s = useT();
  return <AbsoluteFill style={{ background: "#2a2b33" }}>
    <div style={{ position: "absolute", left: 230, top: 110, width: 600, height: 740, border: `10px solid ${PAPER}`, outline: `6px solid ${INK}`, transform: `rotate(-2deg) scale(${interpolate(s, [164.5, 167.9], [1, 1.04], clamp)})`, boxShadow: "0 30px 70px rgba(0,0,0,0.5)", overflow: "hidden" }}>
      <Img src={img("graham.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} /></div>
    <Svg><Hand x={1340} y={470} size={110} t={164.6} s={s} color={PAPER}>Benjamin Graham</Hand>
      {s >= 165.8 && <Hand x={1340} y={600} size={64} t={165.8} s={s} color={GOLD}>the father of value investing</Hand>}</Svg></AbsoluteFill>; };

const Idea: React.FC = () => { const s = useT(); const morph = pr(s, 173.7, 0.5); const wob = s < 173.7 ? Math.sin(s * 6) * 60 * pr(s, 172.4, 0.3) : 0;
  return <Zoom s={s} a={167.8} b={175.8} z1={1.06} bg="#8f7962">
    <Hand x={960} y={150} size={70} t={168.2} s={s} color="#e9d9bf">Graham's idea</Hand>
    <g transform={`translate(700,${520 + wob}) scale(${(1 - morph) * pop(s, 170.6)})`}><Certificate title="STOCK" sub="a piece of paper?" /></g>
    {s >= 172.4 && s < 173.7 && <g><text x={1120} y={420} fontFamily={S.bold} fontWeight={900} fontSize={110} fill={GREEN} stroke={INK} strokeWidth={5} paintOrder="stroke">▲</text>
      <text x={1120} y={640} fontFamily={S.bold} fontWeight={900} fontSize={110} fill="#e05a4f" stroke={INK} strokeWidth={5} paintOrder="stroke">▼</text></g>}
    {s >= 173.7 && <g transform={`translate(960,560) scale(${morph * 1.6})`}><Shop /></g>}
    {s >= 174.3 && <Hand x={960} y={940} size={90} t={174.3} s={s} color={GOLD}>a piece of a REAL business</Hand>}
  </Zoom>; };

const Value: React.FC = () => { const s = useT(); const g = pr(s, 178.5, 1.4, eio);
  return <Zoom s={s} a={175.7} b={180.4} z1={1.05} bg="#1d1f27">
    <rect x={460} y={760 - 220} width={260} height={220} fill="#4b6a8a" stroke={INK} strokeWidth={8} /><Hand x={590} y={840} size={64} t={175.9} s={s}>PRICE</Hand>
    <rect x={1200} y={760 - 420 - g * 80} width={260} height={420 + g * 80} fill={GREEN} stroke={INK} strokeWidth={8} /><Hand x={1330} y={840} size={64} t={177.0} s={s}>VALUE</Hand>
    <line x1={380} y1={760} x2={1540} y2={760} stroke={PAPER} strokeWidth={6} />
    {s >= 178.5 && <g><Pop s={s} t={178.5} x={960} y={360}><g transform="scale(0.8)"><Hourglass c={GOLD} /></g></Pop>
      <Hand x={960} y={980} size={70} t={178.9} s={s} color={GOLD}>time works in your favor</Hand></g>}
  </Zoom>; };

const Book: React.FC = () => { const s = useT(); const z = interpolate(s, [180.3, 185.3], [1, 1.08], clamp);
  return <AbsoluteFill style={{ background: "#1d1f27" }}>
    <AbsoluteFill style={{ transform: `scale(${z})` }}>
      <div style={{ position: "absolute", left: 960 - 230, top: 90, width: 460, height: 703, boxShadow: `0 0 ${80 + 40 * Math.sin(s * 3)}px rgba(227,196,90,0.45), 0 30px 60px rgba(0,0,0,0.6)`, transform: "rotate(-2deg)" }}>
        <Img src={img("investor.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} /></div>
      <Svg>{s >= 181.9 && <Hand x={960} y={930} size={80} t={181.9} s={s} color={GOLD}>the answer he'd been looking for</Hand>}</Svg>
    </AbsoluteFill></AbsoluteFill>; };

const Mentor: React.FC = () => { const s = useT(); const R = 115;
  const pg = usePose2([{ t: 185.2, p: "point" }]); const eg = useExpr2([{ t: 185.2, e: "smirk" }]);
  const pw = usePose2([{ t: 185.2, p: "idle" }, { t: 187.8, p: "holdLook" }]); const ew = useExpr2([{ t: 185.2, e: "focused" }, { t: 187.8, e: "happy" }]);
  return <Zoom s={s} a={185.2} b={P2_DUR} z1={1.06} bg="#8f7962">
    <Character x={700} y={stand(R)} R={R} L={GRAHAM} pose={pg.pose} impact={pg.impact} expr={eg} id="gr" />
    <Character x={1220} y={stand(R)} R={R} L={WARREN_YOUNG} pose={pw.pose} impact={pw.impact} expr={ew} id="yw" />
    <Floor />
    <Note s={s} t={186.1} x={480} y={170} w={340} text="teacher" r={-4} fs={62} />
    <Note s={s} t={187.0} x={960} y={130} w={340} text="mentor" r={2} fs={62} />
    <Note s={s} t={188.2} x={1440} y={170} w={420} text="father figure" r={-2} fs={62} fill={GOLD} />
  </Zoom>; };

const XF = 0.25;
const SHOTS: [number, number, React.FC][] = [[0, 5.4, Born], [5.4, 11.2, Depression], [11.2, 16.2, Crowd], [16.2, 26.1, Howard], [26.1, 35.0, Obsession], [35.0, 41.3, GumShot],
  [41.3, 50.2, Coke], [50.2, 54.7, Letter], [54.7, 61.8, Remember], [61.8, 71.4, Cities], [71.4, 88.6, Dip], [88.6, 96.4, Rocket], [96.4, 103.8, Missed], [103.8, 108.4, Piece],
  [108.4, 116.2, Lesson], [116.2, 122.8, ToHouse], [122.8, 129.1, Teen], [129.1, 139.6, Dream], [139.6, 147.1, Harvard], [147.1, 152.9, Rejected], [152.9, 164.5, Columbia],
  [164.5, 167.8, Graham], [167.8, 175.7, Idea], [175.7, 180.3, Value], [180.3, 185.2, Book], [185.2, P2_DUR, Mentor]];
const SFX_GAIN = 0.3;
// key moments only: "money", the SOLD sticker, Harvard's rejection stamp
export const SFX_P2: [number, string, number][] = [[31.5, "coin_drop", 0.7], [83.3, "stamp", 0.8], [147.8, "stamp", 0.9]];

export const BuffettP2: React.FC = () => { const s = useT(); (globalThis as any).__RIG = "flat";
  return <AbsoluteFill style={{ background: "#000" }}>
    {SHOTS.map(([a, b, C], i) => s >= a && s < b + XF ? <AbsoluteFill key={i} style={{ opacity: i === 0 ? 1 : interpolate(s, [a, a + XF], [0, 1], clamp) }}><C /></AbsoluteFill> : null)}
    <Finish />
    <AbsoluteFill style={{ background: "#000", opacity: interpolate(s, [0, 0.3], [1, 0], clamp) }} />
    {!(globalThis as any).__ES && <Audio src={img("vo.wav")} />}
    {!(globalThis as any).__ES && SFX_P2.map(([t, n, v], i) => <Sequence key={i} from={Math.round(t * FPS)}><Audio src={staticFile(`sfx_foley/${n}.wav`)} volume={v * SFX_GAIN} /></Sequence>)}
  </AbsoluteFill>; };
