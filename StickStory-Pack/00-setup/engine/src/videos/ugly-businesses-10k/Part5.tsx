// Ugly Businesses - PART 5 (#10 biohazard, #11 laundromat, #12 pest control + recap). Voice vo_p5.wav (296.0 s).
import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { Finish, Shot } from "../../styles/stickstory/core";
import { J1, J2, J3, J4, J5, J6, J7, J8, J9, K1, K2, K3a, K3b, K4, K5, K6, K7, K8a, K8b, K9, K10 } from "./P5A";
import { L1, L2, L3, L4, L5, L6, L7, L8, L9, L10, L11, L12, L13 } from "./P5B";
export const P5_DUR = 297.0;
export const UBPart5: React.FC<{ audio?: boolean }> = ({ audio = true }) => <AbsoluteFill style={{ background: "#000" }}>
  <Shot id="p5J1" a={0} b={4.3} inTr="cut" outTr="whip" dir={1}><J1 /></Shot>
  <Shot id="p5J2" a={4.3} b={14.1} inTr="whip" outTr="whip" dir={-1}><J2 /></Shot>
  <Shot id="p5J3" a={14.1} b={24.5} inTr="whip" outTr="whip" dir={1}><J3 /></Shot>
  <Shot id="p5J4" a={24.5} b={32.2} inTr="whip" outTr="whip" dir={-1}><J4 /></Shot>
  <Shot id="p5J5" a={32.2} b={40.6} inTr="whip" outTr="whip" dir={1}><J5 /></Shot>
  <Shot id="p5J6" a={40.6} b={51.2} inTr="whip" outTr="whip" dir={-1}><J6 /></Shot>
  <Shot id="p5J7" a={51.2} b={62.0} inTr="whip" outTr="whip" dir={1}><J7 /></Shot>
  <Shot id="p5J8" a={62.0} b={72.8} inTr="whip" outTr="whip" dir={-1}><J8 /></Shot>
  <Shot id="p5J9" a={72.8} b={86.2} inTr="whip" outTr="zoom" dir={1}><J9 /></Shot>
  <Shot id="p5K1" a={86.2} b={88.8} inTr="zoom" outTr="whip" dir={-1}><K1 /></Shot>
  <Shot id="p5K2" a={88.8} b={94.6} inTr="whip" outTr="whip" dir={1}><K2 /></Shot>
  <Shot id="p5K3a" a={94.6} b={101.9} inTr="whip" outTr="whip" dir={-1}><K3a /></Shot>
  <Shot id="p5K3b" a={101.9} b={109.9} inTr="whip" outTr="whip" dir={1}><K3b /></Shot>
  <Shot id="p5K4" a={109.9} b={117.0} inTr="whip" outTr="whip" dir={-1}><K4 /></Shot>
  <Shot id="p5K5" a={117.0} b={125.0} inTr="whip" outTr="whip" dir={1}><K5 /></Shot>
  <Shot id="p5K6" a={125.0} b={133.3} inTr="whip" outTr="whip" dir={-1}><K6 /></Shot>
  <Shot id="p5K7" a={133.3} b={142.8} inTr="whip" outTr="whip" dir={1}><K7 /></Shot>
  <Shot id="p5K8a" a={142.8} b={148.6} inTr="whip" outTr="whip" dir={-1}><K8a /></Shot>
  <Shot id="p5K8b" a={148.6} b={158.2} inTr="whip" outTr="whip" dir={1}><K8b /></Shot>
  <Shot id="p5K9" a={158.2} b={169.7} inTr="whip" outTr="whip" dir={-1}><K9 /></Shot>
  <Shot id="p5K10" a={169.7} b={173.8} inTr="whip" outTr="zoom" dir={1}><K10 /></Shot>
  <Shot id="p5L1" a={173.8} b={177.9} inTr="zoom" outTr="whip" dir={-1}><L1 /></Shot>
  <Shot id="p5L2" a={177.9} b={185.5} inTr="whip" outTr="whip" dir={1}><L2 /></Shot>
  <Shot id="p5L3" a={185.5} b={201.8} inTr="whip" outTr="whip" dir={-1}><L3 /></Shot>
  <Shot id="p5L4" a={201.8} b={212.1} inTr="whip" outTr="whip" dir={1}><L4 /></Shot>
  <Shot id="p5L5" a={212.1} b={219.2} inTr="whip" outTr="whip" dir={-1}><L5 /></Shot>
  <Shot id="p5L6" a={219.2} b={229.1} inTr="whip" outTr="whip" dir={1}><L6 /></Shot>
  <Shot id="p5L7" a={229.1} b={237.8} inTr="whip" outTr="whip" dir={-1}><L7 /></Shot>
  <Shot id="p5L8" a={237.8} b={243.9} inTr="whip" outTr="whip" dir={1}><L8 /></Shot>
  <Shot id="p5L9" a={243.9} b={254.8} inTr="whip" outTr="zoom" dir={-1}><L9 /></Shot>
  <Shot id="p5L10" a={254.8} b={264.5} inTr="zoom" outTr="whip" dir={1}><L10 /></Shot>
  <Shot id="p5L11" a={264.5} b={284.2} inTr="whip" outTr="whip" dir={-1}><L11 /></Shot>
  <Shot id="p5L12" a={284.2} b={291.0} inTr="whip" outTr="whip" dir={1}><L12 /></Shot>
  <Shot id="p5L13" a={291.0} b={P5_DUR + 1} inTr="whip" outTr="cut" dir={-1}><L13 /></Shot>
  <Finish />
  {audio && <Audio src={staticFile("ugly-businesses-10k/mix_p5.wav")} />}
</AbsoluteFill>;
