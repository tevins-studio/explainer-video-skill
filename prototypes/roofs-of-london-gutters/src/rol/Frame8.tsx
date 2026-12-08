import React from "react";
import { AbsoluteFill } from "remotion";
import { BLUE, BLUE_LIGHT, FONT, NAVY, WHITE } from "./brand";

/** Frame 8: the eaves in cross-section, twice. Top: the correct detail. An EAVES SUPPORT TRAY
 *  (a rigid sheet, not an eaves ventilation tray) is laid over the rafter feet and the top of the
 *  fascia and dressed down into the gutter; the ROOFING UNDERLAY laps over it, so water running
 *  down the underlay is carried into the gutter. Bottom: the tray is missing or has failed; the
 *  unsupported underlay sags at the eaves, perishes where it is exposed and stops short, so water
 *  running down it drips off BEHIND the gutter: onto the back of the fascia, the soffit and the
 *  wall head. Rain off the tiles still reaches the gutter in both. */

const INK = "#0d1116";
const GOOD = "#3fbf7a";
const BAD = "#e5533d";
const TH = (35 * Math.PI) / 180;
const D: [number, number] = [Math.cos(TH), Math.sin(TH)]; // down the slope
const N: [number, number] = [Math.sin(TH), -Math.cos(TH)]; // up off the rafter
const E: [number, number] = [700, 420]; // rafter top at its foot (panel coordinates)
const at = (t: number, h = 0): [number, number] => [E[0] + D[0] * t + N[0] * h, E[1] + D[1] * t + N[1] * h];
const pt = (p: [number, number]) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`;
const quad = (t0: number, t1: number, h0: number, h1: number) => `M ${pt(at(t0, h0))} L ${pt(at(t1, h0))} L ${pt(at(t1, h1))} L ${pt(at(t0, h1))} Z`;
const GUT = { cx: 790, top: 520, r: 50 };
const FAS = { x0: 700, x1: 728, top: 404, bot: 570 };
const BATTENS = [-60, -160, -260, -360, -460, -560, -660, -760];

const Arrow: React.FC<{ d: string; c: string }> = ({ d, c }) => (
  <g>
    <path d={d} stroke={c} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" markerEnd={`url(#ar-${c.slice(1)})`} />
  </g>
);

const Tag: React.FC<{ x: number; y: number; to: [number, number]; text: string; anchor?: "start" | "end"; c?: string }> = ({ x, y, to, text, anchor = "start", c = BLUE_LIGHT }) => (
  <g>
    {(() => {
      const w = text.length * 17.5;
      const left = anchor === "end" ? x - w : x;
      const sx = to[0] < left ? left - 10 : to[0] > left + w ? left + w + 10 : to[0];
      const sy = to[0] >= left && to[0] <= left + w ? (to[1] < y ? y - 34 : y + 10) : y - 10;
      return <path d={`M ${sx} ${sy} L ${to[0]} ${to[1]}`} stroke={WHITE} strokeWidth={2.6} opacity={0.9} />;
    })()}
    <circle cx={to[0]} cy={to[1]} r={7} fill={c} stroke={WHITE} strokeWidth={2.5} />
    <text x={x} y={y} textAnchor={anchor} fontFamily={FONT} fontWeight={800} fontSize={30} fill={WHITE} stroke="#05090f" strokeWidth={8} strokeLinejoin="round" paintOrder="stroke">{text}</text>
  </g>
);

const Section: React.FC<{ ok: boolean }> = ({ ok }) => {
  const rafter = `M ${pt(at(-900))} L ${pt(E)} L ${FAS.x0} ${E[1] + 70} L ${pt(at(-900, -70))} Z`;
  const tray = `M ${pt(at(-300, 3))} L ${pt(at(0, 3))} L ${FAS.x1 + 6} ${FAS.top - 2} Q ${FAS.x1 + 22} ${FAS.top + 4} ${GUT.cx - GUT.r + 22} ${GUT.top + 6} L ${GUT.cx - GUT.r + 30} ${GUT.top + 26}`;
  const underlayGood = `M ${pt(at(-900, 9))} L ${pt(at(0, 9))} L ${FAS.x1 + 4} ${FAS.top - 10} Q ${FAS.x1 + 28} ${FAS.top - 2} ${GUT.cx - GUT.r + 30} ${GUT.top + 4} L ${GUT.cx - GUT.r + 40} ${GUT.top + 30}`;
  // failed: unsupported between the last batten and the fascia it sags into a trough, then
  // perishes and ends short of the gutter, hanging down behind it
  const sagA = at(-120, 9), sagB = at(-20, 9);
  const underlayBad = `M ${pt(at(-900, 9))} L ${pt(sagA)} Q ${pt(at(-70, -40))} ${pt(sagB)} L ${FAS.x0 + 10} ${FAS.top - 6} Q ${FAS.x1 + 4} ${FAS.top} ${FAS.x1 + 4} ${FAS.top + 26}`;
  const tiles = BATTENS.map((t) => {
    const t0 = t - 20, t1 = t + 165;
    const a = at(t0, 30), b = at(t1, 46), c2 = at(t1, 68), d = at(t0, 52);
    return (
      <g key={t}>
        <path d={`M ${pt(a)} L ${pt(b)} L ${pt(c2)} L ${pt(d)} Z`} fill="#8a4a37" stroke={INK} strokeWidth={2.6} strokeLinejoin="round" />
        <path d={`M ${pt(at(t0 + 8, 48))} L ${pt(at(t1 - 8, 62))}`} stroke="#a8604a" strokeWidth={5} strokeLinecap="round" />
      </g>
    );
  });
  // the eaves course is longer, its tail oversailing into the gutter
  const eaves = (() => {
    const t0 = -80, t1 = 150;
    const a = at(t0, 30), b = at(t1, 50), c2 = at(t1, 72), d = at(t0, 52);
    return <path d={`M ${pt(a)} L ${pt(b)} L ${pt(c2)} L ${pt(d)} Z`} fill="#8a4a37" stroke={INK} strokeWidth={2.6} strokeLinejoin="round" />;
  })();
  return (
    <g>
      {/* loft and wall */}
      <rect x={300} y={470} width={110} height={300} fill="url(#s-brick)" stroke={INK} strokeWidth={3} />
      <rect x={300} y={448} width={110} height={24} fill="#c99a5c" stroke={INK} strokeWidth={3} />
      {/* rafter */}
      <path d={rafter} fill="url(#s-timber)" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      {/* soffit and fascia */}
      <rect x={410} y={FAS.bot - 14} width={FAS.x0 - 410} height={14} fill={ok ? "#f2f0ea" : "#c9b48d"} stroke={INK} strokeWidth={3} />
      <rect x={FAS.x0} y={FAS.top} width={FAS.x1 - FAS.x0} height={FAS.bot - FAS.top} fill={ok ? "#f2f0ea" : "#c9b48d"} stroke={INK} strokeWidth={3} />
      {!ok && <path d={`M ${FAS.x0 + 6} ${FAS.top + 40} q 8 30 2 60 M ${FAS.x0 + 18} ${FAS.top + 30} q -6 50 4 100`} stroke="#6b4a26" strokeWidth={4} fill="none" opacity={0.8} />}
      {!ok && <rect x={410} y={FAS.bot - 14} width={FAS.x0 - 410} height={14} fill="#6b4a26" opacity={0.3} />}
      {/* gutter on its bracket */}
      <path d={`M ${FAS.x1} ${GUT.top + 10} L ${GUT.cx - GUT.r - 4} ${GUT.top + 10}`} stroke="#2a2d31" strokeWidth={6} />
      <path d={`M ${GUT.cx - GUT.r} ${GUT.top} A ${GUT.r} ${GUT.r} 0 0 0 ${GUT.cx + GUT.r} ${GUT.top}`} fill="url(#s-gut)" stroke={INK} strokeWidth={4} />
      <path d={`M ${GUT.cx - GUT.r} ${GUT.top + 26} A ${GUT.r} ${GUT.r} 0 0 0 ${GUT.cx + GUT.r} ${GUT.top + 26}`} fill="none" />
      <clipPath id={`gc${ok ? 1 : 0}`}><path d={`M ${GUT.cx - GUT.r} ${GUT.top} A ${GUT.r} ${GUT.r} 0 0 0 ${GUT.cx + GUT.r} ${GUT.top} Z`} /></clipPath>
      <rect x={GUT.cx - GUT.r} y={GUT.top + 22} width={GUT.r * 2} height={40} fill={BLUE_LIGHT} opacity={0.8} clipPath={`url(#gc${ok ? 1 : 0})`} />
      {/* the tray (correct detail only) */}
      {ok && <path d={tray} stroke={INK} strokeWidth={12} fill="none" strokeLinejoin="round" strokeLinecap="round" />}
      {ok && <path d={tray} stroke="#4a525b" strokeWidth={7} fill="none" strokeLinejoin="round" strokeLinecap="round" />}
      {/* the underlay */}
      <path d={ok ? underlayGood : underlayBad} stroke={INK} strokeWidth={9} fill="none" strokeLinejoin="round" strokeLinecap="round" />
      <path d={ok ? underlayGood : underlayBad} stroke="#9cc4dc" strokeWidth={5} fill="none" strokeLinejoin="round" strokeLinecap="round" />
      {!ok && <path d={`M ${FAS.x1 + 2} ${FAS.top + 26} l 6 10 l -6 6 l 8 10`} stroke="#9cc4dc" strokeWidth={4} fill="none" />}
      {!ok && <ellipse cx={at(-70, -18)[0]} cy={at(-70, -18)[1]} rx={30} ry={9} fill={BLUE_LIGHT} opacity={0.85} transform={`rotate(35 ${at(-70, -18)[0]} ${at(-70, -18)[1]})`} />}
      {/* battens and tiles */}
      {BATTENS.map((t) => <path key={`b${t}`} d={quad(t - 16, t + 16, 11, 30)} fill="url(#s-timber)" stroke={INK} strokeWidth={2.4} />)}
      {tiles}
      {eaves}

      {/* water: rain off the tiles into the gutter (both); water on the underlay: into the gutter, or behind it */}
      <Arrow d={`M ${pt(at(-520, 96))} L ${pt(at(40, 96))} Q ${pt(at(170, 90))} ${GUT.cx + 6} ${GUT.top + 14}`} c={BLUE_LIGHT} />
      {ok ? (
        <Arrow d={`M ${pt(at(-560, 28))} L ${pt(at(-10, 28))} Q ${FAS.x1 + 30} ${FAS.top + 4} ${GUT.cx - 16} ${GUT.top + 30}`} c={GOOD} />
      ) : (
        <>
          <Arrow d={`M ${pt(at(-560, 28))} L ${pt(at(-140, 28))} Q ${pt(at(-70, -10))} ${FAS.x0 - 8} ${FAS.top + 40} L ${FAS.x0 - 10} ${FAS.bot - 30}`} c={BAD} />
          {[0, 1, 2].map((k) => (
            <path key={k} transform={`translate(${FAS.x1 + 10} ${FAS.top + 60 + k * 44})`} d="M 0 -14 Q 9 0 0 8 Q -9 0 0 -14 Z" fill="#ffb3a6" stroke={BAD} strokeWidth={2} />
          ))}
          {[0, 1].map((k) => (
            <path key={`w${k}`} transform={`translate(${430 + k * 120} ${FAS.bot + 16})`} d="M 0 -12 Q 8 0 0 7 Q -8 0 0 -12 Z" fill="#ffb3a6" stroke={BAD} strokeWidth={2} />
          ))}
        </>
      )}
    </g>
  );
};

const Badge: React.FC<{ ok: boolean; text: string }> = ({ ok, text }) => (
  <g>
    <rect x={36} y={28} width={text.length * 19 + 96} height={66} rx={33} fill={ok ? "#123a28" : "#3d1611"} stroke={ok ? GOOD : BAD} strokeWidth={4} />
    <circle cx={72} cy={61} r={20} fill={ok ? GOOD : BAD} />
    {ok ? <path d="M 62 61 l 7 8 l 14 -16" stroke={WHITE} strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      : <path d="M 64 53 l 16 16 M 80 53 l -16 16" stroke={WHITE} strokeWidth={5} strokeLinecap="round" />}
    <text x={104} y={72} fontFamily={FONT} fontWeight={800} fontSize={32} fill={WHITE}>{text}</text>
  </g>
);

export const Frame8: React.FC = () => (
  <AbsoluteFill style={{ background: NAVY }}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <defs>
        <pattern id="s-grid" width="54" height="54" patternUnits="userSpaceOnUse"><path d="M 54 0 H 0 V 54" stroke="#16263a" strokeWidth={1.5} fill="none" /></pattern>
        <pattern id="s-brick" width="56" height="22" patternUnits="userSpaceOnUse">
          <rect width="56" height="22" fill="#a9543e" /><path d="M 0 10.5 H 56 M 0 21.5 H 56 M 0.5 0 V 10.5 M 28.5 11 V 22" stroke="#d8c6ae" strokeWidth={1.6} />
        </pattern>
        <linearGradient id="s-timber" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d8a868" /><stop offset="1" stopColor="#b98546" /></linearGradient>
        <linearGradient id="s-gut" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3d4248" /><stop offset="1" stopColor="#15181b" /></linearGradient>
        {[BLUE_LIGHT, GOOD, BAD].map((c) => (
          <marker key={c} id={`ar-${c.slice(1)}`} viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 Z" fill={c} />
          </marker>
        ))}
      </defs>
      <rect width={1080} height={1920} fill="url(#s-grid)" />

      {/* ---- the correct detail */}
      <g transform="translate(0 290)">
        <clipPath id="p1"><rect x={16} y={0} width={1048} height={760} rx={28} /></clipPath>
        <rect x={16} y={0} width={1048} height={760} rx={28} fill="#0f1d2e" />
        <g clipPath="url(#p1)"><g transform="translate(60 40)"><Section ok /></g></g>
        <rect x={16} y={0} width={1048} height={760} rx={28} fill="none" stroke={GOOD} strokeWidth={3} />
        <Badge ok text="Correct eaves detail" />
        <Tag x={1040} y={160} to={at(-330, 58).map((v, i) => v + (i ? 40 : 60)) as [number, number]} text="Roof tiles" anchor="end" />
        <Tag x={1040} y={210} to={at(-410, 22).map((v, i) => v + (i ? 40 : 60)) as [number, number]} text="Battens" anchor="end" />
        <Tag x={1040} y={260} to={at(-240, 9).map((v, i) => v + (i ? 40 : 60)) as [number, number]} text="Roofing underlay" anchor="end" />
        <Tag x={1040} y={700} to={[FAS.x1 + 78, FAS.top + 86]} text="Eaves support tray" anchor="end" c={GOOD} />
        <Tag x={490} y={730} to={[774, 640]} text="Fascia" />
        <Tag x={130} y={680} to={[580, 633]} text="Soffit" />
        <Tag x={1040} y={760 - 140} to={[GUT.cx + 94, GUT.top + 100]} text="Gutter" anchor="end" />
      </g>

      {/* ---- the failed detail */}
      <g transform="translate(0 1090)">
        <clipPath id="p2"><rect x={16} y={0} width={1048} height={790} rx={28} /></clipPath>
        <rect x={16} y={0} width={1048} height={790} rx={28} fill="#1d1416" />
        <g clipPath="url(#p2)"><g transform="translate(60 40)"><Section ok={false} /></g></g>
        <rect x={16} y={0} width={1048} height={790} rx={28} fill="none" stroke={BAD} strokeWidth={3} />
        <Badge ok={false} text="Tray missing or damaged" />
        <Tag x={1040} y={210} to={[at(-70, -14)[0] + 60, at(-70, -14)[1] + 40]} text="Underlay sags & perishes" anchor="end" c={BAD} />
        <Tag x={60} y={710} to={[FAS.x1 + 70, FAS.top + 142]} text="Water escapes behind the gutter" c={BAD} />
        <Tag x={60} y={762} to={[540, FAS.bot + 46]} text="Wet fascia, soffit & wall" c={BAD} />
      </g>
    </svg>
    <div data-caption="1" style={{ position: "absolute", left: 50, right: 50, top: 60, display: "flex", justifyContent: "center" }}>
      <div style={{ background: "rgba(5,10,18,0.9)", color: WHITE, fontFamily: FONT, fontWeight: 800, fontSize: 44,
        lineHeight: 1.2, padding: "16px 28px", borderRadius: 18, textAlign: "center", borderBottom: `6px solid ${BLUE}` }}>
        A missing or damaged eaves support tray can let water escape behind the gutter.
      </div>
    </div>
  </AbsoluteFill>
);
