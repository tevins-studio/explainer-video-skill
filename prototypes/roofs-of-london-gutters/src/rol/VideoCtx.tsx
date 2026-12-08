import React from "react";

/** Timing for the animated video. Outside the video (the approved stills) every value is zero and
 *  `inVideo` is false, so each frame renders exactly as it was approved. */
export type VideoState = { inVideo: boolean; f: number; local: number; mouth: number };
export const VideoCtx = React.createContext<VideoState>({ inVideo: false, f: 0, local: 0, mouth: 0 });
export const useVideo = () => React.useContext(VideoCtx);
export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
export const easeOut = (t: number) => 1 - Math.pow(1 - clamp01(t), 3);
