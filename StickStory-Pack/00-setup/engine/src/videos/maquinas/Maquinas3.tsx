// "30 Cheap Mini Machines on Amazon to Make Money" — EN part 3 (services, own brand, #30, closing), STICKMAN standard v2.
import React from "react";
import { AbsoluteFill, Audio, interpolate, useCurrentFrame } from "remotion";
import { Shot, Flash, type Tr } from "../../styles/stickstory/core";
import { SfxTrack, Vignette, type Sfx } from "../../styles/stickstory/stickmanKit";
import { mimg } from "./kit";
import * as D from "./ShotsD";

export const MAQ3_DUR = 689;
const SHOTS: [number, number, React.FC, Tr][] = [
  [0, 21.1, D.S0, "cut"], [21.1, 42.3, D.KS1, "whip"], [42.3, 69.1, D.KS2, "cut"], [69.1, 92.7, D.KY1, "whip"], [92.7, 120.2, D.KY2, "zoom"],
  [120.2, 146.1, D.HL1, "whip"], [146.1, 172.7, D.HL2, "zoom"], [172.7, 197.6, D.PW1, "whip"], [197.6, 219.9, D.PW2, "zoom"], [219.9, 232.7, D.CTA2, "whip"],
  [232.7, 253.7, D.OZ1, "whip"], [253.7, 296.7, D.OZ2, "zoom"], [296.7, 322.3, D.PP1, "whip"], [322.3, 343.0, D.PP2, "cut"],
  [343.0, 363.6, D.SP1, "whip"], [363.6, 396.7, D.SP2, "cut"], [396.7, 405.8, D.TB, "zoom"],
  [405.8, 438.4, D.CN1, "whip"], [438.4, 453.1, D.CN2, "cut"], [453.1, 474.6, D.SO1, "whip"], [474.6, 493.9, D.SO2, "zoom"],
  [493.9, 510.9, D.BA1, "whip"], [510.9, 529.2, D.BA2, "zoom"],
  [529.2, 560.8, D.EX1, "whip"], [560.8, 584.7, D.EX2, "whip"], [584.7, 604.0, D.EX3, "cut"], [604.0, 622.2, D.EX4, "zoom"],
  [622.2, 649.3, D.CL1, "zoom"], [649.3, 672.8, D.CL2, "whip"], [672.8, MAQ3_DUR + 1, D.CL3, "whip"],
];
const P = (ts: number[], v = 0.45): Sfx[] => ts.map((t) => [t, "pop_soft", v]);
export const SFX3: Sfx[] = [
  [2.0, "chime", 0.35], ...P([7.2, 11.6, 12.4, 14.6, 16.0, 17.4]), [12.0, "boom_soft", 0.3],
  [21.2, "whoosh", 0.3], ...P([22.6, 27.0, 28.4, 31.6]), [27.2, "whir", 0.2, 29.0], ...P([39.2, 43.6]), [47.0, "whir", 0.2, 49.0], ...P([55.0, 58.4, 58.6, 58.8, 59.0, 59.2, 59.4, 64.0, 65.6]),
  [69.2, "whoosh", 0.3], ...P([70.4, 77.4, 80.0]), [77.2, "whir", 0.25, 82.0], ...P([83.3, 83.6, 86.6, 88.6]), [92.9, "pop_soft", 0.5], [96.6, "chime", 0.3], [101.4, "pop_soft", 0.45], [103.6, "boom_soft", 0.35], [106.6, "kaching", 0.4], ...P([112.0, 112.4, 112.6, 113.4, 116.6]),
  [120.3, "whoosh", 0.3], ...P([123.2, 126.4, 131.0, 135.0]), [137.0, "whir", 0.2, 140.0], ...P([140.2, 143.8, 146.3, 151.4, 158.0]), [163.8, "chime", 0.35], ...P([167.2, 168.2]),
  [172.8, "whoosh", 0.3], [176.0, "hiss", 0.3], ...P([173.6, 184.0, 190.0, 190.4, 191.6]), ...P([198.4, 199.8, 201.2, 202.6, 205.0, 208.8, 214.0]), [215.6, "boom_soft", 0.3],
  [220.2, "riser", 0.2], [224.4, "boom_soft", 0.3], [228.6, "pop_soft", 0.5], [230.6, "click", 0.7], [230.8, "chime", 0.35],
  [232.8, "whoosh", 0.3], ...P([234.4, 236.6, 237.8, 239.0, 242.0]), [249.6, "stamp", 0.4], [253.8, "boom_soft", 0.45], ...P([256.2, 262.4, 268.4, 271.0]), [275.6, "boom_soft", 0.35], ...P([276.4, 279.6, 286.8, 287.6, 288.3]), [289.2, "creak", 0.35], [291.0, "pop_soft", 0.5],
  [296.8, "whoosh", 0.3], ...P([301.0, 304.0]), [305.0, "beep_print", 0.35, 308.0], ...P([310.4, 314.2, 319.0]), ...P([325.8, 326, 326.4, 326.8, 327.2, 330.6, 336.6, 339.0]),
  [343.1, "whoosh", 0.3], ...P([344.4, 346.6, 351.8, 353.6]), [356.8, "hiss", 0.35, 363.4], ...P([357.4, 360.4]), [369.2, "stamp", 0.5], ...P([371.4, 375.2, 380.2]), [385.0, "boom_soft", 0.3], ...P([389.8, 391.2, 392.6]),
  [397.0, "chime", 0.4], ...P([400.8, 401.4, 402.0, 403.4]),
  [405.9, "whoosh", 0.3], [412.0, "marker", 0.3], ...P([413.0, 418.4, 420.4]), ...P([424.2, 425.0, 425.6, 429.6, 434.2]), ...P([438.6, 444.0]), [441.8, "marker", 0.35], [448.4, "chime", 0.3],
  [453.2, "whoosh", 0.3], ...P([454.0, 456.4]), [462.0, "typewriter", 0.15, 468.0], ...P([470.4, 471.6, 472.8, 474.8]), [477.6, "clunk", 0.4], ...P([481.0, 482.4, 487.0, 490.4]),
  [494.0, "whoosh", 0.3], ...P([494.2, 499.4]), [499.2, "soda_pour", 0.3, 503.0], [503.4, "paper_slap", 0.35], ...P([506.6, 508.8, 511.0, 514.2, 515.0, 516.6, 520.4, 522.6, 525.0]),
  [529.4, "riser", 0.3], [536.3, "boom_soft", 0.6], [536.4, "chime", 0.45], [542.6, "pop_soft", 0.5], [549.3, "hiss", 0.35, 556.0], [557.0, "chime", 0.35],
  ...P([561.0, 561.4]), [565.6, "typewriter", 0.2, 568.6], [568.7, "kaching", 0.4], ...P([572.2, 577.0]), ...P([584.9, 588.6, 590.9, 592.6, 594.6, 596.6]), [599.0, "stamp", 0.55],
  ...P([604.2, 607.6, 610.6, 614.2, 615.4, 616.6, 618.4]), [618.8, "boom_soft", 0.3],
  [622.4, "chime", 0.4], ...P([627.2, 630.9, 638.2, 644.2], 0.5), [649.4, "pop_soft", 0.5], [653.0, "marker", 0.35], ...P([661.3, 662.8, 665.0, 667.0, 668.0, 669.6]),
  [673.4, "pop_soft", 0.5], [673.6, "popcorn_pops", 0.2, 684.0], [685.6, "chime", 0.4],
  ...SHOTS.filter(([, , , tr]) => tr === "whip").map(([a]) => [a - 0.18, "whoosh", 0.35] as Sfx),
  ...SHOTS.filter(([, , , tr]) => tr === "zoom").map(([a]) => [a - 0.9, "riser", 0.18] as Sfx),
];
const Fade: React.FC = () => { const f = useCurrentFrame(); const o = interpolate(f, [(MAQ3_DUR - 1.5) * 30, MAQ3_DUR * 30], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }); return <AbsoluteFill style={{ background: "#000", opacity: o }} />; };
export const Maquinas3: React.FC<{ es?: boolean }> = ({ es }) => { (globalThis as any).__RIG = "flat"; if (!es) { (globalThis as any).__UBWARP = undefined; (globalThis as any).__ES = undefined; (globalThis as any).__UBTR = undefined; }
  return <AbsoluteFill style={{ background: "#000" }}>
    {SHOTS.map(([a, b, Comp, tr], i) => <Shot key={i} a={a} b={b} inTr={tr} outTr={SHOTS[i + 1]?.[3] === "whip" ? "whip" : "cut"} id={`o${i}`}><Comp /></Shot>)}
    {SHOTS.filter(([, , , tr]) => tr === "zoom").map(([a], i) => <Flash key={i} t={a} max={0.45} />)}
    <Vignette />{!es && <Fade />}
    {!es && <Audio src={mimg("vo3.wav")} />}
    {!es && <SfxTrack list={SFX3} gain={0.5} />}
  </AbsoluteFill>; };
