import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { SCENES, sec, COLORS } from "./theme/theme";
import { useSceneFade } from "./components/motion";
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

/**
 * Each scene fades itself in/out within its own window via useSceneFade (which
 * reads the Sequence-local frame + duration). Sequences are placed back-to-back
 * with NO overlap, so the timeline never renders two scenes at once — the result
 * reads as clean dissolves, with zero ghosting.
 */
const SceneWrap: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const opacity = useSceneFade(14, 14);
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
        cursor += dur;
        return (
          <Sequence key={s.id} from={from} durationInFrames={dur} name={s.label}>
            <SceneWrap>
              <Comp />
            </SceneWrap>
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
