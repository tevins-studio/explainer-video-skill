import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { FACES, POSES, Presenter } from "./Presenter";
import { HouseScene, GUTTER, CAM0 } from "./House";
import { BLUE, FONT, NAVY, WHITE } from "./brand";

const INK = "#262a33";

/** Character design sheet, 1080 x 1920. */
export const DesignSheet: React.FC = () => (
  <AbsoluteFill style={{ background: "#eef1f5" }}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <rect width={1080} height={210} fill={NAVY} />
      <text x={60} y={110} fontFamily={FONT} fontWeight={800} fontSize={54} fill={WHITE}>Presenter — character design</text>
      <text x={60} y={160} fontFamily={FONT} fontSize={28} fill="#b9c6d8">Roofs of London · navy quarter-zip · logo on the left chest</text>
      <rect x={60} y={180} width={140} height={8} rx={4} fill={BLUE} />
      {/* full figure, hero pose */}
      <Presenter x={395} y={1360} scale={0.94} pose={{ ...POSES.welcome, armR: [-22, -58] }} face={FACES.friendly} />
      <text x={340} y={1430} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={26} fill="#5a6475">full figure · about six heads tall</text>
      {/* logo detail: a close-up of the embroidery on the fabric */}
      <rect x={640} y={270} width={380} height={260} rx={18} fill="#1b2b45" stroke="#cfd6df" strokeWidth={3} />
      <svg x={642} y={272} width={376} height={256} viewBox="-20 -810 176 120">
        <Presenter x={0} y={0} pose={POSES.stand} face={FACES.friendly} />
      </svg>
      <rect x={640} y={270} width={380} height={260} rx={18} fill="none" stroke="#cfd6df" strokeWidth={3} />
      <text x={830} y={562} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={22} fill="#5a6475">embroidered logo · close-up</text>
      {/* second pose */}
      <Presenter x={830} y={1360} scale={0.6} pose={POSES.pointUp} face={FACES.explaining} />
      <text x={830} y={1430} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={26} fill="#5a6475">pointing out</text>
      {/* expressions */}
      <rect x={0} y={1480} width={1080} height={440} fill="#e2e7ee" />
      <text x={60} y={1540} fontFamily={FONT} fontWeight={800} fontSize={32} fill={INK}>Expressions</text>
      {(["friendly", "talking", "explaining", "concerned", "surprised", "happy"] as const).map((k, i) => (
        <g key={k}>
          <svg x={30 + i * 172} y={1560} width={172} height={300} viewBox="-150 -1180 300 520">
            <Presenter x={0} y={0} pose={POSES.stand} face={FACES[k]} />
          </svg>
          <text x={116 + i * 172} y={1890} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={22} fill="#5a6475">{k}</text>
        </g>
      ))}
    </svg>
  </AbsoluteFill>
);

/** Frame 1: the presenter outside a typical British house, introducing blocked gutters. */
export const Frame1: React.FC = () => (
  <AbsoluteFill>
    <HouseScene f={0} cam={CAM0} blocked front={
      <g>
        <Presenter x={800} y={1690} scale={0.7} pose={POSES.pointUp} face={FACES.explaining} />
      </g>
    } />
    <div data-caption="1" style={{ position: "absolute", left: 60, right: 60, top: 150, display: "flex", justifyContent: "center" }}>
      <div style={{ background: "rgba(11,21,33,0.82)", color: WHITE, fontFamily: FONT, fontWeight: 800, fontSize: 50,
        lineHeight: 1.18, padding: "18px 30px", borderRadius: 18, textAlign: "center", borderBottom: `6px solid ${BLUE}` }}>
        Blocked gutters cause more damage than you think.
      </div>
    </div>
  </AbsoluteFill>
);
export { GUTTER };

/** Frame 10: back to the start: the same presenter, the same house, the same spot as frame 1,
 *  now turning to the solution with a friendly, open gesture. The gutter is still blocked: it is
 *  cleaned in frame 11. */
export const Frame10: React.FC = () => (
  <AbsoluteFill>
    <HouseScene f={0} cam={CAM0} blocked front={
      <g>
        <Presenter x={800} y={1690} scale={0.7} pose={{ ...POSES.welcome, armR: [-24, -64] }} face={FACES.happy} />
      </g>
    } />
    <div data-caption="1" style={{ position: "absolute", left: 60, right: 60, top: 150, display: "flex", justifyContent: "center" }}>
      <div style={{ background: "rgba(11,21,33,0.82)", color: WHITE, fontFamily: FONT, fontWeight: 800, fontSize: 50,
        lineHeight: 1.18, padding: "18px 30px", borderRadius: 18, textAlign: "center", borderBottom: `6px solid ${BLUE}` }}>
        The good news? It's easy to prevent.
      </div>
    </div>
  </AbsoluteFill>
);
