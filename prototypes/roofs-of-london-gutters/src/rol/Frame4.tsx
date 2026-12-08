import React from "react";
import { useVideo, easeOut } from "./VideoCtx";
import { AbsoluteFill } from "remotion";
import { BLUE, FONT, WHITE } from "./brand";

/** Frame 4: a close view of one union joint in the same black gutter. Its rubber seal has
 *  perished, so water escapes at the joint, drips, and runs back along the bracket and down the
 *  brick face: a dark wet streak, green algae, white salt staining. An inset magnifies the seal. */

const INK = "#262a33";
const rnd = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
const GT = 640, GB = 830; // gutter top (lip) and bottom
const JX = 560, JW = 150; // the union joint
const WALL = 690; // where the wall begins below the fascia

const Bricks: React.FC<{ id: string; wet?: boolean }> = ({ id, wet }) => (
  <pattern id={id} width="170" height="70" patternUnits="userSpaceOnUse" x={-30} y={WALL}>
    <rect width="170" height="70" fill={wet ? "#6e2e20" : "#ad553c"} />
    <rect x="3" y="3" width="164" height="30" rx={3} fill={wet ? "#7a3424" : "#b85e44"} />
    <rect x="-82" y="38" width="164" height="30" rx={3} fill={wet ? "#6a2c1f" : "#a54f38"} />
    <rect x="88" y="38" width="164" height="30" rx={3} fill={wet ? "#7d3727" : "#bd664a"} />
    <path d="M 0 35 H 170 M 0 69.5 H 170 M 1.5 0 V 35 M 86 35 V 70" stroke={wet ? "#9c8a78" : "#d9c7b0"} strokeWidth={5} />
  </pattern>
);

export const Frame4: React.FC = () => {
  const { f } = useVideo();
  // the wet streak's outline: narrow at the joint, spreading as it runs down the wall
  const streak = `M ${JX - 40} ${WALL} Q ${JX - 70} 900 ${JX - 110} 1100 Q ${JX - 170} 1350 ${JX - 150} 1600 Q ${JX - 130} 1780 ${JX - 200} 1920
    L ${JX + 230} 1920 Q ${JX + 170} 1760 ${JX + 190} 1580 Q ${JX + 220} 1320 ${JX + 140} 1080 Q ${JX + 90} 900 ${JX + 60} ${WALL} Z`;
  const rivulets = [
    `M ${JX - 10} ${WALL + 10} Q ${JX - 30} 900 ${JX - 20} 1080 Q ${JX - 10} 1260 ${JX - 50} 1420 Q ${JX - 80} 1600 ${JX - 60} 1900`,
    `M ${JX + 30} ${WALL + 10} Q ${JX + 50} 920 ${JX + 40} 1100 Q ${JX + 30} 1300 ${JX + 80} 1480 Q ${JX + 110} 1640 ${JX + 90} 1900`,
    `M ${JX + 10} ${WALL + 30} Q ${JX + 0} 1000 ${JX + 15} 1250 Q ${JX + 30} 1500 ${JX + 10} 1900`,
  ];
  return (
    <AbsoluteFill style={{ background: "#8aa6bb" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <Bricks id="f4-brick" />
          <Bricks id="f4-wet" wet />
          <clipPath id="f4-streak"><path d={streak} /></clipPath>
          <linearGradient id="f4-gut" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#4c5157" /><stop offset="0.25" stopColor="#262a2f" /><stop offset="1" stopColor="#0f1113" />
          </linearGradient>
          <linearGradient id="f4-shade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1b1410" stopOpacity="0.5" /><stop offset="1" stopColor="#1b1410" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="f4-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#6f8aa0" /><stop offset="1" stopColor="#a9bccb" />
          </linearGradient>
          <radialGradient id="f4-vig" cx="0.5" cy="0.5" r="0.75">
            <stop offset="0.6" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.35" />
          </radialGradient>
          <filter id="f4-soft"><feGaussianBlur stdDeviation="1.6" /></filter>
          <filter id="f4-bloom" x="-20%" y="-5%" width="140%" height="110%"><feGaussianBlur stdDeviation="8" /></filter>
          <clipPath id="f4-lens"><circle cx={250} cy={1380} r={190} /></clipPath>
        </defs>
        <rect width={1080} height={420} fill="url(#f4-sky)" />
        {/* the same clay tiles, the eaves course overhanging the gutter */}
        <g filter="url(#f4-soft)">
          {Array.from({ length: 4 }, (_, row) => Array.from({ length: 7 }, (_, c) => {
            const x = -120 + (row % 2 ? 0 : 92) + c * 184;
            const y = 220 + row * 120;
            return <rect key={`${row}-${c}`} x={x} y={y} width={180} height={170} rx={8} fill={["#80493a", "#87503d", "#7a4434", "#8d5642"][(row + c) % 4]} stroke="#4f2a20" strokeWidth={4} />;
          }))}
        </g>
        {[[150, 560], [700, 600], [920, 540]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={26} ry={12} fill="#7a9a35" stroke="#2f4512" strokeWidth={2} />)}
        {/* fascia */}
        <rect x={-20} y={590} width={1120} height={110} fill="#ecebe6" stroke={INK} strokeWidth={4} />
        <rect x={-20} y={590} width={1120} height={36} fill="url(#f4-shade)" />
        {/* the wall, and the wet streak below the joint: darker brick, algae, salt bloom */}
        <rect x={0} y={WALL} width={1080} height={1920 - WALL} fill="url(#f4-brick)" />
        <rect x={0} y={WALL} width={1080} height={110} fill="url(#f4-shade)" />
        <g clipPath="url(#f4-streak)">
          <rect x={0} y={WALL} width={1080} height={1920 - WALL} fill="url(#f4-wet)" />
          {Array.from({ length: 40 }, (_, i) => (
            <ellipse key={i} cx={JX - 180 + rnd(i) * 420} cy={950 + rnd(i + 40) * 950} rx={10 + rnd(i + 80) * 26} ry={6 + rnd(i + 90) * 12}
              fill={rnd(i + 5) > 0.5 ? "#3f5a2a" : "#4e6b30"} opacity={0.55} />
          ))}
        </g>
        {/* white salt staining at the edges of the wet patch */}
        <path d={streak} fill="none" stroke="#efe9dc" strokeWidth={22} opacity={0.22} filter="url(#f4-bloom)" />
        {/* water running down the brick face */}
        {rivulets.map((r, i) => (
          <g key={i}>
            <path d={r} stroke="#9fc8e0" strokeWidth={12 - i * 2} fill="none" strokeLinecap="round" opacity={0.75} />
            <path d={r} stroke="#ffffff" strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.7} strokeDasharray="30 50" strokeDashoffset={-f * (6 + i * 2)} />
          </g>
        ))}
        {/* a bracket on the fascia, water tracking back along it */}
        <path d={`M ${JX + 100} 640 L ${JX + 100} 830 L ${JX + 120} 830 L ${JX + 120} 640 Z`} fill="#2a2e33" stroke={INK} strokeWidth={3} />

        {/* the gutter: black half-round, the union joint in the middle with its perished seal */}
        <path d={`M -20 ${GT} L 1100 ${GT} L 1100 ${GB - 70} Q 1100 ${GB} 1040 ${GB} L 40 ${GB} Q -20 ${GB} -20 ${GB - 70} Z`} fill="url(#f4-gut)" stroke={INK} strokeWidth={4} />
        <rect x={-20} y={GT - 10} width={1120} height={22} rx={11} fill="#3d4248" stroke={INK} strokeWidth={3.5} />
        <path d={`M -10 ${GT + 40} H 1090`} stroke="#6a7178" strokeWidth={7} strokeLinecap="round" opacity={0.6} />
        {/* debris peeking over the lip */}
        {Array.from({ length: 16 }, (_, i) => {
          const x = 20 + i * 68 + rnd(i) * 30;
          return i % 3 === 0
            ? <ellipse key={i} cx={x} cy={GT - 14} rx={26} ry={14} fill="#5f7f2a" stroke="#2f4512" strokeWidth={2} />
            : <path key={i} transform={`translate(${x} ${GT - 8}) rotate(${-30 + rnd(i + 3) * 60})`} d="M 0 0 Q 22 -18 48 0 Q 22 18 0 0 Z" fill={["#b5752f", "#8f5a24", "#c99a3b"][i % 3]} stroke="#3f2a14" strokeWidth={2} />;
        })}
        <rect x={JX - JW / 2} y={GT - 16} width={JW} height={GB - GT + 26} rx={16} fill="#25292d" stroke={INK} strokeWidth={4} />
        <path d={`M ${JX - JW / 2 + 16} ${GT + 10} V ${GB - 6} M ${JX + JW / 2 - 16} ${GT + 10} V ${GB - 6}`} stroke="#4a5056" strokeWidth={4} />
        {/* the joint's gap: the seal has shrunk and cracked */}
        <path d={`M ${JX - 4} ${GT + 6} L ${JX + 2} ${GT + 70} L ${JX - 3} ${GT + 130} L ${JX + 3} ${GB + 4}`} stroke="#0b0c0e" strokeWidth={6} fill="none" />
        {/* water escaping from the joint: a seep along the seam, drips off the bottom */}
        <path d={`M ${JX} ${GT + 60} Q ${JX + 14} ${GT + 120} ${JX + 4} ${GB + 6}`} stroke="#bfe0f2" strokeWidth={8} fill="none" strokeLinecap="round" />
        <path d={`M ${JX - 30} ${GB + 6} Q ${JX} ${GB + 22} ${JX + 34} ${GB + 6}`} stroke="#bfe0f2" strokeWidth={10} fill="none" strokeLinecap="round" />
        {[[JX - 18, GB + 60, 1.2], [JX + 12, GB + 130, 1.0], [JX - 6, GB + 230, 1.3], [JX + 22, GB + 320, 0.9], [JX - 26, GB + 420, 1.1]].map(([x, y, s], i) => (
          <path key={i} transform={`translate(${x} ${GB + 20 + ((y - GB - 20 + f * 9) % 520)}) scale(${s})`} d="M 0 -18 Q 12 0 0 10 Q -12 0 0 -18 Z" fill="#cfe8f5" stroke="#5f97b8" strokeWidth={2.2} />
        ))}

        {/* the inset: the seal magnified */}
        <circle cx={250} cy={1380} r={198} fill="#0b1521" />
        <g clipPath="url(#f4-lens)">
          <rect x={40} y={1170} width={420} height={420} fill="#1b1e21" />
          {/* two gutter ends meeting inside the union, the rubber seal between them */}
          <path d="M 40 1250 L 200 1250 L 200 1560 L 40 1560 Z" fill="#2c3035" />
          <path d="M 300 1250 L 460 1250 L 460 1560 L 300 1560 Z" fill="#2c3035" />
          <path d="M 200 1250 L 300 1250 L 300 1560 L 200 1560 Z" fill="#141618" />
          {/* the perished seal: shrunk, cracked, gapping */}
          <path d="M 208 1262 L 222 1300 L 210 1340 L 226 1380 L 212 1420 L 228 1470 L 214 1520 L 220 1552" stroke="#5b5148" strokeWidth={14} fill="none" strokeLinejoin="round" />
          <path d="M 292 1262 L 280 1310 L 294 1350 L 276 1400 L 292 1450 L 278 1500 L 290 1552" stroke="#5b5148" strokeWidth={14} fill="none" strokeLinejoin="round" />
          {[[218, 1320], [222, 1440], [286, 1370], [282, 1490]].map(([x, y], i) => <path key={i} d={`M ${x - 8} ${y} l 16 6`} stroke="#2a2420" strokeWidth={3} />)}
          {/* water threading through the gap */}
          <path d="M 250 1240 Q 262 1330 244 1420 Q 232 1500 252 1600" stroke="#8fd0f2" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.9} />
          <path d="M 250 1240 Q 262 1330 244 1420 Q 232 1500 252 1600" stroke="#ffffff" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.8} strokeDasharray="24 30" />
        </g>
        <circle cx={250} cy={1380} r={198} fill="none" stroke={WHITE} strokeWidth={10} />
        <circle cx={250} cy={1380} r={198} fill="none" stroke={BLUE} strokeWidth={4} />
        <path d={`M 400 1250 L ${JX - 60} ${GB + 20}`} stroke={WHITE} strokeWidth={5} strokeDasharray="14 10" />
        <rect x={95} y={1600} width={310} height={56} rx={28} fill="#0b1521" stroke={BLUE} strokeWidth={4} />
        <text x={250} y={1638} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={30} fill={WHITE}>Worn joint seal</text>
        <rect width={1080} height={1920} fill="url(#f4-vig)" />
      </svg>
      <div data-caption="1" style={{ position: "absolute", left: 60, right: 60, top: 120, display: "flex", justifyContent: "center" }}>
        <div style={{ background: "rgba(11,21,33,0.85)", color: WHITE, fontFamily: FONT, fontWeight: 800, fontSize: 50,
          lineHeight: 1.18, padding: "18px 30px", borderRadius: 18, textAlign: "center", borderBottom: `6px solid ${BLUE}` }}>
          Leaking joints send water down your walls.
        </div>
      </div>
    </AbsoluteFill>
  );
};
