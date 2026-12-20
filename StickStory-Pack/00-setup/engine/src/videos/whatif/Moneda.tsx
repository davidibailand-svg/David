// "What If the Whole World Used One Currency?" — WHAT IF format (format 6).
// Calm constant rhythm: ~1 image every 5 s, soft crossfades, gentle camera moves, time labels + data cards.
// No music, no transition SFX; action SFX rendered separately (MonedaAudio).
import React from "react";
import { AbsoluteFill, Audio, useCurrentFrame, staticFile, interpolate, Sequence, OffthreadVideo } from "remotion";
import D from "./moneda_shots.json";
import W from "./moneda_words.json";
import { makeCue, Flow, Mv, Cam, Board, Layer, INK, S, pop, pr, Coin, Label, Cross, Check, Big, Chip, Donut, ClockLbl, FY, clamp, eio } from "../mixto/mixkit";
import { Shop, Bars2 } from "../olvidados/okit";

const FPS = 30; export const MONEDA_DUR: number = (D as any).end; export const MONEDA_SPLIT: number = (D as any).split;
const cue = makeCue(W as [string, number, number][]);
import WP from "./warp_es.json";
import TRD from "./moneda_es_text.json";
let LANG: "en" | "es" = "en";
const tr = (x: string) => (LANG === "es" ? (TRD as Record<string, string>)[x] ?? x : x);
// EN time -> ES time (piecewise linear over warp anchors)
const enToEs = (t: number) => { const X = (WP as any).en as number[], Y = (WP as any).es as number[];
  if (t <= X[0]) return Y[0]; for (let i = 1; i < X.length; i++) if (t <= X[i]) return Y[i - 1] + (Y[i] - Y[i - 1]) * (t - X[i - 1]) / (X[i] - X[i - 1]); return Y[Y.length - 1] + (t - X[X.length - 1]); };
const tm = (t: number) => (LANG === "es" ? enToEs(t) : t);
export const MONEDA_ES_DUR: number = (WP as any).dur; export const MONEDA_ES_SPLIT: number = (WP as any).split;
type Shot = { t: number; type: "img" | "card" | "clip"; src?: number | string; mv?: Mv; focus?: [number, number, number]; id?: string; rate?: number };
const SH_EN = (D as any).shots as Shot[]; const OV_EN = (D as any).overlays as { t: number; label: string }[]; const SH = SH_EN;

/** the fictional "Globe" banknote */
export const GlobeBill: React.FC<{ s: number; w?: number }> = ({ s, w = 520 }) => { const h = w * 0.48;
  return <g><rect x={-w / 2 + 10} y={-h / 2 + 12} width={w} height={h} rx={22} fill="#000" opacity={0.25} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={22} fill="#7fb8e8" stroke={INK} strokeWidth={8} />
    <rect x={-w / 2 + 22} y={-h / 2 + 22} width={w - 44} height={h - 44} rx={14} fill="none" stroke="#2a5a8a" strokeWidth={5} strokeDasharray="14 8" />
    <g transform={`rotate(${s * 6})`}><circle r={h * 0.3} fill="#3d8ad6" stroke={INK} strokeWidth={7} />
      <path d={`M${-h * 0.2},${-h * 0.08} q${h * 0.1},${-h * 0.12} ${h * 0.2},${-h * 0.02} q${h * 0.05},${h * 0.1} ${-h * 0.06},${h * 0.16} z M${h * 0.04},${h * 0.1} q${h * 0.12},${-h * 0.04} ${h * 0.16},${h * 0.06} q${-h * 0.06},${h * 0.08} ${-h * 0.16},${h * 0.02} z`} fill="#5fd38a" stroke={INK} strokeWidth={4} /></g>
    <text x={-w / 2 + 50} y={-h / 2 + 70} fontFamily={S.bold} fontWeight={900} fontSize={44} fill="#1d3a5a">G</text>
    <text x={w / 2 - 80} y={h / 2 - 40} fontFamily={S.bold} fontWeight={900} fontSize={44} fill="#1d3a5a">G</text></g>; };

const cam = (a: number, b: number, z0 = 1.06, z1 = 1.0) => [{ t: a, x: 960, y: 560, z: z0 }, { t: b, x: 960, y: 540, z: z1 }];
const Card: React.FC<{ id: string; s: number; a: number; b: number }> = ({ id, s, a, b }) => {
  const K = (c1: string, c2: string, kids: React.ReactNode, z0 = 1.06, z1 = 1.0) => <Cam keys={cam(a, b, z0, z1)}><Board s={s} c1={c1} c2={c2} /><Layer>{kids}</Layer></Cam>;
  switch (id) {
    case "globe": return K("#2a4a7a", "#0e1a30", <>
      <g transform={`translate(960,470) scale(${1.4 * pop(s, a + 0.1)}) rotate(${-4 + Math.sin(s) * 2})`}><GlobeBill s={s} /></g>
      <Big s={s} t={a + 0.9} x={960} y={890} text={tr("2.40 GLOBES")} size={110} /></>);
    case "c180": return K("#5a4a2a", "#1e180a", <>
      {Array.from({ length: 60 }, (_, i) => { const gone = s > a + 1.2 + (i % 9) * 0.06; return <g key={i} transform={`translate(${330 + (i % 12) * 115},${440 + Math.floor(i / 12) * 105}) scale(${0.85 * pop(s, a + i * 0.012)})`} opacity={gone ? 0.15 : 1}><Coin r={40} /></g>; })}
      <Big s={s} t={a + 0.2} x={960} y={300} text={tr("~180 CURRENCIES")} size={120} c="#fff" /><Chip s={s} t={a + 1.4} x={960} y={1000} text={tr("GONE OVERNIGHT")} c="#ff9a8a" w={520} /></>);
    case "teuro": return K("#3a3a6a", "#121230", <>
      <Big s={s} t={a + 0.1} x={960} y={300} text={tr('2002 · "TEURO"')} size={120} c="#fff" />
      <Chip s={s} t={a + 1.0} x={960} y={500} text={tr("FELT LIKE: EVERYTHING GOT EXPENSIVE")} c="#ff9a8a" w={940} />
      <Chip s={s} t={a + 2.2} x={960} y={660} text={tr("REAL EFFECT: A FEW TENTHS OF 1% (EUROSTAT)")} c="#5fd38a" w={1040} /></>);
    case "remit": return K("#2a5a4a", "#0a1e18", <>
      <Big s={s} t={a + 0.1} x={460} y={430} text={tr("$200")} size={160} c="#fff" /><path d="M760,380 L1020,380" stroke="#fff" strokeWidth={12} strokeDasharray="24 16" opacity={pr(s, a + 0.6, 0.4)} />
      <Big s={s} t={a + 1.2} x={1400} y={430} text={tr("~6.5%")} size={160} c="#ff9a8a" /><Chip s={s} t={a + 2.0} x={1400} y={600} text={tr("≈ $13 EVERY MONTH")} c="#ffcf3f" w={560} />
      <Chip s={s} t={a + 0.4} x={960} y={850} text={tr("WORLD BANK · AVERAGE COST TO SEND $200")} w={960} /></>);
    case "k1000": return K("#6a3a2a", "#240e0a", <>
      <Big s={s} t={a + 0.1} x={960} y={420} text={tr("6 YEARS")} size={130} c="#fff" /><Big s={s} t={a + 0.7} x={960} y={620} text={tr("≈ $1,000 LOST")} size={140} c="#ff9a8a" /></>);
    case "phone": return K("#3a5a6a", "#0e1e2a", <>
      {[["MADRID", "900"], ["HOUSTON", "840"], ["SEOUL", "790"]].map(([c, p], i) => <g key={c}><g transform={`translate(${480 + i * 480},${560}) scale(${pop(s, a + 0.2 + i * 0.4)})`}>
        <rect x={-90} y={-170} width={180} height={340} rx={28} fill="#2a2a30" stroke={INK} strokeWidth={9} /><rect x={-70} y={-145} width={140} height={290} rx={12} fill="#7fc8ff" /></g>
        <Chip s={s} t={a + 0.4 + i * 0.4} x={480 + i * 480} y={300} text={tr(c)} w={300} /><Big s={s} t={a + 0.6 + i * 0.4} x={480 + i * 480} y={860} text={`${p} G`} size={100} /></g>)}</>);
    case "fx": return K("#1e2a5a", "#0a0e24", <>
      <Big s={s} t={a + 0.4} x={960} y={460} text={tr("$9.6 TRILLION")} size={170} /><Big s={s} t={a + 1.0} x={960} y={620} text={tr("TRADED EVERY DAY")} size={90} c="#fff" />
      <Chip s={s} t={a + 1.6} x={960} y={820} text={tr("BIS TRIENNIAL SURVEY · APRIL 2025")} c="#fff6dc" w={820} /></>);
    case "mundell": return K("#5a4a2a", "#1e180a", <>
      <Big s={s} t={a + 0.1} x={960} y={300} text={tr("1961")} size={160} c="#fff" /><Chip s={s} t={a + 0.7} x={960} y={480} text={tr('"OPTIMUM CURRENCY AREAS" · ROBERT MUNDELL')} w={1100} />
      <Chip s={s} t={a + 2.2} x={600} y={680} text={tr("SIMILAR PROBLEMS AT THE SAME TIME")} c="#5fd38a" w={720} /><Chip s={s} t={a + 3.2} x={1320} y={680} text={tr("PEOPLE CAN MOVE FOR WORK")} c="#5fd38a" w={600} />
      <Chip s={s} t={a + 4.6} x={960} y={880} text={tr("NOBEL PRIZE IN ECONOMICS · 1999")} c="#ffcf3f" w={720} /></>);
    case "rate": { const k = 0.5 + 0.5 * Math.sin((s - a) * 1.2);
      return K("#3a3a3a", "#141414", <>
        <g transform={`translate(960,430) scale(${pop(s, a + 0.1)})`}><circle r={180} fill="#fff6dc" stroke={INK} strokeWidth={10} /><line x1={0} y1={0} x2={Math.cos(-2.4 + k * 0.4) * 140} y2={Math.sin(-2.4 + k * 0.4) * 140} stroke="#e8344a" strokeWidth={14} strokeLinecap="round" /><circle r={18} fill={INK} /></g>
        <Big s={s} t={a + 0.4} x={960} y={160} text={tr("ONE CENTRAL BANK · ONE RATE")} size={90} c="#fff" />
        <Chip s={s} t={a + 1.4} x={460} y={800} text={tr("BOOMING: NEEDS HIGHER")} c="#ff9a8a" w={560} /><Chip s={s} t={a + 2.2} x={1460} y={800} text={tr("IN CRISIS: NEEDS LOWER")} c="#7fc8ff" w={560} /></>); }
    case "euro": return K("#1e3a7a", "#0a1430", <>
      {Array.from({ length: 21 }, (_, i) => { const an = (i / 21) * Math.PI * 2 - Math.PI / 2; return <g key={i} transform={`translate(${960 + Math.cos(an) * 300},${520 + Math.sin(an) * 300}) scale(${pop(s, a + 0.1 + i * 0.05)})`}><path d="M0,-30 L9,-9 L30,-9 L13,4 L19,26 L0,13 L-19,26 L-13,4 L-30,-9 L-9,-9Z" fill="#ffcf3f" stroke={INK} strokeWidth={3} /></g>; })}
      <Big s={s} t={a + 0.4} x={960} y={470} text={tr("EURO")} size={130} c="#fff" /><Big s={s} t={a + 1.4} x={960} y={600} text={tr("21 COUNTRIES")} size={70} />
      <Chip s={s} t={a + 2.2} x={960} y={950} text={tr("SINCE 1999 · BULGARIA JOINED IN 2026")} c="#fff6dc" w={820} /></>);
    case "greece": return K("#2a4a7a", "#0e1a30", <>
      <Donut s={s} t={a + 0.2} x={560} y={520} pct={0.25} label="-1/4" r={230} c="#e8344a" /><g transform="translate(560,850)"><Label text={tr("ECONOMY LOST")} size={52} /></g>
      <Big s={s} t={a + 1.6} x={1360} y={500} text={tr("~27%")} size={190} c="#fff" /><Chip s={s} t={a + 2.0} x={1360} y={680} text={tr("UNEMPLOYMENT · 2013")} c="#ff9a8a" w={560} />
      <Chip s={s} t={a + 3.2} x={960} y={150} text={tr("GREECE · EURO = NO OWN RATE, NO DEVALUATION")} c="#fff6dc" w={1100} /></>);
    case "iceland": return K("#2a5a6a", "#0a1e2a", <>
      <Big s={s} t={a + 0.1} x={960} y={220} text={tr("ICELAND · 2008")} size={110} c="#fff" />
      <Chip s={s} t={a + 0.6} x={560} y={480} text={tr("KRONA ≈ -50%")} c="#ff9a8a" w={480} /><Chip s={s} t={a + 1.4} x={1360} y={480} text={tr("INFLATION ≈ 19%")} c="#ff9a8a" w={500} />
      <Chip s={s} t={a + 2.6} x={960} y={700} text={tr("RECOVERED FASTER THAN GREECE")} c="#5fd38a" w={820} /><Chip s={s} t={a + 3.6} x={960} y={860} text={tr("(VERY DIFFERENT CRISES)")} c="#fff6dc" w={600} /></>);
    case "bancor": return K("#5a4a2a", "#1e180a", <>
      <Big s={s} t={a + 0.1} x={960} y={300} text={tr("1944 · BRETTON WOODS")} size={110} c="#fff" />
      <Chip s={s} t={a + 0.8} x={960} y={480} text={tr('KEYNES: A COMMON UNIT, THE "BANCOR"')} w={940} /><Cross s={s} t={a + 2.6} x={1480} y={480} r={55} />
      <Chip s={s} t={a + 3.0} x={960} y={660} text={tr("REJECTED · U.S. DELEGATION (HARRY DEXTER WHITE)")} c="#ff9a8a" w={1100} />
      <Chip s={s} t={a + 4.2} x={960} y={840} text={tr("BORN INSTEAD: IMF + WORLD BANK")} c="#5fd38a" w={820} /></>);
    case "z2009": return K("#6a2a2a", "#240a0a", <>
      <Big s={s} t={a + 0.1} x={960} y={380} text={tr("2009")} size={170} c="#fff" /><Chip s={s} t={a + 0.6} x={960} y={570} text={tr("CHINA'S CENTRAL BANK GOVERNOR ON THE BANCOR")} w={1100} />
      <Big s={s} t={a + 1.6} x={960} y={780} text={tr('"FARSIGHTED"')} size={120} /></>);
    case "dollar": return K("#2a5a3a", "#0a1e10", <>
      <Big s={s} t={a + 0.1} x={960} y={200} text={tr("USING THE U.S. DOLLAR")} size={100} c="#fff" />
      <line x1={260} y1={560} x2={260 + 1400 * pr(s, a + 0.4, 1.4)} y2={560} stroke="#fff" strokeWidth={10} strokeLinecap="round" />
      {[["PANAMA", "1904", 0.0], ["ECUADOR", "2000", 0.82], ["EL SALVADOR", "2001", 0.88]].map(([n, y, x], i) => <g key={n as string}>
        <g transform={`translate(${260 + 1400 * (x as number)},560) scale(${pop(s, a + 0.5 + i * 0.8)})`}><circle r={30} fill="#5fd38a" stroke={INK} strokeWidth={7} /></g>
        <Chip s={s} t={a + 0.6 + i * 0.8} x={Math.min(1550, Math.max(370, 260 + 1400 * (x as number)))} y={i === 2 ? 760 : 400} text={`${tr(n as string)} · ${y}`} w={420} /></g>)}
      <Chip s={s} t={tm(cue("inflation averaged close"))} x={760} y={900} text={tr("ECUADOR BEFORE: ~40% INFLATION/YR")} c="#ff9a8a" w={820} /></>);
    case "trade": return K("#3a3a5a", "#14142a", <>
      <g transform={`translate(960,${560}) rotate(${-8 * pr(s, a + 0.8, 0.8)})`}><rect x={-520} y={-14} width={1040} height={28} rx={12} fill="#e0b85a" stroke={INK} strokeWidth={7} />
        <g transform="translate(-420,-110)"><Label text={tr("STABILITY")} c="#5fd38a" size={64} /></g><g transform="translate(420,-110)"><Label text={tr("CONTROL")} c="#ff9a8a" size={64} /></g></g>
      <rect x={946} y={570} width={28} height={300} fill="#c9a03a" stroke={INK} strokeWidth={6} /></>);
    case "question": return K("#2a3a6a", "#0e1430", <>
      <g transform={`translate(560,520) scale(${1.1 * pop(s, a + 0.1)})`}><GlobeBill s={s} /></g><Big s={s} t={a + 0.6} x={960} y={540} text={tr("OR")} size={110} c="#fff" />
      <g transform={`translate(1380,540) scale(${pop(s, a + 0.9)})`}><rect x={-120} y={-200} width={240} height={330} rx={40} fill="#bfe9ff" opacity={0.6} stroke={INK} strokeWidth={8} />
        {Array.from({ length: 12 }, (_, i) => <g key={i} transform={`translate(${-70 + (i % 4) * 47},${80 - Math.floor(i / 4) * 55}) scale(0.7)`}><Coin r={30} /></g>)}</g>
      <Big s={s} t={a + 1.6} x={960} y={900} text={tr("WHICH WOULD YOU KEEP?")} size={90} /></>);
  }
  return null; };

const ClipShot: React.FC<{ src: string; s: number; a: number; b: number; rate?: number }> = ({ src, s, a, b, rate = 1 }) => { const z = interpolate(s, [a, b], [1.0, 1.06], clamp);
  return <AbsoluteFill style={{ overflow: "hidden", background: "#000" }}><AbsoluteFill style={{ transform: `scale(${z})` }}>
    <Sequence from={Math.round(a * FPS)}><OffthreadVideo src={staticFile(`whatif/moneda/${src}.mp4`)} muted playbackRate={rate} style={{ width: "100%", height: "100%", objectFit: "cover" }} /></Sequence></AbsoluteFill></AbsoluteFill>; };
const shotEl = (sh: Shot, s: number, a: number, b: number) => sh.type === "img"
  ? <Flow s={s} a={a} b={b} src={`whatif/moneda/${sh.src}.jpg`} mv={sh.mv!} focus={sh.focus} />
  : sh.type === "clip" ? <ClipShot src={String(sh.src)} s={s} a={a} b={b} rate={sh.rate} /> : <Card id={sh.id!} s={s} a={a} b={b} />;
const XF = 0.45;
const SH_ES: Shot[] = SH.map((x, i) => ({ ...x, t: i === 0 ? 0 : Math.round(enToEs(x.t) * 1000) / 1000 }));
// clips are ~6 s: slow them down when the Spanish slot is longer so they never run out
SH_ES.forEach((x, i) => { if (x.type === "clip") { const nx = SH_ES[i + 1]?.t ?? x.t + 6; x.rate = Math.min(1, 5.9 / (nx - x.t + 0.55)); } });
const OV_ES = OV_EN.map((o) => ({ t: enToEs(o.t), label: (TRD as Record<string, string>)[o.label] ?? o.label }));
const MonedaGen: React.FC<{ lang: "en" | "es" }> = ({ lang }) => { const f = useCurrentFrame(); const s = f / FPS; LANG = lang;
  const SH = lang === "es" ? SH_ES : SH_EN, OV = lang === "es" ? OV_ES : OV_EN; const END = lang === "es" ? MONEDA_ES_DUR : MONEDA_DUR;
  (globalThis as any).__RIG = "flat"; (globalThis as any).__UBTR = undefined; (globalThis as any).__MXTR = undefined; (globalThis as any).__ES = undefined;
  let i = 0; for (let k = 0; k < SH.length; k++) if (SH[k].t <= s) i = k;
  const sh = SH[i], b = SH[i + 1]?.t ?? END; const k = (s - sh.t) / XF;
  const prev = i > 0 && k < 1 ? SH[i - 1] : null;
  const ov = OV.filter((o) => s >= o.t && s < o.t + 3.4).pop();
  return <AbsoluteFill style={{ background: "#000" }}>
    {prev && <AbsoluteFill>{shotEl(prev, s, prev.t, sh.t + XF)}</AbsoluteFill>}
    <AbsoluteFill style={{ opacity: prev ? interpolate(k, [0, 1], [0, 1], clamp) : 1 }}>{shotEl(sh, s, sh.t, b)}</AbsoluteFill>
    {ov && <svg width={1920} height={1080} style={{ position: "absolute" }}><g transform={`translate(${70 + 300},${960}) scale(${pop(s, ov.t)})`} opacity={interpolate(s, [ov.t + 2.9, ov.t + 3.4], [1, 0], clamp)}>
      <rect x={-300} y={-52} width={600} height={96} rx={16} fill="#111" opacity={0.78} /><rect x={-300} y={-52} width={14} height={96} rx={6} fill="#ffcf3f" />
      <text x={-262} y={14} fontFamily={S.bold} fontWeight={900} fontSize={46} fill="#fff">{ov.label}</text></g></svg>}
  </AbsoluteFill>; };

// ---------- action SFX ----------
const sfx = (): [number, string, number][] => { const o: [number, string, number][] = []; const c = (p: string, af = 0) => cue(p, af);
  const add = (t: number, f: string, v: number) => o.push([t, f, v]);
  add(c("that's two globes and forty"), "sfx_foley/kaching.wav", 0.25);
  add(c("you pull out your wallet"), "sfx_foley/paper_flip.wav", 0.2);
  add(c("marcus calls you from the airport"), "sfx/blip.wav", 0.22);
  add(c("today you hit the button"), "sfx_foley/click.wav", 0.3); add(c("your mom calls you in under"), "sfx/blip.wav", 0.2);
  add(c("amara knocks on your door"), "sfx_foley/clunk.wav", 0.22);
  add(c("you roast coffee in a warehouse"), "sfx_foley/whir.wav", 0.15);
  add(c("click buy"), "sfx_foley/kaching.wav", 0.22);
  add(c("a huge room full of dark screens"), "sfx_foley/click.wav", 0.25);
  add(c("amara knocks on your door again"), "sfx_foley/clunk.wav", 0.22);
  add(c("you turn off the tv"), "sfx_foley/click.wav", 0.3);
  add(c("ends up on a layoff list"), "sfx_foley/paper_slap.wav", 0.22);
  add(c("you turn off the roaster"), "sfx/womp.wav", 0.18);
  add(c("shows up at your warehouse"), "sfx_foley/clunk.wav", 0.2);
  add(c("her voice sounds tired"), "sfx/blip.wav", 0.15);
  add(c("at nine at night they announce"), "sfx/tick.wav", 0.2);
  add(c("you empty the jar of coins"), "sfx_foley/coin_drop.wav", 0.35); add(c("you empty the jar of coins") + 0.4, "sfx_foley/coin_drop.wav", 0.3);
  add(c("you put them back in"), "sfx_foley/coin_drop.wav", 0.2);
  return o; };
export const Moneda: React.FC = () => <MonedaGen lang="en" />;
export const MonedaES: React.FC = () => <MonedaGen lang="es" />;
const AudioGen: React.FC<{ lang: "en" | "es" }> = ({ lang }) => { const L = React.useMemo(() => sfx().map(([t, f, v]) => [lang === "es" ? enToEs(t) : t, f, v] as [number, string, number]), [lang]);
  return <AbsoluteFill><Audio src={staticFile(lang === "es" ? "whatif/moneda/vo_es.wav" : "whatif/moneda/vo_en.wav")} />
    {L.map(([t, f, v], k) => <Sequence key={k} from={Math.max(0, Math.round(t * FPS))}><Audio src={staticFile(f)} volume={v} /></Sequence>)}</AbsoluteFill>; };
export const MonedaAudio: React.FC = () => <AudioGen lang="en" />;
export const MonedaESAudio: React.FC = () => <AudioGen lang="es" />;
void [Bars2, Shop, Check, ClockLbl, FY, eio];
