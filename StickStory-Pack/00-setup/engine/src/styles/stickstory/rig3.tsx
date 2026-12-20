// Stick Story - character rig v3 "comic": realistic proportions (~4.7 heads), thick black ink outlines, flat colour +
// one cel-shadow tone, full body with legs and shoes. Posable arms (shoulder/elbow), blink, talk, breathing.
import React from "react";
import { useSec } from "./core";

const INK = "#141014";
export type Outfit3 = "suit" | "coverall" | "polo";
export type Look3 = {
  skin?: [string, string]; hair: string; hairShade: string; hairStyle?: "swept" | "short" | "bald";
  outfit: Outfit3; main: [string, string]; shirt?: string; tie?: string; pants?: [string, string]; shoes?: string;
  helmet?: string; wrinkles?: boolean; mustache?: boolean;
};
export type Expr3 = "smile" | "grin" | "neutral" | "shock" | "worried" | "smirk";
export type Pose3 = { ls: number; le: number; rs: number; re: number; tilt?: number; lookX?: number; lookY?: number; lean?: number };
export const P3: Record<string, Pose3> = {
  stand: { ls: 8, le: -6, rs: 8, re: -6 },
  point: { ls: 8, le: -6, rs: 100, re: -8, lookX: 0.8 },
  present: { ls: 8, le: -6, rs: 55, re: -60, lookX: 0.5, tilt: 3 },
  shrug: { ls: 60, le: -110, rs: 60, re: -110, tilt: -4 },
  scrub: { ls: 10, le: -10, rs: 80, re: -50, lookX: 0.9 },
  cheer: { ls: 150, le: 10, rs: 150, re: 10 },
};

const Tube: React.FC<{ a: [number, number]; b: [number, number]; w: number; fill: string }> = ({ a, b, w, fill }) => <>
  <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={INK} strokeWidth={w + 11} strokeLinecap="round" />
  <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={fill} strokeWidth={w} strokeLinecap="round" /></>;

const Fist: React.FC<{ x: number; y: number; ang: number; skin: [string, string] }> = ({ x, y, ang, skin }) =>
  <g transform={`translate(${x},${y}) rotate(${ang})`}>
    <path d="M-20,-8 Q-24,22 -6,30 Q14,34 22,18 Q26,0 18,-12 Q0,-20 -20,-8Z" fill={skin[0]} stroke={INK} strokeWidth={5.5} strokeLinejoin="round" />
    <path d="M-12,14 Q-2,20 10,16 M-14,4 Q-4,10 12,6" stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" />
    <path d="M18,-8 Q30,2 24,14" fill={skin[1]} stroke={INK} strokeWidth={4.5} strokeLinecap="round" />
  </g>;

/** (x,y) = point between the feet on the ground; H = total height in px. prop is drawn in the right hand (hand coords). */
export const Character3: React.FC<{ x: number; y: number; H?: number; L: Look3; pose: Pose3; expr?: Expr3; talk?: boolean; prop?: React.ReactNode; flip?: boolean }> =
  ({ x, y, H = 700, L, pose, expr = "smile", talk, prop, flip }) => {
    const { f } = useSec(); const k = H / 700; const skin = L.skin ?? ["#f6c6a0", "#d9976d"];
    const [m, md] = L.main; const pants = L.pants ?? (L.outfit === "suit" ? L.main : [m, md]); const shoes = L.shoes ?? "#18161a";
    const breathe = Math.sin(f / 22) * 2.5; const blink = ((f + 37) % 113) < 3;
    const mouthOpen = talk ? (Math.sin(f * 0.9) * 0.5 + 0.5) * (Math.sin(f * 0.37) > -0.3 ? 1 : 0.2) : 0;
    const lx = (pose.lookX ?? 0) * 6, ly = (pose.lookY ?? 0) * 5;
    const arm = (side: -1 | 1, sDeg: number, eDeg: number) => { const sx = side * 98, sy = -505 + breathe; const a1 = sDeg * Math.PI / 180, a2 = (sDeg + eDeg) * Math.PI / 180;
      const ex = sx + side * Math.sin(a1) * 118, ey = sy + Math.cos(a1) * 118; const hx = ex + side * Math.sin(a2) * 108, hy = ey + Math.cos(a2) * 108;
      return { s: [sx, sy] as [number, number], e: [ex, ey] as [number, number], h: [hx, hy] as [number, number], ang: Math.atan2(hy - ey, hx - ex) * 180 / Math.PI - 90 }; };
    const la = arm(-1, pose.ls, pose.le), ra = arm(1, pose.rs, pose.re);
    const ArmG = ({ a, side }: { a: ReturnType<typeof arm>; side: -1 | 1 }) => <g>
      <Tube a={a.s} b={a.e} w={52} fill={side === 1 ? md : m} /><Tube a={a.e} b={a.h} w={46} fill={side === 1 ? md : m} />
      {L.outfit === "suit" && <circle cx={a.h[0] - (a.h[0] - a.e[0]) * 0.12} cy={a.h[1] - (a.h[1] - a.e[1]) * 0.12} r={20} fill={L.shirt ?? "#fff"} stroke={INK} strokeWidth={5} />}
      <Fist x={a.h[0]} y={a.h[1]} ang={a.ang + (side === 1 ? 0 : 0)} skin={skin} />
      {side === 1 && prop && <g transform={`translate(${a.h[0]},${a.h[1] + 10}) rotate(${a.ang})`}>{prop}</g>}
    </g>;
    const tilt = pose.tilt ?? 0;
    return <g transform={`translate(${x},${y}) scale(${flip ? -k : k},${k}) rotate(${pose.lean ?? 0})`}>
      {/* shadow */}
      <ellipse cx={0} cy={4} rx={150} ry={20} fill="rgba(0,0,0,0.22)" />
      {/* legs */}
      {[-1, 1].map((sd) => <g key={sd}>
        <path d={`M${sd * 8},-300 L${sd * 92},-300 L${sd * 80},-30 L${sd * 18},-30 Z`} fill={sd === 1 ? pants[1] : pants[0]} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <path d={`M${sd * 50},-240 L${sd * 49},-60`} stroke={INK} strokeWidth={2.5} opacity={0.35} />
        <path d={`M${sd * 10},-34 L${sd * 86},-34 Q${sd * 118},-30 ${sd * 120},-8 Q${sd * 118},4 ${sd * 96},4 L${sd * 10},4 Z`} fill={shoes} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <path d={`M${sd * 70},-24 Q${sd * 96},-24 ${sd * 106},-14`} stroke="#5a5560" strokeWidth={4} fill="none" strokeLinecap="round" />
      </g>)}
      <g transform={`translate(0,${breathe})`}>
        {/* torso */}
        <path d="M-108,-505 Q-122,-420 -112,-290 L112,-290 Q122,-420 108,-505 Q60,-528 0,-528 Q-60,-528 -108,-505Z" fill={m} stroke={INK} strokeWidth={6.5} strokeLinejoin="round" />
        <path d="M30,-520 Q100,-515 108,-505 Q122,-420 112,-290 L40,-290 Z" fill={md} />
        {L.outfit === "suit" && <>
          <path d="M-46,-524 L0,-410 L46,-524 Z" fill={L.shirt ?? "#fff"} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          <path d="M-12,-512 L12,-512 L16,-492 L8,-404 L0,-392 L-8,-404 L-16,-492Z" fill={L.tie ?? "#b2262a"} stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
          <path d="M-12,-512 L12,-512 L8,-494 L-8,-494Z" fill={L.tie ?? "#b2262a"} stroke={INK} strokeWidth={4.5} />
          <path d="M-46,-524 L-70,-470 L-48,-462 L0,-376 L-22,-290 M46,-524 L70,-470 L48,-462 L0,-376" fill="none" stroke={INK} strokeWidth={5.5} strokeLinejoin="round" />
          <circle cx={0} cy={-352} r={7} fill={INK} /><circle cx={0} cy={-316} r={7} fill={INK} />
          <path d="M-96,-350 L-48,-354 M50,-354 L96,-350" stroke={INK} strokeWidth={5} strokeLinecap="round" />
          <path d="M44,-446 L80,-450" stroke={INK} strokeWidth={4} strokeLinecap="round" />
        </>}
        {L.outfit === "coverall" && <>
          <path d="M-40,-526 L0,-490 L40,-526" fill="#e9e6e0" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          <path d="M0,-490 L0,-300" stroke={INK} strokeWidth={4} /><path d="M-6,-470 L6,-470 M-6,-440 L6,-440 M-6,-410 L6,-410" stroke="#c9c4bc" strokeWidth={3} />
          <path d="M-112,-330 L112,-330" stroke={INK} strokeWidth={14} /><path d="M-112,-330 L112,-330" stroke="#2b2620" strokeWidth={8} />
          <rect x={-18} y={-342} width={36} height={24} rx={4} fill="#c9a24a" stroke={INK} strokeWidth={4} />
          <path d="M-90,-470 L-40,-470 L-40,-420 L-90,-420Z" fill="none" stroke={INK} strokeWidth={4} />
        </>}
        {L.outfit === "polo" && <path d="M-40,-526 L0,-480 L40,-526 L24,-526 L0,-498 L-24,-526Z" fill={md} stroke={INK} strokeWidth={5} strokeLinejoin="round" />}
        <ArmG a={la} side={-1} />
        {/* neck + head */}
        <g transform={`rotate(${tilt} 0 -540)`}>
          <path d="M-30,-560 L-30,-522 Q0,-508 30,-522 L30,-560Z" fill={skin[1]} stroke={INK} strokeWidth={5.5} />
          <ellipse cx={-64} cy={-615} rx={15} ry={22} fill={skin[0]} stroke={INK} strokeWidth={5.5} /><ellipse cx={64} cy={-615} rx={15} ry={22} fill={skin[0]} stroke={INK} strokeWidth={5.5} />
          <path d="M-62,-650 Q-66,-560 -30,-546 Q0,-538 30,-546 Q66,-560 62,-650 Q60,-712 0,-714 Q-60,-712 -62,-650Z" fill={skin[0]} stroke={INK} strokeWidth={6.5} strokeLinejoin="round" />
          <path d="M40,-700 Q62,-660 60,-610 Q56,-566 30,-548 Q52,-590 44,-650Z" fill={skin[1]} opacity={0.55} />
          {/* hair */}
          {L.hairStyle !== "bald" && !L.helmet && <g stroke={INK} strokeWidth={6} strokeLinejoin="round">
            <path d="M-66,-628 Q-74,-700 -40,-728 Q0,-750 44,-734 Q78,-712 68,-628 Q60,-664 40,-684 Q0,-694 -38,-686 Q-58,-670 -66,-628Z" fill={L.hair} />
            <path d="M-38,-722 Q0,-736 40,-722 M-30,-708 Q8,-722 46,-704 M-50,-696 Q-20,-712 20,-708" stroke={L.hairShade} strokeWidth={4} fill="none" strokeLinecap="round" />
          </g>}
          {L.helmet && <g stroke={INK} strokeWidth={6} strokeLinejoin="round" transform="translate(0,-30)">
            <path d="M-74,-640 Q-80,-740 0,-752 Q80,-740 74,-640 Z" fill={L.helmet} />
            <path d="M-90,-640 L90,-640 Q92,-626 80,-624 L-80,-624 Q-92,-626 -90,-640Z" fill={L.helmet} />
            <path d="M-10,-750 L-10,-648 M10,-750 L10,-648" strokeWidth={4} />
            {[-46, -30, 30, 46].map((xx) => <rect key={xx} x={xx - 5} y={-712} width={10} height={20} rx={4} fill="#3a3a40" strokeWidth={3} />)}
            <path d="M-62,-624 Q-58,-580 -40,-560 M62,-624 Q58,-580 40,-560" fill="none" strokeWidth={4} stroke="#2a2a2a" />
            {L.hair && <path d="M-64,-624 Q-66,-600 -62,-590 M64,-624 Q66,-600 62,-590" stroke={L.hair} strokeWidth={10} fill="none" />}
          </g>}
          {/* brows */}
          {(() => { const up = expr === "shock" ? -10 : expr === "worried" ? -4 : 0; const ang = expr === "worried" ? 10 : expr === "smirk" ? -6 : 0;
            return <g fill={L.hair} stroke={INK} strokeWidth={3.5}>
              <path d={`M-48,${-660 + up} Q-30,${-672 + up - ang} -12,${-664 + up} L-14,${-656 + up} Q-30,${-662 + up - ang} -46,${-652 + up}Z`} />
              <path d={`M48,${-660 + up} Q30,${-672 + up + (expr === "smirk" ? 6 : ang)} 12,${-664 + up} L14,${-656 + up} Q30,${-662 + up} 46,${-652 + up}Z`} /></g>; })()}
          {/* eyes */}
          {[-29, 29].map((ex) => blink ? <path key={ex} d={`M${ex - 14},-634 Q${ex},-628 ${ex + 14},-634`} stroke={INK} strokeWidth={4.5} fill="none" strokeLinecap="round" /> :
            <g key={ex}><ellipse cx={ex} cy={-634} rx={14} ry={expr === "shock" ? 19 : 16} fill="#fff" stroke={INK} strokeWidth={4.5} />
              <circle cx={ex + lx + 1} cy={-632 + ly} r={expr === "shock" ? 6 : 8} fill={INK} /><circle cx={ex + lx + 3} cy={-636 + ly} r={2.6} fill="#fff" /></g>)}
          {/* nose */}
          <path d="M-4,-624 Q-12,-596 -8,-590 Q2,-584 12,-592" fill="none" stroke={INK} strokeWidth={4.5} strokeLinecap="round" />
          {L.wrinkles && <g stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.8}>
            <path d="M-26,-686 Q0,-692 26,-686 M-18,-676 Q0,-680 18,-676" /><path d="M-50,-630 L-58,-626 M-50,-622 L-57,-616 M50,-630 L58,-626 M50,-622 L57,-616" />
            <path d="M-26,-596 Q-36,-580 -30,-566 M26,-596 Q36,-580 30,-566" /></g>}
          {L.mustache && <path d="M-30,-582 Q-14,-592 0,-584 Q14,-592 30,-582 Q14,-574 0,-578 Q-14,-574 -30,-582Z" fill={L.hair} stroke={INK} strokeWidth={4} />}
          {/* mouth */}
          {expr === "shock" ? <ellipse cx={0} cy={-568} rx={14} ry={18} fill="#5a1a1a" stroke={INK} strokeWidth={4.5} /> :
            expr === "worried" ? <path d="M-16,-566 Q0,-576 16,-566" stroke={INK} strokeWidth={4.5} fill="none" strokeLinecap="round" /> :
            expr === "neutral" ? <path d="M-14,-570 L14,-570" stroke={INK} strokeWidth={4.5} strokeLinecap="round" /> :
            expr === "smirk" ? <path d="M-16,-572 Q6,-566 20,-580" stroke={INK} strokeWidth={4.5} fill="none" strokeLinecap="round" /> :
            <g><path d={`M-28,-580 Q0,${-552 + mouthOpen * 8} 28,-580 Q0,${-568 + mouthOpen * 4} -28,-580Z`} fill="#fff" stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
              {(expr === "grin" || mouthOpen > 0.3) && <path d={`M-18,-572 Q0,${-560 + mouthOpen * 6} 18,-572`} fill="#b84a4a" />}</g>}
          <path d="M-12,-548 Q0,-544 12,-548" stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.6} />
        </g>
        <ArmG a={ra} side={1} />
      </g>
    </g>;
  };
