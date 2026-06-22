import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, interpolate } from "remotion";
import { SCENES, sec, COLORS } from "./theme/theme";
import { EASE } from "./components/motion";
import { Hook } from "./scenes/Hook";
import { Reframe } from "./scenes/Reframe";
import { Pipeline } from "./scenes/Pipeline";
import { Demo } from "./scenes/Demo";
import { Accuracy } from "./scenes/Accuracy";
import { Close } from "./scenes/Close";

const SCENE_COMPONENTS: Record<string, React.FC> = {
  hook: Hook,
  reframe: Reframe,
  pipeline: Pipeline,
  demo: Demo,
  accuracy: Accuracy,
  close: Close,
};

const XFADE = 0.6; // seconds of overlap between scenes

/**
 * Wraps a scene so it fades up at its start and out at its end. The short
 * cross-dissolve hides scene seams — no hard cuts, no flash frames.
 */
const SceneWrap: React.FC<{ durationSec: number; children: React.ReactNode }> = ({ durationSec, children }) => {
  const frame = useCurrentFrame();
  const total = sec(durationSec);
  const r = sec(XFADE);
  const opacity = interpolate(
    frame,
    [0, r, total - r, total],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE }
  );
  return <AbsoluteFill style={{ opacity }}>{children}</AbsoluteFill>;
};

export const ShelfSightVideo: React.FC = () => {
  let cursor = 0;
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.paper }}>
      {SCENES.map((s) => {
        const Comp = SCENE_COMPONENTS[s.id];
        const from = cursor;
        const dur = sec(s.seconds);
        // Overlap each scene start by XFADE so the dissolves cross, not stack on black.
        const start = Math.max(0, from - (cursor === 0 ? 0 : sec(XFADE)));
        cursor += dur;
        return (
          <Sequence key={s.id} from={start} durationInFrames={dur + sec(XFADE)} name={s.label}>
            <SceneWrap durationSec={s.seconds}>
              <Comp />
            </SceneWrap>
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
