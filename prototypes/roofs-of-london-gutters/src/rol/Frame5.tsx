import React from "react";
import { useVideo, easeOut } from "./VideoCtx";
import { AbsoluteFill } from "remotion";
import { BLUE, FONT, WHITE } from "./brand";

/** Frame 5: inside the front bedroom, on the same front wall. Through the window the gutter is
 *  overflowing in the rain; on the plaster, damp has come through near the ceiling in the corner
 *  (tide-marked staining, peeling paint, mould spotting).
 *  The caption says persistent water CAN contribute to damp: not every blocked gutter does. */

const INK = "#262a33";
const rnd = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
const CEIL = 250, FLOOR = 1520;
const WX0 = 380, WX1 = 820, WY0 = 520, WY1 = 1060; // window opening

/** a smooth closed blob through n points (Catmull-Rom), radius varied by seed */
const blobPath = (cx: number, cy: number, rx: number, ry: number, seed: number, k: number) => {
  const n = 16;
  const pts = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    const r = 1 - k * 0.2 + (rnd(seed + i * 3 + k * 50) - 0.5) * 0.34;
    return [cx + Math.cos(a) * rx * r, cy + Math.sin(a) * ry * r];
  });
  let d = `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C ${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d + " Z";
};

/** a damp stain: soft-edged, with brown tide-marks where it has wetted and dried repeatedly */
const Damp: React.FC<{ cx: number; cy: number; rx: number; ry: number; seed: number }> = ({ cx, cy, rx, ry, seed }) => (
  <g>
    <path d={blobPath(cx, cy, rx * 1.08, ry * 1.08, seed, 0)} fill="#c8ad74" opacity={0.35} filter="url(#f5-soft)" />
    {[0, 1, 2, 3].map((k) => (
      <path key={k} d={blobPath(cx, cy, rx, ry, seed, k)} fill="#b39456" opacity={0.16} />
    ))}
    {[0, 1, 2].map((k) => (
      <path key={`t${k}`} d={blobPath(cx, cy, rx, ry, seed, k)} fill="none" stroke="#8a6630" strokeWidth={6 - k * 1.5} opacity={0.45 - k * 0.08} filter="url(#f5-edge)" />
    ))}
    {Array.from({ length: 14 }, (_, i) => (
      <ellipse key={i} cx={cx + (rnd(seed + i) - 0.5) * rx * 1.1} cy={cy + (rnd(seed + i + 40) - 0.5) * ry * 1.1} rx={14 + rnd(i + seed) * 26} ry={8 + rnd(i + seed + 9) * 14}
        fill="#7d6236" opacity={0.12} filter="url(#f5-soft)" />
    ))}
  </g>
);

export const Frame5: React.FC = () => {
  const { f } = useVideo();
  return (
  <AbsoluteFill style={{ background: "#efe6d4" }}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <defs>
        <linearGradient id="f5-wall" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f1e7d3" /><stop offset="1" stopColor="#e2d4bb" />
        </linearGradient>
        <linearGradient id="f5-ceil" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f6f2ea" /><stop offset="1" stopColor="#e6dfd2" />
        </linearGradient>
        <linearGradient id="f5-rain" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#56687a" /><stop offset="1" stopColor="#8ea3b5" />
        </linearGradient>
        <linearGradient id="f5-light" x1="0.5" y1="0" x2="0.5" y2="1">
          <stop offset="0" stopColor="#c9dbe8" stopOpacity="0.35" /><stop offset="1" stopColor="#c9dbe8" stopOpacity="0" />
        </linearGradient>
        <pattern id="f5-floor" width="1080" height="70" patternUnits="userSpaceOnUse">
          <rect width="1080" height="70" fill="#a7774c" />
          <path d="M 0 69 H 1080" stroke="#7d5634" strokeWidth={4} />
          <path d="M 220 0 V 70 M 610 0 V 70 M 930 0 V 70" stroke="#7d5634" strokeWidth={3} />
          <path d="M 40 30 q 60 -6 120 0 M 400 20 q 80 8 160 0 M 700 40 q 60 -8 120 0" stroke="#946742" strokeWidth={3} fill="none" />
        </pattern>
        <radialGradient id="f5-vig" cx="0.5" cy="0.5" r="0.75">
          <stop offset="0.55" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.38" />
        </radialGradient>
        <filter id="f5-soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="10" /></filter>
        <filter id="f5-edge" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="1.6" /></filter>
        <linearGradient id="f5-side" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#c9b99c" /><stop offset="1" stopColor="#dccbb0" />
        </linearGradient>
        <clipPath id="f5-glass"><rect x={WX0 + 26} y={WY0 + 26} width={WX1 - WX0 - 52} height={WY1 - WY0 - 52} /></clipPath>
      </defs>

      {/* ceiling with coving; the wall; the floor */}
      <rect width={1080} height={CEIL} fill="url(#f5-ceil)" />
      <path d={`M 0 ${CEIL - 30} H 1080 L 1080 ${CEIL + 8} H 0 Z`} fill="#f3eee4" stroke="#cfc4b0" strokeWidth={3} />
      <path d={`M 0 ${CEIL - 14} H 1080`} stroke="#ddd3c1" strokeWidth={4} />
      <rect y={CEIL + 8} width={1080} height={FLOOR - CEIL - 8} fill="url(#f5-wall)" />
      <rect y={FLOOR} width={1080} height={400} fill="url(#f5-floor)" />
      <rect y={FLOOR - 70} width={1080} height={70} fill="#f6f2ea" stroke="#cfc4b0" strokeWidth={3} />
      <path d={`M 0 ${FLOOR - 52} H 1080`} stroke="#ddd3c1" strokeWidth={3} />
      {/* the side wall, in perspective: the room's corner is at x = 150 */}
      <path d={`M 0 0 L 150 ${CEIL - 30} L 150 ${FLOOR - 70} L 0 ${FLOOR + 120} Z`} fill="url(#f5-side)" />
      <path d={`M 0 ${CEIL - 120} L 150 ${CEIL - 30} L 150 ${CEIL + 8} L 0 ${CEIL - 60} Z`} fill="#efe9dd" stroke="#cfc4b0" strokeWidth={2} />
      <path d={`M 0 ${FLOOR + 40} L 150 ${FLOOR - 70} L 150 ${FLOOR} L 0 ${FLOOR + 150} Z`} fill="#efe9dd" stroke="#cfc4b0" strokeWidth={2} />
      <path d={`M 0 ${FLOOR + 150} L 150 ${FLOOR}`} stroke="#7d5634" strokeWidth={3} />
      <path d={`M 150 ${CEIL - 30} V ${FLOOR}`} stroke="#b9ab90" strokeWidth={3} />
      {/* a faint ceiling-light pendant */}
      <path d="M 900 0 V 120" stroke="#8a8a8a" strokeWidth={3} />
      <path d="M 860 120 L 940 120 L 960 170 L 840 170 Z" fill="#e8e0cf" stroke="#b9ae98" strokeWidth={3} />

      {/* the damp: in the top corner under the eaves */}
      <Damp cx={250} cy={CEIL + 140} rx={220} ry={190} seed={3} />
      <Damp cx={70} cy={CEIL + 120} rx={90} ry={200} seed={19} />
      {/* black mould spotting tight in the corner */}
      {Array.from({ length: 70 }, (_, i) => {
        const r = Math.pow(rnd(i + 7), 1.6) * 170;
        const a = rnd(i + 17) * Math.PI * 0.5;
        const side = rnd(i + 31) > 0.5 ? 1 : -0.6;
        return <circle key={i} cx={150 + side * Math.cos(a) * r} cy={CEIL - 10 + Math.sin(a) * r * 0.8} r={1.5 + rnd(i) * 4.5} fill="#2b2a24" opacity={0.65} />;
      })}
      {/* paint lifting and flaking inside the stain */}
      {[[230, CEIL + 120, 60, 20], [330, CEIL + 210, 50, -15], [190, CEIL + 270, 44, 8]].map(([x, y, w, a], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}>
          <path d={`M 0 0 L ${w} -6 L ${w - 8} 18 L 6 22 Z`} fill="#d9cdb4" stroke="#8a6a38" strokeWidth={2} />
          <path d={`M ${w} -6 L ${w + 10} -22 L ${w - 8} 18`} fill="#f4ecdc" stroke="#8a6a38" strokeWidth={2} />
          <path d={`M 4 20 L ${w - 10} 16`} stroke="#6e5a3a" strokeWidth={2} opacity={0.5} />
        </g>
      ))}
      {/* bubbling plaster */}
      {[[380, CEIL + 90], [410, CEIL + 150], [210, CEIL + 340]].map(([x, y], i) => (
        <g key={`bp${i}`}>
          <ellipse cx={x} cy={y} rx={18} ry={12} fill="#efe3cb" stroke="#9c8358" strokeWidth={2} />
          <path d={`M ${x - 10} ${y - 4} q 10 -6 20 0`} stroke="#ffffff" strokeWidth={2.5} fill="none" opacity={0.7} />
        </g>
      ))}

      {/* the window: white uPVC, rain outside, the gutter above it overflowing */}
      <rect x={WX0 - 14} y={WY0 - 14} width={WX1 - WX0 + 28} height={WY1 - WY0 + 28} fill="#e6e2d8" stroke="#b9ae98" strokeWidth={3} />
      <rect x={WX0} y={WY0} width={WX1 - WX0} height={WY1 - WY0} fill="#fbfaf7" stroke={INK} strokeWidth={4} />
      <rect x={WX0 + 26} y={WY0 + 26} width={WX1 - WX0 - 52} height={WY1 - WY0 - 52} fill="url(#f5-rain)" />
      <g clipPath="url(#f5-glass)">
        {/* the house opposite, blurred by rain */}
        <rect x={WX0} y={WY0 + 300} width={WX1 - WX0} height={300} fill="#8f7d78" opacity={0.55} />
        {[WX0 + 60, WX0 + 220, WX0 + 360].map((x) => <rect key={x} x={x} y={WY0 + 360} width={70} height={90} fill="#a9bccb" opacity={0.6} />)}
        {/* our gutter's overflow, pouring past the top of the window */}
        {[WX0 + 80, WX0 + 250, WX0 + 380].map((x, k) => (
          <g key={k}>
            <path d={`M ${x} ${WY0} q 6 150 ${-4 + k * 3} ${WY1 - WY0}`} stroke="#d6ebf6" strokeWidth={22 - k * 4} fill="none" opacity={0.6} />
            <path d={`M ${x - 4} ${WY0} q 6 150 ${-6 + k * 3} ${WY1 - WY0}`} stroke="#ffffff" strokeWidth={3} fill="none" opacity={0.7} strokeDasharray="40 30" />
          </g>
        ))}
        {Array.from({ length: 70 }, (_, i) => {
          const x = WX0 + rnd(i) * (WX1 - WX0);
          const y = WY0 + ((rnd(i + 70) * (WY1 - WY0) + f * 30) % (WY1 - WY0));
          return <path key={i} d={`M ${x} ${y} l -6 26`} stroke="#e3eef5" strokeWidth={2} opacity={0.6} />;
        })}
        {/* drops on the glass */}
        {Array.from({ length: 30 }, (_, i) => (
          <circle key={`d${i}`} cx={WX0 + 30 + rnd(i + 200) * (WX1 - WX0 - 60)} cy={WY0 + 30 + rnd(i + 230) * (WY1 - WY0 - 60)} r={3 + rnd(i + 260) * 6} fill="#dbe9f2" stroke="#7f9bb0" strokeWidth={1.5} opacity={0.85} />
        ))}
      </g>
      <path d={`M ${(WX0 + WX1) / 2} ${WY0 + 26} V ${WY1 - 26} M ${WX0 + 26} ${WY0 + 190} H ${WX1 - 26}`} stroke="#fbfaf7" strokeWidth={16} />
      <path d={`M ${(WX0 + WX1) / 2} ${WY0 + 26} V ${WY1 - 26} M ${WX0 + 26} ${WY0 + 190} H ${WX1 - 26}`} stroke={INK} strokeWidth={2} opacity={0.4} />
      <rect x={WX0 + 26} y={WY0 + 26} width={WX1 - WX0 - 52} height={WY1 - WY0 - 52} fill="url(#f5-light)" />
      <rect x={WX0 - 40} y={WY1} width={WX1 - WX0 + 80} height={30} rx={4} fill="#f6f2ea" stroke="#b9ae98" strokeWidth={3} />
      {/* curtains */}
      <path d={`M ${WX0 - 70} ${WY0 - 50} Q ${WX0 - 20} ${WY0 + 300} ${WX0 - 60} ${FLOOR - 80} L ${WX0 - 170} ${FLOOR - 80} Q ${WX0 - 150} ${WY0 + 300} ${WX0 - 190} ${WY0 - 50} Z`} fill="#4f6f8f" stroke="#2f4560" strokeWidth={3} />
      <path d={`M ${WX1 + 70} ${WY0 - 50} Q ${WX1 + 20} ${WY0 + 300} ${WX1 + 60} ${FLOOR - 80} L ${WX1 + 170} ${FLOOR - 80} Q ${WX1 + 150} ${WY0 + 300} ${WX1 + 190} ${WY0 - 50} Z`} fill="#4f6f8f" stroke="#2f4560" strokeWidth={3} />
      {[WX0 - 160, WX0 - 120, WX0 - 85, WX1 + 85, WX1 + 120, WX1 + 160].map((x, i) => (
        <path key={i} d={`M ${x} ${WY0 - 40} Q ${x + (i < 3 ? 10 : -10)} ${WY0 + 400} ${x + (i < 3 ? 6 : -6)} ${FLOOR - 90}`} stroke="#3e5a78" strokeWidth={3} fill="none" opacity={0.7} />
      ))}
      <rect x={WX0 - 230} y={WY0 - 66} width={WX1 - WX0 + 460} height={14} rx={7} fill="#8a6a48" />
      {/* radiator under the window */}
      <rect x={WX0 + 10} y={1250} width={WX1 - WX0 - 20} height={170} rx={10} fill="#f8f7f3" stroke="#b9ae98" strokeWidth={3} />
      {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M ${WX0 + 40 + i * 30} 1262 V 1408`} stroke="#d8d4ca" strokeWidth={6} />)}
      {/* a picture and a chest of drawers with a lamp and a plant */}
      <rect x={860} y={600} width={170} height={210} fill="#7a5a3a" stroke={INK} strokeWidth={3} />
      <rect x={876} y={616} width={138} height={178} fill="#cfe0d8" />
      <path d="M 880 760 L 930 690 L 965 735 L 990 705 L 1012 760 Z" fill="#6f9a73" />
      <circle cx={985} cy={650} r={16} fill="#f2d24e" />
      <rect x={830} y={1230} width={250} height={220} rx={6} fill="#b48a5e" stroke={INK} strokeWidth={3} />
      {[1270, 1330, 1390].map((y) => <g key={y}><path d={`M 840 ${y + 26} H 1070`} stroke="#8f6a44" strokeWidth={3} /><rect x={935} y={y} width={40} height={10} rx={5} fill="#5a4632" /></g>)}
      <path d="M 880 1230 L 900 1140 L 960 1140 L 980 1230 Z" fill="#f2e6c8" stroke="#b9ae98" strokeWidth={3} />
      <path d="M 930 1140 V 1100" stroke="#6b6b6b" strokeWidth={4} />
      <path d="M 1010 1230 Q 1000 1180 1030 1170 Q 1060 1180 1050 1230 Z" fill="#c26a3e" stroke={INK} strokeWidth={2.5} />
      {[[1030, 1150, -30], [1045, 1140, 20], [1018, 1160, -60]].map(([x, y, a], i) => <ellipse key={i} cx={x} cy={y} rx={24} ry={9} fill="#5f9a46" transform={`rotate(${a} ${x} ${y})`} />)}

      {/* labels */}
      <g>
        <path d="M 300 380 L 260 560" stroke={WHITE} strokeWidth={5} strokeDasharray="12 8" />
        <circle cx={300} cy={380} r={9} fill={BLUE} stroke={WHITE} strokeWidth={3} />
        <rect x={120} y={560} width={280} height={58} rx={29} fill="#0b1521" stroke={BLUE} strokeWidth={4} />
        <text x={260} y={599} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={30} fill={WHITE}>Damp patch</text>
        <path d="M 480 300 L 200 262" stroke={WHITE} strokeWidth={5} strokeDasharray="12 8" />
        <circle cx={200} cy={262} r={9} fill={BLUE} stroke={WHITE} strokeWidth={3} />
        <rect x={480} y={272} width={170} height={56} rx={28} fill="#0b1521" stroke={BLUE} strokeWidth={4} />
        <text x={565} y={310} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={30} fill={WHITE}>Mould</text>
      </g>
      <rect width={1080} height={1920} fill="url(#f5-vig)" />
    </svg>
    <div data-caption="1" style={{ position: "absolute", left: 60, right: 60, top: 1600, display: "flex", justifyContent: "center" }}>
      <div style={{ background: "rgba(11,21,33,0.85)", color: WHITE, fontFamily: FONT, fontWeight: 800, fontSize: 48,
        lineHeight: 1.18, padding: "18px 30px", borderRadius: 18, textAlign: "center", borderBottom: `6px solid ${BLUE}` }}>
        Over time, persistent water can contribute to damp inside.
      </div>
    </div>
  </AbsoluteFill>
);
};
