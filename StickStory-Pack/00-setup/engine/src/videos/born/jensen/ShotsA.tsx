// Jensen Huang — shots for part 1 (cold open → CTA). Global time s (seconds).
import React from "react";
import { interpolate } from "remotion";
import {
  L, Cam, push, cue, pr, lerp, clamp, rnd, INK, CREAM, RED, WARM, CYAN, TYPE, HEAD, HANDF, SEPIA,
  Callout, Age, Sticky, Stamp, Big, Caption, Bubble, Counter, Person, PersonP, Baby, Crowd,
  Dictionary, Book, Toilet, Brush, Bucket, Dumbbell, Plates, Mug, Napkin, Chip, Hourglass, Paper, Diploma, Monitor, Building, Pin, Heart, Clock, Calendar, Podium, Suitcase,
  Room, Table, Lamp, Sky, Hills, Tree, AtlasMap, MAPPTS, Route, Diner, Stage, Bathroom, Field, Dorm, Office, Corkboard, Polaroid, Rain, Dust, Plaque,
} from "./kit";

export type Shot = { t: number; el: (s: number) => React.ReactNode };
export const sh = (t: number, el: (s: number) => React.ReactNode): Shot => ({ t, el });

// ---------- cast ----------
type P = Omit<PersonP, "s" | "x" | "y">;
export const J_KID: P = { age: "kid", hair: "black", top: "#7a8aa0", pants: "#4a4a5a" };
export const BRO: P = { age: "kid", hair: "black", top: "#8a6a4a", pants: "#3a3a44", sc: 1.12 };
export const J_TEEN: P = { age: "teen", hair: "black", top: "#c9b89a", pants: "#3a3a44" };
export const J_YOUNG: P = { age: "adult", hair: "black", top: "#6a7a8a", pants: "#3a3a44" };
export const J_90S: P = { age: "adult", hair: "black", top: "#4a5a6a", pants: "#2e2e36", glasses: true };
export const J_NOW: P = { age: "adult", hair: "silver", jacket: true, pants: "#1e1e22" };
export const MOM: P = { age: "adult", hair: "bun", top: "#9a5a6a", pants: "#4a3a44" };
export const DAD: P = { age: "adult", hair: "black", top: "#5a6a5a", pants: "#3a3a3a", glasses: true, tie: "#6a3a2a" };
export const ROOMIE: P = { age: "teen", hair: "brown", top: "#5a5a4a", pants: "#2e2a26", sc: 1.3, skin: "#e8bf98" };
export const LORI: P = { age: "adult", hair: "long", top: "#a86a5a", pants: "#4a3a3a", skin: "#f4d2b0" };
const P_: React.FC<PersonP> = (p) => <Person {...p} />;
const pp = (s: number, x: number, y: number, base: P, extra: Partial<PersonP> = {}) => <P_ s={s} x={x} y={y} {...base} {...extra} />;

// ---------- local sets ----------
export const Bangkok: React.FC<{ s: number; a: number; b: number }> = ({ s, a, b }) => { const p = lerp(s, a, b, 0, 1, (x) => x);
  return <>
    <L><Sky id="bks" top="#1a2234" bot="#3d4a5c" /></L>
    <L><g transform={`translate(${-p * 160},0)`}>{Array.from({ length: 10 }, (_, i) => <rect key={i} x={i * 260 - 40} y={380 - rnd(i) * 140} width={230} height={600} fill="#26303e" />)}</g></L>
    <L><g transform={`translate(${-p * 420},0)`}>{Array.from({ length: 8 }, (_, i) => { const x = i * 380 - 60; const c = ["#7a5a4a", "#6a6a58", "#8a6a4a", "#5e6a6e"][i % 4]; return <g key={i}>
      <rect x={x} y={360} width={360} height={560} fill={c} stroke={INK} strokeWidth={4} /><rect x={x} y={360} width={360} height={560} fill="#000" opacity={0.3} />
      {[0, 1].map((r) => [0, 1, 2].map((k) => <rect key={`${r}${k}`} x={x + 30 + k * 110} y={400 + r * 130} width={80} height={90} fill={rnd(i * 9 + r * 3 + k) > 0.5 ? WARM : "#2a2a30"} stroke={INK} strokeWidth={3} />))}
      <rect x={x + 120} y={420 + (i % 2) * 40} width={60} height={220} fill={RED} stroke={INK} strokeWidth={3} /><circle cx={x + 150} cy={470 + (i % 2) * 40} r={20} fill="none" stroke="#f5e6c8" strokeWidth={5} />
      <rect x={x - 10} y={690} width={380} height={30} fill="#3a3230" stroke={INK} strokeWidth={3} /><rect x={x + 20} y={720} width={320} height={200} fill="#2a2420" stroke={INK} strokeWidth={3} /><rect x={x + 30} y={730} width={140} height={180} fill={WARM} opacity={0.55} /></g>; })}</g></L>
    <L><path d="M-50,300 Q500,360 1100,300 T2300,310" stroke={INK} strokeWidth={3} fill="none" opacity={0.7} /><rect y={900} width={1920} height={180} fill="#2b2f36" /><rect y={900} width={1920} height={8} fill="#5a6070" />
      {Array.from({ length: 8 }, (_, i) => <rect key={i} x={i * 300 - (p * 600) % 300} y={980} width={140} height={8} fill="#c9c2a0" opacity={0.5} />)}<Rain s={s} n={110} o={0.4} /></L></>; };
export const Kitchen: React.FC<{ s: number }> = ({ s }) => <L><Room wall="#7a6a4e" floor="#5a3f2a" win night s={s} rain lampX={420} /><Lamp x={420} y={560} /><Table x={960} y={720} w={900} cloth="#a8784a" /></L>;
export const Nursery: React.FC<{ s: number; mood: "happy" | "shock" | "sad"; g1?: number; g2?: number; g3?: number }> = ({ s, mood, g1 = 0, g2 = 0, g3 = 0 }) => <L>
  <Room wall="#3b4a5e" floor="#5a3f2a" win night s={s} rain lampX={330} /><Lamp x={330} y={560} />
  <g transform="translate(960,600)">
    <rect x={-235} y={-20} width={470} height={110} rx={10} fill="#6e4528" stroke={INK} strokeWidth={4} /><rect x={-220} y={70} width={440} height={40} rx={14} fill="#e9e2cf" stroke={INK} strokeWidth={4} />
    <g transform="translate(0,-10)"><Baby s={s} mood={mood} look={mood === "shock" ? 0 : -0.5} /></g>
    <rect x={-230} y={60} width={460} height={20} rx={6} fill="#8a5a36" stroke={INK} strokeWidth={4} />{Array.from({ length: 11 }, (_, i) => <rect key={i} x={-215 + i * 42} y={78} width={12} height={150} fill="#9b6a42" stroke={INK} strokeWidth={3} />)}
    <rect x={-235} y={225} width={470} height={26} rx={6} fill="#8a5a36" stroke={INK} strokeWidth={4} /><rect x={-250} y={50} width={30} height={240} rx={8} fill="#7a4c2c" stroke={INK} strokeWidth={4} /><rect x={220} y={50} width={30} height={240} rx={8} fill="#7a4c2c" stroke={INK} strokeWidth={4} /></g>
  {g1 > 0 && <g transform={`translate(700,${300 + Math.sin(s * 3) * 10}) scale(${0.6 + g1 * 0.4})`} opacity={g1}><Chip ghost /></g>}
  {g2 > 0 && <g transform={`translate(1240,${330 + Math.sin(s * 2.5) * 8}) scale(${0.6 + g2 * 0.3})`} opacity={g2}><GhostTower /></g>}
  {g3 > 0 && <g transform={`translate(960,${230 + Math.sin(s * 2.8) * 8}) scale(${0.6 + g3 * 0.4})`} opacity={g3}><GhostABC /></g>}</L>;
export const GhostTower: React.FC = () => <g fill="rgba(120,220,255,0.15)" stroke={CYAN} strokeWidth={5} strokeDasharray="14 8"><rect x={-90} y={-130} width={180} height={260} /><rect x={-50} y={-180} width={100} height={50} />{Array.from({ length: 12 }, (_, i) => <rect key={i} x={-70 + (i % 3) * 50} y={-110 + Math.floor(i / 3) * 55} width={30} height={30} />)}<text x={0} y={-146} textAnchor="middle" fontFamily={TYPE} fontSize={30} fill={CYAN} stroke="none">INC.</text></g>;
export const GhostABC: React.FC = () => <g>{["A", "B", "C"].map((l, i) => <g key={l} transform={`translate(${(i - 1) * 110},${i === 1 ? -20 : 0}) rotate(${(i - 1) * 8})`}><rect x={-45} y={-45} width={90} height={90} rx={10} fill="rgba(120,220,255,0.15)" stroke={CYAN} strokeWidth={5} strokeDasharray="12 7" /><text textAnchor="middle" y={22} fontFamily={HEAD} fontSize={62} fill={CYAN}>{l}</text></g>)}</g>;
export const Kentucky: React.FC<{ s: number; sign?: string }> = ({ s, sign = "ONEIDA BAPTIST INSTITUTE" }) => <L><Sky id="kys" top="#8a9aa4" bot="#d8ccb0" /><Hills c1="#6a7a4a" c2="#556a3a" y={600} /><Tree x={260} y={820} sc={1.1} /><Tree x={1680} y={830} sc={1.2} /><Tree x={1500} y={800} sc={0.8} />
  <g transform="translate(960,800)"><Building w={760} h={380} c="#8a4a3a" sign={sign} win={0.4} /></g><rect y={800} width={1920} height={280} fill="#6a7a48" /><path d="M900,1080 L940,800 L980,800 L1060,1080Z" fill="#b8a888" /></L>;

// ---------- shots ----------
export const shotsA = (): Shot[] => {
  const c = cue;
  return [
    // ===== COLD OPEN =====
    sh(0, (s) => <><Cam s={s} k={push(0, c("at fifteen"), [960, 560, 1.0], [900, 600, 1.12])}><L><Bathroom /><g transform="translate(1180,780)"><Toilet /></g><g transform="translate(560,860)"><Bucket /></g>
      {pp(s, 1060, 880, J_KID, { pose: "scrub", mood: "focus", item: <g transform="translate(0,-30) rotate(35)"><Brush /></g> })}</L></Cam>
      <L><Age s={s} t={c("at nine") + 0.1} n={9} /><Caption s={s} t={c("scrubbing")} text="Kentucky, 1972" /></L></>),
    sh(c("at fifteen") - 0.15, (s) => <><Cam s={s} k={push(c("at fifteen"), c("at thirty"), [960, 560, 1.05], [1000, 540, 1.15])}><L><Room wall="#c8c0a8" floor="#7a7a7a" pattern={false} /><rect x={500} y={560} width={900} height={200} fill="#9aa4a8" stroke={INK} strokeWidth={5} /><rect x={620} y={580} width={300} height={90} rx={10} fill="#5a6a70" stroke={INK} strokeWidth={4} />
      <g transform="translate(1180,600)"><Plates n={7} /></g>{pp(s, 780, 860, J_TEEN, { apron: true, pose: "scrub", mood: "neutral" })}{[0, 1, 2].map((i) => <circle key={i} cx={700 + i * 60 + Math.sin(s * 3 + i) * 10} cy={520 - ((s * 40 + i * 30) % 120)} r={14} fill="#fff" opacity={0.4} />)}</L></Cam>
      <L><Age s={s} t={c("at fifteen") + 0.1} n={15} /><Caption s={s} t={c("washing dishes")} text="a Denny's in Oregon" /></L></>),
    sh(c("at thirty") - 0.15, (s) => <><Cam s={s} k={push(c("at thirty"), c("watch it"), [960, 560, 1.0], [960, 600, 1.1])}><L><Diner s={s} />{pp(s, 470, 900, J_90S, { pose: "point", mood: "smile", sc: 0.95 })}{pp(s, 1450, 900, { ...J_YOUNG, hair: "brown", glasses: true, top: "#4a6a8a" }, { flip: true, sc: 0.95, mood: "smile", ph: 1 })}{pp(s, 1640, 920, { ...J_YOUNG, top: "#7a5a3a" }, { flip: true, sc: 0.9, mood: "neutral", ph: 2 })}
      <Table x={960} y={860} w={760} c="#c9b08a" /><g transform="translate(860,840)"><Mug s={s} steam /></g><g transform="translate(1080,820)"><Napkin s={s} t={c("start a company")} /></g></L></Cam>
      <L><Age s={s} t={c("at thirty") + 0.1} n={30} /></L></>),
    sh(c("watch it") - 0.1, (s) => <><L><rect width={1920} height={1080} fill="#2a1410" /><Dust s={s} /><g transform="translate(960,560) scale(1.5)"><Hourglass s={s} k={lerp(s, c("watch it"), c("decades later"), 0.3, 0.92)} /></g>
      <Big s={s} t={c("six months")} x={960} y={1010} text="6 MONTHS TO LIVE" size={92} color="#ff9a7a" /></L></>),
    sh(c("decades later") - 0.1, (s) => <><Cam s={s} k={push(c("decades later"), c("and it all starts"), [960, 540, 1.0], [960, 560, 1.06])}><L><Stage s={s} />{pp(s, 960, 820, J_NOW, { pose: "present", mood: "happy" })}<Crowd s={s} y={1150} n={14} /></L></Cam>
      <L><Counter s={s} a={c("worth five trillion") - 0.6} b={c("worth five trillion") + 1.2} from={0} to={5} x={960} y={260} size={130} fmt={(v) => `$${v.toFixed(v < 4.99 ? 1 : 0)} TRILLION`} color="#f7e27a" /><Caption s={s} t={c("first company in history")} text="first company in history worth $5 trillion (Oct 2025)" y={380} size={36} /></L></>),
    sh(c("and it all starts") - 0.1, (s) => <><Cam s={s} k={push(c("and it all starts"), c("but right now"), [960, 640, 1.2], [960, 620, 1.35])}><Kitchen s={s} /><L><g transform="translate(960,690)"><Dictionary open={pr(s, c("a dictionary"), 0.8)} /></g>
      {["DREAM", "FUTURE", "BRAVE"].map((w, i) => { const k = pr(s, c("ten words") + i * 0.25, 0.5); return k > 0 && <text key={w} x={960 + (i - 1) * 170} y={560 - k * 90} textAnchor="middle" fontFamily={TYPE} fontSize={34} fill={INK} opacity={k}>{w}</text>; })}</L></Cam></>),
    // ===== BABY =====
    sh(c("but right now") - 0.1, (s) => <><Cam s={s} k={[[c("but right now"), 960, 560, 1.0], [c("no chips"), 960, 520, 1.25], [c("you're born on") + 0.1, 960, 520, 1.3]]}><Nursery s={s} mood={s > c("no chips") ? "shock" : "happy"} g1={pr(s, c("no chips"), 0.35)} g2={pr(s, c("no company"), 0.35)} g3={pr(s, c("not a single word"), 0.35)} /></Cam>
      <L><Age s={s} t={c("a baby") - 0.2} n={0} /><Callout s={s} t={c("in tainan")} x={80} y={90} title="TAINAN, TAIWAN" /></L></>),
    // ===== PROLOGUE: family =====
    sh(c("you're born on"), (s) => <><Cam s={s} k={push(c("you're born on"), c("your dad"), [960, 560, 1.0], [960, 580, 1.08])}><Nursery s={s} mood="happy" /></Cam>
      <L><Age s={s} t={c("you're born on")} n={0} /><Callout s={s} t={c("february")} x={80} y={90} title="FEBRUARY 17, 1963" sub="Tainan, Taiwan" /><Sticky s={s} t={c("your name")} x={1380} y={560} lines={["NAME:", "Jen-Hsun Huang"]} w={360} /></L></>),
    sh(c("your dad") - 0.1, (s) => <><Cam s={s} k={push(c("your dad"), c("it's a middle-class"), [960, 560, 1.0], [960, 560, 1.05])}><L><Room wall="#8a7a5a" floor="#5a3f2a" win s={s} lampX={960} />
      <rect x={1180} y={300} width={420} height={260} fill="#2e3a2e" stroke="#6e4528" strokeWidth={14} /><text x={1390} y={400} textAnchor="middle" fontFamily={HANDF} fontSize={52} fill={CREAM}>A B C</text><text x={1390} y={480} textAnchor="middle" fontFamily={HANDF} fontSize={44} fill={CREAM}>1 + 1 = 2</text>
      {pp(s, 640, 900, DAD, { pose: "hold", mood: "smile" })}<g transform="translate(640,620)"><path d="M-20,-60 L20,-60 L20,-20 L50,40 L-50,40 L-20,-20Z" fill="rgba(160,220,180,0.6)" stroke={INK} strokeWidth={4} /><path d="M-40,20 L40,20 L50,40 L-50,40Z" fill="#6ac08a" /></g>
      {pp(s, 1180, 900, MOM, { pose: "point", mood: "smile", flip: true, ph: 1.2 })}</L></Cam>
      <L><Callout s={s} t={c("your dad") + 0.2} x={300} y={110} title="DAD: chemical engineer" size={32} /><Callout s={s} t={c("your mom")} x={1100} y={110} title="MOM: teacher" size={32} from="r" /></L></>),
    sh(c("it's a middle-class") - 0.1, (s) => <><Cam s={s} k={push(c("it's a middle-class"), c("the taiwan you're"), [960, 600, 1.15], [960, 560, 1.0])}><L><Room wall="#7a6a4e" floor="#5a3f2a" s={s} lampX={960} /><Table x={960} y={760} w={1100} />
      <g transform="translate(700,700)"><Book c="#4a5a7a" /></g><g transform="translate(720,600)"><Book c="#7a3a2a" w={130} h={150} /></g><g transform="translate(980,660) rotate(-6)"><Paper title="EXAM" lines={4} w={240} h={260} /><text x={60} y={-40} fontFamily={HEAD} fontSize={60} fill={RED}>A+</text></g>
      {pp(s, 1300, 880, J_KID, { pose: "write", mood: "focus", flip: true, sc: 0.9 })}</L></Cam>
      <L><Callout s={s} t={c("books")} x={140} y={120} title="BOOKS" /><Callout s={s} t={c("exams")} x={140} y={210} title="EXAMS" /><Callout s={s} t={c("and discipline")} x={140} y={300} title="DISCIPLINE" /></L></>),
    // ===== Taiwan context =====
    sh(c("the taiwan you're") - 0.1, (s) => { const z = c("personal computers"), t2 = c("tsmc"), t3 = c("manufacture the chips");
      return <><Cam s={s} k={[[c("the taiwan you're"), 600, 470, 1.6], [z, 620, 470, 2.0], [t3, 960, 500, 1.0], [c("for your first few"), 900, 480, 1.05]]}><L><AtlasMap s={s} /><g transform={`translate(${MAPPTS.tainan[0]},${MAPPTS.tainan[1]})`}><Pin label="Taiwan, 1963" /></g>
        {s > z && <g transform={`translate(700,330) scale(${0.4 * pr(s, z, 0.4)})`} opacity={pr(s, z, 0.4)}><g opacity={0.9}><rect x={-160} y={-240} width={320} height={240} rx={18} fill="rgba(120,220,255,0.15)" stroke={CYAN} strokeWidth={6} strokeDasharray="14 8" /><text textAnchor="middle" y={-100} fontFamily={TYPE} fontSize={40} fill={CYAN}>PC?</text></g></g>}
        {s > t3 && <g transform={`translate(${MAPPTS.tainan[0] + 10},${MAPPTS.tainan[1] - 120}) scale(0.5)`} opacity={pr(s, t3, 0.4)}><Chip ghost label="TAIWAN" /></g>}
        {s > t3 && <path d={`M${MAPPTS.tainan[0]},${MAPPTS.tainan[1]} Q${960},${200} ${MAPPTS.sanjose[0]},${MAPPTS.sanjose[1]}`} stroke={CYAN} strokeWidth={5} strokeDasharray="14 10" fill="none" opacity={pr(s, t3 + 0.5, 0.6)} />}</L></Cam>
        <L><Callout s={s} t={z} x={80} y={90} title="NO PERSONAL COMPUTERS YET" size={32} /><Sticky s={s} t={t2} x={1380} y={120} lines={["TSMC", "founded 1987", "in Taiwan"]} w={340} />
          <Caption s={s} t={t3} text="TSMC will one day manufacture NVIDIA's chips" /></L></>; }),
    // ===== early family =====
    sh(c("for your first few") - 0.1, (s) => <><Cam s={s} k={push(c("for your first few"), c("much bigger"), [960, 600, 1.1], [960, 580, 1.0])}><L><Room wall="#8a7a5a" floor="#5a3f2a" win s={s} lampX={1500} />
      {pp(s, 600, 900, DAD, { mood: "smile" })}{pp(s, 820, 900, MOM, { mood: "happy", pose: "hug", ph: 1 })}{pp(s, 1080, 900, BRO, { mood: "happy", pose: "wave", ph: 2 })}{pp(s, 1280, 900, J_KID, { mood: "happy", sc: 0.72, ph: 3 })}</L></Cam>
      <L><Callout s={s} t={c("older brother")} x={1100} y={120} title="BIG BROTHER" from="r" /></L></>),
    sh(c("much bigger") - 0.3, (s) => <><Cam s={s} k={push(c("much bigger") - 0.3, c("when you're about five"), [600, 470, 2.2], [960, 520, 1.0])}><L><AtlasMap s={s} /><g transform={`translate(${MAPPTS.tainan[0]},${MAPPTS.tainan[1]})`}><circle r={40 + ((s * 60) % 60)} fill="none" stroke={RED} strokeWidth={4} opacity={1 - ((s * 60) % 60) / 60} /><Pin label="Tainan" /></g></L></Cam></>),
    // ===== CHAPTER I · THAILAND =====
    sh(c("when you're about five") - 0.1, (s) => <><Cam s={s} k={push(c("when you're about five"), c("new country"), [700, 500, 1.6], [520, 520, 1.5])}><L><AtlasMap s={s} /><g transform={`translate(${MAPPTS.tainan[0]},${MAPPTS.tainan[1]})`}><Pin label="Taiwan" /></g>
      <Route s={s} a={c("the family moves") } b={c("for your dad's")} p0={MAPPTS.tainan} p1={MAPPTS.bangkok} lift={90} />{s > c("for your dad's") && <g transform={`translate(${MAPPTS.bangkok[0]},${MAPPTS.bangkok[1]})`}><Pin label="Thailand" /></g>}</L></Cam>
      <L><Age s={s} t={c("about five")} n={5} /></L></>),
    sh(c("new country") - 0.1, (s) => <><Bangkok s={s} a={c("new country")} b={c("what you do understand")} /><L>{pp(s, 900, 1000, J_KID, { mood: "worry", look: -0.5 })}<g transform="translate(1060,960)"><Suitcase /></g>{pp(s, 700, 1000, MOM, { mood: "smile", ph: 1 })}
      <Bubble s={s} t={c("too little")} x={1080} y={560} text="?" size={80} think /><Callout s={s} t={c("new country")} x={80} y={90} title="THAILAND" sub="late 1960s" /></L><L><Age s={s} t={c("new country")} n={5} /></L></>),
    // dictionary routine
    sh(c("what you do understand") - 0.1, (s) => { const tw = c("ten random words");
      return <><Cam s={s} k={[[c("what you do understand"), 960, 560, 1.0], [tw, 960, 600, 1.12], [c("ten words every"), 960, 560, 1.0]]}><Kitchen s={s} /><L>
        {pp(s, 1300, 900, MOM, { pose: "hold", mood: s > c("couldn't hold") ? "worry" : "smile", flip: true, item: <g transform="translate(-60,10) scale(0.6)"><Dictionary open={pr(s, c("she opens"), 0.6)} /></g> })}
        {pp(s, 640, 910, BRO, { mood: "focus", ph: 1 })}{pp(s, 820, 920, J_KID, { mood: "focus", pose: s > c("spell them") ? "write" : "idle", ph: 2 })}
        {["ELEPHANT", "ENGINEER", "COURAGE", "FUTURE", "WINDOW", "PATIENT", "DREAM", "MACHINE", "HONEST", "BRIDGE"].map((w, i) => { const t = tw + 0.15 + i * 0.32, k = pr(s, t, 0.45); return k > 0 && <g key={w} transform={`translate(${380 + (i % 5) * 300},${150 + Math.floor(i / 5) * 90 + (1 - k) * 40})`} opacity={k}><rect x={-120} y={-40} width={240} height={60} rx={8} fill={CREAM} stroke={INK} strokeWidth={3} /><text textAnchor="middle" y={2} fontFamily={TYPE} fontSize={30} fill={INK}>{w}</text></g>; })}</L></Cam>
        <L><Counter s={s} a={tw} b={tw + 3.3} from={0} to={10} x={1700} y={1000} size={80} fmt={(v) => `${Math.round(v)}/10`} /><Callout s={s} t={c("she doesn't speak")} x={80} y={900} title="She didn't speak English herself" size={30} /></L></>; }),
    sh(c("ten words every") - 0.1, (s) => <><L><rect width={1920} height={1080} fill="#3a2a1e" />{Array.from({ length: 6 }, (_, i) => { const t = c("ten words every") + i * 0.35; const k = pr(s, t, 0.3); return <g key={i} transform={`translate(${960 + (i - 2.5) * 40},${560}) rotate(${(i - 2.5) * 4})`} opacity={i === 5 ? 1 : 1 - k * 0.9}><Calendar text={`DAY ${i + 1}`} sub="10 WORDS" /></g>; })}
      {pp(s, 1500, 960, MOM, { mood: "worry", flip: true })}<Bubble s={s} t={c("couldn't hold")} x={1340} y={560} text="…?" size={60} think /></L></>),
    // impossible → pieces
    sh(c("what's interesting") - 0.1, (s) => { const b = c("broken into"), h = c("how hard can");
      return <><L><Room wall="#5a4a3a" floor="#3a2a1e" pattern={false} lampX={960} />
        {Array.from({ length: 10 }, (_, i) => { const k = pr(s, b + 0.2, 0.8); const dx = ((i % 5) - 2) * 150 * k, dy = (Math.floor(i / 5) - 0.5) * 140 * k + k * 80; const done = s > c("tackled") + i * 0.18;
          return <g key={i} transform={`translate(${960 + ((i % 5) - 2) * 100 + dx},${520 + (Math.floor(i / 5) - 0.5) * 100 + dy})`}><rect x={-48} y={-48} width={96} height={96} fill={done ? "#9ab87a" : "#8a8070"} stroke={INK} strokeWidth={4} />{done && <path d="M-22,0 L-6,18 L24,-18" stroke={INK} strokeWidth={8} fill="none" />}</g>; })}
        {s < b + 0.25 && <text x={960} y={330} textAnchor="middle" fontFamily={HEAD} fontSize={70} fill={CREAM} stroke={INK} strokeWidth={10} paintOrder="stroke">IMPOSSIBLE</text>}
        {pp(s, 340, 940, J_KID, { mood: s > c("tackled") ? "happy" : "focus", pose: s > c("tackled") ? "point" : "think" })}</L>
        <L><Big s={s} t={h} x={960} y={200} text="“HOW HARD CAN IT BE?”" size={96} color="#f7e27a" /><Sticky s={s} t={c("remember those ten")} x={1440} y={700} lines={["REMEMBER:", "10 words a day"]} w={340} /></L></>; }),
    sh(c("but thailand in those") - 0.1, (s) => <><Bangkok s={s} a={c("but thailand in those")} b={c("your parents make") + 1} /><L><Callout s={s} t={c("the vietnam war")} x={80} y={90} title="VIETNAM WAR ERA" /><Callout s={s} t={c("political unrest")} x={80} y={190} title="POLITICAL UNREST" /></L></>),
    sh(c("your parents make") - 0.1, (s) => { const w = c("while they stay");
      return <><Cam s={s} k={push(c("your parents make"), c("you're nine when"), [960, 580, 1.08], [960, 560, 1.0])}><L><Room wall="#6a5a48" floor="#4a3a2a" win night rain s={s} lampX={1500} />
        {pp(s, 1300, 900, DAD, { mood: "sad", flip: true })}{pp(s, 1500, 900, MOM, { mood: "sad", flip: true, pose: s > w ? "wave" : "idle", ph: 1 })}
        {pp(s, lerp(s, w, w + 4, 760, 260, (x) => x), 920, BRO, { mood: "worry", walk: s > w, ph: 2 })}{pp(s, lerp(s, w, w + 4, 560, 60, (x) => x), 930, J_KID, { mood: "sad", walk: s > w, ph: 3 })}
        <g transform={`translate(${lerp(s, w, w + 4, 860, 360, (x) => x)},930)`}><Suitcase /></g><g transform={`translate(${lerp(s, w, w + 4, 470, -30, (x) => x)},940) scale(0.8)`}><Suitcase c="#5a6a7a" /></g></L></Cam>
        <L><Callout s={s} t={c("to america")} x={80} y={90} title="SENT TO AMERICA — ALONE" /></L></>; }),
    // ===== CHAPTER II · KENTUCKY =====
    sh(c("you're nine when") - 0.1, (s) => { const u = c("tacoma"), bs = c("a boarding school", c("you're nine when")), on = c("oneida");
      return <><Cam s={s} k={[[c("you're nine when"), 900, 480, 1.0], [u, 1100, 420, 1.15], [bs, 1500, 380, 1.5], [c("prestigious school") + 1, 1520, 400, 1.6]]}><L><AtlasMap s={s} /><g transform={`translate(${MAPPTS.bangkok[0]},${MAPPTS.bangkok[1]})`}><Pin label="Thailand" /></g>
        <Route s={s} a={c("you land") - 1.5} b={u} p0={MAPPTS.bangkok} p1={MAPPTS.tacoma} lift={260} />{s > u && <g transform={`translate(${MAPPTS.tacoma[0]},${MAPPTS.tacoma[1]})`}><Pin label="Tacoma, WA" c="#3a6a8a" /></g>}
        <Route s={s} a={on - 1} b={on + 0.6} p0={MAPPTS.tacoma} p1={MAPPTS.oneida} lift={80} />{s > on && <g transform={`translate(${MAPPTS.oneida[0]},${MAPPTS.oneida[1]})`}><Pin label="Oneida, KY" /></g>}</L></Cam>
        <L><Age s={s} t={c("you're nine")} n={9} /><Callout s={s} t={c("an uncle")} x={80} y={90} title="PLAN: live with an uncle" size={32} />{s > c("prestigious school") && <g transform="translate(1400,760)" opacity={pr(s, c("prestigious school"), 0.4)}><g transform="scale(0.5)"><g fill="rgba(120,220,255,0.15)" stroke={CYAN} strokeWidth={6} strokeDasharray="14 8"><rect x={-260} y={-300} width={520} height={300} /><path d="M-300,-300 L0,-440 L300,-300Z" /><rect x={-40} y={-120} width={80} height={120} /></g></g><text textAnchor="middle" y={60} fontFamily={TYPE} fontSize={34} fill={CYAN}>“prestigious”?</text></g>}</L></>; }),
    sh(c("it's not") - 0.05, (s) => <><Cam s={s} k={push(c("it's not"), c("you're the smallest"), [960, 560, 1.15], [960, 540, 1.0])}><Kentucky s={s} /></Cam>
      <L><Caption s={s} t={c("a religious school")} text="took in many kids with behavior problems back then" y={1000} size={38} /></L></>),
    sh(c("you're the smallest") - 0.1, (s) => <><Cam s={s} k={push(c("you're the smallest"), c("and yet something"), [960, 560, 1.0], [1000, 520, 1.12])}><L><Dorm s={s} />{pp(s, 820, 930, J_KID, { mood: "worry", look: 0.6 })}{pp(s, 1160, 930, ROOMIE, { mood: s > c("toughest") ? "focus" : "neutral", pose: "hands", flip: true, ph: 1 })}</L></Cam>
      <L><Callout s={s} t={c("barely speak")} x={300} y={130} title="AGE 9 · barely speaks English" size={30} /><Callout s={s} t={c("your roommate is")} x={1100} y={130} title="ROOMMATE · AGE 17" size={30} from="r" /><Caption s={s} t={c("toughest kid")} text="“the toughest kid in the whole school”" /></L></>),
    sh(c("and yet something") - 0.1, (s) => { const lw = c("lift weights"), d = c("making a deal");
      return <><Cam s={s} k={[[c("and yet something"), 960, 600, 1.1], [lw, 960, 560, 1.0], [d, 980, 580, 1.08]]}><L><Dorm s={s} />
        {pp(s, 820, 930, J_KID, { mood: s > lw ? "focus" : "smile", pose: s > lw && s < d ? "lift" : s > d ? "point" : "hold", item: s > lw && s < d ? <Dumbbell /> : undefined })}
        {s < lw && <g transform="translate(980,700)"><Book c="#3a5a3a" w={150} h={110} /></g>}
        {pp(s, 1160, 930, ROOMIE, { mood: s > lw ? "happy" : "focus", pose: s > d ? "point" : s > lw ? "cheer" : "idle", flip: true, ph: 1 })}</L></Cam>
        <L><Callout s={s} t={c("help him")} x={80} y={90} title="YOU TEACH HIM TO READ" size={32} /><Callout s={s} t={lw - 0.4} x={80} y={180} title="HE TEACHES YOU TO LIFT" size={32} /><Caption s={s} t={c("as the story's")} text="(as the story is often told)" y={1040} size={30} /><Big s={s} t={d} x={960} y={330} text="DEAL!" size={110} /></L></>; }),
    sh(c("meanwhile every student") - 0.1, (s) => <><Cam s={s} k={push(c("meanwhile every student"), c("your older brother goes"), [1000, 600, 1.2], [960, 560, 1.0])}><L><Bathroom /><g transform="translate(1180,780)"><Toilet /></g><g transform="translate(560,860)"><Bucket /></g>{pp(s, 1060, 880, J_KID, { pose: "scrub", mood: "neutral", item: <g transform="translate(0,-30) rotate(35)"><Brush /></g> })}</L></Cam>
      <L><Callout s={s} t={c("cleaning the school")} x={80} y={90} title="CHORE: the school bathrooms" sub="every day" /></L></>),
    sh(c("your older brother goes") - 0.1, (s) => <><Cam s={s} k={push(c("your older brother goes"), c("but here's the part"), [960, 600, 1.1], [900, 560, 1.0])}><L><Field s={s} />{pp(s, lerp(s, c("your older brother goes"), c("but here's the part"), 1300, 900, (x) => x), 960, BRO, { pose: "carry", mood: "worry", walk: true, flip: true })}</L></Cam>
      <L><Callout s={s} t={c("tobacco farm")} x={80} y={90} title="BROTHER: works on a tobacco farm" size={30} /><Caption s={s} t={c("these are tough")} text="two kids, alone, in a country they don't know" /></L></>),
    sh(c("but here's the part") - 0.1, (s) => { const j = c("you'll joke"), dn = c("donate two million");
      return <><Cam s={s} k={[[c("but here's the part"), 960, 560, 1.0], [j, 960, 620, 1.05], [dn - 0.1, 960, 600, 1.0]]}><L><Stage s={s} /><g transform="translate(960,800)"><Podium label="" /></g>{pp(s, 960, 660, J_NOW, { pose: s > j ? "wave" : "present", mood: s > j ? "laugh" : "smile", sc: 0.85 })}<Crowd s={s} y={1150} n={14} bob={s > j + 1.5 ? 10 : 0} /></L></Cam>
        <L><Bubble s={s} t={c("you loved it")} x={1380} y={300} text={"I loved the time\nI was there."} size={40} tail="l" />{s > j && <Bubble s={s} t={j + 0.4} x={560} y={300} text={"More bathrooms than\nall of you combined!"} size={38} tail="r" />}</L></>; }),
    sh(c("donate two million") - 0.15, (s) => <><Cam s={s} k={push(c("donate two million"), c("about two years after"), [960, 560, 1.0], [960, 540, 1.06])}><Kentucky s={s} sign={s > c("huang hall") ? "HUANG HALL" : "ONEIDA BAPTIST INSTITUTE"} /></Cam>
      <L><Counter s={s} a={c("two million")} b={c("two million") + 1.2} from={0} to={2000000} x={960} y={250} size={110} fmt={(v) => `$${Math.round(v).toLocaleString("en-US")}`} color="#f7e27a" />{s > c("huang hall") && <Stamp s={s} t={c("huang hall")} x={960} y={420} text="HUANG HALL" color="#3a6a3a" rot={-4} size={70} />}
        <Sticky s={s} t={c("remember those bathrooms")} x={1440} y={680} lines={["REMEMBER:", "the bathrooms"]} w={330} /></L></>),
    sh(c("about two years after") - 0.1, (s) => { const h = c("pull them out");
      return <><Cam s={s} k={push(c("about two years after"), c("the family settles"), [960, 600, 1.1], [960, 580, 1.0])}><Kentucky s={s} /><L>
        {pp(s, lerp(s, c("about two years after"), h, 1900, 1180, (x) => x), 1000, DAD, { walk: s < h, mood: "worry", flip: true })}{pp(s, lerp(s, c("about two years after"), h, 2080, 1360, (x) => x), 1000, MOM, { walk: s < h, mood: s > h ? "happy" : "worry", flip: true, pose: s > h ? "hug" : "idle", ph: 1 })}
        {pp(s, 760, 1000, BRO, { mood: s > h ? "happy" : "neutral", pose: s > h ? "cheer" : "idle", ph: 2 })}{pp(s, 940, 1000, J_KID, { mood: s > h ? "happy" : "neutral", pose: s > h ? "hug" : "idle", ph: 3 })}</L></Cam>
        <L><Caption s={s} t={c("this time")} text="this time, the family stays together" /></L></>; }),
  ];
};
// keep tree-shaker quiet about unused imports in some builds
void [interpolate, clamp, SEPIA, Heart, Clock, Diploma, Monitor, Office, Corkboard, Polaroid, Plaque, Sky, Hills, Tree, Stamp, Chip, Paper];
