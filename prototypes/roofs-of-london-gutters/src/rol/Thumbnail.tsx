import React from "react";
import { AbsoluteFill } from "remotion";
import { Frame3 } from "./Frame3";
import { BLUE, BLUE_LIGHT, FONT, LogoWide, NAVY, WHITE } from "./brand";

/** YouTube Shorts thumbnail (1080x1920): the approved Frame 3 (rain overflowing a blocked gutter,
 *  presenter pointing) with its caption hidden, a bold title over the sky and the logo as supplied. */
export const Thumbnail: React.FC = () => (
  <AbsoluteFill>
    <style>{"[data-caption]{display:none !important}"}</style>
    <Frame3 />
    {/* darken the sky a touch so the title pops */}
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(11,21,33,0.75) 0%, rgba(11,21,33,0.35) 28%, rgba(11,21,33,0) 40%)" }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 120, display: "flex", flexDirection: "column", alignItems: "center",
      fontFamily: FONT, fontWeight: 900, textAlign: "center", lineHeight: 1.0 }}>
      <div style={{ color: WHITE, fontSize: 112, whiteSpace: "nowrap", letterSpacing: -2, textShadow: "0 6px 0 #0b1521, 0 0 24px rgba(0,0,0,0.6)",
        WebkitTextStroke: `4px ${NAVY}` }}>NEVER IGNORE</div>
      <div style={{ marginTop: 18, background: BLUE, color: WHITE, fontSize: 108, whiteSpace: "nowrap", letterSpacing: -2, padding: "8px 34px 16px",
        borderRadius: 22, border: `6px solid ${NAVY}`, transform: "rotate(-2deg)", boxShadow: "0 10px 0 #0b1521" }}>YOUR GUTTERS</div>
      <div style={{ marginTop: 34, background: "rgba(11,21,33,0.88)", color: BLUE_LIGHT, fontSize: 50, fontWeight: 800, whiteSpace: "nowrap",
        padding: "12px 30px", borderRadius: 16 }}>⚠ The damage you can't see</div>
    </div>
    {/* logo, unaltered, on a navy card over the pavement */}
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 40, display: "flex", justifyContent: "center" }}>
      <div style={{ background: NAVY, borderRadius: 20, padding: "6px 18px", borderBottom: `6px solid ${BLUE}` }}>
        <LogoWide width={300} />
      </div>
    </div>
  </AbsoluteFill>
);
