// "7 Laziest Businesses to Make Money in 2027" — list format, retro mid-century look.
// 40 Flow animated clips (their own sound kept, low, under the narrator), Flow stills with varied moves,
// retro data cards, "laziness meter" cards and section labels. No added SFX (the user adds them).
import React from "react";
import { AbsoluteFill, Audio, useCurrentFrame, staticFile, interpolate, Sequence, OffthreadVideo, Easing } from "remotion";
import D from "../laziest_shots.json";
import WP from "../laziest_warp_es.json";
let LANG: "en" | "es" = "en";
const enToEs = (t: number) => { const X = (WP as any).en as number[], Y = (WP as any).es as number[];
  if (t <= X[0]) return Y[0]; for (let i = 1; i < X.length; i++) if (t <= X[i]) return Y[i - 1] + (Y[i] - Y[i - 1]) * (t - X[i - 1]) / (X[i] - X[i - 1]); return Y[Y.length - 1] + (t - X[X.length - 1]); };
export const LAZ_ES_DUR: number = (WP as any).dur;
import { Flow, Mv, S, clamp } from "../mixto/mixkit";

const FPS = 30; export const LAZ_DUR: number = (D as any).end; export const LAZ_PARTS: number[] = (D as any).parts;
type Shot = { t: number; d: number; type: "img" | "card" | "clip"; src?: number; mv?: Mv; focus?: [number, number, number]; id?: string; rate?: number };
const SH_EN = (D as any).shots as Shot[]; const LB_EN = (D as any).labels as { t: number; label: string }[];
const SH = SH_EN;
const CREAM = "#f3e6c8", INK = "#2a2420", TEAL = "#1f7a74", ORANGE = "#e2733a", RED = "#c43d2b", MUSTARD = "#e8b23c", BLUE = "#3b6ea5";
const pop = (s: number, t: number, d = 0.45) => interpolate(s, [t, t + d], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.5)) });
const fade = (s: number, t: number, d = 0.35) => interpolate(s, [t, t + d], [0, 1], clamp);
export const CLIP_VOL = 0.12;

// ---------- retro card frame ----------
const Frame: React.FC<{ s: number; a: number; b: number; title: string; source?: string; children: React.ReactNode }> = ({ s, a, b, title, source, children }) => {
  const z = interpolate(s, [a, b], [1.0, 1.04], clamp);
  return <AbsoluteFill style={{ background: CREAM }}><svg width={1920} height={1080} style={{ position: "absolute" }}>
    <defs><pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="11" cy="11" r="2.2" fill="#d9c79f" /></pattern>
      <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves={2} seed={7} /><feColorMatrix values="0 0 0 0 0.4 0 0 0 0 0.3 0 0 0 0 0.2 0 0 0 0.08 0" /></filter></defs>
    <rect width={1920} height={1080} fill="url(#dots)" /><rect width={1920} height={1080} filter="url(#grain)" />
    <g transform={`translate(960,540) scale(${z}) translate(-960,-540)`}>
      <rect x={90} y={70} width={1740} height={940} rx={46} fill="#fbf3df" stroke={TEAL} strokeWidth={14} />
      <rect x={112} y={92} width={1696} height={896} rx={34} fill="none" stroke={ORANGE} strokeWidth={4} strokeDasharray="18 12" />
      <g opacity={fade(s, a + 0.05)}><rect x={960 - title.length * 22 - 50} y={36} width={title.length * 44 + 100} height={92} rx={46} fill={TEAL} />
        <text x={960} y={98} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={50} fill="#fff6e2" letterSpacing={2}>{title}</text></g>
      {children}
      {source && <text x={960} y={968} textAnchor="middle" fontFamily={S.bold} fontWeight={800} fontSize={30} fill="#8a7a5c" opacity={fade(s, a + 1.5)}>{LANG === "es" ? "FUENTE" : "SOURCE"}: {source}</text>}
    </g></svg></AbsoluteFill>; };
type Row = { t: string; size?: number; c?: string; pill?: boolean };
const Rows: React.FC<{ s: number; a: number; rows: Row[]; y0?: number; gap?: number; step?: number }> = ({ s, a, rows, y0, gap = 150, step = 0.9 }) => {
  const start = y0 ?? 540 - ((rows.length - 1) * gap) / 2;
  return <>{rows.map((r, i) => { const t = a + 0.5 + i * step, k = pop(s, t), y = start + i * gap, size = r.size ?? 70;
    if (r.pill) { const w = r.t.length * size * 0.62 + 90;
      return <g key={i} transform={`translate(960,${y}) scale(${k})`}><rect x={-w / 2} y={-size * 0.85} width={w} height={size * 1.5} rx={size * 0.75} fill={r.c ?? ORANGE} />
        <text y={size * 0.28} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={size} fill="#fff6e2">{r.t}</text></g>; }
    return <text key={i} x={960} y={y + (1 - k) * 20} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={size} fill={r.c ?? INK} opacity={fade(s, t)}>{r.t}</text>; })}</>; };

const METER: Record<string, { name: string; score: number; cost: string; hours: string }> = {
  meter1: { name: "DIGITAL PRODUCTS", score: 8, cost: "≈ $0", hours: "FEW, AFTER LAUNCH" },
  meter2: { name: "GARAGE & STORAGE", score: 9, cost: "$0 IF YOU HAVE THE SPACE", hours: "MINIMAL" },
  meter3: { name: "BACKYARD & POOL", score: 5, cost: "≈ $0 IF YOU HAVE IT", hours: "DEPENDS ON BOOKINGS" },
  meter4: { name: "AIR & VACUUM MACHINES", score: 7, cost: "A FEW $1,000s PER MACHINE", hours: "ROUTE + REPAIRS" },
  meter5: { name: "CAMPSITES & RVS", score: 6, cost: "LOW IF YOU OWN THE LAND", hours: "HIGH IN SEASON" },
  meter6: { name: "BILLBOARDS", score: 8, cost: "$50K–$200K+ (NEW)", hours: "≈ 0 ONCE RENTED" },
  meter7: { name: "TRAILER RENTALS", score: 6, cost: "$1K–$5K PER TRAILER", hours: "HAND-OFFS + CHECKS" },
};
const Meter: React.FC<{ id: string; s: number; a: number; b: number }> = ({ id, s, a, b }) => {
  const m = (LANG === "es" ? METER_ES : METER)[id]; const k = interpolate(s, [a + 0.4, a + 1.8], [0, m.score / 10], { ...clamp, easing: Easing.out(Easing.back(1.3)) });
  const ang = Math.PI * (1 - k); const cx = 960, cy = 520, R = 270;
  const seg = (i: number) => { const a0 = Math.PI * (1 - i / 10), a1 = Math.PI * (1 - (i + 1) / 10);
    return `M${cx + R * Math.cos(a0)},${cy - R * Math.sin(a0)} A${R},${R} 0 0 1 ${cx + R * Math.cos(a1)},${cy - R * Math.sin(a1)} L${cx + (R - 70) * Math.cos(a1)},${cy - (R - 70) * Math.sin(a1)} A${R - 70},${R - 70} 0 0 0 ${cx + (R - 70) * Math.cos(a0)},${cy - (R - 70) * Math.sin(a0)} Z`; };
  const cols = ["#3b6ea5", "#4c7fae", "#5f93b1", "#78a8a6", "#93b98f", "#b8c26f", "#d8c24f", "#e8b23c", "#ec9a34", "#e2733a"];
  return <Frame s={s} a={a} b={b} title={`${LANG === "es" ? "MEDIDOR DE FLOJERA" : "LAZINESS METER"} · ${m.name}`}>
    {cols.map((c, i) => <path key={i} d={seg(i)} fill={c} stroke="#fbf3df" strokeWidth={4} opacity={fade(s, a + 0.1 + i * 0.03)} />)}
    <line x1={cx} y1={cy} x2={cx + (R - 30) * Math.cos(ang)} y2={cy - (R - 30) * Math.sin(ang)} stroke={INK} strokeWidth={14} strokeLinecap="round" />
    <circle cx={cx} cy={cy} r={26} fill={INK} />
    <text x={cx} y={cy + 120} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={110} fill={RED} opacity={fade(s, a + 1.6)}>{m.score}/10</text>
    <g opacity={fade(s, a + 2.2)}><text x={560} y={800} textAnchor="middle" fontFamily={S.bold} fontWeight={800} fontSize={34} fill="#8a7a5c">{LANG === "es" ? "COSTO PARA EMPEZAR" : "COST TO START"}</text>
      <text x={560} y={860} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={46} fill={TEAL}>{m.cost}</text></g>
    <g opacity={fade(s, a + 2.6)}><text x={1360} y={800} textAnchor="middle" fontFamily={S.bold} fontWeight={800} fontSize={34} fill="#8a7a5c">{LANG === "es" ? "HORAS AL MES" : "HOURS PER MONTH"}</text>
      <text x={1360} y={860} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={46} fill={TEAL}>{m.hours}</text></g>
  </Frame>; };

const CARDS: Record<string, { title: string; rows: Row[]; source?: string }> = {
  emily: { title: "PRETTY ARROW · EMILY McDERMOTT", rows: [{ t: "29,000+", size: 170, c: TEAL }, { t: "SPREADSHEETS SOLD SINCE 2021", size: 56 }, { t: "$7–$25 EACH", size: 52, pill: true }], source: "STARTER STORY · NICHE PURSUITS" },
  etsyfees: { title: "WHAT THE PLATFORMS TAKE", rows: [{ t: "ETSY", size: 64, c: ORANGE }, { t: "$0.20 PER LISTING · 6.5% PER SALE + PROCESSING", size: 46 }, { t: "GUMROAD", size: 64, c: ORANGE }, { t: "FREE TO LIST · ≈ 10% PER SALE + A FEW CENTS", size: 46 }], source: "ETSY · GUMROAD" },
  etsymath: { title: "THE DIGITAL PRODUCT MATH", rows: [{ t: "$12 TEMPLATE → ≈ $9–10 KEPT", size: 70 }, { t: "≈ 100 SALES", size: 90, c: TEAL }, { t: "= $1,000 A MONTH", size: 60, pill: true }] },
  neighbor: { title: "RENTING YOUR SPACE", rows: [{ t: "DRIVEWAY: $50–$150 / MONTH", size: 66 }, { t: "GARAGE: $50–$500 / MONTH", size: 66 }, { t: "PLATFORM FEE: 4.9% + 30¢", size: 52, pill: true, c: TEAL }], source: "FINANCEBUZZ · MONEY CRASHERS" },
  garagemath: { title: "ONE-CAR GARAGE MATH", rows: [{ t: "$150 / MONTH → ≈ $142 KEPT", size: 70 }, { t: "≈ $1,700", size: 150, c: TEAL }, { t: "A YEAR", size: 56 }] },
  jim: { title: "JIM BATTAN · WEST LINN, OREGON", rows: [{ t: "POOL BUILT (2012): $110,000", size: 60 }, { t: "REVENUE IN UNDER 2 YEARS: $177,000", size: 60, c: TEAL }, { t: "UPKEEP OVER 10 YEARS: ≈ $37,000", size: 60, c: RED }], source: "CNBC MAKE IT, 2022" },
  swimply: { title: "HOW POOL RENTALS PAY", rows: [{ t: "$35–$50 PER HOUR", size: 84, c: TEAL }, { t: "SWIMPLY KEEPS 15%", size: 60 }, { t: "TYPICAL HOST: ≈ $10K–$20K A YEAR", size: 50, pill: true }], source: "SWIMPLY · MONEY.COM" },
  poolmath: { title: "A MORE NORMAL POOL", rows: [{ t: "$40 × 3 HRS × 3 TIMES A WEEK", size: 64 }, { t: "= $360 A WEEK → ≈ $300 KEPT", size: 60 }, { t: "12 SUMMER WEEKS ≈ $3,600", size: 56, pill: true, c: TEAL }] },
  airsplit: { title: "THE REVENUE SHARE", rows: [{ t: "50 / 50", size: 220, c: ORANGE }, { t: "MACHINE OWNER  ·  LOCATION OWNER", size: 50 }], source: "EXCEL TIRE GAUGE" },
  aircost: { title: "WHAT THE MACHINES COST", rows: [{ t: "BASIC VACUUM: ≈ $800", size: 70 }, { t: "AIR + VACUUM COMBO: $3,000–$4,000+", size: 60, c: TEAL }], source: "INDUSTRY PRICE GUIDES" },
  calaw: { title: "THE CATCH IN SOME STATES", rows: [{ t: "CALIFORNIA", size: 110, c: RED }, { t: "FREE AIR & WATER FOR FUEL CUSTOMERS", size: 56 }], source: "CA BUSINESS & PROFESSIONS CODE 13651" },
  airmath: { title: "ONE MACHINE, ROUND NUMBERS", rows: [{ t: "$3,500 MACHINE · $300 A MONTH", size: 64 }, { t: "50 / 50 → $150 YOURS", size: 70, c: TEAL }, { t: "≈ 2 YEARS TO PAY BACK", size: 54, pill: true }] },
  hipcamp: { title: "HIPCAMP, BY ITS OWN NUMBERS", rows: [{ t: "$31M+", size: 160, c: TEAL }, { t: "TO RURAL LANDOWNERS IN ONE YEAR", size: 52 }, { t: "MENDOCINO AVERAGE HOST: ≈ $7,500 / YEAR", size: 46, pill: true }], source: "HIPCAMP PRESS RELEASE, 2022" },
  campmath: { title: "ONE CAMPSITE", rows: [{ t: "$40 A NIGHT × 190 NIGHTS", size: 70 }, { t: "≈ $7,600", size: 150, c: TEAL }, { t: "BEFORE A 10–15% COMMISSION", size: 50 }] },
  chris: { title: "CHRIS BROWN · SIGNS OF GOOD", rows: [{ t: "≈ 30 BILLBOARDS · BENTONVILLE, AR", size: 60 }, { t: "≈ $30,000 A MONTH (PER THE SHOW)", size: 60, c: TEAL }, { t: "≈ 5 HOURS A WEEK", size: 54, pill: true }], source: "THE SIDE HUSTLE SHOW, EP. 608 (2024)" },
  bbcost: { title: "WHAT A BILLBOARD COSTS", rows: [{ t: "NEW STATIC: $50K–$200K", size: 70 }, { t: "NEW DIGITAL: $250K+", size: 70, c: RED }, { t: "GROUND LEASE ≤ 1/5 OF AD REVENUE", size: 48, pill: true, c: TEAL }], source: "INDUSTRY COST GUIDES" },
  bbrent: { title: "WHAT A BILLBOARD RENTS FOR", rows: [{ t: "SMALL TOWN: $200–$300 / MONTH", size: 64 }, { t: "GOOD LOCATION: $800–$5,000 / MONTH", size: 60, c: TEAL }] },
  hba: { title: "THE PERMIT PROBLEM", rows: [{ t: "1965", size: 170, c: RED }, { t: "HIGHWAY BEAUTIFICATION ACT", size: 66 }, { t: "LIMITS BILLBOARDS ON FEDERAL HIGHWAYS", size: 44 }] },
  bbmath: { title: "ONE SMALL-TOWN BILLBOARD", rows: [{ t: "$300 − $60 LEASE = $240 / MONTH", size: 62 }, { t: "≈ $2,880 A YEAR", size: 80, c: TEAL }, { t: "$50K TO BUILD → 15+ YEARS", size: 52, pill: true, c: RED }] },
  trailer: { title: "REAL TRAILER STARTS", rows: [{ t: "MATT WITHERS: 3 TRAILERS, LAUNCHED IN ≈ 4 WEEKS", size: 46 }, { t: "JUSTIN: 1 TRAILER, $40 A NIGHT", size: 56, c: TEAL }], source: "BOOQABLE · RENT IT OUT PODCAST" },
  trailermath: { title: "ONE UTILITY TRAILER", rows: [{ t: "$2,500 TRAILER · $50 A DAY × 8 DAYS", size: 58 }, { t: "= $400 A MONTH", size: 100, c: TEAL }, { t: "≈ 1 YEAR TO PAY BACK", size: 52, pill: true }] },
  mistakes: { title: "THE 4 MISTAKES", rows: [{ t: "1 · REVENUE IS NOT PROFIT", size: 62 }, { t: "2 · SKIPPING THE RULES", size: 62 }, { t: "3 · ONE-PLATFORM RISK", size: 62 }, { t: "4 · STARTING WITH THE PRICIEST", size: 62 }], },
  ranking: { title: "THE LAZINESS RANKING", rows: [{ t: "9 · GARAGE & STORAGE", size: 54, c: TEAL }, { t: "8 · DIGITAL PRODUCTS", size: 54 }, { t: "8 · BILLBOARDS", size: 54 }, { t: "7 · AIR & VACUUM MACHINES", size: 54 }, { t: "6 · CAMPSITES  ·  6 · TRAILERS", size: 54 }, { t: "5 · BACKYARD & POOL", size: 54, c: RED }] },
  costrank: { title: "RANKED BY COST TO START", rows: [{ t: "CHEAPEST: GARAGE · BACKYARD · DIGITAL", size: 54, c: TEAL }, { t: "MIDDLE: AIR MACHINES · TRAILERS", size: 54 }, { t: "PRICIEST: LAND (IF BOUGHT) · BILLBOARDS", size: 54, c: RED }] },
  leverage: { title: "THE REAL NAME FOR IT", rows: [{ t: "LAZY", size: 150, c: "#9a8a6a" }, { t: "=", size: 110 }, { t: "LEVERAGE", size: 170, c: TEAL }], },
};
const METER_ES: typeof METER = {
  meter1: { name: "PRODUCTOS DIGITALES", score: 8, cost: "≈ $0", hours: "POCAS, DESPUÉS DEL ARRANQUE" },
  meter2: { name: "COCHERA O BODEGA", score: 9, cost: "$0 SI YA TIENES EL ESPACIO", hours: "MÍNIMAS" },
  meter3: { name: "PATIO O ALBERCA", score: 5, cost: "≈ $0 SI YA LO TIENES", hours: "SEGÚN LAS RESERVAS" },
  meter4: { name: "MÁQUINAS DE AIRE Y ASPIRADORA", score: 7, cost: "UNOS MILES POR MÁQUINA", hours: "RUTA + REPARACIONES" },
  meter5: { name: "CAMPAMENTOS", score: 6, cost: "BAJO SI TIENES TERRENO", hours: "ALTAS EN TEMPORADA" },
  meter6: { name: "ESPECTACULARES", score: 8, cost: "DECENAS DE MILES (NUEVO)", hours: "≈ 0 YA RENTADO" },
  meter7: { name: "RENTA DE REMOLQUES", score: 6, cost: "DESDE ≈ $1,500 POR REMOLQUE", hours: "ENTREGAS + REVISIONES" },
};
const CARDS_ES: typeof CARDS = {
  emily: { title: "PRETTY ARROW · EMILY McDERMOTT", rows: [{ t: "29,000+", size: 170, c: TEAL }, { t: "HOJAS DE CÁLCULO VENDIDAS DESDE 2021", size: 54 }, { t: "$7–$25 CADA UNA", size: 52, pill: true }], source: "STARTER STORY · NICHE PURSUITS" },
  etsyfees: { title: "LO QUE COBRAN LAS PLATAFORMAS", rows: [{ t: "ETSY: $0.20 POR PUBLICAR · 6.5% POR VENTA", size: 50 }, { t: "GUMROAD: ≈ 10% POR VENTA", size: 50 }, { t: "HOTMART: COMISIÓN POR VENTA", size: 50, c: ORANGE }, { t: "VENDES DESDE TU PAÍS, COBRAS EN DÓLARES", size: 44, pill: true, c: TEAL }], source: "ETSY · GUMROAD · HOTMART" },
  etsymath: { title: "LA CUENTA DEL PRODUCTO DIGITAL", rows: [{ t: "PLANTILLA DE $12 → QUEDAN ≈ $9–10", size: 64 }, { t: "≈ 100 VENTAS", size: 90, c: TEAL }, { t: "= $1,000 AL MES", size: 60, pill: true }] },
  neighbor: { title: "REFERENCIA EN EE. UU.", rows: [{ t: "ENTRADA DE AUTOS: $50–$150 AL MES", size: 58 }, { t: "COCHERA: $50–$500 AL MES", size: 62 }, { t: "EN LATAM: MARKETPLACE, GRUPOS, LETRERO", size: 46, pill: true, c: TEAL }], source: "FINANCEBUZZ · MONEY CRASHERS" },
  garagemath: { title: "EJEMPLO EN LATINOAMÉRICA", rows: [{ t: "COCHERA O LUGAR: $60 AL MES", size: 68 }, { t: "≈ $720", size: 150, c: TEAL }, { t: "AL AÑO", size: 56 }] },
  jim: { title: "JIM BATTAN · OREGON, EE. UU.", rows: [{ t: "ALBERCA (2012): $110,000", size: 62 }, { t: "INGRESOS EN MENOS DE 2 AÑOS: $177,000", size: 56, c: TEAL }, { t: "MANTENIMIENTO EN 10 AÑOS: ≈ $37,000", size: 56, c: RED }], source: "CNBC MAKE IT, 2022" },
  swimply: { title: "REFERENCIA EN EE. UU.", rows: [{ t: "$35–$50 POR HORA", size: 84, c: TEAL }, { t: "LA PLATAFORMA SE QUEDA 15%", size: 58 }, { t: "EN LATAM: POR EVENTO O POR DÍA", size: 50, pill: true }], source: "SWIMPLY" },
  poolmath: { title: "EJEMPLO EN LATINOAMÉRICA", rows: [{ t: "$100 POR EVENTO × 2 CADA FIN DE SEMANA", size: 54 }, { t: "≈ $800 AL MES", size: 100, c: TEAL }, { t: "ANTES DE LIMPIEZA, AGUA Y DESGASTE", size: 46, pill: true }] },
  airsplit: { title: "EL REPARTO", rows: [{ t: "50 / 50", size: 220, c: ORANGE }, { t: "DUEÑO DE LA MÁQUINA · DUEÑO DEL LUGAR", size: 48 }], source: "EXCEL TIRE GAUGE (EE. UU.)" },
  aircost: { title: "LO QUE CUESTAN LAS MÁQUINAS (EE. UU.)", rows: [{ t: "ASPIRADORA BÁSICA: ≈ $800", size: 68 }, { t: "AIRE + ASPIRADORA: $3,000–$4,000+", size: 58, c: TEAL }, { t: "EN LATAM: + IMPORTACIÓN O DISTRIBUIDOR", size: 44, pill: true }], source: "GUÍAS DE PRECIOS DEL SECTOR" },
  calaw: { title: "LO QUE NADIE TE DICE", rows: [{ t: "AIRE GRATIS", size: 120, c: RED }, { t: "EN MUCHAS GASOLINERAS (O POR PROPINA)", size: 50 }, { t: "MEJOR: ASPIRADORAS EN AUTOLAVADOS", size: 48, pill: true, c: TEAL }] },
  airmath: { title: "EJEMPLO EN LATINOAMÉRICA", rows: [{ t: "ASPIRADORA DE $2,000 · $120 AL MES", size: 60 }, { t: "50 / 50 → $60 PARA TI", size: 72, c: TEAL }, { t: "≈ 3 AÑOS PARA RECUPERARLA", size: 52, pill: true }] },
  hipcamp: { title: "HIPCAMP · EE. UU., SEGÚN LA EMPRESA", rows: [{ t: "$31M+", size: 160, c: TEAL }, { t: "PARA PROPIETARIOS RURALES EN UN AÑO", size: 52 }, { t: "MENDOCINO: ≈ $7,500 AL AÑO POR ANFITRIÓN", size: 44, pill: true }], source: "HIPCAMP, COMUNICADO 2022" },
  campmath: { title: "EJEMPLO EN LATINOAMÉRICA", rows: [{ t: "$15 LA NOCHE × 120 NOCHES", size: 68 }, { t: "≈ $1,800", size: 150, c: TEAL }, { t: "AL AÑO, ANTES DE COMISIONES", size: 50 }] },
  chris: { title: "CHRIS BROWN · SIGNS OF GOOD", rows: [{ t: "≈ 30 ESPECTACULARES · ARKANSAS, EE. UU.", size: 54 }, { t: "≈ $30,000 AL MES (SEGÚN EL PROGRAMA)", size: 56, c: TEAL }, { t: "≈ 5 HORAS A LA SEMANA", size: 54, pill: true }], source: "THE SIDE HUSTLE SHOW, EP. 608 (2024)" },
  bbcost: { title: "LO QUE CUESTA UN ESPECTACULAR (EE. UU.)", rows: [{ t: "TRADICIONAL: $50K–$200K", size: 66 }, { t: "DIGITAL: $250K+", size: 70, c: RED }, { t: "EN LATAM: MENOS, PERO DECENAS DE MILES", size: 46, pill: true, c: TEAL }], source: "GUÍAS DEL SECTOR" },
  bbrent: { title: "LO QUE SE COBRA (EE. UU.)", rows: [{ t: "PUEBLO PEQUEÑO: $200–$300 AL MES", size: 60 }, { t: "BUENA UBICACIÓN: $800–$5,000 AL MES", size: 58, c: TEAL }, { t: "EN LATAM: DEPENDE DE LA AVENIDA", size: 46, pill: true }] },
  hba: { title: "EL PROBLEMA DE LOS PERMISOS", rows: [{ t: "1965", size: 170, c: RED }, { t: "HIGHWAY BEAUTIFICATION ACT (EE. UU.)", size: 54 }, { t: "EN LATAM: CADA CIUDAD TIENE SUS REGLAS", size: 46, pill: true, c: TEAL }] },
  bbmath: { title: "EJEMPLO EN LATINOAMÉRICA", rows: [{ t: "$250 − $50 DE TERRENO = $200 AL MES", size: 58 }, { t: "≈ $2,400 AL AÑO", size: 80, c: TEAL }, { t: "$30K PARA CONSTRUIRLO → 12+ AÑOS", size: 50, pill: true, c: RED }] },
  trailer: { title: "ARRANQUES REALES (EE. UU.)", rows: [{ t: "MATT WITHERS: 3 REMOLQUES EN ≈ 4 SEMANAS", size: 50 }, { t: "JUSTIN: 1 REMOLQUE, $40 LA NOCHE", size: 56, c: TEAL }], source: "BOOQABLE · PODCAST RENT IT OUT" },
  trailermath: { title: "EJEMPLO EN LATINOAMÉRICA", rows: [{ t: "REMOLQUE DE $1,500 · $30 AL DÍA × 8 DÍAS", size: 54 }, { t: "= $240 AL MES", size: 100, c: TEAL }, { t: "ALGO MÁS DE MEDIO AÑO PARA PAGARSE", size: 40, pill: true }] },
  mistakes: { title: "LOS 4 ERRORES", rows: [{ t: "1 · LO QUE ENTRA NO ES LO QUE QUEDA", size: 56 }, { t: "2 · SALTARSE LAS REGLAS", size: 60 }, { t: "3 · DEPENDER DE UNA SOLA PLATAFORMA", size: 56 }, { t: "4 · EMPEZAR POR EL MÁS CARO", size: 60 }] },
  ranking: { title: "EL RANKING DE FLOJERA", rows: [{ t: "9 · COCHERA O BODEGA", size: 54, c: TEAL }, { t: "8 · PRODUCTOS DIGITALES", size: 54 }, { t: "8 · ESPECTACULARES", size: 54 }, { t: "7 · MÁQUINAS DE AIRE Y ASPIRADORA", size: 54 }, { t: "6 · CAMPAMENTOS  ·  6 · REMOLQUES", size: 54 }, { t: "5 · PATIO O ALBERCA", size: 54, c: RED }] },
  costrank: { title: "ORDENADOS POR COSTO PARA EMPEZAR", rows: [{ t: "MÁS BARATOS: COCHERA · PATIO · DIGITALES", size: 52, c: TEAL }, { t: "EN MEDIO: MÁQUINAS DE AIRE · REMOLQUES", size: 52 }, { t: "MÁS CAROS: TERRENO (SI SE COMPRA) · ESPECTACULARES", size: 46, c: RED }] },
  leverage: { title: "SU VERDADERO NOMBRE", rows: [{ t: "FLOJO", size: 150, c: "#9a8a6a" }, { t: "=", size: 110 }, { t: "APALANCAMIENTO", size: 130, c: TEAL }] },
};
const Card: React.FC<{ id: string; s: number; a: number; b: number }> = ({ id, s, a, b }) => {
  if (id.startsWith("meter")) return <Meter id={id} s={s} a={a} b={b} />;
  const c = (LANG === "es" ? CARDS_ES : CARDS)[id]; const gap = c.rows.length > 4 ? 120 : c.rows.length > 3 ? 150 : 170;
  return <Frame s={s} a={a} b={b} title={c.title} source={c.source}><Rows s={s} a={a} rows={c.rows} gap={gap} step={c.rows.length > 4 ? 0.6 : 0.9} /></Frame>; };

const ClipShot: React.FC<{ src: number; s: number; a: number; b: number; rate?: number }> = ({ src, s, a, b, rate = 1 }) => {
  const z = interpolate(s, [a, b], [1.0, 1.06], clamp);
  return <AbsoluteFill style={{ overflow: "hidden", background: "#000" }}><AbsoluteFill style={{ transform: `scale(${z})` }}>
    <Sequence from={Math.round(a * FPS)}><OffthreadVideo src={staticFile(`laziest/${src}.mp4`)} muted playbackRate={rate} style={{ width: "100%", height: "100%", objectFit: "cover" }} /></Sequence></AbsoluteFill></AbsoluteFill>; };
const shotEl = (sh: Shot, s: number, a: number, b: number) => sh.type === "img"
  ? <Flow s={s} a={a} b={b} src={`laziest/${sh.src}.jpg`} mv={sh.mv!} focus={sh.focus} />
  : sh.type === "clip" ? <ClipShot src={sh.src!} s={s} a={a} b={b} rate={sh.rate} /> : <Card id={sh.id!} s={s} a={a} b={b} />;

const XF = 0.4;
const SH_ES: Shot[] = SH_EN.map((x, i) => ({ ...x, t: i === 0 ? 0 : Math.round(enToEs(x.t) * 1000) / 1000 }));
SH_ES.forEach((x, i) => { x.d = (SH_ES[i + 1]?.t ?? x.t + 5) - x.t; if (x.type === "clip") x.rate = Math.min(1, 4.9 / (x.d + 0.5)); });
const LBES: Record<string, string> = { "#1 · DIGITAL PRODUCTS": "#1 · PRODUCTOS DIGITALES", "#2 · GARAGE & STORAGE SPACE": "#2 · COCHERA O BODEGA", "#3 · BACKYARD & POOL RENTALS": "#3 · PATIO O ALBERCA", "#4 · AIR & VACUUM MACHINES": "#4 · MÁQUINAS DE AIRE Y ASPIRADORA", "#5 · LAND FOR CAMPSITES & RVS": "#5 · TERRENO PARA CAMPAMENTOS", "#6 · BILLBOARD ADVERTISING": "#6 · ESPECTACULARES", "#7 · TRAILER RENTALS": "#7 · RENTA DE REMOLQUES", "THE MISTAKES THAT KEEP REPEATING": "LOS ERRORES QUE MÁS SE REPITEN", "THE LAZINESS METER RANKING": "EL RANKING DE FLOJERA" };
const LB_ES = LB_EN.map((o) => ({ t: enToEs(o.t), label: LBES[o.label] ?? o.label }));
export const LAZ_ES_SHOTS = SH_ES;
const LaziestGen: React.FC<{ lang: "en" | "es" }> = ({ lang }) => { const f = useCurrentFrame(); const s = f / FPS; LANG = lang;
  const SH = lang === "es" ? SH_ES : SH_EN, LB = lang === "es" ? LB_ES : LB_EN, END = lang === "es" ? LAZ_ES_DUR : LAZ_DUR;
  (globalThis as any).__RIG = "flat"; (globalThis as any).__UBTR = undefined; (globalThis as any).__MXTR = undefined; (globalThis as any).__ES = undefined;
  let i = 0; for (let k = 0; k < SH.length; k++) if (SH[k].t <= s) i = k;
  const sh = SH[i], b = SH[i + 1]?.t ?? END; const k = (s - sh.t) / XF;
  const prev = i > 0 && k < 1 ? SH[i - 1] : null;
  const lb = LB.filter((o) => s >= o.t && s < o.t + 3.6).pop();
  return <AbsoluteFill style={{ background: "#000" }}>
    {prev && <AbsoluteFill>{shotEl(prev, s, prev.t, sh.t + XF)}</AbsoluteFill>}
    <AbsoluteFill style={{ opacity: prev ? interpolate(k, [0, 1], [0, 1], clamp) : 1 }}>{shotEl(sh, s, sh.t, b)}</AbsoluteFill>
    {lb && sh.type !== "card" && <svg width={1920} height={1080} style={{ position: "absolute" }}><g transform="translate(90,950)" opacity={interpolate(s, [lb.t, lb.t + 0.35, lb.t + 3.1, lb.t + 3.6], [0, 1, 1, 0], clamp)}>
      <rect x={0} y={-58} width={lb.label.length * 30 + 120} height={108} rx={54} fill={TEAL} stroke="#fff6e2" strokeWidth={5} />
      <circle cx={54} cy={-4} r={20} fill={MUSTARD} />
      <text x={92} y={14} fontFamily={S.bold} fontWeight={900} fontSize={48} fill="#fff6e2">{lb.label}</text></g></svg>}
  </AbsoluteFill>; };
export const Laziest: React.FC = () => <LaziestGen lang="en" />;
export const LaziestES: React.FC = () => <LaziestGen lang="es" />;
// audio: narrator + each clip's own sound, kept low (CLIP_VOL) so it never covers the voice
export const LaziestAudio: React.FC = () => <AbsoluteFill><Audio src={staticFile("laziest/vo_en.wav")} />
  {SH.filter((x) => x.type === "clip").map((x, k) => <Sequence key={k} from={Math.round(x.t * FPS)} durationInFrames={Math.max(1, Math.round(Math.min(x.d + XF, 5) * FPS))}>
    <Audio src={staticFile(`laziest/${x.src}.mp4`)} volume={CLIP_VOL} /></Sequence>)}</AbsoluteFill>;
void BLUE;
