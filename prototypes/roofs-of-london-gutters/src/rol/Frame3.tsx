import React from "react";
import { useVideo, easeOut } from "./VideoCtx";
import { AbsoluteFill } from "remotion";
import { HouseScene, GUTTER, DOWNPIPE, CAM0 } from "./House";
import { FACES, POSES, Presenter } from "./Presenter";
import { BLUE, FONT, WHITE } from "./brand";

/** Frame 3: heavy rain on the same house. The blocked gutter cannot carry the water to the
 *  downpipe, so it spills over the front lip in curtains, splashes on the ground and soaks the
 *  wall. The presenter, under an umbrella, points it out with concern. */

const rnd = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
const GROUND = 1470;

/** a curtain of water pouring over the gutter lip at x, width w, falling to the ground */
const Spill: React.FC<{ x: number; w: number; i: number; land?: number }> = ({ x, w, i, land = GROUND }) => {
  const { f } = useVideo();
  const top = GUTTER.top + 4;
  const bow = 22 + rnd(i) * 14; // water leaves the lip with a little forward throw
  const d = `M ${x - w / 2} ${top} Q ${x - w / 2 + bow * 0.2} ${top + 30} ${x - w * 0.42 + bow} ${top + 120} L ${x - w * 0.35 + bow} ${land}
    L ${x + w * 0.35 + bow} ${land} L ${x + w * 0.42 + bow} ${top + 120} Q ${x + w / 2 + bow * 0.2} ${top + 30} ${x + w / 2} ${top} Z`;
  return (
    <g>
      <path d={d} fill="#bcdff2" opacity={0.55} />
      {Array.from({ length: 5 }, (_, k) => {
        const xx = x - w * 0.36 + (k / 4) * w * 0.72 + bow;
        return <path key={k} d={`M ${xx - bow + (k - 2) * 2} ${top + 10} Q ${xx - bow * 0.3} ${top + 60} ${xx} ${top + 140} L ${xx + (rnd(i + k) - 0.5) * 8} ${land - 10}`}
          stroke="#eef8fd" strokeWidth={2.4 + rnd(i * 3 + k) * 2} fill="none" opacity={0.85} strokeDasharray={`${40 + rnd(k + i) * 60} ${10 + rnd(k) * 20}`} strokeDashoffset={-f * (14 + k * 2)} />;
      })}
      {/* splash where it lands */}
      <ellipse cx={x + bow} cy={land + 6} rx={w * 0.9} ry={12} fill="#cfe7f4" opacity={0.55} />
      {Array.from({ length: 8 }, (_, k) => {
        const a = -160 + k * 20;
        const r = 20 + rnd(i + k * 7) * 30;
        const sx = x + bow + Math.cos((a * Math.PI) / 180) * r;
        const sy = land + Math.sin((a * Math.PI) / 180) * r * 0.8;
        return <path key={`s${k}`} d={`M ${sx} ${sy} q 3 -6 0 -12 q -3 6 0 12 Z`} fill="#e6f4fb" stroke="#7fb0cc" strokeWidth={1.4} />;
      })}
    </g>
  );
};

export const Frame3: React.FC = () => {
  const { f } = useVideo();
  const spills = [
    { x: 190, w: 70 }, { x: 340, w: 90 }, { x: 500, w: 60 }, { x: 640, w: 110 }, { x: 800, w: 80 },
  ];
  const overlay = (
    <g>
      {/* the wall soaking up the overflow: dark wet streaks below the gutter */}
      {spills.map((s, i) => (
        <path key={`w${i}`} d={`M ${s.x - s.w * 0.7} 820 Q ${s.x - s.w * 0.8} 1000 ${s.x - s.w * 0.5} 1200 Q ${s.x - s.w * 0.4} 1350 ${s.x - s.w * 0.6} 1470 L ${s.x + s.w * 0.9} 1470 Q ${s.x + s.w * 0.8} 1300 ${s.x + s.w * 0.9} 1100 Q ${s.x + s.w * 1.0} 950 ${s.x + s.w * 0.7} 820 Z`}
          fill="#3a1a12" opacity={0.28} />
      ))}
      {/* the gutter brim-full: water standing level with the lip, spilling over the debris */}
      <rect x={GUTTER.x0 + 14} y={GUTTER.top - 6} width={GUTTER.x1 - GUTTER.x0 - 70} height={10} rx={5} fill="#a9d3ea" opacity={0.85} />
      {spills.map((s, i) => <Spill key={i} x={s.x} w={s.w} i={i} />)}
      {/* only a trickle reaches the downpipe at the end */}
      <path d={`M ${DOWNPIPE.x + 2} ${GUTTER.top + 30} q -3 12 0 22`} stroke="#bcdff2" strokeWidth={3} fill="none" />
    </g>
  );
  return (
    <AbsoluteFill style={{ background: "#5a6876" }}>
      <HouseScene f={0} cam={CAM0} blocked rainK={1} overlay={overlay} front={
        <g>
      {/* puddles spreading on the lawn and the path */}
      {[[180, 1590, 110], [430, 1560, 90], [660, 1600, 70], [300, 1660, 80]].map(([px, py, rw], i) => (
        <g key={`p${i}`}>
          <ellipse cx={px} cy={py} rx={rw} ry={18} fill="#8fb8cf" opacity={0.75} />
          <ellipse cx={px} cy={py} rx={rw * 0.5} ry={8} fill="none" stroke="#e6f4fb" strokeWidth={2.4} opacity={0.8} />
          <ellipse cx={px - rw * 0.4} cy={py + 4} rx={rw * 0.25} ry={5} fill="none" stroke="#e6f4fb" strokeWidth={2} opacity={0.6} />
        </g>
      ))}
          {/* the presenter under an umbrella, pointing at the overflow */}
          <Presenter x={790} y={1700} scale={0.66} face={FACES.concerned}
            pose={{ ...POSES.pointUp, armR: [-18, 168], handR: "grip", armL: [132, 146], head: 6 }}
            holdR={(w) => (
              <g>
                <path d={`M ${w[0]} ${w[1] + 30} L ${w[0]} ${w[1] - 330}`} stroke="#262a33" strokeWidth={10} strokeLinecap="round" />
                <path d={`M ${w[0]} ${w[1] + 30} q 0 26 -20 26 q -16 0 -16 -14`} stroke="#262a33" strokeWidth={10} fill="none" strokeLinecap="round" />
                <path d={`M ${w[0] - 260} ${w[1] - 230} Q ${w[0] - 240} ${w[1] - 440} ${w[0]} ${w[1] - 450} Q ${w[0] + 240} ${w[1] - 440} ${w[0] + 260} ${w[1] - 230}
                  Q ${w[0] + 195} ${w[1] - 262} ${w[0] + 130} ${w[1] - 230} Q ${w[0] + 65} ${w[1] - 262} ${w[0]} ${w[1] - 230} Q ${w[0] - 65} ${w[1] - 262} ${w[0] - 130} ${w[1] - 230}
                  Q ${w[0] - 195} ${w[1] - 262} ${w[0] - 260} ${w[1] - 230} Z`} fill="#137dc1" stroke="#262a33" strokeWidth={5} strokeLinejoin="round" />
                <path d={`M ${w[0]} ${w[1] - 450} Q ${w[0] - 70} ${w[1] - 340} ${w[0] - 130} ${w[1] - 232} M ${w[0]} ${w[1] - 450} Q ${w[0] + 70} ${w[1] - 340} ${w[0] + 130} ${w[1] - 232} M ${w[0]} ${w[1] - 450} L ${w[0]} ${w[1] - 232}`}
                  stroke="#0f5f96" strokeWidth={4} fill="none" />
                <path d={`M ${w[0] - 200} ${w[1] - 330} Q ${w[0] - 150} ${w[1] - 420} ${w[0] - 40} ${w[1] - 440}`} stroke="#5fb0e6" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.7} />
                <rect x={w[0] - 6} y={w[1] - 476} width={12} height={28} rx={4} fill="#262a33" />
                {/* drips off the umbrella edge */}
                {[-250, -130, 0, 130, 250].map((dx, k) => <path key={k} d={`M ${w[0] + dx} ${w[1] - 226 + k * 3} q 4 10 0 16 q -4 -6 0 -16 Z`} fill="#cfe7f4" stroke="#7fb0cc" strokeWidth={1.5} />)}
              </g>
            )} />
          {/* heavy rain across the whole frame */}
          {Array.from({ length: 260 }, (_, i) => {
            const x = rnd(i) * 1200 - 60;
            const y = ((rnd(i + 500) * 2000 + f * (46 + rnd(i + 7) * 14)) % 2000) - 60;
            const l = 40 + rnd(i + 900) * 50;
            return <path key={`r${i}`} d={`M ${x} ${y} l ${-l * 0.22} ${l}`} stroke="#dbeaf3" strokeWidth={rnd(i + 3) > 0.7 ? 3 : 2} opacity={0.55} strokeLinecap="round" />;
          })}
          <rect x={0} y={0} width={1080} height={1920} fill="#1d2a38" opacity={0.18} />
        </g>
      } />
      <div data-caption="1" style={{ position: "absolute", left: 60, right: 60, top: 120, display: "flex", justifyContent: "center" }}>
        <div style={{ background: "rgba(11,21,33,0.85)", color: WHITE, fontFamily: FONT, fontWeight: 800, fontSize: 50,
          lineHeight: 1.18, padding: "18px 30px", borderRadius: 18, textAlign: "center", borderBottom: `6px solid ${BLUE}` }}>
          When it rains, the water has nowhere to go.
        </div>
      </div>
    </AbsoluteFill>
  );
};
