import React from "react";
import { INK } from "../stick/Stickman";
import { NAVY } from "./brand";

/** A typical British 1930s semi, front view, for a 1080 x 1920 frame.
 *  The gutter geometry is exported so later scenes (leaves, moss, rain, overflow) sit on it. */
export const GUTTER = { x0: 78, x1: 1002, top: 786, h: 30 };
export const DOWNPIPE = { x: 962, w: 26, y0: 816, y1: 1470 };
export const JOINT_X = 610; // a union joint in the gutter run (the one that will leak)

export type Cam = { x: number; y: number; z: number };
export const CAM0: Cam = { x: 0, y: 0, z: 1 };
/** depth 0 = fixed sky, 1 = the house plane, > 1 = foreground */
export const Layer: React.FC<{ cam: Cam; depth: number; children: React.ReactNode }> = ({ cam, depth, children }) => {
  const z = 1 + (cam.z - 1) * depth;
  return <g transform={`translate(540 960) scale(${z}) translate(${-540 - cam.x * depth} ${-960 - cam.y * depth})`}>{children}</g>;
};

const rnd = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

const Defs: React.FC = () => (
  <defs>
    <linearGradient id="h-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#7fb4e0" /><stop offset="0.7" stopColor="#cfe3ef" /><stop offset="1" stopColor="#e9f0ee" />
    </linearGradient>
    <pattern id="h-brick" width="64" height="26" patternUnits="userSpaceOnUse">
      <rect width="64" height="26" fill="#b0553d" />
      <rect x="1" y="1" width="62" height="11" fill="#b85e44" />
      <rect x="-31" y="14" width="62" height="11" fill="#a84f39" />
      <rect x="33" y="14" width="62" height="11" fill="#bb6449" />
      <path d="M 0 12.5 H 64 M 0 25.5 H 64 M 0.5 0 V 12.5 M 32.5 13 V 26" stroke="#d9c7b0" strokeWidth={1.6} />
    </pattern>
    <pattern id="h-tile" width="44" height="26" patternUnits="userSpaceOnUse">
      <rect width="44" height="26" fill="#7a4434" />
      <rect x="1" y="2" width="20" height="22" rx={2} fill="#87503d" />
      <rect x="23" y="2" width="20" height="22" rx={2} fill="#80493a" />
      <path d="M 0 25 H 44" stroke="#4f2a20" strokeWidth={2.4} />
      <path d="M 22 2 V 24" stroke="#5d3326" strokeWidth={1.4} />
    </pattern>
    <linearGradient id="h-glass" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#d6ecf7" /><stop offset="0.5" stopColor="#8fb9d4" /><stop offset="1" stopColor="#5f8fb0" />
    </linearGradient>
    <linearGradient id="h-gutter" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#4a4e54" /><stop offset="0.35" stopColor="#202326" /><stop offset="1" stopColor="#111315" />
    </linearGradient>
    <linearGradient id="h-lawn" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#7fae4e" /><stop offset="1" stopColor="#5f9140" />
    </linearGradient>
  </defs>
);

const Window: React.FC<{ x: number; y: number; w: number; h: number; panes?: number }> = ({ x, y, w, h, panes = 2 }) => (
  <g>
    <rect x={x - 10} y={y + h} width={w + 20} height={14} fill="#e8e4dc" stroke={INK} strokeWidth={3} />
    <rect x={x} y={y} width={w} height={h} fill="#f7f7f4" stroke={INK} strokeWidth={3.5} />
    {Array.from({ length: panes }, (_, i) => {
      const pw = (w - 16 - (panes - 1) * 8) / panes;
      const px = x + 8 + i * (pw + 8);
      return (
        <g key={i}>
          <rect x={px} y={y + 8} width={pw} height={h * 0.3} fill="url(#h-glass)" stroke="#4a5560" strokeWidth={2} />
          <rect x={px} y={y + 16 + h * 0.3} width={pw} height={h * 0.7 - 24} fill="url(#h-glass)" stroke="#4a5560" strokeWidth={2} />
          <path d={`M ${px + 8} ${y + 26 + h * 0.3} l ${pw * 0.35} ${-10}`} stroke="#ffffff" strokeWidth={4} opacity={0.6} strokeLinecap="round" />
        </g>
      );
    })}
  </g>
);

/** Moss, leaves and twigs packed into the gutter run (frame 1 shows it from the street). */
export const GutterDebris: React.FC<{ x0?: number; x1?: number; amount?: number }> = ({ x0 = GUTTER.x0 + 20, x1 = GUTTER.x1 - 60, amount = 1 }) => (
  <g>
    {Array.from({ length: Math.round(46 * amount) }, (_, i) => {
      const x = x0 + rnd(i + 200) * (x1 - x0);
      const y = GUTTER.top + 2 - rnd(i + 300) * 12;
      const kind = i % 5;
      if (kind < 2) {
        // moss cushions
        const r = 9 + rnd(i + 400) * 10;
        return (
          <g key={i}>
            <ellipse cx={x} cy={y} rx={r * 1.4} ry={r * 0.8} fill={rnd(i) > 0.5 ? "#5f7f2c" : "#748f35"} stroke="#3c5219" strokeWidth={2} />
            <path d={`M ${x - r} ${y - 2} q 4 -6 8 0 q 4 -6 8 0`} stroke="#9cb64f" strokeWidth={2.4} fill="none" strokeLinecap="round" />
          </g>
        );
      }
      if (kind < 4) {
        // leaves, some hanging over the lip
        const a = -40 + rnd(i + 500) * 120;
        const c = ["#b5752f", "#8f5a24", "#c99a3b", "#a0612a"][i % 4];
        return (
          <g key={i} transform={`translate(${x} ${y + (kind === 3 ? 10 : 0)}) rotate(${a})`}>
            <path d="M 0 0 Q 9 -9 22 0 Q 9 9 0 0 Z" fill={c} stroke="#5b3a18" strokeWidth={1.8} />
            <path d="M 2 0 L 18 0" stroke="#5b3a18" strokeWidth={1.2} />
          </g>
        );
      }
      return <path key={i} d={`M ${x} ${y} l ${10 + rnd(i) * 14} ${-8 - rnd(i + 1) * 10}`} stroke="#6b4a2a" strokeWidth={3} strokeLinecap="round" />;
    })}
    {/* a small plant growing from the gutter: a tell-tale sign */}
    <g transform={`translate(${x0 + (x1 - x0) * 0.36} ${GUTTER.top - 6})`}>
      <path d="M 0 0 Q -4 -26 -14 -40 M 0 0 Q 6 -30 18 -44 M 0 0 Q 2 -18 0 -30" stroke="#4f7a2a" strokeWidth={3} fill="none" strokeLinecap="round" />
      {[[-14, -40], [18, -44], [0, -30], [-8, -24], [10, -26]].map(([lx, ly], k) => (
        <ellipse key={k} cx={lx} cy={ly} rx={9} ry={5} fill="#6f9e3a" stroke="#3c5219" strokeWidth={1.6} transform={`rotate(${k * 37} ${lx} ${ly})`} />
      ))}
    </g>
  </g>
);

export const HouseScene: React.FC<{ f: number; cam?: Cam; overlay?: React.ReactNode; front?: React.ReactNode; rainK?: number; blocked?: boolean; debrisX0?: number }> = ({ f, cam = CAM0, overlay, front, rainK = 0, blocked = false, debrisX0 }) => {
  const sky = rainK > 0 ? `rgba(70,80,92,${0.55 * rainK})` : "transparent";
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <Defs />
      <Layer cam={cam} depth={0}>
        <rect x={-400} y={-400} width={1880} height={1700} fill="url(#h-sky)" />
        {[[180, 230, 1.0], [760, 160, 0.8], [520, 320, 0.6]].map(([x, y, s], i) => (
          <g key={i} transform={`translate(${x + f * (0.15 + i * 0.05)} ${y}) scale(${s})`}>
            <path d="M -130 24 Q -142 -16 -96 -22 Q -86 -70 -30 -62 Q 2 -100 54 -68 Q 112 -76 112 -26 Q 146 -14 128 24 Z" fill="#ffffff" stroke="#b9cfdd" strokeWidth={4} />
          </g>
        ))}
        <rect x={-400} y={-400} width={1880} height={1700} fill={sky} />
      </Layer>
      <Layer cam={cam} depth={0.35}>
        {/* the street behind: rooftops and trees, soft and cool */}
        {Array.from({ length: 9 }, (_, i) => (
          <circle key={i} cx={-120 + i * 170} cy={760 + 30 * rnd(i)} r={110 + 30 * rnd(i + 5)} fill="#9fbf9a" />
        ))}
        <rect x={-200} y={760} width={1480} height={760} fill="#a9c4a2" />
      </Layer>
      <Layer cam={cam} depth={0.85}>
        {/* the neighbouring semis, left and right, a little darker and further back */}
        <path d="M -300 470 L 40 470 L 150 800 L -300 800 Z" fill="url(#h-tile)" stroke={INK} strokeWidth={3} />
        <rect x={-300} y={800} width={440} height={700} fill="url(#h-brick)" stroke={INK} strokeWidth={3} />
        <path d="M 1040 470 L 1380 470 L 1380 800 L 930 800 Z" fill="url(#h-tile)" stroke={INK} strokeWidth={3} />
        <rect x={940} y={800} width={440} height={700} fill="url(#h-brick)" stroke={INK} strokeWidth={3} />
        <rect x={-300} y={470} width={1680} height={1030} fill="#1b2430" opacity={0.18} />
        <rect x={-40} y={880} width={120} height={160} fill="url(#h-glass)" stroke={INK} strokeWidth={3} />
        <rect x={1000} y={880} width={120} height={160} fill="url(#h-glass)" stroke={INK} strokeWidth={3} />
      </Layer>
      <Layer cam={cam} depth={1}>
        {/* roof */}
        <path d="M 230 430 L 850 430 L 1000 786 L 80 786 Z" fill="url(#h-tile)" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        <path d="M 230 430 L 850 430" stroke="#5a2f23" strokeWidth={14} strokeLinecap="round" />
        <path d="M 230 430 L 80 786 M 850 430 L 1000 786" stroke="#5a2f23" strokeWidth={10} />
        {/* chimney */}
        <rect x={680} y={300} width={96} height={170} fill="url(#h-brick)" stroke={INK} strokeWidth={3.5} />
        <rect x={668} y={292} width={120} height={20} fill="#9c4a35" stroke={INK} strokeWidth={3} />
        {[700, 740].map((x) => <rect key={x} x={x} y={262} width={24} height={34} rx={3} fill="#c0703f" stroke={INK} strokeWidth={3} />)}
        {/* walls */}
        <rect x={128} y={800} width={824} height={670} fill="url(#h-brick)" stroke={INK} strokeWidth={4} />
        {/* soft light from the upper left; shadow under the eaves */}
        <defs>
          <linearGradient id="h-wallLight" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#fff4dc" stopOpacity="0.16" /><stop offset="0.6" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#1b1410" stopOpacity="0.18" />
          </linearGradient>
          <linearGradient id="h-eavesShadow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1b1410" stopOpacity="0.38" /><stop offset="1" stopColor="#1b1410" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="h-roofLight" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fff2d8" stopOpacity="0.18" /><stop offset="1" stopColor="#1b1410" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        <rect x={128} y={800} width={824} height={670} fill="url(#h-wallLight)" />
        <rect x={128} y={800} width={824} height={60} fill="url(#h-eavesShadow)" />
        <path d="M 230 430 L 850 430 L 1000 786 L 80 786 Z" fill="url(#h-roofLight)" />
        {/* a few lichen spots and a weathered tile or two */}
        {[[300, 620], [520, 700], [760, 560], [880, 700], [420, 520]].map(([lx, ly], i) => <ellipse key={i} cx={lx} cy={ly} rx={12} ry={6} fill="#9aa36a" opacity={0.7} />)}
        {/* first floor windows */}
        <Window x={196} y={872} w={250} h={186} panes={3} />
        <Window x={612} y={872} w={210} h={186} panes={2} />
        {/* ground floor: bay window with its own little tiled roof, and the front door with a canopy */}
        <path d="M 150 1150 L 500 1150 L 530 1180 L 120 1180 Z" fill="url(#h-tile)" stroke={INK} strokeWidth={3.5} />
        <Window x={160} y={1186} w={330} h={214} panes={3} />
        <rect x={140} y={1400} width={370} height={70} fill="url(#h-brick)" stroke={INK} strokeWidth={3} />
        <path d="M 610 1150 L 820 1150 L 840 1176 L 590 1176 Z" fill="#e8e4dc" stroke={INK} strokeWidth={3.5} />
        <rect x={638} y={1186} width={154} height={284} fill="#f2efe8" stroke={INK} strokeWidth={3.5} />
        <rect x={652} y={1198} width={126} height={272} fill={NAVY} stroke={INK} strokeWidth={3} />
        <path d="M 664 1250 a 51 40 0 0 1 102 0 Z" fill="url(#h-glass)" stroke="#4a5560" strokeWidth={2} />
        <rect x={672} y={1290} width={86} height={70} rx={4} fill="none" stroke="#24344a" strokeWidth={3} />
        <rect x={672} y={1380} width={86} height={70} rx={4} fill="none" stroke="#24344a" strokeWidth={3} />
        <circle cx={762} cy={1340} r={6} fill="#d8b54a" stroke={INK} strokeWidth={2} />
        <rect x={694} y={1316} width={42} height={8} rx={3} fill="#d8b54a" />
        {/* fascia, gutter (half-round, black) and downpipe */}
        <rect x={84} y={772} width={912} height={20} fill="#f4f2ee" stroke={INK} strokeWidth={3} />
        <rect x={GUTTER.x0} y={GUTTER.top} width={GUTTER.x1 - GUTTER.x0} height={GUTTER.h} rx={GUTTER.h / 2} fill="url(#h-gutter)" stroke={INK} strokeWidth={3} />
        <path d={`M ${GUTTER.x0 + 10} ${GUTTER.top + 7} H ${GUTTER.x1 - 10}`} stroke="#7d848b" strokeWidth={3} strokeLinecap="round" />
        {[250, 430, JOINT_X, 790].map((x) => <rect key={x} x={x - 6} y={GUTTER.top - 2} width={x === JOINT_X ? 24 : 12} height={GUTTER.h + 4} rx={3} fill="#2a2d31" stroke={INK} strokeWidth={2} />)}
        <path d={`M ${DOWNPIPE.x + DOWNPIPE.w / 2} ${GUTTER.top + GUTTER.h} q 0 26 -14 40 q -12 14 -12 38 V ${DOWNPIPE.y1}`} stroke={INK} strokeWidth={DOWNPIPE.w + 6} fill="none" />
        <path d={`M ${DOWNPIPE.x + DOWNPIPE.w / 2} ${GUTTER.top + GUTTER.h} q 0 26 -14 40 q -12 14 -12 38 V ${DOWNPIPE.y1}`} stroke="#25282c" strokeWidth={DOWNPIPE.w} fill="none" />
        {[980, 1150, 1320].map((y) => <rect key={y} x={DOWNPIPE.x - 20} y={y} width={DOWNPIPE.w + 12} height={10} fill="#2a2d31" stroke={INK} strokeWidth={2} />)}
        {blocked && <GutterDebris x0={debrisX0 ?? GUTTER.x0 + 20} />}
        {overlay}
        {/* front garden, path, low wall, pavement */}
        <rect x={-300} y={1470} width={1680} height={600} fill="url(#h-lawn)" />
        <path d="M 640 1470 L 792 1470 L 860 1760 L 580 1760 Z" fill="#c9c2b4" stroke="#8d8779" strokeWidth={3} />
        {[1520, 1580, 1650, 1720].map((y, i) => <path key={y} d={`M ${640 - i * 18} ${y} H ${792 + i * 18}`} stroke="#a9a293" strokeWidth={3} />)}
        {Array.from({ length: 40 }, (_, i) => {
          const x = rnd(i + 3) * 1080, y = 1490 + rnd(i + 9) * 240;
          if (x > 560 && x < 880) return null;
          return <path key={i} d={`M ${x} ${y} q 2 -10 -2 -18 M ${x + 6} ${y} q 1 -8 5 -14`} stroke="#4f7d33" strokeWidth={3} fill="none" strokeLinecap="round" />;
        })}
        {/* a planted border under the bay window: rounded shrubs and flowers */}
        <path d="M 120 1470 L 520 1470 L 520 1530 L 120 1530 Z" fill="#6b4b33" />
        {[[150, 1480, 46], [240, 1470, 56], [340, 1478, 48], [430, 1472, 54], [500, 1484, 40]].map(([x, y, r], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r={r} fill={i % 2 ? "#4f8a3c" : "#5f9a46"} stroke={INK} strokeWidth={3} />
            <circle cx={x + r * 0.25} cy={y + r * 0.25} r={r * 0.6} fill="#3f7330" opacity={0.6} />
            <path d={`M ${x - r * 0.5} ${y - r * 0.4} q ${r * 0.2} -8 ${r * 0.4} 0`} stroke="#8cc062" strokeWidth={4} fill="none" strokeLinecap="round" />
          </g>
        ))}
        {[[180, 1450, "#f2d14e"], [260, 1430, "#d9534f"], [300, 1462, "#ffffff"], [400, 1440, "#e8a33c"], [470, 1452, "#d9534f"]].map(([x, y, c], i) => (
          <g key={`fl${i}`}>{[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={Number(x) + Math.sin(a * Math.PI / 180) * 6} cy={Number(y) + Math.cos(a * Math.PI / 180) * 6} r={5} fill={c as string} stroke="#6b5a40" strokeWidth={1} />)}<circle cx={Number(x)} cy={Number(y)} r={3} fill="#b2532c" /></g>
        ))}
        {/* a clipped hedge along the boundary, a small tree by the bay */}
        <path d="M -40 1760 Q -40 1690 20 1690 L 520 1690 Q 560 1690 560 1760 Z M 880 1760 Q 880 1690 930 1690 L 1140 1690 L 1140 1760 Z" fill="#4c7d35" stroke={INK} strokeWidth={3} />
        {Array.from({ length: 30 }, (_, i) => {
          const hx = i < 18 ? -20 + i * 32 : 900 + (i - 18) * 20;
          return <path key={`hg${i}`} d={`M ${hx} ${1700 + (i % 3) * 14} q 8 -8 16 0`} stroke="#6da34a" strokeWidth={4} fill="none" strokeLinecap="round" />;
        })}
        <rect x={-300} y={1760} width={1680} height={48} fill="#b3624a" stroke={INK} strokeWidth={3} />
        <path d="M -300 1773 H 1380" stroke="#d9c7b0" strokeWidth={2} />
        <rect x={560} y={1756} width={320} height={56} fill="#c9c2b4" />
        <rect x={-300} y={1808} width={1680} height={140} fill="#a9a6a0" />
        <path d="M -300 1808 H 1380" stroke={INK} strokeWidth={3} />
        {[-100, 160, 420, 680, 940, 1200].map((x) => <path key={x} d={`M ${x} 1808 V 1920`} stroke="#8f8c86" strokeWidth={3} />)}
      </Layer>
      {front}
    </svg>
  );
};
