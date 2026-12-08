import React from "react";
import { AbsoluteFill } from "remotion";
import { HouseScene, GUTTER, CAM0 } from "./House";
import { FACES, POSES, Presenter } from "./Presenter";
import { BLUE, FONT, NAVY, WHITE } from "./brand";

/** Frame 11: the fix, done safely. A Roofs of London roofer on a ladder clears the gutter by hand
 *  into a bucket hooked to the ladder, keeping three points of contact. The ladder stands on firm,
 *  level ground at a safe angle, is held off the gutter by a stand-off (stay) resting on the wall,
 *  and extends above the work position. The presenter foots the ladder at its base: one foot on
 *  the bottom rung, a hand on the stile, never holding the gutter. Behind the roofer, the gutter
 *  is already clear. */

const INK = "#262a33";
const LADDER = { top: 690, bot: 1690, cxTop: 565, cxBot: 560, wTop: 74, wBot: 150 };
const STAY_Y = 880; // the stand-off bears on the brickwork below the gutter
const lx = (y: number, side: -1 | 1) => {
  const k = (y - LADDER.top) / (LADDER.bot - LADDER.top);
  const cx = LADDER.cxTop + (LADDER.cxBot - LADDER.cxTop) * k;
  const w = LADDER.wTop + (LADDER.wBot - LADDER.wTop) * k;
  return cx + (side * w) / 2;
};
const RUNGS = Array.from({ length: 15 }, (_, i) => LADDER.top + 30 + i * ((LADDER.bot - LADDER.top - 60) / 14));

const Label: React.FC<{ x: number; y: number; to: [number, number]; text: string; w: number }> = ({ x, y, to, text, w }) => (
  <g>
    <path d={`M ${to[0] < x ? x : x + w} ${y} L ${to[0]} ${to[1]}`} stroke={WHITE} strokeWidth={4} strokeDasharray="10 7" />
    <circle cx={to[0]} cy={to[1]} r={8} fill={BLUE} stroke={WHITE} strokeWidth={3} />
    <rect x={x} y={y - 27} width={w} height={52} rx={26} fill={NAVY} stroke={BLUE} strokeWidth={3.5} />
    <text x={x + w / 2} y={y + 9} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={26} fill={WHITE}>{text}</text>
  </g>
);

/** the roofer, seen from behind on the ladder: hard hat, hi-vis vest over a navy jacket, gloves */
const Roofer: React.FC<{ x: number; feetY: number }> = ({ x, feetY }) => {
  const s = 0.45;
  const st = { stroke: INK, strokeWidth: 3.5 / s, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
  return (
    <g transform={`translate(${x} ${feetY}) scale(${s})`}>
      {/* legs: the left on a lower rung, the right a rung higher, bent */}
      <path d="M -50 -520 L -56 -250 L -52 -40 L -12 -40 L -14 -250 L -6 -520 Z" fill="#3f434b" {...st} />
      <path d="M 6 -520 L 30 -330 L 46 -170 L 84 -176 L 70 -340 L 52 -520 Z" fill="#363a41" {...st} />
      <path d="M -62 -40 L -6 -40 L -2 0 L -70 0 Z" fill="#a8723e" {...st} />
      <path d="M 40 -176 L 90 -180 L 94 -140 L 36 -136 Z" fill="#a8723e" {...st} />
      {/* torso: navy jacket, hi-vis vest with reflective bands */}
      <path d="M -120 -880 Q -150 -860 -146 -780 L -130 -520 Q 0 -500 130 -520 L 146 -780 Q 150 -860 120 -880 Q 0 -910 -120 -880 Z" fill="#1b2b45" {...st} />
      <path d="M -112 -870 Q -136 -840 -130 -770 L -118 -530 Q 0 -512 118 -530 L 130 -770 Q 136 -840 112 -870 Q 60 -890 0 -892 Q -60 -890 -112 -870 Z" fill="#d7f43a" {...st} />
      <path d="M -126 -700 Q 0 -684 126 -700 L 124 -670 Q 0 -654 -124 -670 Z M -122 -600 Q 0 -584 122 -600 L 120 -572 Q 0 -556 -120 -572 Z" fill="#c9ced4" stroke="#8a9098" strokeWidth={2 / s} />
      <path d="M -40 -890 L -50 -520 M 40 -890 L 50 -520" stroke="#c9ced4" strokeWidth={22} />
      {/* arms: left down to the stile, right up into the gutter with a scoop */}
      <path d="M -120 -860 Q -150 -760 -104 -660" stroke={INK} strokeWidth={66} strokeLinecap="round" fill="none" />
      <path d="M -120 -860 Q -150 -760 -104 -660" stroke="#1b2b45" strokeWidth={58} strokeLinecap="round" fill="none" />
      <circle cx={-100} cy={-640} r={30} fill="#3a3f47" {...st} />
      <path d="M 120 -860 Q 170 -960 170 -1080" stroke={INK} strokeWidth={66} strokeLinecap="round" fill="none" />
      <path d="M 120 -860 Q 170 -960 170 -1080" stroke="#1b2b45" strokeWidth={58} strokeLinecap="round" fill="none" />
      <circle cx={170} cy={-1100} r={30} fill="#3a3f47" {...st} />
      {/* head from behind: neck, short dark hair, hard hat */}
      <rect x={-30} y={-940} width={60} height={60} rx={14} fill="#e8b994" {...st} />
      <ellipse cx={0} cy={-1010} rx={78} ry={82} fill="#3a2618" {...st} />
      <ellipse cx={-76} cy={-1000} rx={14} ry={24} fill="#e8b994" {...st} />
      <ellipse cx={76} cy={-1000} rx={14} ry={24} fill="#e8b994" {...st} />
      <path d="M -96 -1040 Q -96 -1150 0 -1156 Q 96 -1150 96 -1040 Z" fill="#ffffff" {...st} />
      <path d="M -116 -1040 L 116 -1040 L 108 -1022 L -108 -1022 Z" fill="#f0f0ec" {...st} />
      <path d="M 0 -1156 L 0 -1044 M -40 -1146 Q -44 -1090 -46 -1044 M 40 -1146 Q 44 -1090 46 -1044" stroke="#d8d8d2" strokeWidth={8} fill="none" />
      <path d="M -80 -1022 Q -86 -960 -60 -930 M 80 -1022 Q 86 -960 60 -930" stroke="#2a2a2a" strokeWidth={5} fill="none" />
    </g>
  );
};

export const Frame11: React.FC = () => {
  const feetY = RUNGS.reduce((b, r) => (Math.abs(r - 1100 * 0.45 - GUTTER.top) < Math.abs(b - 1100 * 0.45 - GUTTER.top) ? r : b));
  const handY = feetY - 1100 * 0.45; // the roofer's raised hand, at the gutter
  const ladder = (
    <g>
      {/* the stand-off: a wide U-bar clamped to the stiles, its padded feet on the brickwork below the gutter */}
      <path d={`M ${lx(STAY_Y, -1)} ${STAY_Y + 20} L ${lx(STAY_Y, -1) - 70} ${STAY_Y - 4} M ${lx(STAY_Y, 1)} ${STAY_Y + 20} L ${lx(STAY_Y, 1) + 70} ${STAY_Y - 4}`} stroke="#9aa1a9" strokeWidth={12} strokeLinecap="round" />
      <path d={`M ${lx(STAY_Y, -1)} ${STAY_Y + 20} L ${lx(STAY_Y, -1) - 70} ${STAY_Y - 4} M ${lx(STAY_Y, 1)} ${STAY_Y + 20} L ${lx(STAY_Y, 1) + 70} ${STAY_Y - 4}`} stroke={INK} strokeWidth={3} strokeLinecap="round" fill="none" />
      {[-1, 1].map((sd) => <rect key={sd} x={lx(STAY_Y, sd as -1 | 1) + sd * 70 - 16} y={STAY_Y - 18} width={32} height={30} rx={8} fill="#2a2d31" stroke={INK} strokeWidth={2.5} />)}
      {/* stiles and rungs */}
      {[-1, 1].map((sd) => (
        <g key={`s${sd}`}>
          <path d={`M ${lx(LADDER.top, sd as -1 | 1)} ${LADDER.top} L ${lx(LADDER.bot, sd as -1 | 1)} ${LADDER.bot}`} stroke={INK} strokeWidth={20} strokeLinecap="round" />
          <path d={`M ${lx(LADDER.top, sd as -1 | 1)} ${LADDER.top} L ${lx(LADDER.bot, sd as -1 | 1)} ${LADDER.bot}`} stroke="#c9ced4" strokeWidth={13} strokeLinecap="round" />
          <path d={`M ${lx(LADDER.top, sd as -1 | 1) - 3} ${LADDER.top} L ${lx(LADDER.bot, sd as -1 | 1) - 4} ${LADDER.bot}`} stroke="#ffffff" strokeWidth={3} opacity={0.7} />
          {/* anti-slip feet */}
          <rect x={lx(LADDER.bot, sd as -1 | 1) - 16} y={LADDER.bot - 10} width={32} height={22} rx={6} fill="#2a2d31" stroke={INK} strokeWidth={2.5} />
        </g>
      ))}
      {RUNGS.map((y) => (
        <g key={`r${y}`}>
          <path d={`M ${lx(y, -1)} ${y} L ${lx(y, 1)} ${y}`} stroke={INK} strokeWidth={12} />
          <path d={`M ${lx(y, -1)} ${y} L ${lx(y, 1)} ${y}`} stroke="#b2b8bf" strokeWidth={7} />
        </g>
      ))}
    </g>
  );
  return (
    <AbsoluteFill>
      <HouseScene f={0} cam={CAM0} blocked debrisX0={640} front={
        <g>
          {ladder}
          {/* the bucket on its ladder hook, holding the cleared debris */}
          <g transform={`translate(${lx(RUNGS[3], -1) - 48} ${RUNGS[3] + 10})`}>
            <path d="M 36 -10 L 28 -40 L 0 -60" stroke="#6a7178" strokeWidth={5} fill="none" />
            <path d="M -40 0 L 40 0 L 32 70 L -32 70 Z" fill="#137dc1" stroke={INK} strokeWidth={3.5} />
            <path d="M -40 0 Q 0 -50 40 0" stroke={INK} strokeWidth={4} fill="none" />
            {[[-22, -6, -20, "#5f7f2a"], [0, -10, 30, "#b5752f"], [20, -4, -40, "#8f5a24"], [-6, 2, 60, "#c99a3b"]].map(([x, y, a, c], i) => (
              <path key={i} transform={`translate(${x} ${y}) rotate(${a})`} d="M -14 0 Q 0 -10 14 0 Q 0 10 -14 0 Z" fill={c as string} stroke="#3f2a14" strokeWidth={1.6} />
            ))}
          </g>
          <Roofer x={LADDER.cxTop + 4} feetY={feetY} />
          {/* a handful of debris lifted from the gutter, a little falling into the bucket */}
          {[[0, -26, "#5f7f2a"], [14, -34, "#b5752f"], [-10, -40, "#8f5a24"]].map(([dx, dy, c], i) => (
            <path key={i} transform={`translate(${LADDER.cxTop + 84 + Number(dx)} ${handY + 20 + Number(dy)}) rotate(${i * 40})`} d="M -14 0 Q 0 -10 14 0 Q 0 10 -14 0 Z" fill={c as string} stroke="#3f2a14" strokeWidth={1.6} />
          ))}
          {/* the cleared stretch of gutter shines */}
          <path d={`M ${GUTTER.x0 + 30} ${GUTTER.top + 8} H 600`} stroke="#c9d3db" strokeWidth={3} opacity={0.8} />
          {/* the presenter foots the ladder: one foot on the bottom rung, a hand on the stile */}
          <Presenter x={760} y={1690} scale={0.62} face={FACES.talking}
            pose={{ ...POSES.stand, armR: [-14, -20], handR: "grip", legR: [-35, -9], legL: [4, 1], head: -4 }} />
          {/* safety labels */}
          <Label x={600} y={650} to={[lx(STAY_Y, 1) + 70, STAY_Y]} text="Stand-off keeps it off the gutter" w={450} />
          <Label x={30} y={1100} to={[LADDER.cxTop - 45 + 4, feetY - 640 * 0.45]} text="Three points of contact" w={330} />
          <Label x={40} y={1600} to={[lx(LADDER.bot, -1), LADDER.bot]} text="Firm, level base" w={250} />
          <Label x={690} y={1790} to={[lx(RUNGS[14], 1) + 10, RUNGS[14] + 6]} text="Ladder footed" w={230} />
        </g>
      } />
      <div style={{ position: "absolute", left: 60, right: 60, top: 150, display: "flex", justifyContent: "center" }}>
        <div style={{ background: "rgba(11,21,33,0.82)", color: WHITE, fontFamily: FONT, fontWeight: 800, fontSize: 48,
          lineHeight: 1.18, padding: "18px 30px", borderRadius: 18, textAlign: "center", borderBottom: `6px solid ${BLUE}` }}>
          A professional gutter clean, done safely.
        </div>
      </div>
    </AbsoluteFill>
  );
};
