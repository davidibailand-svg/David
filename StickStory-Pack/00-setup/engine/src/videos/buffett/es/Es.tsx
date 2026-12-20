// Spanish (LatAm) dub of the Buffett documentary: one continuous Spanish VO; the four English parts are replayed
// through a sentence-level ES->EN time warp and their on-screen text is translated in the DOM.
import React, { useLayoutEffect } from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { BuffettP1, SFX_P1 } from "../P1";
import { BuffettP2, SFX_P2 } from "../P2";
import { BuffettP3, SFX_P3 } from "../P3";
import { BuffettP4, SFX_P4 } from "../P4";
import { trBuffettES } from "./dict";
import warp from "./warp.json";

const FPS = 30;
export const ES_DUR = warp.dur;
const OFF = warp.off;
const PARTS = [BuffettP1, BuffettP2, BuffettP3, BuffettP4];
const SFXS = [SFX_P1, SFX_P2, SFX_P3, SFX_P4];
const lerp = (xs: number[], ys: number[]) => (t: number) => { if (t <= xs[0]) return ys[0]; if (t >= xs[xs.length - 1]) return ys[ys.length - 1];
  let lo = 0, hi = xs.length - 1; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (xs[m] <= t) lo = m; else hi = m; } return ys[lo] + (ys[hi] - ys[lo]) * (t - xs[lo]) / (xs[hi] - xs[lo]); };
const W = lerp(warp.es, warp.en);   // ES seconds -> EN global seconds
const E = lerp(warp.en, warp.es);   // EN global seconds -> ES seconds
const partAt = (T: number) => { let k = 0; for (let i = 0; i < OFF.length; i++) if (T >= OFF[i]) k = i; return k; };
const translateDom = () => { const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n: Node | null;
  while ((n = tw.nextNode())) { const v = n.nodeValue ?? ""; if (!/[A-Za-z]/.test(v)) continue; const t = trBuffettES(v); if (t !== v) n.nodeValue = t; } };

export const BuffettES: React.FC = () => { const frame = useCurrentFrame(); const t = frame / FPS; const k = partAt(W(t));
  (globalThis as any).__ES = true; (globalThis as any).__UBWARP = (x: number) => W(x) - OFF[k];
  useLayoutEffect(() => { translateDom(); }, [frame]);
  const C = PARTS[k];
  return <AbsoluteFill style={{ background: "#000" }}>
    <C />
    <Audio src={staticFile("buffett/es/vo_full.wav")} />
    {SFXS.map((list, p) => list.map(([st, n, v], i) => <Sequence key={`${p}-${i}`} from={Math.round(E(OFF[p] + st) * FPS)}>
      <Audio src={staticFile(`sfx_foley/${n}.wav`)} volume={v * 0.3} /></Sequence>))}
  </AbsoluteFill>; };
