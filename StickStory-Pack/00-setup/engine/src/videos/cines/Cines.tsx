// "How Movie Theaters Make Money (It's Not Movies)" — full EN video, STICKMAN standard v2.
import React from "react";
import { AbsoluteFill, Audio } from "remotion";
import { Shot, Flash, type Tr } from "../../styles/stickstory/core";
import { SfxTrack, Vignette, type Sfx } from "../../styles/stickstory/stickmanKit";
import { img } from "./sets";
import * as A from "./ShotsA";
import * as B from "./ShotsB";
import * as C from "./ShotsC";

export const CINES_DUR = 669;
const SHOTS: [number, number, React.FC, Tr][] = [
  [0, 7.7, A.A1, "cut"], [7.7, 20.3, A.A2, "whip"], [20.3, 23.9, A.A3, "zoom"], [23.9, 34.4, A.A4, "whip"], [34.4, 39.1, A.A5, "cut"], [39.1, 46.3, A.A6, "zoom"],
  [46.3, 60.5, A.A7, "whip"], [60.5, 72.2, A.A8, "cut"], [72.2, 84.7, A.A9, "whip"], [84.7, 98.9, A.A10, "zoom"], [98.9, 110.9, A.A11, "cut"], [110.9, 120.3, A.A12, "whip"],
  [120.3, 130.8, A.A13, "whip"], [130.8, 145.8, A.A14, "whip"], [145.8, 158.2, A.A15, "zoom"], [158.2, 176.0, A.A16, "cut"], [176.0, 184.6, A.A17, "whip"], [184.6, 199.7, A.A18, "zoom"],
  [199.7, 211.9, A.A19, "whip"], [211.9, 216.8, A.A20, "whip"],
  [216.8, 226.0, B.B1, "cut"], [226.0, 236.0, B.B2, "zoom"], [236.0, 247.3, B.B3, "cut"], [247.3, 257.4, B.B4, "whip"], [257.4, 273.1, B.B5, "whip"], [273.1, 280.9, B.B6, "zoom"],
  [280.9, 294.9, B.B7, "whip"], [294.9, 309.8, B.B8, "zoom"], [309.8, 325.4, B.B9, "whip"], [325.4, 334.5, B.B10, "whip"], [334.5, 346.0, B.B11, "cut"], [346.0, 367.1, B.B12, "whip"],
  [367.1, 384.2, B.B13, "whip"], [384.2, 397.6, B.B14, "zoom"], [397.6, 406.2, B.B15, "whip"], [406.2, 429.6, B.B16, "whip"], [429.6, 444.6, B.B17, "zoom"], [444.6, 452.0, B.B18, "cut"],
  [452.0, 468.8, C.C1, "whip"], [468.8, 481.7, C.C2, "whip"], [481.7, 492.9, C.C3, "cut"], [492.9, 503.8, C.C4, "whip"], [503.8, 513.0, C.C5, "whip"], [513.0, 525.7, C.C6, "zoom"],
  [525.7, 542.7, C.C7, "cut"], [542.7, 554.6, C.C8, "cut"], [554.6, 573.0, C.C9, "whip"], [573.0, 592.1, C.C10, "zoom"], [592.1, 598.8, C.C11, "whip"], [598.8, 609.3, C.C12, "whip"],
  [609.3, 634.3, C.C13, "zoom"], [634.3, 648.6, C.C14, "whip"], [648.6, 655.8, C.C15, "zoom"], [655.8, CINES_DUR + 1, C.C16, "cut"],
];

const P = (ts: number[], v = 0.5): Sfx[] => ts.map((t) => [t, "pop_soft", v]);
const SFX: Sfx[] = [
  // ambience beds (very low, faded)
  [0, "city_night", 0.35, 7.8], [39.1, "city_night", 0.3, 46.4], [120.3, "city_night", 0.3, 130.9], [211.9, "city_night", 0.3, 216.9], [634.3, "city_night", 0.3, 648.7],
  [7.7, "popcorn_pops", 0.28, 20.4], [309.8, "popcorn_pops", 0.25, 325.5], [367.1, "popcorn_pops", 0.22, 384.3], [492.9, "popcorn_pops", 0.22, 503.9],
  // part A
  [1.4, "footsteps", 0.4], [3.6, "whoosh", 0.3], [3.75, "paper_flip", 0.5], ...P([5.0, 5.4, 6.3]), [8.1, "footsteps", 0.35], ...P([11.2]), [12.2, "soda_pour", 0.45], ...P([14.2, 15.0, 15.4]),
  [19.2, "kaching", 0.6], ...P([20.6, 21.4]), [22.0, "boom_soft", 0.45], ...P([26.9, 29.9, 30.5, 31.0, 31.5], 0.45), [33.1, "stamp", 0.6], ...P([36.5]), [37.9, "boom_soft", 0.4],
  [41.6, "marker", 0.4], ...P([44.9, 46.6, 50.8, 54.0]), [57.3, "stamp", 0.6], [57.9, "boom_soft", 0.55], [62.7, "paper_slap", 0.5], [67.3, "paper_slap", 0.5], ...P([74.1, 76.9, 79.8]),
  ...P([87.8, 92.2]), [96.5, "boom_soft", 0.4], ...P([103.5, 106.5]), [108.4, "coin_drop", 0.4], ...P([113.5, 114.2, 118.5, 119.7]), ...P([121.7, 126.4]), [127.8, "footsteps", 0.3],
  [133.9, "whoosh", 0.35], ...P([137.9, 138.5, 139.4]), [141.9, "paper_slap", 0.45], ...P([151.2, 154.5]), [160.6, "riser", 0.3], [167.7, "boom_soft", 0.6], [172.1, "paper_slap", 0.45],
  ...P([177.0, 179.4]), [179.0, "paper_flip", 0.5], [190.9, "marker", 0.45], [195.1, "marker", 0.45], ...P([194.4]), [202.2, "coin_drop", 0.4], ...P([204.9, 205.5, 206.2, 207.0, 207.8, 208.4], 0.45), [214.7, "creak", 0.4],
  // part B
  [219.1, "riser", 0.3], [222.4, "chime", 0.45], [229.5, "paper_slap", 0.5], ...P([230.3, 237.8]), [240.4, "boom_soft", 0.45], [243.0, "paper_flip", 0.4], [244.6, "coin_drop", 0.35],
  [252.4, "paper_slap", 0.45], ...P([253.8, 260.6, 267.9, 269.5]), [259.6, "paper_slap", 0.45], [275.4, "whoosh", 0.35], [287.6, "marker", 0.45], [292.2, "marker", 0.4], [293.4, "marker", 0.4], ...P([289.6]),
  ...P([297.6, 298.9, 303.6]), [305.0, "coin_drop", 0.4], [316.6, "money_rustle", 0.4], [320.6, "whoosh", 0.35], ...P([328.8], 0.6), [339.3, "whoosh", 0.25], [344.3, "boom_soft", 0.55], [344.4, "stamp", 0.4],
  ...P([349.4, 357.8, 362.3]), [355.1, "paper_slap", 0.45], [358.6, "kaching", 0.45], ...P([371.7]), [374.8, "soda_pour", 0.4], [378.0, "chime", 0.4], [380.3, "coin_drop", 0.3], [383.0, "coin_drop", 0.4],
  ...P([388.0, 392.4]), [395.3, "kaching", 0.5], ...P([402.7, 411.4, 417.6, 424.1]), [428.3, "paper_flip", 0.4], ...P([433.3, 434.0, 435.1, 436.6, 439.9], 0.45), [446.8, "riser", 0.35],
  // part C
  ...P([458.4, 461.3, 464.4]), [467.2, "boom_soft", 0.55], [469.4, "coin_drop", 0.35], [470.7, "coin_drop", 0.3], [472.0, "coin_drop", 0.3], [477.1, "boom_soft", 0.45], [482.0, "paper_flip", 0.45], [485.5, "stamp", 0.6],
  ...P([496.6, 497.8]), [499.6, "money_rustle", 0.4], ...P([509.3, 510.3]), [519.5, "boom_soft", 0.45], [522.9, "riser", 0.35], [524.3, "boom_soft", 0.6], ...P([528.7, 529.2, 530.0, 531.2, 531.8], 0.45),
  ...P([538.9, 543.8, 544.9, 546.5, 554.9]), [556.1, "boom_soft", 0.45], ...P([558.0, 563.2]), [564.3, "coin_drop", 0.4], [570.4, "stamp", 0.6], ...P([577.9]), [580.0, "whoosh", 0.3],
  ...P([594.8, 596.3, 606.1, 606.4, 606.7]), [614.2, "paper_slap", 0.45], [620.2, "paper_slap", 0.45], [628.3, "paper_slap", 0.45], ...P([637.7, 640.3, 645.0]), [650.2, "whoosh", 0.3], ...P([652.1]),
  [656.0, "chime", 0.45], ...P([659.5, 661.7]), [666.6, "curtain", 0.5],
  // transitions
  ...SHOTS.filter(([, , , tr]) => tr === "whip").map(([a]) => [a - 0.18, "whoosh", 0.4] as Sfx),
  ...SHOTS.filter(([, , , tr]) => tr === "zoom").map(([a]) => [a - 0.9, "riser", 0.2] as Sfx),
];

export const Cines: React.FC = () => { (globalThis as any).__RIG = "flat"; (globalThis as any).__UBWARP = undefined; (globalThis as any).__ES = undefined;
  return <AbsoluteFill style={{ background: "#000" }}>
    {SHOTS.map(([a, b, Comp, tr], i) => <Shot key={i} a={a} b={b} inTr={tr} outTr={SHOTS[i + 1]?.[3] === "whip" ? "whip" : "cut"} id={`c${i}`}><Comp /></Shot>)}
    {SHOTS.filter(([, , , tr]) => tr === "zoom").map(([a], i) => <Flash key={i} t={a} max={0.5} />)}
    <Vignette />
    <Audio src={img("vo.wav")} />
    <SfxTrack list={SFX} gain={0.5} />
  </AbsoluteFill>; };
