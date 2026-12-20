// ES (LatAm) dub helpers: ES time <-> EN time warps + on-screen translation.
import { trMixES } from "./dict_es";
import w1 from "./warp_es_p1.json";
import w2 from "./warp_es_p2.json";
const mkLerp = (xs: number[], ys: number[]) => (t: number) => { if (t <= xs[0]) return ys[0]; if (t >= xs[xs.length - 1]) return ys[ys.length - 1];
  let lo = 0, hi = xs.length - 1; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (xs[m] <= t) lo = m; else hi = m; } return ys[lo] + (ys[hi] - ys[lo]) * (t - xs[lo]) / (xs[hi] - xs[lo]); };
export type Warp = { WES: (t: number) => number; EES: (t: number) => number; dur: number; paras: Record<string, [number, number]> };
const mk = (w: any): Warp => ({ WES: mkLerp(w.es, w.en), EES: mkLerp(w.en, w.es), dur: w.dur, paras: w.paras });
export const WARP1 = mk(w1), WARP2 = mk(w2);
export const setES = (on: boolean) => { const g = globalThis as any; g.__MXTR = on ? trMixES : undefined; g.__UBTR = on ? trMixES : undefined; g.__ES = on ? true : undefined; };
export const translateDom = () => { const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n: Node | null;
  while ((n = tw.nextNode())) { const v = n.nodeValue ?? ""; if (!/[A-Za-z]/.test(v)) continue; const t = trMixES(v); if (t !== v) n.nodeValue = t; } };
/** accent-insensitive Spanish word list for makeCue */
export const esWords = (W: { w: string; s: number; e: number }[]): [string, number, number][] =>
  W.map((x) => [x.w.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9'$-]/g, ""), x.s, x.e]);
