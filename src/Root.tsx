import React from "react";
import { Composition } from "remotion";
import { ShelfSightVideo } from "./Video";
import { FPS, TOTAL_SECONDS } from "./theme/theme";
import "./theme/fonts"; // ensure fonts register before first frame

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="ShelfSight"
      component={ShelfSightVideo}
      durationInFrames={Math.round(TOTAL_SECONDS * FPS)}
      fps={FPS}
      width={1920}
      height={1080}
    />
  );
};
