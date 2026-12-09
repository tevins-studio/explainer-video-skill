import React from "react";
import { Composition } from "remotion";
import { Body, layout } from "./Body";
import { Full, framedTotal } from "./Frame";
import { FPS } from "./motion";
import storyboard from "../storyboard.json";

import type { Storyboard } from "./types";
import { PreviewClip, PreviewCutaway, PreviewPresenter } from "./rol/Preview";
import { DesignSheet, Frame1, Frame10 } from "./rol/Frames";
import { Frame2 } from "./rol/Frame2";
import { Frame3 } from "./rol/Frame3";
import { Frame4 } from "./rol/Frame4";
import { Frame5 } from "./rol/Frame5";
import { Frame6 } from "./rol/Frame6";
import { Frame7 } from "./rol/Frame7";
import { Frame8 } from "./rol/Frame8";
import { Frame9 } from "./rol/Frame9";
import { Frame11 } from "./rol/Frame11";
import { Frame12 } from "./rol/Frame12";
import { Thumbnail } from "./rol/Thumbnail";
import { TOTAL as VIDEO_TOTAL, Video } from "./rol/Video";

/** The sample holds the first beats, so a check render costs seconds, not minutes. */
const SAMPLE = (storyboard as Storyboard).beats.slice(0, 4).map((b) => b.id);

export const Root: React.FC = () => (
  <>
    {/* Full = the video with its frame: opening card, corner logo, closing slide */}
    <Composition id="Full" component={Full} width={1920} height={1080} fps={FPS}
      durationInFrames={framedTotal()} />
    {/* Body = the same video without the frame, for the audio check and quick iterations */}
    <Composition id="Body" component={Body} width={1920} height={1080} fps={FPS}
      durationInFrames={layout().total} defaultProps={{ ids: undefined }} />
    {/* style preview for approval: vertical 1080 x 1920 */}
    <Composition id="PreviewPresenter" component={PreviewPresenter} width={1080} height={1920} fps={FPS} durationInFrames={30} />
    <Composition id="PreviewCutaway" component={PreviewCutaway} width={1080} height={1920} fps={FPS} durationInFrames={30} />
    <Composition id="PreviewClip" component={PreviewClip} width={1080} height={1920} fps={FPS} durationInFrames={180} />
    {/* the full vertical short, 1080 x 1920 */}
    <Composition id="Video" component={Video} width={1080} height={1920} fps={FPS} durationInFrames={VIDEO_TOTAL} />
    {/* the storyboard frames, each approved as a still before it is animated */}
    <Composition id="DesignSheet" component={DesignSheet} width={1080} height={1920} fps={FPS} durationInFrames={1} />
    <Composition id="Frame01" component={Frame1} width={1080} height={1920} fps={FPS} durationInFrames={1} />
    <Composition id="Frame02" component={Frame2} width={1080} height={1920} fps={FPS} durationInFrames={1} />
    <Composition id="Frame03" component={Frame3} width={1080} height={1920} fps={FPS} durationInFrames={1} />
    <Composition id="Frame04" component={Frame4} width={1080} height={1920} fps={FPS} durationInFrames={1} />
    <Composition id="Frame05" component={Frame5} width={1080} height={1920} fps={FPS} durationInFrames={1} />
    <Composition id="Frame06" component={Frame6} width={1080} height={1920} fps={FPS} durationInFrames={1} />
    <Composition id="Frame07" component={Frame7} width={1080} height={1920} fps={FPS} durationInFrames={1} />
    <Composition id="Frame08" component={Frame8} width={1080} height={1920} fps={FPS} durationInFrames={1} />
    <Composition id="Frame09" component={Frame9} width={1080} height={1920} fps={FPS} durationInFrames={1} />
    <Composition id="Frame10" component={Frame10} width={1080} height={1920} fps={FPS} durationInFrames={1} />
    <Composition id="Frame11" component={Frame11} width={1080} height={1920} fps={FPS} durationInFrames={1} />
    <Composition id="Frame12" component={Frame12} width={1080} height={1920} fps={FPS} durationInFrames={1} />
    <Composition id="ThumbnailShorts" component={Thumbnail} width={1080} height={1920} fps={FPS} durationInFrames={1} />
    {SAMPLE.length > 0 && (
      <Composition id="Sample" component={Body} width={1920} height={1080} fps={FPS}
        durationInFrames={layout(SAMPLE).total} defaultProps={{ ids: SAMPLE }} />
    )}
  </>
);
