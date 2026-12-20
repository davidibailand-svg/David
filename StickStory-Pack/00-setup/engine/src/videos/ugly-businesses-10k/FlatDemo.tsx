import React from "react";
import { Sequence } from "remotion";
import { UBEsPart } from "./EsParts";
// 10-second style test: the Spanish part-1 opening rendered with the "flat" character rig.
export const UBFlatDemo: React.FC<{ part: number; start: number }> = ({ part, start }) => { (globalThis as any).__RIG = "flat";
  return <Sequence from={-Math.round(start * 30)}><UBEsPart part={part} audio /></Sequence>; };
