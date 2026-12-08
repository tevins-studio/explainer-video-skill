import React from "react";
import { staticFile } from "remotion";
import { useVideo } from "./VideoCtx";

/** The Roofs of London presenter: one fixed design, posed in code, so he is identical in every
 *  frame. A friendly professional in his thirties: short brown side-parted hair, navy quarter-zip
 *  with the supplied logo small on his left chest, charcoal work trousers, tan work boots.
 *  Natural cartoon proportions: about six heads tall. Local space: origin on the ground between
 *  the feet, y down, facing the viewer. Angles: 0 = pointing straight down, + = towards the
 *  viewer's right, absolute (not relative to the parent limb). */

const LINE = "#262a33"; // a soft near-black for every outline: refined, never heavy
const SKIN = "#f0c7a3";
const SKIN_SH = "#d9a681";
const SKIN_LIP = "#c9826c";
const HAIR = "#5b3a26";
const HAIR_SH = "#432a1b";
const HAIR_HI = "#7a5136";
const NAVY = "#1b2b45";
const NAVY_SH = "#13203a";
const NAVY_HI = "#2a3f62";
const ZIP = "#b8bec7";
const TROUSER = "#3f434b";
const TROUSER_SH = "#2f333a";
const BOOT = "#a8723e";
const BOOT_SH = "#83562c";
const SOLE = "#3b2e24";
const IRIS = "#5a7a3a";

type P = [number, number];
const rad = (d: number) => (d * Math.PI) / 180;
const step = (p: P, a: number, l: number): P => [p[0] + Math.sin(rad(a)) * l, p[1] + Math.cos(rad(a)) * l];
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

export type HandShape = "open" | "point" | "grip" | "thumb" | "relaxed";
export type Mouth = "smile" | "grin" | "talk" | "wide" | "o" | "concern" | "flat" | "smirk";
export type Face = {
  brow: [number, number]; // lift per brow (his right = viewer's left, his left)
  browTilt: [number, number]; // + = inner end up (worry)
  lid: number; // 0 open .. 1 closed (upper lid)
  look: P; // pupils, -1..1
  mouth: Mouth;
  open?: number; // 0..1 extra opening for talking
};
export const FACES: Record<string, Face> = {
  neutral: { brow: [0, 0], browTilt: [0, 0], lid: 0.12, look: [0, 0], mouth: "smile" },
  friendly: { brow: [3, 3], browTilt: [-2, -2], lid: 0.08, look: [0, 0], mouth: "grin" },
  talking: { brow: [4, 2], browTilt: [0, -2], lid: 0.1, look: [0, 0], mouth: "talk", open: 0.6 },
  explaining: { brow: [6, 1], browTilt: [2, -4], lid: 0.1, look: [0.6, -0.2], mouth: "talk", open: 0.45 },
  concerned: { brow: [3, 3], browTilt: [10, 10], lid: 0.16, look: [0, 0.1], mouth: "concern" },
  surprised: { brow: [10, 10], browTilt: [3, 3], lid: 0, look: [0, 0], mouth: "o" },
  confident: { brow: [2, 5], browTilt: [-4, 2], lid: 0.2, look: [0, 0], mouth: "smirk" },
  happy: { brow: [5, 5], browTilt: [-2, -2], lid: 0.05, look: [0, 0], mouth: "wide" },
};

export type Pose = {
  armR: [number, number]; // his right arm (viewer's left): upper, fore
  armL: [number, number]; // his left arm (viewer's right)
  handR: HandShape;
  handL: HandShape;
  legR: [number, number]; // thigh, shin
  legL: [number, number];
  head: number; // tilt, degrees
  lean: number; // whole upper body, degrees
};
export const POSES: Record<string, Pose> = {
  stand: { armR: [-7, -3], armL: [7, 3], handR: "relaxed", handL: "relaxed", legR: [-2, -1], legL: [2, 1], head: 0, lean: 0 },
  welcome: { armR: [-28, -70], armL: [7, 3], handR: "open", handL: "relaxed", legR: [-3, -1], legL: [3, 1], head: -3, lean: 0 },
  present: { armR: [-7, -3], armL: [38, 100], handR: "relaxed", handL: "open", legR: [-3, -1], legL: [3, 1], head: 4, lean: 1 },
  pointUp: { armR: [-7, -3], armL: [150, 168], handR: "relaxed", handL: "point", legR: [-3, -1], legL: [4, 2], head: 6, lean: 2 },
  explain: { armR: [-26, -95], armL: [24, 92], handR: "open", handL: "open", legR: [-3, -1], legL: [3, 1], head: -2, lean: 0 },
  thumbsUp: { armR: [-7, -3], armL: [20, 150], handR: "relaxed", handL: "thumb", legR: [-3, -1], legL: [3, 1], head: 4, lean: 0 },
};

// ------------------------------------------------------------------ shapes

/** A tapered limb from a to b: a soft outline, a fill and a shadow band on the right side. */
const Limb: React.FC<{ a: P; b: P; wa: number; wb: number; fill: string; shade: string; hi?: string; joints?: boolean }> = ({ a, b, wa, wb, fill, shade, hi, joints = false }) => {
  const dx = b[0] - a[0], dy = b[1] - a[1];
  const L = Math.hypot(dx, dy) || 1;
  const nx = -dy / L, ny = dx / L;
  const poly = (o0: number, o1: number, w0: number, w1: number) => {
    const p = (q: P, o: number, w: number, s: number): string => `${q[0] + nx * (o + s * w)} ${q[1] + ny * (o + s * w)}`;
    return `M ${p(a, o0, w0 / 2, 1)} L ${p(b, o1, w1 / 2, 1)} L ${p(b, o1, w1 / 2, -1)} L ${p(a, o0, w0 / 2, -1)} Z`;
  };
  // the shadow side faces +x (light from the upper left)
  const side = nx >= 0 ? 1 : -1;
  return (
    <g>
      <path d={poly(0, 0, wa, wb)} fill={fill} stroke={LINE} strokeWidth={3.5} strokeLinejoin="round" />
      <path d={poly(side * wa * 0.3, side * wb * 0.3, wa * 0.36, wb * 0.36)} fill={shade} />
      {hi && <path d={poly(-side * wa * 0.28, -side * wb * 0.28, wa * 0.12, wb * 0.12)} fill={hi} opacity={0.7} />}
      {joints && <circle cx={a[0]} cy={a[1]} r={wa / 2 - 2} fill={fill} />}
    </g>
  );
};

/** A hand at the wrist, pointing along angle a. mirror = his left hand. */
const Hand: React.FC<{ at: P; a: number; shape: HandShape; mirror?: boolean; s?: number }> = ({ at, a, shape, mirror = false, s = 1 }) => {
  const st = { stroke: LINE, strokeWidth: 3, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
  const finger = (x: number, len: number, ang = 0, w = 11) => (
    <g transform={`translate(${x} 34) rotate(${ang})`}>
      <rect x={-w / 2} y={-4} width={w} height={len} rx={w / 2} fill={SKIN} {...st} />
      <path d={`M ${-w / 2 + 2} ${len * 0.55} H ${w / 2 - 2}`} stroke={SKIN_SH} strokeWidth={1.6} />
    </g>
  );
  const thumbX = mirror ? -1 : 1;
  return (
    <g transform={`translate(${at[0]} ${at[1]}) rotate(${-a}) scale(${(mirror ? -1 : 1) * s} ${s})`}>
      {shape === "open" && <>{finger(-14, 36, 8)}{finger(-4, 40, 2)}{finger(6, 39, -3)}{finger(15, 33, -9, 10)}</>}
      {shape === "point" && <>{finger(-6, 46, 0)}</>}
      {shape === "relaxed" && <>{finger(-12, 26, 12)}{finger(-3, 30, 6)}{finger(6, 29, 0)}{finger(14, 24, -6, 10)}</>}
      <path d="M -20 4 Q -24 30 -14 40 Q 0 48 16 40 Q 24 30 20 4 Q 0 -4 -20 4 Z" fill={SKIN} {...st} />
      <path d="M 8 10 Q 16 26 12 38" stroke={SKIN_SH} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.8} />
      {(shape === "point" || shape === "grip") && (
        <path d="M -16 26 Q -18 40 -8 42 M -6 28 Q -8 44 2 44 M 4 28 Q 4 42 12 40" fill="none" {...st} strokeWidth={2.4} />
      )}
      {shape === "thumb" ? (
        <g>
          <path d="M -16 26 Q -18 40 -8 42 M -6 28 Q -8 44 2 44 M 4 28 Q 4 42 12 40" fill="none" {...st} strokeWidth={2.4} />
          <rect x={-30} y={-26} width={13} height={36} rx={6.5} fill={SKIN} {...st} transform="rotate(-8 -24 0)" />
        </g>
      ) : (
        <path d={`M ${-18 * thumbX * -1} 10 Q ${-30 * thumbX * -1} 18 ${-28 * thumbX * -1} 30 Q ${-24 * thumbX * -1} 34 ${-18 * thumbX * -1} 26`}
          fill={SKIN} {...st} transform={mirror ? "scale(-1 1)" : undefined} />
      )}
    </g>
  );
};

// ------------------------------------------------------------------ head

const HeadArt: React.FC<{ face: Face; blink?: boolean }> = ({ face, blink }) => {
  const st = { stroke: LINE, strokeWidth: 3.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
  const lid = blink ? 1 : face.lid;
  const eye = (cx: number, i: 0 | 1) => {
    const lx = face.look[0] * 4, ly = face.look[1] * 3;
    const lidY = -14 + 24 * lid;
    const id = `pe${i}`;
    return (
      <g key={i}>
        <defs><clipPath id={id}><ellipse cx={cx} cy={-2} rx={14} ry={12} /></clipPath></defs>
        <ellipse cx={cx} cy={-2} rx={14} ry={12} fill="#fffdf8" />
        <g clipPath={`url(#${id})`}>
          <circle cx={cx + lx} cy={-1 + ly} r={8.5} fill={IRIS} />
          <circle cx={cx + lx} cy={-1 + ly} r={4.6} fill="#1c1d1f" />
          <circle cx={cx + lx - 3} cy={-4 + ly} r={2.2} fill="#ffffff" />
          <rect x={cx - 20} y={-30} width={40} height={16 + 24 * lid} fill={SKIN} />
        </g>
        {/* upper lash line, a little heavier; a soft crease above */}
        <path d={`M ${cx - 15} ${lidY + 10} Q ${cx} ${lidY - 2} ${cx + 15} ${lidY + 10}`} fill="none" stroke={LINE} strokeWidth={4} strokeLinecap="round" />
        <path d={`M ${cx - 11} -18 Q ${cx} -23 ${cx + 11} -18`} fill="none" stroke={SKIN_SH} strokeWidth={2.4} strokeLinecap="round" />
        <path d={`M ${cx - 9} 10 Q ${cx} 12 ${cx + 9} 10`} fill="none" stroke={SKIN_SH} strokeWidth={2} strokeLinecap="round" />
      </g>
    );
  };
  const brow = (cx: number, i: 0 | 1) => {
    const side = i === 0 ? -1 : 1; // inner end is towards x = 0
    const y = -30 - face.brow[i];
    const tilt = face.browTilt[i] * -side;
    return (
      <path key={`b${i}`} transform={`rotate(${tilt} ${cx} ${y})`}
        d={`M ${cx - 17} ${y + 3} Q ${cx - 2} ${y - 6} ${cx + 17} ${y + 1} Q ${cx} ${y - 1} ${cx - 17} ${y + 3} Z`}
        fill={HAIR_SH} stroke={HAIR_SH} strokeWidth={5} strokeLinejoin="round" />
    );
  };
  const mouth = (() => {
    const o = face.open ?? 0;
    const y = 44;
    switch (face.mouth) {
      case "smile": return <path d={`M -20 ${y} Q 0 ${y + 12} 20 ${y - 2}`} fill="none" {...st} />;
      case "flat": return <path d={`M -14 ${y + 2} Q 0 ${y + 4} 14 ${y + 2}`} fill="none" {...st} />;
      case "smirk": return <path d={`M -16 ${y + 3} Q 2 ${y + 9} 20 ${y - 4}`} fill="none" {...st} />;
      case "concern": return <path d={`M -16 ${y + 6} Q 0 ${y - 2} 16 ${y + 6}`} fill="none" {...st} />;
      case "o": return (
        <g><ellipse cx={0} cy={y + 4} rx={9} ry={12} fill="#6b2a25" {...st} /><ellipse cx={0} cy={y + 10} rx={5} ry={4} fill="#e0857b" /></g>
      );
      default: {
        // grin / talk / wide: an open smile with teeth and a tongue
        const h = face.mouth === "wide" ? 22 : face.mouth === "grin" ? 15 : 10 + 12 * o;
        const w = face.mouth === "wide" ? 26 : 22;
        const d = `M ${-w} ${y - 2} Q 0 ${y + 2} ${w} ${y - 2} Q ${w * 0.8} ${y + h} 0 ${y + h + 2} Q ${-w * 0.8} ${y + h} ${-w} ${y - 2} Z`;
        return (
          <g>
            <defs><clipPath id="pm"><path d={d} /></clipPath></defs>
            <path d={d} fill="#6b2a25" />
            <g clipPath="url(#pm)">
              <rect x={-w} y={y - 6} width={w * 2} height={8.5} fill="#fffdf8" />
              <ellipse cx={0} cy={y + h + 2} rx={w * 0.55} ry={h * 0.38} fill="#e0857b" />
            </g>
            <path d={d} fill="none" {...st} />
          </g>
        );
      }
    }
  })();
  return (
    <g>
      {/* back hair and ears */}
      <path d="M -74 -30 Q -86 -110 -10 -122 Q 70 -128 80 -40 L 70 -20 L -66 -20 Z" fill={HAIR_SH} />
      {[-1, 1].map((s) => (
        <g key={s}>
          <ellipse cx={s * 72} cy={4} rx={14} ry={22} fill={SKIN} stroke={LINE} strokeWidth={3.5} />
          <path d={`M ${s * 72} -6 Q ${s * 78} 4 ${s * 72} 14`} stroke={SKIN_SH} strokeWidth={3} fill="none" strokeLinecap="round" />
        </g>
      ))}
      {/* the face: a soft egg with a defined jaw */}
      <path d="M -70 -30 Q -72 40 -42 72 Q -20 92 0 92 Q 20 92 42 72 Q 72 40 70 -30 Q 66 -96 0 -98 Q -66 -96 -70 -30 Z" fill={SKIN} stroke={LINE} strokeWidth={3.5} />
      {/* cheek and jaw shadow on the right */}
      <path d="M 70 -30 Q 72 40 42 72 Q 26 86 10 90 Q 44 60 52 10 Q 56 -30 50 -60 Q 66 -50 70 -30 Z" fill={SKIN_SH} opacity={0.75} />
      <ellipse cx={-38} cy={28} rx={13} ry={7} fill="#e8a088" opacity={0.35} />
      <ellipse cx={38} cy={28} rx={13} ry={7} fill="#e8a088" opacity={0.35} />
      {eye(-28, 0)}{eye(28, 1)}
      {brow(-28, 0)}{brow(28, 1)}
      {/* nose: a bridge line and a soft base */}
      <path d="M 4 -2 Q 10 18 12 26 Q 6 32 -4 30" fill="none" stroke={LINE} strokeWidth={3} strokeLinecap="round" />
      <path d="M -8 30 Q 0 35 8 31" fill="none" stroke={SKIN_SH} strokeWidth={3} strokeLinecap="round" />
      {mouth}
      <path d="M -8 74 Q 0 77 8 74" fill="none" stroke={SKIN_SH} strokeWidth={2.4} strokeLinecap="round" />
      {/* short side-parted hair with a soft quiff */}
      <path d="M -72 -26 Q -80 -98 -20 -112 Q 40 -126 74 -78 Q 84 -52 72 -24 Q 64 -58 40 -66 Q 10 -54 -18 -70 Q -30 -58 -48 -60 Q -64 -52 -72 -26 Z"
        fill={HAIR} stroke={LINE} strokeWidth={3.5} strokeLinejoin="round" />
      <path d="M -18 -70 Q -6 -96 30 -104 M -36 -64 Q -40 -88 -10 -104 M 40 -66 Q 60 -76 66 -92" stroke={HAIR_SH} strokeWidth={3.5} fill="none" strokeLinecap="round" />
      <path d="M -50 -84 Q -30 -102 0 -106" stroke={HAIR_HI} strokeWidth={5} fill="none" strokeLinecap="round" />
    </g>
  );
};

// ------------------------------------------------------------------ the figure

type Props = {
  x: number; y: number; scale?: number; pose?: Pose; face?: Face; blink?: boolean; bob?: number;
  /** a prop held in his right hand (the viewer's left): wrist position and forearm angle, in the body frame */
  holdR?: (wrist: P, ang: number) => React.ReactNode;
  holdBehindR?: (wrist: P, ang: number) => React.ReactNode;
};

export const Presenter: React.FC<Props> = (props) => {
  const v = useVideo();
  if (!v.inVideo) return <PresenterArt {...props} />;
  // in the video: lip-sync from the voice envelope, irregular blinks, breathing, small talking gestures
  const f = v.f;
  const talking = v.mouth > 0.1;
  const base = props.face ?? FACES.friendly;
  const face: Face = talking && base.mouth !== "o" ? { ...base, mouth: "talk", open: Math.min(1, v.mouth * 1.25) } : base;
  const blink = [0, 97, 211, 290, 403].some((s) => f % 431 >= s && f % 431 < s + 4);
  const pose0 = props.pose ?? POSES.stand;
  const g = talking ? 1 : 0.35;
  const pose: Pose = {
    ...pose0,
    armR: [pose0.armR[0] + g * 3 * Math.sin(f / 9), pose0.armR[1] + g * 4 * Math.sin(f / 7 + 1)],
    armL: [pose0.armL[0] + g * 3 * Math.sin(f / 10 + 2), pose0.armL[1] + g * 4 * Math.sin(f / 8)],
    head: pose0.head + 2.2 * Math.sin(f / 23) + (talking ? 1.2 * Math.sin(f / 5) : 0),
  };
  return <PresenterArt {...props} face={face} pose={pose} blink={blink} bob={(props.bob ?? 0) + 3 * Math.sin(f / 19)} />;
};

const PresenterArt: React.FC<Props> = ({ x, y, scale = 1, pose = POSES.stand, face = FACES.friendly, blink = false, bob = 0, holdR, holdBehindR }) => {
  const st = { stroke: LINE, strokeWidth: 3.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
  const hipY = -520;
  const hipR: P = [-44, hipY], hipL: P = [44, hipY];
  const THIGH = 252, SHIN = 236;
  const kneeR = step(hipR, pose.legR[0], THIGH), ankR = step(kneeR, pose.legR[1], SHIN);
  const kneeL = step(hipL, pose.legL[0], THIGH), ankL = step(kneeL, pose.legL[1], SHIN);
  const shY = -842;
  const shR: P = [-116, shY + 6], shL: P = [116, shY + 6];
  const UP = 192, FORE = 176;
  const elR = step(shR, pose.armR[0], UP), wrR = step(elR, pose.armR[1], FORE);
  const elL = step(shL, pose.armL[0], UP), wrL = step(elL, pose.armL[1], FORE);

  const boot = (a: P, flip: boolean) => (
    <g transform={`translate(${a[0]} ${a[1] + 4}) scale(${flip ? -1 : 1} 1)`}>
      <path d="M -26 -26 L -26 4 Q -30 20 -18 22 L 40 22 Q 54 20 50 6 Q 46 -6 22 -10 L 22 -26 Z" fill={BOOT} {...st} />
      <path d="M 22 -10 Q 46 -6 50 6 Q 52 12 48 14 L 10 14 Q 12 -2 22 -10 Z" fill={BOOT_SH} />
      <path d="M -30 16 L 52 16 Q 54 24 46 26 L -24 26 Q -32 24 -30 16 Z" fill={SOLE} {...st} strokeWidth={3} />
      <path d="M -18 -20 h 30 M -18 -10 h 30" stroke={BOOT_SH} strokeWidth={3} strokeLinecap="round" />
    </g>
  );
  const sleeveArm = (sh: P, el: P, wr: P) => (
    <g>
      <Limb a={el} b={step(el, Math.atan2(wr[0] - el[0], wr[1] - el[1]) * 180 / Math.PI, Math.hypot(wr[0] - el[0], wr[1] - el[1]) - 6)} wa={50} wb={42} fill={NAVY} shade={NAVY_SH} hi={NAVY_HI} />
      <Limb a={sh} b={el} wa={60} wb={50} fill={NAVY} shade={NAVY_SH} hi={NAVY_HI} />
      <circle cx={el[0]} cy={el[1]} r={24} fill={NAVY} stroke={LINE} strokeWidth={3.5} />
      <path d={`M ${el[0] - 24} ${el[1]} A 24 24 0 0 1 ${el[0] + 24} ${el[1]}`} fill="none" stroke={NAVY} strokeWidth={6} />
    </g>
  );
  const cuff = (el: P, wr: P) => {
    const a = (Math.atan2(wr[0] - el[0], wr[1] - el[1]) * 180) / Math.PI;
    return (
      <g transform={`translate(${wr[0]} ${wr[1]}) rotate(${-a})`}>
        <rect x={-23} y={-22} width={46} height={18} rx={6} fill={NAVY_SH} {...st} strokeWidth={3} />
        <path d="M -18 -16 h 36 M -18 -10 h 36" stroke="#22365a" strokeWidth={1.6} />
      </g>
    );
  };
  const angOf = (el: P, wr: P) => (Math.atan2(wr[0] - el[0], wr[1] - el[1]) * 180) / Math.PI;

  // the torso of the quarter-zip
  const torso = `M -96 ${shY - 10} Q -126 ${shY - 2} -132 ${shY + 30} Q -122 ${shY + 130} -110 ${hipY - 30} L -112 ${hipY + 18}
    Q 0 ${hipY + 32} 112 ${hipY + 18} L 110 ${hipY - 30} Q 122 ${shY + 130} 132 ${shY + 30} Q 126 ${shY - 2} 96 ${shY - 10} Q 0 ${shY - 30} -96 ${shY - 10} Z`;
  // the logo sits well inside the left chest panel: between the zip and the side seam
  const logoW = 82;
  const logoX = 22;
  const logoH = (logoW * 400) / 752;

  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {/* ground shadow */}
      <ellipse cx={0} cy={22} rx={150} ry={20} fill="#1c2430" opacity={0.22} />
      {/* legs: charcoal work trousers, boots */}
      <Limb a={hipR} b={kneeR} wa={86} wb={68} fill={TROUSER} shade={TROUSER_SH} />
      <Limb a={kneeR} b={[ankR[0], ankR[1] - 18]} wa={68} wb={60} fill={TROUSER} shade={TROUSER_SH} />
      <Limb a={hipL} b={kneeL} wa={86} wb={68} fill={TROUSER} shade={TROUSER_SH} />
      <Limb a={kneeL} b={[ankL[0], ankL[1] - 18]} wa={68} wb={60} fill={TROUSER} shade={TROUSER_SH} />
      <path d={`M ${kneeR[0] - 10} ${kneeR[1] + 30} q 8 10 0 22 M ${kneeL[0] + 10} ${kneeL[1] + 30} q -8 10 0 22`} stroke={TROUSER_SH} strokeWidth={3} fill="none" />
      {boot(ankR, true)}
      {boot(ankL, false)}
      <path d={`M -100 ${hipY - 6} Q 0 ${hipY + 26} 100 ${hipY - 6} L 104 ${hipY + 40} Q 0 ${hipY + 30} -104 ${hipY + 40} Z`} fill={TROUSER} {...st} />
      <path d="M -6 ${hipY + 26} L -4 ${hipY + 74}" stroke={TROUSER_SH} strokeWidth={3} />

      <g transform={`translate(0 ${bob}) rotate(${pose.lean} 0 ${hipY})`}>
        {holdBehindR?.(wrR, angOf(elR, wrR))}
        {/* arms behind the torso when they hang; the sleeves are part of the top */}
        {sleeveArm(shR, elR, wrR)}
        {sleeveArm(shL, elL, wrL)}
        {/* torso */}
        <path d={torso} fill={NAVY} {...st} />
        <path d={`M 40 ${shY - 18} Q 110 ${shY} 126 ${shY + 40} Q 118 ${shY + 140} 108 ${hipY - 30} L 110 ${hipY + 16} Q 70 ${hipY + 24} 50 ${hipY + 22} Q 78 ${shY + 130} 40 ${shY - 18} Z`}
          fill={NAVY_SH} opacity={0.9} />
        <path d={`M -110 ${shY + 60} Q -104 ${shY + 160} -98 ${hipY - 40}`} stroke={NAVY_HI} strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.7} />
        {/* rib-knit hem band */}
        <path d={`M -112 ${hipY - 4} Q 0 ${hipY + 10} 112 ${hipY - 4} L 112 ${hipY + 18} Q 0 ${hipY + 32} -112 ${hipY + 18} Z`} fill={NAVY_SH} {...st} strokeWidth={3} />
        {Array.from({ length: 22 }, (_, i) => {
          const xx = -104 + i * 9.9;
          return <path key={i} d={`M ${xx} ${hipY + 2 + Math.abs(xx) * -0.0} v 18`} stroke="#22365a" strokeWidth={1.6} />;
        })}
        {/* collar: stand-up, unzipped to a short V showing a white T-shirt; the zip and its pull */}
        <path d={`M -44 ${shY - 22} L 0 ${shY + 44} L 44 ${shY - 22} Z`} fill="#f4f4f2" {...st} strokeWidth={3} />
        <path d={`M -28 ${shY - 22} Q 0 ${shY - 2} 28 ${shY - 22}`} fill="none" stroke="#d9d9d6" strokeWidth={3} />
        <path d={`M -62 ${shY - 26} Q -70 ${shY - 52} -52 ${shY - 66} L -26 ${shY - 58} L -8 ${shY + 30} L 0 ${shY + 46} L -44 ${shY - 18} Z`} fill={NAVY_HI} {...st} />
        <path d={`M 62 ${shY - 26} Q 70 ${shY - 52} 52 ${shY - 66} L 26 ${shY - 58} L 8 ${shY + 30} L 0 ${shY + 46} L 44 ${shY - 18} Z`} fill={NAVY} {...st} />
        <path d={`M 0 ${shY + 46} L 0 ${shY + 110}`} stroke={ZIP} strokeWidth={4} />
        <path d={`M 0 ${shY + 46} L 0 ${shY + 110}`} stroke="#7d848c" strokeWidth={1.2} strokeDasharray="2 3" />
        <g transform={`translate(4 ${shY + 50}) rotate(-8)`}>
          <rect x={-5} y={0} width={10} height={26} rx={3} fill={ZIP} stroke={LINE} strokeWidth={2} />
          <rect x={-2.5} y={16} width={5} height={7} rx={2} fill="#7d848c" />
        </g>
        {/* the logo, embroidered: the supplied artwork with only its navy background removed, sitting
            straight on the fabric; a raised-thread shadow and a fine satin-stitch texture */}
        <defs>
          <filter id="embroider" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.9 0.08" numOctaves={1} seed={3} result="n" />
            <feColorMatrix in="n" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.22 0" result="thread" />
            <feComposite in="thread" in2="SourceAlpha" operator="in" result="tex" />
            <feOffset in="SourceAlpha" dx={0.8} dy={1.2} result="off" />
            <feFlood floodColor="#0a1220" floodOpacity="0.7" />
            <feComposite in2="off" operator="in" result="shadow" />
            <feMerge><feMergeNode in="shadow" /><feMergeNode in="SourceGraphic" /><feMergeNode in="tex" /></feMerge>
          </filter>
        </defs>
        <clipPath id="torsoClip"><path d={torso} /></clipPath>
        <g clipPath="url(#torsoClip)">
          <image href={staticFile("brand/logo-embroidery.png")} x={logoX} y={shY + 78} width={logoW} height={logoH}
            preserveAspectRatio="xMidYMid meet" filter="url(#embroider)" />
        </g>
        {/* forearm cuffs and hands */}
        {cuff(elR, wrR)}
        {cuff(elL, wrL)}
        <Hand at={wrR} a={angOf(elR, wrR)} shape={pose.handR} />
        <Hand at={wrL} a={angOf(elL, wrL)} shape={pose.handL} mirror />
        {holdR?.(wrR, angOf(elR, wrR))}
        {/* neck and head */}
        <path d={`M -30 ${shY - 30} L -28 ${shY - 70} L 28 ${shY - 70} L 30 ${shY - 30} Z`} fill={SKIN} {...st} />
        <path d={`M -28 ${shY - 60} Q 0 ${shY - 44} 28 ${shY - 60} L 28 ${shY - 70} L -28 ${shY - 70} Z`} fill={SKIN_SH} />
        <g transform={`translate(0 ${shY - 152}) rotate(${pose.head} 0 80)`}>
          <HeadArt face={face} blink={blink} />
        </g>
      </g>
    </g>
  );
};

export const lerpPose = (a: Pose, b: Pose, k: number): Pose => ({
  armR: [lerp(a.armR[0], b.armR[0], k), lerp(a.armR[1], b.armR[1], k)],
  armL: [lerp(a.armL[0], b.armL[0], k), lerp(a.armL[1], b.armL[1], k)],
  handR: k < 0.5 ? a.handR : b.handR,
  handL: k < 0.5 ? a.handL : b.handL,
  legR: [lerp(a.legR[0], b.legR[0], k), lerp(a.legR[1], b.legR[1], k)],
  legL: [lerp(a.legL[0], b.legL[0], k), lerp(a.legL[1], b.legL[1], k)],
  head: lerp(a.head, b.head, k),
  lean: lerp(a.lean, b.lean, k),
});
