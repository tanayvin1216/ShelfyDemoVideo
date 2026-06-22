import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { Stage, Kicker } from "../components/Stage";
import { MediaSlot } from "../components/MediaSlot";
import { Figure } from "../components/Figure";
import { Person, Crowd } from "../components/Illustrations";
import { ASSETS } from "../theme/assets";
import { COLORS, sec } from "../theme/theme";
import { SERIF, SANS } from "../theme/fonts";
import { rise, fade, fadeInOut, EASE } from "../components/motion";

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
            <TimeBlock frame={frame} start={1.5} big="~1 min" small="per item — reading every ingredient, looking up every recall" muted />
            <div style={{ opacity: fade(frame, sec(3.5)), fontFamily: SERIF, fontSize: 50, color: COLORS.inkFaint }}>→</div>
            <TimeBlock frame={frame} start={4} big="seconds" small="and in real life, that check just never happened before" color={COLORS.green} />
          </div>

          <div style={{ ...rise(frame, sec(9)), opacity: fadeInOut(frame, sec(9), sec(20), 14), fontFamily: SERIF, fontSize: 42, lineHeight: 1.2, color: COLORS.ink, marginTop: 44, maxWidth: 640, letterSpacing: "-0.015em" }}>
            The pantry moves faster, the food going out is safer — and that grandson finally sees{" "}
            <span style={{ fontStyle: "italic", color: COLORS.green }}>what&rsquo;s on the shelf, and what&rsquo;s in it.</span>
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
  const scale = interpolate(local, [0, sec(2)], [0.96, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE });

  // If a logo image is supplied, show it; otherwise render the typographic wordmark.
  const hasLogo = Boolean(ASSETS.logoCard.file);

  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: op }}>
      <div style={{ transform: `scale(${scale})`, textAlign: "center" }}>
        {hasLogo ? (
          <div style={{ width: 520, height: 240 }}>
            <MediaSlot slot="logoCard" label="Logo / tagline" hint="" fit="contain" background="transparent" radius={0} />
          </div>
        ) : (
          <>
            <div style={{ display: "flex", alignItems: "center", gap: 18, justifyContent: "center" }}>
              <Mark />
              <div style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 92, color: COLORS.ink, letterSpacing: "-0.03em" }}>
                ShelfSight
              </div>
            </div>
          </>
        )}
        <div style={{ opacity: fade(local, sec(1.4)), fontFamily: SERIF, fontStyle: "italic", fontSize: 34, color: COLORS.inkSoft, marginTop: 22, maxWidth: 720, lineHeight: 1.3 }}>
          The pantry shelf, read for the people who count on it.
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Mark: React.FC = () => (
  // Simple emblem: a shelf line with a "read" tick. Not a placeholder — a real wordmark glyph.
  <div style={{ width: 76, height: 76, borderRadius: 18, background: COLORS.green, display: "flex", alignItems: "center", justifyContent: "center" }}>
    <div style={{ width: 38, height: 38, borderRadius: 6, border: `3px solid ${COLORS.paper}`, position: "relative" }}>
      <div style={{ position: "absolute", left: 7, top: 16, width: 9, height: 3, background: COLORS.paper, transform: "rotate(45deg)" }} />
      <div style={{ position: "absolute", left: 12, top: 14, width: 16, height: 3, background: COLORS.paper, transform: "rotate(-50deg)" }} />
    </div>
  </div>
);
