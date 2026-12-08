import React from "react";
import { Img, staticFile } from "remotion";
import type { StickDesign } from "../stick/Stickman";
import { INK } from "../stick/Stickman";

/** Roofs of London brand: colours sampled from the supplied logo (in/ref/roofs-of-london-logo.jpg). */
export const NAVY = "#0b1521";
export const BLUE = "#137dc1";
export const BLUE_LIGHT = "#3ea2e6";
export const WHITE = "#ffffff";
export const FONT = "'Noto Sans','DejaVu Sans',sans-serif";

/** The logo is the supplied image, never redrawn: public/brand/logo-wide.png is the original with
 *  its empty border trimmed; public/brand/logo-square.png is the original as supplied. */
export const LogoWide: React.FC<{ width: number; style?: React.CSSProperties }> = ({ width, style }) => (
  <Img src={staticFile("brand/logo-wide.png")} style={{ width, height: (width * 400) / 752, display: "block", ...style }} />
);

/** The recurring presenter: a white stickman in a bright-blue T-shirt that carries the logo as a
 *  printed panel on the chest, navy trousers, black shoes, short dark hair. */
export const PRESENTER: StickDesign = {
  id: "presenter",
  R: 46,
  size: 1,
  head: WHITE,
  top: { color: BLUE, len: 8, width: 1.9 },
  sleeve: 0.5,
  legs: { color: NAVY, to: 0.94 },
  feet: INK,
  hair: (R) => (
    <path d={`M ${-R * 0.98} ${-R * 0.12} Q ${-R * 1.04} ${-R * 1.0} ${R * 0.02} ${-R * 1.04} Q ${R * 0.92} ${-R * 1.02} ${R * 0.99} ${-R * 0.2}
      Q ${R * 0.84} ${-R * 0.5} ${R * 0.5} ${-R * 0.56} Q ${R * 0.2} ${-R * 0.7} ${-R * 0.18} ${-R * 0.58} Q ${-R * 0.62} ${-R * 0.5} ${-R * 0.98} ${-R * 0.12} Z`}
      fill="#2a211c" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
  ),
  // the logo as a print: the supplied image, scaled to the chest; its navy panel reads on the blue shirt
  chest: (cy, half, face) => {
    const w = half * 1.7;
    const h = (w * 400) / 752;
    return (
      // counter-flip: the figure is mirrored when it faces left, the logo never is
      <g transform={`scale(${face} 1)`}>
        <rect x={-w / 2 - 1.5} y={cy - h / 2 - 1.5} width={w + 3} height={h + 3} rx={3} fill={NAVY} />
        <image href={staticFile("brand/logo-wide.png")} x={-w / 2} y={cy - h / 2} width={w} height={h} preserveAspectRatio="xMidYMid meet" />
      </g>
    );
  },
};
