import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { Stage, Kicker } from "../components/Stage";
import { MediaSlot } from "../components/MediaSlot";
import { PhoneFrame } from "../components/PhoneFrame";
import { COLORS, sec } from "../theme/theme";
import { SERIF, SANS } from "../theme/fonts";
import { rise, fadeInOut, EASE } from "../components/motion";

/**
 * 0:32–1:08 · Reframe. The shelf IS a document. A web search can't read it.
 * Only something that reads the actual cans can. Lands on the app Home screen.
 */
export const Reframe: React.FC = () => {
  const frame = useCurrentFrame();

  // Shelf push-in for the first movement, then it recedes behind the app reveal.
  const shelfScale = interpolate(frame, [0, sec(22)], [1.0, 1.12], {
    extrapolateRight: "clamp",
    easing: EASE,
  });
  const shelfOut = interpolate(frame, [sec(22), sec(26)], [1, 0.16], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE,
  });
  const phoneIn = interpolate(frame, [sec(24), sec(28)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE,
  });

  return (
    <Stage>
      {/* Full-bleed shelf */}
      <AbsoluteFill style={{ opacity: shelfOut, transform: `scale(${shelfScale})` }}>
        <MediaSlot
          slot="pantryShelf"
          label="A full pantry shelf of mismatched cans — slow push-in"
          hint="Image / clip"
          radius={0}
        />
      </AbsoluteFill>
      {/* Scrim so text stays legible over a real photo */}
      <AbsoluteFill
        style={{
          background: "linear-gradient(90deg, rgba(245,240,230,0.96) 0%, rgba(245,240,230,0.78) 42%, rgba(245,240,230,0.15) 100%)",
          opacity: 0.55 + 0.45 * shelfOut,
        }}
      />

      <AbsoluteFill style={{ padding: 100, justifyContent: "center" }}>
        <div style={rise(frame, sec(1))}>
          <Kicker color={COLORS.green}>The reframe</Kicker>
        </div>

        <div style={{ position: "relative", marginTop: 34, minHeight: 320, maxWidth: 1020 }}>
          <Headline
            opacity={fadeInOut(frame, sec(2.5), sec(12))}
            text={
              <>
                That shelf is a <Italic>document.</Italic>
              </>
            }
          />
          <Headline
            opacity={fadeInOut(frame, sec(9), sec(14.5))}
            text={<>The most confusing document in the building.</>}
            size={58}
          />
          <Headline
            opacity={fadeInOut(frame, sec(15), sec(23))}
            text={
              <>
                A web search <Strike>can&rsquo;t</Strike> fix it.
              </>
            }
          />
        </div>

        <div
          style={{
            ...rise(frame, sec(16.5)),
            opacity: fadeInOut(frame, sec(16.5), sec(23)),
            fontFamily: SANS,
            fontSize: 24,
            lineHeight: 1.5,
            color: COLORS.inkSoft,
            maxWidth: 620,
            marginTop: 18,
          }}
        >
          No search engine knows what&rsquo;s on this exact shelf right now — or whether it just
          got recalled.
        </div>
      </AbsoluteFill>

      {/* App home reveal (final movement) */}
      <AbsoluteFill style={{ flexDirection: "row", alignItems: "center", justifyContent: "flex-end", paddingRight: 150 }}>
        <div
          style={{
            opacity: phoneIn,
            transform: `translateY(${interpolate(phoneIn, [0, 1], [40, 0])}px)`,
          }}
        >
          <PhoneFrame width={330}>
            <MediaSlot slot="appHome" label="App Home" hint="Image 9" radius={0} />
          </PhoneFrame>
        </div>
        <div
          style={{
            opacity: phoneIn,
            transform: `translateX(${interpolate(phoneIn, [0, 1], [-30, 0])}px)`,
            position: "absolute",
            left: 100,
            bottom: 130,
            maxWidth: 560,
          }}
        >
          <div style={{ fontFamily: SERIF, fontSize: 50, lineHeight: 1.14, color: COLORS.ink, letterSpacing: "-0.015em" }}>
            Something that <Italic>reads the actual cans</Italic> and builds a live list.
          </div>
          <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 26, color: COLORS.green, marginTop: 18, letterSpacing: "0.01em" }}>
            That&rsquo;s the AI.
          </div>
        </div>
      </AbsoluteFill>
    </Stage>
  );
};

const Headline: React.FC<{ text: React.ReactNode; opacity: number; size?: number }> = ({
  text,
  opacity,
  size = 70,
}) => (
  <div
    style={{
      position: "absolute",
      top: 0,
      opacity,
      fontFamily: SERIF,
      fontWeight: 500,
      fontSize: size,
      lineHeight: 1.1,
      letterSpacing: "-0.02em",
      color: COLORS.ink,
      maxWidth: 980,
    }}
  >
    {text}
  </div>
);

const Italic: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span style={{ fontStyle: "italic", color: COLORS.green }}>{children}</span>
);

const Strike: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span style={{ position: "relative", color: COLORS.red }}>
    {children}
    <span
      style={{
        position: "absolute",
        left: -4,
        right: -4,
        top: "55%",
        height: 4,
        background: COLORS.red,
        borderRadius: 2,
      }}
    />
  </span>
);
