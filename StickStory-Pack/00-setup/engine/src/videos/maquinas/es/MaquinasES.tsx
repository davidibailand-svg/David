// Spanish (LatAm) version of "30 mini máquinas de Amazon": each English part replayed through a word-level ES->EN
// time warp (paragraph-anchored), Spanish VO, SFX re-timed with the inverse warp, on-screen text translated.
import React, { useLayoutEffect } from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { SfxTrack, Vignette } from "../../../styles/stickstory/stickmanKit";
import { Maquinas1, SFX1 } from "../Maquinas";
import { Maquinas2, SFX2 } from "../Maquinas2";
import { Maquinas3, SFX3 } from "../Maquinas3";
import { trMaqES } from "./dict";
import warp from "./warp.json";

const FPS = 30;
const lerp = (xs: number[], ys: number[]) => (t: number) => { if (t <= xs[0]) return ys[0]; if (t >= xs[xs.length - 1]) return ys[ys.length - 1];
  let lo = 0, hi = xs.length - 1; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (xs[m] <= t) lo = m; else hi = m; } return ys[lo] + (ys[hi] - ys[lo]) * (t - xs[lo]) / (xs[hi] - xs[lo]); };
const W = (k: 1 | 2 | 3) => lerp((warp as any)[k].es, (warp as any)[k].en);
const E = (k: 1 | 2 | 3) => lerp((warp as any)[k].en, (warp as any)[k].es);
export const ES_DUR = { 1: (warp as any)[1].dur, 2: (warp as any)[2].dur, 3: (warp as any)[3].dur } as Record<1 | 2 | 3, number>;
const PARTS = { 1: Maquinas1, 2: Maquinas2, 3: Maquinas3 };
const SFXS = { 1: SFX1, 2: SFX2, 3: SFX3 };
const translateDom = () => { const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n: Node | null;
  while ((n = tw.nextNode())) { const v = n.nodeValue ?? ""; if (!/[A-Za-z]/.test(v)) continue; const t = trMaqES(v); if (t !== v) n.nodeValue = t; } };

const MaqES: React.FC<{ k: 1 | 2 | 3 }> = ({ k }) => { const frame = useCurrentFrame(); const w = W(k), e = E(k);
  (globalThis as any).__RIG = "flat"; (globalThis as any).__ES = true; (globalThis as any).__UBWARP = w; (globalThis as any).__UBTR = trMaqES;
  useLayoutEffect(() => { translateDom(); }, [frame]);
  const C = PARTS[k];
  return <AbsoluteFill style={{ background: "#000" }}>
    <C es />
    <Audio src={staticFile(`maquinas/vo_es${k}.wav`)} />
    <SfxTrack list={SFXS[k]} gain={0.5} map={e} />
  </AbsoluteFill>; };
export const MaquinasES1: React.FC = () => <MaqES k={1} />;
export const MaquinasES2: React.FC = () => <MaqES k={2} />;
export const MaquinasES3: React.FC = () => <MaqES k={3} />;
