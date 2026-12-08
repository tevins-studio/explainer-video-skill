import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { FACES, POSES, Presenter } from "./Presenter";
import { BLUE, FONT, NAVY, WHITE } from "./brand";

/** Frame 12: the close. The brand navy (the logo's own background colour, so the supplied logo sits
 *  on it seamlessly; only that background is keyed out), the logo large and unaltered, a short call to action, and the presenter
 *  giving a thumbs-up. A faint roofline echoes the house. No phone number or web address is
 *  invented: add the real ones here when supplied. */
export const Frame12: React.FC = () => (
  <AbsoluteFill style={{ background: NAVY }}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <defs>
        <radialGradient id="f12-glow" cx="0.5" cy="0.3" r="0.6">
          <stop offset="0" stopColor="#1b3a5c" stopOpacity="0.9" /><stop offset="1" stopColor={NAVY} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#f12-glow)" />
      {/* a faint roofline of the street, low behind the presenter */}
      <path d="M -20 1500 L 120 1400 L 260 1500 L 300 1500 L 470 1360 L 640 1500 L 700 1500 L 850 1390 L 1000 1500 L 1100 1500 L 1100 1920 L -20 1920 Z" fill="#13253a" />
      <path d="M -20 1500 L 120 1400 L 260 1500 L 300 1500 L 470 1360 L 640 1500 L 700 1500 L 850 1390 L 1000 1500 L 1100 1500" fill="none" stroke={BLUE} strokeWidth={4} opacity={0.5} />
      <Presenter x={540} y={2130} scale={0.96} pose={{ ...POSES.welcome, armR: [-118, -150], handR: "open" }} face={FACES.happy} />
    </svg>
    {/* the supplied logo, unaltered */}
    <div style={{ position: "absolute", left: 0, right: 0, top: 210, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile("brand/logo-embroidery.png")} style={{ width: 900, height: (900 * 400) / 752 }} />
    </div>
    <div style={{ position: "absolute", left: 90, right: 90, top: 760, display: "flex", justifyContent: "center" }}>
      <div style={{ background: BLUE, color: WHITE, fontFamily: FONT, fontWeight: 800, fontSize: 46, lineHeight: 1.2,
        padding: "20px 34px", borderRadius: 20, textAlign: "center", boxShadow: "0 8px 0 #0a5a8f" }}>
        Get your gutters checked before problems start.
      </div>
    </div>
  </AbsoluteFill>
);
