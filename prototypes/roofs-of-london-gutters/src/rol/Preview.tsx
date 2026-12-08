import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { KeylineDefs, Stickman } from "../stick/Stickman";
import type { Mood, Talk } from "../stick/Stickman";
import { POINT_UP, STAND, WAVE, mix, tweak, walk } from "../stick/poses";
import { HouseScene, GUTTER, Layer } from "./House";
import type { Cam } from "./House";
import { EavesCutaway } from "./Cutaway";
import { PRESENTER } from "./brand";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
const ramp = (f: number, a: number, b: number) => ease(clamp((f - a) / (b - a)));
const blink = (f: number) => [40, 118, 170].some((s) => f >= s && f < s + 4);

/** The presenter in front of the house, framed for a vertical short. */
const Presenter: React.FC<{ f: number; x: number; pose: Parameters<typeof Stickman>[0]["pose"]; mood: Mood; talk: Talk; look: [number, number]; cam: Cam }> = ({ f, x, pose, mood, talk, look, cam }) => (
  <Layer cam={cam} depth={1}>
    <g filter="url(#keyline)">
      <Stickman d={PRESENTER} x={x} y={1880} scale={2.15} pose={pose} mood={mood} talk={talk} blink={blink(f)} look={look} face={-1} turn={0.15} />
    </g>
  </Layer>
);

export const PreviewPresenter: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <HouseScene f={f} front={
        <g>
          <KeylineDefs />
          <Presenter f={f} x={790} pose={tweak(POINT_UP, { ra: [140, 20], tilt: -8 })} mood="happy" talk="open" look={[0.6, -0.8]} cam={{ x: 0, y: 0, z: 1 }} />
        </g>
      } />
    </AbsoluteFill>
  );
};

export const PreviewCutaway: React.FC = () => {
  const f = useCurrentFrame();
  return <AbsoluteFill><EavesCutaway f={f + 40} build={1} flow="good" /></AbsoluteFill>;
};

/** 6 s: walk in, wave and talk, point at the gutter, push in, cut to the cutaway as it builds. */
export const PreviewClip: React.FC = () => {
  const f = useCurrentFrame();
  const WALK_END = 26;
  const x = interpolate(f, [0, WALK_END], [1260, 790], { extrapolateRight: "clamp" });
  let pose = f < WALK_END ? walk(f * 0.3) : STAND;
  pose = mix(pose, tweak(WAVE, { ra: [122, 48 + 26 * Math.sin(f * 0.45)] }), ramp(f, WALK_END, WALK_END + 6) * (f < 56 ? 1 : 0));
  pose = mix(pose, tweak(POINT_UP, { ra: [140, 20], tilt: -8 }), ramp(f, 56, 64));
  const mood: Mood = f < WALK_END ? "smile" : f < 56 ? "happy" : "curious";
  const talk: Talk = f >= WALK_END + 2 && f < 92 ? (Math.floor(f / 4) % 3 === 0 ? "closed" : Math.floor(f / 4) % 3 === 1 ? "open" : "wide") : "closed";
  const look: [number, number] = f < 56 ? [0, 0] : [0.6, -0.8];
  const push = ramp(f, 70, 104);
  const cam: Cam = { x: (GUTTER.x0 + 200 - 540) * push, y: (GUTTER.top - 960) * push, z: 1 + 1.6 * push };
  const cut = f >= 104;
  const build = clamp((f - 110) / 50);
  const flash = interpolate(f, [100, 104, 112], [0, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ background: "#0b1521" }}>
      {!cut && (
        <HouseScene f={f} cam={cam} front={<g><KeylineDefs /><Presenter f={f} x={x} pose={pose} mood={mood} talk={talk} look={look} cam={cam} /></g>} />
      )}
      {cut && <EavesCutaway f={f} build={build} flow={f > 150 ? "good" : "none"} labels={1} />}
      <AbsoluteFill style={{ background: "#ffffff", opacity: flash }} />
    </AbsoluteFill>
  );
};
