// Spanish (LatAm) dubbed versions: same scenes, time-warped to the Spanish VO, on-screen text translated.
import React, { useLayoutEffect } from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { UBPart1 } from "./Part1";
import { UBPart2 } from "./Part2";
import { UBPart3 } from "./Part3";
import { UBPart4 } from "./Part4"; import { UBPart5 } from "./Part5"; import { UBPart6 } from "./P6";
import { trES } from "./es/dict";
import w1 from "./es/warp_p1.json";
import w2 from "./es/warp_p2.json";
import w3 from "./es/warp_p3.json";
import w4 from "./es/warp_p4.json"; import w5 from "./es/warp_p5.json"; import w6 from "./es/warp_p6.json";
type W = { es: number[]; en: number[]; dur: number };
export const ES_WARPS: W[] = [w1, w2, w3, w4, w5, w6];
const warpFn = (w: W) => (t: number) => { const xs = w.es, ys = w.en; if (t <= xs[0]) return ys[0]; if (t >= xs[xs.length - 1]) return ys[ys.length - 1];
  let lo = 0, hi = xs.length - 1; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (xs[m] <= t) lo = m; else hi = m; } return ys[lo] + (ys[hi] - ys[lo]) * (t - xs[lo]) / (xs[hi] - xs[lo]); };
const PARTS = [UBPart1, UBPart2, UBPart3, UBPart4, UBPart5, UBPart6];
const translateDom = () => { const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n: Node | null;
  while ((n = tw.nextNode())) { const v = n.nodeValue ?? ""; if (!/[A-Za-z]/.test(v)) continue; const t = trES(v); if (t !== v) n.nodeValue = t; } };
export const UBEsPart: React.FC<{ part: number; audio?: boolean }> = ({ part, audio = true }) => {
  (globalThis as any).__UBWARP = warpFn(ES_WARPS[part - 1]); (globalThis as any).__UBTR = trES;
  const frame = useCurrentFrame(); // re-render (and re-translate) on every frame
  useLayoutEffect(() => { translateDom(); }, [frame]);
  const C = PARTS[part - 1];
  return <AbsoluteFill><C audio={false} />{audio && <Audio src={staticFile(`ugly-businesses-10k/mix_es_p${part}.wav`)} />}</AbsoluteFill>;
};
