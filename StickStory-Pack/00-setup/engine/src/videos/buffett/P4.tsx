// Warren Buffett documentary (EN), part 4 (0-395 s, final): Coca-Cola, richest man, simple life, Laguna, family,
// the Giving Pledge, Munger's death, his passing, the answer, the lesson and the closing question. STICKMAN MIX.
import React from "react";
import { AbsoluteFill, Audio, Img, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { clamp, eout, eio, S, Finish } from "../../styles/stickstory/core";
import { Character, usePose2, useExpr2, type Look2 } from "../../styles/stickstory/rig2";
import { WARREN_OLD, WARREN_YOUNG, WARREN_KID } from "./ModelSheet";
import { Hand, Svg, Full, FlatHouse, PriceTag, Mansion } from "./P1";
import { Pop, Zoom, Floor, Note, Hourglass, Bubble, MiniHouse, Puzzle, Coin, Bottle, stand } from "./P2";
import { Struck, Bag, Bill } from "./P3";
import ESQ from "./es/quotes.json";
const ES = () => !!(globalThis as any).__ES;
const split = (q: [string, number][], k: number) => [q.slice(0, k), q.slice(k)];

export const P4_DUR = 397.6;
const FPS = 30;
const INK = "#17151a";
const GOLD = "#e3c45a";
const PAPER = "#f4efe6";
const RED = "#b5332b";
const GREEN = "#6eaa6e";
const img = (n: string) => staticFile(`buffett/p4/${n}`);
/** story time; the Spanish dub sets a global ES->EN time warp */
const useT = () => { const f = useCurrentFrame() / FPS; const w = (globalThis as any).__UBWARP as ((t: number) => number) | undefined; return w ? w(f) : f; };
const pr = (s: number, t: number, d = 0.35, e = eout) => interpolate(s, [t, t + d], [0, 1], { ...clamp, easing: e });
const pop = (s: number, t: number) => interpolate(s, [t, t + 0.1, t + 0.22], [0, 1.15, 1], clamp);

const SUSAN: Look2 = { hair: "bob", hairColor: "#d9b46a", hairLight: "#ecc985", outfit: "tshirt", hoodie: ["#8a5a8a", "#704870", "#a070a0"], lips: "#b5332b" };
const ASTRID: Look2 = { hair: "bob", hairColor: "#c9c2b0", hairLight: "#ddd6c4", outfit: "tshirt", hoodie: ["#5c7fa8", "#48678c", "#7395bd"], glasses: "round" };
const MUNGER: Look2 = { hair: "side", hairColor: "#e6e4de", hairLight: "#c4c1ba", brow: "#b9b6ae", glasses: "round", wrinkles: true, outfit: "suit", hoodie: ["#2f3a52", "#232c40", "#43506c"], shirt: "#dfe8f2", tie: "#2f3f6a" };
const PERSON: Look2 = { hair: "swoop", hairColor: "#3a2e26", hairLight: "#55463a", hoodie: ["#5c8a74", "#46705d", "#74a28c"] };
const KIDS: Look2[] = [{ hair: "bob", hairColor: "#4a3628", hairLight: "#6a5040", outfit: "tshirt", hoodie: ["#c46a6a", "#a65555", "#d88484"] },
  { hair: "swoop", hairColor: "#4a3628", hairLight: "#6a5040", outfit: "tshirt", hoodie: ["#5c7fa8", "#48678c", "#7395bd"] },
  { hair: "spiky", hairColor: "#4a3628", hairLight: "#6a5040", outfit: "tshirt", hoodie: ["#6e9a6e", "#587e58", "#86b086"] }];

/** a screenshot treated as a sheet of paper, with marker highlights the camera reads */
const PaperDoc: React.FC<{ s: number; src: string; w: number; h: number; fx: number; fy: number; z: number; hls: [number, number, number, number, number][] }> = ({ s, src, w, h, fx, fy, z, hls }) =>
  <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h, transformOrigin: "0 0", background: "#fff",
    transform: `translate(${960 - fx * z}px, ${540 - fy * z}px) scale(${z}) rotate(-0.8deg)`, boxShadow: "0 30px 80px rgba(0,0,0,0.55)" }}>
    {hls.map(([t, x0, x1, y0, y1], i) => <div key={i} style={{ position: "absolute", left: x0 - 3, top: y0 - 3, height: y1 - y0 + 6, width: (x1 - x0 + 6) * pr(s, t, 1.1, eio), background: "rgba(227,196,90,0.6)", borderRadius: 4 }} />)}
    <Img src={src} style={{ position: "absolute", inset: 0, width: w, height: h, mixBlendMode: "multiply" }} /></div>;

/** word-synced quote on two lines over a dark gradient */
const Quote: React.FC<{ s: number; lines: [string, number][][]; who: string; y0?: number }> = ({ s, lines, who, y0 = 880 }) =>
  <g><defs><linearGradient id="qg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.8} /></linearGradient></defs>
    <rect y={y0 - 180} width={1920} height={1080 - y0 + 180} fill="url(#qg)" />
    {lines.map((ln, li) => <text key={li} x={960} y={y0 + li * 76} fontFamily={S.hand} fontWeight={700} fontSize={64} textAnchor="middle" stroke={INK} strokeWidth={6} paintOrder="stroke">
      {ln.map(([w, t], j) => <tspan key={j} fill={s >= t ? PAPER : "rgba(244,239,230,0.25)"}>{w}{j < ln.length - 1 ? " " : ""}</tspan>)}</text>)}
    <text x={960} y={y0 + lines.length * 76 + 4} fontFamily={S.hand} fontSize={38} textAnchor="middle" fill="#d8cdb8" stroke={INK} strokeWidth={4} paintOrder="stroke">{who}</text></g>;

// ---------- flat props ----------
const Car: React.FC<{ c?: string }> = ({ c = "#6a7a8a" }) => <g><path d="M-200,20 L-170,-50 Q-150,-90 -90,-90 L80,-90 Q130,-90 160,-40 L210,-30 Q230,-25 230,0 L230,40 L-210,40 Z" fill={c} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
  <path d="M-140,-45 L-120,-75 L-20,-75 L-20,-45 Z M5,-45 L5,-75 L80,-75 Q110,-75 125,-45 Z" fill="#cfe0ea" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
  {[-120, 140].map((x) => <g key={x} transform={`translate(${x},45)`}><circle r={42} fill="#2a2b33" stroke={INK} strokeWidth={7} /><circle r={16} fill="#9aa3ad" /></g>)}</g>;
const Cup: React.FC<{ n: number }> = ({ n }) => <g><path d="M-60,-70 L60,-70 L45,70 L-45,70 Z" fill="#e8eef2" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
  {Array.from({ length: n }, (_, i) => <g key={i} transform={`translate(${(i % 3) * 30 - 30},${40 - Math.floor(i / 3) * 22})`}><ellipse rx={20} ry={8} fill="#c9c7c0" stroke={INK} strokeWidth={4} /></g>)}</g>;
const Heart: React.FC<{ c?: string; broken?: boolean }> = ({ c = "#e05a4f", broken }) => <g><path d="M0,40 C-80,-10 -60,-80 0,-45 C60,-80 80,-10 0,40 Z" fill={c} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
  {broken && <path d="M0,-45 l-12,25 l18,15 l-10,25" stroke={INK} strokeWidth={6} fill="none" strokeLinejoin="round" />}</g>;
const Phone = () => <g><rect x={-45} y={-80} width={90} height={160} rx={14} fill="#2a2b33" stroke={INK} strokeWidth={7} /><rect x={-34} y={-62} width={68} height={112} rx={4} fill="#7fb0d6" /></g>;
const Pie: React.FC<{ f: number; r?: number }> = ({ f, r = 240 }) => { const a = Math.min(0.9999, f) * Math.PI * 2; const x = Math.sin(a) * r, y = -Math.cos(a) * r;
  return <g><circle r={r} fill="#d6cab3" stroke={INK} strokeWidth={8} />{f > 0 && <path d={`M0,0 L0,${-r} A${r},${r} 0 ${a > Math.PI ? 1 : 0} 1 ${x},${y} Z`} fill={GREEN} stroke={INK} strokeWidth={6} strokeLinejoin="round" />}</g>; };
const Skyline: React.FC = () => <g>{[[80, 260], [200, 380], [330, 300], [450, 520], [600, 340], [730, 440], [860, 280], [980, 600], [1130, 360], [1260, 470], [1400, 300], [1540, 420], [1680, 330], [1800, 260]].map(([x, h], i) =>
  <g key={i}><rect x={x - 55} y={900 - h} width={110} height={h} fill={i % 2 ? "#3a3f52" : "#454b60"} stroke={INK} strokeWidth={6} />
    {Array.from({ length: Math.floor(h / 70) }, (_, k) => <rect key={k} x={x - 30} y={900 - h + 30 + k * 70} width={22} height={30} fill={(i + k) % 3 ? GOLD : "#2a2b33"} opacity={0.8} />)}</g>)}</g>;

// ---------- shots ----------
const Boy: React.FC = () => { const s = useT(); const R = 100;
  const p = usePose2([{ t: 0, p: "holdLook" }]); const e = useExpr2([{ t: 0, e: "happy" }]);
  return <Zoom s={s} a={0} b={3.9} z1={1.08} bg="#a48b70">
    <Character x={700} y={stand(R)} R={R} L={WARREN_KID} pose={p.pose} impact={p.impact} expr={e} id="by" />
    <Floor />
    <Pop s={s} t={1.6} x={1200} y={560}><Bottle sc={1.2} /></Pop>
    <Hand x={960} y={180} size={84} t={0.2} s={s} color={GOLD}>remember the boy...?</Hand>
  </Zoom>; };

const Cherry: React.FC = () => { const s = useT();
  return <Full src={img("cherry_coke.jpg")} a={3.7} b={14.9} z0={1.0} z1={1.12} fx={0.5} fy={0.4} dim={0.05}
    fixed={<><Note s={s} t={4.4} x={1640} y={130} w={300} text="1988" r={3} fs={80} fill={GOLD} />
      <Note s={s} t={9.2} x={1580} y={720} w={420} text="~$1 billion" r={-2} fs={64} />
      <Note s={s} t={12.6} x={1520} y={880} w={560} text="400 million shares" r={2} fs={60} fill={GOLD} /></>} />; };

const Never: React.FC = () => { const s = useT(); const g = pr(s, 17.0, 3.0, eio);
  const pts = Array.from({ length: 31 }, (_, i) => { const f = i / 30; return `${260 + f * 1300},${820 - (Math.pow(f, 1.8) * 520 + Math.sin(f * 20) * 18 * f)}`; }).slice(0, Math.max(2, Math.ceil(g * 31)));
  return <Zoom s={s} a={14.8} b={21.0} bg="#1d1f27">
    <line x1={260} y1={820} x2={1600} y2={820} stroke={PAPER} strokeWidth={5} /><line x1={260} y1={820} x2={260} y2={220} stroke={PAPER} strokeWidth={5} />
    <polyline points={pts.join(" ")} fill="none" stroke={GREEN} strokeWidth={12} strokeLinejoin="round" strokeLinecap="round" />
    <Hand x={960} y={160} size={84} t={15.4} s={s} color={GOLD}>never sold a single share</Hand>
    {s >= 19.4 && <Hand x={1300} y={420} size={90} t={19.4} s={s} color={GREEN}>tens of billions</Hand>}
  </Zoom>; };

const Owner: React.FC = () => { const s = useT(); const R = 105;
  const pk = usePose2([{ t: 20.9, p: "holdLook" }]); const ek = useExpr2([{ t: 20.9, e: "happy" }]);
  const po = usePose2([{ t: 20.9, p: "idle" }, { t: 24.1, p: "shrug" }]); const eo = useExpr2([{ t: 20.9, e: "neutral" }, { t: 24.1, e: "laugh" }]);
  return <Zoom s={s} a={20.9} b={26.2} bg="#8f7962">
    <Character x={420} y={stand(R * 0.85)} R={R * 0.85} L={WARREN_KID} pose={pk.pose} impact={pk.impact} expr={ek} id="ok" />
    <Character x={1500} y={stand(R)} R={R} L={WARREN_OLD} pose={po.pose} impact={po.impact} expr={eo} id="oo" />
    <Floor />
    <g transform="translate(600,620) scale(0.6)"><Bottle /></g>
    <path d="M700,500 Q960,380 1240,500" stroke={PAPER} strokeWidth={10} fill="none" strokeDasharray="24 18" strokeDashoffset={-s * 60} /><polygon points="1240,500 1200,470 1205,520" fill={PAPER} />
    {s >= 22.1 && <Hand x={420} y={300} size={60} t={22.1} s={s}>a few cents a bottle</Hand>}
    {s >= 24.4 && <Hand x={1420} y={300} size={56} t={24.4} s={s} color={GOLD}>one of the biggest owners</Hand>}
  </Zoom>; };

const Grow: React.FC = () => { const s = useT(); const g = pr(s, 26.4, 3.5, eio);
  return <Zoom s={s} a={26.1} b={31.4} z1={1.08} bg="#1d1f27">
    <circle cx={960} cy={900} r={200 + g * 500} fill={GOLD} opacity={0.08 + g * 0.12} />
    <g transform={`translate(960,900)`}><rect x={-170} y={-100 - g * 520} width={340} height={100 + g * 520} fill="#2f3440" stroke={INK} strokeWidth={8} />
      {Array.from({ length: Math.floor(1 + g * 7) * 3 }, (_, i) => <rect key={i} x={-130 + (i % 3) * 95} y={-80 - Math.floor(i / 3) * 75} width={70} height={50} fill={GOLD} stroke={INK} strokeWidth={4} />)}</g>
    <Note s={s} t={28.2} x={360} y={160} w={400} text="March 2008" r={-4} fs={64} fill={GOLD} />
    {s >= 29.8 && <Hand x={1460} y={300} size={84} t={29.8} s={s} color={PAPER}>the unthinkable</Hand>}
  </Zoom>; };

const ForbesCover: React.FC = () => { const s = useT(); const z = interpolate(s, [31.3, 38.1], [1, 1.06], clamp);
  return <AbsoluteFill style={{ background: "#d9d2c3" }}><AbsoluteFill style={{ transform: `scale(${z})` }}>
    <div style={{ position: "absolute", left: 220, top: 70, width: 720, height: 934, border: `8px solid ${INK}`, transform: "rotate(-2deg)", boxShadow: "0 30px 70px rgba(0,0,0,0.4)" }}>
      <Img src={img("forbes.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} /></div>
    <Svg><Note s={s} t={32.9} x={1420} y={330} w={720} text="#1 richest man in the world" r={2} fs={58} fill={GOLD} />
      {s >= 35.7 && <Hand x={1420} y={600} size={130} t={35.7} s={s} color="#3e8a4e">$62 BILLION</Hand>}</Svg></AbsoluteFill></AbsoluteFill>; };

const Gates: React.FC = () => { const s = useT();
  return <Full src={img("gates.jpg")} a={38.0} b={42.7} z0={1.0} z1={1.06} fx={0.6} fy={0.4} dim={0.05}
    fixed={<><Note s={s} t={38.6} x={360} y={160} w={480} text="passed Bill Gates" r={-3} fs={64} fill={GOLD} />
      <Note s={s} t={40.6} x={360} y={320} w={460} text="13 years at #1" r={2} fs={58} /></>} />; };

const HowLive: React.FC = () => { const s = useT();
  return <Zoom s={s} a={42.6} b={48.4} z1={1.1} bg="#1d1f27">
    <Hand x={960} y={470} size={92} t={45.5} s={s} color={PAPER}>how did the richest man</Hand>
    {s >= 46.4 && <Hand x={960} y={600} size={92} t={46.4} s={s} color={GOLD}>in the world live?</Hand>}
  </Zoom>; };

const Imagined: React.FC = () => { const s = useT(); const R = 100;
  const p = usePose2([{ t: 48.3, p: "holdLook" }]); const e = useExpr2([{ t: 48.3, e: "happy" }]);
  return <Zoom s={s} a={48.3} b={51.5} bg="#9fb0b8">
    <Character x={420} y={stand(R)} R={R} L={PERSON} pose={p.pose} impact={p.impact} expr={e} id="im" />
    <Floor c="#7f8f6a" />
    <Bubble x={1150} y={400} w={900} h={460} tx={560} ty={560}><g transform={`translate(-200,10) scale(${pop(s, 49.4) * 0.9})`}><Mansion /></g>
      <g transform={`translate(220,60) scale(${pop(s, 50.2) * 0.7})`}><Car c="#b5332b" /></g></Bubble>
  </Zoom>; };

const ButNo: React.FC = () => { const s = useT();
  return <Full src={img("house_b.jpg")} a={51.4} b={56.2} z0={1.0} z1={1.08} fx={0.55} fy={0.45} dim={0.12}
    fixed={<>{s >= 51.7 && <Hand x={300} y={200} size={150} t={51.7} s={s} color="#e05a4f" rot={-5}>no.</Hand>}
      <Note s={s} t={53.2} x={1500} y={150} w={460} text="the same house" r={3} fs={60} fill={GOLD} />
      <Note s={s} t={54.6} x={1500} y={300} w={520} text="drove himself to work" r={-2} fs={54} /></>} />; };

const DriveThru: React.FC = () => { const s = useT(); const x = interpolate(s, [56.1, 58.0], [-300, 820], { ...clamp, easing: eout });
  return <Zoom s={s} a={56.1} b={60.1} bg="#9fb0b8">
    <rect x={1150} y={360} width={620} height={480} fill="#c9a24a" stroke={INK} strokeWidth={9} /><rect x={1110} y={320} width={700} height={70} fill="#b5332b" stroke={INK} strokeWidth={8} />
    <rect x={1190} y={500} width={200} height={170} fill="#cfe0ea" stroke={INK} strokeWidth={7} />
    <rect x={1460} y={150} width={280} height={110} rx={12} fill={PAPER} stroke={INK} strokeWidth={7} /><text x={1600} y={222} fontFamily={S.bold} fontWeight={900} fontSize={46} textAnchor="middle" fill={INK}>DRIVE-THRU</text>
    <Floor c="#5d5f66" y={840} />
    <g transform={`translate(${x},790)`}><Car /><g transform="translate(-40,-150)"><circle r={50} fill="#f3c99b" stroke={INK} strokeWidth={6} /><path d="M-48,-10 Q-50,-55 0,-56 Q50,-55 48,-10" fill="#ecebe6" stroke={INK} strokeWidth={5} />
      <rect x={-34} y={-12} width={28} height={20} rx={5} fill="none" stroke={INK} strokeWidth={4} /><rect x={6} y={-12} width={28} height={20} rx={5} fill="none" stroke={INK} strokeWidth={4} /></g></g>
    {s >= 58.9 && <Hand x={520} y={260} size={80} t={58.9} s={s} color={PAPER}>breakfast</Hand>}
  </Zoom>; };

const Hbo: React.FC = () => { const s = useT();
  return <Full src={img("hbo.jpg")} a={60.0} b={66.3} z0={1.0} z1={1.08} fx={0.3} fy={0.4} dim={0.05}
    fixed={<Note s={s} t={60.8} x={360} y={980} w={460} text="HBO · 2017" r={-2} fs={64} fill={GOLD} />} />; };

const Breakfast: React.FC = () => { const s = useT(); const n = Math.floor(interpolate(s, [71.7, 73.4], [0, 7], clamp));
  return <Zoom s={s} a={66.2} b={77.6} bg="#8f7962">
    <g transform="translate(700,700) scale(1.5)"><Car /></g>
    <Floor y={900} />
    <Pop s={s} t={66.5} x={1430} y={300}><rect x={-260} y={-90} width={520} height={160} rx={16} fill={PAPER} stroke={INK} strokeWidth={8} />
      <text y={20} fontFamily={S.hand} fontWeight={700} fontSize={64} textAnchor="middle" fill={INK}>max $3.17</text></Pop>
    {s >= 70.7 && <g transform="translate(1430,660)"><Cup n={n} /></g>}
    {s >= 71.2 && <Hand x={1430} y={860} size={56} t={71.2} s={s}>exact change, by his wife</Hand>}
    {s >= 75.0 && <Note s={s} t={75.0} x={700} y={260} w={720} text="it depends on the market" r={-3} fs={54} fill={GOLD} />}
  </Zoom>; };

const Menu: React.FC = () => { const s = useT();
  return <Zoom s={s} a={77.5} b={85.2} bg="#2a2b33">
    <rect x={260} y={180} width={1400} height={700} rx={20} fill="#1d1f27" stroke={INK} strokeWidth={10} />
    <Hand x={960} y={280} size={72} t={77.6} s={s} color={GOLD}>Warren's breakfast menu</Hand>
    {s >= 78.3 && <g><text x={420} y={500} fontFamily={S.bold} fontWeight={900} fontSize={100} fill={GREEN}>▲</text><Hand x={540} y={490} size={70} t={78.3} s={s} anchor="start" color={PAPER}>market up</Hand>
      {s >= 79.9 && <Hand x={1500} y={490} size={96} t={79.9} s={s} anchor="end" color={GREEN}>$3.17</Hand>}</g>}
    {s >= 82.2 && <g><text x={420} y={720} fontFamily={S.bold} fontWeight={900} fontSize={100} fill="#e05a4f">▼</text><Hand x={540} y={710} size={70} t={82.2} s={s} anchor="start" color={PAPER}>market down</Hand>
      {s >= 83.6 && <Hand x={1500} y={710} size={96} t={83.6} s={s} anchor="end" color="#e05a4f">$2.95</Hand>}</g>}
  </Zoom>; };

const Fair: React.FC = () => { const s = useT(); const R = 110;
  const p = usePose2([{ t: 85.1, p: "shrug" }]); const e = useExpr2([{ t: 85.1, e: "smirk" }]);
  return <Zoom s={s} a={85.1} b={92.2} bg="#8f7962">
    <Character x={420} y={stand(R)} R={R} L={WARREN_OLD} pose={p.pose} impact={p.impact} expr={e} id="fa" />
    <Floor />
    {[["but he had a beach house!", 87.4, 1250, 280, -3], ["not so simple...", 88.4, 1350, 480, 2]].map(([t, at, x, y, r], i) =>
      <Pop key={i} s={s} t={at as number} x={x as number} y={y as number} r={r as number}><rect x={-370} y={-60} width={740} height={110} rx={20} fill={PAPER} stroke={INK} strokeWidth={7} />
        <circle cx={-310} cy={-5} r={30} fill="#9aa3ad" stroke={INK} strokeWidth={5} /><text x={30} y={14} fontFamily={S.hand} fontWeight={700} fontSize={48} textAnchor="middle" fill={INK}>{t as string}</text></Pop>)}
    {s >= 90.4 && <Hand x={1300} y={760} size={84} t={90.4} s={s} color={GOLD}>he didn't live like a monk</Hand>}
  </Zoom>; };

const Laguna: React.FC = () => { const s = useT();
  return <Full src={img("laguna.jpg")} a={92.1} b={104.1} z0={1.0} z1={1.12} fx={0.5} fy={0.5} dim={0.05}
    fixed={<><Note s={s} t={94.6} x={960} y={120} w={720} text="Laguna Beach, California" r={-1} fs={62} fill={GOLD} />
      <Note s={s} t={96.7} x={420} y={900} w={500} text="1971 · $150,000" r={-3} fs={60} fill={GOLD} />
      <Note s={s} t={100.2} x={1460} y={900} w={520} text="2018 · ~$7.5 million" r={2} fs={60} fill={GOLD} /></>} />; };

const HomeOmaha: React.FC = () => { const s = useT();
  return <Full src={img("house_air.jpg")} a={104.0} b={109.9} z0={1.0} z1={1.1} fx={0.38} fy={0.37} dim={0.08}
    fixed={<>{s >= 104.3 && <Note s={s} t={104.3} x={1500} y={150} w={520} text="his comforts, yes" r={2} fs={56} />}
      {s >= 108.4 && <Hand x={1400} y={900} size={110} t={108.4} s={s} color={GOLD}>home = Omaha</Hand>}</>} />; };

const Susan: React.FC = () => { const s = useT(); const R = 105;
  const p = usePose2([{ t: 109.8, p: "holdLook" }]); const e = useExpr2([{ t: 109.8, e: "happy" }]);
  return <Zoom s={s} a={109.8} b={122.3} bg="#7d6f62">
    <Character x={760} y={stand(R)} R={R} L={SUSAN} pose={p.pose} impact={p.impact} expr={e} id="su"
      prop={<g><circle cy={-30} r={22} fill="#3a3c48" stroke={INK} strokeWidth={5} /><rect x={-6} y={-10} width={12} height={60} fill="#3a3c48" /></g>} />
    <Floor />
    <Note s={s} t={112.5} x={760} y={200} w={300} text="Susan" r={-3} fs={64} fill={GOLD} />
    {s >= 115.1 && <Note s={s} t={115.1} x={1350} y={260} w={360} text="California" r={3} fs={58} />}
    {s >= 116.9 && [0, 1, 2].map((i) => <text key={i} x={1000 + i * 90 + Math.sin(s * 3 + i) * 10} y={460 - ((s - 116.9 + i * 0.4) * 60) % 200} fontSize={70} fill={PAPER} stroke={INK} strokeWidth={4} paintOrder="stroke">♪</text>)}
    {s >= 118.0 && <Note s={s} t={118.0} x={1450} y={600} w={440} text="never divorced" r={-2} fs={58} />}
    {s >= 120.4 && <Note s={s} t={120.4} x={1450} y={760} w={360} text="until 2004" r={2} fs={58} fill={GOLD} />}
  </Zoom>; };

const Astrid: React.FC = () => { const s = useT(); const R = 110;
  const pw = usePose2([{ t: 122.2, p: "idle" }, { t: 125.3, p: "shrug" }]); const ew = useExpr2([{ t: 122.2, e: "happy" }]);
  const pa = usePose2([{ t: 122.2, p: "idle" }]); const ea = useExpr2([{ t: 122.2, e: "happy" }]);
  return <Zoom s={s} a={122.2} b={129.2} bg="#a48b70">
    <Character x={780} y={stand(R)} R={R} L={WARREN_OLD} pose={pw.pose} impact={pw.impact} expr={ew} id="aw" />
    <Character x={1140} y={stand(R)} R={R} L={ASTRID} pose={pa.pose} impact={pa.impact} expr={ea} id="aa" />
    <Floor />
    <Note s={s} t={123.5} x={500} y={200} w={400} text="his 76th birthday" r={-3} fs={56} />
    <Note s={s} t={125.7} x={1400} y={200} w={420} text="Astrid Menks" r={3} fs={60} fill={GOLD} />
    <Pop s={s} t={125.3} x={960} y={380}><Heart /></Pop>
  </Zoom>; };

const Constant: React.FC = () => { const s = useT();
  return <Zoom s={s} a={129.1} b={137.8} bg="#9fb0b8">
    <Pop s={s} t={129.7} x={330} y={300}><Heart /></Pop>{s >= 129.7 && <Hand x={330} y={430} size={54} t={129.7} s={s}>joys</Hand>}
    <Pop s={s} t={130.7} x={330} y={580}><Heart c="#8a8f9a" broken /></Pop>{s >= 130.7 && <Hand x={330} y={710} size={54} t={130.7} s={s}>losses</Hand>}
    <Pop s={s} t={132.1} x={330} y={830}><text fontFamily={S.hand} fontWeight={700} fontSize={110} textAnchor="middle" fill={PAPER} stroke={INK} strokeWidth={6} paintOrder="stroke" y={30}>?!</text></Pop>
    <FlatHouse x={1200} y={760} sc={0.9} />
    <Floor c="#7f8f6a" y={860} />
    {s >= 133.9 && <Hand x={1200} y={170} size={84} t={133.9} s={s} color={GOLD}>one constant</Hand>}
    {s >= 135.4 && <Note s={s} t={135.4} x={1200} y={960} w={480} text="Farnam Street" r={-2} fs={56} />}
  </Zoom>; };

const Cheap: React.FC = () => { const s = useT(); const R = 115;
  const p = usePose2([{ t: 137.7, p: "idle" }, { t: 140.4, p: "shrug" }]); const e = useExpr2([{ t: 137.7, e: "neutral" }, { t: 141.9, e: "laugh" }]);
  return <Zoom s={s} a={137.7} b={144.7} bg="#8f7962">
    <Character x={520} y={stand(R)} R={R} L={WARREN_OLD} pose={p.pose} impact={p.impact} expr={e} id="ch" />
    <Floor />
    <Hand x={1300} y={340} size={110} t={139.1} s={s} color={GOLD}>simply cheap?</Hand>
    {s >= 141.9 && <Note s={s} t={141.9} x={1300} y={520} w={460} text="(half joking)" r={2} fs={56} />}
    {s >= 143.5 && <Hand x={1300} y={740} size={74} t={143.5} s={s} color={PAPER}>I think that falls short</Hand>}
  </Zoom>; };

const Difference: React.FC = () => { const s = useT(); const R = 100;
  const pc = usePose2([{ t: 144.6, p: "headGrab" }]); const ec = useExpr2([{ t: 144.6, e: "worried" }]);
  const pb = usePose2([{ t: 144.6, p: "idle" }, { t: 149.0, p: "shrug" }]); const eb = useExpr2([{ t: 144.6, e: "neutral" }, { t: 149.0, e: "happy" }]);
  return <Zoom s={s} a={144.6} b={156.6} bg="#7d8a8f">
    <line x1={960} y1={120} x2={960} y2={1000} stroke="#5d6b6f" strokeWidth={6} />
    <Character x={480} y={stand(R)} R={R} L={PERSON} pose={pc.pose} impact={pc.impact} expr={ec} sweat id="dc" />
    {s >= 147.2 && <Character x={1440} y={stand(R)} R={R} L={WARREN_OLD} pose={pb.pose} impact={pb.impact} expr={eb} id="db" />}
    <Floor c="#5d6b6f" />
    <Note s={s} t={144.8} x={480} y={170} w={380} text="a cheapskate" r={-3} fs={60} />
    {s >= 145.4 && <Hand x={480} y={320} size={60} t={145.4} s={s} color="#e05a4f">suffers when he spends</Hand>}
    <Note s={s} t={147.2} x={1440} y={170} w={320} text="Buffett" r={3} fs={60} fill={GOLD} />
    {s >= 148.7 && <Hand x={1440} y={320} size={60} t={148.7} s={s} color={PAPER}>just wasn't interested</Hand>}
    {s >= 153.8 && <Hand x={960} y={1000} size={70} t={153.8} s={s} color={GOLD}>that difference changes everything</Hand>}
  </Zoom>; };

const Surprising: React.FC = () => { const s = useT();
  return <Zoom s={s} a={156.5} b={160.3} z1={1.1} bg="#1d1f27"><Hand x={960} y={560} size={96} t={157.9} s={s} color={GOLD}>the most surprising decision of all</Hand></Zoom>; };

const GatesFdn: React.FC = () => { const s = useT();
  return <Full src={img("gates_buffett.jpg")} a={160.2} b={169.6} z0={1.0} z1={1.1} fx={0.55} fy={0.35} dim={0.05}
    fixed={<><Note s={s} t={160.6} x={300} y={140} w={300} text="2006" r={-4} fs={80} fill={GOLD} />
      <Note s={s} t={162.5} x={960} y={110} w={700} text="give away the vast majority" r={2} fs={56} />
      <Note s={s} t={166.2} x={960} y={930} w={800} text="Bill & Melinda Gates Foundation" r={-1} fs={56} fill={GOLD} />
      <Note s={s} t={168.1} x={960} y={1030} w={560} text="+ family foundations" r={1} fs={48} /></>} />; };

const Pledge: React.FC = () => { const s = useT(); const n = Math.floor(interpolate(s, [175.8, 178.2], [0, 6], clamp));
  return <Zoom s={s} a={169.5} b={179.1} bg="#8f7962">
    <Pop s={s} t={173.6} x={960} y={520} r={-2}><rect x={-420} y={-380} width={840} height={760} rx={10} fill={PAPER} stroke={INK} strokeWidth={8} />
      <text y={-270} fontFamily={S.bold} fontWeight={900} fontSize={68} textAnchor="middle" fill={INK}>THE GIVING PLEDGE</text>
      {[0, 1, 2, 3].map((i) => <line key={i} x1={-330} x2={330} y1={-180 + i * 55} y2={-180 + i * 55} stroke="#b9ad98" strokeWidth={10} strokeLinecap="round" />)}
      {Array.from({ length: n }, (_, i) => <path key={i} d={`M${-300 + (i % 3) * 220},${110 + Math.floor(i / 3) * 110} q30,-40 60,0 t60,0 t50,-10`} stroke="#2f4f6a" strokeWidth={6} fill="none" strokeLinecap="round" />)}</Pop>
    <Note s={s} t={170.0} x={300} y={150} w={300} text="2010" r={-4} fs={80} fill={GOLD} />
    {s >= 175.8 && <Hand x={960} y={1010} size={64} t={175.8} s={s} color={PAPER}>billionaires promise to give most of it away</Hand>}
  </Zoom>; };

const NinetyNine: React.FC = () => { const s = useT(); const f = interpolate(s, [182.0, 183.4], [0, 0.99], { ...clamp, easing: eout });
  return <Zoom s={s} a={179.0} b={188.1} bg="#1d1f27">
    <g transform="translate(620,540)"><Pie f={f} /></g>
    {s >= 179.8 && <Hand x={1380} y={300} size={64} t={179.8} s={s} color="#d8cdb8">his own pledge went further</Hand>}
    {s >= 182.6 && <Hand x={1380} y={560} size={200} t={182.6} s={s} color={GREEN}>99%+</Hand>}
    {s >= 184.6 && <Hand x={1380} y={720} size={72} t={184.6} s={s} color={PAPER}>to philanthropy</Hand>}
  </Zoom>; };

const GiveAway: React.FC = () => { const s = useT(); const R = 105; const fly = pr(s, 193.4, 1.6, eio);
  const p = usePose2([{ t: 188.0, p: "holdLook" }, { t: 193.4, p: "shrug" }]); const e = useExpr2([{ t: 188.0, e: "focused" }, { t: 193.4, e: "happy" }]);
  const stack = Math.floor(interpolate(s, [189.3, 192.3], [1, 14], clamp));
  return <Zoom s={s} a={188.0} b={195.7} bg="#8f7962">
    <Character x={420} y={stand(R)} R={R} L={WARREN_OLD} pose={p.pose} impact={p.impact} expr={e} id="ga" />
    <Floor />
    {Array.from({ length: stack }, (_, i) => { const tx = 900, ty = 860 - i * 34; const fx = 1250 + (i % 5) * 140, fy = 300 + Math.floor(i / 5) * 160;
      return <g key={i} transform={`translate(${interpolate(fly, [0, 1], [tx, fx])},${interpolate(fly, [0, 1], [ty, fy]) - Math.sin(fly * Math.PI) * 120})`}><Coin r={36} /></g>; })}
    {fly > 0.9 && [0, 1, 2].map((i) => <Pop key={i} s={s} t={194.6 + i * 0.1} x={1320 + i * 200} y={830}><Heart /></Pop>)}
    {s >= 190.6 && s < 193.3 && <Hand x={960} y={180} size={64} t={190.6} s={s} color={PAPER}>one of the largest fortunes in history...</Hand>}
    {s >= 193.6 && <Hand x={960} y={180} size={76} t={193.6} s={s} color={GOLD}>...given almost all away</Hand>}
  </Zoom>; };

const MoneyWas: React.FC = () => { const s = useT();
  return <Zoom s={s} a={195.6} b={203.8} bg="#1d1f27">
    <Hand x={960} y={180} size={64} t={195.8} s={s} color="#d8cdb8">for Buffett, money was never...</Hand>
    <Struck s={s} t={197.3} x={960} y={360} text="about showing off" fs={80} strike={197.9} />
    {s >= 198.9 && <Hand x={960} y={540} size={80} t={198.9} s={s} color={PAPER}>a game he loved</Hand>}
    {s >= 200.4 && <Hand x={960} y={680} size={80} t={200.4} s={s} color={PAPER}>a tool</Hand>}
    {s >= 202.3 && <Hand x={960} y={850} size={96} t={202.3} s={s} color={GOLD}>something to give back</Hand>}
  </Zoom>; };

const MungerDies: React.FC = () => { const s = useT();
  return <Full src={img("bm_young.jpg")} a={203.7} b={212.6} z0={1.0} z1={1.12} fx={0.72} fy={0.35} dim={0.2}
    fixed={<><Note s={s} t={205.5} x={360} y={140} w={520} text="November 28, 2023" r={-3} fs={58} />
      <Note s={s} t={207.7} x={1450} y={900} w={560} text="Charlie Munger · 99" r={2} fs={62} fill={GOLD} /></>} />; };

const MungerStatement: React.FC = () => { const s = useT(); const z = interpolate(s, [212.5, 222.2], [1.7, 1.95], clamp);
  return <AbsoluteFill style={{ background: "#2a2b33" }}>
    <PaperDoc s={s} src={img("munger_statement.png")} w={956} h={842} fx={478} fy={interpolate(s, [212.5, 214.6], [200, 376], { ...clamp, easing: eio })} z={z}
      hls={[[215.1, 572, 823, 355, 373], [217.4, 86, 824, 378, 396]]} />
    {ES() && s >= 215.1 && <Svg><rect x={160} y={830} width={1600} height={200} rx={20} fill="rgba(29,31,39,0.88)" />
      <Hand x={960} y={910} size={46} t={215.1} s={s} color={PAPER}>"Berkshire Hathaway no habría podido llegar a donde está</Hand>
      <Hand x={960} y={980} size={46} t={215.1} s={s} color={PAPER}>sin la inspiración, la sabiduría y la participación de Charlie."</Hand></Svg>}
  </AbsoluteFill>; };

const Alone: React.FC = () => { const s = useT(); const R = 110; const fade = pr(s, 224.6, 1.2);
  const p = usePose2([{ t: 222.1, p: "idle" }, { t: 224.6, p: "slump" }]); const e = useExpr2([{ t: 222.1, e: "neutral" }, { t: 224.6, e: "sad" }]);
  const pm = usePose2([{ t: 222.1, p: "idle" }]); const em = useExpr2([{ t: 222.1, e: "happy" }]);
  return <Zoom s={s} a={222.1} b={231.8} bg="#5a5f6a">
    <Character x={720} y={stand(R)} R={R} L={WARREN_OLD} pose={p.pose} impact={p.impact} expr={e} id="al" />
    <g opacity={1 - fade}><Character x={1200} y={stand(R)} R={R} L={MUNGER} pose={pm.pose} impact={pm.impact} expr={em} id="am" /></g>
    <Floor c="#3f434c" />
    <Note s={s} t={222.8} x={960} y={150} w={480} text="almost 60 years" r={-2} fs={60} fill={GOLD} />
    <Note s={s} t={227.4} x={1450} y={330} w={440} text="every decision" r={3} fs={52} />
    <Note s={s} t={229.1} x={1450} y={460} w={440} text="every success" r={-2} fs={52} />
    <Note s={s} t={230.5} x={1450} y={590} w={440} text="every mistake" r={2} fs={52} />
  </Zoom>; };

const KeptGoing: React.FC = () => { const s = useT(); const R = 95; const x = interpolate(s, [232.6, 236.0], [300, 860], { ...clamp, easing: eio });
  const p = usePose2([{ t: 231.7, p: "idle" }]); const e = useExpr2([{ t: 231.7, e: "neutral" }, { t: 234.3, e: "happy" }]);
  return <Zoom s={s} a={231.7} b={237.0} bg="#3a3550">
    <circle cx={1500} cy={220} r={70} fill="#e8dcc0" opacity={0.85} />
    <FlatHouse x={1280} y={760} sc={0.85} />
    <rect x={1045} y={610} width={95} height={80} fill={GOLD} opacity={0.6} />
    <Character x={x} y={stand(R, 860)} R={R} L={WARREN_OLD} pose={p.pose} impact={p.impact} expr={e} id="kg" />
    <Floor c="#2a2b3a" y={860} />
    {s >= 234.3 && <Hand x={700} y={260} size={74} t={234.3} s={s} color={GOLD}>coming home, as always</Hand>}
  </Zoom>; };

const Abel: React.FC = () => { const s = useT();
  return <Full src={img("abel.png")} a={236.9} b={242.9} z0={1.0} z1={1.08} fx={0.55} fy={0.35} dim={0.05}
    fixed={<><Note s={s} t={237.2} x={360} y={140} w={520} text="January 1, 2026" r={-3} fs={58} />
      <Note s={s} t={239.2} x={1450} y={930} w={620} text="Greg Abel · new CEO" r={2} fs={62} fill={GOLD} /></>} />; };

const Passing: React.FC = () => { const s = useT(); const z = interpolate(s, [242.8, 250.6], [1.9, 2.15], clamp);
  return <AbsoluteFill style={{ background: "#2a2b33" }}>
    <PaperDoc s={s} src={img("statement.png")} w={907} h={976} fx={455} fy={interpolate(s, [242.8, 245.2], [108, 244], { ...clamp, easing: eio })} z={z} hls={[[247.0, 245, 577, 231, 258]]} />
    {ES() && s >= 247.0 && <Svg><rect x={360} y={860} width={1200} height={140} rx={20} fill="rgba(29,31,39,0.88)" />
      <Hand x={960} y={950} size={54} t={247.0} s={s} color={GOLD}>"falleció en paz hoy, a los 96 años"</Hand></Svg>}
  </AbsoluteFill>; };

const Greatest: React.FC = () => { const s = useT();
  return <Full src={img("buffett.jpg")} a={250.5} b={255.9} z0={1.02} z1={1.1} fx={0.52} fy={0.4}
    fixed={<><defs><linearGradient id="gb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.7} /></linearGradient></defs>
      <rect y={760} width={1920} height={320} fill="url(#gb)" />
      {s >= 252.3 && <Hand x={960} y={950} size={76} t={252.3} s={s} color={GOLD}>"the greatest investor of all time"</Hand>}
      {s >= 253.3 && <text x={960} y={1030} fontFamily={S.hand} fontSize={40} textAnchor="middle" fill="#d8cdb8" stroke={INK} strokeWidth={4} paintOrder="stroke">— Greg Abel</text>}</>} />; };

const OmahaCity: React.FC = () => { const s = useT();
  return <Zoom s={s} a={255.8} b={262.5} z1={1.06} bg="#2a2b3a">
    <circle cx={1550} cy={220} r={70} fill="#e8dcc0" opacity={0.85} />
    <Skyline />
    <Floor c="#1d1f27" y={900} />
    <Note s={s} t={256.1} x={960} y={150} w={360} text="Omaha" r={-2} fs={72} fill={GOLD} />
    {s >= 259.4 && <Hand x={960} y={1000} size={64} t={259.4} s={s} color={PAPER}>"the loss is felt across the entire city"</Hand>}
  </Zoom>; };

const BackQ: React.FC = () => { const s = useT();
  return <Full src={img("house_a.jpg")} a={262.4} b={269.3} z0={1.0} z1={1.08} fx={0.5} fy={0.5} dim={0.35}
    fixed={<>{s >= 264.8 && <Hand x={960} y={460} size={84} t={264.8} s={s} color={PAPER}>why the same house</Hand>}
      {s >= 267.7 && <Hand x={960} y={600} size={110} t={267.7} s={s} color={GOLD}>since 1958?</Hand>}</>} />; };

const Q1: [string, number][][] = [[["“That's", 276.6], ["just", 276.8], ["me.", 277.0], ["I", 277.7], ["don't", 277.8], ["equate", 277.9], ["what", 278.3], ["I", 278.5], ["spend", 278.6]],
  [["with", 279.1], ["how", 279.2], ["much", 279.4], ["I'm", 279.6], ["going", 279.7], ["to", 279.9], ["enjoy", 280.0], ["something.”", 280.4]]];
const BbcQuote: React.FC = () => { const s = useT();
  return <Full src={img("bbc.jpg")} a={269.2} b={281.0} z0={1.0} z1={1.2} fx={0.3} fy={0.4}
    fixed={<><Note s={s} t={269.6} x={1640} y={120} w={340} text="BBC · 2009" r={3} fs={58} />
      {s < 276.4 && s >= 272.8 && <Hand x={960} y={960} size={70} t={272.8} s={s} color={GOLD}>the key to everything:</Hand>}
      {s >= 276.4 && <Quote s={s} lines={ES() ? split(ESQ.q1 as [string, number][], 3) : Q1} who="— Warren Buffett" y0={900} />}</>} />; };

const Q2: [string, number][][] = [[["“I'm", 286.2], ["warm", 286.4], ["in", 286.6], ["the", 286.6], ["winter,", 286.7], ["I'm", 287.3], ["cool", 287.4], ["in", 287.8], ["the", 287.9], ["summer…", 287.9]],
  [["I", 288.8], ["can't", 288.8], ["imagine", 289.1], ["a", 289.6], ["better", 289.6], ["house.”", 289.9]]];
const CnbcQuote: React.FC = () => { const s = useT();
  return <Full src={img("cnbc.jpg")} a={280.8} b={290.8} z0={1.0} z1={1.1} fx={0.55} fy={0.4}
    fixed={<>{s >= 285.9 && <Quote s={s} lines={ES() ? split(ESQ.q2 as [string, number][], 7) : Q2} who="— Warren Buffett, CNBC" y0={900} />}</>} />; };

const Deeper: React.FC = () => { const s = useT(); const R = 100;
  const p = usePose2([{ t: 290.7, p: "idle" }, { t: 296.0, p: "slump" }]); const e = useExpr2([{ t: 290.7, e: "neutral" }, { t: 296.0, e: "sad" }]);
  return <Zoom s={s} a={290.7} b={298.0} bg="#2a2b33">
    <Character x={560} y={stand(R)} R={R} L={WARREN_KID} pose={p.pose} impact={p.impact} expr={e} id="dp" />
    <Floor c="#1d1f27" />
    <Pop s={s} t={291.6} x={1300} y={480} sc={1.3}><Puzzle /></Pop>
    {s >= 291.1 && <Hand x={960} y={160} size={70} t={291.1} s={s} color={PAPER}>the real reason goes deeper</Hand>}
    {s >= 294.8 && <Hand x={1300} y={800} size={60} t={294.8} s={s} color={GOLD}>the boy who sold too soon</Hand>}
  </Zoom>; };

const KeepsWorking: React.FC = () => { const s = useT(); const g = pr(s, 305.6, 2.6, eio); const n = Math.floor(1 + g * 13);
  return <Zoom s={s} a={297.9} b={308.4} bg="#8f7962">
    <Hand x={960} y={160} size={64} t={300.5} s={s} color="#d8cdb8">an idea most of us struggle to accept</Hand>
    <Pop s={s} t={303.1} x={520} y={560}><Coin r={90} /></Pop>
    {s >= 304.3 && <Struck s={s} t={304.3} x={520} y={780} text="disappears" fs={64} strike={304.6} />}
    {s >= 305.6 && Array.from({ length: n }, (_, i) => <g key={i} transform={`translate(${1200 + (i % 4) * 110},${820 - Math.floor(i / 4) * 100}) scale(${pop(s, 305.6 + i * 0.18)})`}><Coin r={46} /></g>)}
    {s >= 305.7 && <Hand x={1280} y={300} size={64} t={305.7} s={s} color={GOLD}>keeps working, keeps growing</Hand>}
    <Floor y={900} />
  </Zoom>; };

const AfterFifty: React.FC = () => { const s = useT(); const g = pr(s, 308.6, 2.4, eio);
  const X = (age: number) => 200 + (age - 10) / 86 * 1400, Y = (v: number) => 860 - v * 600;
  const pts = Array.from({ length: 41 }, (_, i) => { const age = 10 + (i / 40) * 86; return [age, Math.pow((age - 10) / 86, 3.2)]; }).filter(([a]) => a <= 10 + g * 86).map(([a, v]) => `${X(a)},${Y(v)}`);
  return <Zoom s={s} a={308.3} b={318.4} bg="#1d1f27">
    <line x1={200} y1={860} x2={1620} y2={860} stroke={PAPER} strokeWidth={5} /><line x1={200} y1={860} x2={200} y2={220} stroke={PAPER} strokeWidth={5} />
    <text x={1620} y={920} fontFamily={S.hand} fontWeight={700} fontSize={44} textAnchor="end" fill="#d8cdb8">age</text>
    {s >= 311.4 && <g><rect x={X(50)} y={220} width={X(96) - X(50)} height={640} fill={GOLD} opacity={0.12 * pr(s, 311.4, 0.6)} /><line x1={X(50)} y1={220} x2={X(50)} y2={860} stroke={GOLD} strokeWidth={6} strokeDasharray="20 14" />
      <text x={X(50)} y={920} fontFamily={S.hand} fontWeight={700} fontSize={50} textAnchor="middle" fill={GOLD}>50</text></g>}
    <polyline points={pts.join(" ")} fill="none" stroke={GREEN} strokeWidth={12} strokeLinejoin="round" strokeLinecap="round" />
    {s >= 309.3 && <Hand x={960} y={170} size={60} t={309.3} s={s} color={PAPER}>most of his fortune came after 50</Hand>}
    {s >= 315.9 && <g><Pop s={s} t={315.9} x={620} y={560}><g transform="scale(0.7)"><Hourglass c={GOLD} /></g></Pop><Hand x={620} y={720} size={70} t={315.9} s={s} color={GOLD}>patience</Hand></g>}
  </Zoom>; };

const EveryDollar: React.FC = () => { const s = useT(); const k = Math.floor(interpolate(s, [321.4, 323.6], [0, 4], clamp));
  return <Zoom s={s} a={318.3} b={323.9} bg="#8f7962">
    <g transform="translate(480,520) scale(1.1)"><Mansion /></g>
    {s >= 320.1 && <line x1={260} y1={340} x2={700} y2={680} stroke={RED} strokeWidth={16} strokeLinecap="round" strokeDasharray={560} strokeDashoffset={560 * (1 - pr(s, 320.1, 0.3))} />}
    {Array.from({ length: Math.pow(2, k) }, (_, i) => <g key={i} transform={`translate(${1150 + (i % 4) * 170},${340 + Math.floor(i / 4) * 120}) rotate(${(i * 13) % 12 - 6}) scale(${pop(s, 321.4 + Math.floor(Math.log2(i + 1)) * 0.55)})`}><Bill w={150} label="$" /></g>)}
    {s >= 321.5 && <Hand x={1320} y={900} size={60} t={321.5} s={s} color={GOLD}>kept multiplying for decades</Hand>}
  </Zoom>; };

const Enough: React.FC = () => { const s = useT(); const R = 105;
  const p = usePose2([{ t: 323.8, p: "idle" }, { t: 327.7, p: "shrug" }]); const e = useExpr2([{ t: 323.8, e: "neutral" }, { t: 327.7, e: "happy" }]);
  const items: [number, string, number, number][] = [[329.8, "a family that grew up there", 1300, 230], [331.4, "a job he loved", 1450, 400], [332.6, "a friend to share it with", 1300, 570], [334.1, "a city he belonged to", 1450, 740]];
  return <Zoom s={s} a={323.8} b={336.0} bg="#9fb0b8">
    <FlatHouse x={520} y={760} sc={0.6} />
    <Character x={330} y={stand(R, 860)} R={R} L={WARREN_OLD} pose={p.pose} impact={p.impact} expr={e} id="en" />
    <Floor c="#7f8f6a" y={860} />
    {s >= 324.6 && <Hand x={560} y={200} size={60} t={324.6} s={s} color={PAPER}>no bigger house needed</Hand>}
    {items.map(([t, txt, x, y], i) => <Note key={i} s={s} t={t} x={x} y={y} w={txt.length * 25 + 60} text={txt} r={i % 2 ? 2 : -2} fs={50} fill={i === 2 ? GOLD : PAPER} />)}
  </Zoom>; };

const Wealth: React.FC = () => { const s = useT();
  return <Zoom s={s} a={335.8} b={341.0} z1={1.1} bg="#1d1f27">
    <Struck s={s} t={336.6} x={960} y={420} text="wealth = what you can show" fs={76} strike={337.4} />
    {s >= 338.5 && <Hand x={960} y={640} size={100} t={338.5} s={s} color={GOLD}>wealth = everything he didn't need</Hand>}
  </Zoom>; };

const YoungFamily: React.FC = () => { const s = useT(); const R = 95;
  const p = usePose2([{ t: 340.8, p: "idle" }, { t: 347.1, p: "point" }]); const e = useExpr2([{ t: 340.8, e: "happy" }]);
  const ps = usePose2([{ t: 340.8, p: "idle" }]); const es = useExpr2([{ t: 340.8, e: "happy" }]);
  return <Zoom s={s} a={340.8} b={349.3} bg="#a48b70">
    <FlatHouse x={1400} y={760} sc={0.85} />
    <Character x={330} y={stand(R, 860)} R={R} L={WARREN_YOUNG} pose={p.pose} impact={p.impact} expr={e} id="yf" />
    <Character x={560} y={stand(R, 860)} R={R} L={{ ...SUSAN, hairColor: "#c9a35a" }} pose={ps.pose} impact={ps.impact} expr={es} id="ys" />
    {s >= 345.9 && KIDS.map((L, i) => <Character key={i} x={760 + i * 120} y={stand(55, 860)} R={55} L={L} pose={ps.pose} impact={ps.impact} expr={es} id={`yk${i}`} />)}
    <Floor y={860} />
    {s >= 344.9 && <Hand x={620} y={160} size={60} t={344.9} s={s} color={PAPER}>a young man, a growing family</Hand>}
    {s >= 347.8 && <Hand x={1400} y={280} size={66} t={347.8} s={s} color={GOLD}>a house that fit his life</Hand>}
  </Zoom>; };

const Consistency: React.FC = () => { const s = useT(); const R = 105;
  const p = usePose2([{ t: 349.2, p: "idle" }, { t: 357.2, p: "shrug" }]); const e = useExpr2([{ t: 349.2, e: "neutral" }, { t: 357.2, e: "happy" }]);
  return <Zoom s={s} a={349.2} b={358.9} bg="#9fb0b8">
    <FlatHouse x={1400} y={760} sc={0.85} />
    <Character x={500} y={stand(R, 860)} R={R} L={WARREN_OLD} pose={p.pose} impact={p.impact} expr={e} id="cs" />
    <Floor c="#7f8f6a" y={860} />
    {s >= 350.0 && s < 357.4 && <Note s={s} t={350.0} x={500} y={200} w={320} text="billionaire" r={-3} fs={60} fill={GOLD} />}
    {s >= 351.6 && s < 354.6 && <Hand x={1100} y={200} size={60} t={351.6} s={s} color={PAPER}>no reason to change what worked</Hand>}
    <Struck s={s} t={355.1} x={780} y={480} text="a pose" fs={70} strike={355.5} />
    <Struck s={s} t={355.9} x={780} y={590} text="an image strategy" fs={70} strike={356.4} />
    {s >= 357.4 && <Hand x={960} y={210} size={130} t={357.4} s={s} color={GOLD}>CONSISTENCY</Hand>}
  </Zoom>; };

const More: React.FC = () => { const s = useT(); const R = 100;
  const p = usePose2([{ t: 358.8, p: "idle" }, { t: 363.0, p: "holdLook" }]); const e = useExpr2([{ t: 358.8, e: "neutral" }, { t: 365.6, e: "worried" }]);
  return <Zoom s={s} a={358.8} b={369.3} bg="#7d8a8f">
    <Character x={360} y={stand(R)} R={R} L={PERSON} pose={p.pose} impact={p.impact} expr={e} id="mo" />
    <Floor c="#5d6b6f" />
    {s >= 359.8 && <Hand x={1100} y={170} size={64} t={359.8} s={s} color={GOLD}>the lesson he leaves us</Hand>}
    {s >= 363.0 && <Hand x={1100} y={300} size={70} t={363.0} s={s} color={PAPER}>prove that you have MORE</Hand>}
    <Pop s={s} t={365.6} x={800} y={620}><g transform="scale(0.8)"><Car c="#b5332b" /></g></Pop>
    <Pop s={s} t={366.6} x={1200} y={600}><g transform="scale(0.7)"><Mansion /></g></Pop>
    <Pop s={s} t={367.7} x={1560} y={600}><Phone /></Pop>
  </Zoom>; };

const Trap: React.FC = () => { const s = useT(); const R = 100; const run = Math.sin(s * 10);
  const p = usePose2([{ t: 369.2, p: "point" }, { t: 372.6, p: "headGrab" }]); const e = useExpr2([{ t: 369.2, e: "happy" }, { t: 372.6, e: "worried" }]);
  return <Zoom s={s} a={369.2} b={376.1} bg="#5a4a44">
    <rect x={560} y={820} width={800} height={50} rx={25} fill="#3a3c48" stroke={INK} strokeWidth={8} />
    {Array.from({ length: 8 }, (_, i) => <line key={i} x1={600 + ((i * 100 + s * 300) % 760)} y1={830} x2={600 + ((i * 100 + s * 300) % 760)} y2={860} stroke="#6a6e74" strokeWidth={6} />)}
    <Character x={960} y={stand(R, 830) + Math.abs(run) * -10} R={R} L={PERSON} pose={p.pose} impact={p.impact} expr={e} sweat={s > 372.6} id="tr" />
    <Floor c="#3a302c" y={870} />
    {s >= 371.1 && s < 372.6 && <Hand x={960} y={200} size={70} t={371.1} s={s} color={PAPER}>the things we buy to feel free...</Hand>}
    {s >= 372.6 && <Hand x={960} y={200} size={76} t={372.6} s={s} color="#e05a4f">...keep us working to pay for them</Hand>}
  </Zoom>; };

const WhyWe: React.FC = () => { const s = useT();
  return <Zoom s={s} a={376.0} b={381.7} z1={1.1} bg="#1d1f27">
    <Struck s={s} t={377.2} x={960} y={420} text="why did Buffett never move?" fs={74} strike={378.8} />
    {s >= 379.5 && <Hand x={960} y={640} size={100} t={379.5} s={s} color={GOLD}>why do WE feel we need to?</Hand>}
  </Zoom>; };

const Comments: React.FC = () => { const s = useT();
  return <Zoom s={s} a={381.6} b={388.5} bg="#8f7962">
    <Hand x={960} y={160} size={70} t={381.9} s={s} color={PAPER}>tell me in the comments</Hand>
    {s >= 383.8 && <Hand x={960} y={270} size={56} t={383.8} s={s} color="#e9d9bf">if you had billions of dollars...</Hand>}
    <Pop s={s} t={385.5} x={540} y={640}><rect x={-330} y={-250} width={660} height={480} rx={24} fill={PAPER} stroke={INK} strokeWidth={9} />
      <g transform="translate(0,-40) scale(0.9)"><MiniHouse c="#d9cbb0" r="#8a4b3c" /></g><text y={170} fontFamily={S.hand} fontWeight={700} fontSize={60} textAnchor="middle" fill={INK}>STAY home</text></Pop>
    {s >= 386.8 && <Hand x={960} y={660} size={80} t={386.8} s={s} color={PAPER}>or</Hand>}
    <Pop s={s} t={387.0} x={1380} y={640}><rect x={-330} y={-250} width={660} height={480} rx={24} fill={PAPER} stroke={INK} strokeWidth={9} />
      <g transform="translate(0,-30) scale(0.9)"><Mansion /></g><text y={170} fontFamily={S.hand} fontWeight={700} fontSize={60} textAnchor="middle" fill={INK}>a MANSION</text></Pop>
  </Zoom>; };

const Outro: React.FC = () => { const s = useT();
  return <Full src={img("buffett.jpg")} a={388.4} b={P4_DUR} z0={1.02} z1={1.1} fx={0.52} fy={0.4} dim={0.25}
    fixed={<><Hand x={420} y={300} size={90} t={388.7} s={s} color={PAPER}>Warren Buffett</Hand>
      <Hand x={420} y={410} size={70} t={389.2} s={s} color={GOLD}>1930 – 2026</Hand>
      {s >= 390.1 && <g transform={`translate(420,620) scale(${pop(s, 390.1)})`}><rect x={-230} y={-60} width={460} height={120} rx={20} fill="#c4302b" stroke={INK} strokeWidth={8} />
        <text y={20} fontFamily={S.bold} fontWeight={900} fontSize={56} textAnchor="middle" fill="#fff">SUBSCRIBE</text></g>}</>} />; };

const XF = 0.25;
const SHOTS: [number, number, React.FC][] = [[0, 3.7, Boy], [3.7, 14.8, Cherry], [14.8, 20.9, Never], [20.9, 26.1, Owner], [26.1, 31.3, Grow], [31.3, 38.0, ForbesCover],
  [38.0, 42.6, Gates], [42.6, 48.3, HowLive], [48.3, 51.4, Imagined], [51.4, 56.1, ButNo], [56.1, 60.0, DriveThru], [60.0, 66.2, Hbo], [66.2, 77.5, Breakfast],
  [77.5, 85.1, Menu], [85.1, 92.1, Fair], [92.1, 104.0, Laguna], [104.0, 109.8, HomeOmaha], [109.8, 122.2, Susan], [122.2, 129.1, Astrid], [129.1, 137.7, Constant],
  [137.7, 144.6, Cheap], [144.6, 156.5, Difference], [156.5, 160.2, Surprising], [160.2, 169.5, GatesFdn], [169.5, 179.0, Pledge], [179.0, 188.0, NinetyNine],
  [188.0, 195.6, GiveAway], [195.6, 203.7, MoneyWas], [203.7, 212.5, MungerDies], [212.5, 222.1, MungerStatement], [222.1, 231.7, Alone], [231.7, 236.9, KeptGoing],
  [236.9, 242.8, Abel], [242.8, 250.5, Passing], [250.5, 255.8, Greatest], [255.8, 262.4, OmahaCity], [262.4, 269.2, BackQ], [269.2, 280.8, BbcQuote], [280.8, 290.7, CnbcQuote],
  [290.7, 297.9, Deeper], [297.9, 308.3, KeepsWorking], [308.3, 318.3, AfterFifty], [318.3, 323.8, EveryDollar], [323.8, 335.8, Enough], [335.8, 340.8, Wealth],
  [340.8, 349.2, YoungFamily], [349.2, 358.8, Consistency], [358.8, 369.2, More], [369.2, 376.0, Trap], [376.0, 381.6, WhyWe], [381.6, 388.4, Comments], [388.4, P4_DUR, Outro]];
const SFX_GAIN = 0.3;
// key moments only: Munger's statement, "the money you don't spend" coin
export const SFX_P4: [number, string, number][] = [[212.6, "paper_flip", 0.7], [303.1, "coin_drop", 0.7]];

export const BuffettP4: React.FC = () => { const s = useT(); (globalThis as any).__RIG = "flat";
  return <AbsoluteFill style={{ background: "#000" }}>
    {SHOTS.map(([a, b, C], i) => s >= a && s < b + XF ? <AbsoluteFill key={i} style={{ opacity: i === 0 ? 1 : interpolate(s, [a, a + XF], [0, 1], clamp) }}><C /></AbsoluteFill> : null)}
    <Finish />
    <AbsoluteFill style={{ background: "#000", opacity: Math.max(interpolate(s, [0, 0.3], [1, 0], clamp), interpolate(s, [395.6, P4_DUR], [0, 1], clamp)) }} />
    {!(globalThis as any).__ES && <Audio src={img("vo.wav")} />}
    {!(globalThis as any).__ES && SFX_P4.map(([t, n, v], i) => <Sequence key={i} from={Math.round(t * FPS)}><Audio src={staticFile(`sfx_foley/${n}.wav`)} volume={v * SFX_GAIN} /></Sequence>)}
  </AbsoluteFill>; };
