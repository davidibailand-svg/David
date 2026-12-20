// Ugly Businesses - PART 2 (#1 dog poop, #2 trash cans, #3 pressure washing). Voice vo_p2.wav (320.9 s).
import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { Finish, Shot } from "../../styles/stickstory/core";
import { A1, A2, A3, A4, A5, A6, A7a, A7b, A8, A9, A10a, A10b, A11, A12 } from "./P2A";
import { B1, B2, B3, B4, B5, B6a, B6b, B7a, B7b, B8, B9 } from "./P2B";
import { C1, C2, C3, C4, C5, C6, C7a, C7b, C8, C9, C10, C11 } from "./P2C";
export const P2_DUR = 321.9;
export const UBPart2: React.FC<{ audio?: boolean }> = ({ audio = true }) => <AbsoluteFill style={{ background: "#000" }}>
  <Shot id="p2A1" a={0} b={3.0} inTr="cut" outTr="whip" dir={1}><A1 /></Shot>
  <Shot id="p2A2" a={3.0} b={11.6} inTr="whip" outTr="whip" dir={-1}><A2 /></Shot>
  <Shot id="p2A3" a={11.6} b={21.3} inTr="whip" outTr="whip" dir={1}><A3 /></Shot>
  <Shot id="p2A4" a={21.3} b={33.4} inTr="whip" outTr="whip" dir={-1}><A4 /></Shot>
  <Shot id="p2A5" a={33.4} b={41.6} inTr="whip" outTr="whip" dir={1}><A5 /></Shot>
  <Shot id="p2A6" a={41.6} b={51.0} inTr="whip" outTr="whip" dir={-1}><A6 /></Shot>
  <Shot id="p2A7a" a={51.0} b={61.4} inTr="whip" outTr="whip" dir={1}><A7a /></Shot>
  <Shot id="p2A7b" a={61.4} b={67.5} inTr="whip" outTr="whip" dir={-1}><A7b /></Shot>
  <Shot id="p2A8" a={67.5} b={77.1} inTr="whip" outTr="whip" dir={1}><A8 /></Shot>
  <Shot id="p2A9" a={77.1} b={88.4} inTr="whip" outTr="whip" dir={-1}><A9 /></Shot>
  <Shot id="p2A10a" a={88.4} b={95.2} inTr="whip" outTr="whip" dir={1}><A10a /></Shot>
  <Shot id="p2A10b" a={95.2} b={104.3} inTr="whip" outTr="whip" dir={-1}><A10b /></Shot>
  <Shot id="p2A11" a={104.3} b={114.9} inTr="whip" outTr="whip" dir={1}><A11 /></Shot>
  <Shot id="p2A12" a={114.9} b={119.6} inTr="whip" outTr="zoom" dir={-1}><A12 /></Shot>
  <Shot id="p2B1" a={119.6} b={122.3} inTr="zoom" outTr="whip" dir={1}><B1 /></Shot>
  <Shot id="p2B2" a={122.3} b={131.2} inTr="whip" outTr="whip" dir={-1}><B2 /></Shot>
  <Shot id="p2B3" a={131.2} b={147.7} inTr="whip" outTr="whip" dir={1}><B3 /></Shot>
  <Shot id="p2B4" a={147.7} b={155.0} inTr="whip" outTr="whip" dir={-1}><B4 /></Shot>
  <Shot id="p2B5" a={155.0} b={162.4} inTr="whip" outTr="whip" dir={1}><B5 /></Shot>
  <Shot id="p2B6a" a={162.4} b={170.5} inTr="whip" outTr="whip" dir={-1}><B6a /></Shot>
  <Shot id="p2B6b" a={170.5} b={177.6} inTr="whip" outTr="whip" dir={1}><B6b /></Shot>
  <Shot id="p2B7a" a={177.6} b={186.6} inTr="whip" outTr="whip" dir={-1}><B7a /></Shot>
  <Shot id="p2B7b" a={186.6} b={194.6} inTr="whip" outTr="whip" dir={1}><B7b /></Shot>
  <Shot id="p2B8" a={194.6} b={207.6} inTr="whip" outTr="whip" dir={-1}><B8 /></Shot>
  <Shot id="p2B9" a={207.6} b={212.8} inTr="whip" outTr="zoom" dir={1}><B9 /></Shot>
  <Shot id="p2C1" a={212.8} b={215.3} inTr="zoom" outTr="whip" dir={-1}><C1 /></Shot>
  <Shot id="p2C2" a={215.3} b={228.1} inTr="whip" outTr="whip" dir={1}><C2 /></Shot>
  <Shot id="p2C3" a={228.1} b={234.3} inTr="whip" outTr="whip" dir={-1}><C3 /></Shot>
  <Shot id="p2C4" a={234.3} b={242.0} inTr="whip" outTr="whip" dir={1}><C4 /></Shot>
  <Shot id="p2C5" a={242.0} b={255.7} inTr="whip" outTr="whip" dir={-1}><C5 /></Shot>
  <Shot id="p2C6" a={255.7} b={265.3} inTr="whip" outTr="whip" dir={1}><C6 /></Shot>
  <Shot id="p2C7a" a={265.3} b={276.8} inTr="whip" outTr="whip" dir={-1}><C7a /></Shot>
  <Shot id="p2C7b" a={276.8} b={284.8} inTr="whip" outTr="whip" dir={1}><C7b /></Shot>
  <Shot id="p2C8" a={284.8} b={296.5} inTr="whip" outTr="whip" dir={-1}><C8 /></Shot>
  <Shot id="p2C9" a={296.5} b={306.3} inTr="whip" outTr="whip" dir={1}><C9 /></Shot>
  <Shot id="p2C10" a={306.3} b={318.4} inTr="whip" outTr="whip" dir={-1}><C10 /></Shot>
  <Shot id="p2C11" a={318.4} b={P2_DUR + 1} inTr="whip" outTr="cut" dir={1}><C11 /></Shot>
  <Finish />
  {audio && <Audio src={staticFile("ugly-businesses-10k/mix_p2.wav")} />}
</AbsoluteFill>;
