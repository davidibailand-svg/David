// Ugly Businesses - PART 1 (cold open + intro). Voice = public/ugly-businesses-10k/vo_p1.wav (93.78 s) -> 94.78 s.
import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { Finish, Shot } from "../../styles/stickstory/core";
import { S1Yard, S2Icons, S3Cash, S4Tubes, S5Office, S6Traffic, S7Boss, S8Phone, S9Window } from "./ScenesA";
import { S10Weapons, S11NoWay, S12Revenue, S13Score, S14Glove, S14Grid, S15Note } from "./ScenesB";
export const P1_DUR = 94.78;
export const UBPart1: React.FC<{ audio?: boolean }> = ({ audio = true }) => <AbsoluteFill style={{ background: "#000" }}>
  <Shot id="u1" a={0} b={5.3} outTr="whip"><S1Yard /></Shot>
  <Shot id="u2" a={5.3} b={9.45} inTr="whip" outTr="zoom"><S2Icons /></Shot>
  <Shot id="u3" a={9.45} b={12.65} inTr="zoom" outTr="whip"><S3Cash /></Shot>
  <Shot id="u4" a={12.65} b={19.7} inTr="whip" outTr="whip" dir={-1}><S4Tubes /></Shot>
  <Shot id="u5" a={19.7} b={23.65} inTr="whip" outTr="whip" dir={-1}><S5Office /></Shot>
  <Shot id="u6" a={23.65} b={25.35} inTr="whip" outTr="whip"><S6Traffic /></Shot>
  <Shot id="u7" a={25.35} b={28.95} inTr="whip" outTr="zoom"><S7Boss /></Shot>
  <Shot id="u8" a={28.95} b={36.6} inTr="zoom" outTr="whip"><S8Phone /></Shot>
  <Shot id="u9" a={36.6} b={40.45} inTr="whip" outTr="zoom"><S9Window /></Shot>
  <Shot id="u10" a={40.45} b={53.25} inTr="zoom" outTr="whip"><S10Weapons /></Shot>
  <Shot id="u11" a={53.25} b={58.05} inTr="whip" outTr="whip" dir={-1}><S11NoWay /></Shot>
  <Shot id="u12" a={58.05} b={69.85} inTr="whip" outTr="whip"><S12Revenue /></Shot>
  <Shot id="u13" a={69.85} b={78.5} inTr="whip" outTr="whip" dir={-1}><S13Score /></Shot>
  <Shot id="u14" a={78.5} b={79.4} inTr="whip" outTr="whip"><S14Glove /></Shot>
  <Shot id="u15" a={79.4} b={83.1} inTr="whip" outTr="zoom"><S14Grid /></Shot>
  <Shot id="u16" a={83.1} b={P1_DUR + 1} inTr="zoom"><S15Note /></Shot>
  <Finish />
  {audio && <Audio src={staticFile("ugly-businesses-10k/mix.wav")} />}
</AbsoluteFill>;
