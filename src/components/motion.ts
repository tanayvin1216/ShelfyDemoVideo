import { interpolate, spring, Easing, useCurrentFrame, useVideoConfig } from "remotion";

/**
 * Shared easing + helpers. Centralizing these is what keeps the film coherent:
 * every entrance uses the same curve, so the whole video feels authored, not random.
 */

// A calm, expensive-feeling ease — slow out, settle. No bounce, no overshoot.
export const EASE = Easing.bezier(0.16, 1, 0.3, 1);
export const EASE_IN_OUT = Easing.bezier(0.65, 0, 0.35, 1);

const clampOpts = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Fade + rise. The default entrance for any text or block. */
export const rise = (
  frame: number,
  start: number,
  duration = 22,
  distance = 26
) => {
  const opacity = interpolate(frame, [start, start + duration], [0, 1], {
    ...clampOpts,
    easing: EASE,
  });
  const y = interpolate(frame, [start, start + duration], [distance, 0], {
    ...clampOpts,
    easing: EASE,
  });
  return { opacity, transform: `translateY(${y}px)` };
};

/**
 * Spring entrance — opacity + upward settle with a touch of weight and overshoot.
 * Use this (not `rise`) for the hero element of a scene: the spring's slight overshoot
 * is what makes motion read as authored rather than machine-eased.
 */
export const springRise = (
  frame: number,
  start: number,
  fps: number,
  distance = 30
): { opacity: number; transform: string } => {
  const p = spring({
    frame: frame - start,
    fps,
    config: { damping: 16, stiffness: 110, mass: 0.9 },
  });
  return {
    opacity: interpolate(p, [0, 0.6], [0, 1], { extrapolateRight: "clamp" }),
    transform: `translateY(${(1 - p) * distance}px)`,
  };
};

/** Spring scale (with overshoot) for a number/emblem that should land with impact. */
export const springScale = (
  frame: number,
  start: number,
  fps: number,
  from = 0.9
): number => {
  const p = spring({
    frame: frame - start,
    fps,
    config: { damping: 12, stiffness: 130, mass: 0.8 },
  });
  return from + (1 - from) * p;
};

/** Pure fade. */
export const fade = (
  frame: number,
  start: number,
  duration = 18
): number =>
  interpolate(frame, [start, start + duration], [0, 1], {
    ...clampOpts,
    easing: EASE,
  });

/** Fade a block in then back out, given a window. */
export const fadeInOut = (
  frame: number,
  inStart: number,
  outStart: number,
  ramp = 16
): number => {
  const i = interpolate(frame, [inStart, inStart + ramp], [0, 1], {
    ...clampOpts,
    easing: EASE,
  });
  const o = interpolate(frame, [outStart, outStart + ramp], [1, 0], {
    ...clampOpts,
    easing: EASE,
  });
  return Math.min(i, o);
};

/** 0→1 progress across a window, eased. For draws, sweeps, counters. */
export const progress = (
  frame: number,
  start: number,
  duration: number,
  easing = EASE
): number =>
  interpolate(frame, [start, start + duration], [0, 1], { ...clampOpts, easing });

/**
 * Whole-scene fade: up over the first `inFrames`, down over the last `outFrames`,
 * using the Sequence-local frame + duration. Every scene transitions identically
 * without knowing its absolute timeline position — clean dissolves, never two
 * scenes fighting for the same frame.
 */
export const useSceneFade = (inFrames = 14, outFrames = 14): number => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  return interpolate(
    frame,
    [0, inFrames, durationInFrames - outFrames, durationInFrames],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE }
  );
};

/** Animate a number from a→b across a window. */
export const countTo = (
  frame: number,
  start: number,
  duration: number,
  from: number,
  to: number
): number =>
  interpolate(frame, [start, start + duration], [from, to], {
    ...clampOpts,
    easing: EASE,
  });
