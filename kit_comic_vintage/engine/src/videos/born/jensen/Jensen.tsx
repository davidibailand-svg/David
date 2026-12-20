// "What If You Were Born as Jensen Huang?" — VINTAGE COMIC v1, English (US).
import React, { useMemo } from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Fonts, Film, ChapterCard, cue, FPS } from "./kit";
import { shotsA, Shot } from "./ShotsA";
import { shotsB } from "./ShotsB";
import { shotsC } from "./ShotsC";

export const JENSEN_DUR = 861.5; // seconds (VO 859.4 + tail)

const chapters = (): { t: number; num: string; title: string }[] => [
  { t: cue("when you're about five") - 0.55, num: "CHAPTER I", title: "Thailand" },
  { t: cue("you're nine when") - 0.55, num: "CHAPTER II", title: "Kentucky" },
  { t: cue("the family settles") - 0.45, num: "CHAPTER III", title: "Oregon" },
  { t: cue("years go by") - 0.55, num: "CHAPTER IV", title: "The Engineer" },
  { t: cue("nineteen ninety-three remember") - 0.9, num: "CHAPTER V", title: "The Diner Booth" },
  { t: cue("your first chip") - 0.5, num: "CHAPTER VI", title: "Six Months to Live" },
  { t: cue("in january nineteen") - 0.45, num: "CHAPTER VII", title: "The Chip That Changed Everything" },
  { t: cue("november twenty twenty-two") - 0.5, num: "CHAPTER VIII", title: "The Gold Rush" },
  { t: cue("in march twenty twenty-six") - 0.45, num: "CHAPTER IX", title: "2026" },
];

/** sfx: [time, file, volume] */
const sfx = (): [number, string, number][] => {
  const c = cue; const out: [number, string, number][] = [];
  chapters().forEach((ch) => out.push([ch.t, "sfx_foley/paper_flip.wav", 0.35]));
  const ghosts = [c("no chips"), c("no company"), c("not a single word"), c("personal computers"), c("manufacture the chips"), c("prestigious school"), c("for someone who's"), c("chips for video")];
  ghosts.forEach((t) => out.push([t, "born/ghost.wav", 0.4]));
  const planes = [c("the family moves"), c("you land") - 1.5, c("oneida") - 1, c("the family settles")];
  planes.forEach((t) => out.push([t, "born/plane.wav", 0.32]));
  const stamps = [c("it flops", 395), c("says yes", 395), c("saves the company", 395), c("huang hall")];
  stamps.forEach((t) => out.push([t, "sfx_foley/stamp.wav", 0.45]));
  const cash = [c("worth five trillion") - 0.6, c("two million"), c("forty thousand", 395), c("five million", 395), c("fifteen million", 395)];
  cash.forEach((t) => out.push([t, "sfx_foley/kaching.wav", 0.3]));
  out.push([c("goes public", 395), "sfx_foley/chime.wav", 0.4]);
  out.push([c("hit subscribe") + 0.6, "sfx_foley/click.wav", 0.5]);
  out.push([c("busboy"), "sfx_foley/clunk.wav", 0.25]);
  out.push([c("they win", 395), "sfx_foley/chime.wav", 0.35]);
  out.push([c("one trillion", 395), "sfx_foley/pop_soft.wav", 0.4], [c("four trillion", 395), "sfx_foley/pop_soft.wav", 0.4], [c("five trillion", 395), "sfx_foley/pop_soft.wav", 0.45]);
  out.push([c("ten random words") + 0.1, "sfx_foley/typewriter.wav", 0.25]);
  out.push([c("six months"), "sfx_foley/boom_soft.wav", 0.35], [c("six months to live", 395), "sfx_foley/boom_soft.wav", 0.4]);
  out.push([c("whole dictionary", 395) > 0 ? c("whole dictionary", 395) : 0, "born/ghost.wav", 0.35]);
  return out;
};

export const Jensen: React.FC = () => {
  const f = useCurrentFrame(); const s = f / FPS;
  const shots: Shot[] = useMemo(() => [...shotsA(), ...shotsB(), ...shotsC()].sort((a, b) => a.t - b.t), []);
  const chs = useMemo(chapters, []); const fx = useMemo(sfx, []);
  let i = 0; for (let k = 0; k < shots.length; k++) if (shots[k].t <= s) i = k;
  return <AbsoluteFill style={{ background: "#000" }}><Fonts />
    {shots[i].el(s)}
    <Film f={f} />
    {chs.map((ch) => <ChapterCard key={ch.num} s={s} t={ch.t} num={ch.num} title={ch.title} dur={1.9} />)}
  </AbsoluteFill>;
};

/** audio-only companion (rendered separately as wav) */
export const JensenAudio: React.FC = () => { const fx = useMemo(sfx, []);
  return <AbsoluteFill>
    <Audio src={staticFile("born/jensen/vo.wav")} />
    <Audio src={staticFile("born/jensen/bed.wav")} volume={0.16} />
    {fx.map(([t, file, v], k) => <Sequence key={k} from={Math.max(0, Math.round(t * FPS))}><Audio src={staticFile(file)} volume={v} /></Sequence>)}
  </AbsoluteFill>; };
