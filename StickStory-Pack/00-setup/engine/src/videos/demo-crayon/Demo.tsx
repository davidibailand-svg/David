// 20-second format test: "explained like you're 5" chaptered explainer in the flat character style.
// Muted flat palette, thick uniform ink, handwritten titles, 2-4 s shots, push-ins on punchlines.
import React from "react";
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { clamp, eout, S } from "../../styles/stickstory/core";
import { Character, usePose2, useExpr2, type Look2 } from "../../styles/stickstory/rig2";

export const DEMO_DUR = 20.4;
const INK = "#17151a";
const FPS = 30;
const useT = () => useCurrentFrame() / FPS;
const pr = (s: number, t: number, d = 0.35) => interpolate(s, [t, t + d], [0, 1], { ...clamp, easing: eout });
const pop = (s: number, t: number) => interpolate(s, [t, t + 0.1, t + 0.22], [0, 1.15, 1], clamp);

const DANNY: Look2 = { hair: "swoop", hairColor: "#2b2421", hairLight: "#4a3d36", hoodie: ["#5c8a74", "#46705d", "#74a28c"] };
const GOV: Look2 = { hair: "bald", hairColor: "#3a302a", hairLight: "#5a4a40", hoodie: ["#34405a", "#262f44", "#48567a"], outfit: "suit", tie: "#a8322d", mustache: true };

const Hand: React.FC<{ x: number; y: number; size: number; color?: string; t: number; s: number; children: React.ReactNode; rot?: number; anchor?: "middle" | "start" }> = ({ x, y, size, color = "#f4efe6", t, s, children, rot = 0, anchor = "middle" }) =>
  <text x={x} y={y} fontFamily={S.hand} fontWeight={700} fontSize={size} fill={color} textAnchor={anchor} stroke={INK} strokeWidth={size * 0.09} paintOrder="stroke"
    transform={`rotate(${rot} ${x} ${y}) translate(${x} ${y}) scale(${pop(s, t)}) translate(${-x} ${-y})`}>{children}</text>;

const Bill: React.FC<{ x: number; y: number; w?: number; r?: number; grey?: number }> = ({ x, y, w = 150, r = 0, grey = 0 }) => { const h = w * 0.46;
  const c = grey ? `rgb(${interpolate(grey, [0, 1], [110, 150])},${interpolate(grey, [0, 1], [170, 150])},${interpolate(grey, [0, 1], [110, 150])})` : "#6eaa6e";
  return <g transform={`translate(${x},${y}) rotate(${r})`}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={w * 0.04} fill={c} stroke={INK} strokeWidth={w * 0.035} />
    <ellipse rx={w * 0.16} ry={h * 0.32} fill="none" stroke={INK} strokeWidth={w * 0.025} /><text y={h * 0.13} fontFamily={S.bold} fontWeight={900} fontSize={h * 0.4} textAnchor="middle" fill={INK}>$</text></g>; };

const Bread: React.FC<{ x: number; y: number; w?: number }> = ({ x, y, w = 220 }) =>
  <g transform={`translate(${x},${y})`}><path d={`M${-w / 2},${w * 0.12} Q${-w / 2},${-w * 0.3} 0,${-w * 0.3} Q${w / 2},${-w * 0.3} ${w / 2},${w * 0.12} Z`} fill="#c98b4a" stroke={INK} strokeWidth={w * 0.03} strokeLinejoin="round" />
    {[-0.22, 0, 0.22].map((u) => <path key={u} d={`M${u * w - w * 0.06},${-w * 0.2} q${w * 0.06},${w * 0.1} ${w * 0.12},${w * 0.04}`} stroke={INK} strokeWidth={w * 0.02} fill="none" strokeLinecap="round" />)}</g>;

const PriceTag: React.FC<{ x: number; y: number; label: string; color: string; s: number; t: number; rot?: number }> = ({ x, y, label, color, s, t, rot = -6 }) =>
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${pop(s, t)})`}><path d="M-110,-55 L80,-55 L130,0 L80,55 L-110,55 Z" fill="#f4efe6" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <circle cx={85} cy={0} r={9} fill={INK} /><text x={-15} y={24} fontFamily={S.bold} fontWeight={900} fontSize={70} textAnchor="middle" fill={color}>{label}</text></g>;

/** gentle push-in for the whole shot + a punch on beats */
const Push: React.FC<{ a: number; b: number; from?: number; to?: number; ox?: number; oy?: number; children: React.ReactNode }> = ({ a, b, from = 1, to = 1.08, ox = 960, oy = 540, children }) => { const s = useT();
  const z = interpolate(s, [a, b], [from, to], clamp); return <g transform={`translate(${ox},${oy}) scale(${z}) translate(${-ox},${-oy})`}>{children}</g>; };

// ---------- shots ----------
const Bakery: React.FC = () => { const s = useT();
  const p = usePose2([{ t: 0, p: "idle" }, { t: 1.62, p: "recoil", stiff: 260 }, { t: 2.3, p: "headGrab" }]); const e = useExpr2([{ t: 0, e: "neutral" }, { t: 1.62, e: "shock" }]);
  return <Push a={0} b={2.7} to={1.1} ox={1250} oy={560}>
    <rect width={1920} height={1080} fill="#a48b70" /><rect y={760} width={1920} height={320} fill="#6c5847" />
    {[0, 1, 2, 3].map((i) => <rect key={i} x={150 + i * 460} y={90} width={300} height={200} rx={8} fill="#8c765e" stroke={INK} strokeWidth={6} />)}
    <Hand x={960} y={210} size={120} t={-1} s={s} color="#e9d9bf">PANADERÍA</Hand>
    <rect x={820} y={600} width={1100} height={480} fill="#5b4636" stroke={INK} strokeWidth={8} /><rect x={800} y={575} width={1140} height={40} fill="#7a604a" stroke={INK} strokeWidth={8} />
    <Bread x={1250} y={540} w={300} />
    {s < 1.62 ? <PriceTag x={1560} y={470} label="$10" color={INK} s={s} t={0.3} /> : <PriceTag x={1560} y={470} label="$20" color="#b5332b" s={s} t={1.62} rot={8} />}
    <Character x={420} y={880} R={130} L={DANNY} pose={p.pose} impact={p.impact} expr={e} id="dk" />
    {s > 1.62 && <Hand x={1560} y={360} size={64} t={1.9} s={s} color="#f4efe6" rot={-4}>¿¡x2!?</Hand>}
  </Push>; };

const Tomorrow: React.FC = () => { const s = useT(); const flip = pr(s, 2.75, 0.25);
  return <Push a={2.65} b={4.0} from={1.05} to={1.16}>
    <rect width={1920} height={1080} fill="#8f7962" />
    <g transform="translate(560,500)"><rect x={-230} y={-260} width={460} height={520} rx={18} fill="#f4efe6" stroke={INK} strokeWidth={9} /><rect x={-230} y={-260} width={460} height={120} rx={18} fill="#b5332b" stroke={INK} strokeWidth={9} />
      <text y={-176} fontFamily={S.bold} fontWeight={900} fontSize={60} textAnchor="middle" fill="#f4efe6">MAÑANA</text>
      <g transform={`scale(1,${flip < 0.5 ? 1 - flip * 2 : (flip - 0.5) * 2})`}><text y={130} fontFamily={S.bold} fontWeight={900} fontSize={250} textAnchor="middle" fill={INK}>{flip < 0.5 ? "1" : "2"}</text></g></g>
    <Bread x={1340} y={560} w={300} />
    <PriceTag x={1340} y={330} label="$40" color="#b5332b" s={s} t={3.27} rot={-8} />
    <Hand x={1340} y={820} size={70} t={3.6} s={s} color="#f4efe6">otra vez...</Hand>
  </Push>; };

const Title: React.FC = () => { const s = useT(); const ch = s >= 4.99;
  return <g><rect width={1920} height={1080} fill="#1d1f27" />
    {!ch && <Hand x={960} y={580} size={130} t={4.09} s={s}>¿Qué demonios pasó?</Hand>}
    {ch && <><Hand x={960} y={470} size={170} t={5.34} s={s} color="#e3c45a">HIPERINFLACIÓN</Hand>
      <g opacity={pr(s, 6.0, 0.3)}><Hand x={960} y={600} size={68} t={6.0} s={s}>explicada como si tuvieras 5 años</Hand></g>
      <path d={`M${560},640 Q960,${670} ${1360},640`} stroke="#e3c45a" strokeWidth={8} fill="none" strokeLinecap="round" strokeDasharray={900} strokeDashoffset={900 * (1 - pr(s, 6.6, 0.5))} /></>}
  </g>; };

const Printer: React.FC = () => { const s = useT(); const on = s >= 10.59; const shake = on ? Math.sin(s * 70) * 4 : 0;
  const p = usePose2([{ t: 8.0, p: "idle" }, { t: 9.15, p: "shrug" }, { t: 10.59, p: "point" }, { t: 11.67, p: "headGrab", stiff: 120 }]);
  const e = useExpr2([{ t: 8.0, e: "worried" }, { t: 9.81, e: "smirk" }, { t: 11.67, e: "laugh" }]);
  const bills = on ? Array.from({ length: Math.min(26, Math.floor((s - 10.59) * 14)) }, (_, i) => { const a = (s - 10.59 - i / 14); return { x: 1260 + a * 520 * Math.cos(i * 1.7) * 0.6 + a * 380, y: 520 - a * 520 + a * a * 520, r: i * 47 + a * 300 }; }) : [];
  return <Push a={8.0} b={12.5} to={1.07} ox={1200}>
    <rect width={1920} height={1080} fill="#6f7a86" /><rect y={800} width={1920} height={280} fill="#4a525c" />
    <rect x={180} y={110} width={420} height={110} rx={10} fill="#34405a" stroke={INK} strokeWidth={7} /><text x={390} y={186} fontFamily={S.bold} fontWeight={900} fontSize={60} textAnchor="middle" fill="#f4efe6">GOBIERNO</text>
    <g transform={`translate(${1260 + shake},560)`}><rect x={-230} y={-200} width={460} height={420} rx={20} fill="#9aa3ad" stroke={INK} strokeWidth={9} /><rect x={-170} y={-150} width={340} height={40} rx={8} fill={INK} />
      <circle cx={-120} cy={80} r={40} fill="#b5332b" stroke={INK} strokeWidth={7} /><rect x={-20} y={50} width={160} height={70} rx={10} fill="#d7dce1" stroke={INK} strokeWidth={6} />
      <text x={60} y={98} fontFamily={S.bold} fontWeight={900} fontSize={36} textAnchor="middle" fill={INK}>$$$</text></g>
    {bills.map((b, i) => <Bill key={i} x={b.x} y={b.y} r={b.r} w={120} />)}
    {s >= 11.67 && <g>{Array.from({ length: Math.min(14, Math.floor((s - 11.67) * 18)) }, (_, i) => <Bill key={i} x={1560 + (i % 5) * 60 - 120} y={800 - Math.floor(i / 5) * 40} r={(i * 37) % 30 - 15} w={140} />)}</g>}
    <Character x={560} y={860} R={120} L={GOV} pose={p.pose} impact={p.impact} expr={e} id="gv" />
    {on && <Hand x={1300} y={300} size={110} t={10.7} s={s} color="#e3c45a" rot={-6}>BRRRRR</Hand>}
  </Push>; };

const Split: React.FC = () => { const s = useT(); const n = Math.floor(interpolate(s, [14.29, 15.2], [3, 40], clamp));
  return <g><rect width={960} height={1080} fill="#56675a" /><rect x={960} width={960} height={1080} fill="#a48b70" /><line x1={960} y1={0} x2={960} y2={1080} stroke={INK} strokeWidth={10} />
    <Hand x={480} y={170} size={90} t={12.6} s={s}>BILLETES</Hand><Hand x={1440} y={170} size={90} t={12.6} s={s}>PAN</Hand>
    {Array.from({ length: n }, (_, i) => <Bill key={i} x={480 + ((i * 53) % 260) - 130} y={860 - Math.floor(i / 5) * 46} r={(i * 41) % 40 - 20} w={170} />)}
    <Bread x={1440} y={800} w={300} />
    {s >= 13.38 && <Hand x={1440} y={560} size={140} t={13.4} s={s} color="#e3c45a">x1</Hand>}
    {s >= 14.29 && <Hand x={480} y={380} size={140} t={14.3} s={s} color="#e3c45a">x100</Hand>}
  </g>; };

const Value: React.FC = () => { const s = useT(); const shrink = pr(s, 18.5, 0.9);
  const p = usePose2([{ t: 15.3, p: "idle" }, { t: 18.6, p: "shrug" }]); const e = useExpr2([{ t: 15.3, e: "worried" }, { t: 18.6, e: "sad" }]);
  const tilt = interpolate(s, [15.8, 16.9], [-1, 0], clamp) * -10 * Math.cos((s - 15.8) * 9) * (s < 15.8 ? 0 : 1) + (s < 15.8 ? -6 : 0); // bread side heavy, then the bill pile balances it
  return <Push a={15.3} b={20.4} to={1.06}>
    <rect width={1920} height={1080} fill="#1d1f27" />
    {s < 17.85 ? <g transform={`translate(960,620) rotate(${tilt})`}>
      <line x1={-520} y1={0} x2={520} y2={0} stroke="#c9b48c" strokeWidth={22} strokeLinecap="round" /><polygon points="0,10 -60,330 60,330" fill="#8f7962" stroke={INK} strokeWidth={8} />
      <g transform={`translate(-430,-20) rotate(${-tilt})`}>{Array.from({ length: Math.floor(interpolate(s, [15.79, 16.9], [2, 30], clamp)) }, (_, i) => <Bill key={i} x={((i * 53) % 220) - 110} y={-Math.floor(i / 4) * 34 - 30} r={(i * 41) % 30 - 15} w={130} />)}</g>
      <g transform={`translate(430,-20) rotate(${-tilt})`}><Bread x={0} y={-50} w={220} /></g></g>
      : <g><g transform={`translate(800,470) scale(${1 - shrink * 0.72})`}><Bill x={0} y={0} w={700} grey={shrink} /></g>
        <Hand x={800} y={860} size={84} t={17.95} s={s}>cada billete vale <tspan fill="#e05a4f">MENOS</tspan></Hand>
        <Character x={1560} y={900} R={110} L={DANNY} pose={p.pose} impact={p.impact} expr={e} id="dv" /></g>}
  </Push>; };

const SHOTS: [number, number, React.FC][] = [[0, 2.65, Bakery], [2.65, 4.0, Tomorrow], [4.0, 8.0, Title], [8.0, 12.5, Printer], [12.5, 15.3, Split], [15.3, DEMO_DUR, Value]];
const SFX_GAIN = 0.3; // effects sit well under the voice
// realistic foley (public/sfx_foley): [start s, name, volume, optional end s]
// key moments only, clean audio: the price jump, the printing press, the final coin
const SFX: [number, string, number, number?][] = [[1.62, "kaching", 1], [10.59, "printer", 0.8, 12.2], [18.5, "coin_drop", 1]];

export const CrayonDemo: React.FC = () => { const s = useT(); (globalThis as any).__RIG = "flat";
  return <AbsoluteFill style={{ background: "#000" }}>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080}>{SHOTS.map(([a, b, C], i) => s >= a && s < b ? <C key={i} /> : null)}</svg>
    <Audio src={staticFile("demo-crayon/vo.wav")} />
    {SFX.map(([t, n, v, e], i) => <Sequence key={i} from={Math.round(t * FPS)} durationInFrames={e ? Math.round((e - t) * FPS) : undefined}><Audio src={staticFile(`sfx_foley/${n}.wav`)} volume={v * SFX_GAIN} loop={n === "printer" || n === "office_tone"} /></Sequence>)}
  </AbsoluteFill>; };
