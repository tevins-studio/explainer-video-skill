import React from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import rawStoryboard from "../../storyboard.json";
import envelopes from "../envelopes.json";
import words from "../words.json";
import { mouthStates } from "../motion";
import { Frame1, Frame10 } from "./Frames";
import { Frame2 } from "./Frame2";
import { Frame3 } from "./Frame3";
import { Frame4 } from "./Frame4";
import { Frame5 } from "./Frame5";
import { Frame6 } from "./Frame6";
import { Frame7 } from "./Frame7";
import { Frame8 } from "./Frame8";
import { Frame9 } from "./Frame9";
import { Frame11 } from "./Frame11";
import { Frame12 } from "./Frame12";
import { VideoCtx, clamp01, easeOut } from "./VideoCtx";
import { BLUE, FONT, WHITE } from "./brand";

/** The full vertical short: the 12 approved frames, each timed to its narration line in the owner's
 *  cloned voice. Every frame moves (camera, presenter lip-sync and gestures, rain, water, the scale,
 *  the badges), each cut has its own transition, and the subtitles follow the words. */

type Beat = { id: string; line: string; start: number; frames: number };
const sb = rawStoryboard as unknown as { beats: Beat[]; total_frames: number };
export const TOTAL = sb.total_frames;
const W = words as unknown as Record<string, [number, number, string][]>;
const ENV = envelopes as Record<string, number[]>;
const FRAMES = [Frame1, Frame2, Frame3, Frame4, Frame5, Frame6, Frame7, Frame8, Frame9, Frame10, Frame11, Frame12];
const PRESENTER_SPEAKS = new Set([0, 2, 8, 9, 10, 11]); // scenes where the presenter is on screen

/** camera per scene: zoom from, zoom to, and the point it moves about (% of the frame) */
const CAM: [number, number, number, number][] = [
  [1.0, 1.07, 50, 42], [1.08, 1.0, 62, 48], [1.0, 1.06, 35, 45], [1.1, 1.0, 52, 42],
  [1.0, 1.1, 14, 16], [1.07, 1.0, 55, 42], [1.0, 1.07, 50, 55], [1.0, 1.04, 50, 50],
  [1.05, 1.0, 55, 45], [1.0, 1.05, 72, 60], [1.06, 1.0, 50, 48], [1.0, 1.03, 50, 35],
];
type Tr = "cut" | "fade" | "slide" | "zoom" | "wipe";
/** how each scene arrives */
const TRANS: Tr[] = ["cut", "zoom", "slide", "wipe", "fade", "slide", "zoom", "wipe", "fade", "slide", "zoom", "fade"];
const TR_F = 9;
/** where the subtitle sits in each scene (top of the box, px), clear of the picture's key detail */
const SUB_Y = [150, 150, 150, 150, 1600, 120, 100, 60, 110, 150, 150, 1020];

const starts = sb.beats.map((b, i) => (i === 0 ? 0 : b.start - 4));
const ends = sb.beats.map((_, i) => (i < sb.beats.length - 1 ? starts[i + 1] + TR_F : TOTAL));

const Scene: React.FC<{ i: number }> = ({ i }) => {
  const local = useCurrentFrame();
  const len = ends[i] - starts[i];
  const g = starts[i] + local;
  const b = sb.beats[i];
  const env = ENV[b.id] ?? [];
  const states = React.useMemo(() => mouthStates(env.length ? env : [0]), [b.id]);
  const vi = g - b.start;
  const speaking = PRESENTER_SPEAKS.has(i) && vi >= 0 && vi < env.length;
  const m = speaking ? states[vi] : "closed";
  const mouth = m === "wide" ? 0.9 : m === "open" ? 0.5 : 0;
  const Comp = FRAMES[i];
  const [z0, z1, ox, oy] = CAM[i];
  const k = clamp01(local / len);
  const z = z0 + (z1 - z0) * (k * k * (3 - 2 * k));
  // the arrival transition
  const t = TRANS[i];
  const a = i === 0 ? 1 : easeOut(local / TR_F);
  let style: React.CSSProperties = {};
  if (t === "fade") style = { opacity: a };
  if (t === "slide") style = { transform: `translateX(${(1 - a) * 1080}px)` };
  if (t === "zoom") style = { opacity: a, transform: `scale(${1.25 - 0.25 * a})`, filter: a < 1 ? `blur(${(1 - a) * 12}px)` : undefined };
  if (t === "wipe") style = { clipPath: `inset(0 0 ${(1 - a) * 100}% 0)` };
  return (
    <VideoCtx.Provider value={{ inVideo: true, f: g, local, mouth }}>
      <AbsoluteFill style={style}>
        <AbsoluteFill style={{ transform: `scale(${z})`, transformOrigin: `${ox}% ${oy}%` }}>
          <style>{"[data-caption]{display:none !important}"}</style>
          <Comp />
        </AbsoluteFill>
      </AbsoluteFill>
    </VideoCtx.Provider>
  );
};

/** word-by-word subtitles in short chunks, the current word in brand blue */
const Subtitles: React.FC = () => {
  const g = useCurrentFrame();
  const i = sb.beats.findIndex((b, n) => g >= b.start - 2 && g < (n < sb.beats.length - 1 ? sb.beats[n + 1].start - 2 : TOTAL));
  if (i < 0) return null;
  const b = sb.beats[i];
  const ws = W[b.id] ?? [];
  const tt = (g - b.start) / 30;
  // chunks of up to 4 words, broken after punctuation
  const chunks: number[][] = [];
  let cur: number[] = [];
  ws.forEach((w, n) => {
    cur.push(n);
    const left = ws.length - n - 1;
    if ((cur.length >= 4 || (/[.,?!:]$/.test(w[2]) && cur.length >= 2)) && left !== 1) { chunks.push(cur); cur = []; }
  });
  if (cur.length) chunks.push(cur);
  let ci = 0;
  chunks.forEach((c, n) => { if (tt >= ws[c[0]][0] - 0.05) ci = n; });
  const c = chunks[ci];
  if (!c) return null;
  const since = tt - ws[c[0]][0];
  const pop = easeOut((since + 0.05) / 0.12);
  const end = b.frames / 30 + 0.25;
  const out = interpolate(tt, [end - 0.1, end + 0.1], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", left: 50, right: 50, top: SUB_Y[i], display: "flex", justifyContent: "center", opacity: out }}>
      <div style={{ background: "rgba(8,15,25,0.86)", borderRadius: 20, padding: "16px 30px", borderBottom: `6px solid ${BLUE}`,
        fontFamily: FONT, fontWeight: 800, fontSize: 58, lineHeight: 1.15, color: WHITE, textAlign: "center",
        transform: `scale(${0.92 + 0.08 * pop})` }}>
        {c.map((n) => {
          const w = ws[n];
          const on = tt >= w[0] - 0.03 && tt < (ws[n + 1]?.[0] ?? 99);
          return <span key={n} style={{ color: on ? "#5ec0ff" : WHITE }}>{w[2].replace(/\.\.\.$/, "")} </span>;
        })}
      </div>
    </div>
  );
};

/** music: lower under the voice, up in the gaps; faded at both ends */
function musicVolume(f: number): number {
  const LOW = 0.1, HIGH = 0.18, R = 8;
  let duck = 0;
  for (const b of sb.beats) duck = Math.max(duck, interpolate(f, [b.start - R, b.start, b.start + b.frames, b.start + b.frames + R], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const fade = Math.min(interpolate(f, [0, 15], [0, 1], { extrapolateRight: "clamp" }), interpolate(f, [TOTAL - 20, TOTAL], [1, 0], { extrapolateLeft: "clamp" }));
  return (HIGH + (LOW - HIGH) * duck) * fade;
}

type Cue = { file: string; f: number; vol: number };
export const SFX: Cue[] = (() => {
  const out: Cue[] = [];
  starts.forEach((s, i) => { if (i > 0 && TRANS[i] !== "cut") out.push({ file: "whoosh", f: Math.max(0, s - 3), vol: 0.22 }); });
  out.push({ file: "rain", f: starts[2], vol: 0.3 }, { file: "rain", f: starts[2] + 110, vol: 0.3 });
  out.push({ file: "drip", f: starts[3] + 12, vol: 0.35 }, { file: "drip", f: starts[3] + 52, vol: 0.35 });
  out.push({ file: "rain", f: starts[4], vol: 0.18 });
  [26, 33, 40, 47].forEach((d) => out.push({ file: "pop", f: starts[11] + d, vol: 0.28 }));
  out.push({ file: "sparkle", f: starts[11] + 12, vol: 0.3 });
  return out.filter((c) => c.f < TOTAL - 6);
})();

export const Video: React.FC = () => (
  <AbsoluteFill style={{ background: "#0b1521" }}>
    <Audio src={staticFile("music.mp3")} volume={(f) => musicVolume(f)} />
    {sb.beats.map((b, i) => (
      <Sequence key={b.id} from={starts[i]} durationInFrames={ends[i] - starts[i]} name={`scene ${i + 1}`}>
        <Scene i={i} />
      </Sequence>
    ))}
    {sb.beats.map((b) => (
      <Sequence key={`v${b.id}`} from={b.start} layout="none" name={`voice ${b.id}`}>
        <Audio src={staticFile(`voice-norm/${b.id}.wav`)} />
      </Sequence>
    ))}
    {SFX.map((c, n) => (
      <Sequence key={`x${n}`} from={c.f} layout="none" name={`sfx ${c.file}`}>
        <Audio src={staticFile(`sfx/${c.file}.wav`)} volume={c.vol} />
      </Sequence>
    ))}
    <Subtitles />
  </AbsoluteFill>
);
