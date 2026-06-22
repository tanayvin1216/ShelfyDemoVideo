import React from "react";
import { Sequence, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import { EASE } from "./motion";

/**
 * A time-exclusive text/content beat. Each Beat is its own nested Sequence, so it
 * mounts only inside its window and fades fully in then fully out within that window.
 * Place sequential beats back-to-back (no overlap) and the same screen region can
 * never show two beats at once — this is what kills the "double exposed" ghosting.
 *
 * `fromSec`/`durSec` are in seconds, relative to the parent scene.
 */
export const Beat: React.FC<{
  fromSec: number;
  durSec: number;
  fps: number;
  style?: React.CSSProperties;
  rise?: number; // px upward drift on entry
  children: React.ReactNode;
}> = ({ fromSec, durSec, fps, style, rise = 18, children }) => (
  <Sequence from={Math.round(fromSec * fps)} durationInFrames={Math.round(durSec * fps)} layout="none">
    <BeatInner rise={rise} style={style}>
      {children}
    </BeatInner>
  </Sequence>
);

const BeatInner: React.FC<{ rise: number; style?: React.CSSProperties; children: React.ReactNode }> = ({
  rise,
  style,
  children,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames, fps } = useVideoConfig();
  const FADE = 11;
  const opacity = interpolate(
    frame,
    [0, FADE, durationInFrames - FADE, durationInFrames],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE }
  );
  // Spring settle on entry (slight overshoot = authored weight); clean eased fade handles exit.
  const enter = spring({ frame, fps, config: { damping: 18, stiffness: 120, mass: 0.9 } });
  const y = (1 - enter) * rise;
  return (
    <div style={{ position: "absolute", opacity, transform: `translateY(${y}px)`, ...style }}>
      {children}
    </div>
  );
};
