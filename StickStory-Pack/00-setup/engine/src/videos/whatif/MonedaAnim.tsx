// 20-second animation test: "paper diorama" 2.5D style (Three.js inside Remotion).
// One continuous world, one camera take: city -> gas station -> wallet -> pump.
import React, { useMemo } from "react";
import { AbsoluteFill, Audio, Easing, interpolate, random, staticFile, useCurrentFrame, Sequence } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";

const FPS = 30;
export const ANIM_DUR = 22;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.inOut(Easing.cubic);
const iv = (t: number, a: number, b: number, from: number, to: number, e = ease) =>
  interpolate(t, [a, b], [from, to], { ...clamp, easing: e });

// ---------- palette ----------
const C = {
  sky1: "#0b1030", sky2: "#2a2466", far: "#1b1a4a", mid: "#2b2b6b", ground: "#22213f",
  wall: "#f2c48d", wallDark: "#d99a62", floor: "#8a5a44", counter: "#c4553c", roof: "#e8e2d4",
  skin: "#f3c9a0", leo: "#2f9e8f", leoPants: "#2b3352", cashier: "#e7a33a", cashPants: "#4a3b6b",
  driver: "#d84b5c", hair: "#2a1c1c", blue: "#3aa8ff", green: "#5aa05a", pump: "#e04848", car: "#4cc3a5",
};

// ---------- geometry helpers ----------
const rr = (w: number, h: number, r: number) => {
  const s = new THREE.Shape(); const x = -w / 2, y = -h / 2; r = Math.min(r, w / 2, h / 2);
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); return s;
};
const circ = (r: number) => { const s = new THREE.Shape(); s.absarc(0, 0, r, 0, Math.PI * 2, false); return s; };
const geoCache = new Map<string, THREE.ExtrudeGeometry>();
const extr = (key: string, shape: () => THREE.Shape, d: number) => {
  const k = `${key}|${d}`; let g = geoCache.get(k);
  if (!g) { g = new THREE.ExtrudeGeometry(shape(), { depth: d, bevelEnabled: true, bevelThickness: 0.025, bevelSize: 0.025, bevelSegments: 2, curveSegments: 24 }); g.translate(0, 0, -d / 2); geoCache.set(k, g); }
  return g;
};
type V3 = [number, number, number];
const Slab: React.FC<{ w: number; h: number; r?: number; d?: number; color: string; p?: V3; rot?: V3; emissive?: string; ei?: number; map?: THREE.Texture; shadow?: boolean }> =
  ({ w, h, r = 0.08, d = 0.12, color, p = [0, 0, 0], rot = [0, 0, 0], emissive, ei = 0, map, shadow = true }) => (
    <mesh geometry={extr(`rr${w}x${h}x${r}`, () => rr(w, h, r), d)} position={p} rotation={rot} castShadow={shadow} receiveShadow>
      <meshStandardMaterial color={color} roughness={0.9} emissive={emissive ?? "#000"} emissiveIntensity={ei} map={map ?? null} />
    </mesh>
  );
const Disc: React.FC<{ r: number; d?: number; color: string; p?: V3; emissive?: string; ei?: number }> = ({ r, d = 0.1, color, p = [0, 0, 0], emissive, ei = 0 }) => (
  <mesh geometry={extr(`c${r}`, () => circ(r), d)} position={p} castShadow receiveShadow>
    <meshStandardMaterial color={color} roughness={0.9} emissive={emissive ?? "#000"} emissiveIntensity={ei} />
  </mesh>
);

// ---------- canvas textures ----------
const tex = (w: number, h: number, draw: (g: CanvasRenderingContext2D) => void) => {
  const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d")!);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
};
const useTextures = () => useMemo(() => {
  const sky = tex(16, 512, (g) => { const gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, C.sky1); gr.addColorStop(0.75, C.sky2); gr.addColorStop(1, "#5b3f86"); g.fillStyle = gr; g.fillRect(0, 0, 16, 512); });
  const windows = (seed: string, lit: number) => tex(256, 512, (g) => {
    g.fillStyle = "#00000000"; g.clearRect(0, 0, 256, 512);
    for (let y = 30; y < 500; y += 46) for (let x = 24; x < 240; x += 52) {
      const on = random(`${seed}${x}${y}`) < lit; g.fillStyle = on ? "#ffd27a" : "#3a3a80"; g.fillRect(x, y, 26, 22);
    }
  });
  const globeMap = tex(512, 256, (g) => {
    g.fillStyle = "#1f6fd1"; g.fillRect(0, 0, 512, 256); g.fillStyle = "#7fe08a";
    for (let i = 0; i < 26; i++) { g.beginPath(); g.ellipse(random(`gx${i}`) * 512, 40 + random(`gy${i}`) * 176, 18 + random(`gw${i}`) * 46, 10 + random(`gh${i}`) * 30, random(`gr${i}`) * 3, 0, Math.PI * 2); g.fill(); }
  });
  const bill = (blue: boolean) => tex(512, 256, (g) => {
    g.fillStyle = blue ? "#2f8fe8" : "#5d9a58"; g.fillRect(0, 0, 512, 256);
    g.strokeStyle = blue ? "#bfe3ff" : "#d8efc8"; g.lineWidth = 10; g.strokeRect(16, 16, 480, 224);
    g.fillStyle = blue ? "#bfe3ff" : "#d8efc8"; g.beginPath(); g.arc(256, 128, 70, 0, Math.PI * 2); g.fill();
    if (blue) { g.fillStyle = "#2f8fe8"; g.beginPath(); g.arc(256, 128, 56, 0, Math.PI * 2); g.fill(); g.fillStyle = "#9df0a6"; g.beginPath(); g.ellipse(236, 112, 22, 16, 0.6, 0, 7); g.fill(); g.beginPath(); g.ellipse(280, 150, 18, 12, -0.4, 0, 7); g.fill(); }
    g.font = "bold 64px Arial"; g.fillStyle = blue ? "#ffffff" : "#173d17"; g.textAlign = "center";
    g.fillText(blue ? "10" : "$", 84, 100); g.fillText(blue ? "10" : "$", 428, 210);
    if (!blue) { g.font = "bold 120px Georgia"; g.fillStyle = "#2c5a2a"; g.fillText("$", 256, 170); }
  });
  const screen = (txt: string, glow: boolean) => tex(512, 192, (g) => {
    g.fillStyle = "#0e2a1c"; g.fillRect(0, 0, 512, 192); g.font = "bold 110px 'Courier New', monospace"; g.textAlign = "center";
    g.fillStyle = glow ? "#7dffb0" : "#2f6b4a"; g.fillText(txt, glow ? 220 : 256, 140);
    if (glow) { g.strokeStyle = "#7dffb0"; g.lineWidth = 10; g.beginPath(); g.arc(440, 100, 42, 0, 7); g.stroke(); g.beginPath(); g.ellipse(440, 100, 18, 42, 0, 0, 7); g.stroke(); g.beginPath(); g.moveTo(398, 100); g.lineTo(482, 100); g.stroke(); }
  });
  const sign = tex(512, 160, (g) => { g.fillStyle = "#fff4dc"; g.fillRect(0, 0, 512, 160); g.font = "bold 96px Arial"; g.fillStyle = "#c4553c"; g.textAlign = "center"; g.fillText("GAS · SHOP", 256, 115); });
  const shelf = tex(256, 128, (g) => { const cols = ["#e85d5d", "#f2b84b", "#4bb3f2", "#6ad19a", "#b07af2"]; g.fillStyle = "#00000000"; g.clearRect(0, 0, 256, 128); for (let i = 0; i < 9; i++) { g.fillStyle = cols[i % 5]; g.fillRect(6 + i * 28, 30 + (i % 3) * 6, 20, 90 - (i % 3) * 6); } });
  return { sky, winA: windows("a", 0.35), winB: windows("b", 0.55), globeMap, blue: bill(true), green: bill(false), off: screen("- - -", false), on: screen("2.40", true), sign, shelf };
}, []);

// ---------- character (flat paper puppet, side view) ----------
type Pose = { walk?: number; armF?: number; armB?: number; head?: number; bob?: number };
const Person: React.FC<{ p: V3; flip?: boolean; body: string; pants: string; hair?: string; pose: Pose; children?: React.ReactNode; z?: number }> = ({ p, flip, body, pants, hair = C.hair, pose, children }) => {
  const { walk = 0, armF = 0, armB = 0, head = 0, bob = 0 } = pose; const sw = Math.sin(walk) * 0.55;
  const Limb: React.FC<{ at: V3; a: number; len: number; w: number; color: string; children?: React.ReactNode }> = ({ at, a, len, w, color, children: ch }) => (
    <group position={at} rotation={[0, 0, a]}><Slab w={w} h={len} r={w / 2} d={0.14} color={color} p={[0, -len / 2 + w / 2, 0]} />{ch && <group position={[0, -len + w, 0]}>{ch}</group>}</group>
  );
  return (
    <group position={[p[0], p[1] + bob, p[2]]} scale={[flip ? -1 : 1, 1, 1]}>
      <Limb at={[0, 1.05, -0.12]} a={-sw} len={1.05} w={0.26} color={pants} />
      <Limb at={[0, 1.6 + 0.35, -0.14]} a={armB + sw * 0.8} len={0.9} w={0.22} color={body} />
      <Limb at={[0, 1.05, 0.12]} a={sw} len={1.05} w={0.26} color={pants} />
      <Slab w={0.72} h={1.05} r={0.28} d={0.3} color={body} p={[0, 1.55, 0]} />
      <group position={[0.05, 2.42, 0]} rotation={[0, 0, head]}>
        <Disc r={0.385} d={0.2} color={hair} p={[-0.07, 0.07, -0.06]} />
        <Disc r={0.36} d={0.28} color={C.skin} />
        <Slab w={0.5} h={0.16} r={0.08} d={0.06} color={hair} p={[-0.06, 0.29, 0.16]} rot={[0, 0, 0.12]} />
        <Disc r={0.05} d={0.05} color="#1a1a1a" p={[0.19, 0.04, 0.17]} />
        <Slab w={0.12} h={0.05} r={0.02} d={0.04} color="#b8664e" p={[0.2, -0.14, 0.17]} />
      </group>
      <Limb at={[0, 1.6 + 0.35, 0.16]} a={armF - sw * 0.8} len={0.9} w={0.22} color={body}>{children}</Limb>
    </group>
  );
};

// ---------- camera ----------
type K = [number, V3, V3];
const KEYS: K[] = [
  [0.0, [18, 9.5, 36], [24, 4.5, -6]],
  [2.6, [24, 5.5, 22], [27, 3, -2]],
  [3.4, [28.5, 2.9, 12.5], [29.5, 2.2, 0]],
  [6.2, [30.0, 2.8, 11.5], [30.8, 2.1, 0]],
  [7.2, [32.4, 2.7, 6.2], [33.0, 2.2, -0.6]],
  [8.7, [32.6, 2.6, 5.4], [33.0, 2.1, -0.6]],
  [9.3, [32.2, 1.75, 2.9], [32.2, 1.55, 0.2]],
  [10.4, [32.2, 1.72, 2.6], [32.2, 1.55, 0.2]],
  [11.0, [31.75, 1.95, 3.6], [31.75, 1.65, 1.0]],
  [12.9, [31.75, 1.95, 3.3], [31.75, 1.68, 1.0]],
  [14.2, [31.75, 2.35, 4.4], [31.75, 2.05, 1.0]],
  [17.2, [31.6, 2.5, 4.9], [31.75, 2.15, 1.0]],
  [18.6, [41.0, 3.2, 13.0], [44.5, 2.0, 0]],
  [21.8, [40.0, 3.9, 16.5], [44.0, 2.2, 0]],
];
const camAt = (t: number) => {
  let i = 0; while (i < KEYS.length - 2 && t > KEYS[i + 1][0]) i++;
  const [ta, pa, la] = KEYS[i]; const [tb, pb, lb] = KEYS[i + 1];
  const k = ease(Math.min(1, Math.max(0, (t - ta) / (tb - ta))));
  const m = (a: V3, b: V3) => a.map((v, j) => v + (b[j] - v) * k) as V3; return { p: m(pa, pb), l: m(la, lb) };
};
const CameraRig: React.FC<{ t: number }> = ({ t }) => {
  const { camera } = useThree(); const { p, l } = camAt(t);
  const shake = 0.015; camera.position.set(p[0] + Math.sin(t * 1.3) * shake, p[1] + Math.sin(t * 1.7) * shake, p[2]);
  camera.lookAt(l[0], l[1], l[2]); camera.updateProjectionMatrix(); return null;
};

// ---------- world ----------
const Snow: React.FC<{ t: number }> = ({ t }) => (
  <group>{Array.from({ length: 260 }, (_, i) => {
    let x = 8 + random(`sx${i}`) * 50; const z = -8 + random(`sz${i}`) * 26; if (x > 23.4 && x < 36.6 && z < 3.2) x = x < 30 ? 23.4 - (x - 23.4) * 0.3 : 36.6 + (36.6 - x) * -0.3; const sp = 0.5 + random(`sv${i}`) * 0.6, h = 14;
    const y = (((random(`sy${i}`) * h - t * sp) % h) + h) % h; const s = 0.04 + random(`ss${i}`) * 0.05;
    return <mesh key={i} position={[x + Math.sin(t * 0.8 + i) * 0.25, y, z]}><circleGeometry args={[s, 8]} /><meshBasicMaterial color="#eef3ff" transparent opacity={0.85} /></mesh>;
  })}</group>
);

const City: React.FC<{ tx: ReturnType<typeof useTextures> }> = ({ tx }) => (
  <group>
    <mesh position={[30, 12, -40]}><planeGeometry args={[220, 70]} /><meshBasicMaterial map={tx.sky} /></mesh>
    <mesh position={[48, 22, -38]}><circleGeometry args={[2.4, 40]} /><meshBasicMaterial color="#fff1c9" /></mesh>
    {Array.from({ length: 22 }, (_, i) => { const w = 3 + random(`fw${i}`) * 3, h = 6 + random(`fh${i}`) * 14, x = -10 + i * 4.2;
      return <group key={`f${i}`}><Slab w={w} h={h} r={0.1} d={0.5} color={C.far} p={[x, h / 2, -26]} shadow={false} />
        <mesh position={[x, h / 2, -25.7]}><planeGeometry args={[w * 0.8, h * 0.9]} /><meshBasicMaterial map={tx.winA} transparent /></mesh></group>; })}
    {Array.from({ length: 14 }, (_, i) => { const w = 3.5 + random(`mw${i}`) * 3, h = 4 + random(`mh${i}`) * 8, x = -4 + i * 5.3;
      return <group key={`m${i}`}><Slab w={w} h={h} r={0.15} d={0.6} color={C.mid} p={[x, h / 2, -15]} shadow={false} />
        <mesh position={[x, h / 2, -14.65]}><planeGeometry args={[w * 0.8, h * 0.9]} /><meshBasicMaterial map={tx.winB} transparent /></mesh></group>; })}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[30, 0, 0]} receiveShadow><planeGeometry args={[160, 60]} /><meshStandardMaterial color={C.ground} roughness={1} /></mesh>
    {[10, 16, 52, 58].map((x, i) => <group key={`l${i}`}><Slab w={0.14} h={4.2} d={0.14} color="#4a4a7a" p={[x, 2.1, 3]} /><Disc r={0.3} d={0.2} color="#fff0b8" emissive="#ffd27a" ei={2} p={[x, 4.3, 3]} /><pointLight position={[x, 4, 3.5]} intensity={6} distance={7} color="#ffc56a" /></group>)}
  </group>
);

const Store: React.FC<{ tx: ReturnType<typeof useTextures>; screenOn: boolean; flash: number }> = ({ tx, screenOn, flash }) => (
  <group>
    <Slab w={12.4} h={0.2} r={0.05} d={5} color={C.floor} p={[30, 0.1, 0]} />
    <Slab w={12.4} h={5.2} r={0.05} d={0.3} color={C.wall} p={[30, 2.7, -2.4]} />
    <Slab w={0.3} h={5.2} r={0.05} d={5} color={C.wallDark} p={[23.9, 2.7, 0]} />
    <Slab w={0.3} h={5.2} r={0.05} d={5} color={C.wallDark} p={[36.1, 2.7, 0]} />
    <Slab w={13.2} h={0.45} r={0.08} d={5.6} color={C.roof} p={[30, 5.45, 0.1]} />
    <mesh position={[30, 6.35, 0.6]}><planeGeometry args={[5, 1.4]} /><meshStandardMaterial map={tx.sign} emissive="#ffffff" emissiveMap={tx.sign} emissiveIntensity={0.7} /></mesh>
    <Slab w={5.2} h={1.6} r={0.12} d={0.3} color="#c98a52" p={[27.2, 2.6, -2.1]} />
    {[1.95, 3.25].map((y, i) => <mesh key={i} position={[27.2, y + 0.45, -1.9]}><planeGeometry args={[4.6, 1.0]} /><meshBasicMaterial map={tx.shelf} transparent /></mesh>)}
    <Slab w={3.2} h={1.25} r={0.1} d={1.1} color={C.counter} p={[33, 0.82, -0.1]} />
    <Slab w={3.5} h={0.12} r={0.04} d={1.3} color="#f6e7c8" p={[33, 1.5, -0.1]} />
    <group position={[32.2, 1.56, 0.1]}>
      <Slab w={0.9} h={0.3} r={0.06} d={0.6} color="#3d3d55" p={[0, 0.15, 0]} />
      <Slab w={0.78} h={0.5} r={0.06} d={0.12} color="#2b2b40" p={[0, 0.55, 0]} rot={[-0.25, 0, 0]} />
      <mesh position={[0, 0.56, 0.08]} rotation={[-0.25, 0, 0]}><planeGeometry args={[0.66, 0.25]} /><meshBasicMaterial map={screenOn ? tx.on : tx.off} toneMapped={false} /></mesh>
      {screenOn && <pointLight position={[0, 0.6, 0.4]} intensity={1.5 + flash * 4} distance={2.5} color="#7dffb0" />}
    </group>
    <pointLight position={[30, 4.6, 1.2]} intensity={28} distance={14} color="#ffd9a0" castShadow />
    <Slab w={0.5} h={0.12} d={0.5} color="#fff7e0" emissive="#fff2c0" ei={1.5} p={[30, 5.18, 1]} />
  </group>
);

const Pump: React.FC<{ glow: number }> = ({ glow }) => (
  <group>
    <Slab w={9} h={0.35} r={0.08} d={4.5} color={C.roof} p={[45, 4.7, 0]} />
    {[41, 49].map((x) => <Slab key={x} w={0.3} h={4.5} d={0.3} color="#bdb6a8" p={[x, 2.25, 0]} />)}
    <pointLight position={[45, 4.3, 1]} intensity={18} distance={11} color="#e9f2ff" castShadow />
    <Slab w={1.0} h={2.1} r={0.12} d={0.7} color={C.pump} p={[43.6, 1.05, -0.4]} />
    <Slab w={0.6} h={0.4} r={0.05} d={0.1} color="#16223a" p={[43.6, 1.6, -0.02]} emissive={C.blue} ei={0.2 + glow * 3} />
    <Slab w={0.4} h={0.06} d={0.12} color="#111" p={[43.6, 1.15, -0.02]} />
    <group position={[47.4, 0, 0.6]}>
      <Slab w={4.2} h={1.1} r={0.4} d={1.8} color={C.car} p={[0, 0.95, 0]} />
      <Slab w={2.4} h={0.9} r={0.35} d={1.6} color={C.car} p={[0.2, 1.8, 0]} />
      <Slab w={2.0} h={0.6} r={0.2} d={1.65} color="#bfe8ff" p={[0.2, 1.85, 0]} />
      {[-1.3, 1.3].map((x) => <Disc key={x} r={0.42} d={1.9} color="#1d1d2b" p={[x, 0.42, 0]} />)}
      <Slab w={1.4} h={0.5} r={0.1} d={0.5} color="#ffb547" p={[0.4, 2.45, 0]} />
    </group>
  </group>
);

const Bill: React.FC<{ map: THREE.Texture; p: V3; rot: V3; s?: number; op?: number }> = ({ map, p, rot, s = 1, op = 1 }) => (
  <mesh position={p} rotation={rot} scale={[s, s, s]} castShadow><boxGeometry args={[0.46, 0.23, 0.006]} /><meshStandardMaterial map={map} roughness={0.8} transparent opacity={op} /></mesh>
);

// ---------- scene ----------
const Scene: React.FC<{ t: number }> = ({ t }) => {
  const tx = useTextures();
  // Leo walks in 3.0 -> 5.6, sets coffee down, later pulls the wallet 10.6
  const lx = iv(t, 3.0, 5.6, 26.2, 30.9, Easing.linear); const walking = t > 3.0 && t < 5.6;
  const walk = walking ? (t - 3.0) * 9 : 0; const bob = walking ? Math.abs(Math.sin(walk)) * 0.06 : 0;
  const reach = iv(t, 5.4, 6.0, 0, 1) - iv(t, 6.4, 6.9, 0, 1);
  const wallet = iv(t, 10.5, 11.1, 0, 1);
  const armF = -0.25 - reach * 1.1 - wallet * 1.15; const holdCup = t < 6.2;
  // cashier taps without looking up
  const tap = t > 6.6 && t < 9.0 ? Math.sin(t * 18) * 0.12 : 0;
  const screenOn = t > 8.95; const flash = iv(t, 8.95, 9.3, 1, 0, Easing.linear);
  // wallet open, green fades, blue fans out, globe rises
  const open = iv(t, 11.0, 11.6, 0, 1.25);
  const greenS = 1 - iv(t, 12.0, 12.7, 0, 1);
  const fan = iv(t, 13.4, 14.8, 0, 1, Easing.out(Easing.back(1.6)));
  const globeUp = iv(t, 14.6, 16.2, 0, 1, Easing.out(Easing.cubic));
  // driver pays at the pump
  const dReach = iv(t, 19.2, 19.9, 0, 1); const billIn = iv(t, 20.2, 20.9, 0, 1); const pumpGlow = iv(t, 20.6, 21.0, 0, 1) * (1 - iv(t, 21.3, 21.8, 0, 0.6));
  const wp: V3 = [31.75, 1.68, 1.0];
  return (
    <>
      <CameraRig t={t} />
      <color attach="background" args={[C.sky1]} />
      <fog attach="fog" args={[C.sky2, 30, 75]} />
      <ambientLight intensity={0.55} color="#9aa6ff" />
      <hemisphereLight args={["#8f9bff", "#2a1f3a", 0.6]} />
      <directionalLight position={[20, 25, 18]} intensity={0.9} color="#c8d2ff" castShadow shadow-mapSize={[2048, 2048]} shadow-camera-left={-30} shadow-camera-right={30} shadow-camera-top={20} shadow-camera-bottom={-10} shadow-bias={-0.0005} />
      <City tx={tx} />
      <Store tx={tx} screenOn={screenOn} flash={flash} />
      <Pump glow={pumpGlow} />
      <Snow t={t} />
      {/* cashier: head down the whole time */}
      <Person p={[33.75, 0, -1.25]} flip body={C.cashier} pants={C.cashPants} hair="#5a2e1a" pose={{ head: -0.35, armF: -1.15 + tap, armB: -0.2 }} />
      {/* Leo */}
      <Person p={[lx, 0, 0.75]} body={C.leo} pants={C.leoPants} pose={{ walk, bob, armF, armB: -0.15, head: wallet * -0.25 }}>
        {holdCup && <group position={[0.05, -0.05, 0.1]}><Slab w={0.22} h={0.3} r={0.05} d={0.22} color="#fff" /><Slab w={0.24} h={0.06} r={0.02} d={0.24} color="#6b3a24" p={[0, 0.17, 0]} /></group>}
      </Person>
      {!holdCup && <group position={[31.95, 1.73, 0.25]}><Slab w={0.22} h={0.3} r={0.05} d={0.22} color="#fff" /><Slab w={0.24} h={0.06} r={0.02} d={0.24} color="#6b3a24" p={[0, 0.17, 0]} /></group>}
      {/* wallet in front of Leo */}
      {wallet > 0.01 && (
        <group position={[wp[0], wp[1] - (1 - wallet) * 0.5, wp[2]]} scale={[wallet, wallet, wallet]}>
          <Slab w={0.5} h={0.34} r={0.05} d={0.05} color="#6b3f22" p={[0, 0, -0.02]} />
          <group position={[0, -0.17, 0]} rotation={[open, 0, 0]}><Slab w={0.5} h={0.34} r={0.05} d={0.05} color="#7d4a29" p={[0, 0.17, 0.02]} /></group>
          {greenS > 0.01 && [0, 1, 2].map((i) => <Bill key={i} map={tx.green} p={[(i - 1) * 0.03, 0.1 + i * 0.015, 0.02 + i * 0.01]} rot={[0, 0, (i - 1) * 0.06]} s={greenS} />)}
          {greenS < 1 && greenS > 0 && Array.from({ length: 14 }, (_, i) => { const a = (i / 14) * Math.PI * 2, r = (1 - greenS) * 0.45;
            return <mesh key={i} position={[Math.cos(a) * r, 0.12 + Math.sin(a) * r * 0.7, 0.05]}><circleGeometry args={[0.025 * greenS + 0.005, 8]} /><meshBasicMaterial color="#9be39b" transparent opacity={greenS} /></mesh>; })}
          {fan > 0.01 && [-2, -1, 0, 1, 2].map((i) => <Bill key={i} map={tx.blue} p={[i * 0.11 * fan, 0.12 + 0.22 * fan + Math.abs(i) * -0.03 * fan, 0.04 + (2 - Math.abs(i)) * 0.01]} rot={[0, 0, -i * 0.28 * fan]} s={Math.min(1, fan * 1.2)} />)}
          {globeUp > 0.01 && (
            <group position={[0, 0.45 + globeUp * 0.35, 0.1]} scale={[globeUp, globeUp, globeUp]}>
              <mesh rotation={[0.35, t * 1.6, 0]}><sphereGeometry args={[0.13, 48, 32]} /><meshStandardMaterial map={tx.globeMap} emissive="#3aa8ff" emissiveIntensity={0.25} roughness={0.6} /></mesh>
              <mesh><ringGeometry args={[0.17, 0.185, 64]} /><meshBasicMaterial color="#bfe3ff" transparent opacity={0.6 + Math.sin(t * 6) * 0.2} side={THREE.DoubleSide} /></mesh>
              <pointLight intensity={2.5} distance={2} color={C.blue} />
            </group>)}
        </group>)}
      {/* delivery driver at the pump */}
      <Person p={[45.0, 0, 0.5]} flip body={C.driver} pants="#2b2b3d" hair="#1a1a1a" pose={{ armF: -0.3 - dReach * 1.25, armB: -0.1, head: -0.1 }}>
        {billIn < 1 && <Bill map={tx.blue} p={[0, -0.05, 0.12]} rot={[0, 0, Math.PI / 2]} s={1.4 * (1 - billIn * 0.9)} />}
      </Person>
    </>
  );
};

const Overlay: React.FC<{ t: number }> = ({ t }) => {
  const a = iv(t, 0.3, 0.9, 0, 1) * (1 - iv(t, 2.8, 3.3, 0, 1));
  const line1 = "DAY 1"; const line2 = "JANUARY 1 · HOUSTON"; const n = Math.floor(iv(t, 0.6, 1.8, 0, line2.length, Easing.linear));
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 110, top: 96, opacity: a, fontFamily: "Arial Black, Arial", color: "#fff6e6", textShadow: "0 6px 0 rgba(20,10,40,.55)" }}>
        <div style={{ fontSize: 96, letterSpacing: 6, transform: `translateY(${(1 - a) * 30}px)` }}>{line1}</div>
        <div style={{ fontSize: 44, letterSpacing: 4, color: "#ffd27a" }}>{line2.slice(0, n)}</div>
      </div>
      {/* paper grain + vignette = the channel's signature finish */}
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, rgba(8,4,24,.55) 100%)" }} />
      <AbsoluteFill style={{ opacity: 0.16, mixBlendMode: "overlay", backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' seed='${Math.floor(t * 12) % 7}'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")` }} />
    </AbsoluteFill>
  );
};

export const MonedaAnimTest: React.FC = () => {
  const f = useCurrentFrame(); const t = f / FPS;
  return (
    <AbsoluteFill style={{ background: C.sky1 }}>
      <ThreeCanvas width={1920} height={1080} shadows gl={{ antialias: true, preserveDrawingBuffer: true }} camera={{ fov: 32, near: 0.05, far: 200, position: [18, 9.5, 36] }}>
        <Scene t={t} />
      </ThreeCanvas>
      <Overlay t={t} />
      <Audio src={staticFile("whatif/moneda/vo_en.wav")} endAt={ANIM_DUR * FPS} />
      <Sequence from={Math.round(8.95 * FPS)}><Audio src={staticFile("sfx_foley/kaching.wav")} volume={0.25} /></Sequence>
      <Sequence from={Math.round(10.6 * FPS)}><Audio src={staticFile("sfx_foley/paper_flip.wav")} volume={0.2} /></Sequence>
      <Sequence from={Math.round(13.4 * FPS)}><Audio src={staticFile("sfx_foley/paper_flip.wav")} volume={0.18} /></Sequence>
      <Sequence from={Math.round(20.3 * FPS)}><Audio src={staticFile("sfx_foley/click.wav")} volume={0.25} /></Sequence>
    </AbsoluteFill>
  );
};
