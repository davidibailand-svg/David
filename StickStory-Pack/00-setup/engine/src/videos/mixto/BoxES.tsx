// ES (LatAm) only: MACHINE 2 · BOXING MACHINES — replaces the penny-press section. Timed on Spanish VO (ES seconds).
import React from "react";
import { interpolate } from "remotion";
import WE from "./words_es_p1.json";
import { makeCue, Flow, Photo, Mv, Fx, Cam, Board, Layer, INK, S, pop, pr, Coin, Label, Cross, Check, Big, DActor, Chip, TitleCard, FY, clamp, eio, BoxMachine, Glove } from "./mixkit";
import { esWords, WARP1 } from "./es";

export const cueES = makeCue(esWords(WE as any));
export const BOX0 = WARP1.paras["10"][0] - 0.15, BOX1 = WARP1.paras["17"][0];
const I = (c: string) => `mixto/es/box/${c}`;
export type ShES = { a: number; tr?: "whip" | "flash" | "cut"; el: (s: number, b: number) => React.ReactNode };

export const buildBox = (): { L: ShES[]; F: [number, string, number][] } => {
  let cur = BOX0 - 0.5; const at = (ph: string) => (cur = cueES(ph, cur)); const c = (ph: string, after = BOX0 - 0.5) => cueES(ph, after);
  const L: ShES[] = []; const F: [number, string, number][] = [];
  const img = (ph: string | number, src: string, mv: Mv, o: { fx?: Fx; focus?: [number, number, number]; tr?: ShES["tr"] } = {}) => { const a = typeof ph === "number" ? ph : at(ph); L.push({ a, tr: o.tr ?? "whip", el: (s, b) => <Flow s={s} a={a} b={b} src={src} mv={mv} fx={o.fx} focus={o.focus} /> }); };
  const photo = (ph: string, src: string, mv: Mv, focus?: [number, number, number]) => { const a = at(ph); L.push({ a, tr: "cut", el: (s, b) => <Photo s={s} a={a} b={b} src={src} mv={mv} focus={focus} /> }); };
  const st = (ph: string, el: (s: number, a: number, b: number) => React.ReactNode, fx: [number, string, number][] = []) => { const a = at(ph); L.push({ a, tr: "flash", el: (s, b) => el(s, a, b) }); fx.forEach(([d, f, v]) => F.push([a + d, f, v])); };
  const cam = (a: number, b: number, z0 = 1.08, z1 = 1.0, x0 = 960, x1 = 960) => [{ t: a, x: x0, y: 560, z: z0 }, { t: b, x: x1, y: 540, z: z1 }];
  const hit = (t: number, big = false) => { F.push([t, "sfx/thud.wav", big ? 0.42 : 0.32]); if (big) F.push([t + 0.05, "sfx/boom.wav", 0.16]); };

  // P10 — intro
  st("la numero dos es una", (s, a) => <TitleCard s={s} t={a} n={2} name="MÁQUINAS DE BOX" icon={<BoxMachine s={s} hit={a + 0.8} score="999" />} c1="#c8463a" c2="#4a1414" />, [[0.25, "sfx/sparkle.wav", 0.2], [0.8, "sfx/thud.wav", 0.3]]);
  img("de las mas populares", I("X01.jpg"), "panR", { fx: "glow" });
  img("la maquina de box la", I("X01.jpg"), "punch", { focus: [290, 40, 1.45], tr: "cut" });
  photo("que golpeas para ver", I("R20.jpg"), "push", [-150, 0, 1.45]); hit(c("que tan fuerte pegas"));
  // P11 — how it works
  st("funciona asi pagas", (s, a, b) => { const t2 = cueES("le das un golpe", a), t3 = cueES("muestra un numero", a);
    return <Cam keys={cam(a, b, 1.06)}><Board s={s} c1="#2a3a6a" c2="#0e1430" /><Layer>
      {[["PAGAS", <Coin r={90} />, a + 0.2], ["GOLPEAS", <Glove />, t2], ["TU PUNTAJE", <BoxMachine s={s} score="874" />, t3]].map(([l, ic, t], i) => s > (t as number) && <g key={i}>
        <g transform={`translate(${380 + i * 580},${i === 2 ? 760 : 560}) scale(${(i === 2 ? 0.9 : 1.6) * pop(s, t as number)})`}>{ic as React.ReactNode}</g>
        <g transform={`translate(${380 + i * 580},880)`}><Label text={`${i + 1}. ${l}`} size={52} /></g></g>)}</Layer></Cam>; },
    [[0.2, "sfx_foley/coin_drop.wav", 0.3]]);
  F.push([c("le das un golpe") + 0.1, "sfx/thud.wav", 0.35]);
  img("con toda tu fuerza", I("X02.jpg"), "punch", { focus: [-280, 70, 1.35] }); hit(c("con toda tu fuerza") + 0.4, true);
  st("con luces y sonidos", (s, a, b) => { const n = Math.round(interpolate(s, [a + 0.2, a + 1.4], [0, 874], { ...clamp, easing: eio }));
    return <Cam keys={cam(a, b, 1.1, 1.0)}><Board s={s} c1="#6a2a6a" c2="#200a24" /><Layer>
      <g transform={`translate(960,${FY - 20}) scale(1.6)`}><BoxMachine s={s} hit={a} score={String(n)} /></g>
      {s > a + 1.4 && Array.from({ length: 10 }, (_, i) => { const k = pr(s, a + 1.4 + i * 0.03, 0.7); const an = i * 0.63; return k > 0 && k < 1 && <circle key={i} cx={960 + Math.cos(an) * 420 * k} cy={330 + Math.sin(an) * 260 * k} r={16} fill={["#ffcf3f", "#ff7a9a", "#7fc8ff", "#5fd38a"][i % 4]} stroke={INK} strokeWidth={4} opacity={1 - k} />; })}
      <Big s={s} t={a + 1.4} x={1500} y={330} text="¡874!" size={130} /></Layer></Cam>; }, [[0, "sfx/thud.wav", 0.3], [0.2, "sfx/riser.wav", 0.14], [1.4, "sfx_foley/chime.wav", 0.25]]);
  st("si superas el record", (s, a, b) => { const up = pr(s, a + 1.0, 0.6);
    const rows: [string, number][] = [["912", 0], ["887", 1], ["850", 2]];
    return <Cam keys={cam(a, b, 1.04, 1.1)}><Board s={s} c1="#1e4a6a" c2="#0a1a2a" /><Layer>
      <Big s={s} t={a + 0.1} x={960} y={200} text="RÉCORD DEL DÍA" size={100} c="#fff" />
      {rows.map(([v, r]) => { const y = 360 + (r + up) * 150; return <g key={v} transform={`translate(960,${y})`}><rect x={-360} y={-55} width={720} height={110} rx={20} fill="#fff6dc" stroke={INK} strokeWidth={7} /><text x={-280} y={20} fontFamily={S.bold} fontWeight={900} fontSize={60} fill={INK}>{r + 2}.</text><text x={250} y={20} textAnchor="end" fontFamily={S.bold} fontWeight={900} fontSize={64} fill={INK}>{v}</text></g>; })}
      {s > a + 1.0 && <g transform={`translate(960,${360 + (1 - up) * 500}) scale(${0.9 + 0.1 * up})`}><rect x={-380} y={-60} width={760} height={120} rx={22} fill="#ffcf3f" stroke={INK} strokeWidth={8} /><text x={-290} y={22} fontFamily={S.bold} fontWeight={900} fontSize={64} fill={INK}>1.</text><text x={260} y={22} textAnchor="end" fontFamily={S.bold} fontWeight={900} fontSize={70} fill={INK}>948</text></g>}</Layer></Cam>; },
    [[1.0, "sfx/swoosh_up.wav", 0.18], [1.6, "sfx_foley/chime.wav", 0.22]]);
  img("y casi nunca juega", I("X03.jpg"), "diag");
  img("llega un grupo de amigos", I("X03.jpg"), "arc", { focus: [600, -80, 1.35], tr: "cut" });
  img("uno le pega", I("X03.jpg"), "punch", { focus: [80, 40, 1.4], tr: "cut" }); hit(c("uno le pega") + 0.3);
  img("y el resto ya quiere", I("X02.jpg"), "pull", { focus: [600, 100, 1.3] });
  // P12 — history
  st("la idea tiene mas de", (s, a, b) => { const k = interpolate(s, [a + 0.3, a + 2.0], [0, 1], { ...clamp, easing: eio });
    return <Cam keys={cam(a, b, 1.04, 1.08)}><Board s={s} c1="#6a4a2a" c2="#2a1a0a" /><Layer>
      <line x1={260} y1={600} x2={260 + 1400 * k} y2={600} stroke="#fff" strokeWidth={12} strokeLinecap="round" />
      <g transform={`translate(260,600) scale(${pop(s, a + 0.2)})`}><circle r={40} fill="#ffcf3f" stroke={INK} strokeWidth={8} /><g transform="translate(0,-110)"><Label text="1900" size={70} /></g></g>
      {k > 0.98 && <g transform={`translate(1660,600) scale(${pop(s, a + 2.0)})`}><circle r={40} fill="#e8344a" stroke={INK} strokeWidth={8} /><g transform="translate(0,-110)"><Label text="HOY" size={70} /></g></g>}
      <Big s={s} t={a + 0.8} x={960} y={850} text="+100 AÑOS" size={120} c="#fff" /></Layer></Cam>; }, [[0.3, "sfx/swoosh_up.wav", 0.15]]);
  img("en el museo del juego", I("X04.jpg"), "reveal", { fx: "sepia" });
  st("como uno de la empresa", (s, a, b) => { const t2 = cueES("otro de rosenfield", a);
    return <Cam keys={cam(a, b, 1.06)}><Board s={s} c1="#7a6a4a" c2="#2a2010" /><Layer>
      <g transform={`translate(560,${FY - 60}) scale(${1.05 * pop(s, a + 0.1)})`}><BoxMachine s={s} old hit={a + 0.6} /></g><Chip s={s} t={a + 0.3} x={560} y={230} text="MILLS NOVELTY · 1900" c="#f4e6c0" w={640} />
      {s > t2 && <g transform={`translate(1360,${FY - 60}) scale(${1.05 * pop(s, t2)})`}><BoxMachine s={s} old hit={t2 + 0.5} /></g>}<Chip s={s} t={t2} x={1360} y={230} text="ROSENFIELD · 1903" c="#f4e6c0" w={600} /></Layer></Cam>; },
    [[0.6, "sfx_foley/clunk.wav", 0.25]]);
  F.push([c("otro de rosenfield") + 0.5, "sfx_foley/clunk.wav", 0.25]);
  img("eran de madera y hierro", I("X04.jpg"), "tiltUp", { fx: "sepia", focus: [100, 300, 1.6] });
  img("con una aguja que marcaba", I("X04.jpg"), "drift", { fx: "sepia", focus: [40, -60, 1.25], tr: "cut" }); F.push([c("con una aguja que marcaba") + 0.6, "sfx_foley/creak.wav", 0.2]);
  img("hoy usan sensores", I("X05.jpg"), "panL");
  img("pero el truco es el mismo", I("X05.jpg"), "push", { focus: [-540, 0, 1.4], tr: "cut" });
  st("convertir un golpe en un numero", (s, a, b) => { const k = interpolate(s, [a + 0.6, a + 1.4], [0, 1], { ...clamp, easing: eio });
    return <Cam keys={cam(a, b, 1.05)}><Board s={s} c1="#2a5a6a" c2="#0a1e2a" /><Layer>
      <g transform={`translate(${420 + 200 * k},560) scale(${1.9 * pop(s, a + 0.1)}) rotate(${-20 + 20 * k})`}><Glove /></g>
      <path d="M760,560 L1080,560" stroke="#fff" strokeWidth={12} strokeDasharray="24 16" opacity={pr(s, a + 0.8, 0.4)} /><path d="M1080,525 L1140,560 L1080,595Z" fill="#fff" opacity={pr(s, a + 0.8, 0.4)} />
      <Big s={s} t={a + 1.3} x={1450} y={600} text="874" size={190} /><Chip s={s} t={a + 1.8} x={1450} y={780} text="PARA PRESUMIR" c="#ffcf3f" w={520} /></Layer></Cam>; },
    [[0.7, "sfx/thud.wav", 0.35], [1.3, "sfx_foley/pop_soft.wav", 0.25]]);
  // P13 — injuries
  img("y aqui viene la parte", I("X06.jpg"), "push", { fx: "flicker" });
  st("un reporte medico publicado", (s, a, b) => <Cam keys={cam(a, b, 1.04, 1.1)}><Board s={s} c1="#7a3a3a" c2="#2a0e0e" /><Layer>
    <g transform={`translate(560,540) scale(${pop(s, a + 0.1)})`}><rect x={-200} y={-260} width={400} height={520} rx={18} fill="#fff6dc" stroke={INK} strokeWidth={9} /><path d="M-40,-190 h80 v-50 h40 v50 h-0" fill="none" /><rect x={-26} y={-220} width={52} height={130} fill="#e8344a" /><rect x={-65} y={-181} width={130} height={52} fill="#e8344a" />
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={-150} y={-40 + i * 56} width={i === 4 ? 180 : 300} height={22} rx={8} fill="#d9cfb8" />)}</g>
    <Chip s={s} t={a + 0.5} x={1340} y={380} text="REPORTE MÉDICO" c="#fff6dc" w={600} />
    <Chip s={s} t={cueES("se lastimaron la mano", a)} x={1340} y={560} text="LESIONES EN LA MANO" c="#ff9a8a" w={640} /></Layer></Cam>, [[0.1, "sfx_foley/paper_slap.wav", 0.3]]);
  img("pegandole a maquinas de golpes", I("X06.jpg"), "punch", { focus: [100, 140, 1.5], tr: "cut" }); F.push([c("pegandole a maquinas de golpes") + 0.2, "sfx/thud.wav", 0.3]);
  img("cada vez mas comunes", I("X06.jpg"), "panR", { focus: [-600, 80, 1.3] });
  img("en el dorso de la mano", I("X06.jpg"), "drift", { focus: [100, 140, 1.25], tr: "cut" });
  st("por eso muchos operadores", (s, a, b) => <Cam keys={cam(a, b, 1.05)}><Board s={s} c1="#2a5a3a" c2="#0a1e10" /><Layer>
    <g transform={`translate(420,${FY - 40}) scale(1.25)`}><BoxMachine s={s} score="OK" /></g>
    {[["AVISOS", "ponen avisos"], ["GUANTES", "guantes"], ["REGLAS DE USO", "reglas de uso"]].map(([t, p], i) => { const tt = cueES(p, a); return <g key={t}><Chip s={s} t={tt} x={1200} y={300 + i * 180} text={t} w={560} /><Check s={s} t={tt + 0.2} x={1560} y={300 + i * 180} r={50} /></g>; })}
    <Chip s={s} t={cueES("donde se vende alcohol", a)} x={1200} y={860} text="SOBRE TODO EN BARES" c="#ffcf3f" w={640} /></Layer></Cam>);
  ["ponen avisos", "guantes", "reglas de uso"].forEach((p) => F.push([c(p) + 0.2, "sfx_foley/pop_soft.wav", 0.2]));
  // P14 — wear
  img("y el desgaste es constante", I("X07.jpg"), "push", { fx: "dust" });
  st("cientos de golpes al dia", (s, a, b) => { const n = Math.floor(Math.max(0, s - a - 0.2) / 0.22);
    return <Cam keys={cam(a, b, 1.06)}><Board s={s} c1="#5a3a2a" c2="#1e100a" /><Layer>
      <g transform={`translate(620,${FY - 20}) scale(1.5)`}><BoxMachine s={s} hit={a + 0.2 + n * 0.22} score={String(Math.min(999, 120 + n * 37))} /></g>
      <Big s={s} t={a + 0.3} x={1380} y={420} text="CIENTOS" size={130} /><Big s={s} t={a + 0.7} x={1380} y={560} text="DE GOLPES AL DÍA" size={80} c="#fff" /></Layer></Cam>; },
    [[0.2, "sfx/thud.wav", 0.25], [0.64, "sfx/thud.wav", 0.22], [1.08, "sfx/thud.wav", 0.22], [1.52, "sfx/thud.wav", 0.22]]);
  img("terminan rompiendose", I("X07.jpg"), "punch", { focus: [-470, -370, 1.6], tr: "cut" }); F.push([c("terminan rompiendose") + 0.3, "sfx_foley/creak.wav", 0.22]);
  st("los costales de repuesto", (s, a, b) => <Cam keys={cam(a, b, 1.05)}><Board s={s} c1="#3a5a6a" c2="#0e1e2a" /><Layer>
    <g transform={`translate(600,560) scale(${2.2 * pop(s, a + 0.1)})`}><ellipse cx={0} cy={0} rx={58} ry={78} fill="#c0392b" stroke={INK} strokeWidth={6} /><rect x={-9} y={-110} width={18} height={34} fill="#777" stroke={INK} strokeWidth={4} /></g>
    <Chip s={s} t={a + 0.3} x={600} y={830} text="COSTAL DE REPUESTO" w={620} />
    <Big s={s} t={cueES("poco mas de cien", a)} x={1350} y={560} text="+$100" size={200} /></Layer></Cam>, []);
  F.push([c("poco mas de cien") + 0.05, "sfx_foley/kaching.wav", 0.25]);
  img("es un buen ejemplo", I("X07.jpg"), "panR", { focus: [0, 100, 1.15] });
  st("una maquina que parece no necesitar", (s, a, b) => <Cam keys={cam(a, b, 1.04, 1.12, 960, 1000)}><Board s={s} c1="#3a4a8a" c2="#121a3a" /><Layer>
    <g transform={`translate(1320,${FY - 40}) scale(1.3)`}><BoxMachine s={s} score="?" /></g><DActor x={600} R={150} poses={[[0, "idle"], [a + 0.4, "point"]]} exprs={[[0, "smirk"]]} id="esbx1" />
    <Big s={s} t={cueES("en realidad necesita", a)} x={1000} y={240} text="ALGUIEN QUE LA REVISE" size={90} c="#fff" /></Layer></Cam>);
  // P15 — upside/downside
  st("su ventaja es que", (s, a, b) => <Cam keys={cam(a, b, 1.05)}><Board s={s} c1="#2a5a3a" c2="#0a1e10" /><Layer>
    <rect x={958} y={160} width={6} height={760} fill="#fff" opacity={0.5} />
    <Big s={s} t={a + 0.1} x={500} y={260} text="VENTAJA" size={100} c="#5fd38a" /><Chip s={s} t={cueES("casi no tiene inventario", a)} x={500} y={460} text="CASI SIN INVENTARIO" w={720} /><Chip s={s} t={cueES("vende un reto", a)} x={500} y={620} text="VENDE UN RETO" w={720} />
    <Big s={s} t={cueES("su desventaja", a)} x={1420} y={260} text="DESVENTAJA" size={100} c="#e8344a" /><Chip s={s} t={cueES("el precio de entrada", a)} x={1420} y={460} text="PRECIO DE ENTRADA" w={720} /></Layer></Cam>);
  ["casi no tiene inventario", "vende un reto", "el precio de entrada"].forEach((p) => F.push([c(p), "sfx_foley/pop_soft.wav", 0.18]));
  img("en europa una tienda", I("X01.jpg"), "drift", { focus: [290, 60, 1.25] });
  st("en mas de seis mil", (s, a, b) => <Cam keys={cam(a, b, 1.06)}><Board s={s} c1="#6a5a2a" c2="#221a0a" /><Layer>
    <g transform={`translate(480,${FY - 30}) scale(${1.4 * pop(s, a + 0.1)})`}><BoxMachine s={s} score="NEW" /></g>
    <Big s={s} t={a + 0.3} x={1300} y={400} text="£6,000+" size={170} /><Chip s={s} t={cueES("unos ocho mil", a)} x={1300} y={580} text="≈ $8,000 USD" c="#ffcf3f" w={520} />
    <Chip s={s} t={cueES("opciones mas baratas", a)} x={1080} y={760} text="MÁS BARATAS" c="#5fd38a" w={420} /><Chip s={s} t={cueES("equipos usados", a)} x={1560} y={760} text="USADAS" c="#5fd38a" w={340} /></Layer></Cam>,
    [[0.3, "sfx_foley/kaching.wav", 0.25]]);
  // P16 — who plays
  img("y quien juega", I("X03.jpg"), "tiltDown", { focus: [-200, 0, 1.2] });
  st("sobre todo grupos", (s, a, b) => <Cam keys={cam(a, b, 1.04, 1.1)}><Board s={s} c1="#6a3a8a" c2="#1e0e30" /><Layer>
    <Big s={s} t={a + 0.1} x={960} y={260} text="GRUPOS" size={150} c="#fff" />
    {[["AMIGOS", "amigos"], ["PAREJAS", "parejas"], ["COMPAÑEROS", "companeros de trabajo"]].map(([t, p], i) => <Chip key={t} s={s} t={cueES(p, a)} x={480 + i * 480} y={540} text={t} w={420} />)}</Layer></Cam>);
  st("como plazas comerciales", (s, a, b) => <Cam keys={cam(a, b, 1.05, 1.1)}><Board s={s} c1="#1e5a7a" c2="#0a1e2a" /><Layer>
    <Big s={s} t={a + 0.1} x={960} y={230} text="AMBIENTE DE SALIDA" size={100} c="#fff" />
    {[["PLAZAS", "plazas comerciales"], ["BOLICHES", "boliches"], ["FERIAS", "ferias"], ["BARES", "y bares"]].map(([t, p], i) => <Chip key={t} s={s} t={cueES(p, a)} x={330 + i * 420} y={540 + (i % 2) * 150} text={t} w={360} />)}</Layer></Cam>);
  img("lo curioso es que", I("X08.jpg"), "panL");
  img("se anuncia sola", I("X08.jpg"), "punch", { focus: [530, -100, 1.5], tr: "cut" }); hit(c("cada golpe hace ruido") + 0.1, true);
  img("las luces llaman", I("X01.jpg"), "reveal", { focus: [290, 60, 1.2], fx: "glow" });
  img("y la gente que pasa", I("X08.jpg"), "pull", { focus: [300, -60, 1.15] }); hit(c("quien pega mas fuerte") + 0.2);
  return { L, F };
};
const memo: { v?: ReturnType<typeof buildBox> } = {};
export const getBox = () => (memo.v ??= buildBox());
void [Cross, Photo];
