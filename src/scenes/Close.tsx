import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Stage, Kicker } from "../components/Stage";
import { MediaSlot } from "../components/MediaSlot";
import { Figure } from "../components/Figure";
import { Person, Crowd } from "../components/Illustrations";
import { COLORS, FPS, sec } from "../theme/theme";
import { SERIF, SANS } from "../theme/fonts";
import { rise, fade, fadeInOut, springScale } from "../components/motion";

/**
 * 4:02–4:32 · Impact + close. The minute-per-item check that never happened,
 * now a few seconds. Resolve to the grandson, then the tagline card.
 */
export const Close: React.FC = () => {
  const frame = useCurrentFrame();
  const toCard = frame >= sec(21);

  return (
    <Stage>
      {/* Impact movement */}
      <AbsoluteFill style={{ opacity: 1 - fade(frame, sec(21), 14), padding: 90, flexDirection: "row", gap: 70, alignItems: "center" }}>
        <div style={{ flex: "0 0 44%" }}>
          <div style={{ height: 540, position: "relative" }}>
            <Figure slot="grandsonShelf">
              <div style={{ position: "relative", display: "flex", alignItems: "flex-end", justifyContent: "center", width: "100%", height: "100%" }}>
                {/* pantry line behind, grandson in front */}
                <div style={{ position: "absolute", left: 30, bottom: 40, opacity: 0.5 }}>
                  <Crowd count={4} baseHeight={150} />
                </div>
                <div style={{ position: "relative" }}>
                  <Person height={380} color={COLORS.green} />
                </div>
              </div>
            </Figure>
          </div>
        </div>
        <div style={{ flex: 1 }}>
          <div style={rise(frame, sec(0.4))}>
            <Kicker color={COLORS.green}>What changes</Kicker>
          </div>

          {/* time contrast */}
          <div style={{ display: "flex", alignItems: "center", gap: 30, marginTop: 28 }}>
            <TimeBlock frame={frame} start={1.5} big="~1 min" small="per item — every ingredient, every recall" muted />
            <div style={{ opacity: fade(frame, sec(3.5)), fontFamily: SERIF, fontSize: 50, color: COLORS.inkFaint }}>→</div>
            <TimeBlock frame={frame} start={4} big="seconds" small="the check that never happened before" color={COLORS.green} />
          </div>

          <div style={{ ...rise(frame, sec(9)), opacity: fadeInOut(frame, sec(9), sec(20), 14), fontFamily: SERIF, fontSize: 44, lineHeight: 1.2, color: COLORS.ink, marginTop: 44, maxWidth: 600, letterSpacing: "-0.015em" }}>
            Faster shelves, safer food — and the grandson finally sees{" "}
            <span style={{ color: COLORS.green, fontWeight: 600 }}>what&rsquo;s in it.</span>
          </div>
        </div>
      </AbsoluteFill>

      {/* Tagline card */}
      {toCard && <TaglineCard frame={frame} />}
    </Stage>
  );
};

const TimeBlock: React.FC<{ frame: number; start: number; big: string; small: string; color?: string; muted?: boolean }> = ({
  frame,
  start,
  big,
  small,
  color = COLORS.ink,
  muted,
}) => (
  <div style={{ opacity: fade(frame, sec(start)), maxWidth: 230 }}>
    <div style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 58, color: muted ? COLORS.inkFaint : color, letterSpacing: "-0.02em", textDecoration: muted ? "line-through" : "none", textDecorationColor: COLORS.red }}>
      {big}
    </div>
    <div style={{ fontFamily: SANS, fontSize: 16.5, color: COLORS.inkSoft, marginTop: 6, lineHeight: 1.35 }}>{small}</div>
  </div>
);

const TaglineCard: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - sec(21);
  const op = fade(local, 0, 18);
  // The mark lands with a spring; the wordmark and tagline follow, staggered.
  const markScale = springScale(local, 0, FPS, 0.8);
  const wordIn = fade(local, sec(0.5), 16);

  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: op }}>
      <div style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div style={{ width: 188, height: 188, transform: `scale(${markScale})` }}>
          <MediaSlot slot="logoCard" label="Shelfy" hint="" fit="contain" background="transparent" radius={0} />
        </div>
        <div
          style={{
            opacity: wordIn,
            transform: `translateY(${(1 - wordIn) * 14}px)`,
            fontFamily: SERIF,
            fontWeight: 600,
            fontSize: 100,
            color: COLORS.ink,
            letterSpacing: "-0.03em",
            marginTop: 14,
          }}
        >
          Shelfy
        </div>
        <div style={{ opacity: fade(local, sec(1.4)), fontFamily: SANS, fontSize: 26, letterSpacing: "0.02em", color: COLORS.inkSoft, marginTop: 18, maxWidth: 640, lineHeight: 1.4 }}>
          The pantry shelf, read for the people who count on it.
        </div>
      </div>
    </AbsoluteFill>
  );
};
