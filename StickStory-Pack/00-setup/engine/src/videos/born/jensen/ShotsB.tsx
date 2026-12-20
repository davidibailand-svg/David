// Jensen Huang — shots: Oregon → Engineer → CTA.
import React from "react";
import {
  L, Cam, push, cue, pr, lerp, rnd, INK, CREAM, RED, CYAN, TYPE, HEAD, HANDF,
  Callout, Age, Sticky, Big, Caption, Bubble, Counter, Person, PersonP, Crowd,
  Plates, Mug, Monitor, Building, Pin, Heart, Clock, Diploma, Book, Lamp,
  Room, Table, Sky, Hills, Tree, AtlasMap, MAPPTS, Route, Diner, Office, Corkboard, Polaroid,
} from "./kit";
import { sh, Shot, J_KID, J_TEEN, J_YOUNG, J_90S, LORI } from "./ShotsA";

type P = Omit<PersonP, "s" | "x" | "y">;
const pp = (s: number, x: number, y: number, base: P, extra: Partial<PersonP> = {}) => <Person s={s} x={x} y={y} {...base} {...extra} />;
const CUST = (i: number): P => ({ age: "adult", hair: (["brown", "black", "gray", "long"] as const)[i % 4], top: ["#6a5a4a", "#4a6a7a", "#7a4a4a", "#5a7a5a"][i % 4], skin: ["#f2c9a0", "#e0b088", "#c8916a", "#f4d2b0"][i % 4] });
const Campus: React.FC<{ s: number; sign: string; c?: string }> = ({ sign, c = "#9a6a4a" }) => <L><Sky id="camp" top="#9ab0c0" bot="#e8dcc0" /><Hills c1="#7a8a52" c2="#5e7038" y={680} /><Tree x={240} y={860} /><Tree x={1700} y={870} sc={1.1} />
  <g transform="translate(960,850)"><Building w={900} h={400} c={c} sign={sign} cols /></g><rect y={850} width={1920} height={230} fill="#6a7a48" /><path d="M880,1080 L930,850 L990,850 L1040,1080Z" fill="#c8b898" /></L>;
const Kids: React.FC<{ s: number; x: number }> = ({ s, x }) => <>{pp(s, x, 930, { age: "kid", hair: "black", top: "#c86a5a" }, { sc: 0.62, mood: "happy", ph: 4 })}{pp(s, x + 90, 930, { age: "kid", hair: "long", top: "#6a8ac8", skin: "#f4d2b0" }, { sc: 0.58, mood: "happy", ph: 5 })}</>;

export const shotsB = (): Shot[] => {
  const c = cue;
  return [
    // ===== CHAPTER III · OREGON =====
    sh(c("the family settles") - 0.1, (s) => <><Cam s={s} k={push(c("the family settles"), c("you go to aloha"), [1500, 400, 1.6], [1420, 360, 2.0])}><L><AtlasMap s={s} /><g transform={`translate(${MAPPTS.oneida[0]},${MAPPTS.oneida[1]})`}><Pin label="Kentucky" /></g>
      <Route s={s} a={c("the family settles")} b={c("just outside")} p0={MAPPTS.oneida} p1={MAPPTS.portland} lift={100} />{s > c("just outside") && <g transform={`translate(${MAPPTS.portland[0]},${MAPPTS.portland[1]})`}><Pin label="Portland, OR" c="#3a6a8a" /></g>}</L></Cam></>),
    sh(c("you go to aloha") - 0.1, (s) => { const sk = c("skip two grades"), g = c("you'll graduate");
      return <><Cam s={s} k={[[c("you go to aloha"), 960, 560, 1.0], [sk, 960, 560, 1.0]]}>{s < sk ? <Campus s={s} sign="ALOHA HIGH SCHOOL" c="#8a5a4a" /> : <L><Room wall="#6a7a6a" floor="#4a3a2a" pattern={false} lampX={960} />
        {[0, 1, 2, 3].map((i) => <g key={i}><rect x={420 + i * 280} y={860 - i * 110} width={280} height={i * 110 + 40} fill="#c8b898" stroke={INK} strokeWidth={4} /><text x={560 + i * 280} y={900 - i * 110} textAnchor="middle" fontFamily={TYPE} fontSize={30} fill={INK}>{["GRADE 9", "10", "11", "12"][i]}</text></g>)}
        {pp(s, lerp(s, sk + 0.3, sk + 1.3, 560, 1120), lerp(s, sk + 0.3, sk + 1.3, 820, 600), J_TEEN, { mood: "happy", pose: "cheer" })}
        {s > g && <g transform="translate(1500,420)" opacity={pr(s, g, 0.4)}><Diploma /></g>}</L>}</Cam>
        <L><Callout s={s} t={c("you go to aloha") + 0.3} x={80} y={90} title="ALOHA HIGH SCHOOL" sub="Oregon" /><Big s={s} t={sk + 0.3} x={960} y={250} text="SKIPS 2 GRADES" size={90} />{s > g && <Age s={s} t={g} n={16} />}<Caption s={s} t={g} text="graduates at 16" /></L></>; }),
    sh(c("at fifteen you get") - 0.1, (s) => { const b = c("busboy"), w = c("then to waiter");
      return <><Cam s={s} k={[[c("at fifteen you get"), 960, 560, 1.0], [b, 960, 560, 1.0], [w, 960, 560, 1.0]]}>{s < b ? <L><Room wall="#c8c0a8" floor="#7a7a7a" pattern={false} /><rect x={500} y={560} width={900} height={200} fill="#9aa4a8" stroke={INK} strokeWidth={5} /><rect x={620} y={580} width={300} height={90} rx={10} fill="#5a6a70" stroke={INK} strokeWidth={4} /><g transform="translate(1180,600)"><Plates n={8} /></g>{pp(s, 780, 860, J_TEEN, { apron: true, pose: "scrub", mood: "focus" })}</L>
        : <L><Diner s={s} night={false} />{s < w ? <>{pp(s, lerp(s, b, w, 300, 1500, (x) => x), 960, J_TEEN, { apron: true, pose: "carry", walk: true, mood: "neutral", item: <g transform="translate(-40,0)"><rect x={-80} y={-30} width={160} height={50} fill="#8a9aa0" stroke={INK} strokeWidth={4} /><g transform="translate(-30,-30) scale(0.4)"><Plates n={4} /></g></g> })}</>
          : <>{pp(s, 900, 960, J_TEEN, { apron: true, pose: "write", mood: "smile" })}{pp(s, 470, 920, CUST(0), { mood: "neutral", sc: 0.9 })}{pp(s, 1450, 920, CUST(1), { mood: "smile", flip: true, sc: 0.9, ph: 1 })}<Table x={960} y={880} w={700} c="#c9b08a" /></>}</L>}</Cam>
        <L><Age s={s} t={c("at fifteen you get")} n={15} /><Callout s={s} t={c("washing dishes")} x={80} y={90} title="DISHWASHER" />{s > b && <Callout s={s} t={b} x={80} y={180} title="→ BUSBOY" />}{s > w && <Callout s={s} t={w} x={80} y={270} title="→ WAITER" />}</L></>; }),
    sh(c("it's long shifts") - 0.1, (s) => <><Cam s={s} k={push(c("it's long shifts"), c("years later you'll say"), [960, 560, 1.0], [960, 560, 1.08])}><L><Diner s={s} night />{[0, 1, 2, 3, 4].map((i) => pp(s, 260 + i * 350, 980, CUST(i), { mood: i % 2 ? "worry" : "neutral", pose: i === 2 ? "point" : "idle", sc: 0.85, ph: i, flip: i > 2 }))}
      {pp(s, lerp(s, c("it's long shifts"), c("years later you'll say"), 200, 1700, (x) => x), 1000, J_TEEN, { apron: true, pose: "carry", walk: true, mood: "worry" })}<g transform="translate(1720,190)"><Clock s={s} speed={12} /></g></L></Cam></>),
    sh(c("years later you'll say") - 0.1, (s) => { const f = c("for someone who's");
      return <><Cam s={s} k={push(c("years later you'll say"), c("remember that denny's"), [960, 560, 1.0], [960, 540, 1.05])}><L><Diner s={s} night={false} />{pp(s, 700, 960, J_TEEN, { apron: true, mood: s > c("talk to strangers") ? "smile" : "neutral", pose: s > c("talk to strangers") ? "wave" : "idle" })}{pp(s, 1250, 940, CUST(2), { flip: true, mood: "smile", sc: 0.9 })}
        {s > f && <g opacity={0.9 * pr(s, f, 0.6)}><Person s={s} x={1000} y={900} {...J_90S} ghost pose="present" sc={1.15} /></g>}</L></Cam>
        <L><Callout s={s} t={c("never to think")} x={80} y={90} title="1. No task is beneath you" size={32} /><Callout s={s} t={c("to stay calm")} x={80} y={180} title="2. Stay calm in the rush" size={32} /><Callout s={s} t={c("talk to strangers")} x={80} y={270} title="3. Talk to strangers (even if shy)" size={32} />
          <Sticky s={s} t={c("remember that denny's")} x={1420} y={640} lines={["REMEMBER:", "that Denny's"]} w={320} /></L></>; }),
    // ===== CHAPTER IV · THE ENGINEER =====
    sh(c("years go by") - 0.1, (s) => { const a = c("years go by"), m = c("is gone");
      return <><L><Room wall="#5a4a3a" floor="#3a2a1e" pattern={false} lampX={960} /><g opacity={1 - pr(s, m - 0.6, 0.8)}>{pp(s, 960, 900, J_KID, { mood: "neutral" })}</g><g opacity={pr(s, m - 0.6, 0.8)}>{pp(s, 960, 900, J_YOUNG, { mood: "smile", pose: "wave" })}</g>
        {Array.from({ length: 14 }, (_, i) => { const k = pr(s, a + i * 0.12, 0.6); return <circle key={i} cx={960 + Math.cos(i) * 260 * k} cy={600 + Math.sin(i * 1.7) * 200 * k} r={10 * (1 - k) + 2} fill="#f7e27a" opacity={(1 - k) * 0.8} />; })}</L>
        <L><Age s={s} t={m} n={17} /></L></>; }),
    sh(c("oregon state") - 0.1, (s) => <><Cam s={s} k={push(c("oregon state"), c("freshman year"), [960, 600, 1.08], [960, 560, 1.0])}><Campus s={s} sign="OREGON STATE UNIVERSITY" c="#8a4a32" /><L>{pp(s, lerp(s, c("oregon state"), c("freshman year"), 400, 760, (x) => x), 1010, J_YOUNG, { walk: true, mood: "smile", sc: 0.8 })}</L></Cam>
      <L><Callout s={s} t={c("electrical engineering")} x={80} y={90} title="ELECTRICAL ENGINEERING" /></L></>),
    sh(c("freshman year") - 0.1, (s) => { const fy = c("five years later"), tk = c("two kids");
      return <><Cam s={s} k={[[c("freshman year"), 960, 600, 1.1], [fy, 960, 560, 1.0]]}>{s < fy ? <L><Room wall="#7a8a7a" floor="#4a4a44" pattern={false} lampX={960} /><rect x={420} y={640} width={1080} height={40} fill="#5a4a3a" stroke={INK} strokeWidth={4} /><rect x={440} y={680} width={30} height={240} fill="#5a4a3a" /><rect x={1450} y={680} width={30} height={240} fill="#5a4a3a" />
        <g transform="translate(960,620)"><Monitor s={s} kind="graph" w={260} h={170} /></g>{pp(s, 700, 960, J_YOUNG, { mood: s > c("lori mills") ? "happy" : "focus", pose: "write" })}{pp(s, 1220, 960, LORI, { mood: "smile", flip: true, pose: "point", ph: 1 })}
        {s > c("lori mills") && <g transform={`translate(960,${360 - pr(s, c("lori mills"), 1) * 40})`} opacity={pr(s, c("lori mills"), 0.5)}><Heart /></g>}</L>
        : <L><Room wall="#8a7a5a" floor="#5a3f2a" win s={s} lampX={1500} />{pp(s, 760, 930, J_YOUNG, { mood: "happy", pose: "hug" })}{pp(s, 980, 930, LORI, { mood: "happy", pose: "hug", flip: true, ph: 1 })}{s > tk && <Kids s={s} x={1200} />}
          <g transform={`translate(870,${380 + Math.sin(s * 2) * 8})`}><Heart /></g></L>}</Cam>
        <L><Callout s={s} t={c("intro lab")} x={80} y={90} title="INTRO LAB · lab partners" size={32} /><Callout s={s} t={c("lori mills")} x={1200} y={180} title="LORI MILLS" from="r" />{s > fy && <Caption s={s} t={fy + 0.3} text="married five years later · two kids" />}</L></>; }),
    sh(c("you graduate in") - 0.1, (s) => { const amd = c("at amd"), lsi = c("lsi logic"), sold = c("how a chip gets");
      return <><Cam s={s} k={[[c("you graduate in"), 960, 520, 1.0], [amd, 960, 600, 1.12], [sold, 960, 560, 1.0]]}><L><Office s={s} />{s < sold ? <><rect x={500} y={700} width={720} height={36} fill="#6e4528" stroke={INK} strokeWidth={4} /><g transform="translate(860,690)"><Monitor s={s} kind="chip" /></g>{pp(s, 620, 1000, J_YOUNG, { pose: "write", mood: "focus" })}</>
        : <><Table x={960} y={820} w={620} c="#6e4528" />{pp(s, 650, 1000, J_YOUNG, { pose: "present", mood: "smile" })}{pp(s, 1270, 1000, { age: "adult", hair: "gray", top: "#3a3a4a", tie: "#7a2a2a" }, { flip: true, mood: "smile", pose: s > sold + 1.2 ? "point" : "idle", ph: 1 })}<g transform="translate(960,790) scale(0.4)"><g><rect x={-110} y={-70} width={220} height={140} rx={12} fill="#2f3a2f" stroke={INK} strokeWidth={6} /></g></g></>}</L></Cam>
        <L><Callout s={s} t={c("nineteen eighty-four")} x={80} y={90} title="1984 · B.S. ELECTRICAL ENG." size={32} /><Callout s={s} t={c("silicon valley")} x={1180} y={620} title="SILICON VALLEY" from="r" />
          {s > amd && s < lsi + 4 && <Callout s={s} t={amd} x={80} y={190} title="AMD · microprocessor designer" size={30} />}{s > lsi && <Callout s={s} t={lsi} x={80} y={280} title="LSI LOGIC · runs a design division" size={30} />}
          {s > sold && <Caption s={s} t={sold} text="how a chip gets sold · how to turn an idea into a business" size={38} />}</L></>; }),
    sh(c("meanwhile you're working") - 0.1, (s) => { const e = c("eight years"), g = c("you graduate in nineteen ninety-two");
      return <><Cam s={s} k={push(c("meanwhile you're working"), c("you're almost thirty"), [960, 600, 1.1], [960, 560, 1.0])}><L><Room wall="#2e3444" floor="#2a2420" pattern={false} lampX={760} night win s={s} /><Table x={960} y={760} w={900} />
        <Lamp x={620} y={560} /><g transform="translate(1100,700)"><Book c="#7a2a22" /></g><g transform="translate(1120,610)"><Book c="#2a4a6a" w={140} h={100} /></g>{pp(s, 900, 960, J_YOUNG, { pose: "write", mood: "focus" })}<g transform="translate(1500,240)"><Clock s={s} speed={40} /></g>
        {s > g && <g transform="translate(960,420)" opacity={pr(s, g, 0.4)}><Diploma /></g>}</L></Cam>
        <L><Callout s={s} t={c("stanford")} x={80} y={90} title="STANFORD · M.S. Electrical Eng." size={32} /><Counter s={s} a={e - 2} b={e + 0.2} from={1} to={8} x={960} y={250} size={110} fmt={(v) => `YEAR ${Math.round(v)}`} color="#f7e27a" />{s > g && <Callout s={s} t={g} x={1300} y={880} title="GRADUATES · 1992" from="r" />}</L></>; }),
    sh(c("you're almost thirty") - 0.1, (s) => { const v = c("chips for video");
      return <><Cam s={s} k={push(c("you're almost thirty"), c("quick pause"), [960, 560, 1.0], [960, 560, 1.08])}><L><Sky id="hsk" top="#9ab0c0" bot="#e8dcc0" /><Hills y={720} /><g transform="translate(1250,880)"><Building w={560} h={300} c="#c8b088" win={0.6} /></g><rect y={880} width={1920} height={200} fill="#6a7a48" />
        {pp(s, 560, 980, J_90S, { mood: s > v ? "focus" : "smile", pose: s > v ? "think" : "idle" })}{pp(s, 760, 980, LORI, { mood: "smile", ph: 1 })}<Kids s={s} x={920} />
        {s > v && <g transform={`translate(560,${400 + Math.sin(s * 2) * 10})`} opacity={pr(s, v, 0.4)}><g transform="scale(0.8)"><rect x={-140} y={-70} width={280} height={140} rx={60} fill="rgba(120,220,255,0.15)" stroke={CYAN} strokeWidth={6} strokeDasharray="14 8" /><circle cx={-70} cy={0} r={18} fill="none" stroke={CYAN} strokeWidth={5} /><circle cx={70} cy={-14} r={12} fill="none" stroke={CYAN} strokeWidth={5} /><circle cx={100} cy={14} r={12} fill="none" stroke={CYAN} strokeWidth={5} /></g></g>}</L></Cam>
        <L><Callout s={s} t={c("a good salary")} x={1240} y={90} title="GOOD SALARY ✓" from="r" /><Callout s={s} t={c("a family")} x={1240} y={180} title="FAMILY ✓" from="r" /><Callout s={s} t={c("stable future")} x={1240} y={270} title="STABLE FUTURE ✓" from="r" /><Caption s={s} t={v} text="…chips for video games?" /></L></>; }),
    // ===== CTA =====
    sh(c("quick pause") - 0.1, (s) => { const n = c("the name with"), sub = c("hit subscribe");
      return <><L><Corkboard />
        {[["CEO #2", -6], ["FOUNDER?", 4], ["BILLIONAIRE?", -3], ["YOU DECIDE", 6]].map(([l, r], i) => { const k = pr(s, c("which ceo") + i * 0.3, 0.4); return k > 0 && <g key={i} transform={`translate(${420 + i * 360},${470}) scale(${k})`}><Polaroid label={l as string} rot={r as number} /></g>; })}
        <text x={960} y={250} textAnchor="middle" fontFamily={HEAD} fontSize={96} fill={CREAM} stroke={INK} strokeWidth={14} paintOrder="stroke" opacity={pr(s, c("quick pause"), 0.3)}>WHO'S NEXT?</text>
        {s > n && <g transform={`translate(960,${800})`} opacity={pr(s, n, 0.3)}><rect x={-330} y={-50} width={660} height={100} rx={20} fill="#fffaf0" stroke={INK} strokeWidth={4} /><g transform="translate(-260,0) scale(0.7)"><Heart /></g><text x={-200} y={18} fontFamily={HANDF} fontSize={46} fill={INK}>most likes = next episode</text></g>}
        {s > sub && <g transform={`translate(960,950) scale(${s > sub + 0.6 && s < sub + 0.8 ? 0.92 : 1})`} opacity={pr(s, sub, 0.3)}><rect x={-200} y={-46} width={400} height={92} rx={14} fill={s > sub + 0.7 ? "#6a6a6a" : RED} stroke={INK} strokeWidth={4} /><text textAnchor="middle" y={20} fontFamily={HEAD} fontSize={54} fill="#fff">{s > sub + 0.7 ? "SUBSCRIBED" : "SUBSCRIBE"}</text></g>}</L></>; }),
  ];
};
void [rnd, Mug, Crowd, Bubble, Sticky, TYPE];
