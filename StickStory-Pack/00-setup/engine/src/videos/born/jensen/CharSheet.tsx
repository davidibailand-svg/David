import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Hero } from "./hero";
import { L } from "./kit";
export const CharSheet: React.FC = () => { const s = useCurrentFrame() / 30 + 1;
  return <AbsoluteFill style={{ background: "#d8c8a8" }}><L>
    <Hero s={s} x={180} y={1000} age="kid" hair="kid" outfit="tee" top="#6a86a8" mood="sad" poses={[[0, "scrub"]]} />
    <Hero s={s} x={470} y={1000} age="teen" hair="kid" outfit="apron" top="#e9e4d8" mood="focus" poses={[[0, "sink"]]} />
    <Hero s={s} x={780} y={1000} age="adult" hair="side" outfit="shirt90" top="#5a7090" glasses mood="smile" poses={[[0, "point"]]} talk />
    <Hero s={s} x={1110} y={1000} age="adult" hair="silver" outfit="leather" mood="happy" poses={[[0, "present"]]} />
    <Hero s={s} x={1420} y={1000} age="adult" hair="bun" outfit="blouse" top="#9a5a6a" mood="worry" poses={[[0, "hold"]]} />
    <Hero s={s} x={1720} y={1000} age="adult" hair="silver" outfit="suit" top="#2a2a34" glasses mood="proud" poses={[[0, "hands"]]} skin="#efc7a0" />
  </L></AbsoluteFill>; };
