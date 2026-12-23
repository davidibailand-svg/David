import { Negocios18, N18_DUR } from "./videos/negocios18/Negocios18";
import React from "react";
import { Composition } from "remotion";
import { SelfTest } from "./selftest/SelfTest";
// ---- runnable reference example (approved calibration) ----
import { RamSample2, DURATION2 } from "./videos/example-ram/Ram2";
import { PlateCity, PlateWall, PlateChair, PlateDesk, PlateFg } from "./videos/example-ram/RoomPlates";
import { MapPlate } from "./videos/example-ram/MapPlate";
import { ExThumb1, ExThumb2, ExThumb3 } from "./videos/example-ram/Thumbs";
import * as UB from "./videos/ugly-businesses-10k/Plates";
import { UBPart1, P1_DUR } from "./videos/ugly-businesses-10k/Part1";
import { UBPart2, P2_DUR } from "./videos/ugly-businesses-10k/Part2";
import { UBPart3, P3_DUR } from "./videos/ugly-businesses-10k/Part3";
import { UBPart4, P4_DUR } from "./videos/ugly-businesses-10k/Part4";
import { UBPart5, P5_DUR } from "./videos/ugly-businesses-10k/Part5";
import { UBPart6, P6_DUR } from "./videos/ugly-businesses-10k/P6";
import { UBThumb1, UBThumb2, UBThumb3 } from "./videos/ugly-businesses-10k/Thumbs";
import { UBFlatDemo } from "./videos/ugly-businesses-10k/FlatDemo";
import { CrayonDemo, DEMO_DUR } from "./videos/demo-crayon/Demo";
import { BuffettSheet } from "./videos/buffett/ModelSheet";
import { BuffettP1, P1_DUR as BP1_DUR } from "./videos/buffett/P1";
import { BuffettP2, P2_DUR as BP2_DUR } from "./videos/buffett/P2";
import { BuffettP3, P3_DUR as BP3_DUR } from "./videos/buffett/P3";
import { BuffettP4, P4_DUR as BP4_DUR } from "./videos/buffett/P4";
import { ChannelBanner } from "./videos/brand/Banner";
import { BuffettES, ES_DUR } from "./videos/buffett/es/Es";
import { MovieTest, MT_DUR } from "./videos/cines-test/MovieTest";
import { Cines, CINES_DUR } from "./videos/cines/Cines";
import { BornTest, BORN_TEST_DUR } from "./videos/born/BornTest";
import { Jensen, JensenAudio, JENSEN_DUR, JensenES, JensenESAudio, JENSEN_ES_DUR } from "./videos/born/jensen/Jensen";
import { ThumbA, ThumbB, ThumbC } from "./videos/born/jensen/Thumbs";
import { CharSheet } from "./videos/born/jensen/CharSheet";
import { MixTest, MIX_DUR } from "./videos/mixto/MixTest";
import { MonedaAnimTest, ANIM_DUR } from "./videos/whatif/MonedaAnim";
import { Laziest, LaziestAudio, LAZ_DUR, LaziestES, LAZ_ES_DUR } from "./videos/laziest/Laziest";
import { Japon, JaponAudio, JAPON_DUR, JaponES, JaponESAudio, JAPON_ES_DUR } from "./videos/japon/Japon";
import { Moneda as MonedaWI, MonedaAudio as MonedaWIAudio, MONEDA_DUR, MonedaES as MonedaWIES, MonedaESAudio as MonedaWIESAudio, MONEDA_ES_DUR } from "./videos/whatif/Moneda";
import { O2 as OlvP2, O2Audio as OlvP2Audio, O2_DUR as OLV_P2_DUR } from "./videos/olvidados/O2";
import { O1 as OlvP1, O1Audio as OlvP1Audio, O1_DUR as OLV_P1_DUR } from "./videos/olvidados/O1";
import { P1 as MaqP1, P1Audio as MaqP1Audio, P1_DUR as MAQ_P1_DUR, P1ES as MaqP1ES, P1ESAudio as MaqP1ESAudio, P1ES_DUR as MAQ_P1ES_DUR } from "./videos/mixto/P1";
import { P2 as MaqP2, P2Audio as MaqP2Audio, P2_DUR as MAQ_P2_DUR, P2ES as MaqP2ES, P2ESAudio as MaqP2ESAudio, P2ES_DUR as MAQ_P2ES_DUR } from "./videos/mixto/P2";
import { TestV2, TESTV2_DUR } from "./videos/born/jensen/TestV2";
import { Maquinas1, MAQ1_DUR } from "./videos/maquinas/Maquinas";
import { Maquinas2, MAQ2_DUR } from "./videos/maquinas/Maquinas2";
import { Maquinas3, MAQ3_DUR } from "./videos/maquinas/Maquinas3";
import { MaquinasES1, MaquinasES2, MaquinasES3, ES_DUR as MAQ_ES_DUR } from "./videos/maquinas/es/MaquinasES";
import { UBEsPart, ES_WARPS } from "./videos/ugly-businesses-10k/EsParts";
// VIDEO-REGISTRY: Claude adds per video: the video <Composition>, its plate compositions (1 frame, 2400x1400) and Thumb1..3 (1 frame, 1920x1080).
export const Root: React.FC = () => <>
  {ES_WARPS.map((w, i) => <Composition key={`es${i}`} id={`UBEsPart${i + 1}Silent`} component={UBEsPart} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(w.dur * 30)} defaultProps={{ part: i + 1, audio: false }} />)}
  {([["UBThumb1", UBThumb1], ["UBThumb2", UBThumb2], ["UBThumb3", UBThumb3]] as const).map(([id, C]) => <Composition key={id} id={id} component={C} width={1920} height={1080} fps={30} durationInFrames={1} />)}
  <Composition id="BuffettSheet" component={BuffettSheet} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="BuffettP1" component={BuffettP1} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(BP1_DUR * 30)} />
  <Composition id="BuffettP2" component={BuffettP2} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(BP2_DUR * 30)} />
  <Composition id="BuffettP3" component={BuffettP3} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(BP3_DUR * 30)} />
  <Composition id="BuffettP4" component={BuffettP4} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(BP4_DUR * 30)} />
  <Composition id="MovieTest" component={MovieTest} width={1920} height={1080} fps={30} durationInFrames={MT_DUR * 30} />
  <Composition id="Cines" component={Cines} width={1920} height={1080} fps={30} durationInFrames={CINES_DUR * 30} />
  <Composition id="BornTest" component={BornTest} width={1920} height={1080} fps={30} durationInFrames={Math.round(BORN_TEST_DUR * 30)} />
  <Composition id="JensenEN" component={Jensen} width={1920} height={1080} fps={30} durationInFrames={Math.round(JENSEN_DUR * 30)} />
  <Composition id="JensenES" component={JensenES} width={1920} height={1080} fps={30} durationInFrames={Math.round(JENSEN_ES_DUR * 30)} />
  <Composition id="JensenESAudio" component={JensenESAudio} width={1920} height={1080} fps={30} durationInFrames={Math.round(JENSEN_ES_DUR * 30)} />
  <Composition id="JensenAudio" component={JensenAudio} width={1920} height={1080} fps={30} durationInFrames={Math.round(JENSEN_DUR * 30)} />
  <Composition id="TestV2" component={TestV2} width={1920} height={1080} fps={30} durationInFrames={Math.round(TESTV2_DUR * 30)} />
  <Composition id="MaqDormirP2" component={MaqP2} width={1920} height={1080} fps={30} durationInFrames={Math.round(MAQ_P2_DUR * 30)} />
  <Composition id="MaqDormirP2Audio" component={MaqP2Audio} width={320} height={180} fps={30} durationInFrames={Math.round(MAQ_P2_DUR * 30)} />
  <Composition id="MaqDormirP2ES" component={MaqP2ES} width={1920} height={1080} fps={30} durationInFrames={Math.round(MAQ_P2ES_DUR * 30)} />
  <Composition id="MaqDormirP2ESAudio" component={MaqP2ESAudio} width={320} height={180} fps={30} durationInFrames={Math.round(MAQ_P2ES_DUR * 30)} />
  <Composition id="MaqDormirP1ES" component={MaqP1ES} width={1920} height={1080} fps={30} durationInFrames={Math.round(MAQ_P1ES_DUR * 30)} />
  <Composition id="MaqDormirP1ESAudio" component={MaqP1ESAudio} width={320} height={180} fps={30} durationInFrames={Math.round(MAQ_P1ES_DUR * 30)} />
  <Composition id="Japon8ES" component={JaponES} width={1920} height={1080} fps={30} durationInFrames={Math.round(JAPON_ES_DUR * 30)} />
  <Composition id="Japon8" component={Japon} width={1920} height={1080} fps={30} durationInFrames={Math.round(JAPON_DUR * 30)} />
  <Composition id="Japon8Audio" component={JaponAudio} width={320} height={180} fps={30} durationInFrames={Math.round(JAPON_DUR * 30)} />
  <Composition id="Negocios18" component={Negocios18} width={1920} height={1080} fps={30} durationInFrames={Math.round(N18_DUR * 30)} />
  <Composition id="Laziest7ES" component={LaziestES} width={1920} height={1080} fps={30} durationInFrames={Math.round(LAZ_ES_DUR * 30)} />
  <Composition id="Laziest7" component={Laziest} width={1920} height={1080} fps={30} durationInFrames={Math.round(LAZ_DUR * 30)} />
  <Composition id="Laziest7Audio" component={LaziestAudio} width={320} height={180} fps={30} durationInFrames={Math.round(LAZ_DUR * 30)} />
  <Composition id="WhatIfMonedaAnim" component={MonedaAnimTest} width={1920} height={1080} fps={30} durationInFrames={Math.round(ANIM_DUR * 30)} />
  <Composition id="WhatIfMonedaES" component={MonedaWIES} width={1920} height={1080} fps={30} durationInFrames={Math.round(MONEDA_ES_DUR * 30)} />
  <Composition id="WhatIfMonedaESAudio" component={MonedaWIESAudio} width={320} height={180} fps={30} durationInFrames={Math.round(MONEDA_ES_DUR * 30)} />
  <Composition id="WhatIfMoneda" component={MonedaWI} width={1920} height={1080} fps={30} durationInFrames={Math.round(MONEDA_DUR * 30)} />
  <Composition id="WhatIfMonedaAudio" component={MonedaWIAudio} width={320} height={180} fps={30} durationInFrames={Math.round(MONEDA_DUR * 30)} />
  <Composition id="OlvidadosP2" component={OlvP2} width={1920} height={1080} fps={30} durationInFrames={Math.round(OLV_P2_DUR * 30)} />
  <Composition id="OlvidadosP2Audio" component={OlvP2Audio} width={320} height={180} fps={30} durationInFrames={Math.round(OLV_P2_DUR * 30)} />
  <Composition id="OlvidadosP1" component={OlvP1} width={1920} height={1080} fps={30} durationInFrames={Math.round(OLV_P1_DUR * 30)} />
  <Composition id="OlvidadosP1Audio" component={OlvP1Audio} width={320} height={180} fps={30} durationInFrames={Math.round(OLV_P1_DUR * 30)} />
  <Composition id="MaqDormirP1Audio" component={MaqP1Audio} width={320} height={180} fps={30} durationInFrames={Math.round(MAQ_P1_DUR * 30)} />
  <Composition id="MaqDormirP1" component={MaqP1} width={1920} height={1080} fps={30} durationInFrames={Math.round(MAQ_P1_DUR * 30)} />
  <Composition id="MixTest" component={MixTest} width={1920} height={1080} fps={30} durationInFrames={Math.round(MIX_DUR * 30)} />
  <Composition id="CharSheet" component={CharSheet} width={1920} height={1080} fps={30} durationInFrames={60} />
  <Composition id="JensenThumbA" component={ThumbA} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="JensenThumbB" component={ThumbB} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="JensenThumbC" component={ThumbC} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="Maquinas1" component={Maquinas1} width={1920} height={1080} fps={30} durationInFrames={MAQ1_DUR * 30} />
  <Composition id="Maquinas2" component={Maquinas2} width={1920} height={1080} fps={30} durationInFrames={MAQ2_DUR * 30} />
  <Composition id="Maquinas3" component={Maquinas3} width={1920} height={1080} fps={30} durationInFrames={MAQ3_DUR * 30} />
  <Composition id="MaquinasES1" component={MaquinasES1} width={1920} height={1080} fps={30} durationInFrames={Math.round(MAQ_ES_DUR[1] * 30)} />
  <Composition id="MaquinasES2" component={MaquinasES2} width={1920} height={1080} fps={30} durationInFrames={Math.round(MAQ_ES_DUR[2] * 30)} />
  <Composition id="MaquinasES3" component={MaquinasES3} width={1920} height={1080} fps={30} durationInFrames={Math.round(MAQ_ES_DUR[3] * 30)} />
  <Composition id="BuffettES" component={BuffettES} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(ES_DUR * 30)} />
  <Composition id="ChannelBanner" component={ChannelBanner} width={2560} height={1440} fps={30} durationInFrames={1} />
  <Composition id="ChannelBannerGuides" component={ChannelBanner} width={2560} height={1440} fps={30} durationInFrames={1} defaultProps={{ guides: true }} />
  <Composition id="CrayonDemo" component={CrayonDemo} width={1920} height={1080} fps={30} durationInFrames={Math.round(DEMO_DUR * 30)} />
  <Composition id="UBFlatDemo" component={UBFlatDemo} width={1920} height={1080} fps={30} durationInFrames={300} defaultProps={{ part: 1, start: 72 }} />
  {([["UBEsThumb1", UBThumb1], ["UBEsThumb2", UBThumb2], ["UBEsThumb3", UBThumb3]] as const).map(([id, C]) => <Composition key={id} id={id} component={C} width={1920} height={1080} fps={30} durationInFrames={1} defaultProps={{ es: true }} />)}
  <Composition id="UBPart6Silent" component={UBPart6} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(P6_DUR * 30)} defaultProps={{ audio: false }} />
  <Composition id="UBPart5Silent" component={UBPart5} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(P5_DUR * 30)} defaultProps={{ audio: false }} />
  <Composition id="UBPart4Silent" component={UBPart4} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(P4_DUR * 30)} defaultProps={{ audio: false }} />
  <Composition id="UBPart3Silent" component={UBPart3} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(P3_DUR * 30)} defaultProps={{ audio: false }} />
  <Composition id="UBPart2Silent" component={UBPart2} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(P2_DUR * 30)} defaultProps={{ audio: false }} />
  <Composition id="UBPart1" component={UBPart1} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(P1_DUR * 30)} defaultProps={{ audio: true }} />
  <Composition id="UBPart1Silent" component={UBPart1} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(P1_DUR * 30)} defaultProps={{ audio: false }} />
  {(["OfficeFar","OfficeWall","OfficeDesk","OfficeFg","YardFar","YardMid","YardFg","YardFarDay","YardMidDay","YardFgDay","StreetFarDawn","StreetFarDay","StreetMid","ParkingFarNight","ParkingFarDawn","ParkingGround","Kitchen","GarageEmpty","GarageJunk","ConstructionGround","ConstructionFg","Hallway","Laundromat","LaundryFg","BioFg"] as const).map((id) => <Composition key={id} id={"UB"+id} component={UB[id]} width={2400} height={1400} fps={30} durationInFrames={1} />)}
  <Composition id="SelfTest" component={SelfTest} width={1920} height={1080} fps={30} durationInFrames={120} />
  <Composition id="ExampleRam" component={RamSample2} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(DURATION2 * 30)} />
  {([["ExPlateCity", PlateCity], ["ExPlateWall", PlateWall], ["ExPlateChair", PlateChair], ["ExPlateDesk", PlateDesk], ["ExPlateFg", PlateFg]] as const).map(([id, C]) =>
    <Composition key={id} id={id} component={C} width={2400} height={1400} fps={30} durationInFrames={1} />)}
  <Composition id="ExMapPlate" component={MapPlate} width={3840} height={2160} fps={30} durationInFrames={1} />
  <Composition id="ExThumb1" component={ExThumb1} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="ExThumb2" component={ExThumb2} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="ExThumb3" component={ExThumb3} width={1920} height={1080} fps={30} durationInFrames={1} />
</>;
