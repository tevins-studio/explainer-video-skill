import React from "react";
import { BLUE, BLUE_LIGHT, FONT, NAVY, WHITE } from "./brand";

/** A cross-section of a pitched, tiled roof at the eaves, for a 1080 x 1920 frame.
 *  Layer order, from the structure up: rafter on the wall plate, fascia board at the rafter
 *  foot, soffit below; EAVES SUPPORT TRAY laid over the rafter feet and the top of the fascia,
 *  its lower edge dressed into the gutter; ROOFING UNDERLAY over the rafters, lapped over the
 *  tray and also finished into the gutter; tiling battens on the underlay; tiles hung on the
 *  battens, the eaves course overhanging into the gutter. (An eaves support tray stops the
 *  underlay sagging at the eaves and carries water into the gutter. It is not an eaves
 *  ventilation tray, which keeps an airway open over the insulation.)
 *  build: 0..1 reveals the layers in order. flow: which water path to animate. */

const TH = (32 * Math.PI) / 180;
const D: [number, number] = [Math.cos(TH), Math.sin(TH)]; // down the slope
const N: [number, number] = [Math.sin(TH), -Math.cos(TH)]; // up from the rafter top
const E: [number, number] = [800, 1060]; // rafter top at the foot
/** a point t px along the slope from the foot (negative = up the roof), h px above the rafter top */
const at = (t: number, h = 0): [number, number] => [E[0] + D[0] * t + N[0] * h, E[1] + D[1] * t + N[1] * h];
const pt = (p: [number, number]) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`;
const quad = (t0: number, t1: number, h0: number, h1: number) => `M ${pt(at(t0, h0))} L ${pt(at(t1, h0))} L ${pt(at(t1, h1))} L ${pt(at(t0, h1))} Z`;

const INK = "#0d1116";
const GUT = { cx: 885, top: 1125, r: 55 };
const GAUGE = 115;
const BATTENS = Array.from({ length: 8 }, (_, i) => -80 - i * GAUGE).reverse();

export type Flow = "none" | "good" | "bad";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
/** reveal k of a layer that starts at s within build */
const rv = (build: number, s: number, len = 0.1) => clamp((build - s) / len);

const Label: React.FC<{ x: number; y: number; to: [number, number]; text: string; k: number; anchor?: "start" | "end" }> = ({ x, y, to, text, k, anchor = "start" }) => (
  <g opacity={k}>
    <path d={`M ${x + (anchor === "start" ? -14 : 14)} ${y - 10} L ${to[0]} ${to[1]}`} stroke={WHITE} strokeWidth={2.6} opacity={0.85} />
    <circle cx={to[0]} cy={to[1]} r={7} fill={BLUE_LIGHT} stroke={WHITE} strokeWidth={2.5} />
    <text x={x} y={y} textAnchor={anchor} fontFamily={FONT} fontWeight={800} fontSize={34} fill={WHITE}>{text}</text>
  </g>
);

export const EavesCutaway: React.FC<{ f: number; build?: number; flow?: Flow; labels?: number; title?: string; failed?: boolean }> = ({
  f, build = 1, flow = "none", labels = 1, title = "Eaves detail · cutaway", failed = false,
}) => {
  const k = (s: number) => rv(build, s);
  const rafter = `M ${pt(at(-900))} L ${pt(E)} L 800 1149 L ${pt(at(-900, -75))} Z`;
  // the tray over the rafter feet, over the fascia top, its lip dressed down into the gutter
  const tray = `M ${pt(at(-300, 3))} L ${pt(at(0, 3))} L 836 1064 Q 850 1070 852 1100 L 856 1150`;
  // the underlay: over the rafters, lapped over the tray, finished into the gutter
  const underlayEnd = failed ? at(-70, 9) : null;
  const underlay = failed
    ? `M ${pt(at(-900, 9))} L ${pt(underlayEnd!)}`
    : `M ${pt(at(-900, 9))} L ${pt(at(0, 9))} L 840 1056 Q 858 1062 862 1100 L 866 1158`;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <defs>
        <pattern id="c-grid" width="54" height="54" patternUnits="userSpaceOnUse">
          <path d="M 54 0 H 0 V 54" stroke="#1a2a3c" strokeWidth={1.5} fill="none" />
        </pattern>
        <pattern id="c-brick" width="60" height="24" patternUnits="userSpaceOnUse">
          <rect width="60" height="24" fill="#a9543e" />
          <path d="M 0 11.5 H 60 M 0 23.5 H 60 M 0.5 0 V 11.5 M 30.5 12 V 24" stroke="#d8c6ae" strokeWidth={1.6} />
        </pattern>
        <linearGradient id="c-timber" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#d8a868" /><stop offset="1" stopColor="#b98546" />
        </linearGradient>
        <linearGradient id="c-gutter" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3d4248" /><stop offset="1" stopColor="#15181b" />
        </linearGradient>
        <clipPath id="c-gclip"><path d={`M ${GUT.cx - GUT.r} ${GUT.top} A ${GUT.r} ${GUT.r} 0 0 0 ${GUT.cx + GUT.r} ${GUT.top} Z`} /></clipPath>
      </defs>
      <rect width={1080} height={1920} fill={NAVY} />
      <rect width={1080} height={1920} fill="url(#c-grid)" />
      <text x={540} y={330} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={52} fill={WHITE}>{title}</text>
      <rect x={440} y={352} width={200} height={8} rx={4} fill={BLUE} />

      {/* wall and wall plate */}
      <g opacity={k(0)}>
        <rect x={480} y={1060} width={130} height={640} fill="url(#c-brick)" stroke={INK} strokeWidth={3} />
        <path d={`M 480 ${1124 - 280 * 0.625} L 610 ${1124 - 150 * 0.625} L 610 1060 L 480 1060 Z`} fill="url(#c-timber)" stroke={INK} strokeWidth={3} />
      </g>
      {/* rafter, fascia, soffit */}
      <g opacity={k(0.08)}>
        <path d={rafter} fill="url(#c-timber)" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
        {[0.25, 0.5, 0.75].map((q) => <path key={q} d={`M ${pt(at(-860, -75 * q))} L ${pt(at(-40, -75 * q))}`} stroke="#b07d40" strokeWidth={2} opacity={0.7} />)}
        <rect x={610} y={1190} width={220} height={14} fill="#f2f0ea" stroke={INK} strokeWidth={3} />
      </g>
      <g opacity={k(0.16)}>
        <rect x={800} y={1052} width={30} height={152} fill={failed ? "#c9b48d" : "#f2f0ea"} stroke={INK} strokeWidth={3} />
        {failed && <path d="M 806 1110 q 8 20 2 40 M 818 1090 q -6 30 4 70" stroke="#7a5a32" strokeWidth={4} fill="none" opacity={0.8} />}
      </g>
      {/* gutter on its bracket */}
      <g opacity={k(0.24)}>
        <path d={`M 830 1118 L 838 1118 L 838 1150`} stroke="#2a2d31" strokeWidth={6} fill="none" />
        <path d={`M ${GUT.cx - GUT.r} ${GUT.top} A ${GUT.r} ${GUT.r} 0 0 0 ${GUT.cx + GUT.r} ${GUT.top}`} fill="url(#c-gutter)" stroke={INK} strokeWidth={4} />
        <path d={`M ${GUT.cx - GUT.r - 6} ${GUT.top} H ${GUT.cx - GUT.r + 6} M ${GUT.cx + GUT.r - 6} ${GUT.top} H ${GUT.cx + GUT.r + 6}`} stroke="#5a6068" strokeWidth={6} strokeLinecap="round" />
      </g>
      {/* the eaves support tray */}
      {!failed && (
        <g opacity={k(0.34)}>
          <path d={tray} stroke={INK} strokeWidth={11} fill="none" strokeLinejoin="round" strokeLinecap="round" />
          <path d={tray} stroke="#3a4047" strokeWidth={6} fill="none" strokeLinejoin="round" strokeLinecap="round" />
        </g>
      )}
      {/* the roofing underlay */}
      <g opacity={k(0.44)}>
        <path d={underlay} stroke={INK} strokeWidth={9} fill="none" strokeLinejoin="round" strokeLinecap="round" />
        <path d={underlay} stroke="#9cc4dc" strokeWidth={5} fill="none" strokeLinejoin="round" strokeLinecap="round" />
        {failed && underlayEnd && (
          <path d={`M ${pt(underlayEnd)} l 8 6 l -4 8 l 8 6`} stroke="#9cc4dc" strokeWidth={4} fill="none" />
        )}
      </g>
      {/* tiling battens */}
      <g opacity={k(0.54)}>
        {BATTENS.map((t) => <path key={t} d={quad(t - 18, t + 18, 11, 32)} fill="url(#c-timber)" stroke={INK} strokeWidth={2.5} />)}
      </g>
      {/* tiles: each hangs on a batten and overlaps the one below; the eaves course overhangs the gutter */}
      <g opacity={k(0.64)}>
        {BATTENS.map((t) => {
          // a tile hangs by its nib on a batten (head end, up the slope) and its tail rests on the
          // tile below, so it sits a little steeper than the rafter; courses overlap
          const t0 = t - 24;
          const t1 = t + 182;
          const a = at(t0, 32), b = at(t1, 50), c = at(t1, 76), dd = at(t0, 58);
          return (
            <g key={t}>
              <path d={`M ${pt(a)} L ${pt(b)} L ${pt(c)} L ${pt(dd)} Z`} fill="#8a4a37" stroke={INK} strokeWidth={2.6} strokeLinejoin="round" />
              <path d={`M ${pt(at(t0 + 8, 52))} L ${pt(at(t1 - 8, 70))}`} stroke="#a8604a" strokeWidth={5} strokeLinecap="round" />
              <path d={quad(t - 18, t - 6, 24, 34)} fill="#6b3b2d" stroke={INK} strokeWidth={2} />
            </g>
          );
        })}
      </g>

      {/* water */}
      {flow !== "none" && (() => {
        const drops: React.ReactNode[] = [];
        // rain on the tiles, running to the drip edge, falling into the gutter
        for (let i = 0; i < 6; i++) {
          const q = ((f * 0.012 + i / 6) % 1);
          if (q < 0.75) {
            const p = at(-820 + q / 0.75 * 900, 84);
            drops.push(<ellipse key={`a${i}`} cx={p[0]} cy={p[1]} rx={9} ry={6} fill={BLUE_LIGHT} stroke={WHITE} strokeWidth={2} transform={`rotate(32 ${p[0]} ${p[1]})`} />);
          } else {
            const s = (q - 0.75) / 0.25;
            const p0 = at(100, 48);
            drops.push(<ellipse key={`a${i}`} cx={p0[0] - 4} cy={p0[1] + s * 70} rx={6} ry={9} fill={BLUE_LIGHT} stroke={WHITE} strokeWidth={2} />);
          }
        }
        // water that got under the tiles: down the underlay
        for (let i = 0; i < 4; i++) {
          const q = ((f * 0.01 + i / 4) % 1);
          let p: [number, number];
          if (flow === "good") {
            if (q < 0.8) p = at(-620 + (q / 0.8) * 620, 16);
            else { const s = (q - 0.8) / 0.2; p = [840 + s * 24, 1060 + s * 92]; }
          } else {
            if (q < 0.6) p = at(-620 + (q / 0.6) * 550, 16);
            else { const s = (q - 0.6) / 0.4; const p0 = at(-70, 16); p = [p0[0] + 10 + s * 10, p0[1] + s * 260]; }
          }
          drops.push(<circle key={`b${i}`} cx={p[0]} cy={p[1]} r={7} fill={flow === "good" ? "#7fd0ff" : "#ff8a6a"} stroke={WHITE} strokeWidth={2} />);
        }
        return <g>{drops}</g>;
      })()}
      {flow !== "none" && (
        <g clipPath="url(#c-gclip)">
          <rect x={GUT.cx - GUT.r} y={GUT.top + GUT.r * 0.55} width={GUT.r * 2} height={GUT.r} fill={BLUE_LIGHT} opacity={0.85} />
        </g>
      )}

      {/* labels */}
      <Label x={1040} y={560} to={at(-560, 66)} text="Roof tiles" k={labels * k(0.66)} anchor="end" />
      <Label x={1040} y={655} to={at(-420, 22)} text="Tiling battens" k={labels * k(0.56)} anchor="end" />
      <Label x={1040} y={750} to={at(-300, 9)} text="Roofing underlay" k={labels * k(0.46)} anchor="end" />
      {!failed && <Label x={1040} y={990} to={at(-60, 3)} text="Eaves support tray" k={labels * k(0.36)} anchor="end" />}
      <Label x={1040} y={1340} to={[815, 1185]} text="Fascia board" k={labels * k(0.18)} anchor="end" />
      <Label x={1040} y={1260} to={[GUT.cx + 22, GUT.top + 38]} text="Gutter" k={labels * k(0.26)} anchor="end" />
      <Label x={60} y={1010} to={at(-560, -40)} text="Rafter" k={labels * k(0.1)} />
      <Label x={60} y={1330} to={[700, 1197]} text="Soffit" k={labels * k(0.1)} />
      <Label x={60} y={1500} to={[545, 1380]} text="Wall" k={labels * k(0.02)} />
    </svg>
  );
};
