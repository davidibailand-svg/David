// "8 Japanese Secrets to Get Rich on a Low Salary" — Format 3 (Money).
// Flow animated clips for the first ~2 min, then Flow stills with varied camera moves, washi-paper data cards,
// a persistent "freed per month" counter and section labels. NO SFX (the user adds them).
import React from "react";
import { AbsoluteFill, Audio, useCurrentFrame, staticFile, interpolate, Sequence, OffthreadVideo, Easing } from "remotion";
import D from "./japon_shots.json";
import { Flow, Mv, S, clamp } from "../mixto/mixkit";
import WP from "./warp_es.json";
import TRD from "./japon_es_text.json";
let LANG: "en" | "es" = "en";
const tr = (x: string) => (LANG === "es" ? (TRD as Record<string, string>)[x] ?? x : x);
const enToEs = (t: number) => { const X = (WP as any).en as number[], Y = (WP as any).es as number[];
  if (t <= X[0]) return Y[0]; for (let i = 1; i < X.length; i++) if (t <= X[i]) return Y[i - 1] + (Y[i] - Y[i - 1]) * (t - X[i - 1]) / (X[i] - X[i - 1]); return Y[Y.length - 1] + (t - X[X.length - 1]); };
export const JAPON_ES_DUR: number = (WP as any).dur; export const JAPON_ES_SPLIT: number = (WP as any).split;

const FPS = 30; export const JAPON_DUR: number = (D as any).end; export const JAPON_SPLIT: number = (D as any).split;
type Shot = { t: number; type: "img" | "card" | "clip"; src?: number | string; mv?: Mv; focus?: [number, number, number]; id?: string; rate?: number };
const SH_EN = (D as any).shots as Shot[]; const LB_EN = (D as any).labels as { t: number; label: string }[]; const CT_EN = (D as any).counter as { t: number; v: number }[];
const SH = SH_EN, LB = LB_EN, CT = CT_EN;
const INKC = "#1f1a17", RED = "#b8322a", PAPER = "#f3ead7", PAPER2 = "#e8dcc2", GREEN = "#2f7d4f";
const pop = (s: number, t: number, d = 0.45) => interpolate(s, [t, t + d], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.6)) });
const fade = (s: number, t: number, d = 0.4) => interpolate(s, [t, t + d], [0, 1], clamp);

// ---------- washi-paper card ----------
const T: React.FC<{ s: number; t: number; x: number; y: number; text: string; size?: number; c?: string; w?: number; anchor?: "middle" | "start" }> = ({ s, t, x, y, text, size = 64, c = INKC, anchor = "middle" }) => {
  const k = fade(s, t), dy = (1 - k) * 18;
  return <text x={x} y={y + dy} textAnchor={anchor} fontFamily={S.bold} fontWeight={900} fontSize={size} fill={c} opacity={k}>{tr(text)}</text>; };
const Pill: React.FC<{ s: number; t: number; x: number; y: number; text: string; c?: string; w: number; size?: number }> = ({ s, t, x, y, text, c = RED, w, size = 40 }) => {
  const k = pop(s, t); return <g transform={`translate(${x},${y}) scale(${k})`}><rect x={-w / 2} y={-38} width={w} height={76} rx={38} fill={c} />
    <text y={14} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={size} fill="#fff8ec">{tr(text)}</text></g>; };
const Hanko: React.FC<{ s: number; t: number; x: number; y: number; text: string }> = ({ s, t, x, y, text }) => {
  const k = pop(s, t, 0.3); return <g transform={`translate(${x},${y}) rotate(-8) scale(${1.6 - 0.6 * k})`} opacity={k}>
    <rect x={-120} y={-56} width={240} height={112} rx={14} fill="none" stroke={RED} strokeWidth={9} />
    <text y={18} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={50} fill={RED}>{tr(text)}</text></g>; };
const Paper: React.FC<{ s: number; a: number; b: number; children: React.ReactNode }> = ({ s, a, b, children }) => {
  const z = interpolate(s, [a, b], [1.0, 1.05], clamp);
  return <AbsoluteFill style={{ background: PAPER }}>
    <svg width={1920} height={1080} style={{ position: "absolute" }}>
      <defs><filter id="fib"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.6" numOctaves={2} seed={4} /><feColorMatrix values="0 0 0 0 0.55 0 0 0 0 0.45 0 0 0 0 0.3 0 0 0 0.10 0" /></filter></defs>
      <rect width={1920} height={1080} filter="url(#fib)" /><rect x={40} y={40} width={1840} height={1000} fill="none" stroke={PAPER2} strokeWidth={6} />
      <circle cx={1810} cy={110} r={44} fill={RED} opacity={0.9} />
      <g transform={`translate(960,540) scale(${z}) translate(-960,-540)`}>{children}</g></svg></AbsoluteFill>; };
const bar = (s: number, t: number, x: number, y: number, w: number, h: number, c: string) => <rect x={x} y={y + h * (1 - pop(s, t, 0.8))} width={w} height={h * pop(s, t, 0.8)} fill={c} rx={10} />;

const Card: React.FC<{ id: string; s: number; a: number; b: number }> = ({ id, s, a, b }) => {
  const P = (k: React.ReactNode) => <Paper s={s} a={a} b={b}>{k}</Paper>;
  switch (id) {
    case "q4": return P(<>
      <T s={s} t={a + 0.1} x={960} y={200} text="KAKEIBO · 4 QUESTIONS" size={84} />
      {["HOW MUCH COMES IN?", "HOW MUCH DO I WANT TO SAVE?", "HOW MUCH WILL I SPEND?", "WHAT COULD I DO BETTER?"].map((q, i) =>
        <g key={q}><circle cx={430} cy={352 + i * 150} r={44 * pop(s, a + 0.5 + i * 0.8)} fill={RED} /><text x={430} y={370 + i * 150} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={50} fill="#fff8ec" opacity={fade(s, a + 0.5 + i * 0.8)}>{i + 1}</text>
          <T s={s} t={a + 0.6 + i * 0.8} x={510} y={372 + i * 150} text={q} size={58} anchor="start" /></g>)}</>);
    case "cols": return P(<>
      <T s={s} t={a + 0.1} x={960} y={210} text="EVERY EXPENSE, BY HAND" size={80} />
      {[["NEEDS", "#3f6e8c"], ["WANTS", RED], ["CULTURE", "#8a6a2f"], ["UNEXPECTED", "#555"]].map(([n, c], i) =>
        <g key={n} transform={`translate(${330 + i * 420},${560}) scale(${pop(s, a + 0.5 + i * 0.5)})`}><rect x={-180} y={-200} width={360} height={430} rx={18} fill="#fffaf0" stroke={c} strokeWidth={8} />
          <rect x={-180} y={-200} width={360} height={96} rx={18} fill={c} /><text y={-136} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={44} fill="#fff">{tr(n as string)}</text>
          {[0, 1, 2, 3].map((r) => <line key={r} x1={-140} x2={140} y1={-40 + r * 70} y2={-40 + r * 70} stroke={PAPER2} strokeWidth={5} />)}</g>)}</>);
    case "leak": return P(<>
      <T s={s} t={a + 0.1} x={960} y={210} text="WHAT THE NOTEBOOK FOUND" size={78} />
      <T s={s} t={a + 0.5} x={560} y={460} text="$140" size={170} c={RED} /><T s={s} t={a + 0.7} x={560} y={540} text="FOOD DELIVERY" size={46} />
      <T s={s} t={a + 1.2} x={960} y={460} text="+" size={150} /><T s={s} t={a + 1.4} x={1360} y={460} text="$38" size={170} c={RED} /><T s={s} t={a + 1.6} x={1360} y={540} text="3 UNUSED SUBSCRIPTIONS" size={46} />
      <Pill s={s} t={a + 2.4} x={960} y={760} text="= $178 A MONTH SHE DIDN'T SEE" w={980} size={48} /></>);
    case "lunch": return P(<>
      <T s={s} t={a + 0.1} x={960} y={200} text="THE LUNCH MATH" size={84} />
      <T s={s} t={a + 0.6} x={560} y={430} text="$12–15" size={150} c={RED} /><T s={s} t={a + 0.8} x={560} y={510} text="BOUGHT NEAR WORK" size={46} />
      <T s={s} t={a + 1.4} x={960} y={430} text="vs" size={90} /><T s={s} t={a + 1.8} x={1360} y={430} text="≈ $4" size={150} c={GREEN} /><T s={s} t={a + 2.0} x={1360} y={510} text="BENTO FROM HOME" size={46} />
      <T s={s} t={a + 3.2} x={960} y={700} text="≈ $10 SAVED × 17 LUNCHES" size={64} />
      <Pill s={s} t={a + 4.6} x={960} y={840} text="≈ $170 A MONTH" w={640} c={GREEN} size={54} /></>);
    case "phone": return P(<>
      <T s={s} t={a + 0.1} x={960} y={200} text="CRACKED SCREEN: TWO PATHS" size={78} />
      <T s={s} t={a + 0.6} x={560} y={420} text="NEW PHONE" size={60} /><T s={s} t={a + 0.9} x={560} y={560} text="$800" size={160} c={RED} /><T s={s} t={a + 1.3} x={560} y={650} text="$35/MONTH × 2 YEARS" size={50} />
      <T s={s} t={a + 2.2} x={1360} y={420} text="REPAIR" size={60} /><T s={s} t={a + 2.5} x={1360} y={560} text="$120" size={160} c={GREEN} /><T s={s} t={a + 2.8} x={1360} y={650} text="ONE TIME" size={50} />
      <line x1={960} x2={960} y1={360} y2={700} stroke={PAPER2} strokeWidth={8} /></>);
    case "eighty": { const k = pop(s, a + 0.6, 1.2);
      return P(<>
        <T s={s} t={a + 0.1} x={960} y={190} text="HARA HACHI BU, FOR MONEY" size={80} />
        <g transform="translate(700,600)"><circle r={250} fill={PAPER2} />
          <path d={`M0,0 L0,-250 A250,250 0 ${0.8 * k > 0.5 ? 1 : 0} 1 ${250 * Math.sin(2 * Math.PI * 0.8 * k)},${-250 * Math.cos(2 * Math.PI * 0.8 * k)} Z`} fill="#3f6e8c" />
          <text y={20} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={90} fill="#fff" opacity={fade(s, a + 1.6)}>80%</text></g>
        <T s={s} t={a + 1.8} x={1350} y={520} text="LIVE ON 80%" size={70} /><T s={s} t={a + 2.6} x={1350} y={640} text="SET ASIDE FIRST" size={70} c={RED} />
        <T s={s} t={a + 3.4} x={1350} y={730} text="(ON PAYDAY, NOT DAY 30)" size={42} /></>); }
    case "pct": return P(<>
      <T s={s} t={a + 0.1} x={960} y={200} text="$2,700 A MONTH" size={84} />
      <T s={s} t={a + 0.8} x={560} y={440} text="20%" size={150} c="#8a8a8a" /><T s={s} t={a + 1.1} x={560} y={540} text="= $540" size={80} c="#8a8a8a" /><Hanko s={s} t={a + 2.2} x={560} y={680} text="TOO MUCH" />
      <T s={s} t={a + 3.2} x={1360} y={440} text="10%" size={150} c={GREEN} /><T s={s} t={a + 3.5} x={1360} y={540} text="= $270/MONTH" size={70} c={GREEN} />
      <Pill s={s} t={a + 4.4} x={1360} y={680} text="$135 EVERY PAYDAY" w={600} c={GREEN} size={46} /></>);
    case "cash": return P(<>
      <T s={s} t={a + 0.1} x={960} y={180} text="MONEY KEPT IN CASH & DEPOSITS" size={64} />
      {bar(s, a + 0.8, 540, 348, 260, 458, RED)}<T s={s} t={a + 1.6} x={670} y={318} text="≈ 50%" size={90} c={RED} /><T s={s} t={a + 0.6} x={670} y={930} text="JAPAN" size={56} />
      {bar(s, a + 2.0, 1120, 705, 260, 101, "#3f6e8c")}<T s={s} t={a + 2.8} x={1250} y={675} text="≈ 11%" size={90} c="#3f6e8c" /><T s={s} t={a + 1.8} x={1250} y={930} text="U.S." size={56} />
      <line x1={460} x2={1460} y1={806} y2={806} stroke={INKC} strokeWidth={5} />
      <T s={s} t={a + 3.6} x={960} y={1000} text="SOURCE: BANK OF JAPAN, FLOW OF FUNDS" size={34} c="#6b5d48" /></>);
    case "nikkei": { const k = interpolate(s, [a + 0.5, a + 3.5], [0, 1], clamp);
      const pts = Array.from({ length: 41 }, (_, i) => { const x = i / 40; const y = x < 0.06 ? 1 - (0.06 - x) * 3 : x < 0.35 ? 1 - (x - 0.06) * 2.2 : x < 0.95 ? 0.36 + Math.sin(x * 22) * 0.05 + (x - 0.35) * 0.9 : 1.02; return [260 + x * 1400, 820 - y * 480]; }).filter((_, i) => i / 40 <= k);
      return P(<>
        <T s={s} t={a + 0.1} x={960} y={170} text="TOKYO'S NIKKEI INDEX" size={80} />
        <polyline points={pts.map((p) => p.join(",")).join(" ")} fill="none" stroke={RED} strokeWidth={12} strokeLinejoin="round" />
        <line x1={260} x2={1660} y1={340} y2={340} stroke={INKC} strokeWidth={4} strokeDasharray="18 12" opacity={fade(s, a + 0.4)} />
        <Pill s={s} t={a + 0.6} x={420} y={270} text="DEC 29, 1989" w={380} size={40} /><Pill s={s} t={a + 3.6} x={1540} y={270} text="FEB 22, 2024" w={380} c={GREEN} size={40} />
        <T s={s} t={a + 4.2} x={960} y={960} text="34 YEARS TO GET BACK" size={74} /></>); }
    case "proj": return P(<>
      <T s={s} t={a + 0.1} x={960} y={180} text="$300 A MONTH · 20 YEARS" size={80} />
      {bar(s, a + 0.8, 520, 380 + 380 * (1 - 72 / 156), 280, 380 * 72 / 156, "#8a8a8a")}<T s={s} t={a + 1.4} x={660} y={540} text="$72,000" size={70} /><T s={s} t={a + 0.7} x={660} y={830} text="PUT IN" size={48} />
      {bar(s, a + 2.4, 1120, 380, 280, 380, GREEN)}<T s={s} t={a + 3.2} x={1260} y={350} text="≈ $156,000" size={70} c={GREEN} /><T s={s} t={a + 2.3} x={1260} y={830} text="IF 7%/YR AFTER INFLATION" size={40} />
      <line x1={460} x2={1460} y1={762} y2={762} stroke={INKC} strokeWidth={5} />
      <Pill s={s} t={a + 4.6} x={960} y={950} text="NOT GUARANTEED · 10 YEARS ≈ $52,000" w={1100} c={INKC} size={42} /></>);
    case "y2008": return P(<>
      <T s={s} t={a + 0.1} x={960} y={330} text="2008" size={200} /><T s={s} t={a + 0.8} x={960} y={560} text="U.S. STOCKS" size={80} />
      <T s={s} t={a + 1.4} x={960} y={760} text="−37% IN ONE YEAR" size={130} c={RED} /></>);
    case "raise": return P(<>
      <T s={s} t={a + 0.1} x={960} y={260} text="YEAR 3: A RAISE" size={84} />
      <T s={s} t={a + 0.7} x={560} y={560} text="$38,000" size={140} c="#8a8a8a" /><T s={s} t={a + 1.3} x={960} y={560} text="→" size={140} />
      <T s={s} t={a + 1.7} x={1380} y={560} text="$45,000" size={140} c={GREEN} /><Pill s={s} t={a + 2.8} x={960} y={790} text="THE MOST DANGEROUS MOMENT" w={940} c={RED} size={46} /></>);
    case "inv": return P(<>
      <T s={s} t={a + 0.1} x={960} y={260} text="INVESTED EVERY MONTH" size={84} />
      <T s={s} t={a + 0.7} x={600} y={560} text="$300" size={170} c="#8a8a8a" /><T s={s} t={a + 1.3} x={960} y={560} text="→" size={150} />
      <T s={s} t={a + 1.7} x={1340} y={560} text="$450" size={170} c={GREEN} /><T s={s} t={a + 2.6} x={960} y={780} text="SAME APARTMENT · SAME CAR · ONE REAL TRIP" size={52} /></>);
    case "sum": return P(<>
      <T s={s} t={a + 0.1} x={960} y={230} text="MEGAN, AFTER EIGHT IDEAS" size={80} />
      {[["≈ $450 A MONTH FREED", GREEN], ["EMERGENCY CUSHION", "#3f6e8c"], ["AUTOMATIC INVESTING", "#8a6a2f"], ["RAISE NOT SPENT", RED]].map(([t2, c], i) =>
        <Pill key={t2} s={s} t={a + 0.8 + i * 0.9} x={960} y={400 + i * 150} text={t2} w={900} c={c} size={50} />)}</>);
    case "typ": return P(<>
      <T s={s} t={a + 0.1} x={960} y={200} text="BEING HONEST" size={84} />
      <T s={s} t={a + 0.8} x={560} y={400} text="TYPICAL" size={84} c={GREEN} />
      <T s={s} t={a + 1.3} x={560} y={520} text="TENS OF THOUSANDS" size={52} /><T s={s} t={a + 1.6} x={560} y={600} text="IN 10 YEARS" size={52} /><T s={s} t={a + 1.9} x={560} y={680} text="100K+ IN 20, IF MARKETS HOLD" size={44} />
      <T s={s} t={a + 3.0} x={1360} y={400} text="EXCEPTION" size={84} c={RED} />
      <T s={s} t={a + 3.5} x={1360} y={520} text="BIG RAISES" size={52} /><T s={s} t={a + 3.8} x={1360} y={600} text="A BUSINESS" size={52} /><T s={s} t={a + 4.1} x={1360} y={680} text="DECADES INVESTED" size={52} />
      <line x1={960} x2={960} y1={340} y2={720} stroke={PAPER2} strokeWidth={8} /></>);
  }
  return null; };

const ClipShot: React.FC<{ src: number; s: number; a: number; b: number; rate?: number }> = ({ src, s, a, b, rate = 1 }) => {
  const z = interpolate(s, [a, b], [1.0, 1.07], clamp);
  return <AbsoluteFill style={{ overflow: "hidden", background: "#000" }}><AbsoluteFill style={{ transform: `scale(${z})` }}>
    <Sequence from={Math.round(a * FPS)}><OffthreadVideo src={staticFile(`japon/${src}.mp4`)} muted playbackRate={rate} style={{ width: "100%", height: "100%", objectFit: "cover" }} /></Sequence></AbsoluteFill></AbsoluteFill>; };
const shotEl = (sh: Shot, s: number, a: number, b: number) => sh.type === "img"
  ? <Flow s={s} a={a} b={b} src={`japon/${sh.src}.jpg`} mv={sh.mv!} focus={sh.focus} />
  : sh.type === "clip" ? <ClipShot src={Number(sh.src)} s={s} a={a} b={b} rate={sh.rate} /> : <Card id={sh.id!} s={s} a={a} b={b} />;

const Counter: React.FC<{ s: number; CT: { t: number; v: number }[] }> = ({ s, CT }) => {
  if (s < CT[0].t) return null;
  let i = 0; for (let k = 0; k < CT.length; k++) if (CT[k].t <= s) i = k;
  const prev = i > 0 ? CT[i - 1].v : 0, cur = CT[i].v; const k = interpolate(s, [CT[i].t, CT[i].t + 0.9], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const v = Math.round(prev + (cur - prev) * k); const bump = cur !== prev ? 1 + 0.12 * Math.sin(Math.PI * Math.min(1, (s - CT[i].t) / 0.5)) : 1;
  const inK = fade(s, CT[0].t, 0.5);
  return <svg width={1920} height={1080} style={{ position: "absolute" }}><g transform={`translate(1640,96) scale(${bump})`} opacity={inK}>
    <rect x={-190} y={-62} width={380} height={140} rx={18} fill={PAPER} opacity={0.94} stroke={RED} strokeWidth={5} />
    <text y={-18} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={26} fill="#6b5d48">{tr("FREED PER MONTH")}</text>
    <text y={52} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={68} fill={v > 0 ? GREEN : INKC}>${v}</text></g></svg>; };

const XF = 0.45;
const ES_VALS = [0, 50, 118, 156, 180, 200];
const SH_ES: Shot[] = SH.map((x, i) => ({ ...x, t: i === 0 ? 0 : Math.round(enToEs(x.t) * 1000) / 1000 }));
SH_ES.forEach((x, i) => { if (x.type === "clip") { const nx = SH_ES[i + 1]?.t ?? x.t + 6; x.rate = Math.min(1, 5.9 / (nx - x.t + 0.5)); } });
const LB_ES = LB.map((o) => ({ t: enToEs(o.t), label: (TRD as Record<string, string>)[o.label] ?? o.label }));
const CT_ES = CT.map((o, i) => ({ t: enToEs(o.t), v: ES_VALS[i] }));
const JaponGen: React.FC<{ lang: "en" | "es" }> = ({ lang }) => { const f = useCurrentFrame(); const s = f / FPS; LANG = lang;
  const SH = lang === "es" ? SH_ES : SH_EN, LB = lang === "es" ? LB_ES : LB_EN, CT = lang === "es" ? CT_ES : CT_EN; const END = lang === "es" ? JAPON_ES_DUR : JAPON_DUR;
  (globalThis as any).__RIG = "flat"; (globalThis as any).__UBTR = undefined; (globalThis as any).__MXTR = undefined; (globalThis as any).__ES = undefined;
  let i = 0; for (let k = 0; k < SH.length; k++) if (SH[k].t <= s) i = k;
  const sh = SH[i], b = SH[i + 1]?.t ?? END; const k = (s - sh.t) / XF;
  const prev = i > 0 && k < 1 ? SH[i - 1] : null;
  const lb = LB.filter((o) => s >= o.t && s < o.t + 3.6).pop();
  const onCard = sh.type === "card";
  return <AbsoluteFill style={{ background: "#000" }}>
    {prev && <AbsoluteFill>{shotEl(prev, s, prev.t, sh.t + XF)}</AbsoluteFill>}
    <AbsoluteFill style={{ opacity: prev ? interpolate(k, [0, 1], [0, 1], clamp) : 1 }}>{shotEl(sh, s, sh.t, b)}</AbsoluteFill>
    {!onCard && <Counter s={s} CT={CT} />}
    {lb && <svg width={1920} height={1080} style={{ position: "absolute" }}><g transform={`translate(${90},${952})`} opacity={interpolate(s, [lb.t, lb.t + 0.35, lb.t + 3.1, lb.t + 3.6], [0, 1, 1, 0], clamp)}>
      <rect x={0} y={-56} width={lb.label.length * 30 + 110} height={104} rx={14} fill={PAPER} opacity={0.95} /><rect x={0} y={-56} width={16} height={104} rx={6} fill={RED} />
      <text x={44} y={16} fontFamily={S.bold} fontWeight={900} fontSize={48} fill={INKC}>{lb.label}</text></g></svg>}
  </AbsoluteFill>; };
export const Japon: React.FC = () => <JaponGen lang="en" />;
export const JaponES: React.FC = () => <JaponGen lang="es" />;
// voice only — no SFX (the user adds them)
export const JaponAudio: React.FC = () => <AbsoluteFill><Audio src={staticFile("japon/vo_en.wav")} /></AbsoluteFill>;
export const JaponESAudio: React.FC = () => <AbsoluteFill><Audio src={staticFile("japon/vo_es.wav")} /></AbsoluteFill>;
