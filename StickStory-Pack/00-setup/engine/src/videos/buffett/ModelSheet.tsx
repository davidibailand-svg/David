// Character model sheet: Warren Buffett in the flat "STICKMAN" style (elderly + young + kid versions).
import React from "react";
import { AbsoluteFill } from "remotion";
import { S } from "../../styles/stickstory/core";
import { Character, P2, type Look2 } from "../../styles/stickstory/rig2";

export const WARREN_OLD: Look2 = { hair: "side", hairColor: "#ecebe6", hairLight: "#c9c7c0", brow: "#b9b6ae", glasses: "rect", wrinkles: true, outfit: "suit", hoodie: ["#5b6170", "#454a57", "#737a8a"], shirt: "#f2f2f2", tie: "#9e2a2b" };
export const WARREN_YOUNG: Look2 = { hair: "swoop", hairColor: "#3b2c22", hairLight: "#5a4636", glasses: "rect", outfit: "suit", hoodie: ["#3e4a5e", "#2f394a", "#56647c"], shirt: "#f2f2f2", tie: "#2f5f8a" };
export const WARREN_KID: Look2 = { hair: "swoop", hairColor: "#4a3628", hairLight: "#6a5040", outfit: "tshirt", hoodie: ["#c9a24a", "#a8853a", "#dcb860"] };
const INK = "#17151a";
const Label: React.FC<{ x: number; t: string; sub: string }> = ({ x, t, sub }) => <g><text x={x} y={985} textAnchor="middle" fontFamily={S.hand} fontWeight={700} fontSize={46} fill="#f4efe6" stroke={INK} strokeWidth={4} paintOrder="stroke">{t}</text><text x={x} y={1030} textAnchor="middle" fontFamily={S.hand} fontSize={30} fill="#d8cdb8">{sub}</text></g>;
export const BuffettSheet: React.FC = () => { (globalThis as any).__RIG = "flat";
  const C = (x: number, R: number, L: Look2, p: string, e: any, id: string, y = 640) => <Character x={x} y={y} R={R} L={L} pose={P2[p]} expr={{ e, at: -9 }} id={id} />;
  return <AbsoluteFill style={{ background: "#2a2b33" }}><svg viewBox="0 0 1920 1080" width={1920} height={1080}>
    <rect width={1920} height={1080} fill="#8f7962" /><rect y={860} width={1920} height={220} fill="#6c5847" />
    <text x={960} y={92} textAnchor="middle" fontFamily={S.hand} fontWeight={700} fontSize={78} fill="#e3c45a" stroke={INK} strokeWidth={6} paintOrder="stroke">WARREN BUFFETT · estilo STICKMAN</text>
    {C(250, 92, WARREN_OLD, "idle", "neutral", "a")}
    {C(620, 92, WARREN_OLD, "point", "smirk", "b")}
    {C(1000, 92, WARREN_OLD, "shrug", "laugh", "c")}
    {C(1340, 92, WARREN_YOUNG, "idle", "focused", "d")}
    {C(1700, 70, WARREN_KID, "holdLook", "happy", "e", 700)}
    <line x1={1165} y1={170} x2={1165} y2={1050} stroke={INK} strokeWidth={4} strokeDasharray="14 12" opacity={0.5} />
    <Label x={250} t="Warren (mayor)" sub="neutral" /><Label x={620} t="Warren (mayor)" sub="explicando" /><Label x={1000} t="Warren (mayor)" sub="riendo" />
    <Label x={1340} t="Warren joven" sub="1950s · Graham / Omaha" /><Label x={1700} t="Warren niño" sub="chicles y Coca-Cola" />
  </svg></AbsoluteFill>; };
