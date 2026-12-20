// "30 Cheap Mini Machines on Amazon to Make Money" — EN part 2 (food block, #11–#19), STICKMAN standard v2.
import React from "react";
import { AbsoluteFill, Audio, interpolate, useCurrentFrame } from "remotion";
import { Shot, Flash, type Tr } from "../../styles/stickstory/core";
import { SfxTrack, Vignette, type Sfx } from "../../styles/stickstory/stickmanKit";
import { mimg } from "./kit";
import * as C from "./ShotsC";

export const MAQ2_DUR = 487;
const SHOTS: [number, number, React.FC, Tr][] = [
  [0, 10.2, C.F1, "cut"], [10.2, 34.9, C.F2, "zoom"],
  [34.9, 58.9, C.CC1, "whip"], [58.9, 73.3, C.CC2, "zoom"], [73.3, 91.6, C.CC3, "whip"],
  [91.6, 115.4, C.SI1, "whip"], [115.4, 138.5, C.SI2, "zoom"],
  [138.5, 161.4, C.PC1, "whip"], [161.4, 192.3, C.PC2, "zoom"],
  [192.3, 220.1, C.BW1, "whip"], [220.1, 244.8, C.BW2, "whip"],
  [244.8, 266.6, C.DN1, "whip"], [266.6, 286.8, C.DN2, "zoom"],
  [286.8, 308.1, C.CR1, "whip"], [308.1, 329.8, C.CR2, "cut"],
  [329.8, 356.8, C.DH1, "whip"], [356.8, 380.4, C.DH2, "zoom"],
  [380.4, 407.1, C.SL1, "whip"], [407.1, 429.0, C.SL2, "zoom"],
  [429.0, 449.5, C.EP1, "whip"], [449.5, MAQ2_DUR + 1, C.EP2, "zoom"],
];
const P = (ts: number[], v = 0.45): Sfx[] => ts.map((t) => [t, "pop_soft", v]);
export const SFX2: Sfx[] = [
  [3.2, "whoosh", 0.3], ...P([5.0, 5.6, 6.2]), [9.2, "chime", 0.4], [10.8, "stamp", 0.4], ...P([16.2, 23.4, 24.4, 25.4]), [22.6, "boom_soft", 0.3], ...P([27.4, 30.4]),
  [35.0, "whoosh", 0.3], [37.0, "whir", 0.2, 52.0], ...P([40.9, 43.4, 45.6, 47.6, 50.6]), [52.0, "chime", 0.3],
  [59.0, "paper_slap", 0.4], ...P([62.6, 64.4, 65.8]), [69.6, "typewriter", 0.2, 72.6], [72.7, "kaching", 0.4], ...P([74.0, 76.2, 80.4]), [80.8, "coin_drop", 0.35], [88.6, "chime", 0.4],
  [91.7, "whoosh", 0.3], ...P([92.8, 93.6, 99.4, 105.0, 108.6]), [111.0, "hiss", 0.25], [115.6, "pop_soft", 0.5], [119.3, "chime", 0.3], [122.9, "boom_soft", 0.3], ...P([127.0, 128.2, 131.6, 132.6]),
  [138.6, "whoosh", 0.3], [139.0, "popcorn_pops", 0.25, 160.0], ...P([142.4, 147.6, 152.2, 156.0]),
  [163.9, "paper_slap", 0.4], ...P([167.0, 169.6, 170.2, 175.2]), [172.0, "hiss", 0.3], ...P([179.3, 180.0, 181.6, 188.6]),
  [192.4, "whoosh", 0.3], ...P([196.0, 198.8, 204.6, 209.0, 213.2]), [224.0, "click", 0.6], ...P([220.6, 223.4, 223.8, 229.4, 232.0, 233.0, 234.0, 237.8, 241.4]),
  [244.9, "whoosh", 0.3], [248.0, "hiss", 0.2], ...P([249.0, 253.6, 258.2, 262.0]), ...P([266.8, 270.4, 272.0, 273.6, 275.0]), [280.6, "boom_soft", 0.4],
  [286.9, "whoosh", 0.3], [293.0, "paper_flip", 0.3], ...P([290.0, 297.8, 298.6, 299.4, 302.6, 305.6]), [308.3, "pop_soft", 0.5], [311.2, "typewriter", 0.2, 318.6], [320.3, "footsteps", 0.35], [325.4, "chime", 0.4],
  [329.9, "whoosh", 0.3], [331.0, "whir", 0.15, 345.0], ...P([333.4, 334.0, 341.6, 350.0, 353.0, 354.2]), ...P([357.0, 361, 361.4, 361.8, 366.6]), ...P([369.6, 372.4, 373.4, 374.6, 377.0]),
  [380.5, "whoosh", 0.3], ...P([384.4, 385.4, 391.6]), [395.0, "clunk", 0.5], [395.6, "hiss", 0.3], [398.6, "pop_soft", 0.5], [402.6, "whir", 0.25, 405.0], [405.0, "pop_soft", 0.5],
  ...P([407.2, 412.6, 414.6, 415.6, 419.8, 423.6]), [409.6, "whoosh", 0.25],
  [429.1, "whoosh", 0.3], [434.0, "beep_print", 0.35, 438.6], [439.9, "chime", 0.4], ...P([433.4, 443.6, 443.8]), ...P([449.7, 455.8, 459.2, 466.2, 472.2, 476.4]), [481.0, "boom_soft", 0.3],
  ...SHOTS.filter(([, , , tr]) => tr === "whip").map(([a]) => [a - 0.18, "whoosh", 0.35] as Sfx),
  ...SHOTS.filter(([, , , tr]) => tr === "zoom").map(([a]) => [a - 0.9, "riser", 0.18] as Sfx),
];
const Fade: React.FC = () => { const f = useCurrentFrame(); const o = interpolate(f, [(MAQ2_DUR - 1.5) * 30, MAQ2_DUR * 30], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }); return <AbsoluteFill style={{ background: "#000", opacity: o }} />; };
export const Maquinas2: React.FC<{ es?: boolean }> = ({ es }) => { (globalThis as any).__RIG = "flat"; if (!es) { (globalThis as any).__UBWARP = undefined; (globalThis as any).__ES = undefined; (globalThis as any).__UBTR = undefined; }
  return <AbsoluteFill style={{ background: "#000" }}>
    {SHOTS.map(([a, b, Comp, tr], i) => <Shot key={i} a={a} b={b} inTr={tr} outTr={SHOTS[i + 1]?.[3] === "whip" ? "whip" : "cut"} id={`n${i}`}><Comp /></Shot>)}
    {SHOTS.filter(([, , , tr]) => tr === "zoom").map(([a], i) => <Flash key={i} t={a} max={0.45} />)}
    <Vignette />{!es && <Fade />}
    {!es && <Audio src={mimg("vo2.wav")} />}
    {!es && <SfxTrack list={SFX2} gain={0.5} />}
  </AbsoluteFill>; };
