// Ugly Businesses - 3 thumbnails (1920x1080 -> 1280x720). Story backdrop (blurred plates) + huge character with neon rim + glowing hero object + 3D Anton title.
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { Character, P2 } from "../../styles/stickstory/rig2";
import { neon, ThumbBackdrop, ThumbSparks, ThumbTitle } from "../../styles/stickstory/thumb";
import { DANNY_WORK } from "./Common";
import { Biohazard, Bug, Cash, Dumpster, Grease, Junk, Poop, PortaPotty, PressureWash, Scooper, SepticTruck, Striping, TrashBin, Washer } from "./Icons";

const P = (n: string) => staticFile(`ugly-businesses-10k/plate_UB${n}.png`);
const Blur: React.FC<{ layers: string[]; f?: string }> = ({ layers, f = "blur(9px) brightness(0.6) saturate(1.2)" }) =>
  <div style={{ position: "absolute", left: -300, top: -200, width: 2520, height: 1470, filter: f }}>{layers.map((n) => <Img key={n} src={P(n)} style={{ position: "absolute", left: 0, top: 0, width: 2520, height: 1470 }} />)}</div>;

// 1) THE NUMBER: grinning Danny with scooper, glowing poop + cash fountain, title top "$10K A MONTH"
export const UBThumb1: React.FC<{ es?: boolean }> = ({ es = false }) => <AbsoluteFill style={{ background: "#0b2a12" }}>
  <Blur layers={["YardFarDay", "YardMidDay"]} />
  <AbsoluteFill style={{ background: "radial-gradient(ellipse at 68% 62%, rgba(118,255,58,0.45), rgba(0,0,0,0) 55%), linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0) 40%)" }} />
  <svg width={1920} height={1080} style={{ position: "absolute" }}>
    {Array.from({ length: 9 }, (_, i) => <polygon key={i} points={`1300,700 ${900 + i * 120},-50 ${960 + i * 120},-50`} fill="#b6ff8a" opacity={0.07} />)}
    {[[1060, 470, -20], [1560, 420, 25], [1700, 640, -10], [1250, 330, 15], [1820, 340, -30]].map(([x, y, r], i) => <g key={i} transform={`translate(${x},${y}) rotate(${r}) scale(2.6)`} style={neon("#76ff3a", 10)}><Cash /></g>)}
    <g transform="translate(1340,790) scale(2.6)" style={neon("#ffc23d", 14)}><Poop flies={false} /></g>
    <g transform="translate(560,820)" style={neon("#76ff3a", 26)}><Character id="t1" x={0} y={0} R={210} L={DANNY_WORK} pose={{ ...P2.holdLook, dx: 0, dy: 0, rs: 70, re: -60, rh: "fist" }} expr={{ e: "laugh", at: -9 }}
      prop={<g transform="translate(-6,-10) scale(1.6)"><Scooper /></g>} /></g>
  </svg>
  <ThumbSparks color="#b6ff8a" cx={1340} cy={700} n={44} seed="t1s" />
  <ThumbTitle pos="top" size={190} parts={[{ t: "$10K", c: "#76ff3a" }, { t: es ? "AL MES" : "A MONTH", c: "#ffffff" }]} />
</AbsoluteFill>;

// 2) THE CONFLICT: disgusted Danny (sweat, shock) vs glowing open porta-potty with stink, title bottom "GROSS = RICH?"
export const UBThumb2: React.FC<{ es?: boolean }> = ({ es = false }) => <AbsoluteFill style={{ background: "#120a04" }}>
  <Blur layers={["StreetFarDay", "ConstructionGround"]} f="blur(10px) brightness(0.45) saturate(1.1)" />
  <ThumbBackdrop base={["rgba(80,40,10,0.0)", "rgba(0,0,0,0.0)"]} smoke="#8fd14f" seed="t2" />
  <AbsoluteFill style={{ background: "radial-gradient(ellipse at 72% 45%, rgba(143,209,79,0.45), rgba(0,0,0,0) 50%), linear-gradient(rgba(0,0,0,0), rgba(0,0,0,0.75) 85%)" }} />
  <svg width={1920} height={1080} style={{ position: "absolute" }}>
    <g transform="translate(1380,560) scale(3.2)" style={neon("#8fd14f", 14)}><PortaPotty />
      <rect x={-44} y={-56} width={88} height={142} rx={4} fill="#1a1208" /><rect x={-44} y={-56} width={18} height={142} fill="#3fa2e8" stroke="#17110d" strokeWidth={3} transform="translate(-60,0) skewY(-12)" /></g>
    {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${1250 + i * 70},${520 - (i % 2) * 40} q-40,-60 0,-120 q40,-60 0,-120 q-30,-50 0,-100`} stroke="#9bd35a" strokeWidth={26} fill="none" strokeLinecap="round" opacity={0.85} style={{ filter: "drop-shadow(0 0 12px #9bd35a)" }} />)}
    <g transform="translate(560,760)" style={neon("#ff6b6b", 24)}><Character id="t2" x={0} y={0} R={215} L={DANNY_WORK} pose={{ ...P2.recoil, dx: 0, dy: 0, lean: -6 }} expr={{ e: "shock", at: -9 }} sweat /></g>
    <g transform="translate(1680,860) scale(1.9) rotate(12)" style={neon("#76ff3a", 10)}><Cash /></g>
  </svg>
  <ThumbSparks color="#9bd35a" cx={1380} cy={520} n={30} seed="t2s" />
  <ThumbTitle pos="bottom" size={190} tilt={-2} parts={es ? [{ t: "¿ASQUEROSO", c: "#9bd35a" }, { t: "= RICO?", c: "#ffffff" }] : [{ t: "GROSS", c: "#9bd35a" }, { t: "= RICH?", c: "#ffffff" }]} />
</AbsoluteFill>;

// 3) THE QUESTION: smirking Danny pointing at the viewer, ring of ugly-business icons, title top "WOULD YOU DO THIS?"
const ICONS: React.FC[] = [() => <Poop flies={false} />, () => <TrashBin />, PressureWash, Striping, Grease, Junk, Dumpster, PortaPotty, SepticTruck, Biohazard, Washer, Bug];
export const UBThumb3: React.FC<{ es?: boolean }> = ({ es = false }) => <AbsoluteFill>
  <ThumbBackdrop base={["#3a2a08", "#070502"]} smoke="#ffc23d" rays="#ffd98a" seed="t3" />
  <svg width={1920} height={1080} style={{ position: "absolute" }}>
    {ICONS.map((I, i) => { const a = (i / 12) * Math.PI * 2 - Math.PI / 2; const x = 960 + Math.cos(a) * 760, y = 640 + Math.sin(a) * 380; if (y < 330) return null;
      return <g key={i} transform={`translate(${x},${y}) scale(0.95) rotate(${(i % 2 ? 1 : -1) * 10})`} style={neon("#ffc23d", 10)} opacity={0.95}><I /></g>; })}
    <g transform="translate(960,860)" style={neon("#ffc23d", 28)}><Character id="t3" x={0} y={0} R={220} L={DANNY_WORK} pose={{ ...P2.point, dx: 0, dy: 0, rs: 40, re: -100, rh: "point", lookX: 0, lookY: 0.1 }} expr={{ e: "smirk", at: -9 }} /></g>
  </svg>
  <ThumbSparks color="#ffd98a" cx={960} cy={600} n={40} seed="t3s" />
  <ThumbTitle pos="top" size={150} parts={es ? [{ t: "¿LO", c: "#ffffff" }, { t: "HARÍAS?", c: "#ffc23d" }] : [{ t: "WOULD YOU", c: "#ffffff" }, { t: "DO THIS?", c: "#ffc23d" }]} />
</AbsoluteFill>;
