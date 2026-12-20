// Ugly Businesses - PART 4 (#7 dumpsters, #8 porta-potties, #9 septic). Voice vo_p4.wav (248.9 s).
import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { Finish, Shot } from "../../styles/stickstory/core";
import { G1, G2, G3, G4a, G4b, G5, G6, G7, G8a, G8b, G9, H1, H2, H3, H4, H5, H6, H7, H8a, H8b, H9 } from "./P4A";
import { I1, I2, I3, I4, I5, I6, I7, I8, I9, I10 } from "./P4B";
export const P4_DUR = 249.9;
export const UBPart4: React.FC<{ audio?: boolean }> = ({ audio = true }) => <AbsoluteFill style={{ background: "#000" }}>
  <Shot id="p4G1" a={0} b={3.0} inTr="cut" outTr="whip" dir={1}><G1 /></Shot>
  <Shot id="p4G2" a={3.0} b={9.7} inTr="whip" outTr="whip" dir={-1}><G2 /></Shot>
  <Shot id="p4G3" a={9.7} b={15.9} inTr="whip" outTr="whip" dir={1}><G3 /></Shot>
  <Shot id="p4G4a" a={15.9} b={26.2} inTr="whip" outTr="whip" dir={-1}><G4a /></Shot>
  <Shot id="p4G4b" a={26.2} b={31.9} inTr="whip" outTr="whip" dir={1}><G4b /></Shot>
  <Shot id="p4G5" a={31.9} b={39.8} inTr="whip" outTr="whip" dir={-1}><G5 /></Shot>
  <Shot id="p4G6" a={39.8} b={48.7} inTr="whip" outTr="whip" dir={1}><G6 /></Shot>
  <Shot id="p4G7" a={48.7} b={56.5} inTr="whip" outTr="whip" dir={-1}><G7 /></Shot>
  <Shot id="p4G8a" a={56.5} b={61.9} inTr="whip" outTr="whip" dir={1}><G8a /></Shot>
  <Shot id="p4G8b" a={61.9} b={69.6} inTr="whip" outTr="whip" dir={-1}><G8b /></Shot>
  <Shot id="p4G9" a={69.6} b={80.7} inTr="whip" outTr="zoom" dir={1}><G9 /></Shot>
  <Shot id="p4H1" a={80.7} b={83.7} inTr="zoom" outTr="whip" dir={-1}><H1 /></Shot>
  <Shot id="p4H2" a={83.7} b={91.5} inTr="whip" outTr="whip" dir={1}><H2 /></Shot>
  <Shot id="p4H3" a={91.5} b={98.7} inTr="whip" outTr="whip" dir={-1}><H3 /></Shot>
  <Shot id="p4H4" a={98.7} b={113.1} inTr="whip" outTr="whip" dir={1}><H4 /></Shot>
  <Shot id="p4H5" a={113.1} b={121.5} inTr="whip" outTr="whip" dir={-1}><H5 /></Shot>
  <Shot id="p4H6" a={121.5} b={130.4} inTr="whip" outTr="whip" dir={1}><H6 /></Shot>
  <Shot id="p4H7" a={130.4} b={138.1} inTr="whip" outTr="whip" dir={-1}><H7 /></Shot>
  <Shot id="p4H8a" a={138.1} b={142.9} inTr="whip" outTr="whip" dir={1}><H8a /></Shot>
  <Shot id="p4H8b" a={142.9} b={154.3} inTr="whip" outTr="whip" dir={-1}><H8b /></Shot>
  <Shot id="p4H9" a={154.3} b={165.2} inTr="whip" outTr="zoom" dir={1}><H9 /></Shot>
  <Shot id="p4I1" a={165.2} b={167.9} inTr="zoom" outTr="whip" dir={-1}><I1 /></Shot>
  <Shot id="p4I2" a={167.9} b={175.8} inTr="whip" outTr="whip" dir={1}><I2 /></Shot>
  <Shot id="p4I3" a={175.8} b={189.7} inTr="whip" outTr="whip" dir={-1}><I3 /></Shot>
  <Shot id="p4I4" a={189.7} b={199.3} inTr="whip" outTr="whip" dir={1}><I4 /></Shot>
  <Shot id="p4I5" a={199.3} b={207.8} inTr="whip" outTr="whip" dir={-1}><I5 /></Shot>
  <Shot id="p4I6" a={207.8} b={216.0} inTr="whip" outTr="whip" dir={1}><I6 /></Shot>
  <Shot id="p4I7" a={216.0} b={223.7} inTr="whip" outTr="whip" dir={-1}><I7 /></Shot>
  <Shot id="p4I8" a={223.7} b={232.0} inTr="whip" outTr="whip" dir={1}><I8 /></Shot>
  <Shot id="p4I9" a={232.0} b={239.2} inTr="whip" outTr="whip" dir={-1}><I9 /></Shot>
  <Shot id="p4I10" a={239.2} b={P4_DUR + 1} inTr="whip" outTr="cut" dir={1}><I10 /></Shot>
  <Finish />
  {audio && <Audio src={staticFile("ugly-businesses-10k/mix_p4.wav")} />}
</AbsoluteFill>;
