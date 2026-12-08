import React from "react";
import { useVideo, easeOut } from "./VideoCtx";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { FACES, POSES, Presenter } from "./Presenter";
import { BLUE, FONT, NAVY, WHITE } from "./brand";

/** Frame 12: the close. The brand navy (the logo's own background colour, so the supplied logo sits
 *  on it seamlessly; only that background is keyed out), the logo large and unaltered, a short call to action, and the presenter
 *  waving. A faint roofline echoes the house. Website and trust badges as supplied by the owner. */
const STAR = "M 0 -11 L 3.2 -3.5 L 11 -3.4 L 4.8 1.6 L 7 9.6 L 0 5 L -7 9.6 L -4.8 1.6 L -11 -3.4 L -3.2 -3.5 Z";
const shield = (inner: React.ReactNode) => (
  <g>
    <path d="M 0 -26 L 22 -18 L 22 2 Q 22 20 0 28 Q -22 20 -22 2 L -22 -18 Z" fill={BLUE} stroke={WHITE} strokeWidth={3} />
    {inner}
  </g>
);
const tick = <path d="M -9 1 L -2 8 L 11 -7" stroke={WHITE} strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />;
/** the claims supplied by the business owner (2026-12-08). Swap a badge's icon for the official
 *  TradeWatch or Google badge image once supplied and permitted for use. */
const BADGES: { title: string; sub?: React.ReactNode; icon: React.ReactNode }[] = [
  { title: "Fully insured", icon: shield(tick) },
  { title: "Google Guaranteed", icon: shield(tick) },
  { title: "5-star rated", sub: <><span style={{ color: "#f4c542", letterSpacing: "0.08em" }}>★★★★★</span> on Google</>, icon: <path d={STAR} transform="scale(2.3)" fill="#f4c542" stroke="#b8860b" strokeWidth={1} /> },
  { title: "Vetted & trusted", sub: "by TradeWatch UK", icon: shield(<path d="M 0 -12 L 3.5 -4 L 12 -4 L 5 1.5 L 7.5 10 L 0 5 L -7.5 10 L -5 1.5 L -12 -4 L -3.5 -4 Z" fill={WHITE} />) },
];

export const Frame12: React.FC = () => {
  const v = useVideo();
  const pop = (at: number) => (v.inVideo ? easeOut((v.local - at) / 10) : 1);
  return (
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
      <Presenter x={560} y={2090} scale={0.8} pose={{ ...POSES.welcome, armR: [-118, -150], handR: "open" }} face={FACES.happy} />
    </svg>
    {/* the supplied logo, unaltered */}
    <div style={{ position: "absolute", left: 0, right: 0, top: 96, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile("brand/logo-embroidery.png")} style={{ width: 760, height: (760 * 400) / 752 }} />
    </div>
    {/* website */}
    <div style={{ position: "absolute", left: 0, right: 0, top: 512, display: "flex", justifyContent: "center" }}>
      <div style={{ color: WHITE, fontFamily: FONT, fontWeight: 800, fontSize: 46, letterSpacing: "0.01em",
        padding: "8px 30px", borderRadius: 40, border: `3px solid ${BLUE}` }}>roofsoflondon.co.uk</div>
    </div>
    {/* call to action */}
    <div style={{ position: "absolute", left: 90, right: 90, top: 612, display: "flex", justifyContent: "center" }}>
      <div style={{ opacity: pop(14), transform: `translateY(${(1 - pop(14)) * 30}px)`, background: BLUE, color: WHITE, fontFamily: FONT, fontWeight: 800, fontSize: 42, lineHeight: 1.2,
        padding: "18px 30px", borderRadius: 20, textAlign: "center", boxShadow: "0 8px 0 #0a5a8f" }}>
        Get your gutters checked before problems start.
      </div>
    </div>
    {/* trust badges: plain text badges in the brand style (no third-party logos are recreated) */}
    <div style={{ position: "absolute", left: 50, right: 50, top: 790, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
      {BADGES.map((b) => (
        <div key={b.title} style={{ opacity: pop(26 + BADGES.indexOf(b) * 7), transform: `scale(${0.85 + 0.15 * pop(26 + BADGES.indexOf(b) * 7)})`, display: "flex", alignItems: "center", gap: 16, background: "rgba(255,255,255,0.06)",
          border: "2px solid rgba(62,162,230,0.55)", borderRadius: 18, padding: "16px 18px", minHeight: 96 }}>
          <svg width={58} height={58} viewBox="-30 -30 60 60" style={{ flex: "none" }}>{b.icon}</svg>
          <div style={{ fontFamily: FONT, color: WHITE, lineHeight: 1.15 }}>
            <div style={{ fontWeight: 800, fontSize: 30 }}>{b.title}</div>
            {b.sub && <div style={{ fontWeight: 600, fontSize: 22, color: "#b9c6d8", marginTop: 4 }}>{b.sub}</div>}
          </div>
        </div>
      ))}
    </div>
  </AbsoluteFill>
);
};
