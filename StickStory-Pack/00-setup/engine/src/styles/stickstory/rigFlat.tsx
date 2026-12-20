// Stick Story - character rig "flat": flat-colour big head, dot eyes, solid helmet hair, clothed torso with ONE shadow tone,
// thin black stick arms (no hands), uniform thin ink outline. Same props/geometry as rig2 Character, so scenes swap 1:1.
import React from "react";
import { interpolate } from "remotion";
import { clamp, useSec } from "./core";
import type { Expr, Look2, Pose2 } from "./rig2";

const INK = "#17151a";
const SKIN = "#f3c99b", SKIN_SH = "#dfae7e";

export const FlatCharacter: React.FC<{ x: number; y: number; R?: number; L: Look2; pose: Pose2; impact?: number; expr: { e: Expr; at: number }; talk?: number; sweat?: boolean; clipY?: number; prop?: React.ReactNode; id: string }> =
  ({ x, y, R = 100, L, pose, impact = 0, expr, talk = 0, sweat, clipY, prop, id }) => {
    const { f, s } = useSec(); const k = R / 100; const [hc, hd] = L.hoodie; const lw = 5.5 * k;
    const e = expr.e; const blink = ((f + 41) % 101) < 3 && !["happy", "laugh", "shock"].includes(e);
    const pop = interpolate(s, [expr.at, expr.at + 0.07, expr.at + 0.25], [1, 1.05, 1], clamp);
    const dx = (pose.dx ?? 0) * k, dy = (pose.dy ?? 0) * k; const bw = 150 * k, bh = 178 * k;
    const lx = (pose.lookX ?? 0) * 8 * k, ly = (pose.lookY ?? 0) * 6 * k;
    const arm = (side: -1 | 1, sDeg: number, eDeg: number) => { const sx = side * bw * 0.36, sy = 34 * k; const L1 = 74 * k, L2 = 70 * k; const a1 = sDeg * Math.PI / 180, a2 = (sDeg + eDeg) * Math.PI / 180;
      const ex = sx + side * Math.sin(a1) * L1, ey = sy + Math.cos(a1) * L1, hx = ex + side * Math.sin(a2) * L2, hy = ey + Math.cos(a2) * L2; return { sx, sy, ex, ey, hx, hy }; };
    const la = arm(-1, pose.ls, pose.le), ra = arm(1, pose.rs, pose.re);
    const bob = impact * Math.sin(f * 1.4) * 3 * k; const cid = `fl${id}`;
    const stick = (a: ReturnType<typeof arm>, hand: string | undefined, side: number) => { const ang = Math.atan2(a.hy - a.ey, a.hx - a.ex);
      const fing = hand === "open" ? [-0.6, 0, 0.6].map((d) => <line key={d} x1={a.hx} y1={a.hy} x2={a.hx + Math.cos(ang + d) * 14 * k} y2={a.hy + Math.sin(ang + d) * 14 * k} />) : hand === "point" ? [<line key="p" x1={a.hx} y1={a.hy} x2={a.hx + Math.cos(ang) * 18 * k} y2={a.hy + Math.sin(ang) * 18 * k} />] : [];
      return <g stroke={INK} strokeWidth={lw * 1.15} strokeLinecap="round" strokeLinejoin="round" fill="none" key={side}><path d={`M${a.sx},${a.sy} Q${a.ex + side * 2 * k},${a.ey} ${a.hx},${a.hy}`} />{fing}</g>; };
    // torso: rounded shoulders, slightly flared hem
    const torso = `M${-bw * 0.5},${bh} L${-bw * 0.47},${46 * k} Q${-bw * 0.46},${6 * k} ${-bw * 0.2},${4 * k} L${bw * 0.2},${4 * k} Q${bw * 0.46},${6 * k} ${bw * 0.47},${46 * k} L${bw * 0.5},${bh} Z`;
    const out = L.outfit ?? "hoodie";
    return <g transform={`translate(${x + dx},${y + dy + bob})`}>
      <defs><clipPath id={`${cid}t`}><path d={torso} /></clipPath>{clipY !== undefined && <clipPath id={cid}><rect x={-600 * k} y={-900 * k} width={1200 * k} height={clipY - y - dy + 900 * k} /></clipPath>}</defs>
      <g transform={`rotate(${pose.lean ?? 0} 0 ${bh})`}>
        <g clipPath={clipY !== undefined ? `url(#${cid})` : undefined}>
          <path d={torso} fill={hc} />
          <g clipPath={`url(#${cid}t)`}>
            <path d={`M${bw * 0.18},0 Q${bw * 0.34},${bh * 0.5} ${bw * 0.26},${bh} L${bw},${bh} L${bw},0Z`} fill={hd} opacity={0.75} />
            {out === "hoodie" && <><path d={`M${-bw * 0.28},${bh * 0.64} L${bw * 0.28},${bh * 0.64} L${bw * 0.34},${bh * 0.92} L${-bw * 0.34},${bh * 0.92}Z`} fill="none" stroke={INK} strokeWidth={lw * 0.7} />
              {[-1, 1].map((sd) => <line key={sd} x1={sd * 13 * k} y1={14 * k} x2={sd * 13 * k} y2={62 * k} stroke="#f4f1ea" strokeWidth={4 * k} strokeLinecap="round" />)}</>}
            {(out === "suit" || out === "jacket") && <><path d={`M${-bw * 0.17},0 L0,${bh * 0.55} L${bw * 0.17},0Z`} fill={L.shirt ?? "#f2f2f2"} stroke={INK} strokeWidth={lw * 0.7} />
              {out === "suit" && <path d={`M${-8 * k},${10 * k} L${8 * k},${10 * k} L${10 * k},${bh * 0.46} L0,${bh * 0.54} L${-10 * k},${bh * 0.46}Z`} fill={L.tie ?? "#b3261e"} stroke={INK} strokeWidth={lw * 0.6} />}
              <path d={`M${-bw * 0.2},0 L${-bw * 0.06},${bh * 0.6} M${bw * 0.2},0 L${bw * 0.06},${bh * 0.6}`} stroke={INK} strokeWidth={lw * 0.7} /></>}
            {out === "tshirt" && <path d={`M${-bw * 0.17},${3 * k} Q0,${30 * k} ${bw * 0.17},${3 * k}`} stroke={INK} strokeWidth={lw * 0.7} fill={hd} />}
          </g>
          <path d={torso} fill="none" stroke={INK} strokeWidth={lw} strokeLinejoin="round" />
        </g>
        {/* head */}
        <g transform={`translate(0,${-R * 0.92}) rotate(${pose.tilt ?? 0}) scale(${pop})`}>
          <Head R={R} k={k} L={L} lw={lw} id={id} />
          <FlatFace e={e} k={k} R={R} blink={blink} lx={lx} ly={ly} talk={talk} brow={L.brow} bushy={!!L.wrinkles} />
          {sweat && [0, 1].map((i) => { const ph = (s * 1.2 + i * 0.5) % 1; return <path key={i} d={`M0,0 Q${-10 * k},${16 * k} 0,${24 * k} Q${10 * k},${16 * k} 0,0Z`} transform={`translate(${(R * 0.85 + i * 14 * k) * (i ? 1 : -1)},${-R * 0.4 + ph * 60 * k})`} fill="#a9ddff" stroke={INK} strokeWidth={3 * k} opacity={1 - ph * 0.6} />; })}
          {e === "shock" && [0, 1, 2].map((i) => <path key={i} d={`M${R * 1.08 + i * 4 * k},${-R * 0.5 + i * 22 * k} l${18 * k},${-6 * k}`} stroke={INK} strokeWidth={4.5 * k} strokeLinecap="round" opacity={interpolate(s, [expr.at, expr.at + 0.1], [0, 1], clamp)} />)}
        </g>
      </g>
      <g transform={`rotate(${pose.lean ?? 0} 0 ${bh})`}>
        {stick(la, pose.lh, -1)}{stick(ra, pose.rh, 1)}
        {prop && <g transform={`translate(${ra.hx},${ra.hy})`}>{prop}</g>}
      </g>
    </g>;
  };

const Head: React.FC<{ R: number; k: number; L: Look2; lw: number; id: string }> = ({ R, k, L, lw, id }) => {
  const rx = R * 0.9, ry = R * 1.04; const hc = L.hairColor;
  const shape = `M0,${-ry} C${rx * 0.62},${-ry} ${rx},${-ry * 0.58} ${rx},${-ry * 0.05} C${rx},${ry * 0.6} ${rx * 0.6},${ry} 0,${ry} C${-rx * 0.6},${ry} ${-rx},${ry * 0.6} ${-rx},${-ry * 0.05} C${-rx},${-ry * 0.58} ${-rx * 0.62},${-ry} 0,${-ry}Z`;
  const thin = L.hair === "side";
  const hair = L.hair === "bald" ? null : thin
    ? `M${-rx * 1.02},${ry * 0.12} C${-rx * 1.1},${-ry * 0.45} ${-rx * 0.86},${-ry * 0.78} ${-rx * 0.55},${-ry * 0.9} L${-rx * 0.6},${-ry * 0.62} C${-rx * 0.78},${-ry * 0.5} ${-rx * 0.86},${-ry * 0.2} ${-rx * 0.84},${ry * 0.1}Z M${rx * 1.02},${ry * 0.12} C${rx * 1.1},${-ry * 0.45} ${rx * 0.86},${-ry * 0.78} ${rx * 0.55},${-ry * 0.9} L${rx * 0.6},${-ry * 0.62} C${rx * 0.78},${-ry * 0.5} ${rx * 0.86},${-ry * 0.2} ${rx * 0.84},${ry * 0.1}Z`
    : L.hair === "bob"
    ? `M${-rx * 1.08},${ry * 0.55} C${-rx * 1.2},${-ry * 0.6} ${-rx * 0.6},${-ry * 1.12} 0,${-ry * 1.1} C${rx * 0.6},${-ry * 1.12} ${rx * 1.2},${-ry * 0.6} ${rx * 1.08},${ry * 0.55} L${rx * 0.78},${ry * 0.5} C${rx * 0.86},${-ry * 0.1} ${rx * 0.5},${-ry * 0.5} ${-rx * 0.1},${-ry * 0.52} C${-rx * 0.6},${-ry * 0.5} ${-rx * 0.84},${-ry * 0.1} ${-rx * 0.78},${ry * 0.5}Z`
    : `M${-rx * 1.03},${ry * 0.1} C${-rx * 1.12},${-ry * 0.72} ${-rx * 0.5},${-ry * 1.14} ${rx * 0.1},${-ry * 1.1} C${rx * 0.8},${-ry * 1.06} ${rx * 1.12},${-ry * 0.6} ${rx * 1.03},${ry * 0.1} C${rx * 0.92},${-ry * 0.3} ${rx * 0.66},${-ry * 0.5} ${rx * 0.2},${-ry * 0.52} C${-rx * 0.2},${-ry * 0.46} ${-rx * 0.5},${-ry * 0.62} ${-rx * 0.78},${-ry * 0.3} C${-rx * 0.86},${-ry * 0.1} ${-rx * 0.94},${0} ${-rx * 1.03},${ry * 0.1}Z`;
  return <g>
    <defs><clipPath id={`fh${id}`}><path d={shape} /></clipPath></defs>
    <path d={shape} fill={L.skin?.[0] ?? SKIN} />
    <g clipPath={`url(#fh${id})`}><path d={`M${rx * 0.4},${-ry} Q${rx * 0.9},${0} ${rx * 0.3},${ry} L${rx * 1.2},${ry} L${rx * 1.2},${-ry}Z`} fill={L.skin?.[1] ?? SKIN_SH} opacity={0.7} /></g>
    <path d={shape} fill="none" stroke={INK} strokeWidth={lw} />
    {hair && <><path d={hair} fill={hc} stroke={INK} strokeWidth={lw} strokeLinejoin="round" />
      <path d={`M${-rx * 0.45},${-ry * 0.86} Q${-rx * 0.05},${-ry * 0.98} ${rx * 0.35},${-ry * 0.86}`} stroke={L.hairLight} strokeWidth={6 * k} fill="none" strokeLinecap="round" opacity={0.6} /></>}
    {thin && <g stroke={hc} strokeWidth={7 * k} fill="none" strokeLinecap="round">{[-0.42, -0.14, 0.14, 0.42].map((u) => <path key={u} d={`M${rx * (u - 0.12)},${-ry * 0.98 + Math.abs(u) * ry * 0.12} Q${rx * u},${-ry * 1.08} ${rx * (u + 0.2)},${-ry * 0.9 + Math.abs(u) * ry * 0.12}`} />)}</g>}
    {L.wrinkles && <g stroke={SKIN_SH} strokeWidth={4 * k} fill="none" strokeLinecap="round"><path d={`M${-R * 0.3},${-R * 0.5} Q0,${-R * 0.56} ${R * 0.3},${-R * 0.5}`} /><path d={`M${-R * 0.22},${-R * 0.4} Q0,${-R * 0.45} ${R * 0.22},${-R * 0.4}`} /><path d={`M${-R * 0.58},${R * 0.28} q${-6 * k},${14 * k} ${2 * k},${26 * k}`} /><path d={`M${R * 0.58},${R * 0.28} q${6 * k},${14 * k} ${-2 * k},${26 * k}`} /></g>}
    {L.glasses && L.glasses !== "none" && <g fill={L.glasses === "sun" ? "#0e0e12" : "rgba(220,235,255,0.18)"} stroke={INK} strokeWidth={5 * k}>{[-1, 1].map((sd) => <rect key={sd} x={sd * R * 0.32 - R * 0.23} y={-R * 0.15} width={R * 0.46} height={R * 0.36} rx={R * (L.glasses === "round" ? 0.16 : 0.08)} />)}<line x1={-R * 0.09} y1={-R * 0.02} x2={R * 0.09} y2={-R * 0.02} /><line x1={-R * 0.55} y1={-R * 0.06} x2={-R * 0.84} y2={-R * 0.1} /><line x1={R * 0.55} y1={-R * 0.06} x2={R * 0.84} y2={-R * 0.1} /></g>}
    {L.mustache && <path d={`M${-24 * k},${R * 0.36} Q0,${R * 0.26} ${24 * k},${R * 0.36} Q0,${R * 0.42} ${-24 * k},${R * 0.36}Z`} fill={hc} stroke={INK} strokeWidth={3 * k} />}
  </g>;
};

const FlatFace: React.FC<{ e: Expr; k: number; R: number; blink: boolean; lx: number; ly: number; talk: number; brow?: string; bushy?: boolean }> = ({ e, k, R, blink, lx, ly, talk, brow: bc, bushy }) => {
  const ex = R * 0.32, ey = R * 0.02, m = R * 0.42; const sw = 5.5 * k;
  const dot = (x: number, big = 1) => blink ? <line key={x} x1={x - 9 * k} y1={ey} x2={x + 9 * k} y2={ey} stroke={INK} strokeWidth={sw} strokeLinecap="round" />
    : <ellipse key={x} cx={x + lx} cy={ey + ly} rx={8 * k * big} ry={11 * k * big} fill={INK} />;
  const arc = (x: number) => <path key={x} d={`M${x - 12 * k},${ey + 4 * k} Q${x},${ey - 10 * k} ${x + 12 * k},${ey + 4 * k}`} stroke={INK} strokeWidth={sw} fill="none" strokeLinecap="round" />;
  const brow = (inner: number, outer: number) => [-1, 1].map((sd) => <line key={sd} x1={sd * (ex - (bushy ? 20 : 16) * k)} y1={ey + (inner - (bushy ? 6 : 0)) * k} x2={sd * (ex + (bushy ? 20 : 16) * k)} y2={ey + (outer - (bushy ? 6 : 0)) * k} stroke={bc ?? INK} strokeWidth={bushy ? sw * 1.9 : sw} strokeLinecap="round" />);
  const open = talk > 0.3;
  const P = (d: string) => <path d={d} stroke={INK} strokeWidth={sw} fill="none" strokeLinecap="round" strokeLinejoin="round" />;
  let eyes: React.ReactNode, mouth: React.ReactNode;
  switch (e) {
    case "happy": case "laugh": eyes = <>{arc(-ex)}{arc(ex)}</>;
      mouth = e === "laugh" || open ? <path d={`M${-26 * k},${m - 4 * k} Q0,${m + 40 * k} ${26 * k},${m - 4 * k}Z`} fill="#6b2420" stroke={INK} strokeWidth={sw} strokeLinejoin="round" /> : P(`M${-22 * k},${m} Q0,${m + 20 * k} ${22 * k},${m}`); break;
    case "shock": eyes = <>{dot(-ex, 1.25)}{dot(ex, 1.25)}{brow(-30, -34)}</>; mouth = <ellipse cx={0} cy={m + 8 * k} rx={14 * k} ry={(18 + talk * 5) * k} fill="#6b2420" stroke={INK} strokeWidth={sw} />; break;
    case "worried": eyes = <>{dot(-ex)}{dot(ex)}{brow(-30, -20)}</>; mouth = P(`M${-20 * k},${m + 8 * k} Q${-10 * k},${m} 0,${m + 6 * k} Q${10 * k},${m + 12 * k} ${20 * k},${m + 4 * k}`); break;
    case "sad": eyes = <>{dot(-ex)}{dot(ex)}{brow(-28, -18)}</>; mouth = P(`M${-18 * k},${m + 12 * k} Q0,${m - 2 * k} ${18 * k},${m + 12 * k}`); break;
    case "angry": eyes = <>{dot(-ex)}{dot(ex)}{brow(-14, -28)}</>; mouth = P(`M${-18 * k},${m + 8 * k} L${18 * k},${m + 8 * k}`); break;
    case "smirk": eyes = <>{dot(-ex)}{dot(ex)}{brow(-24, -26)}</>; mouth = P(`M${-16 * k},${m + 6 * k} Q${8 * k},${m + 14 * k} ${22 * k},${m - 2 * k}`); break;
    case "focused": eyes = <>{dot(-ex, 0.9)}{dot(ex, 0.9)}{brow(-18, -22)}</>; mouth = P(`M${-12 * k},${m + 6 * k} L${12 * k},${m + 6 * k}`); break;
    default: eyes = <>{dot(-ex)}{dot(ex)}{brow(-24, -26)}</>;
      mouth = open ? <ellipse cx={0} cy={m + 6 * k} rx={14 * k} ry={9 * k} fill="#6b2420" stroke={INK} strokeWidth={sw * 0.9} /> : P(`M${-16 * k},${m + 6 * k} Q0,${m + 12 * k} ${16 * k},${m + 6 * k}`);
  }
  return <g>{eyes}{mouth}</g>;
};
