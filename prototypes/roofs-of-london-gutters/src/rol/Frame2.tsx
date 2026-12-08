import React from "react";
import { AbsoluteFill } from "remotion";
import { BLUE, FONT, WHITE } from "./brand";

/** Frame 2: a close-up of the same black half-round gutter, seen from a ladder's height, packed
 *  with moss, leaves, twigs and silt; the outlet to the downpipe choked; moss creeping off the
 *  tiles above. Same tile, fascia, gutter and brick colours as the house in frame 1. */

const INK = "#262a33";
const rnd = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

// gutter geometry (front view from slightly above)
const BACK = 700; // back edge, under the overhanging tiles
const LIP = 1230; // front lip (we look down into the gutter)
const BOTTOM = 1420; // bottom of the round
const X0 = -60, X1 = 1140;
const OUTLET_X = 840;

const Leaf: React.FC<{ x: number; y: number; a: number; s: number; c: string; i: number }> = ({ x, y, a, s, c, i }) => {
  const lobed = i % 3 === 0;
  const d = lobed
    ? "M 0 0 C 10 -14 18 -10 22 -20 C 26 -10 36 -14 40 -4 C 46 -2 48 4 44 8 C 36 14 26 12 22 18 C 18 12 8 14 0 0 Z"
    : "M 0 0 Q 22 -18 48 0 Q 22 18 0 0 Z";
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
      <path d={d} fill={c} stroke="#3f2a14" strokeWidth={2} strokeLinejoin="round" />
      <path d="M 2 0 L 44 0 M 14 0 l 6 -7 M 14 0 l 6 7 M 26 0 l 6 -7 M 26 0 l 6 7" stroke="#4d3418" strokeWidth={1.4} fill="none" opacity={0.75} />
      <path d="M 6 -2 Q 20 -10 34 -4" stroke="#ffffff" strokeWidth={2} fill="none" opacity={0.18} />
    </g>
  );
};

const Moss: React.FC<{ x: number; y: number; r: number; i: number }> = ({ x, y, r, i }) => (
  <g>
    <ellipse cx={x} cy={y} rx={r * 1.35} ry={r * 0.85} fill={rnd(i) > 0.5 ? "#4f6f22" : "#5f7f2a"} stroke="#2f4512" strokeWidth={2.2} />
    <ellipse cx={x - r * 0.2} cy={y - r * 0.2} rx={r * 1.0} ry={r * 0.55} fill={rnd(i + 3) > 0.5 ? "#7a9a35" : "#8aa83e"} />
    {Array.from({ length: 10 }, (_, k) => {
      const px = x - r + rnd(i * 13 + k) * r * 2;
      const py = y - r * 0.6 + rnd(i * 7 + k) * r * 0.9;
      return <path key={k} d={`M ${px} ${py} l 0 -5 M ${px - 3} ${py - 2} l 3 -3 l 3 3`} stroke="#a9c45a" strokeWidth={1.6} fill="none" strokeLinecap="round" />;
    })}
    {/* a few spore stalks */}
    {rnd(i + 9) > 0.55 && [0, 1, 2].map((k) => {
      const sx = x - r * 0.5 + k * r * 0.5;
      return (
        <g key={`s${k}`}>
          <path d={`M ${sx} ${y - r * 0.5} q 3 -14 ${-2 + k * 2} -22`} stroke="#9b6a2e" strokeWidth={1.6} fill="none" />
          <ellipse cx={sx - 2 + k * 2} cy={y - r * 0.5 - 23} rx={2.2} ry={3.2} fill="#7a4e1f" />
        </g>
      );
    })}
  </g>
);

export const Frame2: React.FC = () => {
  const leafCols = ["#b5752f", "#8f5a24", "#c99a3b", "#a0612a", "#6e4a22", "#c7843a", "#7f6a2c"];
  return (
    <AbsoluteFill style={{ background: "#9cc3e0" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <linearGradient id="f2-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#7fb4e0" /><stop offset="1" stopColor="#d3e6f1" />
          </linearGradient>
          <linearGradient id="f2-gut" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#4c5157" /><stop offset="0.18" stopColor="#2a2e33" /><stop offset="0.7" stopColor="#15181b" /><stop offset="1" stopColor="#0d0f11" />
          </linearGradient>
          <linearGradient id="f2-in" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#0f1113" /><stop offset="1" stopColor="#25292d" />
          </linearGradient>
          <linearGradient id="f2-shade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1b1410" stopOpacity="0.45" /><stop offset="1" stopColor="#1b1410" stopOpacity="0" />
          </linearGradient>
          <pattern id="f2-brick" width="150" height="62" patternUnits="userSpaceOnUse">
            <rect width="150" height="62" fill="#ad553c" />
            <rect x="2" y="2" width="146" height="27" rx={3} fill="#b85e44" />
            <rect x="-73" y="33" width="146" height="27" rx={3} fill="#a54f38" />
            <rect x="77" y="33" width="146" height="27" rx={3} fill="#bd664a" />
            <path d="M 0 31 H 150 M 0 61.5 H 150 M 1 0 V 31 M 76 31 V 62" stroke="#d9c7b0" strokeWidth={4} />
          </pattern>
          <radialGradient id="f2-vig" cx="0.5" cy="0.5" r="0.75">
            <stop offset="0.6" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.35" />
          </radialGradient>
          <filter id="f2-soft"><feGaussianBlur stdDeviation="2.2" /></filter>
        </defs>

        {/* sky behind the roof edge, top corner */}
        <rect width={1080} height={400} fill="url(#f2-sky)" />
        {/* gutter interior (seen from above), silt and standing water */}
        <path d={`M ${X0} ${BACK} L ${X1} ${BACK} L ${X1} ${LIP} L ${X0} ${LIP} Z`} fill="url(#f2-in)" />
        <path d={`M ${X0} ${BACK + 60} L ${X1} ${BACK + 60} L ${X1} ${LIP} L ${X0} ${LIP} Z`} fill="#3a2c1e" />
        <path d="M 930 820 Q 990 780 1060 810 Q 1110 830 1110 900 L 1110 1180 Q 1060 1200 1000 1180 Q 940 1150 950 1060 Q 900 980 930 900 Q 900 860 930 820 Z" fill="#4d5a3c" />
        <path d="M 945 840 Q 1000 810 1060 830 Q 1095 850 1095 900 L 1095 1160 Q 1050 1176 1004 1162 Q 958 1136 966 1062 Q 922 984 948 904 Q 924 868 945 840 Z" fill="#62705a" opacity={0.85} />
        {[[1000, 880, 30], [1030, 990, 70], [990, 1100, 110]].map(([lx, ly, la], k) => (
          <g key={`fw${k}`} transform={`translate(${lx} ${ly}) rotate(${la}) scale(1.4)`} opacity={0.85}>
            <path d="M 0 0 Q 22 -18 48 0 Q 22 18 0 0 Z" fill="#8f5a24" stroke="#3f2a14" strokeWidth={2} />
          </g>
        ))}
        <path d="M 975 940 q 30 -6 60 0 M 990 1050 q 30 -6 60 0 M 1010 1140 q 30 -6 60 0" stroke="#b9c9b0" strokeWidth={3} opacity={0.7} fill="none" />

        {/* the packed debris: silt, moss cushions, leaves, twigs, seeds, a seedling */}
        {Array.from({ length: 150 }, (_, i) => {
          const x = X0 + 10 + rnd(i + 40) * (950 - X0);
          const y = BACK + 60 + rnd(i + 60) * (LIP - BACK - 80);
          return <Leaf key={`l${i}`} x={x} y={y} a={-90 + rnd(i + 80) * 180} s={1.5 + rnd(i + 90) * 1.1} c={leafCols[i % leafCols.length]} i={i} />;
        })}
        {Array.from({ length: 30 }, (_, i) => {
          const x = X0 + 30 + rnd(i + 140) * (920 - X0);
          const y = BACK + 90 + rnd(i + 160) * (LIP - BACK - 120);
          return <Moss key={`m${i}`} x={x} y={y} r={30 + rnd(i + 170) * 26} i={i + 50} />;
        })}
        {Array.from({ length: 14 }, (_, i) => {
          const x = X0 + 40 + rnd(i + 210) * 900;
          const y = BACK + 80 + rnd(i + 220) * (LIP - BACK - 120);
          const a = -30 + rnd(i + 230) * 60;
          return (
            <g key={`t${i}`} transform={`translate(${x} ${y}) rotate(${a})`}>
              <path d="M 0 0 L 150 -10 M 60 -4 l 28 -26 M 106 -7 l 22 20" stroke="#5a3d22" strokeWidth={8} strokeLinecap="round" fill="none" />
            </g>
          );
        })}
        {/* sycamore seeds */}
        {[[200, 1000], [520, 900], [760, 1120], [120, 1150]].map(([x, y], i) => (
          <g key={`sd${i}`} transform={`translate(${x} ${y}) rotate(${i * 50 - 30}) scale(1.8)`}>
            <path d="M 0 0 Q 20 -10 42 -4 Q 30 6 0 0 Z" fill="#c2a46a" stroke="#6b5530" strokeWidth={1.8} />
            <circle cx={0} cy={0} r={6} fill="#8a6a3a" stroke="#5a4320" strokeWidth={1.6} />
          </g>
        ))}
        {/* a seedling growing out of the silt: the tell-tale sign */}
        <g transform="translate(410 980) scale(1.7)">
          <path d="M 0 0 Q -6 -50 -24 -80 M 0 0 Q 10 -56 34 -86 M 0 0 Q 2 -34 2 -60" stroke="#4f7a2a" strokeWidth={5} fill="none" strokeLinecap="round" />
          {[[-24, -80, -20], [34, -86, 30], [2, -60, 0], [-12, -48, -40], [16, -50, 40]].map(([lx, ly, la], k) => (
            <ellipse key={k} cx={lx} cy={ly} rx={16} ry={8} fill="#6f9e3a" stroke="#3c5219" strokeWidth={2} transform={`rotate(${la} ${lx} ${ly})`} />
          ))}
        </g>
        {/* the bottom courses of the same clay tiles, large in the close-up, slightly soft at the top */}
        <g filter="url(#f2-soft)">
          {Array.from({ length: 5 }, (_, row) => {
            const y = -140 + row * 150;
            const off = row % 2 ? 0 : 92;
            return Array.from({ length: 7 }, (_, c) => (
              <g key={`${row}-${c}`}>
                <rect x={-120 + off + c * 184} y={y} width={180} height={170} rx={8} fill={["#80493a", "#87503d", "#7a4434", "#8d5642"][(row + c) % 4]} stroke="#4f2a20" strokeWidth={4} />
              </g>
            ));
          })}
        </g>
        {Array.from({ length: 4 }, (_, row) => {
          const y = 150 + row * 140;
          const off = row % 2 ? 0 : 92;
          return Array.from({ length: 7 }, (_, c) => {
            const x = -120 + off + c * 184;
            const tone = ["#80493a", "#87503d", "#7a4434", "#8d5642"][(row + c * 3) % 4];
            return (
              <g key={`n${row}-${c}`}>
                <rect x={x} y={y} width={180} height={190} rx={8} fill={tone} stroke="#4f2a20" strokeWidth={4} />
                <rect x={x + 6} y={y + 150} width={168} height={36} rx={6} fill="#5d3326" opacity={0.55} />
                <path d={`M ${x + 20} ${y + 30} q 30 -8 60 0`} stroke="#a7654f" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.6} />
                {/* lichen and moss on the tiles, thicker near the gutter */}
                {rnd(row * 9 + c) > 0.45 && <ellipse cx={x + 40 + rnd(c + row) * 100} cy={y + 60 + rnd(c * 2 + row) * 80} rx={14 + row * 4} ry={8 + row * 2} fill="#a6ad72" opacity={0.75} />}
                {row >= 2 && rnd(row * 5 + c * 7) > 0.35 && <Moss x={x + 30 + rnd(c * 11 + row) * 120} y={y + 168} r={14 + row * 3} i={row * 10 + c} />}
              </g>
            );
          });
        })}
        {/* the eaves course overhangs into the gutter: its shadow on the debris */}
        <rect x={-20} y={BACK + 20} width={1120} height={60} fill="url(#f2-shade)" />
        {/* leaves hanging over the front lip */}
        {Array.from({ length: 9 }, (_, i) => (
          <Leaf key={`h${i}`} x={30 + i * 100 + rnd(i) * 30} y={LIP - 6} a={40 + rnd(i + 5) * 60} s={1.8} c={leafCols[(i + 2) % leafCols.length]} i={i + 3} />
        ))}

        {/* the gutter's outer face: black half-round, with its rolled lip and a union joint */}
        <path d={`M ${X0} ${LIP} L ${X1} ${LIP} L ${X1} ${BOTTOM - 70} Q ${X1} ${BOTTOM} ${X1 - 60} ${BOTTOM} L ${X0 + 60} ${BOTTOM} Q ${X0} ${BOTTOM} ${X0} ${BOTTOM - 70} Z`}
          fill="url(#f2-gut)" stroke={INK} strokeWidth={4} />
        <rect x={X0} y={LIP - 8} width={X1 - X0} height={20} rx={10} fill="#3d4248" stroke={INK} strokeWidth={3.5} />
        <path d={`M ${X0 + 10} ${LIP + 34} H ${X1 - 10}`} stroke="#6a7178" strokeWidth={6} strokeLinecap="round" opacity={0.7} />
        <rect x={300} y={LIP - 12} width={64} height={BOTTOM - LIP + 4} rx={10} fill="#22262a" stroke={INK} strokeWidth={3.5} />
        <path d="M 312 1250 V 1400 M 352 1250 V 1400" stroke="#4a5056" strokeWidth={3} />
        {/* the outlet union on the gutter's face */}
        <rect x={OUTLET_X - 52} y={LIP - 12} width={104} height={BOTTOM - LIP + 10} rx={12} fill="#22262a" stroke={INK} strokeWidth={3.5} />
        <path d={`M ${OUTLET_X - 34} ${BOTTOM} L ${OUTLET_X - 34} 1620 L ${OUTLET_X + 34} 1620 L ${OUTLET_X + 34} ${BOTTOM} Z`} fill="#1b1e21" stroke={INK} strokeWidth={4} />
        <path d={`M ${OUTLET_X - 20} ${BOTTOM + 10} V 1610`} stroke="#41474d" strokeWidth={5} />

        {/* brick wall below, in shadow under the eaves */}
        <rect x={0} y={BOTTOM + 4} width={OUTLET_X - 34} height={1920 - BOTTOM} fill="url(#f2-brick)" />
        <rect x={OUTLET_X + 34} y={BOTTOM + 4} width={1080 - OUTLET_X} height={1920 - BOTTOM} fill="url(#f2-brick)" />
        <rect x={0} y={BOTTOM + 4} width={1080} height={160} fill="url(#f2-shade)" />
        <path d={`M ${OUTLET_X - 34} 1620 L ${OUTLET_X - 34} 1920 L ${OUTLET_X + 34} 1920 L ${OUTLET_X + 34} 1620 Z`} fill="#1b1e21" stroke={INK} strokeWidth={4} />
        <rect x={OUTLET_X - 46} y={1740} width={92} height={22} fill="#2a2d31" stroke={INK} strokeWidth={3} />
        {/* a green algae stain where water has already been spilling down the brick */}
        <path d="M 520 1430 Q 500 1560 540 1700 Q 560 1800 520 1920 L 640 1920 Q 600 1800 620 1680 Q 640 1560 600 1430 Z" fill="#3f5a2a" opacity={0.28} />
        <rect width={1080} height={1920} fill="url(#f2-vig)" />
      </svg>
      <div style={{ position: "absolute", left: 60, right: 60, top: 150, display: "flex", justifyContent: "center" }}>
        <div style={{ background: "rgba(11,21,33,0.82)", color: WHITE, fontFamily: FONT, fontWeight: 800, fontSize: 50,
          lineHeight: 1.18, padding: "18px 30px", borderRadius: 18, textAlign: "center", borderBottom: `6px solid ${BLUE}` }}>
          Moss, leaves and debris build up over time.
        </div>
      </div>
    </AbsoluteFill>
  );
};
