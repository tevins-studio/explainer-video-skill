import React from "react";
import { AbsoluteFill } from "remotion";

/** Stage 1 sample scene for the new history-explainer direction.
 *  "Morning at the river": a hunter-gatherer waits, spear raised, as a fish leaps.
 *  Everything is drawn here in SVG: a hand-inked stickman (white round head, thin black limbs,
 *  white mitten hands, sketchy hair, a textured fur wrap) over a painterly, layered landscape. */

const INK = "#1c1714";
type P = [number, number];

/** Deterministic pseudo-random, so the picture draws the same every time. */
const rnd = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
const rad = (d: number) => (d * Math.PI) / 180;
const step = (p: P, a: number, l: number): P => [p[0] + Math.sin(rad(a)) * l, p[1] + Math.cos(rad(a)) * l];

// ============================================================================ the landscape

const Defs: React.FC = () => (
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#6fb6ea" />
      <stop offset="0.55" stopColor="#bfe1f4" />
      <stop offset="0.8" stopColor="#fbeccc" />
      <stop offset="1" stopColor="#fde3b0" />
    </linearGradient>
    <radialGradient id="sunGlow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stopColor="#fff7d0" stopOpacity="0.95" />
      <stop offset="0.25" stopColor="#ffeaa0" stopOpacity="0.55" />
      <stop offset="1" stopColor="#ffe4a0" stopOpacity="0" />
    </radialGradient>
    <linearGradient id="farHill" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#9dbcb8" /><stop offset="1" stopColor="#bdd2c2" />
    </linearGradient>
    <linearGradient id="midHill" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#8fb27a" /><stop offset="1" stopColor="#a9c487" />
    </linearGradient>
    <linearGradient id="ground" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#c4cf72" /><stop offset="0.45" stopColor="#a9c25c" /><stop offset="1" stopColor="#86ab45" />
    </linearGradient>
    <linearGradient id="river" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#a9d8ef" /><stop offset="0.4" stopColor="#5fb0de" /><stop offset="1" stopColor="#2c7fbf" />
    </linearGradient>
    <linearGradient id="rock" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#c9c6bf" /><stop offset="0.55" stopColor="#a19d95" /><stop offset="1" stopColor="#7d7971" />
    </linearGradient>
    <linearGradient id="bank" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#b48a5c" /><stop offset="1" stopColor="#8e6a44" />
    </linearGradient>
    <radialGradient id="shadow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stopColor="#2b3a14" stopOpacity="0.35" /><stop offset="1" stopColor="#2b3a14" stopOpacity="0" />
    </radialGradient>
    <linearGradient id="fish" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#7f9fb0" /><stop offset="0.6" stopColor="#c9dbe2" /><stop offset="1" stopColor="#eef4f2" />
    </linearGradient>
    {/* the hand-inked feel: a very slight wobble on every line */}
    <filter id="ink" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves={2} seed={4} />
      <feDisplacementMap in="SourceGraphic" scale={2.2} />
    </filter>
  </defs>
);

const Cloud: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -120 22 Q -134 -16 -88 -20 Q -78 -66 -24 -58 Q 6 -96 56 -64 Q 108 -72 108 -24 Q 140 -12 124 22 Z" fill="#ffffff" stroke="#9fc2db" strokeWidth={3.5} strokeLinejoin="round" />
    <path d="M -100 18 Q 0 8 112 18" stroke="#d6e7f2" strokeWidth={8} fill="none" strokeLinecap="round" />
  </g>
);

/** An acacia: a twisting trunk and a flat, layered canopy with leaf texture. */
const Acacia: React.FC<{ x: number; y: number; s: number; far?: boolean }> = ({ x, y, s, far }) => {
  const line = far ? "#6f8a6a" : INK;
  const canopy = far ? "#87a77a" : "#5f9443";
  const canopyDark = far ? "#77976c" : "#4a7c35";
  const canopyLight = far ? "#9db88d" : "#79ad55";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M -10 0 Q -4 -70 -16 -130 Q -40 -170 -90 -196 M 6 0 Q 2 -80 18 -140 Q 50 -176 104 -194 M 0 -120 Q 2 -160 -4 -204" stroke={line} strokeWidth={far ? 7 : 9} fill="none" strokeLinecap="round" />
      <path d="M -10 0 Q -4 -70 -16 -130 Q -40 -170 -90 -196 M 6 0 Q 2 -80 18 -140 Q 50 -176 104 -194 M 0 -120 Q 2 -160 -4 -204" stroke={far ? "#8a7a62" : "#7a5734"} strokeWidth={far ? 3 : 4} fill="none" strokeLinecap="round" />
      {[[-150, -214, 120, 34], [-30, -232, 140, 38], [100, -214, 120, 32]].map(([cx, cy, rx, ry], i) => (
        <g key={i}>
          <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={canopy} stroke={line} strokeWidth={far ? 3 : 4} />
          <ellipse cx={cx + 10} cy={cy + ry * 0.4} rx={rx * 0.85} ry={ry * 0.45} fill={canopyDark} />
          {Array.from({ length: 10 }, (_, k) => (
            <path key={k} d={`M ${cx - rx * 0.8 + k * rx * 0.17} ${cy - ry * 0.35 + (k % 2) * 6} q 8 -6 16 0`} stroke={canopyLight} strokeWidth={4} fill="none" strokeLinecap="round" />
          ))}
        </g>
      ))}
    </g>
  );
};

const Rock: React.FC<{ x: number; y: number; s: number; flip?: boolean }> = ({ x, y, s, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <ellipse cx={10} cy={4} rx={110} ry={16} fill="url(#shadow)" />
    <path d="M -96 0 Q -104 -52 -60 -76 Q -20 -112 34 -98 Q 86 -86 98 -38 Q 104 -8 94 0 Z" fill="url(#rock)" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M -56 -60 Q -30 -84 4 -82" stroke="#e4e1da" strokeWidth={7} fill="none" strokeLinecap="round" />
    <path d="M 40 -70 Q 56 -40 46 -8 M -30 -30 q 16 -8 30 -2" stroke="#7c786f" strokeWidth={4} fill="none" strokeLinecap="round" />
  </g>
);

/** A clump of grass blades: dark base, lighter tips, inked outline on the near ones. */
const Clump: React.FC<{ x: number; y: number; s: number; seed: number; near?: boolean }> = ({ x, y, s, seed, near }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: near ? 14 : 9 }, (_, i) => {
      const a = -50 + rnd(seed + i) * 100;
      const h = 60 + rnd(seed + i + 50) * 90;
      const bx = -30 + rnd(seed + i + 9) * 60;
      const tip: P = [bx + Math.sin(rad(a)) * h, -Math.cos(rad(a)) * h];
      const c = ["#5e8f35", "#77a843", "#8fbf52", "#4c7a2c"][i % 4];
      return (
        <path key={i} d={`M ${bx - 8} 0 Q ${bx + (tip[0] - bx) * 0.3} ${tip[1] * 0.55} ${tip[0]} ${tip[1]} Q ${bx + (tip[0] - bx) * 0.4} ${tip[1] * 0.5} ${bx + 8} 0 Z`}
          fill={c} stroke={near ? "#3f6524" : "none"} strokeWidth={near ? 2 : 0} strokeLinejoin="round" />
      );
    })}
  </g>
);

const Reeds: React.FC<{ x: number; y: number; s: number; seed: number }> = ({ x, y, s, seed }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: 7 }, (_, i) => {
      const bx = -40 + i * 13 + rnd(seed + i) * 6;
      const h = 120 + rnd(seed + i + 3) * 70;
      const lean = -10 + rnd(seed + i + 7) * 20;
      return (
        <g key={i}>
          <path d={`M ${bx} 0 Q ${bx + lean * 0.4} ${-h * 0.5} ${bx + lean} ${-h}`} stroke="#5d7f36" strokeWidth={5} fill="none" strokeLinecap="round" />
          {i % 2 === 0 && <ellipse cx={bx + lean} cy={-h + 10} rx={6} ry={18} fill="#7a5232" stroke={INK} strokeWidth={2.5} transform={`rotate(${lean * 0.6} ${bx + lean} ${-h + 10})`} />}
        </g>
      );
    })}
  </g>
);

const Background: React.FC = () => (
  <g>
    <rect x={0} y={0} width={1920} height={1080} fill="url(#sky)" />
    {/* sun with a soft glow */}
    <circle cx={1420} cy={300} r={300} fill="url(#sunGlow)" />
    <circle cx={1420} cy={300} r={62} fill="#ffe98f" stroke="#f2c64e" strokeWidth={4} />
    <Cloud x={330} y={170} s={1.1} />
    <Cloud x={980} y={120} s={0.8} />
    <Cloud x={1760} y={200} s={0.9} />
    {[[700, 230], [740, 214], [770, 236]].map(([bx, by], i) => (
      <path key={i} d={`M ${bx - 14} ${by} q 7 -8 14 0 q 7 -8 14 0`} stroke="#4c5a66" strokeWidth={3.5} fill="none" strokeLinecap="round" />
    ))}
    {/* far hills, hazy */}
    <path d="M 0 590 Q 160 520 360 560 Q 560 500 780 548 Q 1000 480 1240 540 Q 1460 500 1680 548 Q 1820 520 1920 560 L 1920 700 L 0 700 Z" fill="url(#farHill)" />
    <path d="M 0 630 Q 260 580 520 616 Q 820 568 1120 612 Q 1420 570 1920 618 L 1920 720 L 0 720 Z" fill="url(#midHill)" opacity={0.85} />
    <Acacia x={1180} y={640} s={0.42} far />
    <Acacia x={1600} y={636} s={0.5} far />
    <Acacia x={260} y={640} s={0.38} far />
    {/* the plain */}
    <path d="M 0 650 Q 480 626 960 642 Q 1440 628 1920 648 L 1920 1080 L 0 1080 Z" fill="url(#ground)" />
    {/* the river: born between the far hills, widening towards the right foreground */}
    <path d="M 1236 646 Q 1196 676 1236 704 Q 1330 750 1270 806 Q 1196 870 1300 940 Q 1380 994 1340 1080 L 1920 1080 L 1920 880 Q 1760 860 1660 820 Q 1540 770 1450 730 Q 1330 690 1290 646 Z"
      fill="url(#bank)" />
    <path d="M 1246 648 Q 1214 676 1252 702 Q 1352 750 1294 808 Q 1226 870 1330 940 Q 1414 996 1380 1080 L 1920 1080 L 1920 906 Q 1750 884 1648 840 Q 1532 790 1440 746 Q 1324 700 1284 648 Z"
      fill="url(#river)" />
    <path d="M 1236 646 Q 1196 676 1236 704 Q 1330 750 1270 806 Q 1196 870 1300 940 Q 1380 994 1340 1080" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
    <path d="M 1920 880 Q 1760 860 1660 820 Q 1540 770 1450 730 Q 1330 690 1290 646" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
    {/* darker water along the near bank, light ripples in the middle */}
    <path d="M 1252 702 Q 1352 750 1294 808 Q 1226 870 1330 940 Q 1414 996 1380 1080 L 1430 1080 Q 1460 990 1380 936 Q 1286 870 1350 808 Q 1410 752 1300 700 Z" fill="#2f7cb7" opacity={0.45} />
    {[[1262, 676, 26], [1320, 740, 40], [1330, 820, 52], [1420, 880, 70], [1560, 930, 90], [1700, 990, 110], [1520, 1030, 80], [1800, 940, 70], [1600, 860, 60]].map(([sx, sy, w], i) => (
      <path key={i} d={`M ${sx - w / 2} ${sy} q ${w / 4} -6 ${w / 2} 0 t ${w / 2} 0`} stroke="#eaf7fd" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.9} />
    ))}
    {/* the sun's reflection */}
    {[0, 1, 2, 3].map((i) => <path key={`r${i}`} d={`M ${1560 + i * 10} ${800 + i * 26} h ${60 - i * 8}`} stroke="#fff4c6" strokeWidth={5} strokeLinecap="round" opacity={0.85} />)}
    {/* grass texture across the plain */}
    {Array.from({ length: 220 }, (_, i) => {
      const x = rnd(i) * 1920;
      const y = 670 + Math.pow(rnd(i + 400), 0.8) * 410;
      const k = (y - 650) / 430; // nearer = larger
      if (x > 1180 + (y - 650) * 0.35 && y < 650 + (x - 1180) * 0.6 + 260) return null; // keep the river clear
      const h = 8 + k * 26;
      const c = rnd(i + 900) > 0.5 ? "#7da443" : "#9cbd57";
      return <path key={i} d={`M ${x} ${y} q 2 ${-h * 0.6} ${-3 + rnd(i + 3) * 6} ${-h} M ${x + 5} ${y} q 1 ${-h * 0.4} ${4} ${-h * 0.8}`} stroke={c} strokeWidth={2 + k * 2} fill="none" strokeLinecap="round" />;
    })}
    {/* a few flowers */}
    {Array.from({ length: 16 }, (_, i) => {
      const x = 60 + rnd(i + 77) * 1000;
      const y = 760 + rnd(i + 88) * 280;
      const c = ["#f6d34f", "#ffffff", "#e9785a"][i % 3];
      return (
        <g key={i} transform={`translate(${x} ${y})`}>
          <path d="M 0 0 L 0 -16" stroke="#5e8f35" strokeWidth={3} />
          {[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={Math.sin(rad(a)) * 5} cy={-18 + Math.cos(rad(a)) * 5} r={4} fill={c} stroke="#6b5a40" strokeWidth={1} />)}
          <circle cx={0} cy={-18} r={2.6} fill="#b2532c" />
        </g>
      );
    })}
    <Acacia x={430} y={706} s={0.95} />
    <Reeds x={1230} y={760} s={0.7} seed={11} />
    <Reeds x={1300} y={1010} s={1.15} seed={21} />
    <Rock x={260} y={890} s={1.15} />
    <Rock x={1820} y={980} s={0.9} flip />
  </g>
);

// ============================================================================ the character

/** Sketchy hair: a messy mop on top with loose strands and a short fringe, like a quick brush
 *  drawing. Nothing falls below the brows, so the face stays clear. */
const Hair: React.FC<{ R: number }> = ({ R }) => {
  const fringe = Array.from({ length: 9 }, (_, i) => {
    const x = R * (0.78 - i * 0.2);
    const y = -R * (0.36 + (i % 2 ? 0.1 : 0) + rnd(i + 40) * 0.05);
    return `L ${x} ${y}`;
  }).join(" ");
  const mass = `M ${-R * 1.0} ${-R * 0.02} Q ${-R * 1.08} ${-R * 0.95} ${-R * 0.05} ${-R * 1.06} Q ${R * 0.96} ${-R * 1.04} ${R * 0.96} ${-R * 0.42} L ${R * 0.9} ${-R * 0.42} ${fringe} L ${-R * 0.95} ${-R * 0.2} Z`;
  return (
    <g>
      {/* outward strands around the top of the mop */}
      {Array.from({ length: 38 }, (_, i) => {
        const a = 192 + (i / 37) * 158 + (rnd(i) - 0.5) * 8; // degrees, upper half (y up is negative)
        const r0 = R * (0.86 + rnd(i + 5) * 0.12);
        const len = R * (0.18 + rnd(i + 9) * 0.3);
        const d = a + (rnd(i + 13) - 0.5) * 34;
        const x0 = Math.cos(rad(a)) * r0, y0 = Math.sin(rad(a)) * r0 - R * 0.04;
        const x1 = x0 + Math.cos(rad(d)) * len, y1 = y0 + Math.sin(rad(d)) * len;
        const c = ["#3b2414", "#5a3a22", "#6e4628", "#4a2f1a"][i % 4];
        return <path key={i} d={`M ${x0} ${y0} Q ${(x0 + x1) / 2 + (rnd(i + 2) - 0.5) * 10} ${(y0 + y1) / 2} ${x1} ${y1}`} stroke={c} strokeWidth={3.2 + rnd(i + 2) * 3} fill="none" strokeLinecap="round" />;
      })}
      <path d={mass} fill="#5a3a22" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      {/* brush texture inside the mop */}
      {Array.from({ length: 22 }, (_, i) => {
        const x = -R * 0.85 + rnd(i + 60) * R * 1.7;
        const y = -R * (0.5 + rnd(i + 70) * 0.45);
        const l = R * (0.15 + rnd(i + 80) * 0.18);
        return <path key={`t${i}`} d={`M ${x} ${y} q ${l * 0.3} ${l * 0.5} ${l * 0.1} ${l}`} stroke={i % 2 ? "#7b5233" : "#3b2414"} strokeWidth={2.6} fill="none" strokeLinecap="round" />;
      })}
    </g>
  );
};

/** A fur wrap over one shoulder: shaggy hem, fur strokes inside, inked edge. */
const FurWrap: React.FC<{ T: number }> = ({ T }) => {
  // in the torso frame: shoulders at y = -T, hips at y = 0
  const hem = Array.from({ length: 11 }, (_, i) => {
    const x = 46 - i * 9.6;
    const y = 34 + (i % 2 ? 0 : 14) + rnd(i + 3) * 6;
    return `L ${x} ${y}`;
  }).join(" ");
  const d = `M -20 ${-T + 4} Q 0 ${-T - 4} 20 ${-T + 2} L 30 ${-T + 30} Q 44 ${-T * 0.5} 46 30 ${hem} L -52 30 Q -48 ${-T * 0.4} -34 ${-T * 0.75} Q -30 ${-T + 18} -20 ${-T + 4} Z`;
  return (
    <g>
      <defs><clipPath id="furClip"><path d={d} /></clipPath></defs>
      <path d={d} fill="#8a5a33" />
      <g clipPath="url(#furClip)">
        <path d={`M -60 ${-T * 0.2} Q 0 ${-T * 0.05} 60 ${-T * 0.25} L 60 60 L -60 60 Z`} fill="#744a28" />
        {Array.from({ length: 150 }, (_, i) => {
          const x = -56 + rnd(i + 31) * 112;
          const y = -T + rnd(i + 61) * (T + 50);
          const l = 10 + rnd(i + 91) * 12;
          const a = 10 - rnd(i + 7) * 30;
          const c = ["#5c3a1d", "#a8754a", "#6e4524", "#b98a5a"][i % 4];
          return <path key={i} d={`M ${x} ${y} q ${Math.sin(rad(a)) * l * 0.5 + 2} ${l * 0.5} ${Math.sin(rad(a)) * l} ${l}`} stroke={c} strokeWidth={2.4} fill="none" strokeLinecap="round" />;
        })}
      </g>
      <path d={d} fill="none" stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
      {/* the shoulder strap over the far shoulder */}
      <path d={`M -20 ${-T + 4} Q -26 ${-T - 10} -14 ${-T - 14}`} stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />
      {/* a cord belt */}
      <path d={`M -48 ${-T * 0.18} Q 0 ${-T * 0.08} 44 ${-T * 0.22}`} stroke="#d9c49a" strokeWidth={6} fill="none" strokeLinecap="round" />
      <path d={`M -48 ${-T * 0.18} Q 0 ${-T * 0.08} 44 ${-T * 0.22}`} stroke={INK} strokeWidth={1.8} fill="none" strokeDasharray="5 5" />
    </g>
  );
};

/** A white mitten hand: palm, thumb and, when open, finger lines. */
const Hand: React.FC<{ at: P; ang: number; fist?: boolean }> = ({ at, ang, fist }) => (
  <g transform={`translate(${at[0]} ${at[1]}) rotate(${-ang})`}>
    <path d="M -15 2 Q -18 26 0 30 Q 18 28 16 4 Q 10 -6 0 -6 Q -12 -6 -15 2 Z" fill="#ffffff" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M 14 6 Q 26 6 24 16 Q 20 22 13 18" fill="#ffffff" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    {fist ? <path d="M -9 18 q 4 4 8 0 M 0 18 q 4 4 8 0" stroke={INK} strokeWidth={2.5} fill="none" strokeLinecap="round" />
      : <path d="M -6 20 L -6 28 M 2 21 L 2 30" stroke={INK} strokeWidth={2.5} strokeLinecap="round" />}
  </g>
);

const Foot: React.FC<{ at: P; flip?: boolean }> = ({ at, flip }) => (
  <g transform={`translate(${at[0]} ${at[1]}) scale(${flip ? -1 : 1} 1)`}>
    <path d="M -10 -6 Q -14 8 2 8 L 24 8 Q 32 6 28 -2 Q 22 -10 6 -9 Z" fill="#ffffff" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
  </g>
);

/** The hunter: facing right, a wide stance, spear raised, eyes on the fish, tongue out in focus. */
const Hunter: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => {
  const R = 78; // head radius
  const T = 150; // torso
  const LEG: [number, number] = [96, 92];
  const ARM: [number, number] = [82, 76];
  const lean = 10;
  const hipF: P = [-4, 0];
  const hipN: P = [4, 0];
  const kF = step(hipF, -34, LEG[0]);
  const fF = step(kF, -34 + 22, LEG[1]);
  const kN = step(hipN, 44, LEG[0]);
  const fN = step(kN, 44 - 46, LEG[1]);
  const reach = Math.max(fF[1], fN[1]) + 8;
  // arms in the torso frame (rotated by lean); shoulder near the top of the stick torso
  const sh: P = [0, -T + 18];
  // a two-handed jab: the near hand low in front, the far hand further up the shaft
  const eN = step(sh, 34, ARM[0]);
  const hN = step(eN, 34 + 56, ARM[1]);
  const spearAng = 80; // the tip points at the fish, just above the water
  const limb = { stroke: INK, strokeWidth: 8, fill: "none", strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  // the spear, through the near hand, pointing down towards the water
  const tip = step(hN, spearAng, 280);
  const butt = step(hN, spearAng + 180, 230);
  const hF = step(hN, spearAng + 180, 120); // the far hand grips higher up the shaft
  const eF: P = [(sh[0] + hF[0]) / 2 - 34, (sh[1] + hF[1]) / 2 + 26];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={20} cy={4} rx={150} ry={22} fill="url(#shadow)" />
      <g transform={`translate(0 ${-reach})`}>
        {/* far arm, behind the body */}
        <g transform={`rotate(${lean})`}>
          <path d={`M ${sh[0]} ${sh[1]} Q ${eF[0]} ${eF[1]} ${hF[0]} ${hF[1]}`} {...limb} />
        </g>
        {/* legs */}
        <path d={`M ${hipF[0]} ${hipF[1]} L ${kF[0]} ${kF[1]} L ${fF[0]} ${fF[1]}`} {...limb} />
        <path d={`M ${hipN[0]} ${hipN[1]} L ${kN[0]} ${kN[1]} L ${fN[0]} ${fN[1]}`} {...limb} />
        <Foot at={fF} />
        <Foot at={fN} />
        <g transform={`rotate(${lean})`}>
          {/* stick torso and neck, then the fur wrap over them */}
          <path d={`M 0 0 L 0 ${-T - 14}`} {...limb} />
          <FurWrap T={T} />
          {/* the spear: shaft, binding, stone tip */}
          <path d={`M ${butt[0]} ${butt[1]} L ${tip[0]} ${tip[1]}`} stroke={INK} strokeWidth={13} strokeLinecap="round" />
          <path d={`M ${butt[0]} ${butt[1]} L ${tip[0]} ${tip[1]}`} stroke="#a77846" strokeWidth={6} strokeLinecap="round" />
          <g transform={`translate(${tip[0]} ${tip[1]}) rotate(${-spearAng})`}>
            <path d="M -9 -4 L 0 34 L 9 -4 Q 0 -10 -9 -4 Z" fill="#8b949c" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
            <path d="M -2 0 L 0 22" stroke="#c3cad0" strokeWidth={3} strokeLinecap="round" />
            <path d="M -10 -10 L 10 -6 M -10 -16 L 10 -12" stroke="#d9c49a" strokeWidth={4} strokeLinecap="round" />
          </g>
          {/* head */}
          <g transform={`translate(4 ${-T - 14 - R + 6}) rotate(12)`}>
            <circle cx={0} cy={0} r={R} fill="#ffffff" stroke={INK} strokeWidth={6} />
            <Hair R={R} />
            <circle cx={0} cy={0} r={R} fill="none" stroke={INK} strokeWidth={6} />
            {/* face: focused, eyes narrowed on the fish, tongue out at the corner */}
            <g transform="translate(16 6)">
              {[-1, 1].map((sd) => (
                <g key={sd}>
                  <ellipse cx={sd * 19} cy={-4} rx={8} ry={11} fill={INK} />
                  <circle cx={sd * 19 + 3} cy={-8} r={2.6} fill="#ffffff" />
                  <path d={`M ${sd * 19 - 11} -13 L ${sd * 19 + 11} -11`} stroke="#ffffff" strokeWidth={9} />
                  <path d={`M ${sd * 19 - 11} -13 L ${sd * 19 + 11} -11`} stroke={INK} strokeWidth={3} strokeLinecap="round" />
                </g>
              ))}
              <path d="M -30 -28 Q -20 -34 -8 -26 M 10 -26 Q 22 -34 32 -26" stroke={INK} strokeWidth={4.5} fill="none" strokeLinecap="round" />
              <path d="M -14 26 Q 2 32 20 22" stroke={INK} strokeWidth={4.5} fill="none" strokeLinecap="round" />
              <path d="M 12 26 Q 16 40 26 36 Q 30 30 22 24" fill="#e57b6f" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
            </g>
          </g>
          <Hand at={hF} ang={150} fist />
          {/* near arm over everything, gripping the spear */}
          <path d={`M ${sh[0]} ${sh[1]} Q ${eN[0]} ${eN[1]} ${hN[0]} ${hN[1]}`} {...limb} />
          <Hand at={hN} ang={150} fist />
        </g>
      </g>
    </g>
  );
};

/** The fish, mid-leap, with a splash. */
const Fish: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    {/* splash ring and drops */}
    <ellipse cx={20} cy={110} rx={70} ry={14} fill="none" stroke="#e9f6fc" strokeWidth={5} />
    <ellipse cx={20} cy={110} rx={40} ry={8} fill="none" stroke="#ffffff" strokeWidth={4} />
    {[[-30, 70, 7], [-8, 52, 6], [44, 58, 7], [66, 80, 5], [10, 40, 5]].map(([dx, dy, r], i) => (
      <path key={i} d={`M ${dx} ${dy - r * 1.6} Q ${dx + r} ${dy} ${dx} ${dy + r} Q ${dx - r} ${dy} ${dx} ${dy - r * 1.6} Z`} fill="#dff2fb" stroke="#4d8fb8" strokeWidth={2.2} />
    ))}
    <g transform="rotate(-28)">
      <path d="M -70 0 Q -30 -34 34 -18 Q 58 -10 66 0 Q 58 10 34 18 Q -30 34 -70 0 Z" fill="url(#fish)" stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
      <path d="M -66 0 L -104 -30 Q -96 0 -104 30 Z" fill="#8fadbd" stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
      <path d="M -10 -24 Q 4 -44 22 -22" fill="#8fadbd" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      <path d="M 30 -14 Q 22 0 30 14" stroke={INK} strokeWidth={3} fill="none" />
      {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${-40 + i * 12} -6 q 5 6 0 12`} stroke="#9db6c2" strokeWidth={2.4} fill="none" />)}
      <circle cx={44} cy={-5} r={6} fill="#ffffff" stroke={INK} strokeWidth={2.5} />
      <circle cx={46} cy={-5} r={3} fill={INK} />
      <path d="M 62 4 q -6 4 -10 0" stroke={INK} strokeWidth={2.5} fill="none" strokeLinecap="round" />
    </g>
  </g>
);

export const Stage1Sample: React.FC = () => (
  <AbsoluteFill style={{ background: "#bfe1f4" }}>
    <svg width={1920} height={1080} viewBox="0 0 1920 1080">
      <Defs />
      <g filter="url(#ink)">
        <Background />
        <Fish x={1470} y={800} />
        <Hunter x={780} y={1010} s={1.28} />
        {/* foreground framing: grass clumps in the corners */}
        <Clump x={60} y={1090} s={1.6} seed={3} near />
        <Clump x={170} y={1100} s={1.2} seed={40} near />
        <Clump x={1080} y={1095} s={1.1} seed={80} near />
        <Clump x={980} y={1100} s={0.9} seed={120} near />
      </g>
    </svg>
  </AbsoluteFill>
);
