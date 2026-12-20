// Ugly Businesses - PART 3 (#4 striping, #5 grease traps, #6 junk removal). Voice vo_p3.wav (285.2 s).
import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { Finish, Shot } from "../../styles/stickstory/core";
import { D1, D2, D3, D4, D5a, D5b, D6, D7, D8, D9, D10, E1, E2, E3, E4, E5, E6, E7, E8, E9, E10, E11 } from "./P3A";
import { F1, F2, F3, F4, F5, F6, F7, F8, F9, F10, F11 } from "./P3B";
export const P3_DUR = 286.4;
export const UBPart3: React.FC<{ audio?: boolean }> = ({ audio = true }) => <AbsoluteFill style={{ background: "#000" }}>
  <Shot id="p3D1" a={0} b={3.2} inTr="cut" outTr="whip" dir={1}><D1 /></Shot>
  <Shot id="p3D2" a={3.2} b={12.2} inTr="whip" outTr="whip" dir={-1}><D2 /></Shot>
  <Shot id="p3D3" a={12.2} b={19.6} inTr="whip" outTr="whip" dir={1}><D3 /></Shot>
  <Shot id="p3D4" a={19.6} b={30.0} inTr="whip" outTr="whip" dir={-1}><D4 /></Shot>
  <Shot id="p3D5a" a={30.0} b={38.0} inTr="whip" outTr="whip" dir={1}><D5a /></Shot>
  <Shot id="p3D5b" a={38.0} b={45.4} inTr="whip" outTr="whip" dir={-1}><D5b /></Shot>
  <Shot id="p3D6" a={45.4} b={57.9} inTr="whip" outTr="whip" dir={1}><D6 /></Shot>
  <Shot id="p3D7" a={57.9} b={67.3} inTr="whip" outTr="whip" dir={-1}><D7 /></Shot>
  <Shot id="p3D8" a={67.3} b={73.7} inTr="whip" outTr="whip" dir={1}><D8 /></Shot>
  <Shot id="p3D9" a={73.7} b={85.4} inTr="whip" outTr="whip" dir={-1}><D9 /></Shot>
  <Shot id="p3D10" a={85.4} b={91.5} inTr="whip" outTr="zoom" dir={1}><D10 /></Shot>
  <Shot id="p3E1" a={91.5} b={94.6} inTr="zoom" outTr="whip" dir={-1}><E1 /></Shot>
  <Shot id="p3E2" a={94.6} b={103.5} inTr="whip" outTr="whip" dir={1}><E2 /></Shot>
  <Shot id="p3E3" a={103.5} b={107.4} inTr="whip" outTr="whip" dir={-1}><E3 /></Shot>
  <Shot id="p3E4" a={107.4} b={116.7} inTr="whip" outTr="whip" dir={1}><E4 /></Shot>
  <Shot id="p3E5" a={116.7} b={124.5} inTr="whip" outTr="whip" dir={-1}><E5 /></Shot>
  <Shot id="p3E6" a={124.5} b={133.2} inTr="whip" outTr="whip" dir={1}><E6 /></Shot>
  <Shot id="p3E7" a={133.2} b={141.9} inTr="whip" outTr="whip" dir={-1}><E7 /></Shot>
  <Shot id="p3E8" a={141.9} b={149.3} inTr="whip" outTr="whip" dir={1}><E8 /></Shot>
  <Shot id="p3E9" a={149.3} b={161.0} inTr="whip" outTr="whip" dir={-1}><E9 /></Shot>
  <Shot id="p3E10" a={161.0} b={172.2} inTr="whip" outTr="whip" dir={1}><E10 /></Shot>
  <Shot id="p3E11" a={172.2} b={182.3} inTr="whip" outTr="zoom" dir={-1}><E11 /></Shot>
  <Shot id="p3F1" a={182.3} b={184.9} inTr="zoom" outTr="whip" dir={1}><F1 /></Shot>
  <Shot id="p3F2" a={184.9} b={194.2} inTr="whip" outTr="whip" dir={-1}><F2 /></Shot>
  <Shot id="p3F3" a={194.2} b={218.3} inTr="whip" outTr="whip" dir={1}><F3 /></Shot>
  <Shot id="p3F4" a={218.3} b={228.7} inTr="whip" outTr="whip" dir={-1}><F4 /></Shot>
  <Shot id="p3F5" a={228.7} b={236.5} inTr="whip" outTr="whip" dir={1}><F5 /></Shot>
  <Shot id="p3F6" a={236.5} b={246.0} inTr="whip" outTr="whip" dir={-1}><F6 /></Shot>
  <Shot id="p3F7" a={246.0} b={255.1} inTr="whip" outTr="whip" dir={1}><F7 /></Shot>
  <Shot id="p3F8" a={255.1} b={262.7} inTr="whip" outTr="whip" dir={-1}><F8 /></Shot>
  <Shot id="p3F9" a={262.7} b={273.2} inTr="whip" outTr="whip" dir={1}><F9 /></Shot>
  <Shot id="p3F10" a={273.2} b={278.4} inTr="whip" outTr="whip" dir={-1}><F10 /></Shot>
  <Shot id="p3F11" a={278.4} b={P3_DUR + 1} inTr="whip" outTr="cut" dir={1}><F11 /></Shot>
  <Finish />
  {audio && <Audio src={staticFile("ugly-businesses-10k/mix_p3.wav")} />}
</AbsoluteFill>;
