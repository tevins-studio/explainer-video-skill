import React from "react";
import { AbsoluteFill } from "remotion";
import { BLUE, FONT, WHITE } from "./brand";

/** Frame 2: looking along the gutter's length from one end, at eaves height. The same black
 *  half-round gutter, clay tiles and brick as frame 1, drawn in true perspective: the near end
 *  large in the foreground, the run receding to the downpipe at the far end, packed with moss,
 *  leaves, twigs and silt all the way along. A tree overhead is where the leaves come from.
 *  3D units are metres: x along the gutter (away from the camera), y up, z towards the house. */

const INK = "#262a33";
const F = 900; // focal length, px
const CX = 400, CY = 720; // vanishing point (eye level)
const CAM_Z = -0.2, CAM_Y = 0.15; // camera: a little in front of the gutter and above it
const R = 0.0625; // half-round gutter radius (125 mm)
const XN = 0.12, XF = 9.5; // gutter run, near and far ends
type V = [number, number, number];
const P = ([x, y, z]: V): [number, number] => [CX + (F * (z - CAM_Z)) / x, CY - (F * (y - CAM_Y)) / x];
const d = (pts: V[]) => "M " + pts.map((p) => P(p).map((n) => n.toFixed(1)).join(" ")).join(" L ") + " Z";
const line = (pts: V[]) => "M " + pts.map((p) => P(p).map((n) => n.toFixed(1)).join(" ")).join(" L ");
const rnd = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
/** sample x so near segments are short and far ones long (perspective) */
const xs = (n: number) => Array.from({ length: n + 1 }, (_, i) => XN * Math.pow(XF / XN, i / n));
// the half-round profile: phi 0 = front lip (towards the camera), PI = back edge (towards the house)
const prof = (x: number, phi: number): V => [x, -R * Math.sin(phi), -R * Math.cos(phi)];
// the lowest outer line the camera can see on the front face
const PHI_S = (() => {
  let best = 0;
  for (let p = 0; p <= Math.PI / 2; p += 0.01) if (-Math.cos(p) * CAM_Z - Math.sin(p) * CAM_Y - R > 0) best = p;
  return best;
})();

const leafCols = ["#b5752f", "#8f5a24", "#c99a3b", "#a0612a", "#6e4a22", "#c7843a", "#7f6a2c"];

/** a sprite lying on the debris surface at a 3D point: scaled by distance, flattened by the view angle */
const OnSurface: React.FC<{ at: V; size: number; children: React.ReactNode; rot?: number }> = ({ at, size, children, rot = 0 }) => {
  const [sx, sy] = P(at);
  const w = (F * size) / at[0];
  const sq = Math.min(1, Math.max(0.12, (CAM_Y - at[1]) / at[0] * 1.6));
  return <g transform={`translate(${sx} ${sy}) scale(${w / 48} ${(w / 48) * sq}) rotate(${rot})`}>{children}</g>;
};
const LeafArt: React.FC<{ c: string; lobed: boolean }> = ({ c, lobed }) => (
  <g transform="translate(-24 0)">
    <path d={lobed ? "M 0 0 C 10 -14 18 -10 22 -20 C 26 -10 36 -14 40 -4 C 46 -2 48 4 44 8 C 36 14 26 12 22 18 C 18 12 8 14 0 0 Z" : "M 0 0 Q 22 -18 48 0 Q 22 18 0 0 Z"}
      fill={c} stroke="#3f2a14" strokeWidth={2} strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
    <path d="M 2 0 L 44 0 M 14 0 l 6 -7 M 14 0 l 6 7 M 26 0 l 6 -7 M 26 0 l 6 7" stroke="#4d3418" strokeWidth={1.3} fill="none" opacity={0.7} vectorEffect="non-scaling-stroke" />
  </g>
);

/** a moss cushion: it stands up, so it is not flattened as much as a leaf */
const MossAt: React.FC<{ at: V; size: number; i: number }> = ({ at, size, i }) => {
  const [sx, sy] = P(at);
  const w = (F * size) / at[0];
  const h = w * 0.55;
  return (
    <g>
      <ellipse cx={sx} cy={sy - h * 0.2} rx={w / 2} ry={h / 2} fill={rnd(i) > 0.5 ? "#4f6f22" : "#5f7f2a"} stroke="#2f4512" strokeWidth={Math.max(1, w * 0.03)} />
      <ellipse cx={sx - w * 0.08} cy={sy - h * 0.38} rx={w * 0.36} ry={h * 0.26} fill={rnd(i + 3) > 0.5 ? "#7a9a35" : "#8aa83e"} />
      {w > 40 && Array.from({ length: 8 }, (_, k) => {
        const px = sx - w * 0.35 + rnd(i * 13 + k) * w * 0.7;
        const py = sy - h * 0.5 + rnd(i * 7 + k) * h * 0.4;
        return <path key={k} d={`M ${px} ${py} l 0 ${-w * 0.05} M ${px - w * 0.03} ${py - w * 0.02} l ${w * 0.03} ${-w * 0.03} l ${w * 0.03} ${w * 0.03}`} stroke="#a9c45a" strokeWidth={Math.max(1, w * 0.012)} fill="none" strokeLinecap="round" />;
      })}
      {w > 60 && rnd(i + 9) > 0.4 && [0, 1, 2].map((k) => {
        const px = sx - w * 0.15 + k * w * 0.15;
        return (
          <g key={`s${k}`}>
            <path d={`M ${px} ${sy - h * 0.6} q ${w * 0.02} ${-w * 0.14} ${-w * 0.01 + k * w * 0.01} ${-w * 0.22}`} stroke="#9b6a2e" strokeWidth={Math.max(1, w * 0.012)} fill="none" />
            <ellipse cx={px - w * 0.01 + k * w * 0.01} cy={sy - h * 0.6 - w * 0.23} rx={w * 0.018} ry={w * 0.028} fill="#7a4e1f" />
          </g>
        );
      })}
    </g>
  );
};

export const Frame2: React.FC = () => {
  // ---- debris, sorted far to near
  type Item = { x: number; z: number; kind: "leaf" | "moss" | "twig" | "seed"; i: number };
  const items: Item[] = [];
  let i = 0;
  for (let x = 0.2; x < 8.6; x += 0.035 * Math.max(1, x * 0.6)) {
    const n = x < 1 ? 4 : x < 3 ? 3 : 2;
    for (let k = 0; k < n; k++) {
      const z = -R * 0.85 + rnd(i * 3 + 1) * R * 1.7;
      const r = rnd(i * 5 + 2);
      items.push({ x: x + rnd(i * 7) * 0.03, z, kind: r < 0.62 ? "leaf" : r < 0.88 ? "moss" : r < 0.96 ? "twig" : "seed", i });
      i++;
    }
  }
  items.sort((a, b) => b.x - a.x);
  const debrisY = (x: number, z: number, i2: number) => 0.004 + 0.012 * rnd(i2 + 77) + 0.006 * Math.cos((z / R) * 1.4);

  // ---- roof tiles: plain clay tiles, 0.165 wide, 0.1 m gauge, rising at 40 degrees from the eaves
  const PITCH = (40 * Math.PI) / 180;
  const EZ = 0.025, EY = 0.045; // eaves edge: tiles overhang half-way into the gutter
  const roofPt = (x: number, s: number, lift = 0): V => [x, EY + s * Math.sin(PITCH) + lift, EZ + s * Math.cos(PITCH)];
  const tiles: React.ReactNode[] = [];
  const courses = 22;
  for (let c = 0; c < courses; c++) {
    const s0 = c * 0.1;
    const xsC: number[] = [];
    for (let x = XN + (c % 2 ? 0.0825 : 0); x < 11; x += 0.165) xsC.push(x);
    for (let k = xsC.length - 1; k >= 0; k--) {
      const x0 = xsC[k], x1 = x0 + 0.162;
      if (x1 < XN) continue;
      const a = Math.max(XN, x0);
      const tone = ["#80493a", "#87503d", "#7a4434", "#8d5642", "#83503f"][(c * 3 + k) % 5];
      tiles.push(
        <path key={`t${c}-${k}`} d={d([roofPt(a, s0, 0.012), roofPt(x1, s0, 0.012), roofPt(x1, s0 + 0.13, 0.002), roofPt(a, s0 + 0.13, 0.002)])}
          fill={tone} stroke="#4f2a20" strokeWidth={a < 1 ? 2.5 : 1.2} strokeLinejoin="round" />,
      );
      if (c < 3 && rnd(c * 31 + k) > 0.6 && x0 < 5) {
        // moss and lichen creeping on the lowest courses
        const xm = x0 + 0.03 + rnd(k * 3 + c) * 0.1;
        tiles.push(<path key={`tm${c}-${k}`} d={d([roofPt(xm, s0 + 0.005, 0.016), roofPt(xm + 0.05, s0 + 0.005, 0.016), roofPt(xm + 0.045, s0 + 0.04, 0.014), roofPt(xm + 0.005, s0 + 0.04, 0.014)])}
          fill={rnd(k) > 0.5 ? "#7a9a35" : "#5f7f2a"} stroke="#2f4512" strokeWidth={1} strokeLinejoin="round" />);
      }
    }
  }

  // ---- brick wall below the eaves (the house front), in perspective
  const WZ = 0.16;
  const wallTop = -0.11;
  const bricks: React.ReactNode[] = [];
  for (let r = 0; r < 40; r++) {
    const y = wallTop - r * 0.075;
    bricks.push(<path key={`bh${r}`} d={line([[XN, y, WZ], [1.1, y, WZ]])} stroke="#d9c7b0" strokeWidth={r < 8 ? 2.4 : 1.6} />);
    for (let x = 0.15 + (r % 2 ? 0.1125 : 0); x < 1.1; x += 0.225) {
      bricks.push(<path key={`bv${r}-${x.toFixed(3)}`} d={line([[x, y, WZ], [x, y - 0.075, WZ]])} stroke="#d9c7b0" strokeWidth={1.6} />);
    }
  }

  const gutterFace = [...xs(40).map((x) => prof(x, 0)), ...xs(40).reverse().map((x) => prof(x, PHI_S))];
  const debrisTop = [...xs(40).map((x) => [x, 0.006, -R] as V), ...xs(40).reverse().map((x) => [x, 0.006, R] as V)];
  const lip = xs(60).map((x) => prof(x, 0));
  const joints = [0.95, 2.6, 4.8, 7.1];
  const brackets = [0.4, 1.4, 1.95, 3.4, 4.2, 5.6, 6.5, 7.9];
  const DP = 8.6; // the downpipe at the far end

  return (
    <AbsoluteFill style={{ background: "#9cc3e0" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <linearGradient id="f2-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#6fa9da" /><stop offset="1" stopColor="#d6e8f2" />
          </linearGradient>
          <linearGradient id="f2-face" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#3b4046" /><stop offset="0.5" stopColor="#1c1f23" /><stop offset="1" stopColor="#0f1113" />
          </linearGradient>
          <linearGradient id="f2-haze" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#d6e8f2" stopOpacity="0" /><stop offset="1" stopColor="#d6e8f2" stopOpacity="0.55" />
          </linearGradient>
          <filter id="f2-blur"><feGaussianBlur stdDeviation="6" /></filter>
          <linearGradient id="f2-wallfade" gradientUnits="userSpaceOnUse" x1="820" y1="0" x2="440" y2="0">
            <stop offset="0" stopColor="#b8644a" stopOpacity="0" /><stop offset="1" stopColor="#c48a74" stopOpacity="0.85" />
          </linearGradient>
          <filter id="f2-blur2"><feGaussianBlur stdDeviation="2" /></filter>
          <radialGradient id="f2-vig" cx="0.5" cy="0.5" r="0.75">
            <stop offset="0.6" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.32" />
          </radialGradient>
        </defs>

        {/* ---- the view beyond: sky, the houses across the street, the street far below */}
        <rect width={1080} height={1920} fill="url(#f2-sky)" />
        <g filter="url(#f2-blur2)">
          {[[60, 600, 0.9], [420, 560, 0.8]].map(([cx, cy, s], k) => (
            <path key={k} transform={`translate(${cx} ${cy}) scale(${s})`} d="M -130 24 Q -142 -16 -96 -22 Q -86 -70 -30 -62 Q 2 -100 54 -68 Q 112 -76 112 -26 Q 146 -14 128 24 Z" fill="#ffffff" opacity={0.9} />
          ))}
          {/* terrace opposite: rooflines and chimneys just above eye level, hazy */}
          <path d="M -20 720 L -20 660 L 60 610 L 140 660 L 180 640 L 260 600 L 340 646 L 380 630 L 470 590 L 560 650 L 560 720 Z" fill="#9a8079" />
          {[[90, 616], [300, 606], [500, 600]].map(([x, y], k) => <rect key={k} x={x} y={y - 30} width={22} height={34} fill="#8a6a60" />)}
          <rect x={-20} y={700} width={600} height={180} fill="#c4a493" />
          {[20, 120, 220, 330, 440].map((x, k) => <rect key={k} x={x} y={730} width={56} height={60} fill="#a9c4d6" stroke="#8a7a70" strokeWidth={2} />)}
          {[[30, 820], [150, 850], [470, 830]].map(([x, y], k) => <circle key={k} cx={x} cy={y} r={70} fill="#7fa86a" />)}
          {/* the street and front gardens, far below the eaves */}
          {(() => {
            const GY = -5.3;
            const strip = (z0: number, z1: number, fill: string, k: string) => (
              <path key={k} d={d([[3.5, GY, z0], [90, GY, z0], [90, GY, z1], [3.5, GY, z1]])} fill={fill} />
            );
            return (
              <g>
                {strip(WZ, -4.5, "#7fae4e", "lawn")}
                {strip(-4.5, -4.8, "#b3624a", "wall")}
                {strip(-4.8, -7, "#b9b6ae", "pave")}
                {strip(-7, -7.2, "#8f8c86", "kerb")}
                {strip(-7.2, -14, "#6f7276", "road")}
                {strip(-14, -60, "#8fae6c", "far")}
                <path d={line([[3.5, GY, -10.6], [90, GY, -10.6]])} stroke="#f2f0e6" strokeWidth={5} strokeDasharray="40 40" />
              </g>
            );
          })()}
        </g>
        <rect x={0} y={560} width={1080} height={500} fill="url(#f2-haze)" />

        {/* ---- the house: brick wall below, then the gutter run, then the roof above */}
        <path d={d([[XN, wallTop, WZ], [XF, wallTop, WZ], [XF, -5.3, WZ], [XN, -5.3, WZ]])} fill="#b0553d" />
        {bricks}
        <path d={d([[1.2, wallTop, WZ], [XF, wallTop, WZ], [XF, -6, WZ], [1.2, -6, WZ]])} fill="#c27a62" opacity={0.0} />
        <path d={d([[0.7, wallTop, WZ], [XF, wallTop, WZ], [XF, -5.3, WZ], [0.7, -5.3, WZ]])} fill="url(#f2-wallfade)" />
        <path d={d([[XN, wallTop, WZ], [XF, wallTop, WZ], [XF, wallTop - 0.25, WZ], [XN, wallTop - 0.25, WZ]])} fill="#1b1410" opacity={0.28} />
        {/* the front garden at the foot of the wall: a clipped hedge and grass texture */}
        {(() => {
          const GY = -5.3;
          const hx = Array.from({ length: 30 }, (_, k) => 3.6 * Math.pow(40 / 3.6, k / 29));
          return (
            <g>
              {/* a low planted border along the foot of the wall: soil, small shrubs, flowers */}
              <path d={d([...hx.map((x) => [x, GY, -0.75] as V), ...hx.slice().reverse().map((x) => [x, GY, WZ] as V)])} fill="#6b4b33" />
              {Array.from({ length: 70 }, (_, k) => ({ x: 3.7 + Math.pow(rnd(k + 600), 1.6) * 22, z: -0.65 + rnd(k + 610) * 0.75, sz: 0.18 + rnd(k + 620) * 0.32, k }))
                .sort((p1, p2) => p2.x - p1.x)
                .map(({ x, z, sz, k }) => {
                  const [px, py] = P([x, GY, z]);
                  const w = (F * sz) / x;
                  const g = ["#4f8a3c", "#5f9a46", "#3f7330", "#6aa64e", "#7a9a35"][k % 5];
                  return (
                    <g key={k}>
                      <ellipse cx={px} cy={py - w * 0.28} rx={w * 0.55} ry={w * 0.36} fill={g} stroke="#2f4f20" strokeWidth={Math.max(0.8, w * 0.025)} />
                      <ellipse cx={px - w * 0.12} cy={py - w * 0.4} rx={w * 0.3} ry={w * 0.16} fill="#8cc062" opacity={0.45} />
                      {rnd(k + 630) > 0.45 && [0, 1, 2].map((q) => (
                        <circle key={q} cx={px - w * 0.3 + rnd(k * 3 + q) * w * 0.6} cy={py - w * 0.3 - rnd(k * 5 + q) * w * 0.3} r={Math.max(1, w * 0.06)}
                          fill={["#f2d14e", "#d9534f", "#ffffff", "#e8a33c", "#b07ad9"][(k + q) % 5]} />
                      ))}
                    </g>
                  );
                })}
              {Array.from({ length: 60 }, (_, k) => {
                const x = 3.7 + rnd(k + 900) * 14;
                const z = -1.0 - rnd(k + 910) * 3.4;
                const [px, py] = P([x, GY, z]);
                const h = (F * 0.06) / x;
                return <path key={`g${k}`} d={`M ${px} ${py} l ${-h * 0.3} ${-h} M ${px + h * 0.2} ${py} l ${h * 0.25} ${-h * 0.9}`} stroke="#5f9a3c" strokeWidth={Math.max(1.2, h * 0.12)} strokeLinecap="round" />;
              })}
            </g>
          );
        })()}
        {/* the downpipe at the far end, down the wall */}
        <path d={line([[DP, -0.05, 0.09], [DP, -5.3, 0.09]])} stroke={INK} strokeWidth={(F * 0.08) / DP + 3} />
        <path d={line([[DP, -0.05, 0.09], [DP, -5.3, 0.09]])} stroke="#25282c" strokeWidth={(F * 0.08) / DP} />
        {/* gutter interior: silt, then the debris, far to near */}
        <path d={d(debrisTop)} fill="#3a2c1e" />
        {items.map((it) => {
          const y = debrisY(it.x, it.z, it.i);
          const at: V = [it.x, y, it.z];
          if (it.kind === "moss") return <MossAt key={it.i} at={at} size={0.045 + rnd(it.i + 11) * 0.04} i={it.i} />;
          if (it.kind === "twig") {
            const b: V = [it.x + 0.12, y + 0.01, it.z + (rnd(it.i) - 0.5) * 0.06];
            return <path key={it.i} d={line([at, b])} stroke="#5a3d22" strokeWidth={Math.max(1.2, (F * 0.008) / it.x)} strokeLinecap="round" />;
          }
          if (it.kind === "seed") {
            return (
              <OnSurface key={it.i} at={at} size={0.05} rot={rnd(it.i) * 360}>
                <path d="M -20 0 Q 0 -10 22 -4 Q 10 6 -20 0 Z" fill="#c2a46a" stroke="#6b5530" strokeWidth={1.6} vectorEffect="non-scaling-stroke" />
                <circle cx={-20} cy={0} r={6} fill="#8a6a3a" />
              </OnSurface>
            );
          }
          return (
            <OnSurface key={it.i} at={at} size={0.06 + rnd(it.i + 21) * 0.035} rot={rnd(it.i + 31) * 360}>
              <LeafArt c={leafCols[it.i % leafCols.length]} lobed={it.i % 3 === 0} />
            </OnSurface>
          );
        })}
        {/* a seedling growing out of the silt, near the camera */}
        {(() => {
          const [sx, sy] = P([0.75, 0.01, 0.005]);
          return (
            <g transform={`translate(${sx} ${sy}) scale(1.3)`}>
              <path d="M 0 0 Q -6 -50 -24 -80 M 0 0 Q 10 -56 34 -86 M 0 0 Q 2 -34 2 -60" stroke="#4f7a2a" strokeWidth={5} fill="none" strokeLinecap="round" />
              {[[-24, -80, -20], [34, -86, 30], [2, -60, 0], [-12, -48, -40], [16, -50, 40]].map(([lx, ly, la], k) => (
                <ellipse key={k} cx={lx} cy={ly} rx={16} ry={8} fill="#6f9e3a" stroke="#3c5219" strokeWidth={2} transform={`rotate(${la} ${lx} ${ly})`} />
              ))}
            </g>
          );
        })()}
        {/* the back of the gutter and the shadow under the overhanging tiles */}
        <path d={d([...xs(40).map((x) => [x, 0.008, R] as V), ...xs(40).reverse().map((x) => [x, EY + 0.014, EZ - 0.004] as V)])} fill="#16120e" />
        {/* the roof above the gutter */}
        {tiles}
        <path d={line(xs(50).map((x) => roofPt(x, 0, 0.012)))} stroke="#4f2a20" strokeWidth={3} fill="none" />
        {/* the gutter's front face and rolled lip, with its brackets and union joints */}
        <path d={d(gutterFace)} fill="url(#f2-face)" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        {joints.map((x) => (
          <path key={`j${x}`} d={d([prof(x, 0), prof(x + 0.09, 0), prof(x + 0.09, PHI_S), prof(x, PHI_S)])} fill="#2a2e33" stroke={INK} strokeWidth={x < 2 ? 3 : 1.6} />
        ))}
        {brackets.map((x) => (
          <path key={`b${x}`} d={d([prof(x, -0.15), prof(x + 0.03, -0.15), prof(x + 0.03, PHI_S), prof(x, PHI_S)])} fill="#33383d" opacity={0.85} />
        ))}
        <path d={line(lip)} stroke="#4a5056" strokeWidth={6} fill="none" strokeLinecap="round" />
        <path d={line(lip)} stroke={INK} strokeWidth={2} fill="none" />
        {/* leaves hanging over the lip, near */}
        {[0.3, 0.45, 0.62, 0.9, 1.3, 1.8, 2.4].map((x, k) => (
          <OnSurface key={`h${k}`} at={[x, 0, -R - 0.005]} size={0.07} rot={60 + k * 25}>
            <LeafArt c={leafCols[(k + 2) % leafCols.length]} lobed={k % 2 === 0} />
          </OnSurface>
        ))}

        {/* ---- foreground: an out-of-focus branch overhead, the source of the leaves */}
        <g filter="url(#f2-blur)" opacity={0.95}>
          <path d="M -40 360 Q 200 300 420 330 Q 560 350 700 300" stroke="#4a3420" strokeWidth={26} fill="none" strokeLinecap="round" />
          <path d="M 260 320 Q 300 420 280 520 M 520 330 Q 560 420 600 470" stroke="#4a3420" strokeWidth={12} fill="none" strokeLinecap="round" />
          {Array.from({ length: 26 }, (_, k) => {
            const x = -20 + rnd(k + 400) * 720;
            const y = 280 + rnd(k + 410) * 260;
            return <path key={k} transform={`translate(${x} ${y}) rotate(${rnd(k) * 360}) scale(2.2)`} d="M 0 0 Q 22 -18 48 0 Q 22 18 0 0 Z" fill={leafCols[k % leafCols.length]} />;
          })}
        </g>
        <rect width={1080} height={1920} fill="url(#f2-vig)" />
      </svg>
      <div data-caption="1" style={{ position: "absolute", left: 60, right: 60, top: 120, display: "flex", justifyContent: "center" }}>
        <div style={{ background: "rgba(11,21,33,0.82)", color: WHITE, fontFamily: FONT, fontWeight: 800, fontSize: 50,
          lineHeight: 1.18, padding: "18px 30px", borderRadius: 18, textAlign: "center", borderBottom: `6px solid ${BLUE}` }}>
          Moss, leaves and debris build up over time.
        </div>
      </div>
    </AbsoluteFill>
  );
};
