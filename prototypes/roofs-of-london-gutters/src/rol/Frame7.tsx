import React from "react";
import { AbsoluteFill } from "remotion";
import { BLUE, FONT, WHITE } from "./brand";

/** Frame 7: the same front wall, close, below the overflowing gutter. Years of wetting show as
 *  saturated (darker) brick down the overflow line, green algae, white salt bloom where the wall
 *  dries out, spalled bricks (faces blown off by frost in saturated brick), washed-out mortar
 *  joints and a stepped crack through the mortar. Fragments of brick face lie in the border. */

const INK = "#262a33";
const rnd = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
const BW = 216, BH = 68, MJ = 12; // brick, mortar joint
const TOP = 470, GROUND = 1700;
const WET_X = 560; // centre of the overflow line
const wetness = (x: number, y: number) => {
  const spread = 120 + (y - TOP) * 0.18;
  return Math.max(0, 1 - Math.abs(x - WET_X - Math.sin(y / 160) * 30) / spread);
};
const SPALLED = new Set(["5:2", "8:3", "11:2", "9:1"]);
const ERODED_ROWS = [3, 4, 5, 6, 7];

const Label: React.FC<{ x: number; y: number; to: [number, number]; text: string; w: number }> = ({ x, y, to, text, w }) => (
  <g>
    <path d={`M ${x + w / 2} ${y} L ${to[0]} ${to[1]}`} stroke={WHITE} strokeWidth={5} strokeDasharray="12 8" />
    <circle cx={to[0]} cy={to[1]} r={9} fill={BLUE} stroke={WHITE} strokeWidth={3} />
    <rect x={x} y={y - 30} width={w} height={58} rx={29} fill="#0b1521" stroke={BLUE} strokeWidth={4} />
    <text x={x + w / 2} y={y + 10} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={30} fill={WHITE}>{text}</text>
  </g>
);

export const Frame7: React.FC = () => {
  const rows = Math.ceil((GROUND - TOP) / (BH + MJ));
  const bricks: React.ReactNode[] = [];
  for (let r = 0; r < rows; r++) {
    const y = TOP + r * (BH + MJ) + MJ;
    const off = r % 2 ? -BW / 2 : 0;
    for (let c = 0; c < 7; c++) {
      const x = off + c * (BW + MJ) - 20;
      const cx = x + BW / 2, cy = y + BH / 2;
      const w = wetness(cx, cy);
      const base = [[184, 96, 70], [173, 86, 61], [190, 104, 76], [165, 82, 58]][(r * 3 + c) % 4];
      const k = 1 - w * 0.22;
      const fill = `rgb(${Math.round(base[0] * k)},${Math.round(base[1] * k)},${Math.round(base[2] * k)})`;
      const key = `${r}:${c}`;
      if (SPALLED.has(key)) {
        // the face has blown off: a rough, paler, pitted core with a jagged rim
        const rim = Array.from({ length: 12 }, (_, i) => {
          const a = (i / 12) * Math.PI * 2;
          return `${cx + Math.cos(a) * BW * (0.32 + rnd(i + r * 7) * 0.12)} ${cy + Math.sin(a) * BH * (0.3 + rnd(i + c * 5) * 0.14)}`;
        }).join(" L ");
        bricks.push(
          <g key={key}>
            <rect x={x} y={y} width={BW} height={BH} rx={3} fill={fill} />
            <path d={`M ${rim} Z`} fill="#d0896a" stroke="#5a2a1a" strokeWidth={3} strokeLinejoin="round" />
            <path d={`M ${rim} Z`} fill="none" stroke="#3a180e" strokeWidth={7} opacity={0.45} transform="translate(0 -3)" clipPath="none" />
            {Array.from({ length: 10 }, (_, i) => <circle key={i} cx={cx - BW * 0.25 + rnd(i + r) * BW * 0.5} cy={cy - BH * 0.2 + rnd(i + c) * BH * 0.4} r={2 + rnd(i) * 3} fill="#9a5a40" />)}
          </g>,
        );
        continue;
      }
      bricks.push(
        <g key={key}>
          <rect x={x} y={y} width={BW} height={BH} rx={3} fill={fill} />
          <rect x={x + 4} y={y + 4} width={BW - 8} height={10} rx={3} fill="#ffffff" opacity={0.06 + (1 - w) * 0.05} />
          
        </g>,
      );
    }
  }
  // mortar: washed-out (recessed, dark) where the water runs, sound elsewhere
  const mortar: React.ReactNode[] = [];
  for (let r = 0; r <= rows; r++) {
    const y = TOP + r * (BH + MJ);
    const eroded = ERODED_ROWS.includes(r);
    mortar.push(<rect key={`h${r}`} x={-20} y={y} width={1120} height={MJ} fill="#d8c8b0" />);
    if (eroded) mortar.push(<rect key={`he${r}`} x={WET_X - 220} y={y + 2} width={440} height={MJ - 4} rx={3} fill="#3a2a22" opacity={0.85} />);
  }
  // salt bloom: white crystalline staining where the wet patch dries at its edges
  const salts = Array.from({ length: 60 }, (_, i) => {
    const side = rnd(i + 3) > 0.5 ? 1 : -1;
    const row = 2 + Math.floor(rnd(i + 11) * (rows - 4));
    const y = TOP + row * (BH + MJ) + MJ * 0.5 + (rnd(i + 13) - 0.5) * 30;
    const spread = 140 + (y - TOP) * 0.2;
    const x = WET_X + side * spread * (0.85 + rnd(i + 19) * 0.3);
    const w = 18 + rnd(i) * 40;
    return (
      <g key={i} opacity={0.85}>
        <path d={`M ${x - w / 2} ${y} q ${w * 0.25} ${-8 - rnd(i) * 8} ${w * 0.5} -2 q ${w * 0.25} ${-6 - rnd(i + 1) * 8} ${w * 0.5} 2 q ${-w * 0.5} ${10 + rnd(i + 2) * 10} ${-w} 0 Z`} fill="#f1ede4" />
        {Array.from({ length: 5 }, (_, k) => <circle key={k} cx={x - w / 2 + rnd(i * 7 + k) * w} cy={y + 4 + rnd(i * 5 + k) * 14} r={1.5 + rnd(k + i) * 2.5} fill="#f6f3ec" />)}
      </g>
    );
  });
  // algae streaks: green runs from the top of the wet zone
  const algae = Array.from({ length: 9 }, (_, i) => {
    const x = WET_X - 110 + i * 28 + rnd(i) * 10;
    const len = 300 + rnd(i + 7) * 500;
    return <path key={i} d={`M ${x} ${TOP + 10} q ${(rnd(i) - 0.5) * 30} ${len * 0.5} ${(rnd(i + 2) - 0.5) * 40} ${len}`} stroke="#3f6a26" strokeWidth={10 + rnd(i + 4) * 14} opacity={0.32} fill="none" strokeLinecap="round" filter="url(#f7-soft2)" />;
  });
  // a stepped crack through the mortar joints, lower left of the wet zone
  const crackPts: string[] = [];
  let cxk = WET_X - 160, cyk = TOP + 7 * (BH + MJ);
  for (let s = 0; s < 6; s++) {
    crackPts.push(`${cxk} ${cyk}`);
    cyk += BH + MJ;
    crackPts.push(`${cxk} ${cyk}`);
    cxk -= (BW + MJ) / 2;
    crackPts.push(`${cxk} ${cyk}`);
  }
  return (
    <AbsoluteFill style={{ background: "#8ea4b6" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <linearGradient id="f7-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#6f8aa0" /><stop offset="1" stopColor="#b3c4d1" />
          </linearGradient>
          <linearGradient id="f7-gut" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#4c5157" /><stop offset="0.3" stopColor="#262a2f" /><stop offset="1" stopColor="#0f1113" />
          </linearGradient>
          <linearGradient id="f7-shade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1b1410" stopOpacity="0.5" /><stop offset="1" stopColor="#1b1410" stopOpacity="0" />
          </linearGradient>
          <filter id="f7-soft" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="5" /></filter>
          <filter id="f7-soft2" x="-40%" y="-10%" width="180%" height="120%"><feGaussianBlur stdDeviation="4" /></filter>
          <filter id="f7-wet" x="-30%" y="-10%" width="160%" height="120%"><feGaussianBlur stdDeviation="28" /></filter>
          <radialGradient id="f7-vig" cx="0.5" cy="0.5" r="0.75">
            <stop offset="0.55" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.4" />
          </radialGradient>
        </defs>
        <rect width={1080} height={TOP} fill="url(#f7-sky)" />
        {/* eaves at the top of the frame: tiles, fascia, the gutter overflowing */}
        {Array.from({ length: 8 }, (_, c) => (
          <path key={c} d={`M ${-60 + c * 160} 250 L ${100 + c * 160} 250 L ${96 + c * 160} 310 L ${-56 + c * 160} 310 Z`} fill={["#7a4434", "#87503d", "#80493a"][c % 3]} stroke="#4f2a20" strokeWidth={4} />
        ))}
        <rect x={-20} y={310} width={1120} height={170} fill="#eeece6" stroke={INK} strokeWidth={4} />
        <rect x={-20} y={290} width={1120} height={100} rx={20} fill="url(#f7-gut)" stroke={INK} strokeWidth={4} />
        <path d="M -10 298 H 1090" stroke="#4a5056" strokeWidth={10} strokeLinecap="round" />
        {Array.from({ length: 14 }, (_, i) => {
          const x = 10 + i * 78 + rnd(i) * 30;
          return i % 3 === 0
            ? <ellipse key={i} cx={x} cy={286} rx={26} ry={12} fill="#5f7f2a" stroke="#2f4512" strokeWidth={2} />
            : <path key={i} transform={`translate(${x} 290) rotate(${-30 + rnd(i + 3) * 60})`} d="M 0 0 Q 22 -18 48 0 Q 22 18 0 0 Z" fill={["#b5752f", "#8f5a24", "#c99a3b"][i % 3]} stroke="#3f2a14" strokeWidth={2} />;
        })}
        {/* the wall */}
        <rect x={0} y={TOP} width={1080} height={GROUND - TOP} fill="#d8c8b0" />
        {bricks}
        {mortar}
        <path d={`M ${WET_X - 70} ${TOP} Q ${WET_X - 170} ${TOP + 500} ${WET_X - 260} ${GROUND} L ${WET_X + 280} ${GROUND} Q ${WET_X + 180} ${TOP + 500} ${WET_X + 80} ${TOP} Z`}
          fill="#2a1208" opacity={0.3} filter="url(#f7-wet)" />
        <rect x={0} y={TOP} width={1080} height={110} fill="url(#f7-shade)" />
        {algae}
        {salts}
        <path d={`M ${crackPts.join(" L ")}`} stroke="#1a110c" strokeWidth={5} fill="none" strokeLinejoin="round" />
        {/* the overflow, still running down the face */}
        {[WET_X - 30, WET_X + 40].map((x, i) => (
          <g key={i}>
            <path d={`M ${x} 300 q ${-6 + i * 8} 120 ${-4 + i * 6} 300 Q ${x + 10 - i * 20} 1100 ${x - 10 + i * 10} ${GROUND}`} stroke="#bcdff2" strokeWidth={20 - i * 6} opacity={0.55} fill="none" />
            <path d={`M ${x - 3} 300 q ${-6 + i * 8} 120 ${-6 + i * 6} 300 Q ${x + 8 - i * 20} 1100 ${x - 12 + i * 10} ${GROUND}`} stroke="#ffffff" strokeWidth={3} opacity={0.75} fill="none" strokeDasharray="40 30" />
          </g>
        ))}
        {/* the ground: a border bed with fragments of spalled brick face */}
        <rect x={0} y={GROUND} width={1080} height={1920 - GROUND} fill="#5b3f2a" />
        <rect x={0} y={GROUND} width={1080} height={26} fill="#3f2a1b" />
        {Array.from({ length: 16 }, (_, i) => (
          <path key={i} transform={`translate(${200 + rnd(i) * 700} ${GROUND + 50 + rnd(i + 3) * 120}) rotate(${rnd(i + 5) * 360})`}
            d={`M 0 0 L ${20 + rnd(i) * 30} -6 L ${26 + rnd(i) * 30} 14 L 6 18 Z`} fill="#b2603f" stroke="#4a2414" strokeWidth={2} />
        ))}
        {Array.from({ length: 12 }, (_, i) => (
          <g key={`pl${i}`} transform={`translate(${30 + i * 92} ${GROUND + 160 + rnd(i) * 40})`}>
            <ellipse cx={0} cy={0} rx={50} ry={34} fill={i % 2 ? "#4f8a3c" : "#5f9a46"} stroke="#2f4f20" strokeWidth={3} />
            <path d="M -24 -12 q 12 -8 24 0" stroke="#8cc062" strokeWidth={4} fill="none" strokeLinecap="round" />
          </g>
        ))}
        <ellipse cx={WET_X} cy={GROUND + 30} rx={120} ry={20} fill="#3b5a72" opacity={0.6} />
        {/* labels */}
        <Label x={40} y={640} to={[WET_X - 60, 760]} text="Saturated brick" w={300} />
        <Label x={740} y={640} to={[WET_X + 60, 640]} text="Algae" w={160} />
        <Label x={700} y={1020} to={[WET_X + 230, 1060]} text="Salt staining" w={280} />
        <Label x={680} y={1300} to={[770, 1150]} text="Frost-damaged brick" w={360} />
        <Label x={30} y={1520} to={[WET_X - 90, TOP + 4 * (BH + MJ) + MJ / 2]} text="Washed-out mortar & cracks" w={520} />
        <rect width={1080} height={1920} fill="url(#f7-vig)" />
      </svg>
      <div data-caption="1" style={{ position: "absolute", left: 60, right: 60, top: 100, display: "flex", justifyContent: "center" }}>
        <div style={{ background: "rgba(11,21,33,0.85)", color: WHITE, fontFamily: FONT, fontWeight: 800, fontSize: 48,
          lineHeight: 1.18, padding: "18px 30px", borderRadius: 18, textAlign: "center", borderBottom: `6px solid ${BLUE}` }}>
          Constant wetting can stain and damage brickwork.
        </div>
      </div>
    </AbsoluteFill>
  );
};
