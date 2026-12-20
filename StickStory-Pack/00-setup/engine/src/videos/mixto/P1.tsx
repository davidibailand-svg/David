// "8 Machines That Work While You Sleep" — PART 1 (intro + machines 1–4 + break). MIXED format.
// No music, no transition SFX. Cut/camera change every ~2–4 s, every image a different move.
import React from "react";
import { AbsoluteFill, Audio, useCurrentFrame, staticFile, interpolate, Sequence } from "remotion";
import W from "./p1/words.json";
import {
  makeCue, Flow, Photo, Clip, Mv, Fx, Cam, Board, Layer, INK, S, pop, pr, Coin, Label, Cross, Check, Clock,
  Kiosk, Jug, BarIcon, Battery, Rocket, Lockers, Chair, PennyMachine, Penny, Van, Phone, Card, CoinBurst, Big, ClockLbl, DActor, Chip, Donut, TitleCard, FY, clamp, eio,
} from "./mixkit";
import { WARP1, setES, translateDom } from "./es";
import { getBox, BOX0, BOX1 } from "./BoxES";

const FPS = 30; export const P1_DUR = 511.5;
const cue = makeCue(W as [string, number, number][]);
const I = (c: string) => `mixto/p1/${c}`;
type Sh = { a: number; tr?: "whip" | "flash" | "cut"; el: (s: number, b: number) => React.ReactNode };

// ---------- build the shot list with a running cursor (cues always searched forward) ----------
const build = (): Sh[] => {
  let cur = 0; const at = (ph: string) => (cur = cue(ph, cur));
  const L: Sh[] = [];
  const img = (ph: string | number, src: string, mv: Mv, o: { fx?: Fx; focus?: [number, number, number]; tr?: Sh["tr"] } = {}) => { const a = typeof ph === "number" ? ph : at(ph); L.push({ a, tr: o.tr ?? "whip", el: (s, b) => <Flow s={s} a={a} b={b} src={src} mv={mv} fx={o.fx} focus={o.focus} /> }); };
  const photo = (ph: string, src: string, mv: Mv, focus?: [number, number, number]) => { const a = at(ph); L.push({ a, tr: "cut", el: (s, b) => <Photo s={s} a={a} b={b} src={src} mv={mv} focus={focus} /> }); };
  const clip = (ph: string, src: string, from: number, cropY: number) => { const a = at(ph); L.push({ a, tr: "cut", el: (s, b) => <Clip s={s} a={a} b={b} src={src} from={from} cropY={cropY} /> }); };
  const st = (ph: string, el: (s: number, a: number, b: number) => React.ReactNode) => { const a = at(ph); L.push({ a, tr: "flash", el: (s, b) => el(s, a, b) }); };
  const cam = (a: number, b: number, z0 = 1.08, z1 = 1.0, x0 = 960, x1 = 960) => [{ t: a, x: x0, y: 560, z: z0 }, { t: b, x: x1, y: 540, z: z1 }];

  // ===================== INTRO =====================
  img(0, "mixto/flow1.jpg", "reveal", { fx: "dust", tr: "cut" });
  img("the lights are off", "mixto/flow2.jpg", "panR", { fx: "flicker" });
  img("and in a corner", "mixto/flow1.jpg", "punch", { fx: "glow", focus: [-300, -130, 1.7], tr: "cut" });
  st("a machine just collected", (s, a, b) => <Cam keys={cam(a, b)}><Board s={s} c1="#2a3a6a" c2="#0e1430" /><Layer>
    <g transform={`translate(960,${FY - 40}) scale(1.75)`}><Kiosk s={s} c="#ff9a3d" /></g><CoinBurst s={s} t={a + 0.2} x={960} y={FY - 480} />
    <Big s={s} t={a + 0.4} x={960} y={300} text="$10" size={190} /><ClockLbl s={s} t={a + 0.1} x={360} y={430} label="3:00 AM" />
    <Chip s={s} t={a + 1.4} x={1560} y={560} text="0 EMPLOYEES" c="#e8344a" /></Layer></Cam>);
  img("at a gas station in arizona", "mixto/flow3.jpg", "diag", { fx: "glow" });
  clip("someone fills five jugs", "mixto/real1.mp4", 2, 300);
  st("at eleven at night", (s, a, b) => <Cam keys={cam(a, b, 1.06)}><Board s={s} c1="#1f6aa5" c2="#0a2440" /><Layer>
    {[0, 1, 2, 3, 4].map((i) => s > a + i * 0.2 && <g key={i} transform={`translate(${520 + i * 220},${FY - 40}) scale(${1.45 * pop(s, a + i * 0.2)})`}><Jug /></g>)}
    <Big s={s} t={a} x={900} y={330} text={`${Math.min(5, Math.max(1, Math.floor((s - a) / 0.2) + 1))} JUGS`} size={110} c="#fff" /><ClockLbl s={s} t={a + 0.3} x={1640} y={360} label="11:00 PM" /></Layer></Cam>);
  img("and at a bar in austin", "mixto/flow4.jpg", "arc", { fx: "glow" });
  st("they rented three hours", (s, a, b) => { const k = interpolate(s, [a + 0.3, a + 1.8], [0, 1], { ...clamp, easing: eio });
    return <Cam keys={cam(a, b, 1.06)}><Board s={s} c1="#6a3a8a" c2="#1e0e30" /><Layer>
      <g transform={`translate(380,${FY - 40}) scale(1.45)`}><BarIcon c="#c98a4a" /></g><g transform={`translate(1540,${FY - 40}) scale(1.45)`}><BarIcon c="#7a9a5a" /></g>
      <path d={`M460,${FY - 330} Q960,${FY - 620} 1460,${FY - 330}`} stroke="#fff" strokeWidth={6} strokeDasharray="18 14" fill="none" opacity={0.8} />
      <g transform={`translate(${460 + 1000 * k},${FY - 330 - Math.sin(k * Math.PI) * 290}) scale(1.7) rotate(${k * 360})`}><Battery /></g>
      <Big s={s} t={a + 0.5} x={960} y={250} text="3 HOURS" size={110} c="#fff" /><g transform={`translate(380,${FY + 40})`}><Label text="BAR 1" size={52} /></g><g transform={`translate(1540,${FY + 40})`}><Label text="BAR 2" size={52} /></g></Layer></Cam>; });
  img("none of these businesses", "mixto/flow5.jpg", "panL", { fx: "rain" });
  st("and yet all of them", (s, a, b) => <Cam keys={cam(a, b)}><Board s={s} c1="#2a7a5a" c2="#0a2a1e" /><Layer>
    <g transform={`translate(430,${FY - 40}) scale(1.5)`}><Rocket /></g><g transform={`translate(960,${FY - 40}) scale(1.45)`}><Kiosk s={s} /></g><g transform={`translate(1490,${FY - 40}) scale(1.45)`}><Lockers /></g>
    {[430, 960, 1490].map((x, i) => <g key={x}><CoinBurst s={s} t={a + 0.3 + i * 0.25} x={x} y={FY - 420} /><Big s={s} t={a + 0.4 + i * 0.25} x={x} y={FY - 560} text="+$" size={120} /></g>)}</Layer></Cam>);
  img("today we're looking at eight", "mixto/flow6.jpg", "tiltUp", { fx: "glow" });
  img("but i'll tell you right now", I("A07.jpg"), "push", { fx: "dust" });
  st("none of them works completely", (s, a, b) => <Cam keys={cam(a, b, 1.04, 1.12, 960, 1000)}><Board s={s} c1="#3a4a8a" c2="#121a3a" /><Layer>
    <g transform={`translate(1320,${FY - 40}) scale(1.6)`}><Kiosk s={s} c="#5fd38a" /></g><DActor x={600} R={150} poses={[[0, "idle"], [a + 0.4, "point"]]} exprs={[[0, "smirk"]]} id="p1d1" />
    <Big s={s} t={a + 0.2} x={1320} y={280} text="100% ON ITS OWN?" size={96} c="#fff" /><Cross s={s} t={a + 1.2} x={1320} y={FY - 290} r={190} /></Layer></Cam>);
  img("every single one has hidden", "mixto/flow8.jpg", "drift", { fx: "dust" });
  clip("passive income videos", "mixto/real3.mp4", 3, 1230);
  st("that hidden work is what separates", (s, a, b) => { const tilt = interpolate(s, [a + 1.6, a + 2.4, a + 3.2], [0, -12, -10], clamp);
    return <Cam keys={cam(a, b, 1.05)}><Board s={s} c1="#7a5a2a" c2="#2a1a0a" /><Layer>
      <rect x={940} y={510} width={40} height={430} fill="#c9a03a" stroke={INK} strokeWidth={6} /><path d="M860,960 L1060,960 L1010,930 L910,930Z" fill="#c9a03a" stroke={INK} strokeWidth={6} />
      <g transform={`translate(960,520) rotate(${tilt})`}><rect x={-520} y={-14} width={1040} height={28} rx={10} fill="#e0b85a" stroke={INK} strokeWidth={6} />
        <g transform="translate(-430,-14)"><g transform={`rotate(${-tilt})`}><g transform="scale(1.2)"><Kiosk s={s} c="#5fd38a" /></g><g transform="translate(0,90)"><Label text="MAKES MONEY" c="#5fd38a" size={54} /></g><CoinBurst s={s} t={a + 0.4} x={0} y={-260} /></g></g>
        <g transform="translate(430,-14)"><g transform={`rotate(${-tilt})`}><g transform="scale(1.2)"><Kiosk dusty /></g>{s > a + 2.2 && <g transform="translate(0,90)"><Label text="GATHERS DUST" c="#cfc8b8" size={54} /></g>}</g></g></g></Layer></Cam>; });
  img("ends up gathering dust", "mixto/flow9.jpg", "pull", { fx: "flicker", tr: "cut" });
  st("so for each one", (s, a, b) => <Cam keys={cam(a, b, 1.0, 1.06)}><Board s={s} c1="#1e5a7a" c2="#0a1e2a" /><Layer>
    <DActor x={300} R={140} poses={[[0, "idle"], [a + 0.5, "point"]]} exprs={[[0, "happy"]]} id="p1d2" />
    <Chip s={s} t={cue("how it works", a)} x={1150} y={250} text="HOW IT WORKS" icon={<Kiosk />} w={700} />
    <Chip s={s} t={cue("what it costs", a)} x={1150} y={420} text="WHAT IT COSTS" icon={<Coin r={60} />} w={700} />
    <Chip s={s} t={cue("the part of the math", a)} x={1150} y={590} text="THE HIDDEN MATH" icon={<Clock s={s} r={70} />} w={700} />
    <Chip s={s} t={cue("the story of why", a)} x={1150} y={760} text="THE BACKSTORY" icon={<PennyMachine />} w={700} /></Layer></Cam>);
  img("a quick heads-up", I("A10.jpg"), "snapPan");
  st("the prices you'll hear", (s, a, b) => <Cam keys={cam(a, b, 1.06)}><Board s={s} c1="#3a3a5a" c2="#14142a" /><Layer>
    <Big s={s} t={a + 0.1} x={960} y={330} text="$ → $$$" size={170} /><Chip s={s} t={a + 0.8} x={960} y={560} text="TYPICAL U.S. PRICE RANGES" w={900} />
    <Chip s={s} t={cue("vary a lot", a)} x={960} y={720} text="VARY BY LOCATION" c="#ffcf3f" w={760} /><Chip s={s} t={a + 0.3} x={960} y={900} text="INFORMATION, NOT ADVICE" c="#bfe9ff" w={900} /></Layer></Cam>);
  img("and stick around until", I("A11.jpg"), "push", { fx: "glow" });

  // ===================== MACHINE 1 · KIDDIE RIDES =====================
  st("let's start with a machine", (s, a) => <TitleCard s={s} t={a} n={1} name="KIDDIE RIDES" icon={<Rocket />} c1="#e8735a" c2="#7a2a3a" />);
  img("the little car rocking horse", I("K01.jpg"), "panR");
  photo("right by the grocery store", I("R01.jpg"), "diag");
  img("what's interesting about this business", I("K02.jpg"), "punch");
  st("in a shopping mall almost", (s, a, b) => <Cam keys={cam(a, b, 1.05, 1.0)}><Board s={s} c1="#c8463a" c2="#4a1414" /><Layer>
    <g transform={`translate(560,520) scale(${1.4 * pop(s, a + 0.1)})`}><path d="M-40,-160 L40,-160 L0,-20 L60,-20 L-30,170 L0,30 L-60,30Z" fill="#ffcf3f" stroke={INK} strokeWidth={10} strokeLinejoin="round" /></g>
    <Big s={s} t={a + 0.3} x={1250} y={440} text="IMPULSE BUY" size={120} c="#fff" /><Chip s={s} t={a + 1.0} x={1250} y={640} text="NO PRICE COMPARING" w={760} /></Layer></Cam>);
  img("the kid spots the rocket", I("K02.jpg"), "drift", { focus: [220, 40, 1.35] });
  img("in exchange for two minutes", I("K03.jpg"), "push", { tr: "cut" });
  st("nobody shops around", (s, a, b) => <Cam keys={cam(a, b, 1.06)}><Board s={s} c1="#e8a03a" c2="#6a3a0a" /><Layer>
    <Chip s={s} t={a + 0.1} x={560} y={380} text="$0.50" c="#ffcf3f" w={420} /><Chip s={s} t={a + 0.5} x={560} y={560} text="$1.00" c="#ffcf3f" w={420} />
    <ClockLbl s={s} t={a + 0.9} x={1350} y={420} label="2 MIN OF PEACE" /></Layer></Cam>);
  img("that's why these machines have lasted", I("K03.jpg"), "tiltDown", { focus: [-150, 0, 1.25] });
  img("how much does the location take", I("K04.jpg"), "arc");
  st("back in the late nineties", (s, a, b) => <Cam keys={cam(a, b, 1.05)}><Board s={s} c1="#5a5a5a" c2="#1a1a1a" /><Layer>
    <g transform={`translate(600,560) rotate(-6) scale(${pop(s, a + 0.1)})`}><rect x={-260} y={-320} width={520} height={640} fill="#f4efe2" stroke={INK} strokeWidth={8} />{Array.from({ length: 8 }, (_, i) => <rect key={i} x={-220} y={-160 + i * 52} width={i % 3 === 2 ? 260 : 440} height={18} rx={6} fill="#c9c2b0" />)}<rect x={-220} y={-280} width={440} height={80} fill={INK} /><text y={-225} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={54} fill="#fff">1998</text></g>
    <Chip s={s} t={a + 0.6} x={1350} y={400} text="LA BUSINESS JOURNAL" w={700} /><Chip s={s} t={cue("around fifty malls", a)} x={1350} y={580} text="~50 MALLS" c="#ffcf3f" w={500} /></Layer></Cam>);
  st("the malls took thirty", (s, a, b) => <Cam keys={cam(a, b, 1.04, 1.1)}><Board s={s} c1="#2a4a6a" c2="#0e1a2a" /><Layer>
    <Donut s={s} t={a + 0.1} x={700} y={540} pct={0.33} label="30–35%" r={230} /><Big s={s} t={a + 0.8} x={1380} y={420} text="MALL'S CUT" size={100} c="#fff" />
    <Chip s={s} t={cue("on top of rent", a)} x={1380} y={620} text="+ RENT" c="#e8344a" w={380} /></Layer></Cam>);
  img("that's an older data point", I("K04.jpg"), "pull", { focus: [120, 0, 1.15], tr: "cut" });
  img("the property owner takes a big", I("K01.jpg"), "tiltUp", { focus: [0, 0, 1.1] });
  img("then there's the cost", I("K05.jpg"), "diag");
  st("if it breaks down on a saturday", (s, a, b) => <Cam keys={cam(a, b, 1.06)}><Board s={s} c1="#7a2a2a" c2="#2a0a0a" /><Layer>
    {["SAT", "SUN", "MON", "TUE"].map((d, i) => <g key={d} transform={`translate(${420 + i * 360},460) scale(${pop(s, a + 0.15 + i * 0.25)})`}><rect x={-130} y={-130} width={260} height={260} rx={18} fill="#fff6dc" stroke={INK} strokeWidth={8} /><rect x={-130} y={-130} width={260} height={70} rx={18} fill={i === 3 ? "#5fd38a" : "#e8344a"} stroke={INK} strokeWidth={8} /><text y={70} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={80} fill={INK}>{d}</text></g>)}
    {[0, 1, 2].map((i) => <Cross key={i} s={s} t={a + 1.3 + i * 0.2} x={420 + i * 360 + 110} y={340} r={55} />)}<Check s={s} t={a + 2.0} x={1500 + 110} y={340} r={55} />
    <Chip s={s} t={cue("you lose the busiest", a)} x={960} y={820} text="BUSIEST DAYS LOST" c="#ffcf3f" w={760} /></Layer></Cam>);
  img("that's why people who make", I("K06.jpg"), "panL");
  st("several machines in the same", (s, a, b) => { const k = interpolate(s, [a + 0.3, a + 3.2], [0, 1], clamp); const pts: [number, number][] = [[360, 760], [900, 420], [1500, 700]];
    const seg = Math.min(1.999, k * 2); const i0 = Math.floor(seg), f = seg - i0; const px = pts[i0][0] + (pts[i0 + 1][0] - pts[i0][0]) * f, py = pts[i0][1] + (pts[i0 + 1][1] - pts[i0][1]) * f;
    return <Cam keys={cam(a, b, 1.04, 1.1)}><Board s={s} c1="#3a6a3a" c2="#0e2a0e" /><Layer>
      <polyline points={pts.map((p) => p.join(",")).join(" ")} stroke="#fff" strokeWidth={8} strokeDasharray="20 16" fill="none" opacity={0.7} />
      {pts.map(([x, y], i) => <g key={i} transform={`translate(${x},${y + 60}) scale(${0.8 * pop(s, a + 0.1 + i * 0.2)})`}><Rocket /></g>)}
      <g transform={`translate(${px},${py})`}><Van /></g><Big s={s} t={a + 0.5} x={960} y={200} text="ONE ROUTE" size={110} c="#fff" /></Layer></Cam>; });
  photo("and one detail is changing", I("R02.png"), "push");
  img("many newer rides already take", I("K07.jpg"), "punch");
  st("for the operator that cuts", (s, a, b) => <Cam keys={cam(a, b, 1.06)}><Board s={s} c1="#3a4a6a" c2="#121a2a" /><Layer>
    <g transform={`translate(560,420) scale(${2.2 * pop(s, a + 0.1)})`}><Card /></g><Chip s={s} t={cue("collecting is easier", a)} x={560} y={680} text="EASIER TO COLLECT" c="#5fd38a" w={640} />
    <g transform={`translate(1360,420) scale(${pop(s, cue("every card swipe", a))})`}><Coin r={150} /></g><Chip s={s} t={cue("every card swipe", a)} x={1360} y={680} text="FEE ON EVERY SWIPE" c="#e8344a" w={640} /></Layer></Cam>);
  img("my take is that", I("A07.jpg"), "arc", { focus: [-60, 30, 1.15] });
  img("a shiny rocket in an empty", I("K08.jpg"), "panR", { focus: [380, 0, 1.4] });
  img("next to the checkout lanes", I("K08.jpg"), "push", { focus: [-380, 0, 1.4], tr: "cut" });

  // ===================== MACHINE 2 · PENNY PRESS =====================
  st("number two is one of", (s, a) => <TitleCard s={s} t={a} n={2} name="PENNY PRESSES" icon={<PennyMachine s={s} />} c1="#b8823a" c2="#4a2a0a" />);
  img("you've probably seen it", I("P01.jpg"), "diag");
  photo("you put in a penny", I("R03.jpeg"), "pull");
  img("turn a crank", I("P01.jpg"), "punch", { focus: [180, -40, 1.45], tr: "cut" });
  img("flattens the penny", I("P02.jpg"), "reveal");
  img("it's a cheap souvenir", I("P08.jpg"), "panL");
  st("this idea is over a hundred", (s, a, b) => { const k = interpolate(s, [a + 0.3, a + 2.2], [0, 1], { ...clamp, easing: eio });
    return <Cam keys={cam(a, b, 1.04, 1.08)}><Board s={s} c1="#6a4a2a" c2="#2a1a0a" /><Layer>
      <line x1={260} y1={600} x2={260 + 1400 * k} y2={600} stroke="#fff" strokeWidth={12} strokeLinecap="round" />
      <g transform={`translate(260,600) scale(${pop(s, a + 0.2)})`}><circle r={40} fill="#ffcf3f" stroke={INK} strokeWidth={8} /><g transform="translate(0,-110)"><Label text="1893" size={70} /></g></g>
      {k > 0.98 && <g transform={`translate(1660,600) scale(${pop(s, a + 2.2)})`}><circle r={40} fill="#e8344a" stroke={INK} strokeWidth={8} /><g transform="translate(0,-110)"><Label text="2025" size={70} /></g></g>}
      <Big s={s} t={a + 0.8} x={960} y={850} text="130+ YEARS" size={110} c="#fff" /></Layer></Cam>; });
  img("the first elongated coins", I("P03.jpg"), "tiltUp", { fx: "sepia" });
  img("according to the numismatic", I("P04.jpg"), "arc", { fx: "sepia" });
  st("there were six machines", (s, a, b) => <Cam keys={cam(a, b, 1.06)}><Board s={s} c1="#7a6a4a" c2="#2a2010" /><Layer>
    {Array.from({ length: 6 }, (_, i) => <g key={i} transform={`translate(${310 + i * 260},${FY - 120}) scale(${0.75 * pop(s, a + 0.1 + i * 0.12)})`}><PennyMachine s={s + i} /></g>)}
    <Big s={s} t={a + 0.8} x={960} y={260} text="6 MACHINES" size={120} c="#fff" /><Chip s={s} t={cue("five cents", a)} x={960} y={430} text="5¢ + YOUR COIN" c="#ffcf3f" w={600} /></Layer></Cam>);
  img("and here comes the twist", I("P05.jpg"), "punch", { fx: "glow" });
  st("struck its final circulating", (s, a, b) => <Cam keys={cam(a, b, 1.1, 1.0)}><Board s={s} c1="#7a3a2a" c2="#2a0e0a" /><Layer>
    <g transform={`translate(620,560) scale(${2.2 * pop(s, a + 0.1)})`}><Penny /></g>
    <Big s={s} t={a + 0.4} x={1300} y={420} text="NOV 12, 2025" size={110} c="#fff" /><Chip s={s} t={a + 0.9} x={1300} y={600} text="LAST PENNY FOR CIRCULATION" c="#e8344a" w={880} /></Layer></Cam>);
  photo("the penny is still legal", I("R04.jpg"), "drift");
  st("an estimated three hundred billion", (s, a, b) => <Cam keys={cam(a, b, 1.04, 1.1)}><Board s={s} c1="#8a5a2a" c2="#2a1a0a" /><Layer>
    {Array.from({ length: 40 }, (_, i) => { const k = pr(s, a + 0.05 * i, 0.4); return k > 0 && <g key={i} transform={`translate(${260 + (i % 10) * 155},${560 + Math.floor(i / 10) * 95 - (1 - k) * 200}) scale(0.9)`} opacity={k}><Penny /></g>; })}
    <Big s={s} t={a + 0.4} x={960} y={330} text="~300 BILLION" size={140} /><Chip s={s} t={cue("no longer being minted", a)} x={960} y={970} text="NO NEW ONES MINTED" c="#e8344a" w={720} /></Layer></Cam>);
  img("for a business that literally", I("P06.jpg"), "push", { fx: "dust" });
  img("what are operators doing", I("P01.jpg"), "drift", { focus: [120, 0, 1.2] });
  st("some machines now build", (s, a, b) => <Cam keys={cam(a, b, 1.06)}><Board s={s} c1="#3a6a5a" c2="#0e2a20" /><Layer>
    <g transform={`translate(560,640) scale(${1.8 * pop(s, a + 0.1)})`}><PennyMachine s={s} /></g><Chip s={s} t={a + 0.4} x={560} y={760} text="PENNY INCLUDED" c="#5fd38a" w={560} />
    <g transform={`translate(1360,460) scale(${pop(s, cue("others use different", a))})`}><Coin r={140} /></g><Chip s={s} t={cue("others use different", a)} x={1360} y={760} text="OTHER COINS" c="#ffcf3f" w={520} /></Layer></Cam>);
  st("a small machine can hinge", (s, a, b) => <Cam keys={cam(a, b, 1.0, 1.1, 960, 900)}><Board s={s} c1="#4a3a6a" c2="#141024" /><Layer>
    <DActor x={560} R={160} poses={[[0, "idle"], [a + 0.3, "shrug"]]} exprs={[[0, "worried"]]} id="p1d3" />
    <Big s={s} t={a + 0.4} x={1300} y={420} text="A DECISION" size={110} c="#fff" /><Big s={s} t={a + 0.8} x={1300} y={560} text="YOU DON'T CONTROL" size={84} c="#ffcf3f" /></Layer></Cam>);
  st("its upside is having", (s, a, b) => <Cam keys={cam(a, b, 1.05)}><Board s={s} c1="#2a5a3a" c2="#0a1e10" /><Layer>
    <rect x={958} y={160} width={6} height={760} fill="#fff" opacity={0.5} />
    <Big s={s} t={a + 0.1} x={500} y={260} text="UPSIDE" size={100} c="#5fd38a" /><Chip s={s} t={a + 0.5} x={500} y={460} text="ALMOST NO INVENTORY" w={720} /><Chip s={s} t={a + 0.9} x={500} y={620} text="FEW MOVING PARTS" w={720} />
    <Big s={s} t={cue("its downside", a)} x={1420} y={260} text="DOWNSIDE" size={100} c="#e8344a" /><Chip s={s} t={cue("only works where tourists", a)} x={1420} y={460} text="TOURIST SPOTS ONLY" w={720} /><Chip s={s} t={cue("controlled by the park", a)} x={1420} y={620} text="THE VENUE PICKS" w={720} /></Layer></Cam>);
  img("which picks who it partners", I("P08.jpg"), "tiltDown", { focus: [-120, 0, 1.2] });
  img("who buys these souvenirs", I("P07.jpg"), "diag");
  img("that's why many parks want", I("P08.jpg"), "punch", { focus: [250, 20, 1.3] });
  img("what makes each machine unique", I("P02.jpg"), "arc", { focus: [0, 0, 1.25] });

  // ===================== MACHINE 3 · MASSAGE CHAIRS =====================
  st("third massage chairs", (s, a) => <TitleCard s={s} t={a} n={3} name="MASSAGE CHAIRS" icon={<Chair />} c1="#3a3a6a" c2="#12122a" />);
  img("the ones you see in airports", I("M01.jpg"), "panR");
  img("and truck stops", I("M03.jpg"), "push", { tr: "cut" });
  st("this business generally runs", (s, a, b) => <Cam keys={cam(a, b, 1.05)}><Board s={s} c1="#2a4a7a" c2="#0e1a30" /><Layer>
    <rect x={958} y={140} width={6} height={800} fill="#fff" opacity={0.5} />
    <Big s={s} t={a + 0.1} x={500} y={250} text="MODEL 1" size={100} c="#ffcf3f" /><Chip s={s} t={cue("leases the space", a)} x={500} y={460} text="LEASE THE SPACE" w={680} /><Chip s={s} t={cue("keeps everything", a)} x={500} y={620} text="KEEP 100%" c="#5fd38a" w={480} />
    <Big s={s} t={cue("in the second", a)} x={1420} y={250} text="MODEL 2" size={100} c="#ffcf3f" /><Chip s={s} t={cue("provides the space for free", a)} x={1420} y={460} text="FREE SPACE" w={560} /><Chip s={s} t={cue("splits the revenue", a)} x={1420} y={620} text="SPLIT REVENUE" c="#bfe9ff" w={600} /></Layer></Cam>);
  img("to give you an idea", I("M02.jpg"), "arc");
  st("more than fifty-five hundred", (s, a, b) => <Cam keys={cam(a, b, 1.04, 1.1)}><Board s={s} c1="#5a3a7a" c2="#1a0e2a" /><Layer>
    <Chip s={s} t={a + 0.1} x={560} y={330} text="5,500+ CHAIRS" c="#ffcf3f" w={640} /><Chip s={s} t={cue("five hundred malls", a)} x={1360} y={330} text="500+ MALLS" w={560} />
    <Chip s={s} t={cue("twenty-nine airports", a)} x={560} y={560} text="29 AIRPORTS" w={560} /><Chip s={s} t={cue("a hundred travel", a)} x={1360} y={560} text="100+ TRAVEL PLAZAS" w={700} />
    <g transform={`translate(960,${FY - 20}) scale(${0.9 * pop(s, a + 0.3)})`}><Chair /></g></Layer></Cam>);
  img("how much does a chair cost", I("M04.jpg"), "reveal");
  st("starting around five to six", (s, a, b) => <Cam keys={cam(a, b, 1.06)}><Board s={s} c1="#3a5a6a" c2="#0e1e2a" /><Layer>
    <g transform={`translate(420,${FY - 40}) scale(${1.3 * pop(s, a + 0.1)})`}><Chair /></g><Chip s={s} t={a + 0.2} x={420} y={340} text="$500–600" c="#ffcf3f" w={460} />
    <path d="M700,560 L1180,560" stroke="#fff" strokeWidth={10} strokeDasharray="22 16" opacity={pr(s, a + 0.6, 0.4)} /><path d="M1180,530 L1230,560 L1180,590Z" fill="#fff" opacity={pr(s, a + 0.6, 0.4)} />
    <g transform={`translate(1500,${FY - 40}) scale(${1.75 * pop(s, cue("thirty-five hundred", a))})`}><Chair /></g><Chip s={s} t={cue("thirty-five hundred", a)} x={1500} y={300} text="~$3,500" c="#ffcf3f" w={460} />
    <Chip s={s} t={a + 0.4} x={960} y={160} text="WHOLESALE, BULK" c="#bfe9ff" w={620} /></Layer></Cam>);
  st("keep in mind those are wholesale", (s, a, b) => <Cam keys={cam(a, b, 1.04, 1.1)}><Board s={s} c1="#6a3a3a" c2="#2a0e0e" /><Layer>
    <Big s={s} t={a + 0.1} x={960} y={250} text="NOT INCLUDED" size={110} c="#fff" />
    <Chip s={s} t={cue("before shipping", a)} x={960} y={440} text="+ SHIPPING" c="#ffcf3f" w={560} /><Chip s={s} t={cue("import duties", a)} x={960} y={600} text="+ IMPORT DUTIES" c="#ffcf3f" w={620} />
    <Chip s={s} t={cue("electrical certifications", a)} x={960} y={760} text="+ U.S. CERTIFICATIONS" c="#ffcf3f" w={760} /></Layer></Cam>);
  img("the detail that changes", I("M05.jpg"), "push");
  photo("can see dozens of people", I("R05.jpg"), "panL");
  img("upholstery scuffs", I("M05.jpg"), "drift", { focus: [-200, 60, 1.35], tr: "cut" });
  img("it's keeping the chair", I("M02.jpg"), "tiltUp", { focus: [150, 0, 1.25] });
  img("and the type of location", I("M06.jpg"), "panL");
  photo("at an airport people have", I("R06.jpg"), "push");
  img("a chair next to a delayed", I("M06.jpg"), "punch", { focus: [380, 0, 1.4], tr: "cut" });
  st("in this business the chair matters less", (s, a, b) => <Cam keys={cam(a, b, 1.0, 1.08, 960, 1000)}><Board s={s} c1="#2a5a5a" c2="#0a1e1e" /><Layer>
    <g transform={`translate(560,${FY - 40}) scale(1.1)`}><Chair /></g><DActor x={560} R={110} poses={[[0, "deskRest"]]} exprs={[[0, "happy"]]} id="p1d4" />
    <Chip s={s} t={cue("how many people", a)} x={1350} y={380} text="HOW MANY SIT" w={600} /><ClockLbl s={s} t={cue("how long they stay", a)} x={1350} y={640} label="HOW LONG" /></Layer></Cam>);

  // ===================== MACHINE 4 · POWER BANKS =====================
  st("the fourth machine solves", (s, a) => <TitleCard s={s} t={a} n={4} name="POWER BANK RENTALS" icon={<Battery />} c1="#2a7a5a" c2="#0a2a1e" />);
  img("your phone dying", I("B01.jpg"), "punch", { fx: "flicker" });
  img("power bank rental stations are", I("B02.jpg"), "diag");
  photo("you scan a code", I("R08.png"), "push");
  st("charge your phone while", (s, a, b) => <Cam keys={cam(a, b, 1.06)}><Board s={s} c1="#3a6a8a" c2="#0e1e2a" /><Layer>
    {[["SCAN", <Phone pct={0.1} />], ["CHARGE", <Battery />], ["RETURN ANYWHERE", <Kiosk />]].map(([l, ic], i) => <g key={i}>
      <g transform={`translate(${380 + i * 580},${600}) scale(${1.75 * pop(s, a + 0.2 + i * 0.6)})`}>{ic as React.ReactNode}</g>
      {s > a + 0.2 + i * 0.6 && <g transform={`translate(${380 + i * 580},800)`}><Label text={`${i + 1}. ${l}`} size={52} /></g>}</g>)}</Layer></Cam>);
  img("they're very common in china", I("B04.jpg"), "panR", { focus: [140, 60, 1.25] });
  photo("in bars arenas and airports", I("R09.jpg"), "drift");
  img("what's interesting here is why", I("B03.jpg"), "arc");
  st("you stick around longer", (s, a, b) => <Cam keys={cam(a, b, 1.05)}><Board s={s} c1="#8a5a2a" c2="#2a1a0a" /><Layer>
    <g transform={`translate(380,${FY - 40}) scale(1.3)`}><BarIcon c="#c98a4a" /></g>
    <Chip s={s} t={a + 0.1} x={1200} y={330} text="STAY LONGER" c="#5fd38a" w={620} /><Chip s={s} t={cue("order another drink", a)} x={1200} y={500} text="ONE MORE DRINK" c="#5fd38a" w={620} />
    <Chip s={s} t={cue("don't ask the bartender", a)} x={1200} y={670} text="NO CHARGERS BEHIND THE BAR" c="#5fd38a" w={880} /></Layer></Cam>);
  st("many venues take the stations", (s, a, b) => <Cam keys={cam(a, b, 1.04, 1.1)}><Board s={s} c1="#2a3a6a" c2="#0e1430" /><Layer>
    <Donut s={s} t={a + 0.1} x={560} y={540} pct={0.001} label="0%" r={200} c="#5fd38a" /><g transform="translate(560,820)"><Label text="MANY VENUES" size={52} /></g>
    <Donut s={s} t={cue("prime spots", a)} x={1360} y={540} pct={0.15} label="10–20%" r={200} c="#ffcf3f" />{s > cue("prime spots", a) && <g transform="translate(1360,820)"><Label text="PRIME SPOTS" size={52} /></g>}</Layer></Cam>);
  img("the risk with this model", I("B05.jpg"), "push", { fx: "flicker" });
  st("that's why these systems hold", (s, a, b) => <Cam keys={cam(a, b, 1.06)}><Board s={s} c1="#6a2a3a" c2="#2a0a12" /><Layer>
    <g transform={`translate(600,520) scale(${1.6 * pop(s, a + 0.1)})`}><Card /></g><Big s={s} t={a + 0.4} x={1300} y={460} text="DEPOSIT" size={120} c="#fff" />
    <Chip s={s} t={cue("charge the card", a)} x={1300} y={640} text="OR A CARD CHARGE" c="#ffcf3f" w={640} /></Layer></Cam>);
  img("and why they work best in dense", I("B06.jpg"), "reveal");
  st("a single standalone station", (s, a, b) => <Cam keys={cam(a, b, 1.05)}><Board s={s} c1="#1e4a3a" c2="#0a1a14" /><Layer>
    <rect x={958} y={160} width={6} height={760} fill="#fff" opacity={0.5} />
    <g transform={`translate(480,640) scale(${pop(s, a + 0.1)})`}><circle r={60} fill="#5fd38a" stroke={INK} strokeWidth={8} /></g><Big s={s} t={a + 0.2} x={480} y={330} text="1 STATION" size={90} c="#fff" />
    {Array.from({ length: 20 }, (_, i) => s > cue("than twenty", a) + i * 0.05 && <circle key={i} cx={1150 + (i % 5) * 110} cy={480 + Math.floor(i / 5) * 110} r={34} fill="#5fd38a" stroke={INK} strokeWidth={6} />)}
    <Big s={s} t={cue("than twenty", a)} x={1420} y={330} text="20 STATIONS" size={90} c="#fff" /></Layer></Cam>);
  img("another factor carries more", I("B07.jpg"), "punch");
  st("so in this business many people", (s, a, b) => <Cam keys={cam(a, b, 1.05)}><Board s={s} c1="#3a3a6a" c2="#121230" /><Layer>
    <rect x={958} y={160} width={6} height={760} fill="#fff" opacity={0.5} />
    <Big s={s} t={a + 0.1} x={480} y={300} text="YOUR OWN BRAND" size={80} c="#cfc8b8" /><g transform={`translate(480,640) scale(${1.7 * pop(s, a + 0.2)})`}><Phone pct={0.5} /></g><Cross s={s} t={a + 0.9} x={480} y={640} r={120} />
    <Big s={s} t={cue("they join an existing", a)} x={1440} y={300} text="JOIN A NETWORK" size={80} c="#5fd38a" />{Array.from({ length: 9 }, (_, i) => s > cue("they join an existing", a) + i * 0.07 && <g key={i} transform={`translate(${1300 + (i % 3) * 140},${520 + Math.floor(i / 3) * 140}) scale(0.35)`}><Kiosk /></g>)}</Layer></Cam>);
  img("the reason is simple", I("B06.jpg"), "drift", { focus: [-160, 40, 1.3] });

  // ===================== BREAK =====================
  img("quick break", I("D01.jpg"), "push");
  st("and if you've seen a weird", (s, a, b) => <Cam keys={cam(a, b, 1.04, 1.1)}><Board s={s} c1="#e8735a" c2="#7a2a3a" /><Layer>
    <g transform={`translate(960,480) scale(${pop(s, a + 0.1)})`}><rect x={-420} y={-160} width={840} height={260} rx={40} fill="#fff6dc" stroke={INK} strokeWidth={10} /><path d="M-200,100 L-260,200 L-120,100Z" fill="#fff6dc" stroke={INK} strokeWidth={10} strokeLinejoin="round" /><rect x={-200} y={92} width={110} height={16} fill="#fff6dc" />
      {[0, 1, 2].map((i) => <rect key={i} x={-360} y={-110 + i * 60} width={i === 2 ? 420 : 720} height={30} rx={12} fill="#d9cfb8" />)}</g>
    <Chip s={s} t={a + 0.6} x={960} y={820} text="WEIRD SELF-SERVE MACHINES?" c="#ffcf3f" w={900} /></Layer></Cam>);
  img("and if you're enjoying this", I("D01.jpg"), "tiltDown", { focus: [-200, 0, 1.25] });
  return L;
};

export const P1: React.FC<{ es?: boolean }> = ({ es }) => { const f = useCurrentFrame(); const se = f / FPS;
  (globalThis as any).__RIG = "flat"; (globalThis as any).__UBWARP = undefined; setES(!!es);
  React.useLayoutEffect(() => { if (es) translateDom(); }, [f, es]);
  const SH = React.useMemo(build, []);
  const inBox = !!es && se >= BOX0 && se < BOX1;
  const LL = inBox ? getBox().L : SH; const s = inBox ? se : es ? WARP1.WES(se) : se;
  let i = 0; for (let k = 0; k < LL.length; k++) if (LL[k].a <= s) i = k;
  const sh = LL[i], b = inBox ? (LL[i + 1]?.a ?? BOX1) : (SH[i + 1]?.a ?? P1_DUR);
  const kk = Math.min(1, (s - sh.a) / 0.18);
  const style: React.CSSProperties = sh.tr === "whip" && kk < 1 ? { transform: `translateX(${(1 - kk) * 240}px)`, filter: `blur(${(1 - kk) * 14}px)` } : {};
  return <AbsoluteFill style={{ background: "#000" }}>
    <AbsoluteFill style={style}>{sh.el(s, b)}</AbsoluteFill>
    {sh.tr === "flash" && kk < 1 && <AbsoluteFill style={{ background: "#fff", opacity: (1 - kk) * 0.6 }} />}
    {!es && <Audio src={staticFile("mixto/p1/vo_en.wav")} />}
  </AbsoluteFill>; };
export const P1_SHOTS = () => build().map((x) => x.a);
void [Sequence, Lockers, Coin];

// ---------- action SFX (no music, no transition whooshes) ----------
const sfxList = (): [number, string, number][] => {
  const c = (ph: string, after = 0) => cue(ph, after); const o: [number, string, number][] = [];
  const add = (t: number, f: string, v: number) => o.push([t, f, v]);
  // intro
  add(0.2, "sfx_foley/city_night.wav", 0.12); add(c("the security guards"), "sfx_foley/footsteps.wav", 0.22);
  const m = c("a machine just collected"); add(m + 0.2, "sfx_foley/coin_drop.wav", 0.35); add(m + 0.45, "sfx_foley/kaching.wav", 0.3); add(m + 0.1, "sfx/tick.wav", 0.25); add(m + 1.4, "sfx_foley/stamp.wav", 0.25);
  const j = c("at eleven at night"); [0, 1, 2, 3, 4].forEach((i) => add(j + i * 0.2, "sfx/blip.wav", 0.18)); add(j + 0.3, "sfx/tick.wav", 0.22);
  add(c("they rented three hours") + 0.3, "sfx/swoosh_up.wav", 0.18);
  const y = c("and yet all of them"); [0, 1, 2].forEach((i) => add(y + 0.3 + i * 0.25, "sfx_foley/coin_drop.wav", 0.28));
  add(c("none of them works completely") + 1.2, "sfx_foley/stamp.wav", 0.35);
  const sep = c("that hidden work is what separates"); add(sep + 0.4, "sfx_foley/coin_drop.wav", 0.28); add(sep + 1.6, "sfx_foley/creak.wav", 0.25);
  add(c("ends up gathering dust"), "sfx_foley/creak.wav", 0.18);
  ["how it works", "what it costs", "the part of the math", "the story of why"].forEach((p) => add(c(p, 50), "sfx_foley/pop_soft.wav", 0.18));
  add(c("the prices you'll hear") + 0.1, "sfx_foley/kaching.wav", 0.2);
  // machine 1
  add(c("let's start with a machine") + 0.25, "sfx/sparkle.wav", 0.2);
  add(c("rocket ship that moves"), "sfx_foley/whir.wav", 0.15);
  add(c("in a shopping mall almost") + 0.1, "sfx/powerup.wav", 0.18);
  const ns = c("nobody shops around"); add(ns + 0.1, "sfx_foley/coin_drop.wav", 0.25); add(ns + 0.5, "sfx_foley/coin_drop.wav", 0.25); add(ns + 0.9, "sfx/tick.wav", 0.22);
  add(c("back in the late nineties") + 0.1, "sfx_foley/paper_slap.wav", 0.3); add(c("back in the late nineties") + 0.6, "sfx_foley/typewriter.wav", 0.18);
  add(c("the malls took thirty") + 0.2, "sfx_foley/money_rustle.wav", 0.25); add(c("on top of rent"), "sfx_foley/stamp.wav", 0.25);
  add(c("the occasional spilled soda"), "sfx_foley/soda_pour.wav", 0.25);
  const sat = c("if it breaks down on a saturday"); [0, 1, 2, 3].forEach((i) => add(sat + 0.15 + i * 0.25, "sfx_foley/paper_flip.wav", 0.2)); [0, 1, 2].forEach((i) => add(sat + 1.3 + i * 0.2, "sfx_foley/stamp.wav", 0.2));
  add(c("several machines in the same"), "sfx_foley/clunk.wav", 0.2);
  add(c("tap-to-pay on a phone"), "sfx/blip.wav", 0.25); add(c("every card swipe"), "sfx_foley/kaching.wav", 0.22);
  // machine 2
  add(c("number two is one of") + 0.25, "sfx/sparkle.wav", 0.2);
  add(c("turn a crank"), "sfx_foley/creak.wav", 0.3); add(c("flattens the penny"), "sfx_foley/clunk.wav", 0.3);
  add(c("this idea is over a hundred") + 0.3, "sfx/swoosh_up.wav", 0.15);
  add(c("there were six machines") + 0.1, "sfx_foley/coin_drop.wav", 0.2);
  add(c("struck its final circulating"), "sfx/boom.wav", 0.3); add(c("struck its final circulating") + 0.9, "sfx_foley/stamp.wav", 0.3);
  add(c("an estimated three hundred billion") + 0.1, "sfx_foley/coin_drop.wav", 0.3); add(c("an estimated three hundred billion") + 0.8, "sfx_foley/bill_count.wav", 0.15);
  add(c("a small machine can hinge"), "sfx/womp.wav", 0.18);
  // machine 3
  add(c("third massage chairs") + 0.25, "sfx/sparkle.wav", 0.2);
  add(c("more than fifty-five hundred"), "sfx_foley/pop_soft.wav", 0.18);
  add(c("starting around five to six") + 0.2, "sfx_foley/kaching.wav", 0.22); add(c("thirty-five hundred"), "sfx_foley/kaching.wav", 0.22);
  ["before shipping", "import duties", "electrical certifications"].forEach((p) => add(c(p, 340), "sfx_foley/stamp.wav", 0.18));
  add(c("motors wear down"), "sfx_foley/whir.wav", 0.2);
  add(c("how long they stay"), "sfx/tick.wav", 0.22);
  // machine 4
  add(c("the fourth machine solves") + 0.25, "sfx/sparkle.wav", 0.2);
  add(c("your phone dying"), "sfx/error.wav", 0.22);
  add(c("you scan a code"), "sfx/blip.wav", 0.25); add(c("pull out a battery"), "sfx_foley/click.wav", 0.3);
  add(c("order another drink"), "sfx_foley/soda_pour.wav", 0.2);
  add(c("charge the card"), "sfx_foley/kaching.wav", 0.2);
  add(c("than twenty"), "sfx/sparkle.wav", 0.18);
  add(c("they join an existing"), "sfx/powerup.wav", 0.15);
  add(c("hit subscribe"), "sfx_foley/click.wav", 0.35);
  return o; };
export const P1Audio: React.FC<{ es?: boolean }> = ({ es }) => { const L = React.useMemo(() => {
    if (!es) return sfxList();
    const m0 = cue("number two is one of"), m1 = cue("third massage chairs");
    return [...sfxList().filter(([t]) => t < m0 - 0.05 || t >= m1 - 0.05).map(([t, f, v]) => [WARP1.EES(t), f, v] as [number, string, number]), ...getBox().F]; }, [es]);
  return <AbsoluteFill><Audio src={staticFile(es ? "mixto/es/vo_es_p1.wav" : "mixto/p1/vo_en.wav")} />
    {L.map(([t, f, v], k) => <Sequence key={k} from={Math.max(0, Math.round(t * FPS))}><Audio src={staticFile(f)} volume={v} /></Sequence>)}</AbsoluteFill>; };
export const P1ES: React.FC = () => <P1 es />;
export const P1ESAudio: React.FC = () => <P1Audio es />;
export const P1ES_DUR = WARP1.dur;
