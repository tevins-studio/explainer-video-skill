import React from "react";
import { AbsoluteFill } from "remotion";
import { BLUE, FONT, WHITE } from "./brand";

/** Frame 6: looking up at the eaves of the same house. Prolonged soaking from the blocked,
 *  overflowing gutter has rotted the painted timber fascia (peeling paint, soft dark wood, a split,
 *  a bracket pulling out so the gutter sags), stained and sagged a section of the soffit, and
 *  started decay in the rafter ends behind it. */

const INK = "#262a33";
const rnd = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
const FT = 640, FB = 900; // fascia top / bottom (the gutter hangs on its upper part)
const SB = 1180; // the soffit's back edge at the wall
const SAG0 = 470, SAG1 = 790; // the sagging soffit section
const SAG = 120; // how far its front edge has dropped away from the fascia
const ROT0 = 380, ROT1 = 860; // rotten stretch of fascia

const Label: React.FC<{ x: number; y: number; to: [number, number]; text: string; w: number }> = ({ x, y, to, text, w }) => (
  <g>
    <path d={`M ${x + w / 2} ${y} L ${to[0]} ${to[1]}`} stroke={WHITE} strokeWidth={5} strokeDasharray="12 8" />
    <circle cx={to[0]} cy={to[1]} r={9} fill={BLUE} stroke={WHITE} strokeWidth={3} />
    <rect x={x} y={y - 30} width={w} height={58} rx={29} fill="#0b1521" stroke={BLUE} strokeWidth={4} />
    <text x={x + w / 2} y={y + 10} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={30} fill={WHITE}>{text}</text>
  </g>
);

export const Frame6: React.FC = () => {
  const gutterDrop = (x: number) => (x < 520 ? 0 : x < 900 ? ((x - 520) / 380) * 26 : 26 - ((x - 900) / 200) * 10); // sag at the failed bracket
  return (
    <AbsoluteFill style={{ background: "#8ea4b6" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <linearGradient id="f6-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#6f8aa0" /><stop offset="1" stopColor="#b3c4d1" />
          </linearGradient>
          <linearGradient id="f6-gut" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#4c5157" /><stop offset="0.3" stopColor="#262a2f" /><stop offset="1" stopColor="#0f1113" />
          </linearGradient>
          <linearGradient id="f6-soffit" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#d9d5cc" /><stop offset="1" stopColor="#b7b2a7" />
          </linearGradient>
          <linearGradient id="f6-shadow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1b1410" stopOpacity="0.55" /><stop offset="1" stopColor="#1b1410" stopOpacity="0" />
          </linearGradient>
          <pattern id="f6-brick" width="170" height="70" patternUnits="userSpaceOnUse" y={SB}>
            <rect width="170" height="70" fill="#a9533b" />
            <rect x="3" y="3" width="164" height="30" rx={3} fill="#b35a41" />
            <rect x="-82" y="38" width="164" height="30" rx={3} fill="#a04d36" />
            <rect x="88" y="38" width="164" height="30" rx={3} fill="#b86147" />
            <path d="M 0 35 H 170 M 0 69.5 H 170 M 1.5 0 V 35 M 86 35 V 70" stroke="#d2c0a8" strokeWidth={5} />
          </pattern>
          <pattern id="f6-grain" width="120" height="40" patternUnits="userSpaceOnUse">
            <rect width="120" height="40" fill="#8a6a46" />
            <path d="M 0 10 Q 30 6 60 12 T 120 10 M 0 26 Q 40 22 80 28 T 120 26" stroke="#6e5234" strokeWidth={3} fill="none" />
          </pattern>
          <clipPath id="f6-rot"><path d={`M ${ROT0} ${FT} Q ${ROT0 + 60} ${FT + 30} ${ROT0 + 20} ${FB} L ${ROT1 - 30} ${FB} Q ${ROT1 + 20} ${FT + 80} ${ROT1} ${FT} Z`} /></clipPath>
          <radialGradient id="f6-vig" cx="0.5" cy="0.45" r="0.75">
            <stop offset="0.55" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.4" />
          </radialGradient>
          <filter id="f6-soft"><feGaussianBlur stdDeviation="6" /></filter>
        </defs>
        <rect width={1080} height={FT} fill="url(#f6-sky)" />
        {[[200, 430, 1.1], [820, 380, 0.9]].map(([x, y, sc], i) => (
          <path key={i} transform={`translate(${x} ${y}) scale(${sc})`} d="M -130 24 Q -142 -16 -96 -22 Q -86 -70 -30 -62 Q 2 -100 54 -68 Q 112 -76 112 -26 Q 146 -14 128 24 Z" fill="#c9d4dd" opacity={0.8} />
        ))}
        {/* the eaves course of tiles seen from below, overhanging */}
        {Array.from({ length: 8 }, (_, c) => (
          <g key={c}>
            <path d={`M ${-60 + c * 160} ${FT - 110} L ${100 + c * 160} ${FT - 110} L ${96 + c * 160} ${FT - 48} L ${-56 + c * 160} ${FT - 48} Z`} fill={["#7a4434", "#87503d", "#80493a"][c % 3]} stroke="#4f2a20" strokeWidth={4} />
            <path d={`M ${-56 + c * 160} ${FT - 60} H ${96 + c * 160}`} stroke="#5d3326" strokeWidth={6} />
          </g>
        ))}
        <rect x={-20} y={FT - 48} width={1120} height={30} fill="#1b1410" opacity={0.4} />

        {/* the fascia: painted timber, rotten along the stretch under the overflow */}
        <rect x={-20} y={FT} width={1120} height={FB - FT} fill="#eeece6" stroke={INK} strokeWidth={4} />
        <g clipPath="url(#f6-rot)">
          <rect x={ROT0 - 40} y={FT} width={ROT1 - ROT0 + 80} height={FB - FT} fill="url(#f6-grain)" />
          <rect x={ROT0 - 40} y={FT} width={ROT1 - ROT0 + 80} height={FB - FT} fill="#3a2a1c" opacity={0.45} />
          {Array.from({ length: 30 }, (_, i) => (
            <path key={i} d={`M ${ROT0 + rnd(i) * (ROT1 - ROT0)} ${FT + 20 + rnd(i + 30) * 120} l ${10 + rnd(i + 60) * 30} 0`} stroke="#2a1d12" strokeWidth={3} />
          ))}
          {/* cuboidal cracking of wet-rotted wood */}
          {Array.from({ length: 6 }, (_, i) => <path key={`c${i}`} d={`M ${ROT0 + 70 + i * 60} ${FT + 90} V ${FB - 16}`} stroke="#1d140c" strokeWidth={4} />)}
          {[FT + 130, FT + 190].map((y) => <path key={y} d={`M ${ROT0 + 50} ${y} H ${ROT1 - 50}`} stroke="#1d140c" strokeWidth={4} />)}
        </g>
        <rect x={-20} y={FT + 84} width={1120} height={36} fill="url(#f6-shadow)" />
        {/* paint peeling back at the edges of the rot */}
        {[[ROT0 + 4, FT + 120, -20], [ROT0 + 24, FT + 200, 15], [ROT1 - 30, FT + 110, 25], [ROT1 - 60, FT + 200, -10]].map(([x, y, a], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}>
            <path d="M 0 0 L 46 -4 L 52 14 Q 30 30 4 20 Z" fill="#f6f4ee" stroke="#8a7a62" strokeWidth={2} />
            <path d="M 46 -4 L 60 -16 L 52 14" fill="#d9d4c7" stroke="#8a7a62" strokeWidth={2} />
          </g>
        ))}
        {/* a split in the board */}
        <path d={`M ${ROT0 + 120} ${FB} L ${ROT0 + 140} ${FB - 60} L ${ROT0 + 128} ${FB - 120}`} stroke="#140d07" strokeWidth={6} fill="none" />

        {/* the soffit: sound either side, stained and sagging in the middle, a gap at the wall */}
        <path d={`M -20 ${FB} L ${SAG0} ${FB} L ${SAG0} ${SB} L -20 ${SB} Z`} fill="url(#f6-soffit)" stroke={INK} strokeWidth={3} />
        <path d={`M ${SAG1} ${FB} L 1100 ${FB} L 1100 ${SB} L ${SAG1} ${SB} Z`} fill="url(#f6-soffit)" stroke={INK} strokeWidth={3} />
        {/* the sag: the board has dropped away from the fascia at its front edge (hinged at the wall),
            opening a gap that shows the roof void and the decaying rafter feet */}
        <path d={`M ${SAG0} ${FB} L ${SAG1} ${FB} L ${SAG1} ${SB} L ${SAG0} ${SB} Z`} fill="#140f0b" />
        {[SAG0 + 30, SAG0 + 140, SAG0 + 250].map((x, i) => (
          <g key={i}>
            <path d={`M ${x} ${FB} L ${x + 44} ${FB} L ${x + 44} ${FB + SAG + 40} L ${x} ${FB + SAG + 40} Z`} fill="#7a5a36" stroke="#1d140c" strokeWidth={3} />
            <path d={`M ${x} ${FB} L ${x + 44} ${FB} L ${x + 44} ${FB + 70} Q ${x + 22} ${FB + 92} ${x} ${FB + 60} Z`} fill="#3a2a1a" opacity={0.9} />
            {[0, 1, 2].map((k) => <path key={k} d={`M ${x + 5} ${FB + 16 + k * 18} H ${x + 39}`} stroke="#1d140c" strokeWidth={3} />)}
            <path d={`M ${x + 4} ${FB + 100} q 10 -10 20 0 q 10 10 20 0`} stroke="#efe8d6" strokeWidth={3} fill="none" opacity={0.85} />
            <path d={`M ${x + 8} ${FB + 120} q 8 -8 16 0`} stroke="#efe8d6" strokeWidth={2.5} fill="none" opacity={0.7} />
          </g>
        ))}
        <path d={`M ${SAG0} ${FB + SAG} L ${SAG1} ${FB + SAG + 20} L ${SAG1} ${SB} L ${SAG0} ${SB} Z`} fill="#c2b8a0" stroke={INK} strokeWidth={3.5} />
        <path d={`M ${SAG0} ${FB + SAG} L ${SAG1} ${FB + SAG + 20} L ${SAG1} ${SB} L ${SAG0} ${SB} Z`} fill="#8a6a38" opacity={0.28} />
        {[0, 1, 2].map((k) => (
          <path key={k} d={`M ${SAG0 + 30 + k * 20} ${FB + SAG + 30 + k * 24} Q ${(SAG0 + SAG1) / 2} ${FB + SAG + 60 + k * 30} ${SAG1 - 30 - k * 20} ${FB + SAG + 40 + k * 24}`} stroke="#7a5a2c" strokeWidth={4} fill="none" opacity={0.45 - k * 0.1} />
        ))}
        <path d={`M ${SAG0} ${FB + SAG} L ${SAG1} ${FB + SAG + 20}`} stroke="#efe9dc" strokeWidth={3} opacity={0.6} />
        {/* water stain spreading onto the sound soffit */}
        <ellipse cx={SAG0 - 60} cy={FB + 110} rx={90} ry={40} fill="#a88b55" opacity={0.3} filter="url(#f6-soft)" />
        <ellipse cx={SAG1 + 70} cy={FB + 130} rx={80} ry={40} fill="#a88b55" opacity={0.3} filter="url(#f6-soft)" />
        {/* drips from the sag */}
        {[[SAG0 + 120, FB + SAG + 40], [SAG0 + 230, FB + SAG + 70]].map(([x, y], i) => (
          <path key={i} transform={`translate(${x} ${y})`} d="M 0 -16 Q 11 0 0 9 Q -11 0 0 -16 Z" fill="#cfe8f5" stroke="#5f97b8" strokeWidth={2} />
        ))}

        {/* the wall below, in the soffit's shadow, with a wet streak under the rot */}
        <rect x={0} y={SB} width={1080} height={1920 - SB} fill="url(#f6-brick)" />
        <rect x={0} y={SB} width={1080} height={140} fill="url(#f6-shadow)" />
        <path d={`M ${SAG0 - 40} ${SB} Q ${SAG0 - 60} 1300 ${SAG0} 1600 Q ${SAG0 + 40} 1800 ${SAG0 - 20} 1920 L ${SAG1 + 40} 1920 Q ${SAG1} 1700 ${SAG1 + 20} 1400 Q ${SAG1 + 40} 1200 ${SAG1} ${SB} Z`} fill="#3a1a12" opacity={0.25} filter="url(#f6-soft)" />

        {/* the gutter on the fascia, sagging where a bracket has pulled out of the soft wood */}
        <path d={Array.from({ length: 23 }, (_, i) => { const x = -20 + i * 51; return `${i ? "L" : "M"} ${x} ${FT + 20 + gutterDrop(x)}`; }).join(" ") + ` L 1100 ${FT + 210 + gutterDrop(1100)} ` +
          Array.from({ length: 23 }, (_, i) => { const x = 1100 - i * 51; return `L ${x} ${FT + 210 + gutterDrop(x)}`; }).join(" ") + " Z"}
          fill="url(#f6-gut)" stroke={INK} strokeWidth={4} opacity={0} />
        {/* (drawn as a band in front of the fascia's top edge) */}
        <path d={`M -20 ${FT - 26} ${Array.from({ length: 24 }, (_, i) => { const x = -20 + i * 50; return `L ${x} ${FT - 26 + gutterDrop(x)}`; }).join(" ")} L 1100 ${FT - 26 + gutterDrop(1100)}
          L 1100 ${FT + 84 + gutterDrop(1100)} ${Array.from({ length: 24 }, (_, i) => { const x = 1100 - i * 50; return `L ${x} ${FT + 84 + gutterDrop(x)}`; }).join(" ")} L -20 ${FT + 84} Z`}
          fill="url(#f6-gut)" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        <path d={`M -20 ${FT - 26} ${Array.from({ length: 24 }, (_, i) => { const x = -20 + i * 50; return `L ${x} ${FT - 26 + gutterDrop(x)}`; }).join(" ")}`} stroke="#4a5056" strokeWidth={10} fill="none" strokeLinecap="round" />
        {/* the failed bracket: tilted, its screw pulled half out of the rotten board */}
        <g transform={`translate(700 ${FT + 86 + gutterDrop(700)}) rotate(14)`}>
          <rect x={-14} y={-112} width={28} height={118} rx={4} fill="#2a2e33" stroke={INK} strokeWidth={3} />
          <path d="M 0 -60 L 34 -66" stroke="#8a8f95" strokeWidth={8} strokeLinecap="round" />
          <circle cx={36} cy={-66} r={8} fill="#b9bec4" stroke={INK} strokeWidth={2} />
        </g>
        {/* the overflow still spilling past the sag */}
        {[620, 820].map((x, i) => (
          <g key={i}>
            <path d={`M ${x} ${FT - 26 + gutterDrop(x)} q ${-10 + i * 6} 60 ${-6 + i * 4} 220 L ${x + 4} 1920`} stroke="#bcdff2" strokeWidth={24} opacity={0.5} fill="none" />
            <path d={`M ${x - 4} ${FT - 26 + gutterDrop(x)} q ${-10 + i * 6} 60 ${-8 + i * 4} 220 L ${x} 1920`} stroke="#ffffff" strokeWidth={3} opacity={0.7} fill="none" strokeDasharray="40 30" />
          </g>
        ))}
        {/* debris showing over the lip */}
        {Array.from({ length: 14 }, (_, i) => {
          const x = 10 + i * 78 + rnd(i) * 30;
          const y = FT - 32 + gutterDrop(x);
          return i % 3 === 0
            ? <ellipse key={i} cx={x} cy={y} rx={26} ry={12} fill="#5f7f2a" stroke="#2f4512" strokeWidth={2} />
            : <path key={i} transform={`translate(${x} ${y}) rotate(${-30 + rnd(i + 3) * 60})`} d="M 0 0 Q 22 -18 48 0 Q 22 18 0 0 Z" fill={["#b5752f", "#8f5a24", "#c99a3b"][i % 3]} stroke="#3f2a14" strokeWidth={2} />;
        })}

        {/* labels */}
        <Label x={60} y={1330} to={[ROT0 + 90, FT + 160]} text="Rotting fascia" w={290} />
        <Label x={700} y={1330} to={[(SAG0 + SAG1) / 2 + 60, FB + SAG + 90]} text="Sagging soffit" w={290} />
        <Label x={380} y={1460} to={[SAG0 + 162, FB + 60]} text="Decaying timber" w={320} />
        <rect width={1080} height={1920} fill="url(#f6-vig)" />
      </svg>
      <div data-caption="1" style={{ position: "absolute", left: 60, right: 60, top: 120, display: "flex", justifyContent: "center" }}>
        <div style={{ background: "rgba(11,21,33,0.85)", color: WHITE, fontFamily: FONT, fontWeight: 800, fontSize: 48,
          lineHeight: 1.18, padding: "18px 30px", borderRadius: 18, textAlign: "center", borderBottom: `6px solid ${BLUE}` }}>
          Prolonged soaking can rot fascias, soffits and roof timbers.
        </div>
      </div>
    </AbsoluteFill>
  );
};
