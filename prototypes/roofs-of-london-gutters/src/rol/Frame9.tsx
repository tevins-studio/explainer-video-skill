import React from "react";
import { useVideo, easeOut } from "./VideoCtx";
import { AbsoluteFill } from "remotion";
import { HouseScene, CAM0 } from "./House";
import { FACES, POSES, Presenter } from "./Presenter";
import { BLUE, FONT, NAVY, WHITE } from "./brand";

/** Frame 9: the consequences, weighed. A balance scale in front of the (softened) house: on the
 *  light, raised pan a routine gutter clean; on the heavy pan the repairs that neglect can lead
 *  to. No prices are given: the scale makes the comparison. The presenter points it out. */

const INK = "#262a33";
const PIV: [number, number] = [540, 720];
const TILT_MAX = 13; // degrees, the heavy side down
const ARM = 255;
const rad = (d: number) => (d * Math.PI) / 180;
const endAt = (s: -1 | 1, tilt: number): [number, number] => [PIV[0] + s * ARM * Math.cos(rad(tilt)), PIV[1] + s * ARM * Math.sin(rad(tilt))];

const Block: React.FC<{ y: number; w: number; text: string; c: string; icon: React.ReactNode }> = ({ y, w, text, c, icon }) => (
  <g transform={`translate(0 ${y})`}>
    <rect x={-w / 2} y={-62} width={w} height={62} rx={10} fill={c} stroke={INK} strokeWidth={3.5} />
    <rect x={-w / 2 + 4} y={-58} width={w - 8} height={12} rx={6} fill="#ffffff" opacity={0.18} />
    <g transform={`translate(${-w / 2 + 34} -31)`}>{icon}</g>
    <text x={-w / 2 + 64} y={-21} fontFamily={FONT} fontWeight={800} fontSize={25} fill={WHITE}>{text}</text>
  </g>
);

const I = {
  scaffold: <g stroke={WHITE} strokeWidth={3.5} fill="none" strokeLinecap="round"><path d="M -14 16 V -16 M 14 16 V -16 M -14 -6 H 14 M -14 8 H 14 M -14 -6 L 14 8" /></g>,
  board: <g><rect x={-18} y={-8} width={36} height={16} rx={2} fill="#e8d5b0" stroke={WHITE} strokeWidth={2.5} /><path d="M -10 -8 l 4 16 M 4 -8 l -3 16" stroke="#6b4a26" strokeWidth={2.5} /></g>,
  timber: <g><rect x={-18} y={-7} width={36} height={14} rx={2} fill="#c99a5c" stroke={WHITE} strokeWidth={2.5} /><path d="M -12 0 h 24" stroke="#7a5a32" strokeWidth={2} /></g>,
  brick: <g stroke={WHITE} strokeWidth={2.5} fill="#b85e44"><rect x={-18} y={-12} width={22} height={10} /><rect x={6} y={-12} width={12} height={10} /><rect x={-18} y={2} width={10} height={10} /><rect x={-6} y={2} width={24} height={10} /></g>,
  damp: <g><path d="M 0 -16 Q 13 2 0 14 Q -13 2 0 -16 Z" fill="#9fd0ec" stroke={WHITE} strokeWidth={2.5} /></g>,
};

export const Frame9: React.FC = () => {
  const v = useVideo();
  // in the video the beam starts level and drops as the repairs land, with a small overshoot
  const k = v.inVideo ? Math.min(1.08, easeOut((v.local - 14) / 22) * 1.08 - Math.max(0, (v.local - 40) / 20) * 0.08) : 1;
  const TILT = TILT_MAX * Math.max(0, k);
  const L = endAt(-1, TILT), R = endAt(1, TILT);
  const pan = (p: [number, number], w: number, k: string) => (
    <g key={k}>
      <path d={`M ${p[0]} ${p[1]} L ${p[0] - w / 2} ${p[1] + 150} M ${p[0]} ${p[1]} L ${p[0] + w / 2} ${p[1] + 150}`} stroke="#c9a34a" strokeWidth={5} />
      <circle cx={p[0]} cy={p[1]} r={12} fill="#e0bf63" stroke={INK} strokeWidth={3} />
      <path d={`M ${p[0] - w / 2 - 10} ${p[1] + 150} L ${p[0] + w / 2 + 10} ${p[1] + 150} Q ${p[0] + w / 2 - 10} ${p[1] + 190} ${p[0]} ${p[1] + 192} Q ${p[0] - w / 2 + 10} ${p[1] + 190} ${p[0] - w / 2 - 10} ${p[1] + 150} Z`}
        fill="#e0bf63" stroke={INK} strokeWidth={4} />
    </g>
  );
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      {/* the same house, softened and dimmed behind */}
      <div style={{ position: "absolute", inset: 0, filter: "blur(7px)", transform: "scale(1.04)" }}>
        <HouseScene f={0} cam={CAM0} blocked />
      </div>
      <AbsoluteFill style={{ background: "rgba(11,21,33,0.62)" }} />
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        {/* the scale: stand, beam, pans */}
        <path d={`M ${PIV[0] - 130} 1500 L ${PIV[0] + 130} 1500 L ${PIV[0] + 90} 1460 L ${PIV[0] - 90} 1460 Z`} fill="#c9a34a" stroke={INK} strokeWidth={4} />
        <rect x={PIV[0] - 14} y={PIV[1]} width={28} height={762} fill="#e0bf63" stroke={INK} strokeWidth={4} />
        <path d={`M ${L[0]} ${L[1]} L ${R[0]} ${R[1]}`} stroke={INK} strokeWidth={26} strokeLinecap="round" />
        <path d={`M ${L[0]} ${L[1]} L ${R[0]} ${R[1]}`} stroke="#e0bf63" strokeWidth={18} strokeLinecap="round" />
        <circle cx={PIV[0]} cy={PIV[1]} r={26} fill="#c9a34a" stroke={INK} strokeWidth={4} />
        <path d={`M ${PIV[0]} ${PIV[1] - 26} L ${PIV[0] - 18} ${PIV[1] - 70} L ${PIV[0] + 18} ${PIV[1] - 70} Z`} fill="#c9a34a" stroke={INK} strokeWidth={3.5} />
        {pan(L, 230, "l")}
        {pan(R, 280, "r")}
        {/* light side: a routine gutter clean, a bucket of leaves and a pair of gloves */}
        <g transform={`translate(${L[0]} ${L[1] + 150})`}>
          <path d="M -46 -84 L 46 -84 L 38 -4 L -38 -4 Z" fill={BLUE} stroke={INK} strokeWidth={4} />
          <path d="M -46 -84 Q 0 -150 46 -84" stroke={INK} strokeWidth={5} fill="none" />
          {[[-26, -92, -20], [-4, -98, 30], [20, -92, -40], [6, -86, 70], [-18, -84, 10]].map(([x, y, a], i) => (
            <path key={i} transform={`translate(${x} ${y}) rotate(${a})`} d="M -16 0 Q 0 -12 16 0 Q 0 12 -16 0 Z" fill={["#b5752f", "#8f5a24", "#c99a3b", "#5f7f2a", "#a0612a"][i]} stroke="#3f2a14" strokeWidth={2} />
          ))}
          <path d="M 50 -4 q 10 -30 30 -26 q 14 4 10 26 Z" fill="#f2c94c" stroke={INK} strokeWidth={3} />
        </g>
        <g transform={`translate(${L[0]} ${L[1] - 70})`}>
          <rect x={-150} y={-50} width={300} height={92} rx={18} fill="#123a28" stroke="#3fbf7a" strokeWidth={4} />
          <text x={0} y={-12} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={30} fill={WHITE}>Routine</text>
          <text x={0} y={26} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={30} fill={WHITE}>gutter clean</text>
        </g>
        {/* heavy side: the repairs that neglect can lead to, stacked */}
        <g transform={`translate(${R[0]} ${R[1] + 150})`}>
          <Block y={0} w={380} text="Damp & redecoration" c="#3b6d8f" icon={I.damp} />
          <Block y={-66} w={350} text="Brickwork repairs" c="#8f4a36" icon={I.brick} />
          <Block y={-132} w={330} text="Timber repairs" c="#8a6a3a" icon={I.timber} />
          <Block y={-198} w={350} text="Fascias & soffits" c="#6b6f76" icon={I.board} />
          <Block y={-264} w={330} text="Access & scaffold" c="#4a525c" icon={I.scaffold} />
        </g>
        <g transform={`translate(${R[0]} ${R[1] - 410})`}>
          <rect x={-180} y={-50} width={360} height={92} rx={18} fill="#3d1611" stroke="#e5533d" strokeWidth={4} />
          <text x={0} y={-12} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={30} fill={WHITE}>Repairs after</text>
          <text x={0} y={26} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={30} fill={WHITE}>years of neglect</text>
        </g>
        {/* the presenter, front left, pointing up at the heavy side */}
        <Presenter x={210} y={1900} scale={0.6} face={FACES.concerned} pose={{ ...POSES.pointUp, armL: [125, 140], head: 4 }} />
      </svg>
      <div data-caption="1" style={{ position: "absolute", left: 60, right: 60, top: 110, display: "flex", justifyContent: "center" }}>
        <div style={{ background: "rgba(5,10,18,0.9)", color: WHITE, fontFamily: FONT, fontWeight: 800, fontSize: 46,
          lineHeight: 1.2, padding: "16px 28px", borderRadius: 18, textAlign: "center", borderBottom: `6px solid ${BLUE}` }}>
          Repairs can cost far more than routine gutter maintenance.
        </div>
      </div>
    </AbsoluteFill>
  );
};
