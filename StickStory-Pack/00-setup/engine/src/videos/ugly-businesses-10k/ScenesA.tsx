// Ugly Businesses - Part 1 scenes 1-9 (0 - 40.45 s). Times = word starts from vo/words.json.
import React from "react";
import { AbsoluteFill, Easing, interpolate, random, spring } from "remotion";
import { Cam, clamp, Depth, FreezeLook, K, prog, S, useSec } from "../../styles/stickstory/core";
import { HandText, Particles, Sparkle, Tag } from "../../styles/stickstory/fx";
import { RingBox } from "../../styles/stickstory/fx2";
import { BOSS, Character, DANNY, DANNY_WORK, fmt, Label, Office, PhoneProp, plate, Stage, useExpr2, usePose2, vanX } from "./Common";
import { Cash, Grease, Junk, Poop, Scooper, TrashBin } from "./Icons";

const svgAbs: React.CSSProperties = { position: "absolute", left: 0, top: 0, overflow: "visible" };

// ============ 1. YARD: scooping, phone buzz, PAID ============
export const S1Yard: React.FC = () => {
  const { s } = useSec();
  const { pose, impact } = usePose2([{ t: 0, p: "scoop" }, { t: 0.7, p: "scoop2" }, { t: 1.3, p: "scoop" }, { t: 1.9, p: "scoop2" }, { t: 2.5, p: "scoop" }, { t: 3.05, p: "holdLook", stiff: 200 }]);
  const expr = useExpr2([{ t: 0, e: "focused" }, { t: 2.68, e: "neutral" }, { t: 3.13, e: "focused" }, { t: 4.18, e: "happy" }, { t: 4.58, e: "smirk" }]);
  const cam: K[] = [{ t: 0, x: 960, y: 560, z: 1 }, { t: 2.6, x: 945, y: 560, z: 1.14 }, { t: 3.45, x: 968, y: 640, z: 2.05 }, { t: 4.1, x: 970, y: 648, z: 2.6 }, { t: 4.9, x: 970, y: 648, z: 2.62 }, { t: 5.3, x: 905, y: 560, z: 2.2 }];
  const fz = s >= 4.18 && s < 4.9; const buzz = s > 2.68 && s < 3.1;
  return <AbsoluteFill style={{ background: "#070b22" }}>
    <Cam keys={cam} shake={[{ t: 2.7, amp: 3, dur: 0.35 }]}>
      <div style={{ filter: fz ? "saturate(0.6) contrast(1.05)" : undefined }}>
        <Depth d={2.6}>{plate("YardFar")}</Depth>
        {plate("YardMid")}
        <svg width={1920} height={1080} style={svgAbs}>
          {[[760, 742, 0.22], [1130, 752, 0.2], [1250, 728, 0.17]].map(([x, y, k], i) => <g key={i} transform={`translate(${x},${y}) scale(${k})`}><Poop flies={false} /></g>)}
          <Character id="d1" x={900} y={600} R={92} L={DANNY_WORK} pose={pose} impact={impact} expr={expr}
            prop={s < 3.05 ? <g transform="translate(-4,-6)"><Scooper /></g> : <PhoneProp screen={s < 3.9 ? "lock" : "paid"} />} />
          {buzz && [0, 1, 2].map((i) => <path key={i} d={`M${990 + i * 12},${740 - i * 4} q8,-10 0,-20`} stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.8} transform={`translate(${Math.sin(s * 90) * 3},0)`} />)}
          <RingBox x={946} y={604} w={48} h={86} t={4.2} pad={6} sw={4} color={S.accent.green} />
        </svg>
        <div style={{ position: "absolute", left: 520, top: 380, width: 900, height: 560, background: "radial-gradient(ellipse at 50% 30%, rgba(255,210,122,0.10), rgba(0,0,0,0) 60%)", mixBlendMode: "screen" }} />
        <Depth d={0.75}>{plate("YardFg")}</Depth>
      </div>
    </Cam>
    <FreezeLook t={4.18} t2={4.9} />
    {s < 3.4 && <Tag x={70} y={900} text="TUESDAY · 9:12 PM" t={0.25} cps={20} color={S.accent.gold} size={36} />}
    {s >= 4.22 && s < 5.3 && <div style={{ position: "absolute", right: 70, top: 70, width: 470, padding: "18px 22px", borderRadius: 18, background: "rgba(14,20,16,0.92)", borderLeft: `8px solid ${S.accent.green}`, boxShadow: "0 10px 30px rgba(0,0,0,0.5)", transform: `translateY(${(1 - prog(s, 4.22, 0.3, Easing.out(Easing.back(1.6)))) * -160}px)`, fontFamily: S.bold }}>
      <div style={{ fontSize: 20, fontWeight: 800, color: "#8fdc9c" }}>PAYMENT RECEIVED · now</div>
      <div style={{ fontSize: 54, fontWeight: 900, color: S.accent.green, lineHeight: 1.05 }}>+$110.00</div>
      <div style={{ fontFamily: S.hand, fontSize: 26, color: "#fff" }}>weekly yard clean-up · again</div>
    </div>}
  </AbsoluteFill>;
};

// ============ 2. POOP. GREASE. TRASH. JUNK. ============
const Tile: React.FC<{ x: number; t: number; label: string; color: string; children: React.ReactNode }> = ({ x, t, label, color, children }) => {
  const { f, fr, fps } = useSec(); if (f < fr(t)) return null; const p = spring({ frame: f - fr(t), fps, config: { damping: 11, stiffness: 190, mass: 0.7 } });
  return <g transform={`translate(${x},430) scale(${p}) rotate(${(1 - p) * -14})`}>
    <rect x={-170} y={-170} width={340} height={340} rx={30} fill="#15131b" stroke={color} strokeWidth={6} style={{ filter: `drop-shadow(0 0 18px ${color})` }} />
    <g transform="translate(0,-20) scale(1.05)">{children}</g>
    <text x={0} y={140} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={50} fill="#fff">{label}</text>
  </g>;
};
export const S2Icons: React.FC = () => { const { s } = useSec(); const z = interpolate(s, [5.0, 9.6], [1, 1.06]);
  const conf = s >= 8.71 ? s - 8.71 : -1;
  return <Stage c1="#1b1726" c2="#050407">
    <AbsoluteFill style={{ transform: `scale(${z})` }}>
      <svg width={1920} height={1080} style={svgAbs}>
        <Particles w={1920} h={1080} n={40} color="rgba(255,220,160,0.25)" seed="s2" rise={18} />
        <Tile x={330} t={5.36} label="POOP" color="#a0612b"><Poop /></Tile>
        <Tile x={750} t={6.0} label="GREASE" color="#e0b23a"><Grease /></Tile>
        <Tile x={1170} t={6.38} label="TRASH" color="#5fbf5a"><TrashBin /></Tile>
        <Tile x={1590} t={6.91} label="JUNK" color="#e8533a"><Junk /></Tile>
        {conf >= 0 && conf < 1.2 && Array.from({ length: 26 }, (_, i) => { const a = -Math.PI / 2 + (random(`cf${i}`) - 0.5) * 2.2, v = 300 + random(`cv${i}`) * 300; const x = 1700 + Math.cos(a) * v * conf, y = 780 + Math.sin(a) * v * conf + 500 * conf * conf;
          return <rect key={i} x={x} y={y} width={14} height={8} fill={["#ff6b8b", "#ffd43b", "#47d7ff", "#76ff3a"][i % 4]} transform={`rotate(${conf * 600 + i * 40} ${x} ${y})`} opacity={1 - conf / 1.2} />; })}
      </svg>
      <HandText x={960} y={700} text="The jobs nobody brags about at parties" t={7.27} wps={3.9} size={72} align="center" />
      {s >= 8.71 && <svg width={1920} height={1080} style={svgAbs}><g transform={`translate(1700,790) rotate(-30) scale(${prog(s, 8.71, 0.25, Easing.out(Easing.back(2)))})`}><path d="M0,0 L-30,-90 L30,-90Z" fill="#9b6bff" stroke={S.ink} strokeWidth={5} /><path d="M-22,-66 L22,-66 M-12,-36 L12,-36" stroke="#ffd43b" strokeWidth={6} /></g></svg>}
    </AbsoluteFill>
  </Stage>; };

// ============ 3. $10,000 A MONTH ============
export const S3Cash: React.FC = () => { const { s } = useSec(); const n = Math.floor(interpolate(s, [9.7, 11.7], [0, 16], clamp));
  const val = interpolate(s, [9.75, 11.45], [0, 10000], { ...clamp, easing: Easing.out(Easing.cubic) }); const slam = interpolate(s, [10.8, 10.95, 11.15], [1, 1.12, 1], clamp);
  const z = interpolate(s, [9.2, 12.9], [1.08, 1], { ...clamp, easing: Easing.out(Easing.quad) });
  return <Stage c1="#4a3608" c2="#0c0802">
    <AbsoluteFill style={{ transform: `scale(${z})` }}>
      <svg width={1920} height={1080} style={svgAbs}>
        <ellipse cx={960} cy={840} rx={520} ry={70} fill="#ffc23d" opacity={0.18} style={{ filter: "blur(20px)" }} />
        <Particles w={1920} h={1080} n={50} color="rgba(255,194,61,0.45)" seed="s3" rise={60} />
        {Array.from({ length: n }, (_, i) => { const top = i === n - 1; const p = top ? prog(s, 9.7 + i * 0.125, 0.12) : 1;
          return <g key={i} transform={`translate(${960 + (random(`cx${i}`) - 0.5) * 22},${830 - i * 30 - (1 - p) * 60}) rotate(${(random(`cr${i}`) - 0.5) * 4}) scale(2.4)`} opacity={p}><Cash /></g>; })}
        <Sparkle x={1130} y={380} t={11.1} size={60} color={S.accent.gold} /><Sparkle x={780} y={460} t={11.25} size={40} />
      </svg>
      <div style={{ position: "absolute", left: 0, right: 0, top: 70, textAlign: "center", fontFamily: S.bold, fontWeight: 900, fontSize: 190, color: S.accent.gold, WebkitTextStroke: "10px #2a1a00", paintOrder: "stroke fill", textShadow: "0 10px 0 #2a1a00, 0 0 50px rgba(255,194,61,0.6)", transform: `scale(${slam})` }}>${fmt(val)}</div>
      {s >= 11.84 && <div style={{ position: "absolute", left: 0, right: 0, top: 300, textAlign: "center", fontFamily: S.hand, fontWeight: 700, fontSize: 84, color: "#fff", textShadow: "0 4px 12px #000", transform: `scale(${prog(s, 11.84, 0.25, Easing.out(Easing.back(2)))})` }}>a month</div>}
    </AbsoluteFill>
  </Stage>; };

// ============ 4. THE HONEST MATH: goal tubes ============
const LV = [0.22, 0.35, 0.15, 0.4, 1.0, 0.28, 0.18, 0.33, 0.25];
export const S4Tubes: React.FC = () => { const { s } = useSec(); const red = prog(s, 17.0, 0.4); const z = interpolate(s, [12.4, 19.9], [1, 1.07]);
  return <Stage c1="#14234a" c2="#03060f">
    <AbsoluteFill style={{ transform: `scale(${z})` }}>
      <HandText x={960} y={60} text="THE HONEST MATH" t={13.86} wps={6} size={84} align="center" glow="rgba(71,215,255,0.6)" />
      <svg width={1920} height={1080} style={svgAbs}>
        <g opacity={prog(s, 13.0, 0.4)}>
          <line x1={330} y1={300} x2={1590} y2={300} stroke={S.accent.gold} strokeWidth={6} strokeDasharray="22 14" style={{ filter: `drop-shadow(0 0 8px ${S.accent.gold})` }} />
          <text x={1610} y={312} fontFamily="Montserrat" fontWeight={900} fontSize={34} fill={S.accent.gold}>$10K/mo</text>
        </g>
        {LV.map((lv, i) => { const x = 420 + i * 130; const p = prog(s, 15.27 + i * 0.12, 1.3, Easing.out(Easing.cubic)); const h = 560 * lv * p; const win = lv >= 1;
          const c = win ? S.accent.green : interpolate(red, [0, 1], [0, 1]) > 0.5 ? "#ff5a4a" : S.accent.gold;
          return <g key={i} opacity={prog(s, 12.8 + i * 0.06, 0.3)}>
            <rect x={x - 35} y={300} width={70} height={560} rx={35} fill="rgba(255,255,255,0.06)" stroke="#8fa3c8" strokeWidth={4} />
            {h > 4 && <rect x={x - 29} y={860 - h - 6} width={58} height={h} rx={29} fill={c} style={{ filter: `drop-shadow(0 0 10px ${c})` }} />}
            <rect x={x - 22} y={310} width={10} height={540} rx={5} fill="#fff" opacity={0.18} />
            <g transform={`translate(${x},930)`}><circle cy={-14} r={14} fill="#8fa3c8" /><path d="M-22,22 Q-22,-2 0,-2 Q22,-2 22,22Z" fill="#8fa3c8" /></g>
          </g>; })}
        {s < 18.5 && <RingBox x={905} y={300} w={70} h={560} t={17.4} pad={2} sw={6} color={S.accent.green} />}
        <Sparkle x={940} y={300} t={16.9} size={50} color={S.accent.green} />
      </svg>
      <Label x={1010} y={520} t={17.6} t2={18.45} text="the few" size={46} color={S.accent.green} />
      <Label x={960} y={980} t={17.05} t2={18.45} text="most never get close" size={48} color="#ff8a7a" align="center" />
      {s >= 18.6 && <div style={{ position: "absolute", left: 0, right: 0, top: 360, textAlign: "center", fontFamily: S.hand, fontWeight: 700, fontSize: 210, color: "#fff", textShadow: "0 0 40px rgba(255,90,74,0.8), 0 8px 0 #000", transform: `rotate(-6deg) scale(${prog(s, 18.6, 0.3, Easing.out(Easing.back(2.2)))})` }}>WHY?</div>}
    </AbsoluteFill>
  </Stage>; };

// ============ 5. OFFICE: Meet Danny ============
export const S5Office: React.FC = () => {
  const cam: K[] = [{ t: 19.4, x: 960, y: 540, z: 1.0 }, { t: 20.6, x: 880, y: 520, z: 1.12 }, { t: 22.0, x: 760, y: 500, z: 1.3 }, { t: 23.7, x: 740, y: 495, z: 1.38 }];
  return <AbsoluteFill style={{ background: "#1b2027" }}>
    <Cam keys={cam} shake={[{ t: 22.92, amp: 7, dur: 0.3 }]}><Office clockSweep={22.04} danny={{ pose: [{ t: 0, p: "deskRest" }, { t: 22.9, p: "fistDesk", stiff: 250 }], expr: [{ t: 0, e: "neutral" }, { t: 20.73, e: "sad" }, { t: 22.9, e: "angry" }] }} /></Cam>
    <Tag x={70} y={880} text="DANNY" sub="OFFICE · 9 TO 5" t={19.9} cps={18} color={S.accent.cyan} size={42} />
  </AbsoluteFill>; };

// ============ 6. TRAFFIC (rain) ============
const Car: React.FC<{ x: number; c: string; brake?: boolean; danny?: boolean }> = ({ x, c, brake, danny }) => {
  const body = "M-150,40 L-150,-10 Q-148,-30 -120,-34 L-80,-38 L-40,-88 Q-30,-96 -10,-96 L70,-96 Q90,-96 104,-82 L130,-40 L150,-34 Q166,-30 166,-10 L166,40Z";
  const win = "M-28,-84 L-56,-42 L40,-42 L40,-84Z M54,-84 L54,-42 L120,-42 L98,-80 Q92,-84 86,-84Z";
  const { s } = useSec(); const ex = useExpr2([{ t: 0, e: "sad" }, { t: 24.6, e: "angry" }]);
  return <g transform={`translate(${x},770)`}>
    <ellipse cx={8} cy={52} rx={170} ry={14} fill="rgba(0,0,0,0.4)" />
    {danny && <g><Character id="dcar" x={86} y={-22} R={30} L={{ ...DANNY }} pose={{ ls: 40, le: -80, rs: 40, re: -80, lookX: 0.6 }} expr={ex} clipY={-30} /></g>}
    <path d={`${body} ${win}`} fillRule="evenodd" fill={c} stroke={S.ink} strokeWidth={5} strokeLinejoin="round" />
    <path d={win} fill="rgba(170,200,230,0.25)" stroke={S.ink} strokeWidth={4} />
    <path d="M-140,0 L160,0" stroke="rgba(255,255,255,0.25)" strokeWidth={4} />
    {[-90, 100].map((wx) => <g key={wx}><circle cx={wx} cy={40} r={26} fill="#1b1b1f" stroke={S.ink} strokeWidth={5} /><circle cx={wx} cy={40} r={10} fill="#8a9099" /></g>)}
    <rect x={-156} y={-22} width={14} height={18} rx={3} fill={brake ? "#ff3b30" : "#7a1a14"} style={brake ? { filter: "drop-shadow(0 0 12px #ff3b30)" } : undefined} />
    <rect x={156} y={-22} width={12} height={14} rx={3} fill="#fff2b0" />
    {brake && <ellipse cx={-170} cy={-14} rx={60} ry={18} fill="#ff3b30" opacity={0.25 + 0.1 * Math.sin(s * 8)} style={{ filter: "blur(10px)" }} />}
  </g>; };
export const S6Traffic: React.FC = () => { const { s } = useSec(); const x = interpolate(s, [23.4, 25.6], [1060, 900]);
  return <AbsoluteFill style={{ background: "linear-gradient(#5d6878, #8e98a5 60%, #3b4048 61%)" }}>
    <Cam keys={[{ t: 23.4, x: x + 20, y: 660, z: 1.45 }, { t: 25.6, x: 940, y: 670, z: 1.55 }]}>
      <svg width={2400} height={1400} style={{ ...svgAbs, left: -240, top: -160 }}><g transform="translate(240,160)">
        {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-200 + i * 200} y={260 + (i % 3) * 40} width={170} height={400} fill={["#6c7684", "#77818e", "#636c79"][i % 3]} opacity={0.8} />)}
        <rect x={-240} y={660} width={2400} height={500} fill="#3b4048" />
        {Array.from({ length: 14 }, (_, i) => <rect key={i} x={-200 + i * 170} y={900} width={90} height={10} fill="#d8d2bf" opacity={0.6} />)}
        <Car x={180} c="#c94f3d" brake /><Car x={560} c="#e0b23a" brake /><Car x={960} c="#3a73c9" brake danny /><Car x={1360} c="#7c8a99" brake /><Car x={1760} c="#5aa65a" brake />
      </g></svg>
    </Cam>
    <svg width={1920} height={1080} style={svgAbs}>{Array.from({ length: 120 }, (_, i) => { const x0 = random(`rx${i}`) * 2100, sp = 1400 + random(`rs${i}`) * 600; const y = ((random(`ry${i}`) * 1200 + s * sp) % 1200) - 100;
      return <line key={i} x1={x0 - y * 0.15} y1={y} x2={x0 - y * 0.15 - 8} y2={y + 46} stroke="#dfe8f2" strokeWidth={2} opacity={0.45} />; })}</svg>
    <Tag x={70} y={70} text="7:42 AM" sub="AGAIN." t={23.75} cps={22} color={S.accent.red} size={38} />
  </AbsoluteFill>; };

// ============ 7. OFFICE: meetings + boss + report ============
export const S7Boss: React.FC = () => {
  const cam: K[] = [{ t: 25.1, x: 1230, y: 460, z: 1.9 }, { t: 26.2, x: 1235, y: 460, z: 1.96 }, { t: 26.8, x: 1010, y: 520, z: 1.08 }, { t: 29.0, x: 990, y: 520, z: 1.13 }];
  return <AbsoluteFill style={{ background: "#1b2027" }}>
    <Cam keys={cam} shake={[{ t: 28.2, amp: 6, dur: 0.3 }]}>
      <Office screen="calendar" calT={25.78} boss={{ tIn: 26.5 }} reportT={27.71}
        danny={{ pose: [{ t: 0, p: "deskRest" }, { t: 28.16, p: "slump", stiff: 100 }], expr: [{ t: 0, e: "neutral" }, { t: 26.6, e: "worried" }, { t: 28.16, e: "sad" }], sweat: true }} />
    </Cam>
  </AbsoluteFill>; };

// ============ 8. PHONE ADS ============
const Ad: React.FC<{ t: number; i: number; title: string; sub: string; c: string; icon: React.ReactNode; crack: number; fall: number }> = ({ t, i, title, sub, c, icon, crack, fall }) => {
  const { s, f, fr, fps } = useSec(); if (s < t) return null; const p = spring({ frame: f - fr(t), fps, config: { damping: 13, stiffness: 170 } });
  const fp = prog(s, fall + i * 0.08, 0.7, Easing.in(Easing.quad));
  return <div style={{ position: "absolute", left: 30, top: 130 + i * 232, width: 440, height: 210, borderRadius: 22, background: `linear-gradient(135deg, ${c}, #111)`, boxShadow: `0 0 30px ${c}`, transform: `translateY(${(1 - p) * 500 + fp * 1200}px) rotate(${fp * (i % 2 ? 30 : -24)}deg)`, overflow: "hidden", fontFamily: S.bold, color: "#fff" }}>
    <div style={{ position: "absolute", left: 22, top: 18, fontSize: 18, fontWeight: 800, opacity: 0.75 }}>Sponsored</div>
    <div style={{ position: "absolute", left: 22, top: 46, fontSize: 38, fontWeight: 900, lineHeight: 1, width: 300 }}>{title}</div>
    <div style={{ position: "absolute", left: 22, top: 104, fontFamily: S.hand, fontSize: 32, fontWeight: 700, color: "#fff9c4", width: 260 }}>{sub}</div>
    <svg width={200} height={200} style={{ position: "absolute", right: -30, top: 30 }}><g transform="translate(100,100) scale(0.8)">{icon}</g></svg>
    {s > crack && <svg width={440} height={210} style={{ position: "absolute", left: 0, top: 0 }}><path d={`M${120 + i * 60},0 L${150 + i * 50},70 L${110 + i * 40},120 L${170 + i * 30},230 M${150 + i * 50},70 L260,90 L330,60`} stroke="#fff" strokeWidth={4} fill="none" opacity={prog(s, crack, 0.1)} /></svg>}
  </div>; };
export const S8Phone: React.FC = () => { const { s } = useSec(); const z = interpolate(s, [28.7, 36.8], [1, 1.12]); const tilt = interpolate(s, [28.7, 36.8], [-5, -2]);
  const sleep = s >= 34.05;
  return <AbsoluteFill style={{ background: "#11151b" }}>
    <div style={{ position: "absolute", left: -240, top: -160, filter: "blur(16px) brightness(0.45) saturate(0.8)" }}>{plate("OfficeWall", { left: 0, top: 0 })}{plate("OfficeDesk", { left: 0, top: 0 })}</div>
    <AbsoluteFill style={{ transform: `scale(${z})` }}>
      <div style={{ position: "absolute", left: 960 - 260, top: 100, width: 520, height: 900, borderRadius: 60, background: "#0c0d11", border: "10px solid #23252d", boxShadow: "0 30px 80px rgba(0,0,0,0.7), 0 0 0 4px #000", transform: `rotate(${tilt}deg)`, overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 500, height: 980, background: "linear-gradient(#1a1e2a, #0e1118)" }} />
        <div style={{ position: "absolute", left: 190, top: 14, width: 120, height: 30, borderRadius: 15, background: "#000" }} />
        <div style={{ position: "absolute", left: 30, top: 70, fontFamily: S.bold, fontWeight: 900, fontSize: 30, color: "#fff" }}>Feed</div>
        {s < 31.4 && Array.from({ length: 6 }, (_, i) => <div key={i} style={{ position: "absolute", left: 30, top: 130 + i * 180 - ((s - 28.9) * 90) % 180, width: 440, height: 160, borderRadius: 18, background: "#202533" }}>
          <div style={{ margin: 18, width: 60, height: 60, borderRadius: 30, background: "#2e3547" }} /><div style={{ position: "absolute", left: 96, top: 28, width: 220, height: 14, borderRadius: 7, background: "#2e3547" }} /><div style={{ position: "absolute", left: 96, top: 54, width: 160, height: 14, borderRadius: 7, background: "#2e3547" }} /></div>)}
        <Ad t={31.12} i={0} title="CRYPTO" sub="to the moon!!" c="#f08c00" crack={35.25} fall={35.7}
          icon={<g><path d="M0,-70 Q30,-40 26,30 L-26,30 Q-30,-40 0,-70Z" fill="#eef1f4" stroke={S.ink} strokeWidth={5} /><circle cy={-14} r={12} fill="#47d7ff" stroke={S.ink} strokeWidth={4} /><path d="M-14,30 L0,62 L14,30Z" fill="#ff6b2b" /></g>} />
        <Ad t={31.59} i={1} title="DROPSHIPPING" sub="$$$ from home" c="#1c7ed6" crack={35.3} fall={35.7}
          icon={<g><path d="M-50,-20 L0,-44 L50,-20 L50,40 L0,64 L-50,40Z" fill="#c9a26a" stroke={S.ink} strokeWidth={5} /><path d="M-50,-20 L0,4 L50,-20 M0,4 L0,64" stroke={S.ink} strokeWidth={4} fill="none" /></g>} />
        <Ad t={32.52} i={2} title="AI MONEY APP" sub={sleep ? "earn while you sleep" : "prints money"} c="#7048e8" crack={35.35} fall={35.7}
          icon={<g><rect x={-46} y={-40} width={92} height={78} rx={18} fill="#dfe4ea" stroke={S.ink} strokeWidth={5} /><circle cx={-18} cy={-2} r={10} fill="#47d7ff" /><circle cx={18} cy={-2} r={10} fill="#47d7ff" /><path d="M0,-40 L0,-60" stroke={S.ink} strokeWidth={5} /><circle cy={-64} r={7} fill="#ff6b6b" />
            {sleep && <g><path d="M30,-70 a24,24 0 1,0 20,30 a18,18 0 1,1 -20,-30Z" fill="#ffd43b" stroke={S.ink} strokeWidth={3} /><text x={-60} y={-50} fontFamily="Kalam" fontWeight={700} fontSize={28} fill="#fff">z z</text></g>}</g>} />
      </div>
      {/* hand holding the phone */}
      <svg width={1920} height={1080} style={svgAbs}>
        <g transform="translate(-40,150)"><path d="M640,1100 Q660,920 760,880 L800,1100Z" fill="#7d8794" stroke={S.ink} strokeWidth={8} />
        <path d="M690,900 Q700,840 760,830 Q790,828 800,860 L800,1000 Q760,1030 700,990Z" fill="#f1b583" stroke={S.ink} strokeWidth={7} />
        <path d="M780,900 Q820,880 840,900 Q850,930 812,944 L790,944Z" fill="#f1b583" stroke={S.ink} strokeWidth={6} /></g>
      </svg>
    </AbsoluteFill>
    {s >= 35.3 && <Label x={960} y={940} t={35.6} text="...what nobody puts in those ads" size={52} align="center" />}
  </AbsoluteFill>; };

// ============ 9. WINDOW: the van ============
export const S9Window: React.FC = () => { const { s } = useSec(); const fz = s >= 38.8 && s < 39.6;
  const cam: K[] = [{ t: 36.3, x: 1660, y: 360, z: 2.2 }, { t: 40.5, x: 1650, y: 352, z: 2.42 }];
  return <AbsoluteFill style={{ background: "#1b2027" }}>
    <Cam keys={cam}>
      <div style={{ filter: fz ? "saturate(0.6) contrast(1.05)" : undefined }}><Office van noFg fa={[1655, 356]} /></div>
      <Depth d={2.4} ax={1655} ay={356}><svg width={2400} height={1400} style={svgAbs}><RingBox x={vanX(s) - 92} y={384} w={184} h={96} t={38.85} pad={4} sw={4} color={S.accent.green} /></svg></Depth>
    </Cam>
    <FreezeLook t={38.8} t2={39.6} />
    <Label x={960} y={150} t={37.45} t2={38.7} text="the steadiest money..." size={60} align="center" />
    <Label x={960} y={150} t={38.95} t2={40.3} text="...is in the work nobody wants" size={60} color={S.accent.green} align="center" />
  </AbsoluteFill>; };
