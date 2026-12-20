// Shots 7:32-11:09 (MoviePass, A-List, the empty seat, pandemic, windows, what it means for you, ending).
import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { clamp, eio, S, Cam } from "../../styles/stickstory/core";
import { INK, Layer, Glow, Title, Hand, Bulbs, pop, pr, rnd, useT } from "../../styles/stickstory/stickmanKit";
import { HERO, FRIEND, STUDIO, OWNER, MPGUY, GUEST, Actor, standY, Ticket, Bucket, Coin, Printer, Cartridge, Seat, Stamp, Tag, Card, Arrow, Icon,
  NightSet, NightFloor, LobbySet, DataSet, DarkSet, TheaterSet, HomeSet, Couch, Photo, img } from "./sets";

export const C1: React.FC = () => { const s = useT(); const subs = Math.floor(interpolate(s, [464.0, 465.9], [0, 3], clamp) * 10) / 10;
  return <AbsoluteFill style={{ background: "#2a0a12" }}>
    <AbsoluteFill style={{ transform: `scale(${interpolate(s, [452, 463.4], [1, 1.06], clamp)})`, opacity: s < 463.3 ? 1 : interpolate(s, [463.3, 463.6], [1, 0], clamp) }}>
      <Photo src={img("moviepass.jpg")} x={760} y={520} w={1100} h={604} s={s} t={452.2} rot={-2} />
      <AbsoluteFill><svg width={1920} height={1080}><Title x={1560} y={260} size={60} s={s} t={454.4} color="#fff">MOVIEPASS</Title>
        <Tag s={s} t={458.4} x={1560} y={420} text="$9.95 / month" c="#ffcf3f" tc={INK} size={46} rot={3} /><Tag s={s} t={461.3} x={1560} y={560} text="1 movie EVERY day" c="#2fd17a" size={42} rot={-2} />
        <Tag s={s} t={456.3} x={260} y={110} text="2017" c="#ffcf3f" tc={INK} size={56} /></svg></AbsoluteFill></AbsoluteFill>
    {s >= 463.3 && <AbsoluteFill><svg width={1920} height={1080}><rect width={1920} height={1080} fill="#e8344a" />{Array.from({ length: 18 }, (_, i) => <polygon key={i} points="960,520 2900,0 2900,260" transform={`rotate(${i * 20 + s * 6} 960 520)`} fill="#fff" opacity={0.05} />)}
      {Array.from({ length: 60 }, (_, i) => s >= 464.0 + i * 0.03 ? <g key={i} transform={`translate(${220 + (i % 20) * 75},${300 + Math.floor(i / 20) * 90}) scale(${pop(s, 464.0 + i * 0.03)})`}><circle cy={-16} r={14} fill="#f3c99b" stroke={INK} strokeWidth={3} /><rect x={-14} y={0} width={28} height={28} rx={8} fill="#fff" stroke={INK} strokeWidth={3} /></g> : null)}
      <Title x={960} y={720} size={110} s={s} t={464.4} color="#fff">~{subs.toFixed(1)}M SUBSCRIBERS</Title><Hand x={960} y={800} size={40} s={s} t={465.2} color="#fff">by mid-2018</Hand>
      {s >= 467.2 && <g><path d="M700,140 L900,420 L820,520 L1050,880" stroke={INK} strokeWidth={16} fill="none" strokeLinejoin="round" strokeDasharray={1200} strokeDashoffset={1200 * (1 - pr(s, 467.2, 0.4))} /><Title x={1400} y={180} size={70} s={s} t={467.9} color="#ffcf3f">A FATAL FLAW</Title></g>}</svg></AbsoluteFill>}
  </AbsoluteFill>; };

export const C2: React.FC = () => { const s = useT(); const visits = Math.floor(Math.max(0, s - 469.4) / 1.3); const loss = interpolate(s, [477.1, 481.0], [0, 1], clamp);
  return <Cam keys={[{ t: 468.8, x: 960, y: 540, z: 1.0 }, { t: 476.9, x: 960, y: 540, z: 1.05 }, { t: 477.3, x: 1400, y: 420, z: 1.3 }, { t: 481.8, x: 1400, y: 420, z: 1.34 }]}>
    <DataSet s={s} c1="#4b6ae0" c2="#1c1550" />
    <Layer><Actor x={330} y={standY(100, 1000)} R={100} L={MPGUY} poses={[[468.8, "point"], [477.2, "headGrab"]]} exprs={[[468.8, "happy"], [477.2, "shock"]]} rim="#ffc0c8" id="c2m" sweat={s > 477.2} />
      <Actor x={950} y={standY(95, 1000)} R={95} L={OWNER} poses={[[468.8, "idle"], [473.6, "shrug"]]} exprs={[[468.8, "smirk"], [473.6, "laugh"]]} rim="#9fb4ff" id="c2o" />
      <rect y={1000} width={1920} height={80} fill="#1c1550" />
      <Tag s={s} t={469.4} x={330} y={240} text="pays FULL price" c="#e8344a" size={40} /><Tag s={s} t={470.2} x={950} y={240} text="theater" c="#9aa3ad" size={36} />
      {Array.from({ length: Math.min(visits, 6) }, (_, i) => { const t0 = 469.4 + i * 1.3; const k = pr(s, t0, 0.9, eio); return <g key={i} transform={`translate(${interpolate(k, [0, 1], [430, 860])},${520 - Math.sin(k * Math.PI) * 140 + (i % 3) * 14})`}><Coin r={30} /></g>; })}
      {s >= 473.6 && <g transform={`translate(950,520) scale(${pop(s, 473.6) * 0.32})`}><Bucket s={s} /></g>}
      <Tag s={s} t={472.6} x={760} y={840} text="concession $ → $0 for MoviePass" c="#ffcf3f" tc={INK} size={34} rot={-2} />
      {s >= 477.1 && <g transform="translate(1480,400)"><rect x={-260} y={-170} width={520} height={340} rx={20} fill="#fff6dc" stroke={INK} strokeWidth={8} /><line x1={-220} y1={130} x2={220} y2={130} stroke={INK} strokeWidth={5} />
        <polyline points={Array.from({ length: 21 }, (_, i) => `${-210 + i * 21},${-110 + Math.pow(i / 20 * loss, 1.6) * 230}`).slice(0, Math.max(2, Math.ceil(loss * 21))).join(" ")} fill="none" stroke="#e8344a" strokeWidth={12} strokeLinecap="round" />
        <text y={-120} fontFamily={S.bold} fontWeight={900} fontSize={34} textAnchor="middle" fill={INK}>more use = bigger loss</text></g>}</Layer>
  </Cam>; };

export const C3: React.FC = () => { const s = useT();
  return <Cam keys={[{ t: 481.7, x: 960, y: 540, z: 1.0 }, { t: 485.4, x: 960, y: 520, z: 1.08 }, { t: 485.8, x: 960, y: 480, z: 1.25 }, { t: 492.9, x: 960, y: 520, z: 1.1 }]} shake={[{ t: 485.5, amp: 16, dur: 0.5 }]}>
    <DarkSet s={s} spot={0.7} />
    <Layer><Actor x={960} y={standY(105, 900)} R={105} L={MPGUY} poses={[[481.7, "headGrab"], [485.5, "slump"]]} exprs={[[481.7, "worried"], [485.5, "sad"]]} rim="#ffc0c8" id="c3" /><rect y={900} width={1920} height={180} fill="#120828" />
      {Array.from({ length: 8 }, (_, i) => { const t0 = 482.0 + i * 0.3; if (s < t0) return null; const k = s - t0; return <g key={i} transform={`translate(${300 + rnd(i) * 1300 + k * 40},${-100 + k * 380 + rnd(i + 2) * 200}) rotate(${k * 120 + i * 40})`}><rect x={-50} y={-65} width={100} height={130} fill="#fff6dc" stroke={INK} strokeWidth={5} /><text y={8} fontFamily={S.bold} fontWeight={900} fontSize={22} textAnchor="middle" fill="#e8344a">NEW RULES</text></g>; })}
      <Stamp s={s} t={485.5} x={960} y={300} text="SHUT DOWN · 2019" size={78} />
      <Tag s={s} t={489.8} x={1500} y={760} text="brand resurfaced years later" c="#9aa3ad" size={34} rot={3} /></Layer>
  </Cam>; };

export const C4: React.FC = () => { const s = useT();
  return <Cam keys={[{ t: 492.9, x: 960, y: 540, z: 1.0 }, { t: 503.9, x: 960, y: 540, z: 1.08 }]}>
    <LobbySet s={s} boards={false} />
    <Layer><Actor x={960} y={standY(105, 880)} R={105} L={OWNER} poses={[[492.9, "holdLook"], [499.6, "shrug"]]} exprs={[[492.9, "smirk"], [499.6, "laugh"]]} rim="#ffd36b" id="c4" prop={<g transform="scale(0.6)"><Icon k="card" /></g>} />
      <Title x={960} y={150} size={64} s={s} t={493.3} color="#fff">AMC STUBS A-LIST</Title>
      <Card s={s} t={496.6} x={420} y={520} w={360} h={260}><g transform="translate(0,-20)"><Icon k="seat" sz={1.4} /></g><text y={100} fontFamily={S.bold} fontWeight={900} fontSize={34} textAnchor="middle" fill={INK}>AUDITORIUM</text></Card>
      <Card s={s} t={497.8} x={1500} y={520} w={360} h={260}><g transform="translate(0,-20) scale(0.3)"><Bucket s={s} /></g><text y={100} fontFamily={S.bold} fontWeight={900} fontSize={34} textAnchor="middle" fill={INK}>CONCESSIONS</text></Card>
      {Array.from({ length: Math.min(8, Math.floor(Math.max(0, s - 499.6) * 3)) }, (_, i) => { const fromL = i % 2 === 0; const k = pr(s, 499.6 + i / 3, 0.7, eio);
        return <g key={i} transform={`translate(${interpolate(k, [0, 1], [fromL ? 420 : 1500, 960])},${interpolate(k, [0, 1], [400, 620]) - Math.sin(k * Math.PI) * 120})`}><Coin r={28} /></g>; })}
      <Hand x={960} y={1000} size={46} s={s} t={500.6} color="#fff">more visits = more chances to sell snacks</Hand></Layer>
  </Cam>; };

export const C5: React.FC = () => { const s = useT();
  return <Cam keys={[{ t: 503.8, x: 960, y: 540, z: 1.0 }, { t: 509.4, x: 560, y: 560, z: 1.12 }, { t: 510.2, x: 1360, y: 560, z: 1.12 }, { t: 513.1, x: 1360, y: 560, z: 1.15 }]}>
    <DataSet s={s} c1="#3dd6f5" c2="#1f5f8a" />
    <Layer><Actor x={560} y={standY(100, 1000)} R={100} L={MPGUY} poses={[[503.8, "holdLook"], [509.3, "shrug"]]} exprs={[[503.8, "neutral"], [509.3, "sad"]]} rim="#bff4ff" id="c5m" />
      <Actor x={1360} y={standY(100, 1000)} R={100} L={OWNER} poses={[[503.8, "idle"], [511.0, "holdLook"]]} exprs={[[503.8, "smirk"]]} rim="#bff4ff" id="c5o" />
      <rect y={1000} width={1920} height={80} fill="#1f5f8a" />
      <g transform={`translate(560,420) scale(${pop(s, 508.2) * 0.8})`}><Printer /></g>
      {s >= 509.3 && <g transform={`translate(760,500) scale(${pop(s, 509.3) * 0.8})`}><Cartridge c="#3a3a42" /><text y={130} fontFamily={S.bold} fontWeight={900} fontSize={36} textAnchor="middle" fill="#e8344a">EMPTY</text></g>}
      <g transform={`translate(1260,420) scale(${pop(s, 510.3) * 0.7})`}><Printer /></g><g transform={`translate(1520,440) scale(${pop(s, 511.0) * 0.75})`}><Cartridge /></g>
      <Tag s={s} t={506.5} x={560} y={200} text="MoviePass" c="#e8344a" size={40} /><Tag s={s} t={510.3} x={1360} y={200} text="the theater keeps BOTH" c="#2fd17a" size={38} /></Layer>
  </Cam>; };

export const C6: React.FC = () => { const s = useT(); const dark = s >= 521.8;
  return <Cam keys={[{ t: 513.0, x: 960, y: 540, z: 1.0 }, { t: 521.6, x: 960, y: 540, z: 1.05 }, { t: 522.0, x: 960, y: 620, z: 1.3 }, { t: 525.8, x: 960, y: 640, z: 1.45 }]} shake={[{ t: 524.3, amp: 10, dur: 0.4 }]}>
    {!dark ? <DataSet s={s} c1="#a0283c" c2="#3a0a18" /> : <DarkSet s={s} spot={pr(s, 521.8, 0.6)} />}
    <Layer>{!dark ? <g><Title x={960} y={200} size={60} s={s} t={514.5} color="#fff">BACK TO THE QUESTION</Title>
        <g transform={`translate(700,560) scale(${pop(s, 515.9) * 0.6})`}><Bucket s={s} /></g><Tag s={s} t={516.9} x={700} y={800} text="strong margins" c="#2fd17a" size={40} />
        <Title x={1300} y={600} size={110} s={s} t={519.5} color="#ff5a5a">-$100s M</Title><Hand x={1300} y={680} size={44} s={s} t={520.0} color="#fff">how?!</Hand></g>
      : <g><g transform={`translate(960,800) scale(${pop(s, 524.3) * 2})`}><Seat /></g>
        <Title x={960} y={230} size={80} s={s} t={522.9} color="#fff">A THEATER'S WORST ENEMY:</Title><Title x={960} y={360} size={120} s={s} t={524.3} color="#ff5a5a">THE EMPTY SEAT</Title></g>}</Layer>
  </Cam>; };

export const C7: React.FC = () => { const s = useT(); const full = s >= 534.0 && s < 535.6 ? 0.95 : s >= 535.6 ? 0.05 : 0.5;
  const costs: [number, string, string][] = [[528.7, "rent", "building"], [529.2, "A/C", "snow"], [530.0, "projection", "projector"], [531.2, "lighting", "bolt"], [531.8, "staff", "family"]];
  return <Cam keys={[{ t: 525.7, x: 960, y: 540, z: 1.0 }, { t: 537.4, x: 960, y: 560, z: 1.05 }, { t: 537.8, x: 960, y: 760, z: 1.3 }, { t: 542.8, x: 960, y: 760, z: 1.34 }]}>
    <TheaterSet s={s} fill={full} screen={<g><rect width={1180} height={500} fill="#101820" /><text x={590} y={210} fontFamily={S.bold} fontWeight={900} fontSize={70} textAnchor="middle" fill="#fff">{s < 535.6 ? (s >= 534 ? "SATURDAY NIGHT" : "FIXED COSTS") : "TUESDAY AFTERNOON"}</text>
      {costs.map(([t, l, k], i) => s >= t ? <g key={l} transform={`translate(${150 + i * 220},360) scale(${pop(s, t)})`}><circle r={70} fill="#fff6dc" stroke={INK} strokeWidth={6} /><Icon k={k} sz={0.8} /><text y={110} fontFamily={S.hand} fontWeight={700} fontSize={34} textAnchor="middle" fill="#fff">{l}</text></g> : null)}</g>} />
    <Layer>{s >= 538.9 && <Tag s={s} t={538.9} x={960} y={600} text="$0 tickets · $0 snacks" c="#e8344a" size={46} />}</Layer>
  </Cam>; };

export const C8: React.FC = () => { const s = useT(); const fill = interpolate(s, [547.8, 553.0], [0.1, 0.85], clamp);
  return <Cam keys={[{ t: 542.7, x: 960, y: 420, z: 1.15 }, { t: 547.6, x: 960, y: 460, z: 1.1 }, { t: 554.7, x: 960, y: 540, z: 1.0 }]}>
    <TheaterSet s={s} fill={fill} screen={<g><rect width={1180} height={500} fill="#2fb8a8" />
      {([[543.8, 220, "calendar", "TUESDAY $5"], [544.9, 590, "sun", "MATINEE"], [546.5, 960, "family", "FAMILY DEAL"]] as [number, number, string, string][]).map(([t, x, k, l]) => s >= t ? <g key={l} transform={`translate(${x},230) scale(${pop(s, t)})`}><circle r={100} fill="#fff6dc" stroke={INK} strokeWidth={7} /><Icon k={k} sz={1.2} />
        <text y={170} fontFamily={S.bold} fontWeight={900} fontSize={40} textAnchor="middle" fill="#fff" stroke={INK} strokeWidth={5} paintOrder="stroke">{l}</text></g> : null)}</g>} />
    <Layer><Tag s={s} t={552.8} x={960} y={640} text="a cheap ticket beats an empty seat" c="#ffcf3f" tc={INK} size={42} /></Layer>
  </Cam>; };

export const C9: React.FC = () => { const s = useT(); const bank = s >= 567.1;
  return <Cam keys={[{ t: 554.6, x: 960, y: 540, z: 1.0 }, { t: 562.6, x: 960, y: 540, z: 1.06 }, { t: 563.2, x: 700, y: 640, z: 1.15 }, { t: 567.0, x: 700, y: 640, z: 1.18 }, { t: 567.4, x: 1250, y: 620, z: 1.15 }, { t: 573.1, x: 1250, y: 620, z: 1.2 }]} shake={[{ t: 570.4, amp: 14, dur: 0.5 }]}>
    <TheaterSet s={s} fill={0} dim={0.55} screen={<g><rect width={1180} height={500} fill="#111" /><text x={590} y={290} fontFamily={S.bold} fontWeight={900} fontSize={110} textAnchor="middle" fill="#e8344a">CLOSED</text></g>} />
    <Layer><Tag s={s} t={554.9} x={300} y={140} text="2020" c="#ffcf3f" tc={INK} size={60} />
      {s >= 558.0 && s < 567.1 && <g transform={`translate(960,650) scale(${pop(s, 558.0)})`}><rect x={-260} y={-70} width={520} height={140} rx={20} fill="#bfe6ff" stroke={INK} strokeWidth={8} opacity={0.9} /><Icon k="snow" sz={0.8} /><text x={60} y={14} fontFamily={S.bold} fontWeight={900} fontSize={36} fill={INK}>REVENUE FROZEN</text></g>}
      {s >= 561.0 && Array.from({ length: Math.min(6, Math.floor((s - 561) * 4)) }, (_, i) => <g key={i} transform={`translate(${1500 + (i % 3) * 70},${900 - Math.floor(i / 3) * 70})`}><rect x={-32} y={-26} width={64} height={52} rx={6} fill="#fff6dc" stroke={INK} strokeWidth={4} /><text y={10} fontFamily={S.bold} fontWeight={900} fontSize={22} textAnchor="middle" fill="#e8344a">BILL</text></g>)}
      <Tag s={s} t={563.2} x={620} y={790} text="AMC raised BILLIONS" c="#2fd17a" size={44} />
      {s >= 564.3 && Array.from({ length: 6 }, (_, i) => <g key={i} transform={`translate(${520 + (i % 3) * 90},${880 + Math.floor(i / 3) * 70}) scale(${pop(s, 564.3 + i * 0.12)})`}><Coin r={36} /></g>)}
      {bank && <Tag s={s} t={567.2} x={1300} y={790} text="Cineworld (Regal)" c="#9aa3ad" size={42} />}
      <Stamp s={s} t={570.4} x={1300} y={640} text="BANKRUPTCY · 2022" size={60} /></Layer>
  </Cam>; };

export const C10: React.FC = () => { const s = useT(); const w = interpolate(s, [580.0, 581.8], [900, 170], { ...clamp, easing: eio });
  return <Cam keys={[{ t: 573.0, x: 960, y: 540, z: 1.0 }, { t: 586.7, x: 960, y: 540, z: 1.06 }, { t: 592.2, x: 760, y: 600, z: 1.1 }]}>
    {s < 586.8 ? <DataSet s={s} c1="#7a3ae0" c2="#22104a" /> : <HomeSet s={s} tv={<g><rect width={600} height={340} fill="#4b6ae0" /><text x={300} y={190} fontFamily={S.bold} fontWeight={900} fontSize={60} textAnchor="middle" fill="#fff">NEW MOVIE</text></g>} />}
    <Layer>{s < 586.8 ? <g><Title x={960} y={170} size={64} s={s} t={573.3}>THE WINDOW GOT SHORTER</Title>
        <g transform="translate(360,520) scale(0.9)"><Icon k="seat" sz={1.4} /></g><g transform="translate(1560,520) scale(1.2)"><Icon k="tv" /></g>
        <rect x={470} y={490} width={w} height={60} rx={30} fill="#ffcf3f" stroke={INK} strokeWidth={7} />
        <text x={470 + w / 2} y={533} fontFamily={S.bold} fontWeight={900} fontSize={40} textAnchor="middle" fill={INK}>{s < 580.0 ? "~90 DAYS" : "17 DAYS"}</text>
        <Tag s={s} t={577.9} x={960} y={360} text="Universal + AMC · 2020" c="#4b6ae0" size={42} />
        <Hand x={960} y={720} size={46} s={s} t={583.6} color="#fff">and shorter windows across the industry</Hand></g>
      : <g><Actor x={600} y={680} R={95} L={HERO} poses={[[586.8, "idle"], [589.6, "shrug"]]} exprs={[[586.8, "focused"], [589.6, "happy"]]} rim="#7fc8ff" id="c10" />
        <Card s={s} t={587.5} x={600} y={300} w={460} h={160} rot={-3}><text y={-10} fontFamily={S.hand} fontWeight={700} fontSize={40} textAnchor="middle" fill={INK}>go to the theater...</text><text y={45} fontFamily={S.hand} fontWeight={700} fontSize={40} textAnchor="middle" fill={INK}>or just wait?</text></Card></g>}</Layer>
    {s >= 586.8 && <Couch />}
  </Cam>; };

export const C11: React.FC = () => { const s = useT();
  return <AbsoluteFill><svg width={1920} height={1080}>
    <clipPath id="c11l"><rect width={960} height={1080} /></clipPath><clipPath id="c11r"><rect x={960} width={960} height={1080} /></clipPath>
    <g clipPath="url(#c11l)"><rect width={960} height={1080} fill="#4a6fb0" /><rect x={120} y={700} width={680} height={180} rx={30} fill="#e8344a" stroke={INK} strokeWidth={9} /><rect y={880} width={960} height={200} fill="#8a5a3a" />
      <Actor x={460} y={680} R={90} L={HERO} poses={[[592.1, "idle"]]} exprs={[[592.1, "happy"]]} id="c11h" /><Hand x={480} y={160} size={52} s={s} t={592.4} color="#fff">one person waits...</Hand></g>
    <g clipPath="url(#c11r)"><rect x={960} width={960} height={1080} fill="#2a0a1e" /><g transform={`translate(1440,760) scale(${pop(s, 594.8) * 1.8})`}><Seat /></g>
      <Tag s={s} t={594.8} x={1440} y={330} text="+1 EMPTY SEAT" c="#e8344a" size={48} /><Tag s={s} t={596.3} x={1440} y={470} text="-1 snack sale" c="#9aa3ad" size={40} rot={3} /></g>
    <line x1={960} y1={0} x2={960} y2={1080} stroke={INK} strokeWidth={12} /></svg></AbsoluteFill>; };

export const C12: React.FC = () => { const s = useT();
  return <Cam keys={[{ t: 598.8, x: 960, y: 540, z: 1.1 }, { t: 609.4, x: 960, y: 540, z: 1.0 }]}>
    <TheaterSet s={s} fill={interpolate(s, [601.7, 603.5], [0.2, 0.95], clamp)} screen={<g><rect width={1180} height={500} fill="#ffcf3f" /><text x={590} y={200} fontFamily={S.bold} fontWeight={900} fontSize={70} textAnchor="middle" fill={INK}>SEATS FILLED</text>
      <text x={590} y={300} fontFamily={S.bold} fontWeight={900} fontSize={56} textAnchor="middle" fill={INK}>+ THE WHOLE EXPERIENCE</text></g>} />
    <Layer>{s >= 606.1 && [0, 1, 2].map((i) => <g key={i} transform={`translate(${560 + i * 400},640) scale(${pop(s, 606.1 + i * 0.3)})`}><circle r={80} fill="#fff6dc" stroke={INK} strokeWidth={7} />{[<g key="b" transform="scale(0.28)"><Bucket s={s} /></g>, <Icon key="i" k="imax" />, <Icon key="c" k="card" />][i]}</g>)}</Layer>
  </Cam>; };

export const C13: React.FC = () => { const s = useT();
  const col = (i: number, t: number, title: string, line: string, c: string, icon: React.ReactNode) => <Card s={s} t={t} x={360 + i * 600} y={560} w={520} h={560} fill="#fff6dc" rot={[-2, 1, 2][i]}>
    <rect x={-260} y={-280} width={520} height={90} rx={26} fill={c} stroke={INK} strokeWidth={7} /><text y={-222} fontFamily={S.bold} fontWeight={900} fontSize={36} textAnchor="middle" fill="#fff">{title}</text>
    <g transform="translate(0,-40)">{icon}</g><text y={150} fontFamily={S.hand} fontWeight={700} fontSize={40} textAnchor="middle" fill={INK}>{line}</text></Card>;
  return <Cam keys={[{ t: 609.3, x: 960, y: 540, z: 1.0 }, { t: 619.8, x: 360, y: 560, z: 1.12 }, { t: 620.2, x: 960, y: 560, z: 1.12 }, { t: 628.2, x: 960, y: 560, z: 1.12 }, { t: 628.6, x: 1560, y: 560, z: 1.12 }, { t: 634.4, x: 1560, y: 560, z: 1.15 }]}>
    <DataSet s={s} c1="#2fb8a8" c2="#0f3a4a" />
    <Layer><Title x={960} y={140} size={56} s={s} t={609.6}>WHAT IT MEANS FOR YOU</Title>
      {col(0, 614.2, "DISCOUNT, NO SNACKS", "tiny margin for them", "#9aa3ad", <g><Icon k="calendar" sz={1.4} /><text x={60} y={-60} fontFamily={S.bold} fontWeight={900} fontSize={90} fill="#e8344a">✗</text></g>)}
      {col(1, 620.2, "COMBOS + PREMIUM", "you pay for the experience", "#2fd17a", <g><g transform="translate(-60,0) scale(0.3)"><Bucket s={s} /></g><g transform="translate(80,0)"><Icon k="imax" /></g></g>)}
      {col(2, 628.3, "SUBSCRIPTION", "visits vs. spending", "#7a3ae0", <g><line x1={-140} y1={0} x2={140} y2={0} stroke={INK} strokeWidth={10} transform={`rotate(${Math.sin(s * 1.5) * 8})`} /><polygon points="0,0 -30,70 30,70" fill="#9aa3ad" stroke={INK} strokeWidth={6} /><g transform="translate(-120,-40)"><Icon k="card" sz={0.6} /></g><g transform="translate(120,-50) scale(0.22)"><Bucket s={s} /></g></g>)}</Layer>
  </Cam>; };

export const C14: React.FC = () => { const s = useT();
  return <Cam keys={[{ t: 634.3, x: 960, y: 540, z: 1.0 }, { t: 648.7, x: 960, y: 540, z: 1.06 }]}>
    <NightSet s={s} />
    <Layer><Actor x={700} y={720} R={88} L={FRIEND} poses={[[634.3, "idle"]]} exprs={[[634.3, "happy"]]} rim="#ff6fd8" id="c14f" />
      <Actor x={870} y={715} R={92} L={HERO} poses={[[634.3, "holdLook"]]} exprs={[[634.3, "smirk"]]} rim="#ff6fd8" id="c14h" prop={<g transform="scale(0.35)"><Bucket s={s} /></g>} /></Layer>
    <NightFloor />
    <Layer><rect width={1920} height={1080} fill="#140b3a" opacity={0.25} />
      <Tag s={s} t={637.7} x={420} y={240} text="ticket → big chunk to the studio" c="#e8344a" size={38} rot={-3} />
      <Tag s={s} t={640.3} x={1400} y={300} text="concessions = highest margin" c="#2fd17a" size={38} rot={3} />
      <Tag s={s} t={645.0} x={960} y={980} text="vs. empty seats + staying home" c="#ffcf3f" tc={INK} size={40} /></Layer>
  </Cam>; };

export const C15: React.FC = () => { const s = useT(); const pull = pr(s, 650.2, 1.2, eio);
  return <Cam keys={[{ t: 648.6, x: 960, y: 540, z: 1.0 }, { t: 655.9, x: 960, y: 540, z: 1.1 }]}>
    <TheaterSet s={s} fill={0.7} screen={<g><rect width={1180} height={500} fill="#e8344a" /><text x={590} y={280} fontFamily={S.bold} fontWeight={900} fontSize={90} textAnchor="middle" fill="#fff">THE MOVIE = THE HOOK</text></g>} />
    <Layer><line x1={960} y1={0} x2={960} y2={420 + pull * 120} stroke={INK} strokeWidth={6} /><path d={`M960,${420 + pull * 120} q0,60 40,60 q30,0 30,-30`} stroke={INK} strokeWidth={10} fill="none" strokeLinecap="round" />
      <g transform={`translate(1000,${500 + pull * 120}) scale(0.4)`}><Ticket /></g>
      {s >= 652.1 && <g transform={`translate(1500,700) scale(${pop(s, 652.1) * 0.6})`}><Bucket s={s} /></g>}
      <Tag s={s} t={652.9} x={1500} y={460} text="keeps the business running" c="#2fd17a" size={38} rot={3} /></Layer>
  </Cam>; };

export const C16: React.FC = () => { const s = useT(); const close = pr(s, 666.6, 1.4, eio);
  return <AbsoluteFill><svg width={1920} height={1080}>
    <defs><linearGradient id="endbg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1c1030" /><stop offset="1" stopColor="#3b1a6e" /></linearGradient>
      <linearGradient id="cur" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8a1020" /><stop offset="0.5" stopColor="#d0283c" /><stop offset="1" stopColor="#8a1020" /></linearGradient></defs>
    <rect width={1920} height={1080} fill="url(#endbg)" />
    <g transform={`translate(960,380) scale(${0.85 + pop(s, 656.0) * 0.15})`}><rect x={-700} y={-200} width={1400} height={360} rx={30} fill="#1c1030" stroke="#ffcf3f" strokeWidth={10} /><Bulbs s={s} x={-700} y={-200} w={1400} h={360} n={60} speed={12} />
      <text y={-40} fontFamily={S.bold} fontWeight={900} fontSize={86} textAnchor="middle" fill="#fff" stroke={INK} strokeWidth={10} paintOrder="stroke">HOW MOVIE THEATERS</text>
      <text y={80} fontFamily={S.bold} fontWeight={900} fontSize={100} textAnchor="middle" fill="#ffcf3f" stroke={INK} strokeWidth={12} paintOrder="stroke">MAKE MONEY</text></g>
    {s >= 659.5 && <g transform={`translate(760,760) scale(${pop(s, 659.5)})`}><rect x={-230} y={-60} width={460} height={120} rx={30} fill="#e8344a" stroke={INK} strokeWidth={8} /><text y={20} fontFamily={S.bold} fontWeight={900} fontSize={56} textAnchor="middle" fill="#fff">SUBSCRIBE</text></g>}
    {s >= 661.7 && <g transform={`translate(1260,760) scale(${pop(s, 661.7)})`}><rect x={-240} y={-60} width={480} height={120} rx={30} fill="#fff6dc" stroke={INK} strokeWidth={8} /><text y={18} fontFamily={S.hand} fontWeight={700} fontSize={44} textAnchor="middle" fill={INK}>your movie record?</text></g>}
    {s >= 663.0 && <Hand x={960} y={940} size={50} s={s} t={663.0} color="#ff8fe0">tell me in the comments</Hand>}
    <rect x={0} y={0} width={960 * close} height={1080} fill="url(#cur)" stroke={INK} strokeWidth={8} /><rect x={1920 - 960 * close} y={0} width={960 * close} height={1080} fill="url(#cur)" stroke={INK} strokeWidth={8} />
  </svg></AbsoluteFill>; };
