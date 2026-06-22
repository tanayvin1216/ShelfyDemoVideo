import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { Stage, Kicker } from "../components/Stage";
import { MediaSlot } from "../components/MediaSlot";
import { COLORS, sec } from "../theme/theme";
import { SERIF, SANS } from "../theme/fonts";
import { rise, fadeInOut, EASE } from "../components/motion";

/**
 * 0:00–0:32 · Hook. Two movements: the unreadable can (the problem),
 * then the person who picks it up. Quiet, slow, lets the voiceover lead.
 */
export const Hook: React.FC = () => {
  const frame = useCurrentFrame();

  // Slow push-in on the can media throughout movement A.
  const canScale = interpolate(frame, [0, sec(18)], [1.06, 1.0], {
    extrapolateRight: "clamp",
    easing: EASE,
  });

  // Movement B fades the can panel out, person in.
  const toPerson = interpolate(frame, [sec(17), sec(20)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE,
  });

  return (
    <Stage>
      {/* Left visual column */}
      <AbsoluteFill style={{ padding: 90, flexDirection: "row", gap: 70 }}>
        <div style={{ flex: "0 0 46%", position: "relative" }}>
          {/* Can (movement A) */}
          <AbsoluteFill style={{ opacity: 1 - toPerson, transform: `scale(${canScale})` }}>
            <MediaSlot
              slot="dentedCan"
              label="A hand holding a dented, unlabeled can"
              hint="Image / clip — no app yet"
            />
          </AbsoluteFill>
          {/* Person (movement B) */}
          <AbsoluteFill style={{ opacity: toPerson }}>
            <MediaSlot
              slot="grandsonShelf"
              label="A grandson at the shelf, looking for something safe"
              hint="Photo or clip"
            />
          </AbsoluteFill>
        </div>

        {/* Right text column */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <div style={rise(frame, sec(1.5))}>
            <Kicker color={COLORS.amber}>A food pantry, mid-shift</Kicker>
          </div>

          {/* Movement A lines */}
          <div style={{ position: "relative", marginTop: 40, minHeight: 360 }}>
            <Line
              opacity={fadeInOut(frame, sec(3), sec(11.5))}
              text={
                <>
                  This can has <Em color={COLORS.amber}>no date</Em> you can read.
                </>
              }
            />
            <Line
              opacity={fadeInOut(frame, sec(8.5), sec(13.5))}
              text={<>Expired? Recalled? You can&rsquo;t tell what&rsquo;s even in it.</>}
            />
            <Line
              opacity={interpolate(frame, [sec(14), sec(15.5), sec(17.5), sec(19.5)], [0, 1, 1, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })}
              text={
                <>
                  So you shelve it —<br />
                  and you <Em color={COLORS.ink}>hope.</Em>
                </>
              }
            />

            {/* Movement B */}
            <Line
              opacity={interpolate(frame, [sec(20), sec(22)], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: EASE,
              })}
              text={<>Now think about who picks it up.</>}
            />
            <div
              style={{
                ...rise(frame, sec(24)),
                opacity: interpolate(frame, [sec(24), sec(25.5)], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: EASE,
                }),
                marginTop: 150,
                fontFamily: SANS,
                fontSize: 25,
                lineHeight: 1.5,
                color: COLORS.inkSoft,
                maxWidth: 560,
              }}
            >
              A shopper at a grocery store gets recall alerts and clear labels — for free.
              <br />
              <span style={{ color: COLORS.ink, fontWeight: 600 }}>He gets neither.</span>
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </Stage>
  );
};

const Line: React.FC<{ text: React.ReactNode; opacity: number }> = ({ text, opacity }) => (
  <div
    style={{
      position: "absolute",
      top: 0,
      opacity,
      fontFamily: SERIF,
      fontWeight: 500,
      fontSize: 62,
      lineHeight: 1.12,
      letterSpacing: "-0.015em",
      color: COLORS.ink,
      maxWidth: 640,
    }}
  >
    {text}
  </div>
);

const Em: React.FC<{ children: React.ReactNode; color: string }> = ({ children, color }) => (
  <span style={{ color, fontStyle: "italic" }}>{children}</span>
);
