import React from "react";
import { Composition } from "remotion";
import { BornTest, BORN_TEST_DUR } from "./videos/born/BornTest";
import { Jensen, JensenAudio, JENSEN_DUR } from "./videos/born/jensen/Jensen";

// Each new video: copy videos/born/jensen/ → videos/born/<slug>/, replace words.json + Shots*, register here.
export const Root: React.FC = () => <>
  <Composition id="BornTest" component={BornTest} width={1920} height={1080} fps={30} durationInFrames={Math.round(BORN_TEST_DUR * 30)} />
  <Composition id="JensenEN" component={Jensen} width={1920} height={1080} fps={30} durationInFrames={Math.round(JENSEN_DUR * 30)} />
  <Composition id="JensenAudio" component={JensenAudio} width={1920} height={1080} fps={30} durationInFrames={Math.round(JENSEN_DUR * 30)} />
</>;
