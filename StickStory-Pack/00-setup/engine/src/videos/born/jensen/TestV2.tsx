// 32 s art test — VINTAGE COMIC v2: detailed characters (hero.tsx), a cut or camera move every ~2–3 s,
// eased poses, whip/flash transitions, richer sets. Uses the English VO (0–32.6 s).
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, interpolate } from "remotion";
import { Hero } from "./hero";
import {
  L, Fonts, Film, Dust, Rain, INK, CREAM, RED, CYAN, WARM, TYPE, HEAD, clamp, eio, lerp, pr, rnd,
  Age, Callout, Big, Caption, Counter, Toilet, Brush, Bucket, Plates, Mug, Napkin, Hourglass, Dictionary, Chip, Building, Pin,
  Sky, Hills, Tree, Diner, Stage, Bathroom, AtlasMap, MAPPTS, Crowd, Room, Lamp, Table,
} from "./kit";
import { Nursery, GhostTower, GhostABC } from "./ShotsA";

const FPS = 30;
export const TESTV2_DUR = 32.9;
type K = [number, number, number, number, number?]; // t, x, y, zoom, rot
export const Ov: React.FC<{ children: React.ReactNode }> = ({ children }) => <L>{children}</L>;
const CamV: React.FC<{ s: number; k: K[]; children: React.ReactNode; shake?: number }> = ({ s, k, children, shake = 0 }) => {
  const kids = React.Children.toArray(children); const ov = kids.filter((c: any) => c?.type === Ov), sc = kids.filter((c: any) => c?.type !== Ov);
  const ts = k.map((q) => q[0]); const at = (i: number, d = 0) => k.length === 1 ? (k[0][i] ?? d) : interpolate(s, ts, k.map((q) => q[i] ?? d), { ...clamp, easing: eio });
  const x = at(1) + (shake ? Math.sin(s * 47) * shake : 0), y = at(2) + (shake ? Math.cos(s * 53) * shake : 0), z = at(3), r = at(4, 0);
  return <><AbsoluteFill style={{ transform: `translate(960px,540px) rotate(${r}deg) scale(${z}) translate(${-x}px,${-y}px)`, transformOrigin: "0 0" }}>{sc}</AbsoluteFill>{ov}</>; };
/** entry transition wrapper: whip (motion blur slide), flash (white pop), zoom (punch in) */
const Tr: React.FC<{ s: number; t0: number; kind?: "whip" | "flash" | "zoom" | "cut"; dir?: 1 | -1; children: React.ReactNode }> = ({ s, t0, kind = "cut", dir = 1, children }) => {
  const k = Math.min(1, (s - t0) / 0.18);
  if (kind === "whip") { const off = (1 - k) * 260 * dir; return <AbsoluteFill style={{ transform: `translateX(${off}px)`, filter: k < 1 ? `blur(${(1 - k) * 14}px)` : undefined }}>{children}</AbsoluteFill>; }
  if (kind === "zoom") { const z = 1.12 - 0.12 * k; return <AbsoluteFill style={{ transform: `scale(${z})`, transformOrigin: "50% 50%" }}>{children}</AbsoluteFill>; }
  return <AbsoluteFill>{children}{kind === "flash" && k < 1 && <AbsoluteFill style={{ background: "#fff8e6", opacity: (1 - k) * 0.85 }} />}</AbsoluteFill>; };

// ---------- richer sets ----------
const LightShaft: React.FC<{ x: number; w: number; o?: number; s: number }> = ({ x, w, o = 0.16, s }) => <g opacity={o + 0.03 * Math.sin(s * 1.3)}><defs><linearGradient id={`ls${x}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff4d0" stopOpacity={0.9} /><stop offset="1" stopColor="#fff4d0" stopOpacity={0} /></linearGradient></defs><polygon points={`${x},120 ${x + w},120 ${x + w + 420},1080 ${x + 260},1080`} fill={`url(#ls${x})`} /></g>;
const Bath2: React.FC<{ s: number }> = ({ s }) => <g><Bathroom />
  <rect x={1480} y={110} width={300} height={220} fill="#e8f0e8" stroke={INK} strokeWidth={6} /><line x1={1630} y1={110} x2={1630} y2={330} stroke={INK} strokeWidth={5} /><LightShaft x={1480} w={300} s={s} />
  <path d="M0,150 L1920,150" stroke="#7a8a84" strokeWidth={14} /><path d="M0,150 L1920,150" stroke="#9aaaa4" strokeWidth={5} />
  {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={rnd(i) * 1900} cy={660 + rnd(i + 4) * 90} r={4 + rnd(i + 2) * 10} fill="#6a7a60" opacity={0.18} />)}
  <rect x={1820} y={300} width={60} height={460} fill="#b8c4c0" stroke={INK} strokeWidth={4} /><rect y={1000} width={1920} height={80} fill="#000" opacity={0.15} />
  <Dust s={s} n={30} /></g>;
const Kitchen2: React.FC<{ s: number }> = ({ s }) => <g><rect width={1920} height={1080} fill="#cfc6ae" />{Array.from({ length: 24 }, (_, i) => Array.from({ length: 8 }, (_, j) => <rect key={`${i}${j}`} x={i * 80} y={j * 70} width={80} height={70} fill="none" stroke="#b8ae96" strokeWidth={2} />))}
  <rect x={0} y={150} width={1920} height={16} fill="#8a8a8a" stroke={INK} strokeWidth={3} />{[260, 520, 1500, 1720].map((x, i) => <g key={x} transform={`translate(${x},166) rotate(${Math.sin(s * 1.5 + i) * 3})`}><line x1={0} y1={0} x2={0} y2={60} stroke="#555" strokeWidth={4} /><ellipse cx={0} cy={110} rx={60 - i * 6} ry={50 - i * 5} fill="#9a9aa0" stroke={INK} strokeWidth={4} /><rect x={-6} y={50} width={12} height={20} fill="#555" /></g>)}
  <rect x={300} y={600} width={1320} height={230} fill="#a8b0b4" stroke={INK} strokeWidth={5} /><rect x={300} y={600} width={1320} height={24} fill="#c8d0d4" stroke={INK} strokeWidth={4} /><rect x={560} y={630} width={420} height={120} rx={12} fill="#6a7a80" stroke={INK} strokeWidth={4} /><rect x={580} y={650} width={380} height={80} rx={10} fill="#8aa8b8" opacity={0.6} />
  <path d="M760,600 L760,520 Q760,490 800,490 L860,490" stroke="#8a8a8a" strokeWidth={14} fill="none" strokeLinecap="round" /><rect y={830} width={1920} height={250} fill="#6a6a64" />
  {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={700 + i * 50 + Math.sin(s * 2 + i) * 18} cy={560 - ((s * 50 + i * 40) % 220)} r={16 + i * 2} fill="#fff" opacity={0.25} />)}</g>;
const Diner2: React.FC<{ s: number }> = ({ s }) => <g><Diner s={s} />{[480, 960, 1440].map((x, i) => <g key={x}><line x1={x} y1={0} x2={x} y2={150} stroke="#222" strokeWidth={4} /><path d={`M${x - 60},150 L${x + 60},150 L${x + 40},200 L${x - 40},200Z`} fill="#2e5a3a" stroke={INK} strokeWidth={4} /><ellipse cx={x} cy={520} rx={260} ry={360} fill="#ffd98a" opacity={0.07 + 0.01 * Math.sin(s * 3 + i)} /></g>)}</g>;
const School: React.FC<{ s: number }> = ({ s }) => <g><Sky id="sch2" top="#5a6670" bot="#a8a490" /><Hills c1="#4e5e3e" c2="#3e4e30" y={620} /><Tree x={220} y={830} sc={1.2} /><Tree x={1720} y={840} sc={1.3} />
  <g transform="translate(960,820)"><Building w={820} h={400} c="#7a4232" sign="ONEIDA BAPTIST INSTITUTE" win={0.5} /></g><rect y={820} width={1920} height={260} fill="#4e5e3c" /><path d="M880,1080 L930,820 L990,820 L1060,1080Z" fill="#8a8670" />
  {Array.from({ length: 8 }, (_, i) => <ellipse key={i} cx={200 + i * 230} cy={960 + (i % 3) * 30} rx={70} ry={10} fill="#9ab0c0" opacity={0.25} />)}<Rain s={s} n={160} o={0.5} /><rect width={1920} height={1080} fill="#1a2430" opacity={0.25} /></g>;
const CoinRain: React.FC<{ s: number; t0: number }> = ({ s, t0 }) => <g>{Array.from({ length: 46 }, (_, i) => { const t = s - t0 - rnd(i) * 1.2; if (t < 0) return null; const y = -80 + t * (700 + rnd(i + 3) * 400); const x = rnd(i + 9) * 1920;
  return <g key={i} transform={`translate(${x},${y}) rotate(${t * 300 + i * 40}) scale(${0.6 + rnd(i + 5) * 0.6},${Math.abs(Math.cos(t * 6 + i)) * 0.6 + 0.4})`}><ellipse rx={34} ry={34} fill="#e8c25a" stroke={INK} strokeWidth={4} /><text textAnchor="middle" y={12} fontFamily={HEAD} fontSize={34} fill="#9a7a2a">$</text></g>; })}</g>;

// ---------- characters ----------
const KID = { age: "kid" as const, hair: "kid" as const, outfit: "tee" as const, top: "#6a86a8" };
const TEEN = { age: "teen" as const, hair: "kid" as const, outfit: "apron" as const };
const J90 = { age: "adult" as const, hair: "side" as const, outfit: "shirt90" as const, top: "#5a7090", glasses: true };
const NOW = { age: "adult" as const, hair: "silver" as const, outfit: "leather" as const };
const CHRIS = { age: "adult" as const, hair: "brownside" as const, outfit: "shirt90" as const, top: "#7a8a6a", glasses: true, skin: "#f6d6b6" };
const CURT = { age: "adult" as const, hair: "brownside" as const, outfit: "tee" as const, top: "#8a5a3a", skin: "#f4d0ac" };

type Sh = { a: number; tr?: "whip" | "flash" | "zoom" | "cut"; dir?: 1 | -1; el: (s: number) => React.ReactNode };
const SH: Sh[] = [
  // 1 — title: ghost of the future on a dark stage
  { a: 0, el: (s) => <CamV s={s} k={[[0, 960, 560, 1.25], [2.1, 960, 520, 1.05]]}><L><Stage s={s} /><g opacity={0.35 + 0.1 * Math.sin(s * 3)}><Hero s={s} x={960} y={830} sc={1.25} {...NOW} mood="smile" poses={[[0, "present"]]} /></g><rect width={1920} height={1080} fill="#0a0806" opacity={0.25} /></L>
    <Ov><text x={960} y={260} textAnchor="middle" fontFamily={TYPE} fontSize={70} fill={CREAM} letterSpacing={6}>{"IF YOU WERE BORN AS".slice(0, Math.floor(Math.max(0, s - 0.1) * 26))}</text><Big s={s} t={1.0} x={960} y={420} text="JENSEN HUANG" size={150} color="#f7e27a" /></Ov></CamV> },
  // 2 — wide bathroom, kid walks in and starts scrubbing
  { a: 2.05, tr: "whip", el: (s) => <CamV s={s} k={[[2.05, 900, 600, 1.0], [3.6, 980, 620, 1.08]]}><L><Bath2 s={s} /><g transform="translate(1260,800)"><Toilet /></g><g transform="translate(520,900)"><Bucket /></g>
    <Hero s={s} x={lerp(s, 2.05, 2.9, 760, 1060)} y={940} sc={1.0} {...KID} walk={s < 2.9} mood={[[0, "neutral"], [3.0, "tired"]]} poses={[[0, "idle"], [2.95, "scrub"]]} item={s > 2.95 ? <g transform="rotate(30)"><Brush /></g> : undefined} /></L>
    <Ov><Age s={s} t={2.3} n={9} /></Ov></CamV> },
  // 3 — close-up: tired face + brush on the bowl
  { a: 3.6, tr: "zoom", el: (s) => <CamV s={s} k={[[3.6, 1080, 560, 2.0, -2], [5.6, 1110, 560, 2.15, 1]]}><L><Bath2 s={s} /><g transform="translate(1260,800)"><Toilet /></g>
    <Hero s={s} x={1060} y={940} {...KID} mood="tired" sweat poses={[[0, "scrub"]]} look={0.8} item={<g transform="rotate(30)"><Brush /></g>} />
    {[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={1230 + Math.sin(s * 4 + i) * 40} cy={720 - ((s * 60 + i * 25) % 120)} r={6 + (i % 3) * 4} fill="#fff" stroke="#9ab" strokeWidth={2} opacity={0.8} />)}</L>
    <Ov><Callout s={s} t={4.2} x={80} y={90} title="A BOARDING SCHOOL IN KENTUCKY" size={30} /></Ov></CamV> },
  // 4 — exterior, rain, slow pan: "by mistake"
  { a: 5.55, tr: "whip", el: (s) => <CamV s={s} k={[[5.55, 820, 560, 1.12], [7.4, 1100, 540, 1.04]]}><L><School s={s} /><Hero s={s} x={lerp(s, 5.55, 7.4, 700, 860)} y={1010} sc={0.62} {...KID} walk mood="sad" poses={[[0, "idle"]]} /></L>
    <Ov><Caption s={s} t={6.0} text="Kentucky, 1972 — by mistake" /></Ov></CamV> },
  // 5 — fifteen: kitchen wide, teen at the sink
  { a: 7.35, tr: "flash", el: (s) => <CamV s={s} k={[[7.35, 960, 600, 1.0], [9.0, 900, 620, 1.1]]}><L><Kitchen2 s={s} /><g transform="translate(1300,620)"><Plates n={9} /></g><Hero s={s} x={780} y={1000} {...TEEN} mood={[[0, "neutral"], [8.3, "focus"]]} poses={[[0, "idle"], [7.9, "sink"]]} /><rect x={300} y={790} width={1320} height={130} fill="#a8b0b4" stroke={INK} strokeWidth={5} /><rect x={300} y={790} width={1320} height={20} fill="#c8d0d4" stroke={INK} strokeWidth={4} /><rect x={300} y={910} width={1320} height={14} fill="#000" opacity={0.25} /></L>
    <Ov><Age s={s} t={7.55} n={15} /></Ov></CamV> },
  // 6 — insert: plates stack wobbling, splash
  { a: 9.0, tr: "zoom", el: (s) => <CamV s={s} k={[[9.0, 1040, 620, 1.6, 3], [10.5, 1080, 610, 1.75, -1]]}><L><Kitchen2 s={s} />{Array.from({ length: 11 }, (_, i) => <ellipse key={i} cx={1240 + Math.sin(s * 9 + i * 0.6) * (i * 1.6)} cy={640 - i * 14} rx={70} ry={16} fill="#f4f1ea" stroke={INK} strokeWidth={3} />)}
    <Hero s={s} x={780} y={1000} {...TEEN} mood="focus" poses={[[0, "sink"]]} /><rect x={300} y={790} width={1320} height={130} fill="#a8b0b4" stroke={INK} strokeWidth={5} /><rect x={300} y={790} width={1320} height={20} fill="#c8d0d4" stroke={INK} strokeWidth={4} /><rect x={300} y={910} width={1320} height={14} fill="#000" opacity={0.25} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${900 + i * 30},${640} q${10},-${30 + i * 10} ${24},-${10}`} stroke="#bfe6ff" strokeWidth={5} fill="none" opacity={0.6 + 0.3 * Math.sin(s * 10 + i)} />)}</L>
    <Ov><Caption s={s} t={9.4} text="a Denny's in Oregon" /></Ov></CamV> },
  // 7 — thirty: diner booth, three founders
  { a: 10.45, tr: "whip", dir: -1, el: (s) => <CamV s={s} k={[[10.45, 960, 600, 1.08], [12.1, 960, 580, 1.0]]}><L><Diner2 s={s} />
    <Hero s={s} x={470} y={1000} sc={0.92} {...J90} mood="smile" talk poses={[[0, "idle"], [11.3, "point"]]} />
    <Hero s={s} x={1420} y={1000} sc={0.92} flip {...CHRIS} mood={[[0, "neutral"], [11.6, "smile"]]} look={-0.5} poses={[[0, "hands"]]} ph={1} />
    <Hero s={s} x={1650} y={1010} sc={0.88} flip {...CURT} mood="smile" look={-0.6} poses={[[0, "idle"], [11.8, "think"]]} ph={2} />
    <Table x={960} y={900} w={820} c="#c9b08a" /><g transform="translate(840,880)"><Mug s={s} steam /></g><g transform="translate(1130,880)"><Mug s={s} steam /></g></L>
    <Ov><Age s={s} t={10.7} n={30} /></Ov></CamV> },
  // 8 — insert: napkin sketch of a chip
  { a: 12.1, tr: "zoom", el: (s) => <CamV s={s} k={[[12.1, 960, 560, 1.0, -4], [13.9, 960, 540, 1.12, 2]]}><L><rect width={1920} height={1080} fill="#c9b08a" />{Array.from({ length: 12 }, (_, i) => <line key={i} x1={0} y1={i * 95} x2={1920} y2={i * 95 + 30} stroke="#b8a078" strokeWidth={6} opacity={0.5} />)}
    <g transform="translate(960,560) scale(2.4)"><Napkin s={s} t={12.2} /></g><g transform="translate(500,700) scale(1.6)"><Mug s={s} steam /></g>
    <g transform={`translate(${lerp(s, 12.2, 13.8, 1040, 1180)},${lerp(s, 12.2, 13.8, 470, 640)}) rotate(-35)`}><rect x={-10} y={-120} width={20} height={150} rx={6} fill="#c84a3a" stroke={INK} strokeWidth={4} /><path d="M-10,30 L0,58 L10,30Z" fill="#e8d0a0" stroke={INK} strokeWidth={3} /></g></L>
    <Ov><Caption s={s} t={12.3} text="a booth at another Denny's" /></Ov></CamV> },
  // 9 — six months to live: hourglass, red light, shake
  { a: 13.85, tr: "flash", el: (s) => <CamV s={s} k={[[13.85, 960, 560, 1.15, -3], [16.0, 960, 540, 1.0, 2]]} shake={s > 14.6 && s < 15.4 ? 6 : 0}><L><rect width={1920} height={1080} fill="#2a100c" />{Array.from({ length: 10 }, (_, i) => <polygon key={i} points={`960,540 ${960 + Math.cos(i * 0.63 + s * 0.2) * 1400},${540 + Math.sin(i * 0.63 + s * 0.2) * 1400} ${960 + Math.cos(i * 0.63 + 0.25 + s * 0.2) * 1400},${540 + Math.sin(i * 0.63 + 0.25 + s * 0.2) * 1400}`} fill="#8a2a1a" opacity={0.25} />)}
    <Dust s={s} n={40} /><g transform="translate(960,560) scale(1.9)"><Hourglass s={s} k={lerp(s, 13.85, 16, 0.55, 0.95)} /></g></L>
    <Ov><Big s={s} t={14.6} x={960} y={1000} text="6 MONTHS TO LIVE" size={100} color="#ff9a7a" /></Ov></CamV> },
  // 10 — decades later: CEO walks into the spotlight
  { a: 15.95, tr: "whip", el: (s) => <CamV s={s} k={[[15.95, 960, 600, 1.0], [17.8, 960, 580, 1.08]]}><L><Stage s={s} />
    <Hero s={s} x={lerp(s, 15.95, 17.2, 1500, 960)} y={840} sc={1.05} {...NOW} walk={s < 17.2} flip={s < 17.2} mood={[[0, "smile"], [17.2, "happy"]]} poses={[[0, "idle"], [17.25, "wave"]]} /><Crowd s={s} y={1180} n={14} bob={s > 17.2 ? 8 : 0} /></L>
    <Ov><Caption s={s} t={16.3} text="decades later…" y={120} /></Ov></CamV> },
  // 11 — close-up CEO presenting, screen glow
  { a: 17.75, tr: "zoom", el: (s) => <CamV s={s} k={[[17.75, 960, 520, 1.75, 2], [19.3, 940, 510, 1.9, -1]]}><L><Stage s={s} screen={<g><polyline points={Array.from({ length: 14 }, (_, i) => `${520 + i * 66},${520 - (i * i) * 2.2}`).join(" ")} stroke="#9cf06a" strokeWidth={8} fill="none" /></g>} />
    <Hero s={s} x={960} y={840} sc={1.05} {...NOW} mood="proud" talk poses={[[0, "present"], [18.6, "fist"]]} /></L></CamV> },
  // 12 — $5 trillion, coins rain
  { a: 19.25, tr: "flash", el: (s) => <CamV s={s} k={[[19.25, 960, 540, 1.1], [21.4, 960, 560, 1.0]]}><L><rect width={1920} height={1080} fill="#1e1610" /><circle cx={960} cy={540} r={700} fill="#f2c56a" opacity={0.12} /><CoinRain s={s} t0={19.3} /></L>
    <Ov><Counter s={s} a={19.3} b={20.6} from={0} to={5} x={960} y={600} size={190} fmt={(v) => `$${v.toFixed(v < 4.99 ? 1 : 0)} TRILLION`} color="#f7e27a" /><Caption s={s} t={19.6} text="the first company in history worth $5 trillion" y={760} size={40} /></Ov></CamV> },
  // 13 — kitchen in Thailand at night, dolly in
  { a: 21.35, tr: "whip", el: (s) => <CamV s={s} k={[[21.35, 960, 600, 1.0], [22.4, 960, 640, 1.18]]}><L><Room wall="#7a6a4e" floor="#5a3f2a" win night s={s} rain lampX={420} /><Lamp x={420} y={560} /><Table x={960} y={720} w={900} cloth="#a8784a" /><g transform="translate(960,690) scale(0.8)"><Dictionary open={0.2} /></g></L></CamV> },
  // 14 — insert: dictionary opens, words float up
  { a: 22.35, tr: "zoom", el: (s) => <CamV s={s} k={[[22.35, 960, 600, 2.0], [24.9, 960, 520, 1.6]]}><L><Room wall="#7a6a4e" floor="#5a3f2a" pattern={false} lampX={960} /><Table x={960} y={720} w={900} cloth="#a8784a" /><g transform="translate(960,690) scale(0.8)"><Dictionary open={pr(s, 22.4, 0.7)} /></g>
    <circle cx={960} cy={640} r={260} fill="#ffe2a0" opacity={0.18 * pr(s, 22.6, 0.6)} />
    {["DREAM", "FUTURE", "BRAVE", "ENGINEER", "PATIENT", "WINDOW", "HONEST", "BRIDGE", "COURAGE", "MACHINE"].map((w, i) => { const t = 23.2 + i * 0.13; const k = pr(s, t, 0.6); return k > 0 && <text key={w} x={960 + Math.sin(i * 1.9) * 260 * k} y={600 - k * (120 + (i % 3) * 50)} textAnchor="middle" fontFamily={TYPE} fontSize={26} fill={INK} opacity={Math.min(1, k * 1.4) * (1 - Math.max(0, s - 24.4))}>{w}</text>; })}</L>
    <Ov><Big s={s} t={23.3} x={960} y={200} text="10 WORDS A DAY" size={96} /></Ov></CamV> },
  // 15 — baby in Tainan
  { a: 24.85, tr: "flash", el: (s) => <CamV s={s} k={[[24.85, 960, 560, 1.0], [27.4, 960, 540, 1.12]]}><Nursery s={s} mood="happy" /><Ov><Age s={s} t={25.9} n={0} /><Callout s={s} t={26.5} x={80} y={90} title="TAINAN, TAIWAN" sub="1963" /></Ov></CamV> },
  // 16 — atlas zoom to southern Taiwan
  { a: 27.35, tr: "whip", el: (s) => <CamV s={s} k={[[27.35, 900, 520, 1.0], [28.9, MAPPTS.tainan[0], MAPPTS.tainan[1] - 30, 2.6]]}><L><AtlasMap s={s} /><g transform={`translate(${MAPPTS.tainan[0]},${MAPPTS.tainan[1]})`}><circle r={30 + ((s * 50) % 50)} fill="none" stroke={RED} strokeWidth={4} opacity={1 - ((s * 50) % 50) / 50} /><Pin label="Tainan" /></g></L></CamV> },
  // 17 — close baby: no chips, no company…
  { a: 28.85, tr: "zoom", el: (s) => <CamV s={s} k={[[28.85, 960, 520, 1.25], [30.6, 960, 500, 1.4]]}><Nursery s={s} mood="shock" g1={pr(s, 28.95, 0.35)} g2={pr(s, 29.85, 0.35)} /><Ov><Callout s={s} t={29.0} x={1250} y={860} title="NO CHIPS." from="r" /><Callout s={s} t={29.9} x={1250} y={950} title="NO COMPANY." from="r" /></Ov></CamV> },
  { a: 30.55, tr: "zoom", el: (s) => <CamV s={s} k={[[30.55, 960, 470, 1.7], [32.9, 960, 450, 1.85]]}><Nursery s={s} mood="shock" g3={pr(s, 30.7, 0.35)} /><Ov><Caption s={s} t={30.8} text="…and not a single word of English" /></Ov></CamV> },
];

export const TestV2: React.FC = () => { const f = useCurrentFrame(); const s = f / FPS;
  let i = 0; for (let k = 0; k < SH.length; k++) if (SH[k].a <= s) i = k;
  const sh = SH[i];
  return <AbsoluteFill style={{ background: "#000" }}><Fonts />
    <Tr s={s} t0={sh.a} kind={sh.tr} dir={sh.dir}>{sh.el(s)}</Tr>
    <Film f={f} />
    <Audio src={staticFile("born/jensen/vo.wav")} endAt={Math.round(TESTV2_DUR * FPS)} />
    <Audio src={staticFile("born/jensen/bed.wav")} volume={0.17} endAt={Math.round(TESTV2_DUR * FPS)} />
    {SH.filter((x) => x.tr === "whip").map((x) => <Sequence key={x.a} from={Math.max(0, Math.round((x.a - 0.08) * FPS))} durationInFrames={20}><Audio src={staticFile("sfx_foley/whoosh.wav")} volume={0.32} /></Sequence>)}
    {SH.filter((x) => x.tr === "flash").map((x) => <Sequence key={x.a} from={Math.round(x.a * FPS)} durationInFrames={30}><Audio src={staticFile("sfx_foley/pop_soft.wav")} volume={0.3} /></Sequence>)}
    <Sequence from={Math.round(14.6 * FPS)}><Audio src={staticFile("sfx_foley/boom_soft.wav")} volume={0.4} /></Sequence>
    <Sequence from={Math.round(19.3 * FPS)}><Audio src={staticFile("sfx_foley/coin_drop.wav")} volume={0.35} /></Sequence>
    <Sequence from={Math.round(19.4 * FPS)}><Audio src={staticFile("sfx_foley/kaching.wav")} volume={0.3} /></Sequence>
    <Sequence from={Math.round(22.4 * FPS)}><Audio src={staticFile("sfx_foley/paper_flip.wav")} volume={0.35} /></Sequence>
    <Sequence from={Math.round(28.95 * FPS)}><Audio src={staticFile("born/ghost.wav")} volume={0.4} /></Sequence>
    <Sequence from={Math.round(29.85 * FPS)}><Audio src={staticFile("born/ghost.wav")} volume={0.4} /></Sequence>
    <Sequence from={Math.round(30.7 * FPS)}><Audio src={staticFile("born/ghost.wav")} volume={0.4} /></Sequence>
    <Sequence from={Math.round(0.1 * FPS)}><Audio src={staticFile("sfx_foley/typewriter.wav")} volume={0.25} /></Sequence>
  </AbsoluteFill>; };
void [WARM, CYAN, Chip, Building, GhostTower, GhostABC, Sky, Hills, Tree];
